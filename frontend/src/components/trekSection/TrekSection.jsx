import SectionHeader from "./SectionHeader.jsx";
import TrekCarousel from "./TrekCarousel.jsx";
import { treks } from "../data/treks.js";
import "./TrekSection.css";

const TrekSection = () => {
  return (
    <section className="bg-[#faf8f5] py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">

      <div className="max-w-7xl mx-auto">
        <SectionHeader />
      </div>

      <div className="max-w-7xl mx-auto mt-6 sm:mt-8 lg:mt-10">
        <TrekCarousel treks={treks} />
      </div>

    </section>
  );
};

export default TrekSection;