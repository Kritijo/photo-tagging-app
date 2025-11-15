export function isHit(clickPosition, target){
  const TOLERANCE = 0.03;
  return (
    Math.abs(clickPosition.x - target.x) < TOLERANCE &&
    Math.abs(clickPosition.y - target.y) < TOLERANCE
  );
};


export function getNormalizedCoords(e) {
  const rect = e.target.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  return { x: +x.toFixed(3), y: +y.toFixed(3) };
}