// src/App.tsx
import React, { useEffect } from "react";
import { Switch, Route, useLocation } from "react-router-dom";

// --- Components ---
import Header from "./components/Header";
import Footer from "./components/Footer";
import ContactForm from "./components/sections/ContactForm"; // ✅ Imported Global Contact Form

// --- Pages ---
import Home from "./pages/Home";
import Challenges from "./pages/Challenges";
import ServicesPage from "./pages/Services";
import Portfolio from "./pages/Portfolio";

// --- Sections ---
import Industries from "./components/sections/Industries";
// import CaseStudies from "./components/sections/CaseStudies";
import About from "./components/sections/AboutUs/index"; 

const App: React.FC = () => {
  const { pathname } = useLocation();

  // ✅ Scroll to top whenever the route changes (e.g. going from Home -> Services)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />

      {/* === PAGE CONTENT === */}
      <main>
        <Switch>
          {/* === MAIN HOME PAGE === */}
          <Route exact path="/" component={Home} />

          {/* Home with Scroll Target */}
          <Route
            exact
            path="/go/:section"
            render={({ match }) => (
              <Home scrollTo={match.params.section} />
            )}
          />

          {/* === SEPARATE PAGES === */}
          <Route exact path="/challenges" component={Challenges} />
          {/* <Route exact path="/case-studies" component={CaseStudies} /> */}
          <Route exact path="/portfolio" component={Portfolio} />
          <Route exact path="/services" component={ServicesPage} />
          
          {/* Standalone sections */}
          <Route exact path="/about" component={About} />
          <Route exact path="/industries" component={Industries} />
        </Switch>
      </main>

      {/* === GLOBAL CONTACT FORM (ALWAYS 2ND LAST) === */}
      {/* This ensures it appears on Services, Portfolio, Challenges, etc. */}
      <div id="contact-us">
        <ContactForm />
      </div>

      {/* === FOOTER (ALWAYS LAST) === */}
      <Footer />
    </>
  );
};

export default App;