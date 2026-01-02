import React from 'react'
import Visitus from '../../components/Visitus'


const page = () => {
  return (
    <>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
  Contact Us ☎️ 
  <a href="tel:+923210052424" className="text-blue-500 hover:text-blue-700">
    0321-0052424
  </a>
</h2>
        <p className="text-center text-gray-600 mb-10">
          Have questions or need help? We'd love to hear from you!
        </p>

        <div className="max-w-lg mx-auto bg-white shadow-lg rounded-lg p-6">
          <form className="space-y-4">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="mt-1 block w-full px-4 py-2 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Enter your name"
              />
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="mt-1 block w-full px-4 py-2 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Enter your email"
              />
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                className="mt-1 block w-full px-4 py-2 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Write your message here"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full bg-lime-600 text-white px-4 py-2 rounded-md shadow-sm hover:bg-lime-950 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:text-sm"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    <Visitus/>
    </>
  )
}

export default page
