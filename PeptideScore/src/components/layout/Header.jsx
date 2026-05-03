"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Button from "../Button";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

const Logo = "/assets/finnrick-logo-black.jpeg";

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1130);
    };

    // Set initial value
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggler = () => {
    setShowMenu((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setShowMenu(false);
  };

  // Helper function to determine if a link is active
  const isActiveLink = (href) => {
    if (href === "/methodology") {
      return pathname === "/methodology";
    }
    if (href === "/about") {
      return pathname === "/about";
    }
    return pathname === href;
  };

  // Helper function to get nav link classes
  const getNavLinkClasses = (href) => {
    const baseClasses = "font-semibold text-sm tracking-[0.32px] leading-4 font-inter";
    const activeClasses = "text-[#2663ec]";
    const inactiveClasses = "text-black";

    return `${baseClasses} ${isActiveLink(href) ? activeClasses : inactiveClasses}`;
  };

  // Helper function to get mobile nav link classes
  const getMobileNavLinkClasses = (href) => {
    const baseClasses = "block px-3 py-2 rounded-md text-base font-semibold transition font-inter";
    const activeClasses = "text-[#2663ec] hover:bg-blue-50";
    const inactiveClasses = "text-gray-700 hover:bg-gray-200";

    return `${baseClasses} ${isActiveLink(href) ? activeClasses : inactiveClasses}`;
  };

  return (
    <header className={`relative ${showMenu ? "fixed z-50" : ""} w-full md:py-4 py-2 bg-white border-b border-[#D5D5D5]`}>
      <div className="max-w-7xl mx-auto py-3 pl-4 pr-6 sm:px-6 md:pr-8 md:pl-4 h-full flex items-center justify-between">
        <div className="flex justify-between items-center w-[71%]">
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                alt="PeptideScore - Ensuring a Safer and More Transparent Supply Chain"
                width={146}
                height={38}
                className="h-[25px] w-[146px] ml-4 sm:ml-0"
                src={Logo}
                priority
              />
            </Link>
          </div>
          <nav className={`items-center xl:gap-8 gap-5 ${isMobile ? 'hidden' : 'flex'}`}>
            <Link className={getNavLinkClasses("/vendors")} href="/vendors">
              VENDORS
            </Link>
            <Link className={getNavLinkClasses("/products")} href="/products">
              PRODUCTS
            </Link>
            <Link className={getNavLinkClasses("/about")} href="/about">
              ABOUT
            </Link>
            <Link className={getNavLinkClasses("/peptide-score-blog")} href="/peptide-score-blog">
              OUR BLOG
            </Link>
            <Link className={getNavLinkClasses("/methodology")} href="/methodology">
              METHODOLOGY
            </Link>
            <Link className="text-[#2663EC] font-semibold" href="/free-sample-test?i=hd">
              FREE TEST
            </Link>
          </nav>
        </div>

        <div className={`items-center gap-4 ${isMobile ? 'hidden' : 'flex'}`}>
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-10 w-10",
                  userButtonPopoverCard: "shadow-lg rounded-lg",
                  userButtonPopoverFooter: "hidden"
                }
              }}
              afterSignOutUrl="/"
            />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="border border-[#2C2E3E] py-3 px-2.5 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-[#2C2E3E] w-[115px] disabled:opacity-50 disabled:cursor-not-allowed">
                Sign in
              </button>
            </SignInButton>
          </SignedOut>
          <Button type="secondary" text="Get Started" />
        </div>

        <div className={`items-center ${isMobile ? 'flex' : 'hidden'}`}>
          <button
            className="text-gray-700 hover:text-gray-900 focus:outline-none"
            aria-label="Toggle mobile menu"
            onClick={toggler}
          >
            {showMenu ? (
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {showMenu && (
        <div className={`fixed z-50 w-full h-full bg-white px-8 pt-3 pb-3 space-y-1 sm:px-10 ${isMobile ? 'block' : 'hidden'}`}>
          <Link
            className={getMobileNavLinkClasses("/vendors")}
            href="/vendors"
            onClick={closeMobileMenu}
          >
            VENDORS
          </Link>
          <Link
            className={getMobileNavLinkClasses("/products")}
            href="/products"
            onClick={closeMobileMenu}
          >
            PRODUCTS
          </Link>
          <Link
            className={getMobileNavLinkClasses("/about")}
            href="/about"
            onClick={closeMobileMenu}
          >
            ABOUT
          </Link>
          <Link
            className={getMobileNavLinkClasses("/peptide-score-blog")}
            href="/peptide-score-blog"
            onClick={closeMobileMenu}
          >
            OUR BLOG
          </Link>
          <Link
            className={getMobileNavLinkClasses("/methodology")}
            href="/methodology"
            onClick={closeMobileMenu}
          >
            METHODOLOGY
          </Link>
          <Link
            className={getMobileNavLinkClasses("/free-sample-test")}
            href="/free-sample-test?i=hm"
            onClick={closeMobileMenu}
          >
            FREE TEST
          </Link>

          <div className="flex flex-col gap-4 mt-3 ml-2">
            <SignedIn>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "h-10 w-10",
                    userButtonPopoverCard: "shadow-lg rounded-lg",
                    userButtonPopoverFooter: "hidden"
                  }
                }}
                afterSignOutUrl="/"
              />
            </SignedIn>
            <SignedOut>
              <SignInButton mode="modal">
                <button className="border border-[#2C2E3E] py-3 px-2.5 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-[#2C2E3E] w-[115px] disabled:opacity-50 disabled:cursor-not-allowed">
                  Sign in
                </button>
              </SignInButton>
            </SignedOut>
            <Button type="secondary" text="Get Started" onClick={closeMobileMenu} />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
