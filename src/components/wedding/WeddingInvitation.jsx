import background from "../../images/Ivory Watercolor Floral Embossing.png";
import WeddingHero from "./WeddingHero";

const WeddingInvitation = () => {
  return (
    <div className="relative min-h-screen">
      <div
        className="fixed inset-0 bg-contain bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${background})` }}
      />

      {/* <div className="pointer-events-none fixed inset-0 bg-[#FFFDF8]/35" /> */}

      <WeddingHero />
    </div>
  );
};

export default WeddingInvitation;
