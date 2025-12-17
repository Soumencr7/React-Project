import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

import Home from './Home';
import About from './About';
import Services from './Services';
import Products from './Products';
import Portfolio from './Portfolio';
import Innovation from './Innovation';
import Clients from './Clients';
import Contact from './Contact';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>

      {/* Layout */}
      <Route path="/" element={<App />}>

        {/* Pages */}
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="products" element={<Products />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="innovation" element={<Innovation />} />
        <Route path="clients" element={<Clients />} />
        <Route path="contact" element={<Contact />} />

      </Route>

    </Routes>
  </BrowserRouter>
);
