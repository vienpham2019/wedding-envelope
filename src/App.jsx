import GreedPage from "./components/greeding/GreedPage";
import MusicFrame from "./components/music/MusicFrame";
import WeddingInvitation from "./components/wedding/WeddingInvitation";

export default function App() {
  return (
    <div className="relative h-screen flex items-center justify-center bg-[#FBECDD]">
      {/* <GreedPage /> */}
      <WeddingInvitation />
      <MusicFrame />
      {/* <WeddingMusicPlayer /> */}
    </div>
  );
}
