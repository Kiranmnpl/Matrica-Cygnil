import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./matrica-network-site/context/ThemeContext.jsx";
import "./matrica-network-site/styles/theme-variable.css";
// import "./index.css";

import Landingpage from "./matrica-network-site/Landingpage.jsx";
import Privacypolicy from "./matrica-network-site/pages/Privacypolicy.jsx";
import Termsofservice from "./matrica-network-site/pages/Termsofservice.jsx";
import ScrollToTop from "./matrica-network-site/component/scrolltotop.jsx";
import Contact from "./matrica-network-site/pages/Contact.jsx";
import Services from "./matrica-network-site/pages/Services.jsx";
import Solutions from "./matrica-network-site/pages/Solutions.jsx";
import Costings from "./matrica-network-site/pages/Costings.jsx";
import MnplAbout from "./matrica-network-site/pages/About.jsx";

import Psychy from "./psychy/pages/PsychyHomePage.jsx";
import GetPsychy from "./psychy/pages/GetPsychy.jsx";
import Blog from "./psychy/pages/Blog.jsx";
import Documentation from "./psychy/pages/Documentation.jsx";
import Developers from "./psychy/pages/Developers.jsx";
import Community from "./psychy/pages/Community.jsx";
import About from "./psychy/pages/About.jsx";

import ShellIDE from "./shellIDE/pages/IDEHomepage.jsx";
import IDEDownload from "./shellIDE/pages/IDEDownload.jsx";
import IDEDocumentation from "./shellIDE/pages/IDEDocumentation.jsx";

import BrowserHomepage from "./psychyBrowser/pages/BrowserHomepage.jsx";

import CookiePolicy from "./psychy/legals/Cookiepolicy.jsx";
import PrivacyPolicy from "./psychy/legals/Privacypolicy.jsx";
import Eula from "./psychy/legals/Eula.jsx";
import Tos from "./psychy/legals/Tos.jsx";
import SecurityPolicy from "./psychy/legals/Securitypolicy.jsx";
import DataRetention from "./psychy/legals/DataRetensionPolicy.jsx";
import Trademark from "./psychy/legals/Trademark.jsx";
import UpdateAndSupport from "./psychy/legals/UpdateandSupport.jsx";
import BrowserPrivacypolicy from "./psychyBrowser/pages/BrowserPrivacypolicy.jsx";
import BrowserToc from "./psychyBrowser/pages/BrowserToc.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Landingpage />} />
          <Route path="/privacy" element={<Privacypolicy />} />
          <Route path="/terms" element={<Termsofservice />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<MnplAbout />} />
          <Route path="/products" element={<Landingpage />} />
          <Route path="/services" element={<Services />} />
          <Route path="/costings" element={<Costings />} />

          <Route path="/psychy" element={<Psychy />} />
          <Route path="/get-psychy" element={<GetPsychy />} />
          <Route path="/blog" element={<Blog />} />

          <Route path="/legals/cookiepolicy" element={<CookiePolicy />} />
          <Route path="/legals/privacypolicy" element={<PrivacyPolicy />} />
          <Route path="/legals/eula" element={<Eula />} />
          <Route path="/legals/tos" element={<Tos />} />
          <Route path="/legals/securitypolicy" element={<SecurityPolicy />} />
          <Route path="/legals/dataretension" element={<DataRetention />} />
          <Route path="/legals/trademark" element={<Trademark />} />
          <Route path="/legals/updateandsupport" element={<UpdateAndSupport />} />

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

          <Route path="/shellIDE" element={<ShellIDE />} />
          <Route path="/shellIDE/download" element={<IDEDownload />} />
          <Route path="/shellIDE/documentation" element={<IDEDocumentation />} />

          <Route path="/psychyBrowser" element={<BrowserHomepage />} />
          <Route path="/psychyBrowser/privacypolicy" element={<BrowserPrivacypolicy />} />
          <Route path="/psychyBrowser/termsandconditions" element={<BrowserToc />} />

        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);
