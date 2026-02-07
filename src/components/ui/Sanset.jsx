import React from 'react';

import BgImg from '../../assets/img/Sunset-img.png';

function Sanset() {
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
        <div className='p-5 mt-5 d-flex flex-column justify-content-center align-items-end w-100' style={BgImgStyle}>
            <>
            <p className='fw-bold fs-3 text-white w-25 text-start'>Sunset at Mount Fuji</p>
            <p className='text-white w-25'>Duis tristique sed lorem a vestibulum. Cras commodo consequat orci, in convallis risus egestas non.</p>
            </>
        </div>
    );
}

export default Sanset;