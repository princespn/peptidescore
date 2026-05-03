import React from "react";

export default function Note() {
    return (
        <div className="group relative inline-block">
            <button
                type="button"
                aria-label="Information"
                className="text-gray-600 hover:text-gray-900 focus:outline-none cursor-pointer pt-2"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="h-5 w-5"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                    />
                </svg>
            </button>

            {/* Tooltip */}
            <div className="absolute left-1/2 -translate-x-1/2 z-10 hidden group-hover:block w-72 p-3 mt-2 text-sm text-white bg-gray-800 border border-gray-600 rounded-lg shadow-lg">
                <p className="font-medium mb-2">
                    Editing the description is available only for <strong><q>Premium</q></strong> vendors.
                </p>
                <p>
                    Please upgrade to a Premium plan and make sure you are registered to unlock this feature.
                </p>
            </div>
        </div>
    );
}
