import GreedPage from "./components/greeding/GreedPage";
import MusicFrame from "./components/music/MusicFrame";

export default function App() {
  return (
    <div className="relative h-screen flex items-center justify-center bg-[#F3E8D5]">
      <GreedPage />
      <MusicFrame />
      {/* <WeddingMusicPlayer /> */}
    </div>
  );
}
