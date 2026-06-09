
let cart = [];

function addItem(cart, item, quantity) {

    if(!Array.isArray(cart) || typeof item != "string" || typeof quantity != "number") return "Invalid input!";

    for (let i = 0; i < quantity; i++) {
        cart.push(item);
    }

    return cart;

}
const removeItem = (cart, item) => {
    let itemIndex = cart.indexOf(item);

    if (itemIndex < 0) return cart;
    
    return [...cart.slice(0, itemIndex), ...cart.slice(itemIndex + 1)];
}


function getTotalItems(cart) {
     if(!Array.isArray(cart)) return "Invalid input!";
    return cart.length;
}

module.exports = {addItem, removeItem, getTotalItems};


/*function addItem(cart,item,quantity){
     cart.push({item:item , quantity:quantity});
     return addItem;
}
     */