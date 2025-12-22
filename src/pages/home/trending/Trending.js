import React from 'react';
import './Trending.css';

import Product from '../../../component/productCom/product';

import image1 from '../../../assets/brands-categories/eco-friendly.jpg';
import image2 from '../../../assets/brands-categories/luxury.jpg';


import chairs from '../../../assets/categories/chairs-categorie.jpg';
import decor from '../../../assets/categories/decor-categorie.jpg';
import lighting from '../../../assets/categories/lighting-categorie.jpg';
import sofas from '../../../assets/categories/sofas-categorie.jpg';
import tables from '../../../assets/categories/tables-categorie.jpg';


function Trending() {
    return (
        <div className='trending'>
            <h2>Top Trending</h2>
            <div className='container slaid'>
                <Product />
                <Product />
                <Product />
                <Product />
            </div>
            <div className='container types'>
                <div className='box-parent'>
                        <div className='box-child'>
                            <img src={image1} alt='...' />
                            <div className='box-text'>
                                <p>MID-SEASON</p>
                                <h4>Eco-Friendly</h4>
                                <p><a href='/'>Show Now</a></p>
                            </div>
                        </div>
                        <div className='box-child'>
                            <img src={image2} alt='...' />
                            <div className='box-text'>
                                <p>TOP TRENDING</p>
                                <h4>Outdoor</h4>
                                <p><a href='/'>Show Now</a></p>
                            </div>
                        </div>
                </div>
                <div className='box-parent'>
                    <div className='chairs'>
                            <p>8 Products</p>
                            <h3>Chairs</h3>
                            <img src={chairs}  alt='...' />
                    </div>
                    <div className='products-others'>
                        <div className='box-oneInOther'>
                                <div>
                                    <p>8 Products</p>
                                    <h3>Lighting</h3>
                                    <img src={lighting}  alt='...' />
                                </div>
                                <div>
                                    <p>8 Products</p>
                                    <h3>Decor</h3>
                                    <img src={decor}  alt='...' />
                                </div>
                        </div>
                        <div className='box-twoInOther'>
                                <div>
                                    <p>8 Products</p>
                                    <h3>Sofas</h3>
                                    <img src={sofas} alt='...' />
                                </div>
                                <div>
                                    <p>8 Products</p>
                                    <h3>Tables</h3>
                                    <img src={tables} alt='...' />
                                </div>
                        
                        </div>
                    </div>
                </div>



            </div>



        </div>
    )
}

export default Trending;

// <div>
// <div>

// </div>
// <div>

// </div>
// </div>
