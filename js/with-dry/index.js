const products = {
    book: {
        title: "JavaScript for Dummies", 
        price: 29.99,
        discountThreshold: 10,
        discountRate: 0.1,
        taxRate: 0.07
    },
    electronic: {
        title: "Quantum Laptop",
        price: 2000,
        discountThreshold: 2,
        discountRate: 0.2,
        taxRate: 0.08
    },
    clothe: {
        title: "Awesome T-Shirt",
        price: 100,
        discountThreshold: 5,
        discountRate: 0.3,
        taxRate: 0.09
    }
};

function multiply(a, b) {
    return a * b;
}

function calculateDiscountedPrice(price, quantity, discountThreshold, discountRate) {
    let subTotal = multiply(price, quantity);
    let discount = 0;
    
    if (quantity >= discountThreshold) {
        discount = multiply(subTotal, discountRate);
        subTotal -= discount;
    }

    return { subTotal, discount };
}

function calculateTax(subTotal, taxRate) {
    return multiply(subTotal, taxRate);
}

function calculateTotalPrice(product, quantity) {
    if (!product) {
        console.log("Invalid product type");
        return;
    }
    
    const { subTotal, discount } = calculateDiscountedPrice(
        product.price, 
        quantity, 
        product.discountThreshold, 
        product.discountRate
    );
    
    const tax = calculateTax(subTotal, product.taxRate);
    const totalPrice = subTotal + tax;

    return { totalPrice, discount, tax };
}

function printReceipt(productType, quantity) {
    const product = products[productType];
    const { totalPrice, discount, tax } = calculateTotalPrice(product, quantity);

    console.log(`=== ${product.title} ===`);
    console.log("Quantity:", quantity);
    console.log("Price: $", product.price.toFixed(2));
    console.log("Discount: $", discount.toFixed(2));
    console.log("Subtotal: $", (totalPrice - tax).toFixed(2));
    console.log("Tax: $", tax.toFixed(2));
    console.log("Total: $", totalPrice.toFixed(2));
    console.log("------------------------\n");
}

printReceipt('book', 5);
printReceipt('book', 15);

printReceipt('electronic', 1);
printReceipt('electronic', 3);

printReceipt('clothe', 4);
printReceipt('clothe', 6);