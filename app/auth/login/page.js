"use client";

import { getProviders, signIn } from "next-auth/react";
import { useState, useEffect } from "react";
import { FaGoogle, FaFacebook, FaGithub } from "react-icons/fa";
import { AiFillApple } from "react-icons/ai";

export default function SignIn() {
  const [providers, setProviders] = useState(null);

  useEffect(() => {
    const fetchProviders = async () => {
      const res = await getProviders();
      setProviders(res);
    };

    fetchProviders();
  }, []);

  if (!providers) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Loading...</p>
      </div>
    ); // Show a loading state until providers are fetched
  }

  const getProviderIcon = (providerId) => {
    switch (providerId) {
      case "google":
        return <FaGoogle className="text-xl" />;
      case "facebook":
        return <FaFacebook className="text-xl" />;
      case "apple":
        return <AiFillApple className="text-xl" />;
      case "github":
        return <FaGithub className="text-xl" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-semibold text-center mb-6">Sign In</h1>

        {/* Email and Password Form */}
        <form
          className="flex flex-col space-y-4 mb-6"
          onSubmit={(e) => {
            e.preventDefault();
            const email = e.target.email.value;
            const password = e.target.password.value;
            // Add your email/password sign-in logic here
            console.log({ email, password });
          }}
        >
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-lime-500 text-white py-2 rounded-md hover:bg-lime-950 transition"
          >
            Sign in with Email
          </button>
        </form>

        {/* Social Sign-in Buttons */}
        <div className="flex flex-col space-y-4">
          {Object.values(providers).map((provider) => (
            <button
              key={provider.id}
              onClick={() => signIn(provider.id)}
              className="flex items-center justify-center gap-2 w-full border py-2 rounded-md hover:bg-gray-100 transition"
            >
              {getProviderIcon(provider.id)}
              <span>Sign in with {provider.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
