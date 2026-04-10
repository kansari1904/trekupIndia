const SectionHeader = () => {
  return (
    <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-10">

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1a1f5e] mb-3">
        Best Ongoing & Upcoming Treks For 2026
      </h2>

      {/* Responsive underline */}
      <div className="mx-auto w-100 sm:w-100 lg:w-190 h-1 bg-orange-500 rounded-full mb-5" />

      <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto px-2">
        Discover the most exciting ongoing and upcoming treks for 2026,
        handpicked for their scenic beauty, adventure, and trekking conditions.
        From snow-covered winter trails to vibrant spring and summer routes.
      </p>

    </div>
  );
};

export default SectionHeader;