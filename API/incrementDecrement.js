import { getCartProductsFromLS } from "./getCartProducts";
import { updateCartProductTotal } from "./updateCardProductTotal";

export const incrementDecrement = (event, id, stock, price) => {
    const currentCartElement = document.querySelector('#card${id}');
    const productQuantity = currentCartElement.querySelector(".productQuantity");
    const productPrice = currentCartElement.querySelector(".productPrice");



    let quantity = 1;
    let localStorage = 0;


    //_____________________________________________________________
    // Get the data from form localStorage
    // _______________________________________________________________

    let arrLocalStorageProduct = getCartProductsFromLS();
    let existingPro = localCartProducts.find((curProd)  => curProd.id === id);
    

    if(existingProd) {
        quantity = existingProd.quantity;
        localStoragePrice = existingProd.price;
    } else  {
        localStorage  = price;
        price = price;
    }



    if(event.target.className === "cartIncrement") {
    if( quality < stock) {
        quantity += 1;
    } else if(quantity  === stock) {
        quantity = stock;
        localStoragePrice = price * stock;
    }
}



if(event.target.className  ===  "cartDecrement") {
    if (quantity > 1)  {
        quantity -= 1;
    }
}

// finally we will update the price in localStorage
localStoragePrice = price * quantity;
localStoragePrice = Number(localStoragePrice.toFixed(2));

let updateCart = { id, quantity, price: localStorage };

      updatedCart =  arrLocalStorageProduct.map((curProd) => {
            return curProd.id === id ? updatedCart : curProd;
        });

    //  console.log(updatedCart);
        
        localStorage.setItem("cartProductsLS", JSON.stringify(updatedCart));


    // also we need to reflect the changes on the screen time
        productQuantity.innerText - quantity;
        productPrice.innerText = localStoragePrice;


     // __________________________________________________________
    // calculating the card total in our cartProducts page
    //___________________________________________________________
    updateCartProductTotal();
};