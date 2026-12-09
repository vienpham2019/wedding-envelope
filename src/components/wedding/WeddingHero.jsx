import dateTag from "../../images/wedding-tag-continuous-sway-bright-sparkle.webp";
import heroPhoto from "../../images/Golden-Hour Garden Wedding Stroll.png";
import cornerFlower from "../../images/ivory-floral-stronger.webp";
import cornerTopFlower from "../../images/ivory-corner-independent-leaf-wind.webp";
import DividerWedding1 from "../../images/DividerWedding1.png";
import DividerWedding2 from "../../images/DividerWedding2.png";
import WeddingBackground from "./WeddingBackground";
import backgroundImg from "../../images/Elegant Ivory Silk Wedding Background.png";
import backgroundDivide from "../../images/Elegant Lily and Satin Ribbon Divider.png";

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
        <img
          src={dateTag}
          alt=""
          className=" -rotate-[6deg]
        -top-[1rem] -left-[3rem]
        w-[6rem] absolute"
        />
        <img
          src={heroPhoto}
          alt="Wedding couple"
          className="aspect-[5/6] w-full object-cover sm:aspect-[5/4] z-20 "
        />
      </div>
      <img
        src={cornerTopFlower}
        alt=""
        className="
          pointer-events-none absolute
          -top-12 -left-13
          w-[150px]
          sm:w-[170px] lg:w-[15rem]
          
        "
      />

      <img
        src={cornerFlower}
        alt=""
        className="
          pointer-events-none absolute
          -bottom-12 -right-12
          w-[15rem]
          sm:w-[170px] lg:w-[20rem]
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
