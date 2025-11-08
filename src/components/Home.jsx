import heroImg from "/assets/hero.jpeg";
import { Link } from "react-router-dom";
import puzzles from "../utils/puzzles";

function Heading() {
  return (
    <>
      <div className="flex sticky top-0 flex-col h-[10vh]">
        <div className="bg-[#F8B9AB] h-1/4"></div>
        <div className="bg-[#f8e7ab] h-1/2">
          <h1 className="pl-2 lg:pl-5 text-4xl lg:text-5xl font-joti">
            Where's Pikachu?
          </h1>
        </div>
        <div className="bg-white h-1/5"></div>
      </div>
    </>
  );
}

function Hero() {
  return (
    <div className="mb-10 flex flex-col lg:flex-row bg-[#ebe8be] rounded-3xl">
      <div className="p-2">
        <img src={heroImg} className="rounded-3xl h-full w-full"></img>
      </div>
      <div className="font-josefin flex flex-col gap-10 justify-center items-center text-center text-xl lg:text-2xl p-4 lg:p-10">
        <p>
          Can you spot 'em all? Dive into bustling scenes and pinpoint your
          favourite Pokémon hidden in plain sight.
        </p>
        <p>
          Test your eyes, challenge the clock, and become the ultimate
          Poké-detective!
        </p>
      </div>
    </div>
  );
}

function PuzzleCard({ puzzleId, imageUrl, title }) {
  return (
    <div className="bg-[#D9D9D9] rounded-3xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300">
      <div className="flex-1">
        <img src={imageUrl} className="rounded-t-3xl" />
        <h3 className="text-lg font-semibold font-josefin text-center p-1 bg-[#8092c0]">
          {title}
        </h3>
      </div>
      <div className="p-4">
        <Link to={`/game/${puzzleId}`}>
          <button className="bg-[#A9BCED] font-josefin text-lg rounded-3xl w-full py-2 px-10 cursor-pointer shadow-md hover:bg-[#8FA9D0] transition-colors duration-300">
            Start
          </button>
        </Link>
      </div>
    </div>
  );
}

function Puzzles() {
  return (
    <div className="bg-[#F0E0C2] rounded-3xl p-2 lg:p-4">
      <h2 className="text-4xl font-extrabold text-center font-josefin my-2">
        Puzzles
      </h2>
      <div className="grid m-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-12">
        {puzzles.map((puzzle) => (
          <PuzzleCard
            key={puzzle.id}
            puzzleId={puzzle.id}
            imageUrl={puzzle.imageUrl}
            title={puzzle.title}
          />
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#D9D9D9] text-center p-4">
      <p className="text-lg font-josefin">
        © {new Date().getFullYear()} Where's Pikachu?
      </p>
    </footer>
  );
}

function Home() {
  return (
    <>
      <Heading />
      <main className="max-w-6xl mx-auto p-6 min-h-screen">
        <Hero />
        <Puzzles />
      </main>
      <Footer />
    </>
  );
}

export default Home;
