let cart = 0;
let total = 0;

function addCart(price) {

    cart++;
    total += price;

    document.getElementById("cartCount")
        .textContent = cart;

    alert(
        "Product added to cart!\n" +
        "Cart Items: " + cart +
        "\nTotal: ₹" + total
    );
}

function showCart() {

    if (cart === 0) {

        alert("Your cart is empty.");

    } else {

        alert(
            "🛒 Cart\n\n" +
            "Items: " + cart +
            "\nTotal: ₹" + total
        );

    }
}

function showOffer() {

    alert(
        "🔥 Special Offer!\n\n" +
        "Get 20% OFF on selected products."
    );

}

function scrollProducts() {

    document.getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}
