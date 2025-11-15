function CharacterGuess({
  clickPosition,
  characterOptions,
  sprites,
  hits = {},
  onSelect,
}) {
  return (
    <>
      <span
        className="absolute w-12 h-12 p-2 z-50 rounded-full border border-gray-300  border-dashed bg-black/40"
        style={{
          left: `${clickPosition.x * 100}%`,
          top: `${clickPosition.y * 100}%`,
          transform: "translate(-50%, -50%)",
        }}
      ></span>
      <div
        className="absolute z-10 bg-gradient-to-br from-white to-blue-100 rounded-xl shadow-lg p-2 font-josefin border border-gray-300 flex flex-col gap-1"
        style={{
          left: `${clickPosition.x * 100}%`,
          top: `${clickPosition.y * 100}%`,
          transform: "translate(15%, 1%)",
        }}
      >
        {characterOptions.map((character) => {
          const isHit = hits[character];
          return (
            <button
              key={character}
              onClick={() => onSelect(character)}
              className="p-1 rounded-md hover:bg-[#f8e7ab] transition-colors"
            >
              <div className="flex justify-between items-center flex-wrap">
                {sprites[character] && (
                  <img
                    src={sprites[character]}
                    alt={character}
                    className="w-10 h-10"
                    style={isHit ? { filter: "grayscale(100%)" } : {}}
                  />
                )}
                {isHit ? (
                  <span className="line-through">{character}</span>
                ) : (
                  <span>{character}</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}

export default CharacterGuess;
