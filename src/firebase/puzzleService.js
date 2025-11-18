import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebaseConfig";

export const getAllPuzzles = async () => {
  const puzzlesRef = collection(db, "puzzles");
  const snapshot = await getDocs(puzzlesRef);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
};