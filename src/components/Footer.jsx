import React from 'react';

import Logo from '../assets/img/Logo.png';


function Footer() {
    return (  
        <div className='p-5 mt-5 d-flex flex-column align-items-center w-100'>
            <div className='w-100 d-flex justify-content-between align-items-start'>
                <div className='gap-3 d-flex flex-column'>
                <img width={"140px"} src={Logo} alt="logo" />
                <p className='fw-normal text-white'>Photographers & videographers capturing the world around us.</p>
                </div>
                <div className='d-flex gap-5'>
                    <div>
                        <p className='text-white fw-bold fs-5'>Business areas</p>
                        <p className='text-white'>Product Photography</p>
                        <p className='text-white'>Architecture Photography</p>
                        <p className='text-white'>Drone Photography</p>
                        <p className='text-white'>Wildlife Photography</p>
                    </div>
                    <div>
                        <p className='text-white fw-bold fs-5'>Pages</p>
                        <p className='text-white'>Gear cage</p>
                        <p className='text-white'>Featured images</p>
                        <p className='text-white'>Contact</p>
                        <p className='text-white'>Contact</p>
                        <p className='text-white'>Style guide</p>
                        <p className='text-white'>Instructions</p>
                    </div>
                </div>
            </div>
            <div className='w-100 border mt-3'></div>
            <div className='w-100 d-flex justify-content-between align-items-center mt-5'>
                <p className='text-white fw-bold fs-5 d-flex flex-column'>Subscribe to our newsletter <span className='fw-normal text-white fs-6'>Read about all the things we do.</span></p>
                <div className="input-group mb-3 w-25">
                    <div className="input-group-text bg-transparent text-white">
                        <input className="form-check-input mt-0 " type="checkbox" value="" aria-label="Checkbox for following text input" />
                    </div>
                    <input type="text" className="form-control bg-transparent text-white" aria-label="Text input with checkbox" />
                </div>
            </div>
            <div className='w-100 border mt-3'></div>
            <p className='text-white fw-bold mt-2'>© 2023 All rights reserved</p>
        </div>
    );
}

export default Footer;