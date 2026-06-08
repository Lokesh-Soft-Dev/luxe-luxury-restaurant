import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import reservationBg from "../assets/reservation/reservation-bg.jpg";

const Reservation = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    e.target.reset();

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <MainLayout>

      <div className="bg-black text-white min-h-screen">

        {/* Hero */}

        <section className="relative h-[50vh] flex items-center justify-center">

          <img
            src={reservationBg}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/70"></div>

          <div className="relative text-center">

            <p className="text-[#D4AF37] uppercase tracking-[8px] mb-4">
              Luxury Dining
            </p>

            <h1 className="text-5xl md:text-7xl font-bold">
              Reserve A Table
            </h1>

          </div>

        </section>

        {/* Form */}

        <section className="py-24 px-6">

          <div
            className="
            max-w-[900px]
            mx-auto
            bg-[#111]
            border
            border-white/10
            rounded-2xl
            p-8
            md:p-12
            "
          >

            <h2
              className="
              text-4xl
              font-bold
              text-center
              mb-12
              "
            >
              Book Your Experience
            </h2>

            {submitted && (
              <div
                className="
                mb-8
                bg-green-500/10
                border
                border-green-500/30
                text-green-400
                p-4
                rounded-lg
                text-center
                "
              >
                Reservation Submitted Successfully!
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="grid md:grid-cols-2 gap-6"
            >

              <input
                type="text"
                placeholder="Full Name"
                required
                className="
                bg-black
                border
                border-white/10
                p-4
                rounded-lg
                outline-none
                "
              />

              <input
                type="email"
                placeholder="Email Address"
                required
                className="
                bg-black
                border
                border-white/10
                p-4
                rounded-lg
                outline-none
                "
              />

              <input
                type="tel"
                placeholder="Phone Number"
                required
                className="
                bg-black
                border
                border-white/10
                p-4
                rounded-lg
                outline-none
                "
              />

              <input
                type="number"
                placeholder="Guests"
                required
                min="1"
                className="
                bg-black
                border
                border-white/10
                p-4
                rounded-lg
                outline-none
                "
              />

              <input
                type="date"
                required
                className="
                bg-black
                border
                border-white/10
                p-4
                rounded-lg
                outline-none
                "
              />

              <input
                type="time"
                required
                className="
                bg-black
                border
                border-white/10
                p-4
                rounded-lg
                outline-none
                "
              />

              <textarea
                placeholder="Special Requests"
                rows="5"
                className="
                md:col-span-2
                bg-black
                border
                border-white/10
                p-4
                rounded-lg
                outline-none
                "
              />

              <button
                type="submit"
                className="
                md:col-span-2
                bg-[#D4AF37]
                text-black
                py-4
                rounded-lg
                font-semibold
                hover:opacity-90
                duration-300
                "
              >
                Reserve Now
              </button>

            </form>

          </div>

        </section>

      </div>

    </MainLayout>
  );
};

export default Reservation;