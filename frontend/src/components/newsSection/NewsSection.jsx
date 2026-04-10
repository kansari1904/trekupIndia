import { newsData } from "../data/newsData.js";
import NewsList from "./NewsList";
import FeaturedNews from "./FeaturedNews";

const NewsSection = () => {
    const featured = newsData.find(item => item.featured);
    const list = newsData.filter(item => !item.featured);

    return (
        <section className="py-10 bg-[#faf8f5]">
            <div className="max-w-6xl mx-auto px-4">

                {/* Header */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold md:text-3xl  text-center text-[#1a1f5e]">
                    Latest Trekking News & Updates
                </h2>
                <div className="mx-auto w-100 sm:w-100 lg:w-150 h-1 bg-orange-500 rounded-full mt-3 mb-8"></div>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-6">
                    <NewsList news={list} />
                    <FeaturedNews news={featured} />
                </div>

            </div>
        </section>
    );
};

export default NewsSection;