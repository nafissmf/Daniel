"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/icon";
import { gallery } from "@/lib/content";

const COPIES = 3;
const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * 3D Coverflow stack portrait carousel with seamless infinite wrap-around.
 */
export function GalleryCarousel() {
  const total = gallery.length;
  const [active, setActive] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const trackRef = useRef<HTMLDivElement>(null);
  const pendingDomRef = useRef<number | null>(null);
  const settledRealRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const debounceRef = useRef<number | null>(null);
  const initializedRef = useRef(false);

  const getSlideCenterLeft = useCallback((track: HTMLDivElement, slide: HTMLElement) => {
    return slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
  }, []);

  const getSetWidth = useCallback(
    (track: HTMLDivElement) => {
      const first = track.children[0] as HTMLElement | undefined;
      const middleFirst = track.children[total] as HTMLElement | undefined;
      return first && middleFirst ? middleFirst.offsetLeft - first.offsetLeft : 0;
    },
    [total],
  );

  const getNearestDomIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return total;
    const slides = track.children;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let best = total;
    let bestDist = Number.POSITIVE_INFINITY;
    for (let i = 0; i < slides.length; i++) {
      const slide = slides[i] as HTMLElement;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    return best;
  }, [total]);

  const recenterToMiddle = useCallback(
    (track: HTMLDivElement, domIndex: number) => {
      if (domIndex >= total && domIndex < total * 2) return domIndex;
      const setWidth = getSetWidth(track);
      if (!setWidth) return domIndex;
      const middleDom = total + mod(domIndex, total);
      const setsToShift = Math.round((middleDom - domIndex) / total);
      track.scrollLeft += setsToShift * setWidth;
      return middleDom;
    },
    [getSetWidth, total],
  );

  const goToDom = useCallback(
    (domIndex: number) => {
      const track = trackRef.current;
      if (!track) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        const middleDom = total + mod(domIndex, total);
        const middleSlide = track.children[middleDom] as HTMLElement | undefined;
        if (!middleSlide) return;
        pendingDomRef.current = null;
        track.scrollLeft = getSlideCenterLeft(track, middleSlide);
        const realIndex = mod(middleDom, total);
        setActive(realIndex);
        if (realIndex !== settledRealRef.current) {
          settledRealRef.current = realIndex;
          setAnnouncement(`Foto ${realIndex + 1} dari ${total}`);
        }
        return;
      }

      let targetDom = domIndex;
      if (targetDom < 1 || targetDom > total * COPIES - 2) {
        const normalized = total + mod(targetDom, total);
        const setWidth = getSetWidth(track);
        if (setWidth) {
          const setsToShift = Math.round((normalized - targetDom) / total);
          track.scrollLeft += setsToShift * setWidth;
        }
        targetDom = normalized;
      }

      const slide = track.children[targetDom] as HTMLElement | undefined;
      if (!slide) return;

      pendingDomRef.current = targetDom;
      setActive(mod(targetDom, total));
      track.scrollTo({ left: getSlideCenterLeft(track, slide), behavior: "smooth" });
    },
    [getSetWidth, getSlideCenterLeft, total],
  );

  const step = useCallback(
    (delta: number) => {
      const baseDom = pendingDomRef.current ?? getNearestDomIndex();
      goToDom(baseDom + delta);
    },
    [getNearestDomIndex, goToDom],
  );

  const goToReal = useCallback(
    (realIndex: number) => {
      const baseDom = pendingDomRef.current ?? getNearestDomIndex();
      let delta = realIndex - mod(baseDom, total);
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      goToDom(baseDom + delta);
    },
    [getNearestDomIndex, goToDom, total],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (!initializedRef.current) {
      initializedRef.current = true;
      const initialSlide = track.children[total] as HTMLElement | undefined;
      if (initialSlide) {
        track.scrollLeft = getSlideCenterLeft(track, initialSlide);
      }
    }

    const handleSettle = () => {
      const nearestDom = getNearestDomIndex();
      pendingDomRef.current = null;
      const centeredDom = recenterToMiddle(track, nearestDom);
      const realIndex = mod(centeredDom, total);
      setActive(realIndex);
      if (realIndex !== settledRealRef.current) {
        settledRealRef.current = realIndex;
        setAnnouncement(`Foto ${realIndex + 1} dari ${total}`);
      }
    };

    const clearPendingOnUserInput = () => {
      pendingDomRef.current = null;
    };

    const supportsScrollEnd = "onscrollend" in window;

    const onScroll = () => {
      if (pendingDomRef.current === null && rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          let nearestDom = getNearestDomIndex();
          if (nearestDom <= 1 || nearestDom >= total * COPIES - 2) {
            nearestDom = recenterToMiddle(track, nearestDom);
          }
          const realIndex = mod(nearestDom, total);
          setActive((prev) => (prev === realIndex ? prev : realIndex));
        });
      }
      if (!supportsScrollEnd) {
        if (debounceRef.current !== null) window.clearTimeout(debounceRef.current);
        debounceRef.current = window.setTimeout(() => {
          debounceRef.current = null;
          handleSettle();
        }, 140);
      }
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("wheel", clearPendingOnUserInput, { passive: true });
    track.addEventListener("pointerdown", clearPendingOnUserInput, { passive: true });
    track.addEventListener("touchstart", clearPendingOnUserInput, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettle);
    }

    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("wheel", clearPendingOnUserInput);
      track.removeEventListener("pointerdown", clearPendingOnUserInput);
      track.removeEventListener("touchstart", clearPendingOnUserInput);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettle);
      }
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (debounceRef.current !== null) window.clearTimeout(debounceRef.current);
    };
  }, [getNearestDomIndex, getSlideCenterLeft, recenterToMiddle, total]);

  const slides = Array.from({ length: COPIES }, (_, copy) =>
    gallery.map((item, realIndex) => ({
      item,
      realIndex,
      copy,
      domIndex: copy * total + realIndex,
    })),
  ).flat();

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Galeri Mengenal Lebih Dekat"
    >
      <div className="head">
        <div>
          <span className="dash" />
          <h2>Mengenal Lebih Dekat</h2>
          <p>
            Sosok di balik Kabinet Senyawa Berlabuh—kebersamaan, semangat, dan komitmen Daniel
            &amp; Kaylila untuk BEM FSM Undip 2027.
          </p>
        </div>
      </div>

      <div
        ref={trackRef}
        className="carousel-track"
        tabIndex={0}
        role="group"
        aria-label="Daftar foto Daniel dan Kaylila"
        onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
        }}
      >
        {slides.map(({ item, realIndex, copy, domIndex }) => {
          const isReal = copy === 1;
          let diff = realIndex - active;
          if (diff > total / 2) diff -= total;
          if (diff < -total / 2) diff += total;
          const side = diff < 0 ? "left" : diff > 0 ? "right" : "center";

          return (
            <div
              key={`${copy}-${item.className}-${realIndex}`}
              className="carousel-slide"
              aria-hidden={isReal ? undefined : true}
              role={isReal ? "group" : undefined}
              aria-roledescription={isReal ? "slide" : undefined}
              aria-label={isReal ? `${realIndex + 1} dari ${total}` : undefined}
              data-active={realIndex === active ? "true" : undefined}
              data-side={side}
              onClick={() => {
                if (realIndex !== active) goToDom(domIndex);
              }}
            >
              <div
                className={`carousel-card ${item.className}`}
                role={isReal ? "img" : undefined}
                aria-label={isReal ? item.label : undefined}
                style={{ backgroundPosition: item.position }}
              />
            </div>
          );
        })}
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>

      <div className="carousel-dock">
        <div className="carousel-pill">
          <button
            type="button"
            className="carousel-btn"
            aria-label="Foto sebelumnya"
            onClick={() => step(-1)}
          >
            <Icon name="chevron-left" size={16} />
          </button>
          <nav className="carousel-markers" aria-label="Pilih foto">
            {gallery.map((item, index) => (
              <button
                key={`marker-${item.className}-${index}`}
                type="button"
                aria-label={`Lihat foto ${index + 1} dari ${total}`}
                aria-current={active === index ? "true" : undefined}
                onClick={() => goToReal(index)}
              />
            ))}
          </nav>
          <button
            type="button"
            className="carousel-btn"
            aria-label="Foto berikutnya"
            onClick={() => step(1)}
          >
            <Icon name="chevron-right" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
