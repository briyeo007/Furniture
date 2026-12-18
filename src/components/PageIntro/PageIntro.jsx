import "./PageIntro.scss";

export default function PageIntro({ title, children }) {
  return (
    <header className="intro wrap">
      <h1 className="intro__title">{title}</h1>
      {children && <p className="intro__text">{children}</p>}
    </header>
  );
}
