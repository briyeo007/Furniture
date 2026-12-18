import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import ShopByStyle from "../components/ShopByStyle/ShopByStyle";
import FeatureCollection from "../components/FeatureCollection/FeatureCollection";
import OurHome from "../components/OurHome/OurHome";
import Materials from "../components/Materials/Materials";
import BrowseByRoom from "../components/BrowseByRoom/BrowseByRoom";
import MakerBand from "../components/MakerBand/MakerBand";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ShopByStyle />
      <FeatureCollection />
      <OurHome />
      <Materials />
      <BrowseByRoom />
      <MakerBand />
    </>
  );
}
