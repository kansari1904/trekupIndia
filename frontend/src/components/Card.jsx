export default function TrekCard() {
    return (
        <div className="
      w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl
      mx-auto bg-white rounded-3xl overflow-hidden
      border border-gray-100 shadow-sm
    ">
            {/* Image */}
            <div className="relative w-full h-40 sm:h-48 md:h-56 lg:h-64 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80"
                    alt="Pangarchulla Peak"
                    className="w-full h-full object-cover"
                />
                {/* Badge */}
                <span className="
          absolute top-3 right-3
          bg-orange-500 text-white
          text-xs sm:text-sm font-semibold
          px-3 py-1 rounded-full
        ">
                    Filling Fast
                </span>
            </div>

            {/* Content */}
            <div className="px-4 sm:px-5 md:px-6 pt-3 sm:pt-4 pb-5 sm:pb-6">
                {/* Meta */}
                <div className="flex justify-between text-xs sm:text-sm text-gray-500 mb-2">
                    <span>Uttarakhand</span>
                    <span>7 days</span>
                </div>

                {/* Title */}
                <h2 className="
          text-base sm:text-lg md:text-xl lg:text-2xl
          font-semibold text-gray-900
          leading-snug mb-4 sm:mb-5
        ">
                    Pangarchulla Peak Trek
                </h2>

                {/* Buttons */}
                <div className="flex gap-2 sm:gap-3">
                    <button className="
            flex-1 py-2 sm:py-2.5
            rounded-full border border-orange-500
            text-orange-500 text-xs sm:text-sm font-medium
            hover:bg-orange-50 active:scale-95
            transition-all duration-150
          ">
                        Dates
                    </button>
                    <button className="
            flex-1 py-2 sm:py-2.5
            rounded-full border border-orange-500
            text-orange-500 text-xs sm:text-sm font-medium
            hover:bg-orange-50 active:scale-95
            transition-all duration-150
          ">
                        Details
                    </button>
                </div>
            </div>
        </div>
    );
}