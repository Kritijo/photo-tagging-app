import gif from "/assets/leaderboard.gif";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getLeaderboard } from "../firebase/leaderboardService";

function LeaderBoard() {
  const navigate = useNavigate();
  const { id, title } = useParams();
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    getLeaderboard(id).then(setLeaderboard);
  }, []);

  const gridLayout =
    "grid grid-cols-[70px_1fr_50px] md:grid-cols-[100px_1fr_70px] gap-2";
  return (
    <>
      <div className="mt-10 mx-auto w-[90%] md:w-[50%] bg-gradient-to-r from-red-300 to-pink-100 rounded-xl">
        <h2 className="text-4xl font-extrabold text-center font-josefin p-6">
          {title}
        </h2>
        <img src={gif} className="w-full h-[24vh] object-cover" />
        {/* Grid */}
        <div className="relative h-[40vh] md:h-[40vh] overflow-auto">
          <div
            className={`sticky top-0 left-0 ${gridLayout}
            bg-red-200 font-bold text-lg md:text-lg p-2`}
          >
            <div>Rank</div>
            <div>Username</div>
            <div>Time</div>
          </div>
          {leaderboard.map((value, i) => (
            <div
              className={`${gridLayout} pl-3 py-1 text-base font-medium`}
              key={value.createdAt}
            >
              <div>{i + 1}</div>
              <div>{value.name}</div>
              <div>{value.time}s</div>
            </div>
          ))}
        </div>
      </div>
      {/* Button */}
      <div className="flex justify-center">
        <button
          className="w-36 px-4 py-3 mt-6 mx-auto bg-gradient-to-r from-sky-400 to-blue-300
             text-white font-bold rounded-xl shadow-md
             hover:from-sky-500 hover:to-blue-400 transition-all"
          onClick={() => navigate("/")}
        >
          Go Back
        </button>
      </div>
    </>
  );
}

export default LeaderBoard;
