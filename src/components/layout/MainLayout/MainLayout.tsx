import React from "react";
import { Header } from "../Header";
import { Footer } from "../Footer";
import TopHeader from "../TopHeader";
import { Outlet } from "react-router";
import FooterBottom from "../FooterBottom";

const MainLayout: React.FC = () => {
  return (
    <div>
      <div className="flex flex-col flex-1">
        <TopHeader />
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
        <FooterBottom />
      </div>
    </div>
  );
};

export default MainLayout;
