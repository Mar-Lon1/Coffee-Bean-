import React from 'react'
import CoffeeBeans1 from '../assets/coffee-beans1.png'
import BestPrice from '../assets/best-price.png'
import CoffeeCup from '../assets/coffee-cup.png'
import HighQuality from '../assets/badge.png'
import CoffeeBlast from '../assets/coffee-blast-img.png'

const HomeSection3 = () => {
    return (
        <div className='py-16'>
            <div className='flex justify-end'><img className='h-[200px] w-[400px] mt-[-8%] [transform:rotateX(180deg)_rotateY(180deg)] ' src={CoffeeBlast} alt="" /></div>

            <div className='text-center mb-10'>
                <h1 className='text-[#6F4E37] text-5xl font-playfair font-bold m-4 '>Why are we different?</h1>
                <p className='text-gray-500 font-playfair mb-4'>We don’t just make your coffee, we make your day!</p>
            </div>
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
                    <div className="flex flex-col items-center w-full max-w-[270px] bg-orange-100">
                        <div className=' text-black'>  <img className='h-[70px] w-[70px] mt-10' src={CoffeeBeans1} alt="" /></div>
                        <div className='text-center h-[140px] w-full  flex flex-col justify-center p-4 '>
                            <h3 className='text-[#6F4E37] font-playfair text-2xl font-bold mb-2'>Supreme Beans</h3>
                            <p className='text-gray-600 font-playfair mb-4  text-center'>Beans that provides <br />
                                great taste</p>

                        </div>
                    </div>

                    <div className="flex flex-col items-center w-full max-w-[270px] bg-orange-100">
                        <div className=' text-black'>  <img className='h-[70px] w-[70px] mt-10' src={HighQuality} alt="" /></div>
                        <div className='text-center h-[140px] w-full  flex flex-col justify-center p-4 '>
                            <h3 className='text-[#6F4E37] font-playfair text-2xl font-bold mb-2'>High Quality</h3>
                            <p className='text-gray-600 font-playfair mb-4  text-center'>We provide the <br />
                                highest quality</p>

                        </div>
                    </div>

                    <div className="flex flex-col items-center w-full max-w-[270px] bg-orange-100">
                        <div className=' text-black'>  <img className='h-[70px] w-[70px] mt-10' src={CoffeeCup} alt="" /></div>
                        <div className='text-center h-[140px] w-full  flex flex-col justify-center p-4 '>
                            <h3 className='text-[#6F4E37] font-playfair text-2xl font-bold mb-2'>Extra Ordinary</h3>
                            <p className='text-gray-600 font-playfair mb-4  text-center'>Coffee like you have <br />
                                never tasted</p>

                        </div>
                    </div>

                    <div className="flex flex-col items-center w-full max-w-[270px] bg-orange-100">
                        <div className=' text-black'>  <img className='h-[70px] w-[70px] mt-10' src={BestPrice} alt="" /></div>
                        <div className='text-center h-[140px] w-full  flex flex-col justify-center p-4 '>
                            <h3 className='text-[#6F4E37] font-playfair text-2xl font-bold mb-2'>Affordable Price</h3>
                            <p className='text-gray-600 font-playfair mb-4  text-center'>Our Coffee Prices are <br />
                                easy to afford</p>

                        </div>

                    </div>



                </div>

            </div>
            <div className='text-center mt-6 text-gray-600 font-playfair'>
                <p>Great ideas start with great coffee, Lets help you achieve that </p>
                <h1 className='text-[#6F4E37] text-3xl font-playfair font-bold m-4 '>Get started today.</h1>
            </div>
        </div>

    )
}

export default HomeSection3