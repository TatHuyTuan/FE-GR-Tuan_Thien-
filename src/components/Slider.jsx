import React, { useState, useEffect, useRef } from "react";
import styles from "./Slider.module.scss";
export default function Slider({ id, children }) {
  const slides = React.Children.toArray(children),
    count = slides.length,
    hero = id === "banner";
  const [index, setIndex] = useState(0),
    [hover, setHover] = useState(false),
    [paused, setPaused] = useState(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const touch = useRef(0);
  function move(delta) {
    setIndex((i) => (i + delta + count) % count);
  }
  useEffect(() => {
    if (hover || paused || count < 2) return;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % count),
      hero ? 6000 : 4000,
    );
    return () => clearTimeout(timer);
  }, [index, hover, paused, count, hero]);
  return (
    <section
      id={id}
      className={styles.slider + " owl-theme " + (hero ? "Carousel" : "")}
      aria-label={
        hero ? "Thông tin nổi bật" : id === "Vi" ? "Video LHU" : "Tin kiểm định"
      }
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
      }}
    >
      <div key={index} className={styles.frame}>
        {slides[index]}
      </div>
      {count > 1 && (
        <div className={styles.controls}>
          {hero &&
            [-1, 1].map((step) => (
              <button
                key={step}
                className={step < 0 ? styles.prev : styles.next}
                aria-label={step < 0 ? "Ảnh trước" : "Ảnh tiếp theo"}
                onClick={() => move(step)}
              >
                <i
                  className={"fa fa-chevron-" + (step < 0 ? "left" : "right")}
                />
              </button>
            ))}
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={"Trang " + (i + 1)}
              aria-current={index === i}
              onClick={() => setIndex(i)}
            >
              <span />
            </button>
          ))}
          <button
            aria-label={paused ? "Tự động chuyển" : "Tạm dừng"}
            onClick={() => setPaused(!paused)}
          >
            <i className={"fa fa-" + (paused ? "play" : "pause")} />
          </button>
        </div>
      )}
    </section>
  );
}
