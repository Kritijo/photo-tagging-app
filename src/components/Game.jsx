import { useState } from "react";
import { usePuzzles } from "../context/PuzzleContext";
import { useParams, useNavigate } from "react-router-dom";
import Confetti from "react-confetti";

import StopWatch from "./Stopwatch";
import Characters from "./Characters";
import CharacterGuess from "./CharacterGuess";
import CongratsDialog from "./CongratsDialog";

import { useSprites } from "../utils/useSprites";
import { isHit, getNormalizedCoords } from "../utils/clickCoord";

function Game() {
  const navigate = useNavigate();
  const { puzzleId } = useParams();
  const puzzles = usePuzzles();
  if (!puzzles) return <p>Loading...</p>;

  const puzzle = puzzles.find((p) => p.id === puzzleId);
  if (!puzzle)
    return (
      <p className="text-center text-2xl font-bold p-2 text-red-500">
        Puzzle not found!
      </p>
    );

  const [counter, setCounter] = useState(0);
  const [clickPosition, setClickPosition] = useState();
  const [showCharacterBox, setShowCharacterBox] = useState(false);
  const [hits, setHits] = useState({});

  const sprites = useSprites(puzzle.characters);
  const finished =
    Object.keys(hits).length === 3 &&
    Object.values(hits).every((v) => v === true);

  const handleClick = (e) => {
    if (finished) return;
    setClickPosition(getNormalizedCoords(e));
    setShowCharacterBox(true);
  };

  const handleSelect = (character) => {
    if (isHit(clickPosition, puzzle.positions[character])) {
      setHits((prev) => ({ ...prev, [character]: true }));
    }
    setShowCharacterBox(false);
  };

  return (
    <div className="relative w-full h-screen overflow-auto">
      <div className="sticky top-0 left-0 w-full z-40 flex flex-row items-center justify-center gap-4 p-3">
        <StopWatch
          counter={counter}
          setCounter={setCounter}
          finished={finished}
        />
        <Characters
          characterOptions={puzzle.characters}
          sprites={sprites}
          hits={hits}
        />
      </div>
      <div className="relative block mx-auto w-fit">
        <img
          src={puzzle.imageUrl}
          alt={puzzle.title}
          className="max-w-none cursor-pointer"
          onClick={handleClick}
        />
        {showCharacterBox && (
          <CharacterGuess
            clickPosition={clickPosition}
            characterOptions={puzzle.characters}
            sprites={sprites}
            hits={hits}
            onSelect={handleSelect}
          />
        )}
      </div>
      {finished && (
        <>
          <Confetti
            numberOfPieces={150}
            gravity={0.2}
            recycle={true}
            tweenDuration={6000}
          />
          <CongratsDialog
            time={counter}
            puzzleId={puzzleId}
            onSubmit={(name) => {
              navigate(`/game/${puzzleId}/${puzzle.title}/leaderboard`);
            }}
          />
        </>
      )}
    </div>
  );
}

export default Game;
