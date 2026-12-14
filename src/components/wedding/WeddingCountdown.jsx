import { useEffect, useState } from "react";
import countdownBg from "../../images/Elegant Vintage Wedding Countdown Frame.png";
import backgroundImage from "../../images/Ornate Ivory Parchment with Gold Ribbons.png";
import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WeddingThankYou from "./WeddingThankYou";

const RollingDigit = memo(function RollingDigit({ digit }) {
  return (
    <span className="relative inline-block h-[1.15em] w-[0.58em] overflow-hidden">
      <AnimatePresence initial={false} mode="sync">
        <motion.span
          key={digit}
          initial={{ y: "-100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "100%" }}
          transition={{
            duration: 0.5,
            ease: [0.25, 0.8, 0.25, 1],
          }}
          className="
            absolute inset-0
            flex items-center justify-center
          "
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
});

function RollingNumber({ value }) {
  const digits = String(value).padStart(2, "0").split("");

  return (
    <span className="inline-flex tabular-nums leading-none">
      {digits.map((digit, index) => (
        <RollingDigit key={digits.length - index} digit={digit} />
      ))}
    </span>
  );
}

const WEDDING_DATE = "2027-04-10T11:00:00+07:00";

function getTimeLeft(targetDate) {
  const distance = Math.max(0, new Date(targetDate).getTime() - Date.now());

  return [
    Math.floor(distance / (1000 * 60 * 60 * 24)),
    Math.floor((distance / (1000 * 60 * 60)) % 24),
    Math.floor((distance / (1000 * 60)) % 60),
    Math.floor((distance / 1000) % 60),
  ];
}

export default function WeddingCountdown({ targetDate = WEDDING_DATE }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    const update = () => {
      setTimeLeft(getTimeLeft(targetDate));
    };

    update();

    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const positions = [21.2, 41.7, 61.3, 80.6];

  return (
    <section className="relative flex w-full flex-col items-center py-13">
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
          backgroundImage: `url(${backgroundImage})`,
        }}
      />
      {/* Title */}
      <div className="flex w-full items-center justify-center gap-3 z-10">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#875E38]" />

        <h2 className="font-pinyon-script text-[clamp(1.7rem,4vw,3rem)] text-[#875E38]">
          Còn bao lâu nữa?
        </h2>

        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#875E38]" />
      </div>

      {/* Countdown */}
      <div className="relative w-full max-w-[800px] [container-type:inline-size]">
        <img
          src={countdownBg}
          alt="Wedding countdown frame"
          className="pointer-events-none block h-auto w-full select-none"
          draggable={false}
        />

        {timeLeft.map((value, index) => (
          <div
            key={index}
            className="
              absolute top-[43%]
              -translate-x-1/2 -translate-y-1/2
              font-cormorant-garamond
              text-[7.5cqw]
              font-medium leading-none
              tabular-nums text-[#875E38]
            "
            style={{ left: `${positions[index]}%` }}
          >
            <RollingNumber value={value} />
          </div>
        ))}
      </div>
      <WeddingThankYou />
    </section>
  );
}
