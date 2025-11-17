import { useState } from "react";
import { saveScore } from "../firebase/leaderboardService";

function CongratsDialog({ puzzleId, time, onSubmit }) {
  const [name, setName] = useState("");

  return (
    <div className="fixed inset-0 z-[999] bg-black/20 flex items-center justify-center animate-fadeIn">
      <div className="bg-white rounded-2xl p-8 w-[90%] max-w-md shadow-xl text-center">
        <h2 className="text-3xl font-bold mb-2">🎉 Congratulations!</h2>

        <p className="text-lg text-gray-700 mb-6">
          You found everyone in <span className="font-semibold">{time}s</span>!
        </p>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg mb-6 text-center font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={async () => {
            if (!name.trim()) return;
            await saveScore(puzzleId, name, time);
            onSubmit(name);
          }}
          disabled={!name.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg disabled:opacity-40"
        >
          Submit Score
        </button>
      </div>
    </div>
  );
}

export default CongratsDialog;
