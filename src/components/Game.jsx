import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Confetti from "react-confetti";
import toast, { Toaster } from "react-hot-toast";

import StopWatch from "./Stopwatch";
import Characters from "./Characters";
import CharacterGuess from "./CharacterGuess";
import Marker from "./Marker";
import CongratsDialog from "./CongratsDialog";

import { usePuzzles } from "../utils/usePuzzles";
import { useSprites } from "../utils/useSprites";
import { isHit, getNormalizedCoords } from "../utils/clickCoord";

function Game() {
  const navigate = useNavigate();
  const { puzzleId } = useParams();
  const puzzles = usePuzzles();

  const puzzle = (puzzles || []).find((p) => p.id === puzzleId);
  const sprites = useSprites(puzzle ? puzzle.characters : []);

  const [counter, setCounter] = useState(0);
  const [clickPosition, setClickPosition] = useState();
  const [showCharacterBox, setShowCharacterBox] = useState(false);
  const [hits, setHits] = useState({});

  if (!puzzles?.length)
    return <p className="text-center text-2xl font-semibold p-2">Loading...</p>;

  if (!puzzle)
    return (
      <p className="text-center text-2xl font-bold p-2 text-red-500">
        Puzzle not found!
      </p>
    );

  const finished =
    Object.keys(hits).length === puzzle.characters.length &&
    Object.values(hits).every((v) => v === true);

  const handleClick = (e) => {
    if (finished) return;
    setClickPosition(getNormalizedCoords(e));
    setShowCharacterBox(true);
  };

  const handleSelect = (character) => {
    if (isHit(clickPosition, puzzle.positions[character])) {
      setHits((prev) => ({ ...prev, [character]: true }));
      toast.success(`You found ${character}!`);
    } else toast.error("Try again!");
    setShowCharacterBox(false);
  };

  return (
    <>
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
            onSubmit={() => {
              navigate(`/game/${puzzleId}/${puzzle.title}/leaderboard`);
            }}
          />
        </>
      )}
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
        <Toaster containerClassName="!top-[90px] md:!top-[120px]" />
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
          <Marker
            characterOptions={puzzle.characters}
            hits={hits}
            positions={puzzle.positions}
          />
        </div>
      </div>
    </>
  );
}

export default Game;
