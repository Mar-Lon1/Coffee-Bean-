import React from 'react'
import Image from '../assets/image.png'


const HomeSection5 = () => {
  return (
    <div className='text-center'>
        <div>
            
            <h1 className='font-playfair text-[#6F4E37] font-bold text-5xl mb-3 mt-20'>Our coffee perfection feedback</h1>
            <p className='text-gray-500 font-playfair mb-4'>Our customers has amazing things to say about us taste.</p>
            </div>
        <div className=' flex justify-center items-center'>
            <div className='bg-[#FFF9F1] w-[980px] h-[524px] border border-lg border-orange-200    font-playfair'>
                <p className='font-playfair text-[#6F4E37] text-hero font-bold flex justify-start'>“</p>
                <p className='mt-[-150px] pr-20 pl-20'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset.....</p>
                <h1 className='text-[#6F4E37] font-playfair text-2xl font-bold mb-2 pt-5'>Jonny Thomas</h1>
                <p className='text-gray-500 font-playfair mb-4'>Project Manager</p>
               <div className='flex justify-center items-center mt-32 '> <img className='rounded-2xl h-[112px] w-[112px]'  src={Image} alt="" /></div>
                </div>
        </div>
        <div></div>
        </div>
  )
}

export default HomeSection5