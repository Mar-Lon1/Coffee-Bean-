import React from 'react'
import CappucinnoImg from '../assets/cappuccino.png'
import ChaiLatteImg from '../assets/Chai-Latte.png'
import MacchiatoImg from '../assets/Macchiato.png'
import ExpressoImg from '../assets/Expresso.png'

const HomeSection2 = () => {
    return (
        <div className='py-16'>
            <div className='text-center mb-10'>
                <h1 className='text-[#6F4E37] text-5xl font-playfair font-bold m-4 '>Enjoy a new blend of coffee style</h1>
                <p className='text-gray-500 font-playfair mb-4'>Explore all flavours of coffee with us. There is always a new cup worth experiencing</p>
            </div>
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
                    <div className="flex flex-col items-center w-full max-w-[270px]">
                        <img className='h-[250px] w-full object-cover ' src={CappucinnoImg} alt="Cappuccino" />
                        <div className='text-center bg-orange-100 h-[140px] w-full border-b-2 border-orange-300 border-r-2 border-l-2 flex flex-col justify-center p-4 '>
                            <h3 className='text-[#6F4E37] font-playfair font-bold mb-2'>Cappuccino</h3>
                            <p className='text-gray-600 font-playfair mb-4 text-xs'>Coffee 50% | Milk 50%</p>
                            <p className='font-bold font-playfair mb-4'>$8.50</p>
                        </div>
                        <button className='bg-[#F9C06A] rounded-full py-3 px-8 text-black font-playfair font-bold mt-[-22px] hover:bg-[#f7b34d] transition-colors shadow-md'>Order Now</button>
                    </div>
                    <div className="flex flex-col items-center w-full max-w-[270px]">
                        <img className='h-[250px] w-full object-cover ' src={ChaiLatteImg} alt="Chai Latte" />
                        <div className='text-center bg-orange-100 h-[140px] w-full border-b-2 border-orange-300 border-r-2 border-l-2 flex flex-col justify-center p-4'>
                            <h3 className='text-[#6F4E37] font-playfair font-bold mb-2'>Chai Latte</h3>
                            <p className='text-gray-600 font-playfair mb-4 text-xs'>Coffee 50% | Milk 50%</p>
                            <p className='font-bold font-playfair mb-4'>$8.50</p>
                        </div>
                        <button className='bg-[#F9C06A] rounded-full py-3 px-8 text-black font-playfair font-bold mt-[-22px] hover:bg-[#f7b34d] transition-colors shadow-md'>Order Now</button>
                    </div>
                    <div className="flex flex-col items-center w-full max-w-[270px]">
                        <img className='h-[250px] w-full object-cover' src={MacchiatoImg} alt="Macchiato" />
                        <div className='text-center bg-orange-100 h-[140px] w-full border-b-2 border-orange-300 border-r-2 border-l-2 flex flex-col justify-center p-4'>
                            <h3 className='text-[#6F4E37] font-playfair font-bold mb-2'>Macchiato</h3>
                            <p className='text-gray-600 font-playfair mb-4 text-xs'>Coffee 50% | Milk 50%</p>
                            <p className='font-bold font-playfair mb-4'>$8.50</p>
                        </div>
                        <button className='bg-[#F9C06A] rounded-full py-3 px-8 text-black font-playfair font-bold mt-[-22px] hover:bg-[#f7b34d] transition-colors shadow-md'>Order Now</button>
                    </div>
                    <div className="flex flex-col items-center w-full max-w-[270px]">
                        <img className='h-[250px] w-full object-cover' src={ExpressoImg} alt="Expresso" />
                        <div className='text-center bg-orange-100 h-[140px] w-full border-b-2 border-orange-300 border-r-2 border-l-2 flex flex-col justify-center p-4'>
                            <h3 className='text-[#6F4E37] font-playfair font-bold mb-2'>Expresso</h3>
                            <p className='text-gray-600 font-playfair mb-4 text-xs'>Coffee 50% | Milk 50%</p>
                            <p className='font-bold font-playfair mb-4 '>$8.50</p>
                        </div>
                        <button className='bg-[#F9C06A] rounded-full py-3 px-8 text-black font-playfair font-bold mt-[-22px] hover:bg-[#f7b34d] transition-colors shadow-md'>Order Now</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomeSection2