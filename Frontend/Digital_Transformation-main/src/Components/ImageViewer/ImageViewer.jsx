import React, { useEffect, useState } from "react";
import styles from "./ImageViewer.module.css";

export default function ImageViewer({
  show,
  images = [],
  title = "",
  onClose,
}) {
  const validImages = images.filter(Boolean);

  const [currentIndex, setCurrentIndex] = useState(0);
  
  const previousImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? validImages.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === validImages.length - 1 ? 0 : prev + 1
    );
  };
  useEffect(() => {
    if (!show) return;
  
    setCurrentIndex(0);
  
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
  
      if (validImages.length > 1) {
        if (e.key === "ArrowLeft") {
          previousImage();
        }
  
        if (e.key === "ArrowRight") {
          nextImage();
        }
      }
    };
  
    window.addEventListener("keydown", handleKeyDown);
  
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, validImages.length, onClose]);

  if (!show || validImages.length === 0) return null;


  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.viewer}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className={styles.closeButton}
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

        {title && <h3 className={styles.title}>{title}</h3>}

        {validImages.length > 1 && (
          <>
            <button
              className={`${styles.arrow} ${styles.left}`}
              onClick={previousImage}
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>

            <button
              className={`${styles.arrow} ${styles.right}`}
              onClick={nextImage}
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </>
        )}

        <img
          src={validImages[currentIndex]}
          alt={`Preview ${currentIndex + 1}`}
          className={styles.image}
        />

        {validImages.length > 1 && (
          <div className={styles.counter}>
            {currentIndex + 1} / {validImages.length}
          </div>
        )}
      </div>
    </div>
  );
}