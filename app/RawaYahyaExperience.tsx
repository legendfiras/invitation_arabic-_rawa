"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import {
  Countdown,
  GoogleMapsLink,
  OrnamentDivider,
  RevealGate,
} from "@/components/invitations";
import { numberFormatter } from "@/lib/demo-language";
import { CalendarLinks } from "./CalendarLinks";
import {
  birthdayImage,
  closingImage,
  copy,
  facultyImage,
  googleCalendarHref,
  heroImage,
  icsHref,
  invitationConfig,
  sealDate,
  themeSrc,
  venueMapsHref,
} from "./content";
import styles from "./rawa-yahya.module.css";

const formatNumber = numberFormatter(true);
const themeVolume = 0.62;

function fadeTheme(audio: HTMLAudioElement) {
  let started: number | null = null;
  const tick = (now: number) => {
    started ??= now;
    const progress = Math.min(1, Math.max(0, (now - started) / 1400));
    audio.volume = themeVolume * progress;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// Copied from the Arabic Luxury template unchanged.
function WaxSeal() {
  return (
    <svg viewBox="0 0 200 200" width="188" height="188" aria-hidden="true">
      <defs>
        <radialGradient id="al-wax" cx="37%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#F4E0A8" />
          <stop offset="34%" stopColor="#D9B45E" />
          <stop offset="66%" stopColor="#B18A3C" />
          <stop offset="88%" stopColor="#8A6B2A" />
          <stop offset="100%" stopColor="#5E4718" />
        </radialGradient>
        <radialGradient id="al-wax-sheen" cx="35%" cy="26%" r="46%">
          <stop offset="0%" stopColor="#FFF4D6" stopOpacity=".85" />
          <stop offset="100%" stopColor="#FFF4D6" stopOpacity="0" />
        </radialGradient>
        <filter id="al-wax-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
      </defs>
      <ellipse
        cx="100"
        cy="118"
        rx="82"
        ry="20"
        fill="#000"
        opacity=".42"
        filter="url(#al-wax-soft)"
      />
      <path
        d="M100 6 C118 6 120 18 136 22 C152 26 160 20 168 34 C176 48 168 58 174 74 C180 90 194 92 194 100 C194 108 180 110 174 126 C168 142 176 152 168 166 C160 180 152 174 136 178 C120 182 118 194 100 194 C82 194 80 182 64 178 C48 174 40 180 32 166 C24 152 32 142 26 126 C20 110 6 108 6 100 C6 92 20 90 26 74 C32 58 24 48 32 34 C40 20 48 26 64 22 C80 18 82 6 100 6 Z"
        fill="url(#al-wax)"
        stroke="#4E3A13"
        strokeWidth="1"
        strokeOpacity=".5"
      />
      <ellipse cx="86" cy="70" rx="52" ry="40" fill="url(#al-wax-sheen)" />
      <circle
        cx="100"
        cy="100"
        r="74"
        fill="none"
        stroke="#4A3712"
        strokeWidth="1.4"
        strokeOpacity=".55"
      />
      <circle
        cx="100"
        cy="100"
        r="70"
        fill="none"
        stroke="#F6E7B8"
        strokeWidth="0.8"
        strokeOpacity=".5"
      />
      <circle
        cx="100"
        cy="100"
        r="63"
        fill="none"
        stroke="#5A441A"
        strokeWidth="3"
        strokeOpacity=".65"
        strokeLinecap="round"
        strokeDasharray="0.01 7"
      />
      <circle
        cx="100"
        cy="100"
        r="55"
        fill="none"
        stroke="#4A3712"
        strokeWidth="1"
        strokeOpacity=".45"
      />
    </svg>
  );
}

const emptySubscribe = () => () => {};

function Portrait({
  src,
  width,
  height,
  alt,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
}) {
  return (
    <figure className={styles.plate}>
      <div className={styles.plateFrame}>
        <Image
          alt={alt}
          className={styles.plateImage}
          src={src}
          width={width}
          height={height}
          sizes="(max-width: 760px) 100vw, 760px"
        />
      </div>
    </figure>
  );
}

export function RawaYahyaExperience() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const sync = () => setPlaying(!audio.paused);
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    return () => {
      audio.removeEventListener("play", sync);
      audio.removeEventListener("pause", sync);
    };
  }, []);
  // Server and the first client paint share an empty origin so hydration
  // matches; the live origin is filled in immediately after.
  const pageUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "",
  );

  function openInvitation() {
    setOpened(true);
    const audio = audioRef.current;
    if (!audio) return;
    // play() has to run inside the tap. A later effect loses the gesture on iPhone.
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        setPlaying(true);
        fadeTheme(audio);
      })
      .catch(() => setPlaying(false));
  }

  function toggleTheme() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    audio.volume = themeVolume;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }

  return (
    <div className={styles.root} dir="rtl" lang="ar" data-opened={opened}>
      <section className={styles.hero}>
        <div className={styles.heroBackdrop} />
        {/* The template lays its type over a full-bleed photo. With the
            couple's own photo that put the names across their faces, so the
            photo takes the top of the screen on its own and fades into the ink,
            and the type sits beneath it. */}
        <div className={styles.heroMedia}>
          <Image
            alt={copy.hero.imageAlt}
            className={styles.heroImage}
            fill
            priority
            sizes="(max-width: 720px) 100vw, 640px"
            src={heroImage}
          />
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <h1 className={styles.names}>
              <span className={styles.person}>
                <span className={styles.name}>{copy.hero.first.name}</span>
                <span className={styles.lineage}>{copy.hero.first.lineage}</span>
              </span>
              <span className={styles.ampersand}>{copy.hero.and}</span>
              <span className={styles.person}>
                <span className={styles.name}>{copy.hero.second.name}</span>
                <span className={styles.lineage}>
                  {copy.hero.second.lineage}
                </span>
              </span>
            </h1>
            <OrnamentDivider
              className={`${styles.divider} ${styles.heroDivider}`}
            />
            <p className={styles.date}>{copy.hero.date}</p>
          </div>

          <div className={styles.scrollCue} aria-hidden="true">
            <i />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionWelcome}`}>
        <h2 className={styles.sectionLabel}>{copy.welcome.label}</h2>
        <p className={styles.welcomeLine}>{copy.welcome.line}</p>
      </section>

      <section className={styles.plateSection} aria-label={facultyImage.alt}>
        <Portrait
          src={facultyImage.src}
          width={facultyImage.width}
          height={facultyImage.height}
          alt={facultyImage.alt}
        />
      </section>

      <section className={`${styles.section} ${styles.sectionDetails}`}>
        <OrnamentDivider className={styles.divider} />
        <h2 className={styles.sectionLabel}>{copy.details.label}</h2>
        <Countdown
          targetDate={invitationConfig.start}
          completedMessage={copy.details.completed}
          formatNumber={formatNumber}
          unstyled
          className={styles.countdown}
          classNames={{
            unit: styles.countdownUnit,
            value: styles.countdownValue,
            label: styles.countdownLabel,
          }}
          labels={copy.details.units}
        />
        <dl className={styles.facts}>
          {copy.details.rows.map((row) => (
            <div className={styles.fact} key={row.term}>
              <dt className={styles.factTerm}>{row.term}</dt>
              <dd className={styles.factValue}>
                {row.value}
                {"note" in row && (
                  <span className={styles.factNote}>{row.note}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <div className={styles.actions}>
          <CalendarLinks
            icsHref={icsHref}
            googleHref={googleCalendarHref(pageUrl)}
            label={copy.details.calendar}
            googleAlt={copy.details.googleAlt}
            appleAlt={copy.details.appleAlt}
            className={styles.goldButton}
            altClassName={styles.calendarAlt}
          />
          <GoogleMapsLink
            className={styles.ghostButton}
            href={venueMapsHref}
            label={copy.details.directions}
          />
        </div>
      </section>

      <section className={styles.plateSection} aria-label={birthdayImage.alt}>
        <Portrait
          src={birthdayImage.src}
          width={birthdayImage.width}
          height={birthdayImage.height}
          alt={birthdayImage.alt}
        />
      </section>

      <section className={styles.plateSection} aria-label={copy.closing.imageAlt}>
        <Portrait
          src={closingImage.src}
          width={closingImage.width}
          height={closingImage.height}
          alt={copy.closing.imageAlt}
        />
      </section>

      <section className={`${styles.section} ${styles.sectionClosing}`}>
        <p className={styles.closingLine}>{copy.closing.line}</p>
        <p className={styles.signature}>{copy.closing.signature}</p>
      </section>

      <audio ref={audioRef} src={themeSrc} loop preload="auto" playsInline />
      {opened ? (
        <button
          type="button"
          className={styles.sound}
          aria-pressed={playing}
          aria-label={playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
          onClick={toggleTheme}
        >
          {playing ? (
            <Volume2 aria-hidden="true" size={18} strokeWidth={1.5} />
          ) : (
            <VolumeX aria-hidden="true" size={18} strokeWidth={1.5} />
          )}
        </button>
      ) : null}

      <RevealGate
        className={styles.gate}
        dir="rtl"
        open={opened}
        onOpen={openInvitation}
        label={copy.gate.hint}
      >
        <span className={styles.gateGrain} />
        <span className={styles.gateFrame} />
        <span className={styles.gateInner}>
          <span className={styles.gateOverline}>{copy.gate.overline}</span>
          <span className={styles.seal}>
            <WaxSeal />
            <span className={styles.sealMonogram} dir="rtl">
              <b>{invitationConfig.sealInitials[0]}</b>
              <i aria-hidden="true" />
              <b>{invitationConfig.sealInitials[1]}</b>
            </span>
          </span>
          <span className={styles.sealDate}>{sealDate}</span>
          <span className={styles.sealHint}>
            <span />
            {copy.gate.hint}
            <span />
          </span>
        </span>
      </RevealGate>
    </div>
  );
}
