"use client"
import { useCustomizations } from "@/src/api/features/home";
import About from "./About";
import Booking from "./Booking";
import Hero from "./Hero";
import Services from "./Services";
import Testimonials from "./Testimonials";
import SelectedWork from "./Work";
import { CustomizationCategory } from "@/src/types/Index";
import { StudioService, useStudioServices } from "@/src/api/features/services";
import AlevaLoader from "./HomeLoader";

export interface HeroProps {
  customizations?: CustomizationCategory[];
}
export interface ServicesProps {
  services?: StudioService[];
}
const HomePage = () => {
    const {
      data: customizations,
      isLoading: customizationsLoading,
      isError: customizationsError,
    } = useCustomizations();

     const {
      data: services,
      isLoading: servicesLoading,
      isError: servicesError,
    } = useStudioServices();
if(customizationsLoading || servicesLoading) return <AlevaLoader/>
  return (
    <div>
      <Hero customizations={customizations}/>
      <SelectedWork customizations={customizations}/>
      <Services services={services}/>
      <About customizations={customizations}/>
      <Testimonials/>
      <Booking/>
    </div>
  );
};

export default HomePage;
