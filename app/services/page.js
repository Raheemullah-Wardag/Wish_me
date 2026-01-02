import React from 'react'
const vogueservices = [
    {
      src: '/Face Prp.jpg',
      alt: 'Face Prp',
      description: 'Rejuvenate your skin naturally with PRP therapy - glow, refresh, and redefine your beauty effortlessly!'
    },
    {
      src: '/Mesotherapy.jpg',
      alt: 'Meso Therapy',
      description: 'Transform your skin with Meso Therapy - deep hydration, radiant glow, and youthful vitality in every session!'
    },
    {
      src: '/Oxygeneo.jpg',
      alt: 'Oxy Geneo',
      description: 'Experience OxyGeneo - triple-action facial for exfoliation, oxygenation, and unmatched skin rejuvenation in one treatment!'
    },
    {
      src: '/Teeth Whitening.jpg',
      alt: 'Teeth Whitening',
      description: 'Brighten your smile with Teeth Whitening - safe, effective, and guaranteed to leave you glowing with confidence!'
    },
   
  ];
const page = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <h2 className="text-3xl font-semibold text-center text-gray-800 ">
    Our Services
  </h2>
  <p className="text-2xl  text-center text-gray-800 mb-6">"Where skin Glows Energy flows"</p>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {vogueservices.map((service, index) => (
      <div
        key={index}
        className="bg-white aspect-w-3 aspect-h-2 shadow-lg rounded-lg overflow-hidden transform transition-transform hover:scale-105 hover:shadow-xl"
      >
        <div className="aspect-w-3 aspect-h-2">
          <img
            src={service.src}
            alt={service.alt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="text-xl font-medium text-gray-800 mb-2">
            {service.alt}
          </h3>
          <p className="text-gray-600 text-sm">{service.description}</p>
        </div>
      </div>
    ))}
  </div>
</div>

  )
}

export default page
