import Reveal from "../Reveal/Reveal";
import "./PageIntro.scss";

export default function PageIntro({ title, children }) {
  return (
    <header className="intro wrap">
      <Reveal as="h1" className="h1">{title}</Reveal>
      {children && <Reveal as="p" className="intro__text" delay={1}>{children}</Reveal>}
    </header>
  );
}
