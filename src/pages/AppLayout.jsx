import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import { useState } from "react";

function AppLayout() {
  const [openSidebar, setOpenSidebar] = useState(false);

  function handleSidebarCollapse() {
    setOpenSidebar((openSidebar) => !openSidebar);
  }
  console.log(openSidebar);

  return (
    <div
      className={`grid h-dvh transition-all ease-in ${openSidebar ? "grid-cols-(--custom-grid-cols-sidebar-flexed)" : "grid-cols-(--custom-grid-cols)"} grid-rows-1 overflow-scroll`}
    >
      <Sidebar SidebarCollapseLogic={{ openSidebar, handleSidebarCollapse }} />
      <div className="grid grid-rows-(--custom-grid-rows)">
        <Navbar />

        <div className="h-[calc(100dvh-4rem)] overflow-y-scroll">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
