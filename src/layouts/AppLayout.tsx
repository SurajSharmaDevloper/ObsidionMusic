import { Outlet } from "react-router-dom";

import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import PlayerBar from "@/components/layout/PlayerBar";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-obsidian">
      <Sidebar />

      <div className="min-h-screen pb-[88px] lg:ml-60">
        <Topbar />

        <main className="min-h-[calc(100vh-168px)] px-5 py-6 md:px-8">
          <Outlet />
        </main>
      </div>

      <PlayerBar />
    </div>
  );
};

export default AppLayout;
