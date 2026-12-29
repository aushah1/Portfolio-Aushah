// Lightweight drifting stars for phones. The animation runs on the graphics
// compositor, so it costs very little compared with the 3D version.
const layer = (count, size, seed) =>
  Array.from({ length: count }, (_, i) => {
    const x = (i * 61.8 + seed * 17) % 100;
    const y = (i * 38.2 + i * i * 7.3 + seed * 29) % 100;
    return `radial-gradient(circle at ${x.toFixed(1)}% ${y.toFixed(1)}%, rgba(255,255,255,0.7) 0 ${size}px, transparent ${size + 0.5}px)`;
  }).join(",");

const layers = [
  { backgroundImage: layer(40, 0.8, 1), animationDuration: "40s" },
  { backgroundImage: layer(20, 1.4, 2), animationDuration: "26s" },
  { backgroundImage: layer(7, 2.4, 3), animationDuration: "18s" },
];

const Stars = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
    {layers.map((style, i) => (
      <div key={i} className="stars-layer" style={style} />
    ))}
  </div>
);

export default Stars;
