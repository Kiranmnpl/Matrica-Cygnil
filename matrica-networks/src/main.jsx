import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landingpage from "./Landingpage.jsx";
import Privacypolicy from "./pages/Privacypolicy.jsx";
import Termsofservice from "./pages/Termsofservice.jsx";
import ScrollToTop from "./component/scrolltotop.jsx";
import Services from "./pages/Services.jsx";
import Psychy from "./psychy/pages/PsychyHomePage.jsx";
import GetPsychy from "./psychy/pages/GetPsychy.jsx";
import Blog from "./psychy/pages/Blog.jsx";
import Documentation from "./psychy/pages/Documentation.jsx";
import Developers from "./psychy/pages/Developers.jsx";
import Community from "./psychy/pages/Community.jsx";
import About from "./psychy/pages/About.jsx";
import Sample from "./Sample.jsx";
import Solutions from "./pages/Solutions.jsx";
import Costings from "./pages/Costings.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* <Route path="/" element={<Sample />} /> */}

        <Route path="/" element={<Landingpage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/privacy" element={<Privacypolicy />} />
        <Route path="/terms" element={<Termsofservice />} />

        <Route path="/about" element={<Landingpage />} />
        <Route path="/products" element={<Landingpage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/costings" element={<Costings />} />


        <Route path="/psychy" element={<Psychy />} />
        <Route path="/get-psychy" element={<GetPsychy />} />
        <Route path="/blog" element={<Blog />} />

        <Route path="/documentation" element={<Documentation />} />
        <Route path="/documentation/doc-pages" element={<Documentation />} />
        <Route path="/documentation/tools-doc" element={<Documentation />} />
        <Route path="/documentation/wallpapers" element={<Documentation />} />

        <Route path="/developers" element={<Developers />} />
        <Route path="/developers/git-repo" element={<Developers />} />
        <Route path="/developers/bug-tracker" element={<Developers />} />

        <Route path="/community" element={<Community />} />
        <Route path="/community/discord" element={<Community />} />
        <Route path="/community/reddit" element={<Community />} />

        <Route path="/about" element={<About />} />
        <Route path="/about/overview" element={<About />} />
        <Route path="/about/partnerships" element={<About />} />
        <Route path="/about/support" element={<About />} />
        <Route path="/about/faqs" element={<About />} />

      </Routes>
    </BrowserRouter>
  </StrictMode >
);
