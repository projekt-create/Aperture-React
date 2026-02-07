import React from 'react';

import BgImg from '../assets/img/NavbarBgImg.png';

function Navbar() {
    const Bg = {
        backgroundImage: `url(${BgImg})`,
        backgroundSize: 'cover', 
        backgroundRepeat: 'no-repeat', 
        backgroundAttachment: 'fixed',
        borderRadius: '10px',
        boxShadow: '0px 0px 34px 40px rgba(0, 0, 0, 1) inset',
        height: '800px'
    }

    return (  
        <div style={Bg} className='position-relative'>
            <div style={{top: '75%'}} className='text-black w-50 position-absolute start-50 translate-middle text-center'>
                <p className='fw-bold'>Photographer & Filmmaker</p>
                <h1 className='fw-bold'>Aperture Studios</h1>
                <p className='fw-bold'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
            </div>
        </div>
    );
}

export default Navbar;