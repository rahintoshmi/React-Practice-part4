const storeLocalStorage = ()=>{
    const storedata = localStorage.getItem('cart');
    if(storedata){
        const cartData = JSON.parse(storedata);
        return cartData;
    }
    return [];
}
const saveCart = cart =>{
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart',cartStringified);
}
const addToLocalStorage = id=>{
    // const addItem = storeLocalStorage();
    // addItem.push(id);
    //or
    const addItem = storeLocalStorage();
    const cart = [...addItem,id];
    saveCart(cart);
}
export {addToLocalStorage as addStoredCart,storeLocalStorage as getStoredCart};



