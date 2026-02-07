// import react
import React from 'react';

import Logo from '../assets/img/Logo.png';

// import {  } from 'react-bootstrap';
import { Container, Nav, Navbar, Button, Row} from 'react-bootstrap';

function Headers() {
    const BoxShadow = {
        boxShadow: '0px -7px 34px 40px rgba(0, 0, 0, 1)'
    }
    return (  
        <Navbar collapseOnSelect expand="lg" className='position-sticky top-0 z-index-3'>
            <Container style={BoxShadow} className='p-3'>
                <Navbar.Brand href="#"><img src={Logo} alt="" /></Navbar.Brand>
                <Row>
                    <Nav>
                        <Nav.Link className='text-white' href="#">Business areas</Nav.Link>
                        <Nav.Link className='text-white' href="#">Featured images</Nav.Link>
                        <Nav.Link className='text-white' href="#">Gear cage</Nav.Link>
                        <Nav.Link className='text-white' href="#">Contact</Nav.Link>
                    </Nav>
                </Row>
                <Button variant="outline-light" className='fw-bold'>Get template</Button>
            </Container>
        </Navbar>
    );
}

export default Headers;