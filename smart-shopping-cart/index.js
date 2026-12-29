const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const products = [
    { id: 1, name: "Laptop", price: 45000, stock: 5 },
    { id: 2, name: "Mouse", price: 500, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Monitor", price: 12000, stock: 0 },
    { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

const cart = [];

function findProduct(id) {
    return products.find(product => product.id === id);
}

function addToCart(id) {
    const product = findProduct(id);

    if (!product) {
        console.log("Product not found");
    } else if (product.stock <= 0) {
        console.log("Out of stock");
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price
        });
        product.stock--;
        console.log(product.name + " added to cart.");
    }
}

function calculateTotal() {
    let total = 0;

    for (let item of cart) {
        total += item.price;
    }

    return total;
}

function showTask(task) {
    switch (task) {

        case 1:
            console.log(products[0].name);
            console.log(products.length + " products");
            const out = products.find(p => p.stock === 0);
            console.log("Out of stock: " + out.name);
            break;

        case 2:
            for (let product of products) {
                console.log(product.name + " - Rs." + product.price);
            }
            break;

        case 3:
            const names = products.map(p => p.name);
            console.log(names);
            break;

        case 4:
            const affordable = products.filter(p => p.price <= 2000);
            affordable.forEach(p => {
                console.log(p.name + " - Rs." + p.price);
            });
            break;

        case 5:
            console.log(findProduct(3));
            if (!findProduct(100)) {
                console.log("Product not found");
            }
            break;

        case 6:
            products.filter(p => p.stock > 0)
                .forEach(p => console.log(p.name));
            break;

        case 7:
            for (const { name, price } of products) {
                console.log(name + " - Rs." + price);
            }
            const [first, second] = products;
            console.log("First two products: " + first.name + ", " + second.name);
            break;

        case 8:
            addToCart(2);
            addToCart(3);
            addToCart(4);
            addToCart(100);
            break;

        case 9:
            cart.forEach(({ name, price }, index) => {
                console.log((index + 1) + ". " + name + " - Rs." + price);
            });
            break;
        case 10:
            const total = calculateTotal();
            const discount = total * 0.10;
            const finalTotal = total - discount;
            console.log("Subtotal: Rs." + total.toFixed(2));
            console.log("Discount (10%): Rs." + discount.toFixed(2));
            console.log("Final total: Rs." + finalTotal.toFixed(2));
            break;
        case 11: {
            let inventory = [...products];
            inventory.push({
                id: 6,
                name: "Charger",
                price: 700,
                stock: 12
            });
            console.log(inventory.length + " products");
            console.log(inventory[inventory.length - 1]);
            break;
        }
        case 12: {
            let inventory = [...products];
            console.log(inventory.pop().name + " removed");
            console.log(inventory.length + " products remain");
            break;
        }
        case 13: {
            let inventory = [...products];
            inventory.unshift({
                id: 6,
                name: "Charger",
                price: 700,
                stock: 12
            });
            console.log(inventory[0].name);
            console.log(inventory.length + " products");
            break;
        }
        case 14: {
            let inventory = [...products];
            console.log(inventory.shift().name + " removed");
            console.log(inventory.length + " products remain");
            break;
        }
        case 15: {
            let selected = products.slice(0, 3);
            selected.forEach(p => console.log(p.name));
            console.log("Original length: " + products.length);
            break;
        }
        case 16: {
            let inventory = [...products];
            console.log(inventory.splice(2, 1)[0].name + " removed");
            console.log(inventory.length + " products remain");
            break;
        }
        case 17: {
            const mouse = products.find(p => p.name === "Mouse");
            for (let key in mouse) {
                console.log(key + ": " + mouse[key]);
            }
            break;
        }
        case 18: {
            const discounted = products.map(p => ({
                ...p,
                price: p.price * 0.90
            }));
            const mouse = discounted.find(p => p.name === "Mouse");
            console.log("Mouse: Rs." + mouse.price);
            console.log("Original price: Rs.500");
            break;
        }
        case 0:
            console.log("Thank you!");
            rl.close();
            return;
        default:
            console.log("Invalid task number");
    }
    askTask();
}
function askTask() {
    console.log("\n===== SMART SHOPPING CART =====");
    console.log("Enter task number (1-18)");
    console.log("Enter 0 to exit");

    rl.question("Choose your task: ", answer => {
        showTask(Number(answer));
    });
}
askTask();