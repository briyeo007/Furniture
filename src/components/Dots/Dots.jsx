// Slider dots. Each section styles its own `<block>__dot`, as on the original page.
export default function Dots({ block, labels, active, onSelect, selectOnHover = false }) {
  return (
    <div className={`${block}__dots`}>
      {labels.map((label, i) => (
        <button
          key={label}
          type="button"
          className={`${block}__dot ${active === i ? `${block}__dot--active` : ""}`}
          aria-label={`Show ${label}`}
          aria-current={active === i}
          onClick={() => onSelect(i)}
          onMouseEnter={selectOnHover ? () => onSelect(i) : undefined}
        />
      ))}
    </div>
  );
}
