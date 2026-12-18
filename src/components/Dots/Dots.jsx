export default function Dots({ labels, active, onSelect, className = "" }) {
  return (
    <div className={`dots ${className}`}>
      {labels.map((label, i) => (
        <button key={label} type="button" aria-label={`Show ${label}`} aria-current={active === i} onClick={() => onSelect(i)} />
      ))}
    </div>
  );
}
