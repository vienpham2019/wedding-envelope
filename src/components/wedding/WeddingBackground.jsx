import weddingBackground from "../../images/Warm Beige Paper Texture.png";
import BgFlower1 from "../../images/BackgroundFlower1.png";
import BgFlower2 from "../../images/BackgroundFlower2.png";
import BgFlower3 from "../../images/BackgroundFlower3.png";
import BgFlower4 from "../../images/BackgroundFlower4.png";
import BgFlower5 from "../../images/BackgroundFlower5.png";
import BgFlower6 from "../../images/BackgroundFlower6.png";
const WeddingBackground = () => {
  return (
    <div
      className="absolute top-0 left-0 w-full h-full flex justify-between py-5 bg-cover bg-center bg-no-repeat opacity-60  [mask-image:linear-gradient(to_bottom,black_0%,black_75%,transparent_100%)]"
      style={{
        backgroundImage: `url(${weddingBackground})`,
      }}
    >
      <div className="flex flex-col justify-between items-end">
        <img src={BgFlower1} alt="" className="w-20" />
        <img src={BgFlower4} alt="" className="w-20" />
        <img src={BgFlower2} alt="" className="w-20" />
        <img src={BgFlower3} alt="" className="w-20" />
      </div>
      <div className="flex flex-col justify-between items-end">
        <img src={BgFlower4} alt="" className="w-25" />
        <img src={BgFlower5} alt="" className="w-17" />
        <img src={BgFlower3} alt="" className="w-20 rotate-y-180" />
        <img src={BgFlower6} alt="" className="w-20" />
      </div>
    </div>
  );
};

export default WeddingBackground;
