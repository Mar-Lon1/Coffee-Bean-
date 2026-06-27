import React from 'react'
import HeroImg from '../assets/hero.png'

const Hero = () => {
    return (
        <div style={{ backgroundImage: `url(${HeroImg})` }} className='relative bg-cover bg-center bg-no-repeat min-h-screen flex items-center'>
            <div className='ml-12 text-white' style={{ width: '527px', height: '490px' }}>
                <h1 className='text-2xl font-playfair'>We've got your morning covered with</h1>
                <h1 className='font-clicker text-hero'>Coffee</h1>
                <p className='text-sm text-gray-200 mb-8'>It is best to start your day with a cup of coffee. Discover the
                    best flavours coffee you will ever have. We provide the best
                    for our customers.</p>
                <button className='bg-[#F9C06A] rounded-full p-4 text-black'>Order Now</button>
            </div>
        </div>
    )
}

export default Hero