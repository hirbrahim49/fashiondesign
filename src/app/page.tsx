import React from 'react'
import Homepage1 from './Component/homepage/Homepage1'
import Homepage2 from './Component/homepage/Homepage2'
import Homepage3 from './Component/homepage/Homepage3'
import Homepage4 from './Component/homepage/Homepage4'
import Homepage5 from './Component/homepage/Homepage5'
import TestimonialsSection from './Component/homepage/Homepage6'
const page = () => {
  return (
    <div>
    <section><Homepage1/></section>
    <section><Homepage2/></section>
    <section><Homepage3/></section>
    <section><Homepage4/></section>
    <section><Homepage5/></section>
    <section><TestimonialsSection/>  </section>
    
    </div>
  )
}

export default page