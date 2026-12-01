/********* create variables *********/
// useful variables might be: the cost
//  per day, the number of days selected,
//  and elements on the screen that will
// be clicked or will need to be modified.

// Do any of these variables need to be
// initialized when the page is loaded?

// When do they need to be reset or updated?
const HALF_DAY_RATE = 20;
const FULL_DAY_RATE = 35;

let dailyRate = FULL_DAY_RATE;
let numDaysSel = 0;
let totalCost = 0;

let monday = document.getElementById("monday");
let tuesday = document.getElementById("tuesday");
let wednesday = document.getElementById("wednesday");
let thursday = document.getElementById("thursday");
let friday = document.getElementById("friday");

let full = document.getElementById("full");
let half = document.getElementById("half");

let calculatedCost = document.getElementById("calculated-cost");
let clearButton = document.getElementById("clear-button");

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply
//  the "clicked" class to that element, and update
//  any other relevant variables. Then, we can
// recalculate the total cost.
monday.addEventListener("click", mondayClicked);
tuesday.addEventListener("click", tuesdayClicked);
wednesday.addEventListener("click", wednesdayClicked);
thursday.addEventListener("click", thursdayClicked);
friday.addEventListener("click", fridayClicked);

function mondayClicked() {
  if (monday.classList.contains("clicked")) {
    monday.classList.remove("clicked");
    numDaysSel -= 1;
  } else {
    monday.classList.add("clicked");
    numDaysSel += 1;
  }

  recalculateCost();
}
function tuesdayClicked() {
  if (tuesday.classList.contains("clicked")) {
    tuesday.classList.remove("clicked");
    numDaysSel -= 1;
  } else {
    tuesday.classList.add("clicked");
    numDaysSel += 1;
  }

  recalculateCost();
}
function wednesdayClicked() {
  if (wednesday.classList.contains("clicked")) {
    wednesday.classList.remove("clicked");
    numDaysSel -= 1;
  } else {
    wednesday.classList.add("clicked");
    numDaysSel += 1;
  }

  recalculateCost();
}
function thursdayClicked() {
  if (thursday.classList.contains("clicked")) {
    thursday.classList.remove("clicked");
    numDaysSel -= 1;
  } else {
    thursday.classList.add("clicked");
    numDaysSel += 1;
  }

  recalculateCost();
}
function fridayClicked() {
  if (friday.classList.contains("clicked")) {
    friday.classList.remove("clicked");
    numDaysSel -= 1;
  } else {
    friday.classList.add("clicked");
    numDaysSel += 1;
  }

  recalculateCost();
}

function recalculateCost() {
  totalCost = dailyRate * numDaysSel;
  calculate();
}

// added challenge: don't update the dayCounter if
// the same day is clicked more than once.
// hint: .classList.contains() might be helpful here!

/********* clear days *********/
// when the clear-button is clicked,
//  the "clicked" class is removed
// from all days, any other relevant
//  variables are reset, and the
//  calculated cost is set to 0.

clearButton.addEventListener("click", reset);

function reset() {
  monday.classList.remove("clicked");
  tuesday.classList.remove("clicked");
  wednesday.classList.remove("clicked");
  thursday.classList.remove("clicked");
  friday.classList.remove("clicked");
  numDaysSel = 0;

  full.classList.add("clicked");
  half.classList.remove("clicked");
  dailyRate = FULL_DAY_RATE;

  recalculateCost();
}

/********* change rate *********/
// when the half-day button is clicked, \
// set the daily rate to $20, add the
// "clicked" class to the "half" element,
//  remove it from the "full" element,
//  and recalculate the total cost.

half.addEventListener("click", halfButton);

function halfButton() {
  dailyRate = HALF_DAY_RATE;
  half.classList.add("clicked");
  full.classList.remove("clicked");
  recalculateCost();
}
// when the full-day button is clicked,
// the daily rate is set back to $35,
// the clicked class is added to "full"
// and removed from "half",
// and the total cost is recalculated.

full.addEventListener("click", fullButton);

function fullButton() {
  dailyRate = FULL_DAY_RATE;
  full.classList.add("clicked");
  half.classList.remove("clicked");
  recalculateCost();
}

/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value
//why????? dont we already do that in recalculate????

function calculate() {
  calculatedCost.innerHTML = totalCost;
}
