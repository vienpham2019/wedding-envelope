import React from "react";

import church from "../../images/church.png";
import rings from "../../images/wedding-rings.png";
import leftBotanical from "../../images/botanical-left.png";
import rightBotanical from "../../images/botanical-right.png";
import bgBow from "../../images/Ivory Champagne Satin Bow Ribbon.png";
import bgSilkBorderR from "../../images/silk-right-natural-flow.webp";
import bgSilkBorderL from "../../images/silk-left-natural-flow.webp";

import banner1 from "../../images/banner-royal-golden-glow.webp";
import banner2 from "../../images/Banner 2.png";

import detailBackground from "../../images/Elegant Ivory Damask Ribbon Frame.png";
import backgroundDivide from "../../images/Elegant Ivory Floral Ribbon Ornament.png";

const families = [
  {
    title: "NHÀ GÁI",
    father: "Vingcente ĐẶNG TẤT LỘC",
    mother: "Maria PHẠM THỊ NGA",
    address: "Khối 2 Núi Thành - Quảng Nam",
    botanical: leftBotanical,
    side: "left",
  },
  {
    title: "NHÀ TRAI",
    father: "PHẠM VĂN CÔNG",
    mother: "HUỲNH THỊ HỢI",
    address: "Khối 3 Núi Thành - Quảng Nam",
    botanical: rightBotanical,
    side: "right",
  },
];

const ceremonies = [
  {
    title: "THÁNH LỄ HÔN PHỐI",
    date: "10.04.2027",
    time: "04:00 Sáng",
    location: "Giáo xứ Ninh Cù",
    icon: church,
  },
  {
    title: "LỄ CƯỚI TẠI NHÀ GÁI",
    date: "11.04.2027",
    time: "11:00 Trưa",
    location: "",
    icon: rings,
  },
];

/* Vertical gold divider */
function VerticalDivider() {
  return (
    <div className="flex flex-col items-center gap-1 py-2 w-[1rem]">
      <span className="h-full w-[2px] bg-gradient-to-b from-transparent to-[#d19862] rounded-b-[2rem]" />
      <span className="w-[0.4rem] aspect-square border border-[#c07834] rotate-45"></span>
      <span className="h-full w-[2px] bg-gradient-to-t from-transparent to-[#d19862] rounded-t-[2rem]" />
    </div>
  );
}

function HorizontalDivider() {
  return (
    <div className="flex items-center gap-2 px-2 h-[1rem]">
      <span className="w-full h-[2px] bg-gradient-to-r from-transparent to-[#d19862] rounded-r-[2rem]" />
      <span className="w-[0.8rem] aspect-square border border-[#c07834] rotate-45"></span>
      <span className="w-full h-[2px] bg-gradient-to-l from-transparent to-[#d19862] rounded-l-[2rem]" />
    </div>
  );
}

/* Family information */
function FamilyCard({ family }) {
  return (
    <div className="relative flex min-w-0 flex-col items-center text-center">
      {/* Decorative title */}
      <div
        className="
          relative isolate mb-[2cqw]
          flex w-[62%] items-center justify-center
          aspect-[230/62]
        "
      >
        {/* Botanical decoration */}

        <div className="relative w-[12rem] h-[2rem]">
          <p
            className="   text-[13px]
          font-semibold leading-tight
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
          >
            {family.title}
          </p>
          <img src={banner2} alt="" className="w-full h-full" />
        </div>
        <img
          src={family.botanical}
          alt=""
          className={`
            pointer-events-none absolute -z-10
            top-1/2 w-[40%] -translate-y-1/2
            ${family.side === "left" ? "right-[95%]" : "left-[95%]"}
          `}
        />
      </div>

      {/* Parents */}
      <div
        className="
          flex flex-col gap-[0.5cqw]
          text-[clamp(14px,2.65cqw,24px)]
          font-semibold leading-[1.4]
        "
      >
        <p>
          <span className="font-medium italic">Ông: </span>
          <span className="font-bold">{family.father}</span>
        </p>

        <p>
          <span className="font-medium italic">Bà: </span>
          <span className="font-bold">{family.mother}</span>
        </p>

        <p className="text-[0.92em]">{family.address}</p>
      </div>
    </div>
  );
}

