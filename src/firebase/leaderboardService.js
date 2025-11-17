import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  limit as fbLimit, 
  serverTimestamp 
} from "firebase/firestore";
import { db } from "../firebase";

export const saveScore = async (puzzleId, name, time) => {
  const leaderboardRef = collection(db, "puzzles", puzzleId, "leaderboard");

  return await addDoc(leaderboardRef, {
    name,
    time,             
    createdAt: serverTimestamp(),
  });
};

export const getLeaderboard = async (puzzleId, top = 10) => {
  const leaderboardRef = collection(db, "puzzles", puzzleId, "leaderboard");

  const q = query(
    leaderboardRef,
    orderBy("time", "asc"),
    fbLimit(top)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
};
