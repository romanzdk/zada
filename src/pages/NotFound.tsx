import { Link } from "react-router";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const NotFound = () => (
  <div className="min-h-screen flex flex-col bg-background">
    <Header />
    <main className="flex-1 flex flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold">Stránka nenalezena</h1>
      <Link to="/" className="text-primary font-medium underline">
        Zpět na přehled
      </Link>
    </main>
    <Footer />
  </div>
);

export default NotFound;
