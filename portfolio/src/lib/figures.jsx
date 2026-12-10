// A result's headline figure: "200 TB", "80%", "8,000+", "500+".
const FIGURE = /(\d[\d,.]*(?:\s?TB|%|\+))/;

/** The text with its figures in <strong>, so a skim still catches the numbers. */
export function withFigures(text) {
  return text.split(FIGURE).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}
