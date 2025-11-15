function calculateBookPrice(quantity) {
    const price = 50;
    let subTotal = price * quantity;

    let discount;
    if (quantity >= 10) {
        discount = subTotal * 0.1;
        subTotal = subTotal - discount;
    }

    const tax = subTotal * 0.07;
    const total = subTotal + tax;

    console.log("=== Books ===");
    console.log("Quantity:", quantity);
    console.log("Price: $", price.toFixed(2));
    console.log("Discount: $", (discount || 0).toFixed(2));
    console.log("Subtotal: $", subTotal.toFixed(2));
    console.log("Tax: $", tax.toFixed(2));
    console.log("Total: $", total.toFixed(2));
    console.log("------------------------\n");
}

function calculateEletronicPrice(quantity) {
    const price = 2000;
    let subTotal = price * quantity;
    
    let discount;
    if (quantity >= 2) {
        discount = subTotal * 0.2;
        subTotal = subTotal - discount;
    }

    const tax = subTotal * 0.08;
    const total = subTotal + tax;

    console.log("=== Electronics ===");
    console.log("Quantity:", quantity);
    console.log("Price: $", price.toFixed(2));
    console.log("Subtotal: $", subTotal.toFixed(2));
    console.log("Tax: $", tax.toFixed(2));
    console.log("Total: $", total.toFixed(2));
    console.log("------------------------\n");
}

function calculateClothesPrice(quantity) {
    const price = 100;
    let subTotal = price * quantity;
    
    let discount;
    if (quantity >= 5) {
         discount = subTotal * 0.3;
        subTotal -= discount;
    }

    const tax = subTotal * 0.09;
    const total = subTotal + tax;

    console.log("=== Clothes ===");
    console.log("Quantity:", quantity);
    console.log("Price: $", price.toFixed(2));
    console.log("Discount: $", (discount || 0).toFixed(2));
    console.log("Subtotal: $", subTotal.toFixed(2));
    console.log("Tax: $", tax.toFixed(2));
    console.log("Total: $", total.toFixed(2));
    console.log("------------------------\n");
}

calculateBookPrice(5);
calculateBookPrice(15);

calculateEletronicPrice(1);
calculateEletronicPrice(3);

calculateClothesPrice(4);
calculateClothesPrice(6);