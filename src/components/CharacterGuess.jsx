import { useFloating, offset, flip, shift } from "@floating-ui/react";

function CharacterGuess({
  clickPosition,
  characterOptions,
  sprites,
  hits = {},
  onSelect,
}) {
  const { refs, floatingStyles } = useFloating({
    placement: "right-start",
    middleware: [offset(1), flip(), shift()],
  });
  return (
    <>
      <span
        key={`${clickPosition.x}-${clickPosition.y}`}
        ref={refs.setReference}
        className="absolute w-12 h-12 p-2 z-50 rounded-full border border-dashed border-gray-300 bg-black/40"
        style={{
          left: `${clickPosition.x * 100}%`,
          top: `${clickPosition.y * 100}%`,
          transform: "translate(-50%, -50%)",
        }}
      ></span>
      <div
        ref={refs.setFloating}
        className="absolute z-10 bg-gradient-to-br from-white to-blue-100 rounded-xl shadow-lg p-2 font-josefin border border-gray-300 flex flex-col gap-1"
        style={floatingStyles}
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
