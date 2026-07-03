import React from 'react'
import CoffeeLanding from "../assets/coffee-landing-page.png"
import TransparentCoffeeCup from "../assets/transparent-coffee-cup.png"
import CoffeeBeanImg from "../assets/coffee-bean-img.png"

const HomeSection4 = () => {
  return (
    <div style={{ backgroundImage: `url(${CoffeeLanding})` }} className='  bg-cover bg-center bg-no-repeat '>
      <div className='relative'>
        <div className='flex  justify-between absolute w-full'>

          <div className="pl-40 mt-10">
            <h1 className='text-white text-4xl font-bold mt-30 font-playfair mb-3'>Get a chance to have an <br /> Amazing morning</h1>
            <p className='text-white  font-playfair mb-3'>We are giving you are one time opportunity to <br /> experience a better life with coffee.</p>
            <button className='bg-[#F9C06A] rounded-full p-4 text-black font-bold mb-3 font-playfair'>Order Now</button>
          </div>
          <div className='pr-75 mt-15'><img className='h-[467px] w-[300px]' src={TransparentCoffeeCup} alt="" /></div>
        </div>
        <div className='flex justify-end'><img className='h-[574px] w-[657px]' src={CoffeeBeanImg} alt="" /></div>
      </div>

    </div>
  )
}

export default HomeSection4