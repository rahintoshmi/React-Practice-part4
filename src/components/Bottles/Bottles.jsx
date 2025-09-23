import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css';
import { addStoredCart, getStoredCart, removeStoredCart } from '../../utils/Localstorage';
import Cart from '../Cart/Cart';
const Bottles = ({ bottles }) => {
    const bottlesData = use(bottles);
    useEffect(() => {
        const storedCart = getStoredCart();
        const savedCart = [];
        for (const id of storedCart) {
            const addProduct = bottlesData.find(bottle => bottle.id === id);
            if (addProduct) {
                savedCart.push(addProduct);
            }
        }
        setCart(savedCart);
    }, [bottlesData])
    const [cart,setCart] = useState([]);
    const handleAddToCart = (bottle) =>{
        const newCart = [...cart,bottle];
        setCart(newCart);
        addStoredCart(bottle.id);
    }
    const handleRemoveFromCart = id =>{
        const remaining =cart.filter(bottle=>bottle.id !== id);
        setCart(remaining);
        removeStoredCart(id);
    }
    return (
        <div>
            <h3>Total Bottles: {bottlesData.length}</h3>
            <h3>Added to Cart: {cart.length}</h3>
            <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
            <div className='bottles-container'>
                {
                    bottlesData.map(bottle => <Bottle key={bottle.id} bottle={bottle} handleAddToCart={handleAddToCart}></Bottle>)
                }
            </div>


        </div>
    );
};

export default Bottles;