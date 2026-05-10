import { forwardRef } from 'react';

const RenderedCanvas = forwardRef(function RenderedCanvas({ html, isTransitioning }, ref) {
  return (
    <div className="canvas-shell">
      <div
        ref={ref}
        className={`rendered-canvas ${isTransitioning ? 'is-transitioning' : ''}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
});

export default RenderedCanvas;
