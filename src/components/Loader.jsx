import { useEffect, useState } from "react";
import gsap from "gsap";

const Loader = ({ onFinish }) => {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(".loader-logo", {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
    });

    tl.to(".loader-screen", {
      opacity: 0,
      duration: 1,
      delay: 1,
      onComplete: () => {
        setHide(true);
        onFinish();
      },
    });
  }, [onFinish]);

  if (hide) return null;

  return (
    <div
      className="
      loader-screen
      fixed
      inset-0
      z-[99999]

      bg-black

      flex
      items-center
      justify-center
      "
    >
      <h1
        className="
        loader-logo

        text-[#D4AF37]

        text-5xl
        md:text-7xl

        tracking-[12px]

        font-bold
        "
      >
        LUXE
      </h1>
    </div>
  );
};

export default Loader;