import { useState, useEffect } from "react";
import illus from "../assets/illus.jpeg";
import pikachu from "../assets/pikachu.jpeg";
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

function Characters() {
  return (
    <div className="flex gap-2">
      <div className="rounded-full border border-red-400 shadow-lg w-12 h-12 md:w-14 md:h-14 flex items-center justify-center">
        <img src={pikachu} className="rounded-full" />
      </div>
      <div className="rounded-full border border-red-400 shadow-lg w-12 h-12 md:w-14 md:h-14 flex items-center justify-center">
        <img src={pikachu} className="rounded-full" />
      </div>
      <div className="rounded-full border border-red-400 shadow-lg w-12 h-12 md:w-14 md:h-14 flex items-center justify-center">
        <img src={pikachu} className="rounded-full" />
      </div>
    </div>
  );
}

function CharacterBox({ clickPosition }) {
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
          <option value="pikachu">Pikachu</option>
          <option value="squartle">Squartle</option>
          <option value="bulbasaur">Bulbasaur</option>
        </Select>
      </Field>
    </div>
  );
}

function Game() {
  const [showCharacterBox, setShowCharacterBox] = useState(false);
  const [clickPosition, setClickPosition] = useState({ x: 0, y: 0 });

  return (
    <div>
      <div className="fixed min-w-full justify-center items-center md:justify-between gap-4 p-2 flex flex-col md:flex-row left-0 z-20 md:z-40">
        <StopWatch />
        <Characters />
      </div>
      <div className="max-w-screen overflow-auto">
        <img
          src={illus}
          className="min-w-[1024px]"
          alt="illustration"
          onClick={(e) => {
            setShowCharacterBox(true);
            setClickPosition({ x: e.pageX, y: e.pageY });
          }}
        />
        {showCharacterBox && <CharacterBox clickPosition={clickPosition} />}
      </div>
    </div>
  );
}

export default Game;
