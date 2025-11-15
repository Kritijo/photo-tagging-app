function Characters({ characterOptions, sprites, hits = {} }) {
  return (
    <div className="flex gap-3 items-center justify-center">
      {characterOptions.map((character) => {
        const isHit = hits[character];

        const baseClasses =
          "flex items-center justify-center rounded-full border-r-2 border-b-2 border-black/90 shadow-md p-1 lg:p-2 transition-transform";

        const hitClasses = "bg-black/40 scale-95 opacity-60";
        const normalClasses =
          "bg-gradient-to-br from-[#f66] to-[#f8dbab] hover:scale-105";

        return (
          <div
            key={character}
            className={`${baseClasses} ${isHit ? hitClasses : normalClasses}`}
          >
            {sprites[character] ? (
              <img
                src={sprites[character]}
                alt={character}
                className="w-10 h-10 lg:w-14 lg:h-14 rounded-full object-contain drop-shadow-sm"
                style={isHit ? { filter: "grayscale(100%)" } : {}}
              />
            ) : (
              <span
                className={`text-xs font-josefin text-gray-700 px-2 ${
                  isHit ? "line-through" : ""
                }`}
              >
                {character}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Characters;
