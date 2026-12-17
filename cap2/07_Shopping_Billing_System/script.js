
function generateBill() {

    

    let customerName = prompt("Enter Customer Name:");

    let purchaseAmount = Number(
        prompt("Enter Purchase Amount:")
    );

    let isPremiumMember = confirm(
        "Are you a Premium Member?"
    );

    let discountAmount = 0;
    let finalPayableAmount = 0;

    

    let storeName = "Smart Shop";       // String

    let billNumber = 101;               // Number

    let membershipStatus = true;        // Boolean

    let extraDiscount = null;           // Null

    let customerAddress;                // Undefined

    let customer = {
        name: customerName,
        amount: purchaseAmount
    };                                  // Object

    let products = ["Shirt", "Shoes", "Watch"]; 
                                        // Array

    

    console.log("String:", storeName);
    console.log("Number:", billNumber);
    console.log("Boolean:", membershipStatus);
    console.log("Null:", extraDiscount);
    console.log("Undefined:", customerAddress);
    console.log("Object:", customer);
    console.log("Array:", products);

   

    let eligible = purchaseAmount >= 2000;



    let premiumDiscountEligible =
        isPremiumMember && eligible;

    console.log(
        "Premium Discount Eligible:",
        premiumDiscountEligible
    );

  

    let discountRate = eligible
        ? (isPremiumMember ? 0.20 : 0.10)
        : 0;

  

    discountAmount = purchaseAmount * discountRate;

    

    finalPayableAmount = purchaseAmount;

    finalPayableAmount -= discountAmount;

   

    let memberStatus = isPremiumMember
        ? "Premium Member"
        : "Regular Member";


    alert(
        "========== SMART SHOP BILL ==========\n\n" +

        "Customer Name: " + customerName + "\n" +

        "Purchase Amount: Rs. " + purchaseAmount + "\n" +

        "Membership Status: " + memberStatus + "\n" +

        "Discount Received: Rs. " + discountAmount + "\n" +

        "Final Payable Amount: Rs. " +
        finalPayableAmount + "\n\n" +

        "Thank You For Shopping!"
    );
}
