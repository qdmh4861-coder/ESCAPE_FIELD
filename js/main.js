"use strict";

const trailer = document.querySelector("#theme-trailer");
const playButton = document.querySelector(".trailer-play");
const trailerError = document.querySelector(".trailer-error");

function connectCarousel(containerSelector, previousSelector, nextSelector) {
  const container = document.querySelector(containerSelector);
  const previous = document.querySelector(previousSelector);
  const next = document.querySelector(nextSelector);

  if (!(container instanceof HTMLElement) || !(previous instanceof HTMLButtonElement) || !(next instanceof HTMLButtonElement)) {
    return;
  }

  const rotate = (direction) => {
    const items = Array.from(container.children);
    if (items.length < 2) {
      return;
    }

    if (direction > 0) {
      container.append(items[0]);
    } else {
      container.prepend(items[items.length - 1]);
    }

    container.animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 240, easing: "ease-out" });
  };

  previous.addEventListener("click", () => rotate(-1));
  next.addEventListener("click", () => rotate(1));
}

connectCarousel(".popular-grid", ".popular-prev", ".popular-next");
connectCarousel(".review-grid", ".review-prev", ".review-next");

if (trailer instanceof HTMLVideoElement && playButton instanceof HTMLButtonElement) {
  playButton.addEventListener("click", async () => {
    trailer.controls = true;
    try {
      await trailer.play();
      trailer.parentElement.classList.add("is-playing");
      playButton.hidden = true;
      trailerError.hidden = true;
    } catch (error) {
      trailer.controls = false;
      trailer.parentElement.classList.remove("is-playing");
      trailerError.hidden = false;
      console.error("Unable to play the theme trailer.", error);
    }
  });

  trailer.addEventListener("ended", () => {
    trailer.parentElement.classList.remove("is-playing");
    playButton.hidden = false;
    trailer.controls = false;
  });

  trailer.addEventListener("error", () => {
    trailerError.hidden = false;
  });
}
