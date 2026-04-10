import { useRef, useState } from "react";
import TrekCard from "./TrekCard";
import CarouselArrow from "./CarouselArrow";

const TrekCarousel = ({ treks }) => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 300, behavior: "smooth" });
    setTimeout(updateScrollState, 300);
  };

  return (
    <div className="relative">

      <CarouselArrow
        direction="left"
        onClick={() => scroll(-1)}
        disabled={!canScrollLeft}
      />

      <div
        ref={scrollRef}
        onScroll={updateScrollState}
        className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth px-2 sm:px-6 pb-4 pt-2 no-scrollbar"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {treks.map((trek) => (
          <TrekCard key={trek.id} trek={trek} />
        ))}
      </div>

      <CarouselArrow
        direction="right"
        onClick={() => scroll(1)}
        disabled={!canScrollRight}
      />

    </div>
  );
};

export default TrekCarousel;