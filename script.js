function showDateTime() {
    var now = new Date();
    document.write("Current Date & Time: " + now + "<br><br>");
}
showDateTime();



function greetUser(firstName, lastName) {
    document.write("Hello, " + firstName + " " + lastName + "!<br><br>");
}

var first = prompt("Enter your first name:");
var last = prompt("Enter your last name:");
greetUser(first, last);



function addNumbers(num1, num2) {
    return num1 + num2;
}

var n1 = parseInt(prompt("Enter first number:"));
var n2 = parseInt(prompt("Enter second number:"));
document.write("Sum: " + addNumbers(n1, n2) + "<br><br>");


function calculator(num1, num2, operator) {
    if (operator === "+") return num1 + num2;
    if (operator === "-") return num1 - num2;
    if (operator === "*") return num1 * num2;
    if (operator === "/") return num1 / num2;
    return "Invalid Operator";
}

var num1 = parseFloat(prompt("Enter first number:"));
var num2 = parseFloat(prompt("Enter second number:"));
var op = prompt("Enter operator (+, -, *, /):");

document.write("Result: " + calculator(num1, num2, op) + "<br><br>");


function square(num) {
    return num * num;
}

var sqNum = parseInt(prompt("Enter a number to square:"));
document.write("Square: " + square(sqNum) + "<br><br>");



function factorial(num) {
    var fact = 1;
    for (var i = 1; i <= num; i++) {
        fact *= i;
    }
    return fact;
}

var factNum = parseInt(prompt("Enter a number for factorial:"));
document.write("Factorial: " + factorial(factNum) + "<br><br>");


function counting(start, end) {
    for (var i = start; i <= end; i++) {
        document.write(i + " ");
    }
    document.write("<br><br>");
}

var startNum = parseInt(prompt("Enter start number:"));
var endNum = parseInt(prompt("Enter end number:"));
counting(startNum, endNum);


function calculateHypotenuse(base, perpendicular) {

    function calculateSquare(num) {
        return num * num;
    }

    var hypotenuse = Math.sqrt(
        calculateSquare(base) + calculateSquare(perpendicular)
    );

    document.write("Hypotenuse: " + hypotenuse + "<br><br>");
}

var base = parseFloat(prompt("Enter base:"));
var perpendicular = parseFloat(prompt("Enter perpendicular:"));

calculateHypotenuse(base, perpendicular);


function areaRectangle(width, height) {
    return width * height;
}

document.write(
    "Area (values): " + areaRectangle(5, 10) + "<br><br>"
);


var w = 7;
var h = 4;

document.write(
    "Area (variables): " + areaRectangle(w, h) + "<br><br>"
);


function isPalindrome(str) {
    var reversed = str.split("").reverse().join("");
    return str === reversed;
}

var word = prompt("Enter a word:");
document.write(
    "Is Palindrome: " + isPalindrome(word) + "<br><br>"
);



function titleCase(str) {
    var words = str.split(" ");
    for (var i = 0; i < words.length; i++) {
        words[i] =
            words[i].charAt(0).toUpperCase() +
            words[i].slice(1);
    }
    return words.join(" ");
}

var text = "the quick brown fox";
document.write(
    "Title Case: " + titleCase(text) + "<br><br>"
);


function longestWord(str) {
    var words = str.split(" ");
    var longest = words[0];

    for (var i = 1; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}

var sentence = "Web Development Tutorial";
document.write(
    "Longest Word: " + longestWord(sentence) + "<br>"
);


function countLetter(str, letter) {
    var count = 0;

    for (var i = 0; i < str.length; i++) {
        if (str[i] === letter) {
            count++;
        }
    }
    return count;
}


var text = "JSResourceS.com";
var char = "o";

document.write(
    "Occurrences of '" + char + "': " +
    countLetter(text, char)
);


function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;
    document.write(
        "The circumference is " + circumference.toFixed(2) + "<br>"
    );
}


function calcArea(radius) {
    var area = Math.PI * radius * radius;
    document.write(
        "The area is " + area.toFixed(2) + "<br>"
    );
}

var r = parseFloat(prompt("Enter radius of the circle:"));


calcCircumference(r);
calcArea(r);
