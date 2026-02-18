import { getCartProductsFromLS } from "./getCartProducts";
import { updateCartValue }  from "./updateToCartValue";

getCartProductsFromLS();

export const addToCart = (event, id, stock) => {
    let arrLocalStorageProduct = getCartProductFromLS();

    const currentProdElem = document.querySelector("#card${d}");
    let quantity = currentProdElem.querySelector(".productQuality").innerText;
    let price = currentProdElem.querySelector(".productPrice").innerText;
    //console.log(quality.price);
    price = price.replace("$", "");

    let existingProd = arrLocalStorageProduct.find(
        (curProd) => curProd.id === id
    );
    
    console.log(existingProd);

    if(existingProd && quantity > 1)  {
        quantity = Number(existingProd.quantity) + Number(quantity);
        price = Number(price * quantity);
        let updateCart = { id, quantity, price };

       let updatedCart =  arrLocalStorageProduct.map((curProd) => {
            return curProd.id === id ? updatedCart : curProd;
        });

        console.log(updatedCart);
        
        localStorage.setItem("cartProductsLS", JSON.stringify(updatedCart));

        //show toast when product added to the cart
        showToast("add", id);
    }

    if(existingProd) {
       // alert("bhai duplicate hai");
        return false;
    }

    price = Number(price + quantity);
    quantity = Number(quantity);

   
   arrLocalStorageProduct.push({ id, quantity, price });
   localStorage.setItem("cartProductsLS", JSON.stringify(arrLocalStorageProduct));
      
   // show toast when product added to the cart
   showToast("add", id);
   
    //update the cart button value
    updateCartValue(arrLocalStorageProduct);

};