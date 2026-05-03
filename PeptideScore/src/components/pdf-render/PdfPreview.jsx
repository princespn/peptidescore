'use client'

import { useState } from "react";
import { Unlock, Lock, X } from "lucide-react";

const PdfPreview = ({ report }) => {
    const [open, setOpen] = useState(false);

    if (!report?.url) {
        return (
            <span className="inline-flex h-6 items-center justify-center gap-1.5 px-2 rounded-full bg-blue-500 text-white cursor-not-allowed">
                <Lock className="w-4 h-4 text-white" />
                View Report
            </span>
        );
    }

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="inline-flex h-6 items-center justify-center gap-1.5 px-2 rounded-full border bg-green-500 text-white hover:bg-green-700 transition-colors cursor-pointer"
            >
                <Unlock className="w-4 h-4 text-white" />
                View Report
            </button>

            {open && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
                    <div className="relative bg-white rounded-lg shadow-lg w-[90%] h-[90%] p-4">
                        <button
                            onClick={() => setOpen(false)}
                            className="absolute top-3 right-3 bg-red-500 text-white rounded-full p-1"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <object
                            data={report.url}
                            type="application/pdf"
                            width="100%"
                            height="100%"
                        >
                            <p>
                                Your browser does not support PDFs.{" "}
                                <a href={report.url} target="_blank" rel="noopener noreferrer">
                                    Download PDF
                                </a>
                            </p>
                        </object>
                    </div>
                </div>
            )}
        </>
    );
};

export default PdfPreview;
