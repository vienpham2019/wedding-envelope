import WeddingCountdown from "./WeddingCountdown";
import WeddingDetails from "./WeddingDetail";
import WeddingHero from "./WeddingHero";
import WeddingTimeline from "./WeddingTimeline";

const WeddingInvitation = () => {
  return (
    <div className="relative w-full min-h-screen">
      <WeddingHero />
      <WeddingDetails />
      <WeddingTimeline />
      <WeddingCountdown />
    </div>
  );
};

export default WeddingInvitation;
