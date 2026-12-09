import titleImage from "../../images/thoi-gian-chuong-trinh-web-optimized.webp";
import ribbonImage from "../../images/ivory_champagne_ribbon_animated.webp";
import timelineBannerImage1 from "../../images/wedding-timeline-tag-animated.webp";
import timelineBannerImage2 from "../../images/wedding-timeline-tag-2-animated.webp";
import timelineBannerImage3 from "../../images/wedding-timeline-tag-3-animated.webp";
import timelineBannerImage4 from "../../images/wedding-timeline-tag-4-animated.webp";
import timelineBannerImage5 from "../../images/wedding-timeline-tag-5-animated.webp";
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
    banner: timelineBannerImage1,
  },
  {
    time: "18:30",
    title: "Khai lễ",
    banner: timelineBannerImage2,
  },
  {
    time: "18:45",
    title: "Nghi thức cưới",
    banner: timelineBannerImage3,
  },
  {
    time: "19:00",
    title: "Khai Tiệc",
    banner: timelineBannerImage4,
  },
  {
    time: "21:00",
    title: "Kết thúc tiệc",
    banner: timelineBannerImage5,
  },
];

export default function WeddingTimeline() {
  const tagPositions = [
    { top: "8%", left: "23%", titleOffet: "mb-1 ml-5" },
    { top: "27%", left: "2%", titleOffet: "mb-5 ml-18" },
    { top: "45%", left: "24%", titleOffet: "mt-4 ml-3" },
    { top: "64%", left: "0%", titleOffet: "mb-4 ml-18" },
    { top: "80%", left: "15%", titleOffet: "mt-1 ml-5" },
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
     bg-[length:100%_100%] bg-center bg-no-repeat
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
          className="block w-full h-[45rem] pointer-events-none"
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
                src={event.banner}
                alt=""
                className={`
              block w-full
            `}
              />

              {/* Content */}
              <div
                className={`
              absolute inset-0
              flex items-center
              ${position.titleOffet}
            `}
              >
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
