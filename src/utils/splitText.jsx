export function splitTextToChars(text) {
  return text.split('').map((char, i) => (
    <span key={i} className="split-char" style={{ perspective: '600px' }}>
      <span data-char>{char === ' ' ? '\u00A0' : char}</span>
    </span>
  ))
}
