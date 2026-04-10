import TrekBadge from "./TrekBadge.jsx";

const TrekCard = ({ trek }) => {
  return (
    <div className="flex-shrink-0 w-[85%] sm:w-72 lg:w-80 bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 snap-start">

      {/* Image */}
      <div className="relative h-44 sm:h-48 overflow-hidden">
        <img
          src={trek.image}
          alt={trek.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <TrekBadge label={trek.badge} />
      </div>

      {/* Content */}
      <div className="p-4">

        {/* Region & Days */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs sm:text-sm text-gray-700 font-medium bg-gray-100 px-3 py-1 rounded-full">
            {trek.region}
          </span>
          <span className="text-xs sm:text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
            {trek.days} days
          </span>
        </div>

        {/* Trek Name */}
        <h3 className="text-gray-900 font-bold text-sm sm:text-base leading-snug mb-4 min-h-[44px]">
          {trek.name}
        </h3>

        {/* Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 py-2 text-xs sm:text-sm font-medium border border-orange-400 text-gray-700 rounded-full 
            shadow-[0_4px_0_0_rgba(252,150,90,1)] 
            hover:bg-orange-500 hover:text-white 
            active:scale-95 active:shadow-none 
            transition-all duration-200">
            Dates
          </button>

          <button className="flex-1 py-2 text-xs sm:text-sm font-medium border border-orange-400 text-gray-700 rounded-full 
            shadow-[0_4px_0_0_rgba(252,150,90,1)] 
            hover:bg-orange-500 hover:text-white 
            active:scale-95 active:shadow-none 
            transition-all duration-200">
            Details
          </button>
        </div>

      </div>
    </div>
  );
};

export default TrekCard;