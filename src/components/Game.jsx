import { useState } from "react";
import puzzles from "../utils/puzzles";
import { useParams } from "react-router-dom";

import StopWatch from "./Stopwatch";
import Characters from "./Characters";

function Game() {
  const { puzzleId } = useParams();
  const puzzle = puzzles.find((p) => p.id === parseInt(puzzleId));

  if (!puzzle)
    return <p className="text-center text-red-500">Puzzle not found!</p>;

  return (
    <div className="w-full h-screen overflow-auto relative">
      {/* Top bar */}
      <div className="sticky top-0 left-0 w-full z-40 flex flex-row items-center justify-center gap-4 p-3">
        <StopWatch />
        <Characters characterOptions={puzzle.characters} />
      </div>
      {/* Puzzle image */}
      <img
        src={puzzle.imageUrl}
        alt={puzzle.title}
        className="block mx-auto max-w-none"
      />
    </div>
  );
}

export default Game;
