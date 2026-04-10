import NewsCard from "./NewsCard";

const NewsList = ({ news }) => {
    return (
        <div className="space-y-4">
            {news.map((item, index) => (
                <NewsCard key={index} item={item} />
            ))}
        </div>
    );
};

export default NewsList;