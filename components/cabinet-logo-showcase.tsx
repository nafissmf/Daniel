"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import { Icon } from "@/components/icon";
import { cabinetPhilosophy, site, type LogoPartId } from "@/lib/content";

const LOGO_LAYERS: {
  id: Exclude<LogoPartId, "all">;
  src: string;
  label: string;
}[] = [
  { id: "layar", src: "/images/logo-part-layar.png", label: "Sorot bagian Layar pada logo" },
  { id: "ombak", src: "/images/logo-part-ombak.png", label: "Sorot bagian Ombak pada logo" },
  { id: "bintang", src: "/images/logo-part-bintang.png", label: "Sorot bagian Bintang pada logo" },
];

const PART_LABELS: Record<LogoPartId, string> = {
  all: "Arahkan kursor atau pilih bagian logo",
  layar: "Sorotan · Layar",
  ombak: "Sorotan · Ombak",
  bintang: "Sorotan · Bintang",
};

/**
 * Interactive philosophy and logo spotlight showcase for Kabinet Senyawa Berlabuh.
 */
export function CabinetLogoShowcase() {
  const [selected, setSelected] = useState<LogoPartId>("all");
  const [hovered, setHovered] = useState<LogoPartId | null>(null);

  const activePart: LogoPartId = hovered ?? selected;

  const handlePointerEnter = (id: LogoPartId) => (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") {
      setHovered(id);
    }
  };

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") {
      setHovered(null);
    }
  };

  const toggleSelect = (id: LogoPartId) => {
    setSelected((prev) => (id !== "all" && prev === id ? "all" : id));
  };

  return (
    <>
      <div className="about">
        <div>
          <span className="dash" />
          <small>Tentang {site.cabinet}</small>
          <h2 className="big">Senyawa Berlabuh</h2>
          <blockquote className="about-quote">
            “{cabinetPhilosophy.quote}”
            <cite>— {cabinetPhilosophy.quoteSource}</cite>
          </blockquote>
          <div className="about-meaning">
            <div>
              <strong>
                {cabinetPhilosophy.senyawa.word}{" "}
                <span>{cabinetPhilosophy.senyawa.phonetic}</span>
              </strong>
              <p>{cabinetPhilosophy.senyawa.meaning}</p>
            </div>
            <div>
              <strong>
                {cabinetPhilosophy.berlabuh.word}{" "}
                <span>{cabinetPhilosophy.berlabuh.phonetic}</span>
              </strong>
              <p>{cabinetPhilosophy.berlabuh.meaning}</p>
            </div>
          </div>
        </div>

        <div className="about-emblem">
          <div
            className="emblem-stage"
            role="img"
            aria-label="Logo interaktif Kabinet Senyawa Berlabuh"
            onPointerLeave={handlePointerLeave}
          >
            {LOGO_LAYERS.map((layer) => {
              const state =
                activePart === "all"
                  ? "full"
                  : activePart === layer.id
                    ? "active"
                    : "muted";
              return (
                <div
                  key={layer.id}
                  className="emblem-part"
                  data-part={layer.id}
                  data-state={state}
                  style={{ "--part-img": `url('${layer.src}')` } as CSSProperties}
                >
                  <img src={layer.src} alt="" width={552} height={599} />
                </div>
              );
            })}

            {LOGO_LAYERS.map((layer) => (
              <button
                key={`hit-${layer.id}`}
                type="button"
                className={`emblem-hit emblem-hit-${layer.id}`}
                aria-label={layer.label}
                aria-pressed={selected === layer.id}
                onPointerEnter={handlePointerEnter(layer.id)}
                onPointerLeave={handlePointerLeave}
                onFocus={() => setHovered(layer.id)}
                onBlur={() => setHovered(null)}
                onClick={() => toggleSelect(layer.id)}
              />
            ))}
          </div>

          <span className="emblem-hint" data-active={activePart !== "all" ? "true" : undefined}>
            {PART_LABELS[activePart]}
          </span>

          <div className="script">
            Senyawa Merekat,
            <br />
            Berlabuh Bermanfaat
          </div>
        </div>
      </div>

      <div className="logo-tabs" role="group" aria-label="Pilih bagian makna logo">
        {cabinetPhilosophy.logoMeanings.map((item) => (
          <button
            key={`tab-${item.id}`}
            type="button"
            className="logo-tab"
            aria-pressed={activePart === item.id}
            onClick={() => toggleSelect(item.id)}
          >
            {item.shortLabel}
          </button>
        ))}
      </div>

      <div className="logo-grid" onPointerLeave={handlePointerLeave}>
        {cabinetPhilosophy.logoMeanings.map((item) => {
          const isActive = activePart === item.id;
          const isSpotlight = activePart !== "all" && isActive;
          return (
            <button
              key={item.id}
              type="button"
              className="card logo-card"
              data-part={item.id}
              data-active={isActive ? "true" : undefined}
              data-spotlight={isSpotlight ? "true" : undefined}
              aria-pressed={selected === item.id}
              onPointerEnter={handlePointerEnter(item.id)}
              onPointerLeave={handlePointerLeave}
              onFocus={() => setHovered(item.id)}
              onBlur={() => setHovered(null)}
              onClick={() => toggleSelect(item.id)}
            >
              <span className="logo-ic">
                <Icon name={item.icon} size={20} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </button>
          );
        })}
      </div>
    </>
  );
}
