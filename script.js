// determines the price based on the service and multiplies by number of sessions
function calculateSubtotal(service, sessions) {
    let price;
    // set price based on service type
    switch (service) {
        case "Dental Check-up":
            price = 850;
            break;
        case "Eye Check-up":
            price = 900;
            break;
        case "Physical Exam":
            price = 800;
            break;
        default:
            return "Service not found";
    }
    return price * sessions;
}

// calculates discount percentage if customer is pwd or senior
function calculateDiscount(total, custType) {
    if (custType === "pwd" || custType === "PWD/Senior") {
        return total * 0.15;
    }
    return 0;
}

// returns the service name with price label
function getServiceLabel(serviceName) {
    switch (serviceName) {
        case "Dental Check-up":
            return "Dental Check-up (PHP 150)";
        case "Eye Check-up":
            return "Eye Check-up (PHP 200)";
        case "Physical Exam":
            return "Physical Exam (PHP 250)";
        default:
            return serviceName;
    }
}

// creates and displays the appointment summary
function printSummary(event) {
    event.preventDefault();
    
    // get form input values
    let name = document.getElementById('fullName').value;
    let id = document.getElementById('idNumber').value;
    let serviceSelect = document.getElementById('service');
    let serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
    let serviceName = serviceText.split(' (PHP ')[0];
    let sessions = parseInt(document.getElementById('sessions').value) || 1;
    let custType = document.getElementById('custType').value;
    let custTypeLabel = custType === "pwd" ? "PWD/Senior" : "Regular";

    // calculate costs and get service details
    let subtotal = calculateSubtotal(serviceName, sessions);
    let serviceLabel = getServiceLabel(serviceName);
    let discount = calculateDiscount(subtotal, custType);
    let total = subtotal - discount;

    // building the receipt
    let summary = `
        <h2>APPOINTMENT SUMMARY</h2>
        <p>Name: ${name}</p>
        <p>ID: ${id}</p>
        <p>Order: ${serviceText}</p>
        <p>Quantity: ${sessions}</p>
        <p>Subtotal: PHP ${Math.round(subtotal)}</p>
        <p>Discount: PHP ${Math.round(discount)}</p>
        <p>Total: PHP ${Math.round(total)}</p>
        <p>Thank you for booking with us!</p>
    `;

    // display summary on page
    document.getElementById('summaryContainer').innerHTML += summary;
}