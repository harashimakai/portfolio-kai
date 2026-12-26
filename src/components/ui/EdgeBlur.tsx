// Constants

const LAYERS = 8;

// Edge blur

export default function EdgeBlur() {
  return (
    <div
      className="edge-blur"
      aria-hidden="true"
    >
      {Array.from({ length: LAYERS }, (_, i) => (
        <span
          key={i}
          className="edge-blur-layer"
        />
      ))}
    </div>
  );
}
