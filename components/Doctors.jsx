import React from 'react'

const Doctors = ({images}) => {
  return (
    <div className=' text-center  bg-teal-100'>
     <h1 className='font-bold text-3xl'>Meet Our Doctors</h1>
     <div className="py-0   sm:p-8 lg:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-lg overflow-hidden lg:max-w-xl transform transition hover:scale-105"
          >
            <img
              src={image.src}
              alt={image.alt || `Image ${index + 1}`}
              className="w-full  object-cover"
            />
           
          </div>
        ))}
      </div>
    </div>
    </div>
  )
}

export default Doctors
