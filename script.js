// chapter-31-34

// question 1

let now1 = new Date();
console.log(now1);

// question 2

let month = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];
console.log("Current Month: " + month[now1.getMonth()]);

// question 3

let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
console.log("Today is " + days[now1.getDay()]);

// question 4

let dayIndex = now1.getDay();
if (dayIndex === 0 || dayIndex === 6) {
    console.log("It's Fun day");
} else {
    console.log("wrong day");
}

// question 5

let new1 = new Date();
let dateOfMonth = new1.getDate();

if (dateOfMonth < 16) {
    console.log("First fifteen days of the month");
} else {
    console.log("Last days of the month");
}

// question 6

let currentDate = new Date();
let elapsedMs = currentDate.getTime();
let elapsedMinutes = elapsedMs / (1000 * 60);

console.log("Current Date: " + currentDate);
console.log("Elapsed milliseconds since January 1, 1970: " + elapsedMs);
console.log("Elapsed minutes since January 1, 1970: " + elapsedMinutes);

// question 7

let currentTime = new Date();
let hours = currentTime.getHours();

if (hours < 12) {
    console.log("Its AM");
} else {
    console.log("its PM");
}

// question 8

let laterDate = new Date(2020, 11, 31);
console.log("Later date: " + laterDate);

// question 9

let ramadanStart = new Date(2015, 5, 18);
let currentDateQ9 = new Date();
let daysPassed = Math.floor(
    (currentDateQ9 - ramadanStart) / (1000 * 60 * 60 * 24),
);
console.log(daysPassed + " days have passed since 1st Ramadan, 2015");

// question 10

let refDate = new Date("Sat Dec 05 2015 22:50:16 GMT+0500");
let startOf2015 = new Date("Jan 01 2015 00:00:00 GMT+0500");
let secondsElapsed = Math.floor((refDate - startOf2015) / 1000);
console.log(
    "On reference date " +
    refDate +
    ", " +
    secondsElapsed +
    " seconds had passed since beginning of 2015",
);

// question 11

let dateQ11 = new Date();
console.log("current date: " + dateQ11);
let currentHour = dateQ11.getHours();
dateQ11.setHours(currentHour - 1);
console.log("1 hour ago, it was " + dateQ11);
