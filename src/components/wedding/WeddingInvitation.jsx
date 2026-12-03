import WeddingCountdown from "./WeddingCountdown";
import WeddingDetails from "./WeddingDetail";
import WeddingHero from "./WeddingHero";

const WeddingInvitation = () => {
  return (
    <div className="relative w-full min-h-screen">
      <WeddingHero />
      <WeddingDetails />
      <WeddingCountdown />
    </div>
  );
};

export default WeddingInvitation;
