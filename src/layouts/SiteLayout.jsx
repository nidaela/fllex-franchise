import { Outlet } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import SiteFooter from "@/components/footer/SiteFooter";

export default function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
