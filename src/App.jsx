import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Home } from "@/pages/Home";
import { Products } from "@/pages/Products";
import { Bags } from "@/pages/Bags";
import { Sheeting } from "@/pages/Sheeting";
import { Tubing } from "@/pages/Tubing";
import { Specialty } from "@/pages/Specialty";
import { Agricultural } from "@/pages/Agricultural";
import { About } from "@/pages/About";
import { FAQ } from "@/pages/FAQ";
import { Contact } from "@/pages/Contact";
import { NotFound } from "@/pages/NotFound";

/**
 * Application routes and layout shell.
 * @returns {JSX.Element}
 */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/bags" element={<Bags />} />
          <Route path="products/sheeting" element={<Sheeting />} />
          <Route path="products/tubing" element={<Tubing />} />
          <Route path="products/specialty" element={<Specialty />} />
          <Route path="products/agricultural" element={<Agricultural />} />
          <Route path="about" element={<About />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
