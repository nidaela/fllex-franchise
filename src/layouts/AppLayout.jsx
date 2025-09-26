import { Outlet } from "react-router-dom";
import Navbar from "@/components/navigation/Navbar";
import SiteFooter from "@/components/footer/SiteFooter";

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}

export default AppLayout;
