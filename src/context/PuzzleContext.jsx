import { createContext, useContext, useEffect, useState } from "react";
import { getAllPuzzles } from "../firebase/puzzleService";

const PuzzleContext = createContext();

export function PuzzleProvider({ children }) {
  const [puzzles, setPuzzles] = useState(null);

  useEffect(() => {
    getAllPuzzles().then(setPuzzles);
  }, []);

  return (
    <PuzzleContext.Provider value={puzzles}>{children}</PuzzleContext.Provider>
  );
}

export function usePuzzles() {
  return useContext(PuzzleContext);
}
