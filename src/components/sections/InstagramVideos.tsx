"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { Container, Section, SectionHeading } from "@/components/ui";
import Highlight from "@/components/ui/Highlight";
import { showcaseVideos } from "@/data/showcase-videos";
import "./video-reviews.css";
import "./showcase-videos.css";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function MuteIcon({ muted }: { muted: boolean }) {
  if (muted) {
    return (
      <svg viewBox="0 0 24 24">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <line x1="23" y1="9" x2="17" y2="15" />
        <line x1="17" y1="9" x2="23" y2="15" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
    </svg>
  );
}

function pickAutoplayIndexes(total: number) {
  const count = Math.random() < 0.5 ? 3 : 4;
  const indexes = Array.from({ length: total }, (_, index) => index);
  for (let i = indexes.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
  }
  return new Set(indexes.slice(0, count));
}

export default function InstagramVideos() {
  const gridVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const modalSliderRef = useRef<HTMLDivElement>(null);
  const modalVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const [mounted, setMounted] = useState(false);
  const [autoplayIndexes, setAutoplayIndexes] = useState<Set<number>>(
    () => new Set(),
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setAutoplayIndexes(pickAutoplayIndexes(showcaseVideos.length));
  }, []);

  useEffect(() => {
    gridVideoRefs.current.forEach((video, index) => {
      if (!video) return;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      if (modalOpen || !autoplayIndexes.has(index)) {
        video.pause();
        return;
      }
      video.play().catch(() => {});
    });
  }, [autoplayIndexes, modalOpen]);

  const openModal = useCallback((index: number) => {
    setModalIndex(index);
    setIsMuted(false);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    modalVideoRefs.current.forEach((video) => {
      if (!video) return;
      video.pause();
    });
  }, []);

  useEffect(() => {
    if (!modalOpen || !mounted) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const slider = modalSliderRef.current;
    if (slider) {
      const slide = slider.children[modalIndex] as HTMLElement | undefined;
      if (slide) {
        slider.style.scrollBehavior = "auto";
        slider.scrollTop = slide.offsetTop;
        requestAnimationFrame(() => {
          slider.style.scrollBehavior = "smooth";
        });
      }
    }

    modalVideoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index !== modalIndex) {
        video.pause();
        return;
      }
      video.muted = isMuted;
      video.volume = isMuted ? 0 : 1;
      video.play().catch(() => {
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
    });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [closeModal, isMuted, modalIndex, modalOpen, mounted]);

  const toggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      modalVideoRefs.current.forEach((video) => {
        if (video) video.muted = next;
      });
      return next;
    });
  };

  const scrollModal = (direction: -1 | 1) => {
    const nextIndex = Math.max(
      0,
      Math.min(showcaseVideos.length - 1, modalIndex + direction),
    );
    setModalIndex(nextIndex);
  };

  const modal =
    mounted && modalOpen
      ? createPortal(
          <div
            className="video-reviews-modal is-active"
            role="dialog"
            aria-modal="true"
            aria-label="Project videos"
          >
            <div className="video-reviews-modal__box">
              <div
                ref={modalSliderRef}
                className="video-reviews-modal__slider"
              >
                {showcaseVideos.map((video, index) => (
                  <div
                    key={video.id}
                    className="video-reviews-modal__slide"
                    data-index={index}
                  >
                    <video
                      ref={(el) => {
                        modalVideoRefs.current[index] = el;
                      }}
                      src={video.src}
                      playsInline
                      loop
                      muted={isMuted || index !== modalIndex}
                      preload={index === modalIndex ? "auto" : "none"}
                      onClick={(event) => {
                        const current = event.currentTarget;
                        if (current.paused) void current.play();
                        else current.pause();
                      }}
                    />
                    <div className="video-reviews-modal__ui">
                      <div className="video-reviews-modal__close-wrap">
                        <button
                          type="button"
                          className="video-reviews-modal__icon-btn"
                          aria-label="Close"
                          onClick={closeModal}
                        >
                          <CloseIcon />
                        </button>
                      </div>
                      <div className="video-reviews-modal__nav-stack">
                        <button
                          type="button"
                          className="video-reviews-modal__icon-btn"
                          aria-label="Previous video"
                          onClick={() => scrollModal(-1)}
                        >
                          <svg viewBox="0 0 24 24">
                            <polyline points="18 15 12 9 6 15" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="video-reviews-modal__icon-btn"
                          aria-label="Next video"
                          onClick={() => scrollModal(1)}
                        >
                          <svg viewBox="0 0 24 24">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>
                      </div>
                      <div className="video-reviews-modal__bottom">
                        <button
                          type="button"
                          className="video-reviews-modal__icon-btn"
                          aria-label={isMuted ? "Unmute" : "Mute"}
                          onClick={toggleMute}
                        >
                          <MuteIcon muted={isMuted} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <Section id="instagram-videos" className="section-bg-grey">
        <Container>
          <SectionHeading
            caption="OUR WORK"
            title={
              <>
                See our work in <Highlight>short videos</Highlight>
              </>
            }
            description="Short videos from websites, stores, and launches we have designed and built. Tap any card to watch it."
          />

          <div className="showcase-videos__grid">
            {showcaseVideos.map((video, index) => {
              const autoplay = autoplayIndexes.has(index);
              return (
                <button
                  key={video.id}
                  type="button"
                  className={`showcase-videos__card${autoplay ? " is-playing" : ""}`}
                  aria-label={`Play ${video.title}`}
                  onClick={() => openModal(index)}
                >
                  <video
                    ref={(el) => {
                      gridVideoRefs.current[index] = el;
                    }}
                    src={video.src}
                    muted
                    playsInline
                    loop
                    preload={autoplay ? "auto" : "metadata"}
                    aria-hidden
                  />
                  <span className="showcase-videos__play">
                    <PlayIcon />
                  </span>
                </button>
              );
            })}
          </div>
        </Container>
      </Section>
      {modal}
    </>
  );
}
