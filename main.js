let bill = Number(prompt("Enter the bill amount"));
let people = Number(prompt("Enter the number of people"));
let service = Number(prompt("Enter the service percentage"));
let discount = Number(prompt("Enter discount percentage, if no discount enter 0"));

// Calculate discount
let discountAmount = (bill * discount) / 100;
let afterDiscount = bill - discountAmount;

// Calculate service
let serviceAmount = (afterDiscount * service) / 100;

// Calculate total and per person
let grandTotal = afterDiscount + serviceAmount;
let perPerson = grandTotal / people;

// Display results
document.write(`
    <div class="container">
        <h1>Restaurant Bill Calculator</h1>
        <hr>

        <p>Original Bill: ${bill}</p>
        <p>Discount Amount: ${discountAmount}</p>
        <p>Bill After Discount: ${afterDiscount}</p>
        <p>Service Amount: ${serviceAmount}</p>

        <hr>

        <h2>Grand Total: ${grandTotal}</h2>
        <p>Number of People: ${people}</p>
        <h3>Every Person Will Pay: ${perPerson}</h3>
    </div>
`);