import MainLayout from "@layout/MainLayout";
import { useEffect } from "react";
import { useLocation } from "react-router";

const App = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return <MainLayout />;
};

export default App;
