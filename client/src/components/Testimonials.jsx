import React from 'react'
import { assets, testimonialsData } from '../assets/assets'

const Testimonials = () => {
  return (
    <div  className='flex flex-col items-center justify-center my-20 py-12'>
        <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>Cusomer Testimonials</h1>
        <p className='text-gray-500 mb-12'>What our users are saying</p>

        <div className='flex gap-6 flex-wrap'>
            {testimonialsData.map((item,index)=>(
                <div key={index} className='bg-white/20 p-12 rounded-lg shadow-md border border-gray-300 w-80 m-auto cursor-pointer hover:scale-105 transition-all duration-300'>
                    <div className='flex flex-col items-center'>
                        <img src={item.image} alt="" className='rounded-full w-14' />
                        <h2 className='text-xl font-semibold mt-3'>{item.name}</h2>
                        <p className='text-gray-500 mb-4'>{item.role}</p>
                        <div className='flex mb-4'>
                            {Array(item.stars).fill().map((i,index)=>(
                                
                                    <img key={index} src={assets.rating_star} alt="" />
                                
                            ))}
                        </div>
                        <p className='text-center text-sm text-gray-600'>{item.text}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Testimonials