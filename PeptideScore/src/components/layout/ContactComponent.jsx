"use client";

import React from "react";
import Image from "next/image";
import envelope from "@/../public/assets/envelope-vial.png";

export default function ContactComponent({
    handleSubmit,
    onSubmit,
    register,
    errors,
    isLoading
}) {
    return (
        <section className="max-w-6xl mx-auto px-2 py-16 bg-white">
            <div className="grid lg:grid-cols-3 gap-16">
                {/* Contact Form */}
                <div className="lg:col-span-2 mx-auto lg:ml-0">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance pb-6 border-b-2">
                            Contact us
                        </h1>
                        <p className="text-lg text-gray-900 text-start inline-block mb-6 leading-relaxed">
                            Send us a message and we'll get back to you as soon as possible.
                        </p>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-medium text-foreground mb-3"
                                    >
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        {...register("name")}
                                        className="w-full px-4 py-3 bg-white border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground"
                                        placeholder="Full name"
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.name.message}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-medium text-foreground mb-3"
                                    >
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        {...register("email")}
                                        className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground"
                                        placeholder="some@email.com"
                                    />
                                    {errors.email && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="about"
                                    className="block text-sm font-medium text-foreground mb-3"
                                >
                                    About
                                </label>
                                <input
                                    type="text"
                                    id="about"
                                    {...register("about")}
                                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground"
                                    placeholder="Briefly describe your interest in peptide testing..."
                                />
                                {errors.about && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.about.message}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-sm font-medium text-gray-900 mb-3"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    rows={6}
                                    {...register("message")}
                                    className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground resize-none"
                                    placeholder="How can we help you with peptide testing?"
                                />
                                {errors.message && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.message.message}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                className={`w-full flex items-center justify-center bg-black hover:bg-[#1976D2] py-3 px-9 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-white disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors ${isLoading ? "bg-black" : ""}`}
                                disabled={isLoading}
                            >
                                {isLoading ? "Sending..." : "Send message"}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="lg:col-span-1 mx-auto">
                    <div className="border-zinc-800">
                        <h2 className="text-2xl pb-2 font-bold font-inter" id="how-it-works">
                            Send In a Sample for Free Testing
                        </h2>
                        <div className="py-6 border-t-2 border-zinc-600">
                            <h3 className="text-lg font-medium mb-3 font-inter">
                                How It Works
                            </h3>
                            <p className="text-gray-600 font-inter">
                                Ship one vial to our facility in Texas, safely packed in a padded
                                envelope, and we will test it at a commercial lab.
                            </p>
                            <Image
                                alt="envelope"
                                width={352}
                                height={320}
                                className="px-4 w-full h-full"
                                src={envelope}
                                priority
                            />
                            <p className="text-gray-600 mb-4 font-inter">
                                We will{" "}
                                <strong>
                                    <span className="text-red-500">not</span> return the sample
                                </strong>
                                , as it gets consumed in the analysis.
                            </p>
                            <p className="text-gray-600 mb-4 font-inter">
                                No vial to spare? No problem:{" "}
                                <a
                                    href="https://www.reddit.com/r/saferpeptides/comments/1l2k6y1/which_vendors_should_finnrick_test_next/"
                                    className="text-blue-500 hover:underline"
                                >
                                    suggest a product or vendor on Reddit
                                </a>{" "}
                                instead.
                            </p>
                            <h3 className="text-lg font-medium mb-3 font-inter">
                                What You Get
                            </h3>
                            <p className="text-gray-600 mb-4 font-inter">
                                You will receive a copy of the certificate of analysis before it
                                gets published here on the PeptideScore web site.
                            </p>
                            <h3 className="text-lg font-medium mb-3 font-inter">
                                What We Test
                            </h3>
                            <p className="text-gray-600 mb-4 font-inter">
                                PeptideScore accepts most common, single peptides, in lyophilized
                                powder form.
                            </p>
                            <p className="text-gray-600 mb-4 font-inter">
                                For now we{" "}
                                <strong>
                                    don't accept peptide{" "}
                                    <span className="text-red-500">blends</span>
                                </strong>
                                , or other form factors:
                            </p>
                            <ul className="pl-6 mb-4 font-inter">
                                <li>
                                    <span className="text-[16px] font-bold text-red-500 mr-2">
                                        ×
                                    </span>{" "}
                                    Tablets, capsules
                                </li>
                                <li>
                                    <span className="text-[16px] font-bold text-red-500 mr-2">
                                        ×
                                    </span>{" "}
                                    Sprays, liquids, or gels
                                </li>
                                <li>
                                    <span className="text-[16px] font-bold text-red-500 mr-2">
                                        ×
                                    </span>{" "}
                                    Reconstituted peptides
                                </li>
                            </ul>
                            <p className="text-gray-600 mb-4 font-inter">
                                We currently only accept shipments <strong>from the USA</strong>.
                                🇺🇸
                            </p>
                            <p className="text-zinc-800 md:hidden">
                                Ready to send us a sample?{" "}
                                <a
                                    href="#sample-test-form"
                                    className="text-blue-500 hover:underline"
                                >
                                    Register it now! →
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
