import React, { useContext, useState } from "react";
import { assets } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData, setIsLoggedIn, setUserData, api } = useContext(AppContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);

  // Send Email Verification OTP
  const sendVerificationOtp = async () => {
    if (isSendingOtp) return;
    try {
      setIsSendingOtp(true);
      const { data } = await api.post("/api/auth/send-verify-otp", {
        userId: userData._id, // or userData.id
      });

      if (data.success) {
        toast.success(data.message);
        setIsMenuOpen(false);
        navigate("/email-verify");
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error("SEND OTP ERROR:", err);
      toast.error(
        err.response?.data?.message || err.message || "Something went wrong"
      );
    } finally {
      setIsSendingOtp(false);
    }
  };

  // User Logout
  const logout = async () => {
    try {
      const { data } = await api.post("/api/auth/logout");

      if (data.success) {
        setIsLoggedIn(false);
        setUserData(null);
        setIsMenuOpen(false);
        toast.success(data.message);
        navigate("/");
      }
    } catch (err) {
      console.error("LOGOUT ERROR:", err);
      toast.error(
        err.response?.data?.message || err.message || "Something went wrong"
      );
    }
  };

  return (
    <nav className="w-full flex items-center justify-between px-5 py-4 sm:px-10 md:px-16 lg:px-24 absolute top-0 left-0 z-50">
      {/* LOGO */}
      <button
        type="button"
        onClick={() => navigate("/")}
        className="group flex items-center focus:outline-none cursor-pointer"
        aria-label="Go to home"
      >
        <img
          src={assets.logo}
          alt="logo"
          className="w-28 sm:w-32 transition-transform duration-200 group-hover:scale-[1.02]"
        />
      </button>

      {/* USER MENU */}
      {userData ? (
        <div className="relative">
          {/* PROFILE AVATAR BUTTON */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label="Open user menu"
            className="w-10 h-10 sm:w-11 sm:h-11 flex justify-center items-center rounded-full bg-slate-900 text-white font-semibold text-sm sm:text-base shadow-sm ring-2 ring-white/70 hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer"
          >
            {userData.name?.[0]?.toUpperCase() || "U"}
          </button>

          {/* BACKDROP TO CLOSE DROPDOWN ON CLICK OUTSIDE */}
          {isMenuOpen && (
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsMenuOpen(false)}
            />
          )}

          {/* DROPDOWN MENU */}
          {isMenuOpen && (
            <div className="absolute right-0 mt-2.5 w-56 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl shadow-xl py-1.5 z-50 text-slate-700 overflow-hidden">
              {/* USER INFO HEADER */}
              <div className="px-4 py-2.5 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {userData.name || "User"}
                </p>
                {userData.email && (
                  <p className="text-xs text-slate-500 truncate">
                    {userData.email}
                  </p>
                )}
              </div>

              {/* VERIFY EMAIL */}
              {!userData.isAccountVerified && (
                <button
                  type="button"
                  onClick={sendVerificationOtp}
                  disabled={isSendingOtp}
                  className="w-full text-left px-4 py-2.5 text-sm font-medium text-blue-600 hover:bg-blue-50/80 disabled:opacity-60 flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>{isSendingOtp ? "Sending OTP..." : "Verify Email"}</span>
                  <span className="w-2 h-2 rounded-full bg-amber-400" title="Unverified" />
                </button>
              )}

              {/* LOGOUT */}
              <button
                type="button"
                onClick={logout}
                className="w-full text-left px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50/80 transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      ) : (
        /* LOGIN BUTTON */
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="group flex items-center gap-2 bg-white/60 hover:bg-white/90 backdrop-blur-sm border border-slate-800/25 hover:border-slate-800/50 px-5 py-2 rounded-full text-slate-800 text-sm font-medium shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer"
        >
          <span>Login</span>
          <img
            src={assets.arrow_icon}
            alt="arrow"
            className="w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </button>
      )}
    </nav>
  );
};

export default Navbar;