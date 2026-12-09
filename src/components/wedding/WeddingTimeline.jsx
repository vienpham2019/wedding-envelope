import titleImage from "../../images/thoi-gian-chuong-trinh-web-optimized.webp";
import ribbonImage from "../../images/champagne-ribbon-royal-effects.webp";
import timelineBannerImage from "../../images/timeline-banner-royal-luxury.webp";
import timelineBackground from "../../images/Warm Peach Damask with Ivory Florals.png";
import {
  UsersRound,
  Wine,
  Cake,
  ConciergeBell,
  PartyPopper,
} from "lucide-react";

const events = [
  {
    time: "17:30",
    title: "Đón khách",
  },
  {
    time: "18:30",
    title: "Tiệc Cuới",
  },
  {
    time: "18:45",
    title: "Rót rượu , Cắt bánh",
  },
  {
    time: "19:00",
    title: "Khai Tiệc",
  },
  {
    time: "21:00",
    title: "Kết thúc tiệc",
  },
];

export default function WeddingTimeline() {
  const tagPositions = [
    { top: "12%", left: "15%", reverse: true },
    { top: "30%", left: "5%", reverse: false },
    { top: "48%", left: "20%", reverse: true },
    { top: "65%", left: "5%", reverse: false },
    { top: "83%", left: "5%", reverse: true },
  ];

  const icons = [UsersRound, Wine, Cake, ConciergeBell, PartyPopper];

  return (
    <div className="py-20 relative isolate flex flex-col items-center justify-center w-full">
      {/* Background */}
      <img
        src={titleImage}
        alt="titleImage"
        className="opacity-90 absolute -top-10 z-10"
      />
      <div
        className="
      
      absolute inset-0 -z-10
    pointer-events-none
    bg-cover bg-center bg-no-repeat
    opacity-80
    [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_95%,transparent_100%)]
    "
        style={{
          backgroundImage: `url(${timelineBackground})`,
        }}
      />

      <div className="relative mx-auto w-full max-w-[24rem] [container-type:inline-size]">
        {/* Ribbon background */}
        <img
          src={ribbonImage}
          alt=""
          className="block w-full h-[45rem] pointer-events-none opacity-90"
        />

        {/* Timeline tags */}
        {events.slice(0, tagPositions.length).map((event, index) => {
          const Icon = icons[index];
          const position = tagPositions[index];

          return (
            <div
              key={index}
              className="absolute w-[76%]"
              style={{
                top: position.top,
                left: position.left,
              }}
            >
              {/* Banner */}
              <img
                src={timelineBannerImage}
                alt=""
                className={`
              block w-full
              ${position.reverse ? "rotate-180" : ""}
            `}
              />

              {/* Content */}
              <div
                className={`
              absolute inset-0
              flex items-center
              ${position.reverse ? "flex-row-reverse pb-1" : "flex-row pt-1"}
            `}
              >
                {/* Icon */}
                <div
                  className="
              flex w-[23%] shrink-0
              items-center justify-center
            "
                >
                  <Icon className="size-[6cqw] text-[#986024]" />
                </div>

                {/* Time and title */}
                <div
                  className="
              flex min-w-0 w-[12rem]
              items-center justify-center
              gap-[1.5cqw]
              px-[1cqw]
              text-[3.6cqw]
              leading-tight
              text-[#79471F]
            "
                >
                  <strong className="shrink-0">{event.time}</strong>

                  <span
                    className="
                h-[4cqw] w-px shrink-0
                bg-[#CAB74D]
              "
                  />

                  <span>{event.title}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
