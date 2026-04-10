const CarouselArrow = ({ direction, onClick, disabled }) => {
  const isLeft = direction === "left";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={isLeft ? "Scroll left" : "Scroll right"}
      className={`
        absolute top-1/2 -translate-y-1/2 z-10
        w-10 h-10 rounded-full bg-red-200 border border-gray-200 shadow
        flex items-center justify-center
        transition-all duration-200
        ${isLeft ? "-left-4 sm:-left-5" : "-right-4 sm:-right-5"}
        ${disabled
          ? "opacity-30 cursor-not-allowed"
          : "opacity-100 hover:bg-orange-50 hover:border-orange-300 hover:scale-105 active:scale-95"
        }
      `}
    >
      {isLeft ? (
        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      ) : (
        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      )}
    </button>
  );
};

export default CarouselArrow;
