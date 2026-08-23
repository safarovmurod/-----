import Hero from "../components/Home/Hero";
import Projects from "../components/Home/Projects";
import Expertise from "../components/Home/Expertise";
import Quote from "../components/Home/Quote";
import ContactBanner from "../components/ContactBanner";
import Articles from "../components/Home/Articles";
import Reviews from "../components/Home/Reviews";
import Faq from "../components/Home/Faq";

const Home = () => {
  return (
    <>
      <Hero />
      <Projects />
      <Expertise />
      <Quote />
      <ContactBanner />
      <Articles />
      <Reviews />
      <Faq />
    </>
  );
};

export default Home;
