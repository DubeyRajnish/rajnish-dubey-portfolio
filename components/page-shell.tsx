import { Footer } from "./footer";
import { Navbar } from "./navbar";
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
