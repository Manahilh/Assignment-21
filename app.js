// CHAPTER 38-42
//1. Custom function power(a, b)
function power(a, b) {
    let result = 1;
    for (let i = 1; i <= b; i++) {
        result *= a;
    }
    return result;
}
console.log(power(2, 5)); 

//2. Function to check Leap Year
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return "Leap Year";
    } else {
        return "Not a Leap Year";
    }
}
console.log(isLeapYear(2024));

//3. Area of Triangle using 2 Functions (Heron’s Formula)
function calculateS(a, b, c) {
    return (a + b + c) / 2;
}
function calculateArea(a, b, c) {
    let S = calculateS(a, b, c);
    let area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
    return area;
}
console.log(calculateArea(3, 4, 5));

//4. Average & Percentage using 3 Functions
function calculateAverage(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}
function calculatePercentage(m1, m2, m3) {
    let total = m1 + m2 + m3;
    return (total / 300) * 100;
}
function mainFunction(m1, m2, m3) {
    let avg = calculateAverage(m1, m2, m3);
    let percent = calculatePercentage(m1, m2, m3);
    console.log("Average:", avg);
    console.log("Percentage:", percent + "%");
}
mainFunction(80, 75, 90);

//5. Custom indexOf() for Single Character
function customIndexOf(str, char) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i;
        }
    }
    return -1;
}
console.log(customIndexOf("javascript", "s"));

//6. Function to Delete All Vowels from a Sentence
function removeVowels(sentence) {
    return sentence.replace(/[aeiouAEIOU]/g, "");
}
console.log(removeVowels("Hello World"));

// 7. Count Occurrences of Two Vowels in Succession (Using switch)
function countTwoVowels(text) {
    let count = 0;
    text = text.toLowerCase();
    for (let i = 0; i < text.length - 1; i++) {
        let pair = text[i] + text[i + 1];
       switch (pair) {
            case "aa":
            case "ae":
            case "ai":
            case "au":
            case "ea":
            case "ee":
            case "ei":
            case "eu":
            case "ia":
            case "ie":
            case "ii":
            case "io":
            case "iu":
            case "oa":
            case "oe":
            case "oi":
            case "oo":
            case "ou":
            case "ua":
            case "ue":
            case "ui":
            case "uu":
                count++;
                break;
        }
    }
    return count;
}
let sentence = "Pleases read this application and give me gratuity";
console.log(countTwoVowels(sentence));

//8. Convert distance from kilometers to meters, feet, inches, centimeters
function convertDistance(km) {
    let meters = km * 1000;
    let feet = km * 3280.84;
    let inches = km * 39370.1;
    let centimeters = km * 100000;

    console.log("Meters:", meters);
    console.log("Feet:", feet);
    console.log("Inches:", inches);
    console.log("Centimeters:", centimeters);
}
convertDistance(5);

//9. Calculate overtime pay of employees
function calculateOvertime(hoursWorked) {
    let overtimeRate = 12.0;
    let overtimePay = 0;
    if (hoursWorked > 40) {
        overtimePay = (hoursWorked - 40) * overtimeRate;
    }
    return overtimePay;
}
console.log("Overtime Pay:", calculateOvertime(45));

//10. Currency notes distribution (10, 50, 100)
function currencyNotes(amount) {
    let hundreds = Math.floor(amount / 100);
    amount = amount % 100;
    let fifties = Math.floor(amount / 50);
    amount = amount % 50;
    let tens = Math.floor(amount / 10);

    console.log("100 Notes:", hundreds);
    console.log("50 Notes:", fifties);
    console.log("10 Notes:", tens);
}
currencyNotes(470);





