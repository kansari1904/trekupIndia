const TrekBadge = ({ label }) => {
  return (
    <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
      {label}
    </span>
  );
};

export default TrekBadge;