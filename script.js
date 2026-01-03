const today = new Date();

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const currentDay = days[today.getDay()];
const currentDate = today.getDate();
const currentMonth = months[today.getMonth()];
const currentYear = today.getFullYear();

document.getElementById("day").textContent = "Day: " + currentDay;
document.getElementById("date").textContent = "Date: " + currentDate;
document.getElementById("month").textContent = "Month: " + currentMonth;
document.getElementById("year").textContent = "Year: " + currentYear;