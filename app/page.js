import React from 'react'
import Herowrapper from '../components/Herowrapper'
import Doctors from '../components/Doctors'



const page = () => {
  const images = [
    {
      src: "/Sanan.jpg",
      alt: "Image 1",
     
    },
    {
      src: "/Meet maha.jpg",
      alt: "Image 2",
      
    },
    {
      src: "/Rabia.jpg",
      alt: "Image 3",
      
    },
    // Add more cards as needed
  ];
  return (
    <div>
      
      <Herowrapper/>
      <Doctors images={images}/>
      
    </div>
  )
}

export default page
