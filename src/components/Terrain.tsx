import terrainMarkup from "../../public/images/terrain.svg?raw";

/**
 * The contour sheet behind the hero.
 *
 * It is inlined rather than used as a background-image so the contour
 * strokes themselves can be drawn in on load. Every path carries
 * pathLength="1", so one dash animation draws them all at the same rate
 * regardless of how long each contour actually is.
 */
function Terrain() {
  return (
    <div
      className="terrain"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: terrainMarkup }}
    />
  );
}

export default Terrain;
