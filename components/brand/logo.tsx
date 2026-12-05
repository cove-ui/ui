// The Cove mark: a squircle key cap in true isometric, drawn with one even line.
// Stroke takes currentColor; the faces take the surface behind it so the cap occludes itself.
import * as React from "react";

export const MARK = {
  bottom: "M76.6 73.8L66.4 79.5L62.2 81.6L58.8 82.9L55.7 83.8L52.8 84.3L50.0 84.4L47.2 84.3L44.3 83.8L41.2 82.9L37.8 81.6L33.6 79.5L23.4 73.8L13.5 67.9L9.9 65.4L7.6 63.5L6.1 61.7L5.2 60.0L4.9 58.4L5.2 56.8L6.1 55.1L7.6 53.3L9.9 51.4L13.5 49.0L23.4 43.1L33.6 37.3L37.8 35.3L41.2 33.9L44.3 33.1L47.2 32.6L50.0 32.4L52.8 32.6L55.7 33.1L58.8 33.9L62.2 35.3L66.4 37.3L76.6 43.1L86.5 49.0L90.1 51.4L92.4 53.3L93.9 55.1L94.8 56.8L95.1 58.4L94.8 60.0L93.9 61.7L92.4 63.5L90.1 65.4L86.5 67.9Z",
  sides: "M4.9 41.6L4.9 58.4M95.1 41.6L95.1 58.4",
  top: "M76.6 56.9L66.4 62.7L62.2 64.7L58.8 66.1L55.7 66.9L52.8 67.4L50.0 67.6L47.2 67.4L44.3 66.9L41.2 66.1L37.8 64.7L33.6 62.7L23.4 56.9L13.5 51.0L9.9 48.6L7.6 46.7L6.1 44.9L5.2 43.2L4.9 41.6L5.2 40.0L6.1 38.3L7.6 36.5L9.9 34.6L13.5 32.1L23.4 26.2L33.6 20.5L37.8 18.4L41.2 17.1L44.3 16.2L47.2 15.7L50.0 15.6L52.8 15.7L55.7 16.2L58.8 17.1L62.2 18.4L66.4 20.5L76.6 26.2L86.5 32.1L90.1 34.6L92.4 36.5L93.9 38.3L94.8 40.0L95.1 41.6L94.8 43.2L93.9 44.9L92.4 46.7L90.1 48.6L86.5 51.0Z",
  inset: "M64.6 50.0L58.5 53.4L55.9 54.6L53.8 55.3L51.9 55.7L50.0 55.9L48.1 55.7L46.2 55.3L44.1 54.6L41.5 53.4L35.4 50.0L29.5 46.5L27.4 45.0L26.2 43.8L25.5 42.7L25.3 41.6L25.5 40.5L26.2 39.4L27.4 38.2L29.5 36.7L35.4 33.2L41.5 29.7L44.1 28.6L46.2 27.9L48.1 27.5L50.0 27.3L51.9 27.5L53.8 27.9L55.9 28.6L58.5 29.7L64.6 33.2L70.5 36.7L72.6 38.2L73.8 39.4L74.5 40.5L74.7 41.6L74.5 42.7L73.8 43.8L72.6 45.0L70.5 46.5Z",
  stroke: 6.93,
};

export function CoveMark({ className, face = "var(--cove-canvas)", title }: { className?: string; face?: string; title?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title} focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth={MARK.stroke} strokeLinejoin="round" strokeLinecap="round">
        <path d={MARK.bottom} fill={face} />
        <path d={MARK.sides} />
        <path d={MARK.top} fill={face} />
        <path d={MARK.inset} />
      </g>
    </svg>
  );
}
