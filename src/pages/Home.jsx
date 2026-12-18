import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import ShopByStyle from "../components/ShopByStyle/ShopByStyle";
import FeatureCollection from "../components/FeatureCollection/FeatureCollection";
import OurHome from "../components/OurHome/OurHome";
import Careers from "../components/Careers/Careers";
import ShopByCollection from "../components/ShopByCollection/ShopByCollection";
import Support from "../components/Support/Support";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ShopByStyle />
      <FeatureCollection />
      <OurHome />
      <Careers />
      <ShopByCollection />
      <Support />
    </>
  );
}
