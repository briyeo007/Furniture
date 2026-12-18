import Icon from "../components/Icon/Icon";
import Img from "../components/Img/Img";
import { CREATOR, SITE } from "../data/site";
import Reveal from "../components/Reveal/Reveal";
import "./Contact.scss";

const HELP = [
  ["Web publishing", "Turning designs into semantic, accessible, responsive pages."],
  ["Front-end development", "React interfaces, interaction and careful motion."],
  ["Redesigns", "Taking an older site and giving it a clearer structure and voice."],
];

const External = ({ href, children, className }) => (
  <a className={className} href={href} target="_blank" rel="noopener">{children}<span className="blind"> (opens in a new tab)</span></a>
);

export default function Contact() {
  return (
    <>
      <section className="ct wrap">
        <div className="ct__main">
          <Reveal as="h1" className="h1">Hello, I’m Brian.</Reveal>
          <Reveal as="p" className="ct__lead" delay={1}>I designed and built this site. If you’d like to work together or talk about the project, my website is the best place to reach me.</Reveal>
          <dl className="ct__card">
            <div><dt>Name</dt><dd>{CREATOR.name}</dd></div>
            <div><dt>Role</dt><dd>{CREATOR.role}</dd></div>
            <div><dt>Website</dt><dd><External className="link" href={CREATOR.website}>www.brianungjun.com</External></dd></div>
            <div><dt>GitHub</dt><dd><External className="link" href={CREATOR.github}>github.com/briyeo007</External></dd></div>
          </dl>
          <External className="btn ct__btn" href={CREATOR.website}>Start a Conversation <Icon name="arrow" size={20} /></External>
        </div>
        <Img className="ct__image" name="products/ines-lounge-chair-1" alt="Walnut and leather lounge chair, one of the concept pieces" sizes="(min-width: 1024px) 40vw, 92vw" eager />
      </section>

      <section className="section wrap">
        <Reveal as="h2" className="h2">What I can help with</Reveal>
        <div className="ct__help">{HELP.map(([title, text]) => <div key={title}><h3 className="h3">{title}</h3><p>{text}</p></div>)}</div>
      </section>

      <section className="section section--last wrap">
        <div className="ct__note on-dark">
          <p><strong>{SITE.credit}</strong></p>
          <p>{SITE.disclaimer}</p>
          <p>For orders, deliveries or customer service from the furniture retailer, please contact that company directly. I can’t help with those.</p>
        </div>
      </section>
    </>
  );
}
