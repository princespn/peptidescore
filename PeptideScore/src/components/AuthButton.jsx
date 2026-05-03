"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
// import SignUpModal from "./auth/Signup";

const AuthButton = ({ type, className }) => {
  const { user, loading, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  if (loading) {
    return (
      <button
        className={`${type === "primary"
          ? "border border-[#2C2E3E] py-3 px-2.5 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-[#2C2E3E] w-[115px]"
          : "bg-[#2196F3] py-3 px-8 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-white w-fit"
          } ${className || ""}`}
        disabled
      >
        Loading...
      </button>
    );
  }

  if (user) {
    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className={`${type === "primary"
            ? "border border-[#2C2E3E] py-3 px-2.5 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-[#2C2E3E] w-[115px]"
            : "bg-[#2196F3] py-3 px-8 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-white w-fit"
            } ${className || ""} flex items-center justify-center`}
        >
          {user.image && (
            <Image width={100} height={100}
              src={user.image}
              alt={user.email || "User"}
              className="w-6 h-6 rounded-full mr-2"
            />
          )}
          <span className="truncate">{user.email || "User"}</span>
        </button>

        {showDropdown && (
          <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
            <div className="py-2">
              {/* <button
                onClick={() => {
                  setShowDropdown(false);
                  // Handle project link navigation
                }}
                className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Project Link
              </button> */}
              <button
                onClick={() => {
                  setShowDropdown(false);
                  // Handle manage account navigation
                }}
                className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Manage account
              </button>
              <button
                onClick={() => {
                  setShowDropdown(false);
                  router.push('/subscriptions');
                }}
                className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Subscriptions
              </button>
              <button
                onClick={async () => {
                  setShowDropdown(false);
                  await logout();
                }}
                className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className={`${type === "primary"
          ? "border border-[#2C2E3E] py-3 px-2.5 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-[#2C2E3E] w-[115px]"
          : "bg-[#2196F3] py-3 px-8 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-white w-fit"
          } ${className || ""}`}
      >
        Sign In
      </button>

      {showModal && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            backgroundColor: 'color-mix(in srgb, transparent, var(--clerk-color-modal-backdrop, var(--clerk-color-neutral, #000000)) 73%)'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowModal(false);
            }
          }}
        >
          {/* <SignUpModal onClose={() => setShowModal(false)} /> */}
        </div>
      )}
    </>
  );
};

export default AuthButton;
