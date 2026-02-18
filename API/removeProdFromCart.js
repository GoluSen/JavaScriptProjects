import { getCartProductFromLS } from "./getCartProducts";
import { updateCartValue } from "./updateToCartValue";

export const removeProdFromCart = (id)  => {
    let cartProducts = getCartProductFromLS();
    cartProducts = cartProducts.filter((curProd) => curProd.id === id);

    //update teh localStorage after removing the item
    localStorage.setItem("cartProductsLS", JSON.stringify(cartProducts));
// to remove the div onclick
    let removeDiv = document.getElementById('card${id}');
    if(removeDiv) {
        removeDiv.remove();
        // show toast  when product added to a cart
        showToast("delete", id);
    }

    updateCartValue(cartProducts);

};