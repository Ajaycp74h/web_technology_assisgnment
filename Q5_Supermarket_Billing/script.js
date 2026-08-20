function getProduct(number) {

    const name =
        document.getElementById(
            "name" + number
        ).value || "Product " + number;

    const quantity =
        Number(
            document.getElementById(
                "qty" + number
            ).value
        );

    const price =
        Number(
            document.getElementById(
                "price" + number
            ).value
        );

    return {
        name: name,
        quantity: quantity,
        price: price
    };
}


function calculateProductTotal(product) {

    return product.quantity *
           product.price;

}


function generateBill() {

    const products = [
        getProduct(1),
        getProduct(2),
        getProduct(3)
    ];

    let total = 0;

    let billHTML = "";

    for (let product of products) {

        if (
            product.quantity <= 0 ||
            product.price < 0
        ) {
            continue;
        }

        let productTotal =
            calculateProductTotal(product);

        total += productTotal;

        billHTML += `
            <div class="bill-item">
                <span>
                    ${product.name}
                    × ${product.quantity}
                </span>

                <strong>
                    ₹${productTotal.toFixed(2)}
                </strong>
            </div>
        `;
    }


    let discount = 0;

    // Required 10% discount
    if (total > 2000) {

        discount = total * 0.10;

    }


    let finalAmount =
        total - discount;


    document.getElementById("billItems")
        .innerHTML = billHTML ||
        "No products added.";


    document.getElementById("total")
        .textContent =
        "₹" + total.toFixed(2);


    document.getElementById("discount")
        .textContent =
        "₹" + discount.toFixed(2);


    document.getElementById("final")
        .textContent =
        "₹" + finalAmount.toFixed(2);

}


function printBill() {

    window.print();

}
