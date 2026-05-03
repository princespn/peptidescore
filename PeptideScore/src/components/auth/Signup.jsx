"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { handleSignIn } from "@/app/actions/auth";
import { useAuth } from "@/contexts/AuthContext";
import backendSync from "@/lib/backendSync";

const Logo = "/assets/finnrick-logo-black1.svg";
const Facebook = "/assets/signup/facebook.svg";
const Google = "/assets/signup/google.svg";
const Tiktok = "/assets/signup/tiktok.svg";
const X = "/assets/signup/x.svg";

const socialButtons = [
  { name: "Facebook", img: Facebook, provider: "facebook" },
  { name: "Google", img: Google, provider: "google" },
  { name: "Tiktok", img: Tiktok, provider: "tiktok" },
  { name: "X", img: X, provider: "twitter" },
];

const SignUpModal = ({ onClose, defaultMode = "signin", isEmbedded = false }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(defaultMode === "signup");
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [passwordErrors, setPasswordErrors] = useState([]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const { user, login, register, checkSession } = useAuth();

  // Handle OAuth sign in and sync with backend
  const onSignIn = async (provider) => {
    try {
      await handleSignIn(provider);

      // Wait a moment for the session to be established
      setTimeout(async () => {
        try {
          // Get the session from NextAuth
          const { getSession } = await import('next-auth/react');
          const session = await getSession();

          if (session?.user) {
            // Sync with backend
            const backendUser = await backendSync.syncOAuthUser({
              ...session.user,
              provider: provider
            });

            if (backendUser) {
              console.log('Successfully synced with backend:', backendUser);
            }
          }
        } catch (syncError) {
          console.error('Backend sync error:', syncError);
        }
      }, 1000);

    } catch (error) {
      console.error('Sign in error:', error);
    }
  };

  // Validate password
  const validatePassword = (password) => {
    const errors = [];

    if (password.length < 6) {
      errors.push('Password must be at least 6 characters long');
    }

    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }

    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }

    if (!/\d/.test(password)) {
      errors.push('Password must contain at least one number');
    }

    return errors;
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Validate password during signup
    if (name === 'password' && isSignUp) {
      const validationErrors = validatePassword(value);
      setPasswordErrors(validationErrors);
    }

    // Clear error when user starts typing
    if (error) setError('');
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isSignUp) {
        // Check terms agreement for signup
        if (!agreedToTerms) {
          setError('Please agree to the Terms of Service and Privacy Policy');
          setIsLoading(false);
          return;
        }

        // Check password validation before submission
        const validationErrors = validatePassword(formData.password);
        if (validationErrors.length > 0) {
          setPasswordErrors(validationErrors);
          setError('Please fix the password requirements below');
          setIsLoading(false);
          return;
        }

        // Register user
        const response = await register(formData);
        if (response.success) {
          // Force an immediate session check
          await checkSession();
          // Small delay to ensure state is updated
          setTimeout(() => {
            onClose();
          }, 100);
        } else {
          setError(response.message || 'Registration failed');
        }
      } else {
        // Login user
        const response = await login(formData);
        if (response.success) {
          // Force an immediate session check
          await checkSession();
          // Small delay to ensure state is updated
          setTimeout(() => {
            onClose();
          }, 100);
        } else {
          setError(response.message || 'Login failed');
        }
      }
    } catch (error) {
      console.error('Authentication error:', error);
      setError(error.message || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle between signup and signin modes
  const toggleMode = (e) => {
    e.preventDefault();
    setIsSignUp(!isSignUp);
    setError('');
    setPasswordErrors([]);
    setFormData({ email: '', password: '' });
    setAgreedToTerms(false);
  };

  return (
    <div className=" flex justify-center">

      <div className="    items-center justify-center bg-white  rounded-xl shadow-xl w-[95%] max-w-md relative">
        <div className="p-6 px-10">
          {!isEmbedded && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-black text-lg font-bold"
            >
              ×
            </button>
          )}
          <div className="text-center justify-center flex mt-4 mb-7">
            <Link href="/">
              <Image
                alt="PeptideScore - Ensuring a Safer and More Transparent Supply Chain"
                width={60}
                height={16}
                className="h-[30px] ml-4 sm:ml-0 w-auto"
                src={Logo}
                priority
              />
            </Link>
          </div>


          <h2 className="text-xl font-semibold text-center text-[#212126] mb-1">
            {isSignUp ? 'Create your account' : 'Sign in to your account'}
          </h2>
          {!isEmbedded && (
            <p className="text-md text-center text-gray-500 mb-8">
              {isSignUp ? 'Welcome! Please fill in the details to get started.' : 'Welcome back! Please enter your details.'}
            </p>
          )}

          {/* Error Display */}
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
              {error}
            </div>
          )}


          <div className={`flex justify-center space-x-2 mb-6 ${isEmbedded ? 'mt-8' : ''}`}>
            {socialButtons.map((item, index) => (
              <button
                key={index}
                onClick={() => onSignIn(item.provider)}
                className="w-30 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                title={`Sign in with ${item.name}`}
              >
                <Image width={100} height={100}
                  src={item.img ?? null}
                  alt={item.name}
                  className="w-5 h-4 object-contain"
                />
              </button>
            ))}
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-md text-gray-500">or</span>
            </div>
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleSubmit}>
            <label className="text-md">Email address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email address"
              className="w-full px-4 py-2 mt-2 mb-6 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring focus:border-black"
              required
            />

            <label className="text-md">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                className={`w-full px-4 py-2 mt-2 border rounded-lg text-sm focus:outline-none focus:ring pr-10 ${isSignUp && passwordErrors.length > 0
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-200 mb-2'
                  : 'border-gray-300 focus:border-black mb-6'
                  }`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-7 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-4.477-10-10a9.963 9.963 0 011.15-4.625M9.75 9.75a3 3 0 114.5 4.5m2.474-6.138a9.963 9.963 0 012.776 6.388m.025 2.25L4.5 4.5" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>

            {/* Password validation errors */}
            {isSignUp && passwordErrors.length > 0 && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700 font-medium mb-2">Password requirements:</p>
                <ul className="text-sm text-red-600 space-y-1">
                  {passwordErrors.map((error, index) => (
                    <li key={index} className="flex items-center">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      {error}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {isSignUp && (
              <div className="flex items-start mb-4 text-md">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => {
                    setAgreedToTerms(e.target.checked);
                    // Clear error when user checks the box
                    if (e.target.checked && error === 'Please agree to the Terms of Service and Privacy Policy') {
                      setError('');
                    }
                  }}
                  className="mr-2 mt-1"
                  id="terms-checkbox"
                />
                <label htmlFor="terms-checkbox" className="text-gray-600 cursor-pointer">
                  I agree to the <Link href="/terms-of-use" className="underline" target="_blank">Terms of Service</Link> and <Link href="/privacy-policy" className="underline" target="_blank">Privacy Policy</Link>
                </label>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || (isSignUp && !agreedToTerms)}
              className={`w-full py-2 rounded-md cursor-pointer ${isLoading || (isSignUp && !agreedToTerms)
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gray-800 hover:bg-gray-900'
                } text-white`}
            >
              {isLoading ? 'Please wait...' : (isSignUp ? 'Continue' : 'Sign In')}
            </button>
          </form>


        </div>
        {!isEmbedded && (
          <div
            className="mt-3 pb-4 rounded-b-xl border-t border-gray-200"
            style={{
              background: `linear-gradient(
                to top,
                rgba(242, 242, 242, 1) 0%,
                rgba(255, 255, 255, 0.96) 100%
              )`,
              boxShadow: "0px -1px 4px rgba(0, 0, 0, 0.05)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
            }}
          >
            <p className="my-4 text-center text-sm text-gray-500">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{" "}
              <a href="#" onClick={toggleMode} className="text-black font-medium">
                {isSignUp ? 'Sign in' : 'Sign up'}
              </a>
            </p>
          </div>
        )}

      </div>
    </div>

  );

};

export default SignUpModal;
