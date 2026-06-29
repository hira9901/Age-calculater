document.getElementById('calculateBtn').addEventListener('click', function() {
    let dobInput = document.getElementById('dob').value;
    let resultDiv = document.getElementById('result');

    // Check if user actually picked a date
    if (!dobInput) {
        resultDiv.innerHTML = "Please enter a valid date.";
        resultDiv.style.color = "red";
        return;
    }

    resultDiv.style.color = "#333"; // Reset color to dark gray
    
    let birthDate = new Date(dobInput);
    let today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    let monthDifference = today.getMonth() - birthDate.getMonth();

    // Subtract 1 if the current date is before the birthday this year
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    // Edge case handling for future dates
    if (age < 0) {
        resultDiv.innerHTML = "You haven't been born yet!";
    } else {
        resultDiv.innerHTML = `Your age is ${age} years old;`;
    }
});

