"use client"
import React from 'react'

const Herowrapper = () => {
  return (
<div className="flex flex-col lg:flex-row items-center justify-between bg-lime-950 p-6 sm:p-8 lg:p-16 overflow-x-hidden">
{/* Text Section */}
<div className="text-center lg:text-left text-white max-w-lg lg:ml-8 xl:ml-16 animate-text">
  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium leading-snug">
    Dental & Aesthetic Care for All Ages
  </h1>
  <p className="text-base sm:text-lg py-4">
    Vogue, owned by <b>Dr. Maha Farman</b> from Lahore, a Dental Surgeon & Certified Aesthetics Physician.
  </p>
  <button className="mt-4 px-6 py-3 bg-white text-lime-950 font-medium rounded-md hover:bg-lime-100 transition">
    Book Online Appointment
  </button>
</div>

{/* Image Section */}
<div className="mt-8 lg:mt-0 lg:mr-8 xl:mr-16 animate-image">
  <img
    src="/MahaFarmab.jpg"
    alt="Dr. Maha Farman"
    className="w-full max-w-xs sm:max-w-sm lg:max-w-md mx-auto"
  />
</div>
</div>




  )
}

export default Herowrapper
