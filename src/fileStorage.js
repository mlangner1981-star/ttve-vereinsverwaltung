import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { storage } from "./firebase.js";

const MAX_SIZE_MB = 10;

// Lädt eine Datei hoch (z. B. ausgefülltes Anmeldeformular als PDF, Foto, Einwilligung)
// und gibt einen dauerhaften Download-Link zurück.
export async function uploadFile(file, folder = "dokumente") {
  if (!storage) throw new Error("Firebase Storage ist nicht konfiguriert.");
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    throw new Error(`Datei zu groß (max. ${MAX_SIZE_MB} MB).`);
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_");
  const path = `${folder}/${Date.now()}_${safeName}`;
  const fileRef = ref(storage, path);
  await uploadBytes(fileRef, file);
  const url = await getDownloadURL(fileRef);
  return { url, path, name: file.name, size: file.size, type: file.type };
}

export async function deleteFile(path) {
  if (!storage) return;
  try {
    await deleteObject(ref(storage, path));
  } catch (e) {
    // Datei evtl. schon gelöscht - ignorieren
  }
}
