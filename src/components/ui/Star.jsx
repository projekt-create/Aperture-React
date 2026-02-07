import React from 'react';

import BgImg from '../../assets/img/Star-img.png';

function Star() {
    const BgImgStyle = {
        backgroundImage: `url(${BgImg})`,
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        borderRadius: '10px',
        boxShadow: '0px 0px 34px 40px rgba(0, 0, 0, 1) inset',
        height: '500px'
    }


    return (  
        <div className='p-5 mt-1 d-flex flex-column justify-content-center align-items-end w-100' style={BgImgStyle}>
            <>
            <p className='fw-bold fs-4 w-25 text-white text-start' >Star fall in the Himalayas</p>
            <p className='text-white w-25 text-start' >Nulla rhoncus feugiat eros quis consectetur. Morbi neque ex, condimentum dapibus congue et, vulputate ut ligula. </p>
            </>
        </div>
    );
}

export default Star;