"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { departments } from "./marketing-departments";
import styles from "./marketing-sections.module.css";

const media = "/assets/marketing";

function Chevron() {
  return <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>;
}

export function ClubDepartments() {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  function updateEdges() {
    const list = rail.current;
    if (!list) return;
    setEdges({
      start: list.scrollLeft <= 1,
      end: list.scrollLeft >= list.scrollWidth - list.clientWidth - 1,
    });
  }

  useEffect(() => {
    const observer = new ResizeObserver(updateEdges);
    if (rail.current) observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);

  function move(direction: number) {
    const list = rail.current;
    const cards = list?.children;
    if (!list || !cards || cards.length < 2) return;
    const step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    const index = direction > 0
      ? Math.floor((list.scrollLeft + 1) / step)
      : Math.ceil((list.scrollLeft - 1) / step);
    list.scrollTo({
      left: (index + direction) * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  return (
    <section id="solutions" className={styles.departments} aria-labelledby="across-the-club">
      <div className={`${styles.shell} ${styles.departmentsHead}`}>
        <h2 id="across-the-club">Across the club.</h2>
        <div className={styles.railControls}>
          <button type="button" className={`${styles.round} ${styles.previous}`} aria-label="Previous department" aria-controls="department-rail" disabled={edges.start} onClick={() => move(-1)}><Chevron /></button>
          <button type="button" className={styles.round} aria-label="Next department" aria-controls="department-rail" disabled={edges.end} onClick={() => move(1)}><Chevron /></button>
        </div>
      </div>
      <ul ref={rail} id="department-rail" className={styles.departmentRail} aria-label="Club departments" tabIndex={0} onScroll={updateEdges} onKeyDown={onKeyDown}>
        {departments.map((department) => (
          <li key={department.id} className={styles.department} id={department.id}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element -- supplied WebP already sized for the carousel */}
              <img src={`${media}/${department.image}`} alt={department.alt} width={department.width} height={department.height} loading="lazy" />
            </figure>
            <h3>{department.title}</h3>
            <p>{department.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const films = [
  {
    id: "dining", label: "Dining", heading: ["From table to", "member account."],
    cover: "dining.webp", alt: "The club dining room ready for service", seconds: 17,
    description: "Follow one lunch order from the dining room to the kitchen, through stock deductions and onto the member’s account.",
  },
  {
    id: "events", label: "Events", heading: ["From event plan", "to guest list."],
    cover: "films/events-cover.webp", alt: "Candlelight and a glass of cranberry fizz at the club Christmas party", seconds: 15,
    description: "Watch Privana Assist build the Christmas party timeline, then see a member book their place in the app.",
  },
  {
    id: "element", label: "Element", heading: ["Before the", "lobby fills."],
    cover: "films/element-cover.webp", alt: "A purple installer fitting an environmental sensor in the club lobby", seconds: 20,
    description: "Follow a lobby sensor into Privana Element. See how Assist uses sample air-quality readings to suggest when to boost ventilation before guests arrive.",
  },
];

function adjacentFilm(index: number, direction: number) {
  return (index + direction + films.length) % films.length;
}

export function ClubFilms() {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const watchButton = useRef<HTMLButtonElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const film = films[selected];
  const current = playing === null ? null : films[playing];

  function chooseWithKeyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next;
    switch (event.key) {
      case "ArrowLeft": next = adjacentFilm(index, -1); break;
      case "ArrowRight": next = adjacentFilm(index, 1); break;
      case "Home": next = 0; break;
      case "End": next = films.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  function openFilm() {
    setPlaying(selected);
    dialog.current?.showModal();
  }

  function stopFilm() {
    video.current?.pause();
    setPlaying(null);
    watchButton.current?.focus();
  }

  function changeFilm(direction: number) {
    if (playing === null) return;
    video.current?.pause();
    setPlaying(adjacentFilm(playing, direction));
  }

  return (
    <section id="connected-platform" className={`${styles.shell} ${styles.serviceStory}`} aria-label="Club films">
      <div className={styles.storyImage}>
        {/* eslint-disable-next-line @next/next/no-img-element -- supplied WebP cover */}
        <img src={`${media}/${film.cover}`} alt={film.alt} loading="lazy" />
      </div>
      <div className={styles.storyCopy}>
        <div className={styles.filmPicker} role="tablist" aria-label="Choose a club film">
          {films.map((option, index) => (
            <button key={option.id} ref={(node) => { tabs.current[index] = node; }} id={`choose-${option.id}`} type="button" role="tab"
              aria-selected={selected === index} aria-controls={`story-${option.id}`} tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)} onKeyDown={(event) => chooseWithKeyboard(event, index)}>{option.label}</button>
          ))}
        </div>
        {films.map((option, index) => (
          <div key={option.id} id={`story-${option.id}`} role="tabpanel" aria-labelledby={`choose-${option.id}`} hidden={selected !== index}>
            <h2>{option.heading[0]}<br />{option.heading[1]}</h2>
            <p className={styles.filmSummary}>{option.description}</p>
            <button ref={selected === index ? watchButton : null} type="button" className={`${styles.button} ${styles.watch}`} aria-haspopup="dialog" onClick={openFilm}>
              <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 12 7-12 7Z" /></svg>
              Watch the {option.seconds}-second film
            </button>
          </div>
        ))}
      </div>
      <dialog ref={dialog} className={styles.filmDialog} aria-label={current ? `${current.label} club film` : "Club film"} onClose={stopFilm}>
        <div className={styles.filmTools}>
          <button type="button" className={`${styles.round} ${styles.previous}`} aria-label="Previous film" onClick={() => changeFilm(-1)}><Chevron /></button>
          <button type="button" className={styles.round} aria-label="Next film" onClick={() => changeFilm(1)}><Chevron /></button>
          <button type="button" className={`${styles.round} ${styles.closeFilm}`} aria-label="Close film" autoFocus onClick={() => dialog.current?.close()}>
            <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        {current && (
          <video key={current.id} ref={video} controls autoPlay playsInline
            src={`${media}/films/${current.id}.mp4`} poster={`${media}/films/${current.id}-poster.webp`} />
        )}
      </dialog>
    </section>
  );
}
