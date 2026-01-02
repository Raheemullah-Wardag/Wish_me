"use client"
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSession, signIn, signOut } from "next-auth/react"
import { getSession, SessionProvider } from "next-auth/react";

const Navbar = () => {
  
  
  const { data: session } = useSession()
  if(session) {
    return <>
      Signed in as {session.user.email} <br/>
      <button onClick={() => signOut()}>Sign out</button>
    </>
  }
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null); // Reference to the mobile menu container
  const buttonRef = useRef(null); // Reference to the mobile menu button

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close the mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current && !menuRef.current.contains(event.target) &&
        buttonRef.current && !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    // Add event listener
    document.addEventListener('mousedown', handleClickOutside);

    // Cleanup on unmount
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div>
      <nav className="h-20 bg-lime-950">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between h-16">
            <div className="flex-1 flex space-x-60 items-center justify-center sm:items-stretch sm:justify-start">
              <div className="flex-shrink-0">
                <Link href="/" className="text-white text-lg font-bold">
                  <img className="w-32 invert" src="/Vogue-removebg-preview.png" alt="" />
                </Link>
              </div>
              <div className="hidden sm:block sm:ml-6">
                <div className="flex py-9 space-x-30">
                  <Link href="/" className="text-gray-300 hover:bg-lime-800 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Home</Link>
                  <Link href="/services" className="text-gray-300 hover:bg-lime-800 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Services</Link>
                  <Link href="/contact" className="text-gray-300 hover:bg-lime-800 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Contact</Link>
                  <Link href="/apointement" className="text-gray-300 hover:bg-lime-800 hover:text-white px-5 py-2 rounded-md text-sm font-medium">Book Online</Link>
                  <Link href="/auth/login" className="text-gray-300 hover:bg-lime-800 hover:text-white px-5 py-2 rounded-md text-sm font-medium">Login</Link>
                </div>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
              <button
                ref={buttonRef}
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-lime-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                aria-controls="mobile-menu"
                aria-expanded={isOpen}
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            ref={menuRef}
            className="absolute top-16 left-0 w-full bg-lime-950 sm:hidden z-50"
            id="mobile-menu"
          >
            <div className="flex flex-col px-4 pt-4 pb-6 space-y-2">
              <Link href="/" className="text-gray-300 hover:bg-lime-800 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                Home
              </Link>
              <Link href="/services" className="text-gray-300 hover:bg-lime-800 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                Services
              </Link>
              <Link href="/contact" className="text-gray-300 hover:bg-lime-800 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                Contact 
              </Link>
              <Link href="/apointement" className="text-gray-300 hover:bg-lime-800 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                Book Online
              </Link>
              <Link href="/auth/login" className="text-gray-300 hover:bg-lime-800 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
               Login
              </Link>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
