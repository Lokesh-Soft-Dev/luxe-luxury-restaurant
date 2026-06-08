import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-white border-t border-white/10">

      <div className="container-luxe py-24">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">

          {/* Brand */}

          <div>

            <h2
              className="
              text-[#D4AF37]
              text-4xl
              md:text-5xl
              tracking-[10px]
              font-semibold
              mb-6
              "
            >
              LUXE
            </h2>

            <p
              className="
              text-gray-400
              leading-8
              max-w-[320px]
              mb-8
              "
            >
              Experience world-class dining, premium hospitality,
              and unforgettable culinary moments crafted for every guest.
            </p>

            <div className="flex items-center gap-4">

              <a
                href="#"
                className="
                w-12
                h-12
                rounded-full
                border
                border-white/10
                flex
                items-center
                justify-center
                hover:bg-[#D4AF37]
                hover:text-black
                duration-300
                "
              >
                IG
              </a>

              <a
                href="#"
                className="
                w-12
                h-12
                rounded-full
                border
                border-white/10
                flex
                items-center
                justify-center
                hover:bg-[#D4AF37]
                hover:text-black
                duration-300
                "
              >
                FB
              </a>

              <a
                href="#"
                className="
                w-12
                h-12
                rounded-full
                border
                border-white/10
                flex
                items-center
                justify-center
                hover:bg-[#D4AF37]
                hover:text-black
                duration-300
                "
              >
                X
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-2xl font-semibold mb-8">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li><Link to="/">Home</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/reservation">Reservation</Link></li>
              <li><Link to="/contact">Contact</Link></li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-semibold mb-8">
              Contact
            </h3>

            <ul className="space-y-4 text-gray-400 leading-7">

              <li>+971 50 123 4567</li>

              <li>reservations@luxe.com</li>

              <li>Dubai Marina, Dubai, UAE</li>

            </ul>

          </div>

          {/* Opening Hours */}

          <div>

            <h3 className="text-2xl font-semibold mb-8">
              Opening Hours
            </h3>

            <ul className="space-y-4 text-gray-400 leading-7">

              <li>Monday - Friday</li>
              <li>5:00 PM - 11:00 PM</li>

              <li>Saturday</li>
              <li>4:00 PM - 12:00 AM</li>

              <li>Sunday</li>
              <li>4:00 PM - 10:00 PM</li>

            </ul>

          </div>

        </div>

        <div
          className="
          border-t
          border-white/10
          mt-20
          pt-8
          text-center
          text-gray-500
          text-sm
          "
        >
          © 2026 Luxe Restaurant. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
};

export default Footer;