import { FC, ReactNode } from "react";
import Header from "./header";
import Footer from "./footer";

interface LayoutProps {
  children: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  return (
    <div>
      <Header />
      <main style={{ minHeight: "60vh" }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout; 
