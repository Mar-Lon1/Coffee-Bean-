import React from 'react'
import footerImg from '../assets/footer-img.png'
import Logo from '../assets/Bean.png'
const Footer = () => {
    return (
        <div style={{ backgroundImage: `url(${footerImg})` }} className='relative bg-cover bg-center bg-no-repeat min-h-screen flex items-center justify-between'>
            <div className='w-[30%]'>
                <div className='mb-3'> <img src={Logo} alt="" /></div>
                <div>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</div>
               
              
            </div>
            <div></div>
            <div></div>
            <div></div>

        </div>
    )
}

export default Footer