import dateTag from "../../images/Ornate Cream Tag with Gold Flourishes.png";
import heroPhoto from "../../images/Wedding Couple Beneath Floral Arch.png";
import cornerTopFlower from "../../images/ivory-corner.png";
import flowerCluster1 from "../../images/ivory-corner-cluster1.png";
import flowerCluster2 from "../../images/ivory-corner-cluster2.png";
import cornerFlower from "../../images/ivory-floral-stronger-balanced.png";
import DividerWedding2 from "../../images/DividerWedding2.png";
import backgroundImg from "../../images/Elegant Ivory Silk Wedding Background.png";
import backgroundDivide from "../../images/Elegant Lily and Satin Ribbon Divider.png";

import { motion } from "framer-motion";

function WeddingNames() {
  return (
    <div className="relative flex flex-col gap-3 items-center text-center mt-1">
      <p className="hidden font-heading text-[1.3rem] tracking-[0.6em] text-[#875E38]">
        THE WEDDING OF
      </p>
      <div className="flex flex-col gap-2 w-full px-2 py-5 text-[#875E38]">
        <div className="flex flex-wrap">
          <small className="font-cormorant-garamond italic text-[1.1rem] mr-2 [text-shadow:0_-1px_0_#FFF8EB,0_1px_0_#543013,0_3px_4px_#875E3850]">
            Maria
          </small>
          <h1
            className="
         font-TheNautigal
    whitespace-nowrap
    text-[2.8rem]
    leading-[1.1]
    [text-shadow:0_-1px_1px_#FFF8E7,0_1px_0_#543013,0_2px_2px_#B88037,0_0_5px_#EAC17C,0_0_12px_#E8B85D80]
        "
          >
            Đặng Thị Ngọc Ngà
          </h1>
        </div>
        <div className="grid gap-1 flex-1 justify-center items-center">
          <small>Út Nữ</small>
          <img src={DividerWedding2} alt="" className="w-40 opacity-65" />
          <small>Trưởng Nam</small>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          <h1
            className="
          font-TheNautigal
    whitespace-nowrap
    text-[2.8rem]
    leading-[1.1]
    [text-shadow:0_-1px_1px_#FFF8E7,0_1px_0_#543013,0_2px_2px_#B88037,0_0_5px_#EAC17C,0_0_12px_#E8B85D80]
        "
          >
            Phạm Hoàng Viên
          </h1>
          <small className="font-cormorant-garamond italic text-[1.1rem] [text-shadow:0_-1px_0_#FFF8EB,0_1px_0_#543013,0_3px_4px_#875E3850]">
            Vingcente
          </small>
        </div>
        <div
          className="pt-4
          justify-center w-full
          font-cormorant-garamond italic
          leading-relaxed 
        text-[clamp(0.8rem,7vw,1.2rem)]
        "
        >
          <p>Trân trọng kính mời Quý khách</p>
          <p>đến chung vui cùng gia đình chúng tôi.</p>
        </div>
      </div>
    </div>
  );
}
function WeddingPhoto() {
  return (
    <div className="relative mx-auto w-[70%]">
      <div
        className="
          relative rotate-[6deg]
          rounded-sm border-[7px]
          border-[#FFF9EF]
          bg-[#FFF9EF]
          shadow-[0_11px_20px_rgba(93,61,29,0.58)]
        "
      >
        <div
          className="
    absolute -left-[3rem] w-[6rem]
    origin-top
    animate-[tagSwing_4s_ease-in-out_infinite]
  "
        >
          <img src={dateTag} alt="" className="w-full" />

          <div
            className="
      absolute bottom-0 w-full h-[80%]
      text-center font-cormorant-garamond
      pointer-events-none
      golden-glow
    "
          >
            {/* Month */}
            <div className="w-full mt-4 ">
              <p className="text-[0.8rem] font-semibold tracking-wider">
                THÁNG
              </p>
              <p className="text-[2.4rem] font-semibold leading-0 mt-2">04</p>
            </div>

            {/* Days */}
            <div className=" w-full flex flex-col text-center items-center mt-10">
              <p className="text-[2.1rem] font-bold leading-0 ">10</p>

              <p className="text-[1.1rem] leading-0 mt-6 ">&</p>

              <p className="text-[2.1rem] font-bold leading-0 mt-5">11</p>
              <p className=" w-full text-[0.9rem] font-semibold tracking-[0.15em] mt-3">
                2027
              </p>
            </div>
          </div>
        </div>
        <img
          src={heroPhoto}
          alt="Wedding couple"
          className="aspect-[5/6] w-full object-cover sm:aspect-[5/4] z-20 "
        />
      </div>
      <motion.img
        src={flowerCluster1}
        alt=""
        className="pointer-events-none absolute
          top-4 -left-15
          w-[70px]"
        style={{ transformOrigin: "top right" }}
        animate={{ rotate: [0, 2.2, -1, 1.8, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={flowerCluster2}
        alt=""
        className="pointer-events-none absolute
          -top-14 -left-2
          w-[40px]"
        style={{ transformOrigin: "bottom center" }}
        animate={{ rotate: [1, 2.2, -3, 1.8, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <img
        src={cornerTopFlower}
        alt=""
        className="
          pointer-events-none absolute
          -top-12 -left-13
          w-[130px]
          
        "
      />

      <motion.img
        src={flowerCluster2}
        alt=""
        className="pointer-events-none absolute
           -bottom-1 right-8 rotate-180
          w-[40px]"
        style={{ transformOrigin: "bottom center" }}
        animate={{ rotate: [1, 2.2, -3, 1.8, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <img
        src={cornerFlower}
        alt=""
        className="
          pointer-events-none absolute
          -bottom-12 -right-12
          w-[15rem]
        "
      />
    </div>
  );
}

export default function WeddingHero() {
  return (
    <section
      className="
        relative p-3 
      "
    >
      {/* <WeddingBackground /> */}
      <div
        className="
                  absolute inset-0 
                pointer-events-none
                bg-[length:100%_100%] bg-no-repeat
                opacity-70
                [mask-image:linear-gradient(to_bottom,black_0%,black_90%,transparent_100%)]
                "
        style={{
          backgroundImage: `url(${backgroundImg})`,
        }}
      />
      <img
        src={backgroundDivide}
        alt=""
        className="  absolute -bottom-23
    left-1/2 -translate-x-1/2
    w-full max-w-none
    pointer-events-none opacity-90 z-5"
      />
      <div
        className="
          mx-auto grid max-w-[1700px]
          grid-cols-1 items-center
          gap-12
          lg:grid-cols-2 lg:gap-20
          text-center
         
        "
      >
        <div className="flex flex-col items-center gap-2">
          {/* <img src={DividerWedding1} alt="" className="w-30 opacity-65" /> */}
          <div className="flex gap-3 items-center mt-15">
            <span className="w-15 h-[2px] bg-gradient-to-l from-[#875E38] to-transparent opacity-30" />
            <p className="whitespace-nowrap text-[clamp(0.7rem,3vw,0.9rem)] tracking-[0.6em] text-[#875E38] z-1">
              THE WEDDING OF
            </p>
            <span className="w-15 h-[2px] bg-gradient-to-r from-[#875E38] to-transparent opacity-30" />
          </div>
        </div>

        <WeddingPhoto />
        <WeddingNames />
      </div>
    </section>
  );
}
