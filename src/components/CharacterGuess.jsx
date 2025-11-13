function CharacterGuess({
  clickPosition,
  characterOptions,
  sprites,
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
        {characterOptions.map((char) => (
          <button
            key={char}
            onClick={() => onSelect(char)}
            className="p-1 rounded-md hover:bg-[#f8e7ab] transition-colors"
          >
            <div className="flex justify-between items-center flex-wrap">
              {sprites[char] && (
                <img src={sprites[char]} alt={char} className="w-10 h-10" />
              )}
              <span>{char}</span>
            </div>
          </button>
        ))}
      </div>
    </>
  );
}

export default CharacterGuess;
