import { IconButton, useMediaQuery } from "@mui/material";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { useState } from "react";
import { FONT_FAMILY } from "../constants/appConstatnts";

const Carousel = ({ items, renderItem }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = items?.length;
  const smallScreen = useMediaQuery("(max-width:900px)");
  const extraSmallScreen = useMediaQuery("(max-width:600px)");
  const visibleSlides = extraSmallScreen ? 1 : smallScreen ? 2 : 4;

  const goToPrevious = () =>
    currentIndex > 0 && setCurrentIndex(currentIndex - 1);
  const goToNext = () =>
    currentIndex < totalSlides - visibleSlides &&
    setCurrentIndex(currentIndex + 1);

  return (
    <div className="carousel-container">
      <IconButton onClick={goToPrevious} disabled={currentIndex === 0}>
        <KeyboardArrowLeft />
      </IconButton>
      <div className="carousel-wrapper">
        <div
          className="carousel-content"
          style={{
            transform: `translateX(-${currentIndex * (100 / visibleSlides)}%)`,
          }}
        >
          {items?.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                width: "100%",
                fontFamily: FONT_FAMILY,
              }}
            >
              No Data
            </div>
          ) : (
            items?.map((item, index) => (
              <div
                key={index}
                className="carousel-slide"
                style={{
                  width: `calc(${100 / visibleSlides}% - 10px)`,
                  margin: "0 5px",
                }}
              >
                {renderItem(item, index)}
              </div>
            ))
          )}
        </div>
      </div>
      <IconButton
        onClick={goToNext}
        disabled={currentIndex >= totalSlides - visibleSlides}
      >
        <KeyboardArrowRight />
      </IconButton>
    </div>
  );
};

export default Carousel;
