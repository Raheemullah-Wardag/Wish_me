import Link from 'next/link'
import React from 'react'

const visitus = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
    {/* Page Header */}
    <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
      Visit Us
    </h2>
    <p className="text-center text-gray-600 mb-10">
      Explore our location and experience our services firsthand.
    </p>

    {/* Image Gallery */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
  {/* First Image */}
  <div className="bg-gray-200 h-48 flex items-center justify-center rounded-lg shadow-lg">
    <img src="/Now Open.jpg" alt="Now Open" className="w-full h-full object-cover rounded-lg" />
  </div>

  {/* Second Image with Aspect Ratio */}
  <div className="bg-gray-200 h-48 flex items-center justify-center rounded-lg shadow-lg">
    <img src="/Interior.jpg" alt="Interior" className="w-full h-full object-cover rounded-lg" />
  </div>

  {/* Third Image */}
  <div className="bg-gray-200 h-48 flex items-center justify-center rounded-lg shadow-lg">
    <img src="/VOgue MAha.jpg" alt="Vogue Maha" className="w-full h-full object-cover rounded-lg" />
  </div>

  {/* Fourth Image */}
  <div className="bg-gray-200 h-48 flex items-center justify-center rounded-lg shadow-lg">
    <img src="/VogueBranding.jpg" alt="Vogue Branding" className="w-full h-full object-cover rounded-lg" />
  </div>
</div>
<h2 className="text-center text-3xl font-semibold  mb-6">
  <Link 
    href="https://www.google.com/maps?q=Building+C43/11,+2nd+Floor,+Vogue+Dental+%26+Aesthetics,+Lake,+Block+M+3+A+City,+Lahore,+Punjab&ftid=0x3919abb3ef102279:0x4892cb86d174089a&entry=gps&lucs=,94244543,94246480,94242472,94224825,94227247,94227248,47071704,47069508,94218641,94228354,94233079,94203019,47084304,94208458,94208447&g_ep=CAISEjI0LjQ5LjMuNzAyODc2MTUxMBgAINeCAyqHASw5NDI0NDU0Myw5NDI0NjQ4MCw5NDI0MjQ3Miw5NDIyNDgyNSw5NDIyNzI0Nyw5NDIyNzI0OCw0NzA3MTcwNCw0NzA2OTUwOCw5NDIxODY0MSw5NDIyODM1NCw5NDIzMzA3OSw5NDIwMzAxOSw0NzA4NDMwNCw5NDIwODQ1OCw5NDIwODQ0N0ICUEs%3D&g_st=com.google.maps.preview.copy"
    className=" hover:text-blue-700 "
    target="_blank"
    rel="noopener noreferrer"
  >
    Go to Maps
  </Link>
</h2>
    {/* Google Maps Embed */}
    <div className="aspect-w-16 aspect-h-9">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1363.2069986409314!2d74.25448178463506!3d31.36927918028668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919abb3ef102279%3A0x4892cb86d174089a!2sVogue%20Dental%20%26%20Aesthetics!5e0!3m2!1sen!2s!4v1682173456419!5m2!1sen!2s"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
    </div>
  </div>

  )
}

export default visitus
