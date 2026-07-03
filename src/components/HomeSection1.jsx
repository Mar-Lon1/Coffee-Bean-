import React from 'react'
import Coffee from '../assets/coffee-img.jpg'
import CoffeeBlast from '../assets/coffee-blast-img.png'

const HomeSection1 = () => {
    return (
        <div>
            <div className='flex items-center justify-between'>
                <div className='w-[50%] pl-50'>
                    <h1 className='text-[#6F4E37] text-5xl font-playfair font-bold mb-4 '>Discover the best coffee</h1>
                    <p className='text-gray-500 font-playfair mb-4'>Bean Scene is a coffee shop that provides you with quality <br /> coffee that helps boost your productivity and helps build your mood. <br />Having a cup of coffee is good, but having a cup of real coffee is <br /> greater. There is no doubt that you will enjoy this coffee more <br /> than others you have ever tasted.</p>
                    <button className='bg-[#F9C06A] rounded-full p-4 text-black font-bold'>Learn More</button>
                </div>
                <div><img src={Coffee} alt="" /></div>
            </div>
            <div><img className='h-[200px] w-[400px] mt-[-8%]  ' src={CoffeeBlast} alt="" /></div>
        </div>
    )
}

export default HomeSection1