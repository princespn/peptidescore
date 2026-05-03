import React from "react";
import { getRatingInfo } from "@/lib/utils";

export const RatingBadge = ({ score, showLabel = true }) => {
    const { grade, label, color } = getRatingInfo(score);

    return (
        <div className="flex relative">
            <div
                className={`absolute left-0 top-0 rounded-full border border-white w-[32px] h-[32px]`}
                style={{ backgroundColor: color }}
            >
                <h6 className="text-[#FFFFFF] font-font1 font-semibold text-[18px] leading-[18px] tracking-[0.54px] text-center align-middle opacity-100 mt-1.5">
                    {grade}
                </h6>
            </div>
            {showLabel && (
                <div
                    className={`rounded-full pt-[7px] pb-[6px] pl-[25px] w-[100] h-auto opacity-100`}
                    style={{ backgroundColor: color }}
                >
                    <p className="font-font1 font-medium text-[14px] leading-[18px] tracking-[0.54px] text-center align-middle text-[#FFFFFF]">
                        {label}
                    </p>
                </div>
            )}
        </div>
    );
};