import illus from "../assets/illus.jpeg";
import pikachu from "../assets/pikachu.jpeg";

function StopWatch() {
  return (
    <div className="bg-white rounded-xl shadow-lg w-28 h-10 lg:w-48 lg:h-20 flex items-center justify-center">
      <span className="text-3xl lg:text-4xl font-bold">00:00</span>
    </div>
  );
}

function Characters() {
  return (
    <div className="flex gap-2">
      <div className="rounded-full border border-red-400 shadow-lg w-14 h-14 flex items-center justify-center">
        <img src={pikachu} className="rounded-full" />
      </div>
      <div className="rounded-full border border-red-400 shadow-lg w-14 h-14 flex items-center justify-center">
        <img src={pikachu} className="rounded-full" />
      </div>
      <div className="rounded-full border border-red-400 shadow-lg w-14 h-14 flex items-center justify-center">
        <img src={pikachu} className="rounded-full" />
      </div>
    </div>
  );
}

function Game() {
  return (
    <div>
      <div className="fixed min-w-full justify-center items-center md:justify-between gap-4 p-2 flex flex-col md:flex-row left-0 z-20 md:z-40">
        <StopWatch />
        <Characters />
      </div>
      <div className="max-w-screen overflow-auto">
        <img src={illus} className="min-w-[1024px]" alt="illustration" />
      </div>
    </div>
  );
}

export default Game;
