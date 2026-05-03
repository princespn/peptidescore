// components/VendorRatingRange.jsx
import React from "react";
import { getRatingInfo, getRatingRangeGradient, RATING_ORDER, RATING_COLORS } from "@/lib/utils";

export const VendorRatingRange = ({ products = [] }) => {
    const calculateRatingRange = () => {
        if (!products.length) return { from: null, to: null };
        const ratings = products
            .filter(product => product.max != 0)
            .map(product => getRatingInfo(product.max).grade);

        if (!ratings.length) return { from: null, to: null };


        const ratingIndices = ratings.map(rating => RATING_ORDER.indexOf(rating));
        const minIndex = Math.min(...ratingIndices);
        const maxIndex = Math.max(...ratingIndices);


        return {
            from: RATING_ORDER[minIndex],
            to: RATING_ORDER[maxIndex]
        };
    };

    const { from, to } = calculateRatingRange();

    if (!from && !to) {
        return (
            <div className="flex flex-col items-center justify-center w-full">
                <div className="relative flex items-center justify-center w-[102px] h-10">
                    <div className="absolute z-0 left-0 right-0 mx-auto h-full w-full rounded-full flex items-center justify-center bg-gray-500">
                        <span className="absolute inset-0 text-white flex items-center justify-center text-xs font-bold">
                            NO DATA
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    if (from === to) {
        const color = RATING_COLORS[from];
        return (
            <div className="flex flex-col items-center justify-center w-full">
                <div className="relative flex items-center justify-center w-[102px] h-10">
                    <div
                        style={{ background: color }}
                        className="absolute z-0 left-0 right-0 mx-auto h-full w-full rounded-full flex items-center justify-center"
                    >
                    </div>
                    <div className="absolute left-0 right-0 top-0 bottom-0 font-inter text-white flex justify-center items-center text-center border border-white rounded-[200px] h-[40px] w-[40px] mx-auto">
                        <span className="rating-circle outline-circle relative z-[1] text-center font-semibold">
                            {from}
                        </span>
                    </div>
                </div>
            </div>
        );
    } else {

        const gradientStyle = getRatingRangeGradient(from, to);

        return (
            <div className="flex flex-col items-center justify-center w-full">
                <div className="relative flex items-center justify-center w-[102px] h-10">
                    <div
                        style={{ background: gradientStyle }}
                        className="absolute z-0 left-0 right-0 mx-auto h-full w-full rounded-full flex items-center justify-center"
                    >
                        <span className="absolute inset-0 text-white flex items-center justify-center text-xs font-bold">
                            to
                        </span>
                    </div>
                    <div className="absolute left-0 top-0 bottom-0 font-inter text-white flex justify-center items-center text-center border border-white rounded-[200px] h-[40px] w-[40px]">
                        <span className="rating-circle outline-circle relative z-[1] text-center font-semibold">
                            {from}
                        </span>
                    </div>
                    <div className="absolute right-0 top-0 bottom-0 font-inter text-white flex justify-center items-center text-center border border-white rounded-[200px] h-[40px] w-[40px]">
                        <span className="rating-circle outline-circle relative z-[1] text-center font-semibold">
                            {to}
                        </span>
                    </div>
                </div>
            </div>
        );
    }

};