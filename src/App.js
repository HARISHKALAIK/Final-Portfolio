import Home from "./Home/Home";
import Navbar from "./NavBar/NavBar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Projects from "./Projects/Projects";
import Skills from "./Skills/Skills";
import Contact from "./Contact/Contact";
import About from "./About/about";
import ProjectDetail from "./ProjectDetail/ProjectDetail";
import GitHub from "./GitHub/GitHub";
import NotFound from "./NotFound/NotFound";
import {
  BackToTop,
  CursorFollower,
  Preloader,
  ScrollProgress,
  ScrollToTopOnRoute,
} from "./components/Effects";

function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <ScrollProgress />
      <CursorFollower />
      <ScrollToTopOnRoute />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/Skills" element={<Skills />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/github" element={<GitHub />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BackToTop />
    </BrowserRouter>
  );
}

export default App;
