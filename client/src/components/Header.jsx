import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets.js";
import { AppContext } from "../context/AppContext.jsx";

const Header = () => {
  const { userData } = useContext(AppContext);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (userData) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <header className="relative w-full min-h-screen flex flex-col items-center justify-center px-5 pt-24 pb-12 text-center overflow-hidden bg-linear-to-br from-sky-100 via-blue-600 to-slate-950">
      {/* AMBIENT TECH GLOW ORBS */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky-300/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-10 w-md h-112 rounded-full bg-cyan-500/20 blur-3xl" />

      {/* SUBTLE GRID OVERLAY FOR AN ADVANCED LOOK */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff22_1px,transparent_1px)] [bg-size:24px_24px] opacity-40" />

      {/* CONTENT WRAPPER */}
      <div className="relative z-10 flex flex-col items-center">
        {/* HERO IMAGE / AVATAR WITH CYAN RING GLOW */}
        <div className="relative mb-6 group">
          <div className="absolute -inset-1 rounded-full bg-linear-to-tr from-cyan-400 to-blue-600 opacity-70 blur-md group-hover:opacity-100 transition duration-500" />
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full p-1.5 bg-white/90 shadow-xl ring-1 ring-white/50">
            <img
              src={assets.header_img}
              alt="Welcome illustration"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        {/* GREETING */}
        <p className="flex items-center justify-center gap-2 text-lg sm:text-2xl font-medium text-sky-100 mb-2 drop-shadow-sm">
          <span>Hey {userData?.name ? userData.name : "Developer"}!</span>
          <img
            src={assets.hand_wave}
            alt="Waving hand"
            className="w-6 sm:w-8 aspect-square inline-block"
          />
        </p>

        {/* MAIN HEADING */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white max-w-2xl mb-4 drop-shadow-sm">
          Welcome to your{" "}
          <span className="bg-linear-to-r from-sky-200 via-cyan-200 to-white bg-clip-text text-transparent">
            dashboard
          </span>
        </h1>

        {/* SUBTITLE */}
        <p className="text-sm sm:text-base text-blue-100/90 max-w-md leading-relaxed mb-8">
          Securely manage your account, verify your email, and explore your
          workspace with streamlined authentication.
        </p>

        {/* CTA BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleGetStarted}
            className="bg-white text-slate-950 hover:bg-sky-50 active:scale-[0.98] px-8 py-3 rounded-full text-sm sm:text-base font-semibold shadow-lg shadow-slate-950/25 hover:shadow-cyan-400/25 transition-all duration-200 cursor-pointer"
          >
            Get Started
          </button>

          {userData && !userData.isAccountVerified && (
            <button
              type="button"
              onClick={() => navigate("/email-verify")}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-6 py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-200 cursor-pointer"
            >
              Verify Email
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;