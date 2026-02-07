import React from 'react';

import Logo1 from '../../assets/img/Past-img1.png';
import Logo2 from '../../assets/img/Past-img2.png';
import Logo3 from '../../assets/img/Past-img3.png';
import Logo4 from '../../assets/img/Past-img4.png';
import Logo5 from '../../assets/img/Past-img5.png';

function Past() {
    return (  
        <div className='p-5 mt-5 d-flex flex-column justify-content-center align-items-center w-100'>
            <p className='fw-normal text-white fs-1'>Past clients</p>
            <p className='fw-normal text-white fs-3'>Trusted by your favourite companies</p>
            <div className='d-flex justify-content-between align-items-center w-75 mt-5'>
                <img src={Logo1} alt="" />
                <img src={Logo2} alt="" />
                <img src={Logo3} alt="" />
                <img src={Logo4} alt="" />
                <img src={Logo5} alt="" />
            </div>
        </div>
    );
}

export default Past;