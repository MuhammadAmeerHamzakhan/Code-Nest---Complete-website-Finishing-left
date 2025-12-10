import { lazy, Suspense } from "react";
import { Switch, Route } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import routes from "./config";
import { GlobalStyle } from "../styles/global";

const Router = () => {
  return (
    <Suspense fallback={null}>
      <GlobalStyle />
      <Header />

      <Switch>
        {routes.map((routeItem) => {
          const Page = lazy(() =>
            import(`../pages/${routeItem.component}`)
          );

          return (
            <Route
              key={routeItem.path}
              path={routeItem.path}
              exact={routeItem.exact}
              component={Page}
            />
          );
        })}
      </Switch>

      <Footer />
    </Suspense>
  );
};

export default Router;
