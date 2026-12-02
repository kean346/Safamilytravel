"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { travelOptions } from "@/data/site";

export function TravelOptions() {
  const [active, setActive] = useState(travelOptions.findIndex(({ id }) => id === "bespoke"));
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function move(index: number) {
    const next = (index + travelOptions.length) % travelOptions.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="travel-selector">
      <div className="travel-tabs container" role="tablist" aria-label="Ways to travel">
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
      {travelOptions.map((option, index) => (
        <div
          key={option.id}
          id={`travel-panel-${option.id}`}
          role="tabpanel"
          aria-labelledby={`travel-tab-${option.id}`}
          hidden={active !== index}
          tabIndex={0}
          className="travel-panel"
        >
          {active === index && (
            <>
              <div className="travel-photo-frame">
                <Image
                  className="travel-panel-photo"
                  src={option.image.src}
                  alt={option.image.alt}
                  fill
                  sizes="100vw"
                />
              </div>
              <div className="travel-caption-wrap container">
                <div className="travel-caption">
                  <h3>{option.title}</h3>
                  <p>{option.description}</p>
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
