"use client";

import Image from "next/image";
import { useMemo } from "react";

const palette = [
  {
    name: "Atlantic Blue",
    hex: "#2155FF",
    description: "Confident navigation, coastal energy."
  },
  {
    name: "Sunrise Amber",
    hex: "#FF9D1C",
    description: "Weekend warmth, sunrise optimism."
  },
  {
    name: "Slate Harbour",
    hex: "#11161F",
    description: "Editorial clarity, trusted voice."
  },
  {
    name: "Mist Grey",
    hex: "#F5F7F9",
    description: "Breezy whitespace, modern calm."
  }
];

export default function Page() {
  const paletteWithStyle = useMemo(
    () =>
      palette.map((item) => ({
        ...item,
        style: {
          background: item.hex
        }
      })),
    []
  );

  return (
    <main>
      <article className="card">
        <div className="badge">
          <span />
          Brand Deck
        </div>

        <header className="headline">
          <h1>52weekends.co.uk Brandmark</h1>
          <p>
            A nimble logo system shaped around spontaneous getaways. The mark
            pairs a calendar-inspired “52” loop with a compass rose and flight
            trail, celebrating the promise that every weekend holds a new story
            across the UK and just beyond it.
          </p>
        </header>

        <section className="logo-preview">
          <div className="logo-preview__primary">
            <Image
              src="/logo.svg"
              alt="52weekends.co.uk logo concept"
              width={520}
              height={180}
              priority
            />
          </div>
          <div className="tagline">
            Versatile lock-up for mastheads, favicons, and merch. The stylised
            numeral doubles as a location pin, while the weekend arc keeps the
            identity upbeat and in motion.
          </div>
        </section>

        <section className="palette">
          <h2>Colour Story</h2>
          <div className="palette__swatches">
            {paletteWithStyle.map((item) => (
              <div className="swatch" key={item.name}>
                <div className="swatch__preview" style={item.style} />
                <div className="swatch__label">{item.name}</div>
                <div>{item.hex}</div>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="logic">
          <h2>Logo Logic</h2>
          <div className="logic__grid">
            <div className="logic__tile">
              <h3>Weekend Rhythm</h3>
              <p>
                Circular “52” loop echoes a calendar cycle — 52 weekends ready
                to fill with micro-adventures.
              </p>
            </div>
            <div className="logic__tile">
              <h3>Momentum Trail</h3>
              <p>
                Warm orange path hints at trains, flights, and coastal roads,
                highlighting short escape spontaneity.
              </p>
            </div>
            <div className="logic__tile">
              <h3>Global Welcome</h3>
              <p>
                Balanced typography and compass spark invite travellers beyond
                the UK, adaptable for extended journeys.
              </p>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
