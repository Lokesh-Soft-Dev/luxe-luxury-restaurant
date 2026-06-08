import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import wagyu from "../assets/dishes/wagyu.jpg";
import truffle from "../assets/dishes/truffle.jpg";
import lobster from "../assets/dishes/lobster.jpg";

gsap.registerPlugin(ScrollTrigger);

const dishes = [
  {
    id: 1,
    image: wagyu,
    title: "A5 Wagyu Steak",
    price: "$68",
    description:
      "Premium Japanese Wagyu grilled to perfection with seasonal vegetables.",
  },
  {
    id: 2,
    image: truffle,
    title: "Truffle Pasta",
    price: "$42",
    description:
      "Handmade pasta finished with black truffle and parmesan cream.",
  },
  {
    id: 3,
    image: lobster,
    title: "Lobster Risotto",
    price: "$58",
    description:
      "Fresh Atlantic lobster served with saffron-infused risotto.",
  },
];

const FeaturedDishes = () => {
  const headingRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    gsap.from(headingRef.current, {
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 85%",
      },
      opacity: 0,
      y: 60,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  return (
    <section className="bg-black text-white py-24 md:py-32 lg:py-40">

      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16">

        <div
          ref={headingRef}
          className="text-center mb-24"
        >

          <p
            className="
            text-[#D4AF37]
            uppercase
            tracking-[8px]
            mb-4
            text-sm
            "
          >
            Signature Dishes
          </p>

          <h2
            className="
            text-3xl
            sm:text-4xl
            md:text-5xl
            lg:text-6xl
            font-bold
            "
          >
            Crafted To Impress
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">

          {dishes.map((dish) => (
            <div
              key={dish.id}
              className="
              group
              bg-[#111]
              rounded-2xl
              overflow-hidden
              border border-white/10
              hover:border-[#D4AF37]/50
              hover:-translate-y-3
              duration-500
              flex
              flex-col
              "
            >

              <div className="overflow-hidden">

                <img
                  src={dish.image}
                  alt={dish.title}
                  className="
                  w-full
                  h-[280px]
                  md:h-[400px]
                  object-cover
                  brightness-90
                  group-hover:scale-110
                  duration-700
                  "
                />

              </div>

              <div
                className="
                p-8
                flex
                flex-col
                flex-1
                "
              >

                <div className="flex justify-between items-start mb-4 gap-4">

                  <h3
                    className="
                    text-2xl
                    md:text-3xl
                    font-bold
                    "
                  >
                    {dish.title}
                  </h3>

                  <span
                    className="
                    text-[#D4AF37]
                    text-lg
                    md:text-xl
                    whitespace-nowrap
                    "
                  >
                    {dish.price}
                  </span>

                </div>

                <p
                  className="
                  text-gray-400
                  leading-8
                  flex-1
                  "
                >
                  {dish.description}
                </p>

                <button
                  onClick={() => navigate("/menu")}
                  className="
                  mt-8
                  text-[#D4AF37]
                  tracking-widest
                  uppercase
                  text-sm
                  hover:translate-x-1
                  duration-300
                  "
                >
                  Explore Dish →
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default FeaturedDishes;