import Hero from "./components/Hero";
import Header from "./components/Header";
import Company from "./components/Company";
import Category from "./components/Category";
import HowItWorks from "./components/HowItWorks";
import Featured from "./components/Featured";
import Blog from "./components/Blog";
import NewsLetter from "./components/NewsLetter";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Company />
        <Category />
        <HowItWorks />
        <Featured />
        <Blog />
        <NewsLetter />
      </main>
      <Footer />
    </>
  );
}

export default App;
