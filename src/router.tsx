import { createBrowserRouter, Outlet, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import hanaPortrait from "./assets/hana-portrait.jpeg";

const RootLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-light-bg dark:bg-dark-bg text-rose-950 dark:text-rose-50 transition-colors">
      <Navbar avatarSrc={hanaPortrait} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const ComingSoonPage = ({ title }: { title: string }) => (
  <section className="py-20 px-4 max-w-4xl mx-auto text-center space-y-4">
    <p className="text-sm font-semibold text-brand-primary dark:text-rose-400">
      Hana Hassan Yusuf
    </p>
    <h1 className="text-3xl font-extrabold text-rose-950 dark:text-white">
      {title}
    </h1>
    <p className="text-sm text-rose-900/75 dark:text-rose-200/75">
      This page is ready to be built next.
    </p>
    <div className="pt-2">
      <Link
        to="/"
        className="inline-flex items-center px-5 py-2.5 rounded-xl bg-brand-primary text-white text-sm font-semibold"
      >
        Back to Home
      </Link>
    </div>
  </section>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "skills", element: <ComingSoonPage title="Skills" /> },
      { path: "projects", element: <ComingSoonPage title="Projects" /> },
      { path: "experience", element: <ComingSoonPage title="Experience" /> },
      { path: "education", element: <ComingSoonPage title="Education" /> },
      { path: "contact", element: <ComingSoonPage title="Contact" /> },
    ],
  },
]);

export default router;