/* Ceremony information */
function CeremonyCard({ ceremony }) {
  return (
    <div className="flex min-w-0 flex-col items-center text-center w-[19rem]">
      {/* Church / wedding rings */}
      <img
        src={ceremony.icon}
        alt=""
        className="
          mb-[1.5cqw]
          h-[12cqw] w-[12cqw]
          object-contain
        "
      />

      {/* Ceremony title */}
      <h3
        className="
          flex min-h-[2.4em] items-center justify-center
          text-[clamp(14px,2.6cqw,24px)]
          font-bold leading-[1.2]
        "
      >
        {ceremony.title}
      </h3>

      {/* Date */}
      <p
        className="
          whitespace-nowrap
          text-[clamp(20px,5.2cqw,47px)]
          font-semibold leading-[1.2]
          tracking-[0.02em]
          text-[#875E38]
          tabular-nums lining-nums
        "
      >
        {ceremony.date}
      </p>

      {/* Time label */}

      <div className="relative">
        <p
          className="   text-[18px]
          font-semibold leading-tight
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
        >
          Vào lúc {ceremony.time}
        </p>
        <img src={banner1} alt="" />
      </div>

      {/* Location */}
      {ceremony.location && (
        <p
          className="
            mt-[1.4cqw]
            text-[clamp(16px,2.8cqw,25px)]
            font-semibold
          "
        >
          {ceremony.location}
        </p>
      )}
    </div>
  );
}

/* Main wedding details section */
export default function WeddingDetails() {
  return (
    <section
      className="
      py-25
        relative mx-auto w-full max-w-[900px]
        font-cormorant-garamond
        text-[#65351F] 
       "
    >
      <div
        className="
            absolute inset-0 
          pointer-events-none
            bg-[length:100%_100%]
           bg-no-repeat
          opacity-70
          mb-2
          [mask-image:linear-gradient(to_top,black_0%,black_95%,transparent_100%)]
          "
        style={{
          backgroundImage: `url(${detailBackground})`,
        }}
      />
      {/* <img
        src={backgroundDivide}
        alt=""
        className="  absolute -bottom-17
          left-1/2 -translate-x-1/2
          w-full max-w-none
          pointer-events-none opacity-95 z-5 -rotate-z-5
          [mask-image:linear-gradient(to_right,transparent_2%,black_15%,black_75%,transparent_100%)]
          "
      /> */}
      {/* <img
        src={bgBow}
        alt=""
        className="
    pointer-events-none
    absolute -top-24
    left-1/2 -translate-x-1/2
    h-[5rem] w-auto max-w-full
    [mask-image:linear-gradient(to_right,transparent_0%,black_25%,black_75%,transparent_100%)]
    opacity-80
  "
      />{" "}
      <img
        src={bgSilkBorderR}
        alt=""
        className="absolute -top-40 right-0 w-[28rem] h-auto [mask-image:linear-gradient(to_top,black_0%,black_75%,transparent_100%)] opacity-60"
      />
      <img
        src={bgSilkBorderL}
        alt=""
        className="absolute rotate-x-0 -top-20 right-0 w-[28rem] h-auto [mask-image:linear-gradient(to_top,black_0%,black_75%,transparent_100%)] opacity-60"
      />{" "} */}
      {/* Family information */}
      <div
        className="
          relative flex justify-center
          gap-3 px-[4cqw]
        "
      >
        {families.map((family, index) => (
          <FamilyCard key={family.title} family={family} />
        ))}
      </div>
      {/* Ceremony information */}
      <div
        className="
          relative mt-[5cqw]
       grid justify-center
          gap-[1rem] px-[4cqw]
        "
      >
        <CeremonyCard key={ceremonies[0].title} ceremony={ceremonies[0]} />
        <div className="flex-1">
          <HorizontalDivider />
        </div>
        <CeremonyCard key={ceremonies[1].title} ceremony={ceremonies[1]} />
      </div>
      {/* Bottom botanical divider */}
      {/* <img src={dividerBottom} alt="" className="mx-auto mt-[3cqw] w-[50%]" /> */}
    </section>
  );
}
