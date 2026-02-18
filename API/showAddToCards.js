import products  from "./api/products.json";
import { getCartProductFromLS } from "./getCartProducts";

let cartProducts = getCartProductFromLS();

let filterProducts = products.filter((curProd) => {
    return cartProducts.some((curElem) => curElem.id === curProd.id)
    
});

console.log(filterProducts);


// ___________________________________________________________________________
//_____________________________________________________________________________
// Update the addToCart page
//________________________________________________________________________________
const cartElement = document.querySelector("#productCartContainer");
const templateContainer = document.querySelector("#productCartTemplate");

const showCartProduct = () => {
    filterProducts.forEach((curProd)  => {
        const { category, id, image, name, stock, price } = curProd;

        let productClone = document.importNode(templateContainer.textContent, true);

        const LSActualData = fetchQualityFromCartLS(id, price);

        productClone.querySelector("#cardValue").setAttribute("id", 'card${id}');
        productClone.querySelector(".category").textContent = category;
        productClone.querySelector("productImage").src = image;


        productClone.querySelector(".productQuality").textContent = 
        LSActualData.quantity;
        productClone.querySelector(".productPrice").textContent = 
        LSActualData.Price;

        //handle increment and decrement button
        productClone
        .querySelector(".stockElement")
        .addEventListener("click", (event) => { 
             incrementDecrement(event, id, stock, price);
        });

        productClone.querySelector(".remove-to-cart-button")
        .addEventListener("click", () =>  removeProdFromCart(id));



        cartElement.appendChild(productClone);
    });
};

//___________________________________________________________________
// showing the  CartProducts
// ______________________________________________________________

showCartProduct();

//________________________________________________
// calculating the card total in our cartProducts page 
//____________________________________________________
updateCartProductTotal();