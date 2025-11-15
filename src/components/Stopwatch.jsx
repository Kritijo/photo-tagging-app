import { useState, useEffect } from "react";

function StopWatch({ finished }) {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    if (finished) return;
    const key = setInterval(() => {
      setCounter((count) => count + 1);
    }, 1000);

    return () => {
      clearInterval(key);
    };
  }, [finished]);

  const minutes = Math.floor(counter / 60);
  const seconds = counter % 60;

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  return (
    <div className="relative w-16 h-14 md:w-20 md:h-20 rounded-full bg-[#f66] border-2 border-black flex items-center justify-center shadow-md">
      <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-black"></div>
      <div className="absolute w-14 h-8 md:w-16 md:h-10 rounded-full bg-white border border-black flex items-center justify-center">
        <span className="text-lg font-josefin font-bold">
          {formattedMinutes}:{formattedSeconds}
        </span>
      </div>
    </div>
  );
}

export default StopWatch;
