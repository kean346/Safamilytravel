"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { travelOptions } from "@/data/site";

export function TravelOptions() {
  const [active, setActive] = useState(travelOptions.findIndex(({ id }) => id === "bespoke"));
  const [warmPhotos, setWarmPhotos] = useState(false);
  const selector = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const section = selector.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setWarmPhotos(true);
      observer.disconnect();
    }, { rootMargin: "950px 0px" });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function move(index: number) {
    const next = (index + travelOptions.length) % travelOptions.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="travel-selector" ref={selector}>
      <div
        className="travel-tabs container"
        role="tablist"
        aria-label="Ways to travel"
        onFocus={() => setWarmPhotos(true)}
        onPointerDown={() => setWarmPhotos(true)}
      >
        {travelOptions.map((option, index) => (
          <button
            key={option.id}
            id={`travel-tab-${option.id}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`travel-panel-${option.id}`}
            tabIndex={active === index ? 0 : -1}
            ref={(element) => { tabs.current[index] = element; }}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const { key } = event;
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(key)) return;
              event.preventDefault();
              move(key === "Home" ? 0 : key === "End" ? travelOptions.length - 1 : index + (key === "ArrowRight" ? 1 : -1));
            }}
            className="travel-tab"
            type="button"
          >
            {option.title}
          </button>
        ))}
      </div>
      {travelOptions.map((option, index) => {
        const imagePath = `/images/travel-options/${option.image.name}`;
        return (
          <div
            key={option.id}
            id={`travel-panel-${option.id}`}
            role="tabpanel"
            aria-labelledby={`travel-tab-${option.id}`}
            hidden={active !== index}
            tabIndex={0}
            className="travel-panel"
          >
            <div className="travel-photo-frame">
              <picture>
                <source
                  media="(max-width: 650px)"
                  srcSet={`${imagePath}-mobile-720w.webp 720w, ${imagePath}-mobile-1440w.webp 1440w`}
                  sizes="100vw"
                />
                <source
                  srcSet={`${imagePath}-1440w.webp 1440w, ${imagePath}-2160w.webp 2160w, ${imagePath}-3840w.webp 3840w`}
                  sizes="100vw"
                />
                <Image
                  className="travel-panel-photo"
                  src={`${imagePath}-1440w.webp`}
                  alt={option.image.alt}
                  fill
                  unoptimized
                  loading={warmPhotos ? "eager" : "lazy"}
                  fetchPriority={active === index ? "auto" : "low"}
                  sizes="100vw"
                />
              </picture>
            </div>
            <div className="travel-caption-wrap container">
              <div className="travel-caption">
                <h3>{option.title}</h3>
                <p>{option.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
