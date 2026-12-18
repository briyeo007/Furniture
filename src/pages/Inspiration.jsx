import { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Icon from "../components/Icon/Icon";
import Img from "../components/Img/Img";
import PageIntro from "../components/PageIntro/PageIntro";
import RoomScene from "../components/RoomScene/RoomScene";
import { getProduct } from "../data/products";
import { ROOMS, ROOM_TYPES } from "../data/rooms";
import Reveal from "../components/Reveal/Reveal";
import "./Furniture.scss";
import "./Inspiration.scss";

export default function Inspiration() {
  const [params, setParams] = useSearchParams();
  const type = ROOM_TYPES.includes(params.get("room")) ? params.get("room") : "";
  const rooms = type ? ROOMS.filter((r) => r.type === type) : ROOMS;
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const room = rooms[index] ?? rooms[0];

  const select = (value) => {
    setIndex(0);
    setParams(value ? { room: value } : {}, { preventScrollReset: true });
  };
  const open = (i) => {
    setIndex(i);
    dialog.current.showModal();
  };
  const step = (by) => setIndex((i) => (i + by + rooms.length) % rooms.length);
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <>
      <PageIntro title="Rooms worth stealing from">
        Open any picture for a closer look. Where you see a plus sign, it leads to that piece of furniture.
      </PageIntro>

      <section className="wrap section--last" aria-label="Room gallery">
        <div className="tabs" role="group" aria-label="Room type">
          {["", ...ROOM_TYPES].map((t) => (
            <button key={t || "all"} type="button" aria-pressed={type === t} onClick={() => select(t)}>
              {t || "All rooms"} <span>{t ? ROOMS.filter((r) => r.type === t).length : ROOMS.length}</span>
            </button>
          ))}
        </div>

        <ul className="rooms">
          {rooms.map((r, i) => (
            <Reveal as="li" type="scale" threshold={0.1} key={r.id} className={`rooms__item ${r.id === "photo-side-table" ? "rooms__item--tall" : ""}`}>
              <button type="button" onClick={() => open(i)} aria-haspopup="dialog">
                <span className="rooms__image"><Img name={r.image} alt={r.alt} sizes="(min-width: 1024px) 60vw, 92vw" eager={i < 2} /></span>
                <span className="rooms__plate">
                  <span className="rooms__title">{r.title}</span>
                  <span className="rooms__type">{r.type}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </section>

      <dialog ref={dialog} className="look on-dark" aria-labelledby="look-title" onKeyDown={onKeyDown} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <div className="look__inner">
          <div className="look__bar">
            <button type="button" aria-label="Previous room" onClick={() => step(-1)}><Icon name="back" /></button>
            <button type="button" aria-label="Next room" onClick={() => step(1)}><Icon name="arrow" /></button>
            <button type="button" aria-label="Close" onClick={() => dialog.current.close()}><Icon name="close" /></button>
          </div>
          <div className={room.spots ? "" : "look__photo"}><RoomScene key={room.id} room={room} sizes="(min-width: 1024px) 70vw, 100vw" /></div>
          <div className="look__text">
            <h2 id="look-title" className="h-box">{room.title}</h2>
            <p>{room.text}</p>
            {room.spots && (
              <ul>
                {Object.keys(room.spots).map((slug) => <li key={slug}><Link className="link" to={`/furniture/${slug}`}>{getProduct(slug).name}</Link></li>)}
              </ul>
            )}
            {room.credit && <p className="look__credit">Photo: <a href={room.credit.url} target="_blank" rel="noopener">{room.credit.by}</a>, CC0 via Wikimedia Commons</p>}
          </div>
        </div>
      </dialog>
    </>
  );
}
