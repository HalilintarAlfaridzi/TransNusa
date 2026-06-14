import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { PageLayout } from "./components/layout/PageLayout";
import { getPageTitle } from "./utils/seo";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Coverage } from "./pages/Coverage";
import { Fleet } from "./pages/Fleet";
import { Home } from "./pages/Home";
import { Services } from "./pages/Services";
import { Testimonials } from "./pages/Testimonials";

function ScrollAndTitleManager() {
  const location = useLocation();

  useEffect(() => {
    document.title = getPageTitle(location.pathname);

    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ block: "start" }), 0);
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0 });
  }, [location.pathname, location.hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollAndTitleManager />
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="fleet" element={<Fleet />} />
          <Route path="coverage" element={<Coverage />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
