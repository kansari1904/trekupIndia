const FeaturedNews = ({ news }) => {
    return (
        <div>

            {/* Image */}
            <img
                src={news.image}
                alt="trek"
                className="w-full h-64 md:h-80 object-cover rounded-2xl"
            />

            {/* Title */}
            <h3 className="mt-4 text-lg md:text-xl font-semibold text-gray-800 text-center">
                {news.title}
            </h3>

            {/* Date */}
            <p className="text-sm text-gray-500 text-center mt-1">
                {news.date}
            </p>

        </div>
    );
};

export default FeaturedNews;