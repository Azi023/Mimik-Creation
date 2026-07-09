/**
 * Fixed full-viewport grid overlay — the canvas texture of the Mimik skin.
 * Mounted once in App; sits at z:-1 so opaque sections cover it.
 */
const GridBackground = () => <div aria-hidden="true" className="grid-bg" />;

export default GridBackground;
