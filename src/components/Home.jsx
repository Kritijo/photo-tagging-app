import heroImg from "/assets/hero.png";
import { Link } from "react-router-dom";
import { usePuzzles } from "../utils/usePuzzles";
import bouncingBall from "/bouncing-ball.svg";
import { HashLink } from "react-router-hash-link";

function Heading() {
  return (
    <>
      <div className="bg-gradient-to-r from-[#F8B9AB] via-[#f8e7ab] to-[#A9BCED] py-6 shadow-md">
        <h1 className="text-center text-5xl lg:text-6xl font-joti drop-shadow-lg">
          Where's the Pokemon?
        </h1>
      </div>
    </>
  );
}

function Hero() {
  return (
    <div className="mb-10 flex flex-col lg:flex-row bg-gradient-to-br from-[#fff8dc] to-[#ebe8be] rounded-3xl overflow-hidden">
      <div className="lg:w-1/2 p-2">
        <img
          src={heroImg}
          className="rounded-3xl w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          alt="hero"
        />
      </div>
      <div className="lg:w-1/2 flex flex-col justify-center items-center p-10 text-center">
        <HashLink smooth to="/#puzzles">
          <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-md transition-transform duration-500 hover:scale-105">
            <h2 className="text-3xl font-joti mb-4">Spot the Pokémon!</h2>
            <p className="text-lg lg:text-xl font-josefin">
              Can you spot 'em all? Dive into bustling scenes and pinpoint your
              favourite Pokémon hidden in plain sight.
            </p>
          </div>
        </HashLink>
      </div>
    </div>
  );
}

function PuzzleCard({ puzzleId, imageUrl, title, difficulty }) {
  return (
    <div className="bg-gradient-to-r from-[#d9d9d9] to-[#f8f4e6] rounded-3xl shadow-lg overflow-hidden transform hover:-translate-y-2 hover:rotate-1 transition-all duration-300">
      <div className="relative">
        <img
          src={imageUrl}
          className="rounded-t-3xl w-full h-56 object-cover"
          alt={title}
        />
        <span className="absolute top-2 right-2 bg-[#A9BCED] text-xs font-josefin px-3 py-1 rounded-full shadow-md">
          {difficulty}
        </span>
      </div>
      <h3 className="text-lg font-semibold font-josefin text-center p-1 bg-[#A9BCED]">
        {title}
      </h3>
      <div className="p-4">
        <Link to={`/game/${puzzleId}`}>
          <button className="bg-gradient-to-r from-[#3c548f] to-[#6781a3] text-white font-josefin text-lg rounded-3xl w-full py-2 px-10 cursor-pointer shadow-md hover:from-[#5a7193] hover:to-[#B9CDEA] active:scale-95 transition-all duration-300">
            Start
          </button>
        </Link>
      </div>
    </div>
  );
}

function Puzzles() {
  const puzzles = usePuzzles();
  if (!puzzles?.length)
    return <img src={bouncingBall} className="w-14 md:w-28" />;
  return (
    <div className="bg-gradient-to-tl from-[#f3caca] to-[#fcf3e3] rounded-3xl">
      <h2 className="text-4xl font-extrabold text-center font-josefin pt-6">
        Puzzles˚✧
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-5 lg:gap-12 p-8">
        {puzzles.map((puzzle) => (
          <PuzzleCard
            key={puzzle.id}
            puzzleId={puzzle.id}
            imageUrl={puzzle.imageUrl}
            title={puzzle.title}
            difficulty={puzzle.difficulty}
          />
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-purple-100 to-purple-300 text-center p-4">
      <p className="text-lg font-josefin">
        © {new Date().getFullYear()} Where's the Pokemon?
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
        <section id="puzzles">
          <Puzzles />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Home;
