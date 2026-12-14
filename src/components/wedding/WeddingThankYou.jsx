import weddingPoster from "../../images/Cream Floral Stationery with Golden Accents.png";

export default function WeddingThankYou() {
  return (
    <div className="relative w-full max-w-[550px] mx-auto [container-type:inline-size] my-10">
      <img src={weddingPoster} alt="" className="w-full h-auto block" />

      {/* Thank You Text */}
      <div
        className="
      absolute top-[25%] left-[23%]
      w-[50%]
      text-center text-[#795126]
    "
      >
        <h2 className="font-great-vibes text-[8cqw] leading-none">Thank You</h2>

        {/* Heart Divider */}
        <div className="flex items-center justify-center gap-2 my-[2cqw]">
          <div className="h-px w-[20%] bg-gradient-to-r from-transparent to-[#b58a4c]" />

          <span className="text-[4cqw] leading-none">♡</span>

          <div className="h-px w-[20%] bg-gradient-to-l from-transparent to-[#b58a4c]" />
        </div>

        {/* Message */}
        <p
          className="
        font-cormorant-garamond
        text-[3cqw] font-medium
        leading-[1.4]
      "
        >
          Cảm ơn mọi người đã hiện diện và gửi những lời chúc yêu thương trong
          ngày hạnh phúc của chúng mình!
        </p>
      </div>
    </div>
  );
}
