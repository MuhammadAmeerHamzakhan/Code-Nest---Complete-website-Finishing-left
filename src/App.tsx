import React from "react";
import { Switch, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Challenges from "./pages/Challenges";
import ServicesPage from "./pages/Services";
import Portfolio from "./pages/Portfolio";   // <-- Portfolio imported
import About from "./pages/About";
import Industries from "./components/sections/Industries";
import CaseStudies from "./components/sections/CaseStudies";

const App: React.FC = () => {
  return (
    <>
      <Header />

      <Switch>

        {/* HOME */}
        <Route exact path="/" component={Home} />

        {/* HOME WITH SCROLL TARGET */}
        <Route
          exact
          path="/go/:section"
          render={({ match }) => (
            <Home scrollTo={match.params.section} />
          )}
        />

        {/* CHALLENGES PAGE */}
        <Route exact path="/challenges" component={Challenges} />

        {/* CASE STUDIES PAGE */}
        <Route exact path="/case-studies" component={CaseStudies} />

        {/* PORTFOLIO PAGE */}
        <Route exact path="/portfolio" component={Portfolio} />  {/* <-- Added */}

        {/* OPTIONAL PAGES */}
        <Route exact path="/services" component={ServicesPage} />
        <Route exact path="/about" component={About} />
        <Route exact path="/industries" component={Industries} />

      </Switch>

      <Footer />
    </>
  );
};

export default App;
