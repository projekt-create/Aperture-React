import React from 'react';

import { Button } from 'react-bootstrap';

function Help() {
    return (  
        <div className='p-5 mt-5 d-flex flex-column justify-content-center align-items-center w-100'>
            <p className='fw-normal fw-bold w-50 text-center text-white fs-2'>Need help with photography or videography?</p>
            <p className='fw-normal fw-bold text-white fs-4'>We're here for you!</p>
            <Button variant="outline-light" className='fw-bold'>Get in touch</Button>
        </div>
    );
}

export default Help;