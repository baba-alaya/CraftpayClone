import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div className="bg-light grid h-dvh grid-cols-(--custom-grid-cols) grid-rows-1">
      <Sidebar />
      <div className="grid grid-rows-(--custom-grid-rows)">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
}

export default AppLayout;
