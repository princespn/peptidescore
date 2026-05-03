import React from "react";
import Image from "next/image";
import Link from "next/link";
import notFound from "../../public/assets/undraw_no-data_ig65.png";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
      <Image
        src={notFound}
        width={300}
        height={300}
        alt="not found illustration"
        priority
      />
      <h1 className="text-3xl font-semibold mt-6">Page Not Found</h1>
      <p className="text-gray-600 mt-2">
        The page you are looking for doesn’t exist.
      </p>
      <Link
        href="/"
        className="mt-6 px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
      >
        Back to Home
      </Link>
    </div>
  );
}
