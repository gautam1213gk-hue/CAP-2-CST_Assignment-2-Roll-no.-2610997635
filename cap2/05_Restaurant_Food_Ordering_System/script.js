
function startOrder() {

    let foodItems = [
        { id: 101, name: "Pizza", price: 250, available: true },
        { id: 102, name: "Burger", price: 120, available: true },
        { id: 103, name: "Pasta", price: 180, available: true },
        { id: 104, name: "Sandwich", price: 100, available: false },
        { id: 105, name: "French Fries", price: 80, available: true }
    ];

    let price = 250;
    let customerName = "Rahul";
    let isAvailable = true;
    let selectedItem = null;
    let extraItem;
    let restaurant = { name: "Food Corner" };
    let menu = ["Pizza", "Burger", "Pasta"];

    let name = prompt("Enter Customer Name:");
    let quantity = Number(prompt("Enter Quantity:"));

    let isMember = confirm("Are you a registered member?");

    let itemId = Number(prompt("Enter Food Item ID (101-105):"));

    let foundItem = foodItems.find(item => item.id === itemId);

    console.log("Selected Food Item:", foundItem);

    let availableFoods = foodItems
        .filter(item => item.available)
        .map(item => item.name);

    console.log("Available Food Names:", availableFoods);

    let cheapFoods = foodItems.filter(item => item.price < 200);

    console.log("Food Items Below 200:", cheapFoods);

    console.log("Available Food Details:");

    foodItems.forEach(item => {
        if (item.available) {
            console.log(item.name, item.price);
        }
    });

    let menuTotal = foodItems.reduce((total, item) => {
        return total + item.price;
    }, 0);

    console.log("Total Menu Value:", menuTotal);

    if (foundItem == undefined || !foundItem.available) {
        alert("Selected food item is not available!");
        return;
    }

    if (quantity <= 0 || !Number.isInteger(quantity)) {
        alert("Please enter a valid quantity!");
        return;
    }

    let totalAmount = foundItem.price * quantity;

    totalAmount += 0;

    let isEligible = isMember && totalAmount >= 500;

    let discount = isEligible
        ? totalAmount * 0.15
        : totalAmount >= 500
            ? totalAmount * 0.05
            : 0;

    let finalAmount = totalAmount - discount;

    alert(
        "RESTAURANT BILL SUMMARY\n\n" +
        "Customer Name: " + name + "\n" +
        "Food Item: " + foundItem.name + "\n" +
        "Quantity: " + quantity + "\n" +
        "Price: Rs. " + foundItem.price + "\n" +
        "Total Amount: Rs. " + totalAmount + "\n" +
        "Discount: Rs. " + discount + "\n" +
        "Final Payable Amount: Rs. " + finalAmount
    );

    console.log("Customer Name:", name);
    console.log("Registered Member:", isMember);
    console.log("Total Amount:", totalAmount);
    console.log("Discount:", discount);
    console.log("Final Amount:", finalAmount);
}




