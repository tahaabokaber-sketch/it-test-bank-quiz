// Renders question text exactly as extracted from the PDF, with the original
// subscripts (~2~) and superscripts (^2^) turned into real <sub>/<sup> tags.
const TOKEN = /(~[^~]+~|\^[^^]+\^)/g

export default function RichText({ text, className = '' }) {
  const parts = String(text).split(TOKEN).filter((p) => p !== '')
  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.length > 2 && part.startsWith('~') && part.endsWith('~')) {
          return <sub key={i} className="text-[0.72em]">{part.slice(1, -1)}</sub>
        }
        if (part.length > 2 && part.startsWith('^') && part.endsWith('^')) {
          return <sup key={i} className="text-[0.72em]">{part.slice(1, -1)}</sup>
        }
        return <span key={i}>{part}</span>
      })}
    </span>
  )
}
