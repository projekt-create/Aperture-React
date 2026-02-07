import React from 'react';

import ProductImg1 from '../../assets/img/Product-img1.png';
import ProductImg2 from '../../assets/img/Product-img2.png';
import ProductImg3 from '../../assets/img/Product-img3.png';
import ProductImg4 from '../../assets/img/Product-img4.png';

import { Button } from 'react-bootstrap';
function Products() { 

    const BgImg1 = {
        backgroundImage: `url(${ProductImg1})`,
        backgroundSize: 'cover', 
        backgroundRepeat: 'no-repeat', 
        borderRadius: '10px',
        width: '400px',
        height: '500px'
    }

    const BgImg2 = {
        backgroundImage: `url(${ProductImg2})`,
        backgroundSize: 'cover', 
        backgroundRepeat: 'no-repeat', 
        borderRadius: '10px',
        width: '400px',
        height: '500px'
    }

    const BgImg3 = {
        backgroundImage: `url(${ProductImg3})`,
        backgroundSize: 'cover', 
        backgroundRepeat: 'no-repeat', 
        borderRadius: '10px',
        width: '400px',
        height: '500px'
    }

    const BgImg4 = {
        backgroundImage: `url(${ProductImg4})`,
        backgroundSize: 'cover', 
        backgroundRepeat: 'no-repeat', 
        borderRadius: '10px',
        width: '400px',
        height: '500px'
    }

    const Grid = {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
    }

    return (  
        <div style={{marginTop: '200px'}}>
            <h1 className='fw-bold text-center text-white'>What we do.</h1>
            <h2 className='fw-bold text-center pb-3 mb-0 text-white'>The areas that we're specialized in.</h2>
            <div class="d-grid gap-3 mt-5 mx-5" style={Grid}>
                <div class="p-4 d-flex flex-column justify-content-end align-items-start" style={BgImg1}>
                    <p className='fw-bold text-white'>Product Photography</p>
                    <p className='text-white'>Cras commodo consequat orci, in convallis risus egestas non. Nulla efficitur auctor hendrerit. Etiam ut orci varius, faucibus libero ac, cursus quam.</p>
                    <Button variant="outline-light" className='fw-bold'>Read more</Button>
                </div>
                <div class="p-4 d-flex flex-column justify-content-end align-items-start" style={BgImg2}>
                    <p className='fw-bold text-white'>Product Photography</p>
                    <p className='text-white'>Cras commodo consequat orci, in convallis risus egestas non. Nulla efficitur auctor hendrerit. Etiam ut orci varius, faucibus libero ac, cursus quam.</p>
                    <Button variant="outline-light" className='fw-bold'>Read more</Button>
                </div>
                <div class="p-4 d-flex flex-column justify-content-end align-items-start" style={BgImg3}>
                    <p className='fw-bold text-white'>Product Photography</p>
                    <p className='text-white'>Cras commodo consequat orci, in convallis risus egestas non. Nulla efficitur auctor hendrerit. Etiam ut orci varius, faucibus libero ac, cursus quam.</p>
                    <Button variant="outline-light" className='fw-bold'>Read more</Button>
                </div>
                <div class="p-4 d-flex flex-column justify-content-end align-items-start" style={BgImg4}>
                    <p className='fw-bold text-white'>Product Photography</p>
                    <p className='text-white'>Cras commodo consequat orci, in convallis risus egestas non. Nulla efficitur auctor hendrerit. Etiam ut orci varius, faucibus libero ac, cursus quam.</p>
                    <Button variant="outline-light" className='fw-bold'>Read more</Button>
                </div>
            </div>
        </div>
    );
}

export default Products;