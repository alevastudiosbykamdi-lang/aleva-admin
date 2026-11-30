import About from "./About";
import Booking from "./Booking";
import Hero from "./Hero";
import Services from "./Services";
import Testimonials from "./Testimonials";
import SelectedWork from "./Work";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <SelectedWork />
      <Services/>
      <About/>
      <Testimonials/>
      <Booking/>
    </div>
  );
};

export default HomePage;
