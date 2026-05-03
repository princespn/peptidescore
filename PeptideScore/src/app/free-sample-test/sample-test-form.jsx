"use client"
import React, { useState, useEffect } from "react";
import { useUser } from '@clerk/nextjs'
import Link from "next/link";
import { FaRegTrashCan } from "react-icons/fa6";
import ThankYou from "./completed-screen";
import { API_BASE_URL } from "@/lib/backendSync";
import apiService from "@/lib/api";
import Image from "next/image";


export default function MultiStepForm() {
    const [step, setStep] = useState(1);
    const user = useUser()

    const [products, setProducts] = useState([]);
    const [vendors, setVendors] = useState([]);

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [quantity, setQuantity] = useState("");
    const [selectedVendor, setSelectedVendor] = useState(null);
    const [otherVendor, setOtherVendor] = useState("");
    const [otherSelected, setOtherSelected] = useState(false);

    const [accepted, setAccepted] = useState(false);
    const [samples, setSamples] = useState([]);
    const [selectedBatch, setSelectedBatch] = useState(null);
    const [batchText, setBatchText] = useState("")
    const [selectedCoa, setSelectedCoa] = useState(null);
    const [coaRadio, setCoaRadio] = useState(null);
    const [coaUrl, setCoaUrl] = useState("");
    const [selectedFormFactor, setSelectedFormFactor] = useState(null);
    const [notSelectedFormFactor, setNotSelectedFormFactor] = useState(null);

    const [isSubmitting, setIsSubmitting] = useState(false)



    useEffect(() => {
        if (step === 1 && products.length === 0) {
            apiService.getProducts().then((data) => setProducts(data.data)).catch((err) => console.error(err));
        }
    }, [step]);

    useEffect(() => {
        if (step === 2 && vendors.length === 0) {
            apiService.getVendorList().then((data) => setVendors(data.data)).catch((err) => console.error(err));
        }
    }, [step]);


    const nextStep = () => setStep((s) => Math.min(s + 1, 5));
    const prevStep = () => setStep((s) => Math.max(s - 1, 1));


    const batchIdentifiers = [
        "No Batch Identifier",
        "Printed on the vial",
        "Printed on the kit box",
        "Included in the shipment",
        "Requested from the vendor",
        "Found elsewhere"
    ];


    const coaOptions = [
        "No COA Provided",
        "COA provided during purchase",
        "COA on the vendor's web site",
        "COA included in the shipment",
        "QR code on the sample",
        "COA provided another way"
    ];

    const [termsAccepted, setTermsAccepted] = useState(false);

    const addSample = () => {
        if (samples.length >= 12) return;

        const newSample = {
            product: selectedProduct,
            quantity,
            vendor: otherSelected ? otherVendor : selectedVendor,
            formFactor: selectedFormFactor,
            batchIdentifier: selectedBatch,
            batchText,
            coa: selectedBatch === "No Batch Identifier" ? "N/A" : selectedCoa,
            coaRadio: selectedCoa && selectedCoa !== "No COA Provided" ? coaRadio : null,
            coaUrl: selectedCoa && selectedCoa !== "No COA Provided" ? coaUrl : null,
        };

        setSamples([...samples, newSample]);
        resetForm();
    };

    const resetForm = () => {
        setStep(1);

        setSelectedProduct(null);
        setQuantity("");

        setSelectedVendor(null);
        setOtherSelected(false);
        setOtherVendor("");

        setSelectedFormFactor(null);

        setSelectedBatch(null);
        setBatchText("");

        setSelectedCoa(null);
        setCoaRadio(null);
        setCoaUrl("");
        setShowFinalStep(false)

        if (typeof setTermsAccepted === "function") setTermsAccepted(false);
        if (typeof setAccepted === "function") setAccepted(false);
    };

    const submitAll = async () => {
        if (!termsAccepted) return;

        setIsSubmitting(true)

        const newSample = {
            product: selectedProduct,
            quantity,
            vendor: otherSelected ? otherVendor : selectedVendor,
            formFactor: selectedFormFactor,
            batchIdentifier: selectedBatch,
            batchText,
            coa: selectedBatch === "No Batch Identifier" ? "N/A" : selectedCoa,
            coaRadio: selectedCoa && selectedCoa !== "No COA Provided" ? coaRadio : null,
            coaUrl: selectedCoa && selectedCoa !== "No COA Provided" ? coaUrl : null,
        };

        try {
            const payload = {
                email: user?.user?.emailAddresses[0]?.emailAddress,
                products: [...samples, newSample]
            }
            const result = await fetch(`${API_BASE_URL}/email/free-sample-test-submission`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });
            const response = await result.json();
            console.log(result, 'result')
            console.log(response, 'response')
            setFormCompleted(true)
        } catch (error) {
            console.error("Error submitting samples:", error);
        } finally {
            setIsSubmitting(false);
        }

        // const response = await apiService.submitSamples(payload);


        console.log("Submitted Samples:", [...samples, newSample]);
    };
    const [showAllProducts, setShowAllProducts] = useState(false);
    const [showFinalStep, setShowFinalStep] = useState(false);

    const formFactorOptions = [
        { img: 'https://www.finnrick.com/images/product-form-factors/powder-vial.png', text: "Lyophilized Powder", isAvailable: true },
        { img: 'https://www.finnrick.com/images/product-form-factors/blue-liquid-vial.png', text: "Reconstituted peptide", isAvailable: false },
        { img: 'https://www.finnrick.com/images/product-form-factors/spray.png', text: "Spray, liquid, gel", isAvailable: false },
        { img: 'https://www.finnrick.com/images/product-form-factors/tablets-capsules.png', text: "Tablets, capsules", isAvailable: false },
        { img: 'https://www.finnrick.com/images/product-form-factors/question-balloon.png', text: "Other form factor", isAvailable: false },
    ]
    const [formCompleted, setFormCompleted] = useState(false)
    return (
        <div className="w-full">
            {formCompleted ?
                <ThankYou />
                :
                <>
                    <h1 className="text-2xl font-bold" >What Are You Sending to Peptide Score?</h1>

                    <div className="py-6">

                        {samples.length > 0 &&
                            <div className="flex flex-wrap gap-5">

                                <div className="mt-8">
                                    <h3 className="font-semibold mb-2">{samples.length} {samples.length > 1 ? "samples" : "sample"} in this shipment: </h3>
                                    {samples.map((s, i) => (
                                        <div
                                            key={i}
                                            className="border border-gray-300 p-3 rounded mb-2  gap-2 flex justify-between items-center"
                                        >
                                            <div className="text-sm">
                                                <p> {s.vendor} - {s.product} ({s.quantity} mg) </p>
                                            </div>

                                            <FaRegTrashCan cursor="pointer" onClick={() => setSamples(samples.filter((_, idx) => idx !== i))} className="text-red-500 text-sm" />

                                        </div>
                                    ))}
                                </div>
                            </div>}

                        <div className="mb-4 flex flex-col gap-2 text-sm text-gray-800">
                            {(selectedProduct && step > 1) && <p><strong>Product:</strong> {selectedProduct} - {quantity} mg</p>}
                            {(selectedVendor && step > 2) && <p><strong>Vendor:</strong> {selectedVendor || otherVendor}</p>}
                            {(selectedFormFactor && step > 3) && <p><strong>Form Factor:</strong> {selectedFormFactor}</p>}
                            {(selectedBatch && step > 4) && <p><strong>Batch Identifier:</strong> {selectedBatch} {selectedBatch !== "No batch identifier" && `- ${batchText}`}</p>}
                            {(selectedCoa && step > 5) && <p><strong>COA:</strong> {selectedCoa} </p>}
                        </div>
                        {step === 1 && (
                            <div>
                                <h2 className="text-sm text-gray-600 font-semibold mb-2">Product <sup className="text-red-600" >*</sup> </h2>

                                <div className="flex flex-wrap gap-4">
                                    {(showAllProducts ? products : products.slice(0, 5)).map((p, index) => (
                                        <div
                                            key={index}
                                            onClick={() => setSelectedProduct(p.name)}
                                            className={`px-4 py-2 border rounded-md border-gray-300 cursor-pointer transition ${selectedProduct === p.name
                                                ? "bg-black text-white"
                                                : "bg-white hover:bg-gray-100"
                                                }`}
                                        >
                                            {p.name}
                                        </div>
                                    ))}
                                    {!showAllProducts && products.length > 5 && (
                                        <button

                                            onClick={() => setShowAllProducts(true)}
                                            className="px-4 py-2 border rounded-md border-gray-300 cursor-pointer transition"
                                        >
                                            More
                                        </button>
                                    )}
                                </div>

                                <div className="mt-5">
                                    <h2 className="font-semibold mb-2">Quantity <sup className="text-red-600" >*</sup> </h2>

                                    <div className="flex items-center gap-3">

                                        <input
                                            type="number"
                                            min="1"
                                            max="100"
                                            value={quantity}
                                            onChange={(e) => setQuantity(e.target.value)}
                                            className="p-2 border border-gray-300 rounded w-fit"
                                        />
                                        <div className="flex items-center gap-2">

                                            <p className="font-semibold" >mg</p>
                                            <p className="text-xs" >(as indicated on the label or kit box)</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-between mt-6">
                                    <button
                                        onClick={nextStep}
                                        disabled={!selectedProduct || !quantity}
                                        className={`px-4 py-2 rounded-full ${selectedProduct && quantity
                                            ? "bg-blue-500 text-white"
                                            : "bg-gray-400 text-white"
                                            }`}
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}


                        {step === 2 && (
                            <div>
                                <h2 className="text-sm text-gray-600 font-semibold mb-2">Vendor name <sup className="text-red-600" >*</sup> </h2>

                                <div className="flex items-center flex-wrap gap-4 mb-4">
                                    {vendors.slice(0, 5).map((vendor) => (
                                        <div
                                            key={vendor.id}
                                            onClick={() => {
                                                setSelectedVendor(vendor.name);
                                                setOtherSelected(false);
                                                setOtherVendor("");
                                            }}
                                            className={`px-4 py-2 border rounded-md border-gray-300 cursor-pointer transition ${selectedVendor === vendor.name ? "bg-black text-white" : "bg-white"
                                                }`}
                                        >
                                            {vendor.name}
                                        </div>
                                    ))}

                                    <div
                                        onClick={() => {
                                            setOtherSelected(true);
                                            setSelectedVendor(null);
                                        }}
                                        className={`px-4 py-2 border rounded-md border-gray-300 cursor-pointer transition ${otherSelected ? "bg-blue-500 text-white" : "bg-white"
                                            }`}
                                    >
                                        Other
                                    </div>
                                </div>

                                {otherSelected && (
                                    <div className="mb-4">
                                        <h2 className="text-sm text-gray-600 font-semibold mb-2">Select Vendor <sup className="text-red-600" >*</sup> </h2>

                                        <select
                                            value={otherVendor}
                                            onChange={(e) => setOtherVendor(e.target.value)}
                                            className="w-full p-2 border rounded"
                                        >
                                            <option value="">-- Select Vendor --</option>
                                            {vendors.slice(5).map((vendor) => (
                                                <option key={vendor.id} value={vendor.name}>
                                                    {vendor.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}

                                <div className="">
                                    <p className="text-sm" ><strong>Why do we ask?</strong> We get it, you might not want to share your source. Maybe it's personal, maybe it's a legal worry, or maybe you just want to keep it within your crew. Totally fair. But here's the trade: we'll cover the cost of testing your sample. In return, we publish the results under the vendor name (not yours), and track how that vendor performs over time, for the safety of the public. We think that's a solid exchange. If you'd rather keep it private, we also get it—we'll soon offer a private testing service for a fee.</p>
                                </div>

                                <div className="flex justify-between mt-6">
                                    <button
                                        onClick={prevStep}
                                        className="px-4 py-2 bg-gray-300 rounded"
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={nextStep}
                                        disabled={
                                            !(
                                                (otherSelected && otherVendor) ||
                                                (!otherSelected && selectedVendor)
                                            )
                                        }
                                        className={`px-4 py-2 rounded-full ${(otherSelected && otherVendor) ||
                                            (!otherSelected && selectedVendor)
                                            ? "bg-blue-500 text-white"
                                            : "bg-gray-400 text-white"
                                            }`}
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div>
                                <h2 className="text-sm text-gray-600 font-semibold mb-2">Form Factor <sup className="text-red-600" >*</sup> </h2>

                                <div className="grid grid-cols-5 md:grid-cols-5 gap-4 mt-5">
                                    {formFactorOptions.map((factor, index) => (
                                        <div
                                            key={index}
                                            onClick={() => {
                                                if (factor.isAvailable) {
                                                    setSelectedFormFactor(factor.text);
                                                    setNotSelectedFormFactor(null)
                                                } else {
                                                    setNotSelectedFormFactor(factor.text);
                                                    setSelectedFormFactor(null);
                                                }
                                            }}
                                            className={`flex flex-col items-center gap-2`}
                                        >

                                            <div className={`relative h-24 w-2h-24 hover:rounded-md hover:border-gray-300 hover:border-2
                                    ${notSelectedFormFactor === factor.text && "border-red-600 border-2 rounded-md"} 
                                ${selectedFormFactor === factor.text && "border-black border-2 rounded-md"}
                                    `}>
                                                {notSelectedFormFactor === factor.text && <div className="left-4 top-1 absolute h-16 z-5 w-16">
                                                    <p className="text-red-600 text-center text-sm" >Not accepted at this time</p>
                                                </div>}
                                                <Image width={100} height={100} src={factor.img}  alt={factor.text} className={`h-full w-full object-contain ${notSelectedFormFactor === factor.text && "opacity-30"} `} />
                                            </div>
                                            <div className={`px-4 py-2 border-gray-300 text-center border rounded cursor-pointer 
                                    ${selectedFormFactor === factor.text ? "bg-black text-white" :
                                                    notSelectedFormFactor === factor.text ? "bg-red-500 text-white" :
                                                        "bg-white"
                                                }`}>

                                                {factor.text}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 flex justify-between">
                                    <button
                                        onClick={() => setStep(2)}
                                        className="px-4 py-2 bg-gray-400 text-white rounded"
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={() => setStep(4)}
                                        disabled={!selectedFormFactor}
                                        className={`px-4 py-2 rounded-full ${selectedFormFactor ? "bg-blue-500 text-white" : "bg-gray-400 text-white"
                                            }`}
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}

                        {step === 4 && (
                            <div className="flex flex-col gap-5" >
                                <p className="text-sm text-gray-600" ><strong> Identifying production batches</strong> is very important to understand the safety track record of a vendor over time. Some vendors print identifiers on vials or kit box stickers, and <strong> mark it "lot", "mfg date",</strong> etc.

                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                    {batchIdentifiers.map((item, idx) => (
                                        <div
                                            key={idx}
                                            onClick={() => {
                                                setSelectedBatch(item);
                                                if (item === "No Batch Identifier") {
                                                    setBatchText("");
                                                }
                                            }}
                                            className={`px-4 py-2 border rounded-md border-gray-300 cursor-pointer transition ${selectedBatch === item ? "bg-black text-white" : "bg-white"
                                                }`}
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>

                                {selectedBatch && selectedBatch !== "No Batch Identifier" && (
                                    <div className="mb-4">
                                        <label className="block mb-2 text-gray-600 font-medium">Batch identifier
                                        </label>
                                        <input
                                            type="text"
                                            value={batchText}
                                            onChange={(e) => setBatchText(e.target.value)}
                                            className="w-full p-2 border rounded"
                                            placeholder="Enter batch identifier"
                                        />
                                    </div>
                                )}

                                <div className="flex justify-between mt-6">
                                    <button onClick={prevStep} className="px-4 py-2 bg-gray-300 rounded">
                                        Back
                                    </button>
                                    <button
                                        onClick={nextStep}
                                        disabled={
                                            !selectedBatch ||
                                            (selectedBatch !== "No Batch Identifier" && !batchText.trim())
                                        }
                                        className={`px-4 py-2 rounded-full ${selectedBatch &&
                                            (selectedBatch === "No Batch Identifier" || batchText.trim())
                                            ? "bg-blue-500 text-white"
                                            : "bg-gray-400 text-white"
                                            }`}
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}

                        {step === 5 && (
                            <div>
                                {(selectedBatch === "No Batch Identifier" || showFinalStep) ? (
                                    <div className="flex flex-col gap-5">
                                        <div className="flex items-center gap-3 pb-5 border-b-2 border-gray-500">
                                            <button
                                                onClick={addSample}
                                                disabled={samples.length >= 12}
                                                className={`cursor-pointer border border-blue-700 text-blue-700 rounded-full px-4 py-2 ${samples.length >= 12 && "cursor-not-allowed opacity-50"}`}>+ Add Sample</button>
                                            {samples.length >= 12 && <p className="text-red-600 text-xs" >Sample limit reached</p>}
                                            <p className="text-xs text-gray-500" >You can include up to 12 samples in a shipment
                                            </p>
                                        </div>


                                        <div className="flex flex-col gap-2">
                                            <p>Your Email</p>
                                            <div className="border px-5 py-2 border-gray-500 rounded-md bg-gray-100">
                                                <p>{user?.user?.emailAddresses[0]?.emailAddress}</p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-3">
                                            <div className=" flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    id="terms"
                                                    checked={termsAccepted}
                                                    onChange={(e) => setTermsAccepted(e.target.checked)}
                                                    className="w-4 h-4"
                                                />
                                                <label htmlFor="terms" className="text-sm">
                                                    I accept the <span className="text-blue-600" >terms of services</span><sub className="ml-2 text-lg text-red-600" >*</sub>
                                                </label>
                                            </div>
                                            <p className="text-gray-600 text-sm" >Please note we only accept shipments from within the US.

                                            </p>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    id="terms"
                                                    className="w-4 h-4"
                                                    checked={accepted}
                                                    onChange={(e) => setAccepted(e.target.checked)}
                                                />
                                                <label htmlFor="terms-2" className="text-sm text-gray-600">
                                                    Sign me up for the Peptide score newsletter

                                                </label>
                                            </div>
                                        </div>


                                        <div className="flex justify-between mt-6">
                                            <button
                                                onClick={submitAll}
                                                disabled={!termsAccepted || isSubmitting}
                                                className={`px-4 flex items-center gap-2 py-2 rounded-full ${!termsAccepted
                                                    ? "bg-gray-500 text-white"

                                                    : "bg-blue-500 text-white"
                                                    } ${isSubmitting && "opacity-50 cursor-not-allowed"}`}
                                            >
                                                {isSubmitting && <LoadingSpinner />}
                                                {isSubmitting ? "Processing..." : "Register Shipment"}</button>

                                        </div>
                                    </div>

                                ) : (
                                    <>
                                        <p className="text-sm text-gray-600" >Many vendors provide a Certificate of Analysis (COA) with their products. This document typically provides purity and quantity information for a specific batch of products.<strong> Have you seen a COA with a batch ID matching your sample's?</strong>

                                        </p>
                                        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            {coaOptions.map((coa) => (
                                                <div
                                                    key={coa}
                                                    onClick={() => {
                                                        setSelectedCoa(coa);
                                                        setCoaRadio(null);
                                                        setCoaUrl("");
                                                    }}
                                                    className={`text-sm px-4 py-2 border rounded-md border-gray-300 cursor-pointer transition  ${selectedCoa === coa ? "bg-black text-white" : "bg-white"
                                                        }`}
                                                >
                                                    {coa}
                                                </div>
                                            ))}
                                        </div>

                                        {selectedCoa && selectedCoa !== "No COA Provided" && (
                                            <div className="mb-4">
                                                <div className="flex flex-col gap-4 mb-5">
                                                    <label>
                                                        <input
                                                            type="radio"
                                                            name="coaRadio"
                                                            value="yes"
                                                            checked={coaRadio === "yes"}
                                                            onChange={() => setCoaRadio("yes")}
                                                        />{" "}
                                                        ... matches the batch ID in the COA
                                                    </label>
                                                    <label>
                                                        <input
                                                            type="radio"
                                                            name="coaRadio"
                                                            value="no"
                                                            checked={coaRadio === "no"}
                                                            onChange={() => setCoaRadio("no")}
                                                        />{" "}
                                                        ... does not match the batch ID in the COA
                                                    </label>
                                                </div>
                                                <p className="text-sm mb-2" >COA URL</p>
                                                <input
                                                    type="url"
                                                    placeholder="Enter COA URL"
                                                    value={coaUrl}
                                                    onChange={(e) => setCoaUrl(e.target.value)}
                                                    className="w-full p-2 border rounded"
                                                />
                                            </div>
                                        )}
                                        <div className="flex justify-between mt-6">
                                            <button onClick={prevStep} className="px-4 py-2 bg-gray-300 rounded">Back</button>
                                            <div className="flex gap-4">
                                                <button
                                                    onClick={() => setShowFinalStep(true)}
                                                    disabled={
                                                        !selectedCoa ||
                                                        (selectedCoa !== "No COA Provided" && (!coaRadio || !coaUrl))
                                                    }
                                                    className={`px-4 py-2 rounded-full ${!selectedCoa ||
                                                        (selectedCoa !== "No COA Provided" &&
                                                            (!coaRadio || (coaRadio === "yes" && !coaUrl)))
                                                        ? "bg-gray-500 text-white"
                                                        : "bg-blue-500 text-white"
                                                        }`}
                                                >
                                                    Next
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}

                        <div className="mt-5 flex flex-col gap-2">

                            <p className="text-gray-600 text-sm" ><strong>No vial available?</strong> <Link href={'/'} ><span className="text-blue-600" >Suggest a product or vendor</span></Link> instead!</p>
                            <p className="text-gray-600 text-sm">Are you a vendor? Please get in touch with <span className="text-blue-600">vendors@peptidescore.com</span>.</p>
                        </div>



                    </div>

                </>}

        </div>
    );
}


function LoadingSpinner() {
    return (
        <div className="flex items-center gap-3">
            <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-current border-r-transparent align-[-0.125em]"></span>
        </div>

    );
}