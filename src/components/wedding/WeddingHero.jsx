import dateTag from "../../images/Elegant Gold-Trimmed Ornate Hang Tag.png";
import heroPhoto from "../../images/Golden-Hour Garden Wedding Stroll.png";
import paperclip from "../../images/Shiny Gold Paperclip.png";
import cornerFlower from "../../images/Ivory Floral Bouquet with Satin Ribbon.png";
import cornerTopFlower from "../../images/Elegant Ivory Floral Corner Spray.png";
import DividerWedding1 from "../../images/DividerWedding1.png";
import DividerWedding2 from "../../images/DividerWedding2.png";
import DividerWedding3 from "../../images/DividerWedding3.png";

function WeddingNames() {
  return (
    <div className="relative flex flex-col gap-3 items-center text-center">
      <p className="hidden font-heading text-[1.3rem] tracking-[0.6em] text-[#875E38]">
        THE WEDDING OF
      </p>
      <img src={DividerWedding2} alt="" className="w-40 opacity-65" />
      <h1
        className="
          font-pinyon-script
          whitespace-nowrap
    text-[clamp(1.9rem,5vw,2.3rem)]
          leading-[1.1] text-[#875E38]
        "
      >
        Ngọc Ngà &amp; Hoàng Viên
      </h1>
      <img src={DividerWedding3} alt="" className="w-40 opacity-65" />

      <p
        className="
          max-w-[30rem]
          px-15
          font-cormorant-garamond italic
          leading-relaxed text-[#70452E]
        text-[clamp(0.6rem,6vw,1.1rem)]
        pb-50
        "
      >
        Trân trọng kính mời Quý khách đến chung vui cùng gia đình chúng tôi.
      </p>
    </div>
  );
}
function WeddingPhoto() {
  return (
    <div className="relative mx-auto w-[70%] ">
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
        w-[75px] absolute"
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
          w-[14rem]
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
        relative px-3 
      "
    >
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
          <img src={DividerWedding1} alt="" className="w-30 opacity-65" />
          <div className="flex gap-3 items-center">
            <span className="w-15 h-[2px] bg-gradient-to-l from-[#875E38] to-transparent opacity-30" />
            <p
              className="whitespace-nowrap
    text-[clamp(0.7rem,3vw,0.9rem)] tracking-[0.6em] text-[#875E38]"
            >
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
