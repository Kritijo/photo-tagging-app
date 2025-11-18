const Marker = ({ characterOptions, hits, positions }) => {
  return (
    <>
      {characterOptions.map((character) => {
        if (!hits[character]) return null;

        const pos = positions[character];

        return (
          <div
            key={character}
            className="absolute text-3xl"
            style={{
              left: `${pos.x * 100}%`,
              top: `${pos.y * 100}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            ⭕️
          </div>
        );
      })}
    </>
  );
};

export default Marker;
