import Hero from "../components/Home/Hero";
import WhyNova from "../components/Home/WhyNova";
import Populargames from "../components/Home/PopularGames";
import Categories from "../components/Home/Categories";

function HomePage() {
  return (
    <>
      <Hero />
      <WhyNova />
      <Populargames sectionName="Popular Games" start={40} end={60} />
      <Categories />
      <Populargames sectionName="Recommended Games"/>
    </>
  );
}

export default HomePage;
