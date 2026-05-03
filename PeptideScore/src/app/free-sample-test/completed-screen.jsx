"use client"
import Link from "next/link";
import { FaCheck } from "react-icons/fa";

export default function ThankYou() {
    return (
        <div className="flex items-center bg-red-300 justify-center  w-full">
            <div className="bg-green-50  shadow-sm p-8  w-full text-center">
                <div className="flex justify-center mb-4">
                    <div className="bg-green-100 h-20 w-20 flex items-center justify-center rounded-full p-3">
                        <FaCheck className="text-green-600 text-4xl" />

                    </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank you!</h2>

                <p className="text-green-600 mb-4">
                    Thank you! We'll get back to you as quickly as possible.
                </p>
                <p className="text-gray-600 mb-6">
                    Your participation helps create a safer peptides market.
                </p>

                <div className="text-left text-black-700 mb-6">
                    <p className="font-semibold mb-2">What’s next?</p>
                    <ol className="list-decimal text-sm text-gray-600 list-inside space-y-1">
                        <li>
                            Peptide score will review your request, and send you shipping
                            instructions by email shortly
                        </li>
                        <li>You ship the sample(s) to Peptide score</li>
                        <li>Testing certificates typically available within 2 weeks</li>
                    </ol>
                </div>

                {/* Button */}
                <Link className="cursor-pointer" href={'/'} >
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-full shadow transition">
                        Return home
                    </button>
                </Link>
            </div>
        </div>
    );
}
