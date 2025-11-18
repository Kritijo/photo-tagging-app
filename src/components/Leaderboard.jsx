import gif from "/assets/leaderboard.gif";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getLeaderboard } from "../firebase/leaderboardService";

function LeaderBoard() {
  const navigate = useNavigate();
  const { id, title } = useParams();
  const [leaderboard, setLeaderboard] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getLeaderboard(id, showAll ? "all" : 10)
      .then((data) => setLeaderboard(data))
      .finally(() => setLoading(false));
  }, [id, showAll]);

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
          {loading ? (
            <div className="text-center p-4 text-lg font-medium">Loading…</div>
          ) : leaderboard.length === 0 ? (
            <div className="text-center p-4 text-lg font-medium">
              No scores yet!
            </div>
          ) : (
            leaderboard.map((value, i) => (
              <div
                className={`${gridLayout} pl-3 py-1 text-base font-medium`}
                key={value.id}
              >
                <div>{i + 1}</div>
                <div>{value.name}</div>
                <div>{value.time}s</div>
              </div>
            ))
          )}
        </div>
        {leaderboard.length > 0 && (
          <button
            onClick={() => setShowAll((v) => !v)}
            className="w-full py-3 mt-2 bg-red-200 hover:bg-red-300 rounded-b-xl font-semibold transition-colors"
          >
            {showAll ? "Show Top 10 ↑" : "Show Full Leaderboard ↓"}
          </button>
        )}
      </div>
      {/* Button */}
      <div className="flex justify-center">
        <button
          className="w-36 px-4 py-3 mt-6 mx-auto bg-gradient-to-r from-sky-500 to-blue-400
             text-white font-bold rounded-xl shadow-md
             hover:from-sky-500 hover:to-blue-300 transition-all"
          onClick={() => navigate("/")}
        >
          Go Back
        </button>
      </div>
    </>
  );
}

export default LeaderBoard;
