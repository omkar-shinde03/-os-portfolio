import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Omkar Shinde | Data Analyst & Python Developer</title>
        <meta
          name="description"
          content="Portfolio of Omkar Shinde - Data Analyst specializing in Python, SQL, data visualization, and machine learning. Based in Bengaluru, India."
        />
        <meta
          name="keywords"
          content="Data Analyst, Python Developer, SQL, Machine Learning, Bengaluru, Portfolio"
        />
        <meta property="og:title" content="Omkar Shinde | Data Analyst & Python Developer" />
        <meta
          property="og:description"
          content="Portfolio of Omkar Shinde - Data Analyst specializing in Python, SQL, data visualization, and machine learning."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-background noise-overlay">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
