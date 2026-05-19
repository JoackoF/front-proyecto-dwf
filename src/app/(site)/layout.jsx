import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SiteLayout({ children }) {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-render">{children}</main>
      <Footer />
    </div>
  );
}
