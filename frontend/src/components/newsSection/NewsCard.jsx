const NewsCard = ({ item }) => {
    return (
        <div className="bg-orange-100 rounded-xl p-4 cursor-pointer 
    hover:bg-orange-200 transition-all duration-200 shadow-sm">

            <p className="text-sm md:text-base font-medium text-gray-800">
                {item.title}
            </p>

        </div>
    );
};

export default NewsCard;