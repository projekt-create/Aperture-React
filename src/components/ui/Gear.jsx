import React from 'react';

import GearImg from '../../assets/img/Gear-img.png';

import { Button } from 'react-bootstrap';

function Gear() {
    const BgImgStyle = {
        backgroundImage: `url(${GearImg})`,
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat', 
        borderRadius: '10px',
        boxShadow: '0px 0px 34px 40px rgba(0, 0, 0, 1) inset',
        height: '500px'
    }
    return (  
        <div className='p-5 mt-1 d-flex align-items-center w-100'>
            <div className='w-50 d-flex align-items-center justify-content-center'> 
                <div className='p-4 d-flex flex-column justify-content-end align-items-start'>
                <p className='fw-bold text-white fs-4'>The Gear cage</p>
                <p className='fw-normal text-white fs-3'>The tools that we use.</p>
                <p className='fw-normal text-white '>The say that "no place is boring if you've had a good night's sleep and have a pocket full of unexposed film". While we don't shoot (a lot) of film these days — these are the tools that we actually use everyday to capture the amazing things around us.</p>
                <Button variant="outline-light" className='fw-bold'>Read more</Button>
                </div>
            </div>
            <div className='w-50' style={BgImgStyle}></div>
        </div>
    );
}

export default Gear;