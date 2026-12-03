import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets.js";
import { AppContext } from "../context/AppContext.jsx";

const Header = () => {
  const { userData } = useContext(AppContext);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (userData) {
      navigate("/dashboard"); // Update if your main route differs
    } else {
      navigate("/login");
    }
  };

  return (
    <header className="w-full min-h-screen flex flex-col items-center justify-center px-5 pt-24 pb-12 text-center">
      {/* HERO IMAGE / AVATAR */}
      <div className="relative mb-6">
        <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full p-1 bg-white/80 shadow-md ring-1 ring-slate-900/10">
          <img
            src={assets.header_img}
            alt="Welcome illustration"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </div>

      {/* GREETING */}
      <p className="flex items-center justify-center gap-2 text-lg sm:text-2xl font-medium text-slate-800 mb-2">
        <span>Hey {userData?.name ? userData.name : "Developer"}!</span>
        <img
          src={assets.hand_wave}
          alt="Waving hand"
          className="w-6 sm:w-8 aspect-square inline-block"
        />
      </p>

      {/* MAIN HEADING */}
      <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 max-w-2xl mb-4">
        Welcome to your dashboard
      </h1>

      {/* SUBTITLE */}
      <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed mb-8">
        Securely manage your account, verify your email, and explore your
        workspace with streamlined authentication.
      </p>

      {/* CTA BUTTON */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleGetStarted}
          className="bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.98] px-8 py-3 rounded-full text-sm sm:text-base font-medium shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
        >
          Get Started
        </button>

        {userData && !userData.isAccountVerified && (
          <button
            type="button"
            onClick={() => navigate("/email-verify")}
            className="bg-white/75 hover:bg-white text-slate-800 border border-slate-300 px-6 py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-200 cursor-pointer"
          >
            Verify Email
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;