import { useState, useEffect } from "react";
import puzzles from "../utils/puzzles";
import { useParams } from "react-router-dom";
import { Field, Label, Select } from "@headlessui/react";

function StopWatch() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const key = setInterval(() => {
      setCounter((count) => count + 1);
    }, 1000);

    return () => {
      clearInterval(key);
    };
  }, []);

  const minutes = Math.floor(counter / 60);
  const seconds = counter % 60;

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  return (
    <div className="bg-white rounded-xl shadow-lg w-36 h-12 lg:w-48 lg:h-20 flex items-center justify-center">
      <span className="text-3xl lg:text-4xl font-bold text-gray-800">
        {formattedMinutes}:{formattedSeconds}
      </span>
    </div>
  );
}

function Characters({ characterOptions }) {
  const [sprites, setSprites] = useState({});

  useEffect(() => {
    characterOptions.forEach(async (name) => {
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
  }, [characterOptions]);

  return (
    <div className="flex gap-2">
      {characterOptions.map((character) => (
        <div
          key={character}
          className="flex items-center justify-center bg-white rounded-full shadow-md p-[1px] lg:p-1"
        >
          {sprites[character] ? (
            <img
              src={sprites[character]}
              alt={character}
              className="w-10 lg:w-20 bg-orange-200 rounded-full"
            />
          ) : (
            <div className="text-xs text-wrap">{character}</div>
          )}
        </div>
      ))}
    </div>
  );
}

function CharacterBox({ clickPosition, characterOptions }) {
  const style = {
    position: "absolute",
    left: clickPosition.x,
    top: clickPosition.y,
    zIndex: 1000,
  };

  return (
    <div
      style={style}
      className="bg-white p-4 rounded-lg shadow-xl border border-gray-200 min-w-[100px] sm:min-w-[150px]"
    >
      <Field>
        <Label className="block text-sm font-medium text-gray-700 mb-2">
          Who did you see?
        </Label>
        <Select name="pokemon" className="cursor-pointer text-sm px-3 py-1">
          {characterOptions.map((character) => (
            <option key={character} value={character}>
              {character}
            </option>
          ))}
        </Select>
      </Field>
    </div>
  );
}

function Game() {
  const [showCharacterBox, setShowCharacterBox] = useState(false);
  const [clickPosition, setClickPosition] = useState({ x: 0, y: 0 });
  const { puzzleId } = useParams();
  const puzzle = puzzles.find((p) => p.id === parseInt(puzzleId));

  if (!puzzle)
    return <p className="text-center text-red-500">Puzzle not found!</p>;

  return (
    <div>
      <div className="fixed min-w-full justify-center items-center md:justify-between gap-4 p-2 flex flex-col md:flex-row left-0 z-20 md:z-40">
        <StopWatch />
        <Characters characterOptions={puzzle.characters} />
      </div>
      <div className="max-w-screen max-h-screen overflow-auto">
        <img
          src={puzzle.imageUrl}
          alt={puzzle.title}
          className="min-w-[1024px] min-h-[768px]"
          onClick={(e) => {
            setShowCharacterBox(true);
            setClickPosition({ x: e.pageX, y: e.pageY });
          }}
        />
        {showCharacterBox && (
          <CharacterBox
            clickPosition={clickPosition}
            characterOptions={puzzle.characters}
          />
        )}
      </div>
    </div>
  );
}

export default Game;
