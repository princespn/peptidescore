'use client';
import apiService from '@/lib/api';
import { BadgeCheck, OctagonX, ShieldAlert, Hourglass } from 'lucide-react'
import { useUser, SignInButton } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import { toast } from "sonner";

const getEmailDomain = (email) => {
    if (!email.includes('@')) return null;
    return email.split('@')[1].toLowerCase();
};

export default function ClaimValidationModal({ vendor, onClose, onFinish }) {
    const { user, isSignedIn } = useUser();
    const [status, setStatus] = useState(null);
    const [email, setEmail] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (!isSignedIn && typeof onFinish === 'function') {
            onFinish();
        }
    }, [isSignedIn, onFinish]);

    const updateVendorClaim = async (claimStatus, email) => {
        setLoading(true);
        const payload = {
            vendorId: vendor?.id,
            status: claimStatus,
            userEmail: email
        }
        try {
            const response = await apiService.claimProfile(payload);

            const data = await response.json();

            if (response.ok) {
                setMessage(claimStatus === 'validated'
                    ? 'Vendor profile claimed successfully!'
                    : 'Claim submitted for manual review.');

                toast.success('Vendor profile claimed successfully!')
            } else {
                toast.error('Error processing claim')
                setMessage(data.error || 'Error processing claim');
                setStatus('error');
            }
        } catch (error) {
            setMessage('Network error. Please try again.');
            setStatus('error');
            // toast.error('Network error. Please try again.')
        } finally {
            setLoading(false);
            onClose();
        }
    };

    useEffect(() => {
        if (!isSignedIn || !user || status) return;

        const primaryEmail = user.emailAddresses.find(
            (email) => email.id === user.primaryEmailAddressId
        )?.emailAddress;

        if (!primaryEmail) {
            setStatus('canceled');
            onFinish?.();
            return;
        }

        setEmail(primaryEmail);
        const domain = getEmailDomain(primaryEmail);

        if (!domain) {
            setStatus('canceled');
        } else if (domain === vendor?.vendorDomain.toLowerCase()) {
            setStatus('validating');
            updateVendorClaim('claimed', primaryEmail).then(() => {
                setStatus('validated');
            });
        } else {
            setStatus('validating');
            updateVendorClaim('pending', primaryEmail).then(() => {
                setStatus('pending');
            });
        }
    }, [user, isSignedIn, vendor?.vendorDomain, status]);

    const renderStatusMessage = () => {
        const baseClasses = "p-4 rounded-md text-sm border";

        if (loading || status === 'validating') {
            return (
                <div className={`${baseClasses} border-blue-300 text-blue-700 bg-blue-50`}>
                    Processing your claim request...
                </div>
            );
        }

        switch (status) {
            case 'validated':
                return (
                    <div className={`${baseClasses} border-green-300 text-green-700 bg-green-50 text-center`}>
                        <BadgeCheck /> Your email matches the vendor domain. Claim approved automatically.
                        {message && <div className="mt-2">{message}</div>}
                    </div>
                );
            case 'pending':
                return (
                    <div className={`${baseClasses} border-yellow-300 text-yellow-700 bg-yellow-50 text-center`}>
                        Your email does not match the vendor domain. Claim is pending manual review.
                        {message && <div className="mt-2">{message}</div>}
                    </div>
                );
            case 'error':
                return (
                    <div className={`${baseClasses} border-red-300 text-red-700 bg-red-50`}>
                        <OctagonX /> Error: {message || 'Unable to process your claim.'}
                    </div>
                );
            case 'canceled':
                return (
                    <div className={`${baseClasses} border-gray-300 text-gray-700 bg-gray-50`}>
                        <ShieldAlert /> Invalid or missing email. Unable to process your claim.
                    </div>
                );
            default:
                return (
                    <div className="text-sm text-gray-600">
                        <Hourglass /> Checking your email domain...
                    </div>
                );
        }
    };


    return (
        <>
            {!isSignedIn ? (
                <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-lg relative">
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-500 hover:text-black text-lg font-bold"
                        >
                            ×
                        </button>

                        <h2 className="text-xl font-semibold text-center mb-4 text-[#212126]">
                            Sign in to claim
                        </h2>
                        <p className="text-sm text-center text-gray-500 mb-6">
                            You must sign in to continue claiming this vendor profile.
                        </p>

                        <div className="flex justify-center">
                            <SignInButton
                                mode="modal"
                                className="border border-[#2C2E3E] py-3 px-2.5 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-[#2C2E3E] w-[115px]"
                            />
                        </div>
                    </div>
                </div>
            ) : (
                <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-lg relative">
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-500 hover:text-black text-lg font-bold"
                        >
                            ×
                        </button>

                        <h2 className="text-xl font-semibold text-center mb-2 text-[#212126]">
                            Vendor Claim Verification
                        </h2>
                        <p className="text-center text-gray-500 text-sm mb-6">
                            We're validating if your email matches the vendor domain:
                            <br />
                            <span className="font-medium">{vendor?.vendorDomain}</span>
                        </p>

                        {email && (
                            <div className="text-center text-sm text-gray-600 mb-4">
                                Your email: {email}
                            </div>
                        )}

                        {renderStatusMessage()}

                        {(status === 'pending' || status === 'validated' || status === 'error') && (
                            <div className="text-xs text-gray-500 mt-4 text-center">
                                {status === 'validated'
                                    ? "You now have access to customize this vendor profile."
                                    : status === 'pending'
                                        ? "Our team will review your claim shortly. You'll receive an email if it's approved."
                                        : "Please try again or contact support."}
                            </div>
                        )}

                        <div className="mt-6 flex justify-center">
                            <button
                                onClick={onClose}
                                disabled={loading}
                                className="px-5 py-2 text-sm rounded-md bg-gray-800 text-white hover:bg-gray-900 disabled:opacity-50"
                            >
                                {loading ? 'Processing...' : 'Close'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
