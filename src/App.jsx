import React from 'react';

// import styles
import './App.css';

// import { Container } from 'react-bootstrap';
import Headers from './components/Header.jsx';
import Navbar from './components/Navbar.jsx';
import Products from './components/ui/Products.jsx';
import Sanset from './components/ui/Sanset.jsx';
import Gear from './components/ui/Gear.jsx';
import Leafs from './components/ui/Leafs.jsx';
import Past from './components/ui/Past.jsx';
import Star from './components/ui/Star.jsx';
import Help from './components/ui/Help.jsx';
import Footer from './components/Footer.jsx';

// import { Container } from 'react-bootstrap';
import {Container} from 'react-bootstrap';


function App() {
    return (  
        <div className="App">
            <Container minBreakpoint="xxl" className='container h-100 '>
                <Headers />
                <Navbar />
                <Products />
                <Sanset />
                <Gear />
                <Leafs />
                <Past />
                <Star />
                <Help />
                <Footer />
            </Container>
        </div>
    );
}

export default App;

