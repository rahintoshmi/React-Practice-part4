import React, { use, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css';
const Bottles = ({ bottles }) => {
    const bottlesData = use(bottles);
    const [cart,setCart] = useState([]);
    const handleAddToCart = (bottle) =>{

    }
    return (
        <div>
            <h3>Total Bottles: {bottlesData.length}</h3>
            <div className='bottles-container'>
                {
                    bottlesData.map(bottle => <Bottle key={bottle.id} bottle={bottle} handleAddToCart={handleAddToCart}></Bottle>)
                }
            </div>


        </div>
    );
};

export default Bottles;