import { createBrowserRouter, Outlet, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import hanaPortrait from "./assets/hana-portrait.jpeg";
import SkillsPage from "./pages/SkillsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ExperiencePage from "./pages/ExperiencePage";
import EducationPage from "./pages/EducationPage";
import ContactPage from "./pages/ContactPage";
import QuickActions from "./components/QuickAction";

const RootLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-50 transition-colors">
      <Navbar avatarSrc={hanaPortrait} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <QuickActions/>
    </div>
  );
};



export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "skills", element: <SkillsPage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "experience", element: <ExperiencePage /> },
      { path: "education", element: <EducationPage  /> },
      { path: "contact", element: <ContactPage /> },
      
    ],
  },
]);

export default router;