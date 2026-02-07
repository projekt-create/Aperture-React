import React from 'react';

import BgImg from '../../assets/img/Leafs-img.png';

function Leafs() {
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
            <p className='fw-bold fs-3 text-white w-25 text-start'>Monstera Leafs</p>
            <p className='text-white w-25'>Vestibulum sit amet urna turpis. Mauris euismod elit et nisi ultrices, ut faucibus orci tincidunt.</p>
            </>
        </div>
    );
}

export default Leafs;