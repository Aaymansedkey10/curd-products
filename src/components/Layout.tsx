import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex flex-col h-screen w-full">
        {/* Navbar */}
        <nav className="h-16 border-b border-gray-200 sticky top-0 bg-white z-10">
          <Navbar />
        </nav>

        {/* Pages content */}
        <div className="pt-5 bg-gray-100 h-screen overflow-y-scroll">
          <Outlet />
        </div>
        <footer>
          <Footer />
        </footer>

      </div>
    </div>
  );
};

export default Layout;
