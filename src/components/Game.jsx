import { useState } from "react";
import puzzles from "../utils/puzzles";
import { useParams } from "react-router-dom";

import StopWatch from "./Stopwatch";
import Characters from "./Characters";

function RedDot({ dotX, dotY }) {
  return (
    <div
      className="absolute w-4 h-4 bg-red-500 rounded-full pointer-events-none"
      style={{
        left: `${dotX * 100}%`,
        top: `${dotY * 100}%`,
        transform: "translate(-50%, -50%)",
      }}
    ></div>
  );
}

function Game() {
  const { puzzleId } = useParams();
  const puzzle = puzzles.find((p) => p.id === parseInt(puzzleId));

  if (!puzzle)
    return <p className="text-center text-red-500">Puzzle not found!</p>;

  const [dot, setDot] = useState(null);
  
  const handleClick = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setDot({ x, y });
  };

  return (
    <div className="relative w-full h-screen overflow-auto">
      {/* Top bar */}
      <div className="sticky top-0 left-0 w-full z-40 flex flex-row items-center justify-center gap-4 p-3">
        <StopWatch />
        <Characters characterOptions={puzzle.characters} />
      </div>
      {/* Puzzle image */}
      <div className="relative inline-block" onClick={handleClick}>
        <img
          src={puzzle.imageUrl}
          alt={puzzle.title}
          className="block mx-auto max-w-none"
        />
        {dot && <RedDot dotX={dot.x} dotY={dot.y} />}
      </div>
    </div>
  );
}

export default Game;
