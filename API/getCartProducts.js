import { updateCartValue }  from "./updateToCartValue";

export const getCartProductsFromLS = () => {
    let cartProducts = localStorage.getItem("cartProductsLS");
    if(!cartProducts) {
        return [];
    }
    cartProducts = JSON.parse(cartProducts);

    //update the cart button value
    updateCartValue(arrLocalStorageProduct);

    return cartProducts;
};