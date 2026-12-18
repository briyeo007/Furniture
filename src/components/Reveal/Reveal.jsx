import useScrollAnimation from "../../hooks/useScrollAnimation";

// Gives subpages the same scroll reveals as the home page.
// type: "text", "scale", "slide-left" or "slide-right"
export default function Reveal({ as: Tag = "div", type = "text", delay, threshold = 0.2, className = "", ...rest }) {
  const [ref, isVisible] = useScrollAnimation({ threshold });
  const classes = [className, `anim-${type}`, delay && `delay-${delay}`, isVisible && "visible"];
  return <Tag ref={ref} className={classes.filter(Boolean).join(" ")} {...rest} />;
}
