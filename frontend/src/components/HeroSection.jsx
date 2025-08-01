import SidebarMenu from "./SidebarMenu";
import HeroSlider from "./HeroSlider";

const HeroSection = () => {
  return (
    <section className="px-4 md:px-12 py-6 bg-gradient-to-br from-blue-100 to-purple-100">
      <div className="flex flex-col md:flex-row items-start gap-6">
        {/* Sidebar */}
        <SidebarMenu />

        {/* Hero Slider */}
        <div className="w-full">
          <HeroSlider />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
