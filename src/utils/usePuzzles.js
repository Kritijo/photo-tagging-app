import { useState, useEffect } from "react";
import { getAllPuzzles } from "../firebase/puzzleService";

export function usePuzzles(){
const [puzzles, setPuzzles] = useState([]);

  useEffect(() => {
    getAllPuzzles().then(setPuzzles);
  }, []);
  
  return puzzles;
}
