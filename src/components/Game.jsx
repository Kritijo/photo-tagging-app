import { useState, useEffect } from "react";
import { usePuzzles } from "../context/PuzzleContext";
import { useParams } from "react-router-dom";

import StopWatch from "./Stopwatch";
import Characters from "./Characters";
import CharacterGuess from "./CharacterGuess";

function Game() {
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

  const [sprites, setSprites] = useState({});
  const [clickPosition, setClickPosition] = useState();
  const [showCharacterBox, setShowCharacterBox] = useState(false);
  const [hits, setHits] = useState({});

  const finished =
    Object.keys(hits).length === 3 &&
    Object.values(hits).every((v) => v === true);

  useEffect(() => {
    puzzle.characters.forEach(async (name) => {
      if (sprites[name]) return;
      try {
        const res = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
        );
        const data = await res.json();
        setSprites((prev) => ({
          ...prev,
          [name]: data.sprites.other["official-artwork"].front_default,
        }));
      } catch (err) {
        console.error(`Error fetching ${name}`, err);
      }
    });
  }, [puzzle.characters]);

  const handleClick = (e) => {
    if (finished) return;

    const rect = e.target.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setClickPosition({ x: x.toFixed(3), y: y.toFixed(3) });
    setShowCharacterBox(true);
  };

  const handleSelect = (character) => {
    const target = puzzle.positions[character];

    const isHit = (target) => {
      const TOLERANCE = 0.03;
      return (
        Math.abs(clickPosition.x - target.x) < TOLERANCE &&
        Math.abs(clickPosition.y - target.y) < TOLERANCE
      );
    };

    if (isHit(target)) {
      setHits((prev) => ({ ...prev, [character]: true }));
    }
    setShowCharacterBox(false);
  };

  return (
    <div className="relative w-full h-screen overflow-auto">
      {/* Top bar */}
      <div className="sticky top-0 left-0 w-full z-40 flex flex-row items-center justify-center gap-4 p-3">
        <StopWatch finished={finished} />
        <Characters
          characterOptions={puzzle.characters}
          sprites={sprites}
          hits={hits}
        />
      </div>
      {/* Puzzle image */}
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
    </div>
  );
}

export default Game;
