
import Banner from "./components/Banner/Banner";
import DoDesign from "./components/DoDesign/DoDesign";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import RecentWork from "./components/RecentWork/RecentWork";
import ReviewsNew from "./components/Reviews/ReviewNew";
import Reviews from "./components/Reviews/Reviews";
import ServicesProviders from "./components/ServicesProviders/ServicesProviders";
import SuccessRate from "./components/SuccessRate/SuccessRate";
import WhyChoose from "./components/WhyChoose/WhyChoose";

function App() {
  return (
    <>
      <Navbar />
      <Banner />
      <SuccessRate />
      <ServicesProviders />
      <RecentWork />
      <WhyChoose />
      <Reviews />
      <DoDesign />
      <Footer />
      {/* <ReviewsNew /> */}
    </>
  );
}

export default App;
