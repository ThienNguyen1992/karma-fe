import { useEffect } from "react";
import Layout from "./components/Layout";
import { Route } from "react-router-dom";
import RoutesDef from "./RoutesDef";

function App() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/js/main.js";
    script.async = false;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  return (
    <>
      <Layout>
        <RoutesDef />
      </Layout>
    </>
  );
}

export default App;
