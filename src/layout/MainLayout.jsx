import { Outlet } from "react-router-dom";

import Header from "./Header";

import Sidebar from "./Sidebar";

import Footer from "./Footer";

function MainLayout() {

  return (

    <div className="layout-container">

      <Sidebar />

      <div className="main-wrapper">

        <Header />

        <main className="page-content">

          <Outlet />

        </main>

        <Footer />

      </div>

    </div>
  );
}

export default MainLayout;