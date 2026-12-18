import "./Palette.scss";

export default function Palette({ colors, large = false }) {
  return (
    <ul className={`palette ${large ? "palette--large" : ""}`} aria-label="Colour palette">
      {colors.map(([name, hex]) => (
        <li key={name}><i style={{ background: hex }} /><span>{name}</span></li>
      ))}
    </ul>
  );
}
