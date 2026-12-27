
// Get HTML elements
const dobInput = document.getElementById("dob");
const calculateBtn = document.getElementById("calculateBtn");

const result = document.getElementById("result");
const yearsOutput = document.getElementById("years");
const monthsOutput = document.getElementById("months");
const daysOutput = document.getElementById("days");
const error = document.getElementById("error");

// Set maximum date to today
const today = new Date();

const todayString =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

dobInput.max = todayString;

// Calculate Age
calculateBtn.addEventListener("click", function () {

    // Get Date of Birth
    const dobValue = dobInput.value;

    // Check empty input
    if (dobValue === "") {
        error.textContent = "Please enter your date of birth!";
        result.style.display = "none";
        return;
    }

    // Convert date into numbers
    const [birthYear, birthMonth, birthDay] =
        dobValue.split("-").map(Number);

    // Create Date objects using local time
    const birthDate = new Date(
        birthYear,
        birthMonth - 1,
        birthDay
    );

    // Validate date
    if (
        birthDate.getFullYear() !== birthYear ||
        birthDate.getMonth() !== birthMonth - 1 ||
        birthDate.getDate() !== birthDay
    ) {
        error.textContent = "Please enter a valid date!";
        result.style.display = "none";
        return;
    }

    // Get today's date
    const currentDate = new Date();

    // Check future date
    if (birthDate > currentDate) {
        error.textContent = "Date of birth cannot be in the future!";
        result.style.display = "none";
        return;
    }

    // Clear previous error
    error.textContent = "";

    // Calculate years, months and days
    let years = currentDate.getFullYear() - birthYear;
    let months = currentDate.getMonth() - (birthMonth - 1);
    let days = currentDate.getDate() - birthDay;

    // Adjust days
    if (days < 0) {
        months--;

        const previousMonthDays = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            0
        ).getDate();

        days += previousMonthDays;
    }

    // Adjust months
    if (months < 0) {
        years--;
        months += 12;
    }

    // Display calculated age
    yearsOutput.textContent = years;
    monthsOutput.textContent = months;
    daysOutput.textContent = days;

    // Show result
    result.style.display = "block";

});
