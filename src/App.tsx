import hanaPhoto from "./assets/hana-portrait.jpeg";
import Navbar from "./components/Navbar";
import HeroHeading from "./components/HeroHeading";

export default function App() {
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <Navbar avatarSrc={hanaPhoto} />
      <main>
        <HeroHeading portraitSrc={hanaPhoto} portraitAlt="Hana Hassan Yusuf" />
      </main>
    </div>
  );
}