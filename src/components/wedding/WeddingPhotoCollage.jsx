import weddingPhoto1 from "../../images/wedding 1.png";
import weddingPhoto2 from "../../images/Wedding 3.png";
import weddingPhoto3 from "../../images/Wedding 4.png";
// import ribbonBow from "../assets/ribbonBow.png";

export default function WeddingPhotoCollage() {
  return (
    <section className="w-full max-w-[1000px] mx-auto px-2">
      <div
        className="
          relative w-full aspect-[3.2/1]
          isolate
          [container-type:inline-size]
        "
      >
        {/* Photo 1 */}
        <div
          className="
            wedding-photo
            absolute left-[17%] top-[9%]
            w-[28%] h-[77%]
            -rotate-[7deg] z-10
          "
        >
          <img src={weddingPhoto1} alt="Wedding photo" />
        </div>

        {/* Photo 2 */}
        <div
          className="
            wedding-photo
            absolute left-[42%] top-[9%]
            w-[27%] h-[80%]
            rotate-[7deg] z-20
          "
        >
          <img src={weddingPhoto2} alt="Bride" />

          {/* Vintage tape */}
          <div className="wedding-tape" />
        </div>

        {/* Photo 3 */}
        <div
          className="
            wedding-photo
            absolute right-[3%] top-[17%]
            w-[31%] h-[9rem]
            -rotate-[10deg] z-30
          "
        >
          <img src={weddingPhoto3} alt="Bride and groom" className="h-full" />
        </div>

        {/* Save the Date card */}
        <div
          className="
            absolute left-[2%] top-[4%]
            w-[21%] h-[80%]
            -rotate-[9deg] z-40
            save-date-shadow
          "
        >
          <div
            className="
              save-date-paper
              flex flex-col items-center justify-center
              w-full h-full
              text-[#76502F]
              font-['Great_Vibes']
            "
          >
            <p className="text-[6.3cqw] leading-[0.95]">Save</p>

            <p className="text-[3cqw] leading-none">The</p>

            <p className="text-[6.3cqw] leading-[1.1]">Date</p>

            <span className="text-[4cqw] leading-none ml-[35%]">♡</span>
          </div>
        </div>

        {/* Champagne ribbon bow */}
        <img
          //   src={ribbonBow}
          alt=""
          className="
            absolute left-[1%] bottom-[-5%]
            w-[23%] z-50
            pointer-events-none
            origin-[50%_25%]
            animate-[bowSway_5s_ease-in-out_infinite]
          "
        />
      </div>
    </section>
  );
}
