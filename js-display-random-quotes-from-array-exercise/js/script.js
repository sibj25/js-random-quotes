"use strict";

const quotes = [
  { quote: "Køb en snickers, de smager godt" },
  { quote: "Lad være med at blive kørt over, det er ikke sjovt" },
  { quote: "En fugl uden vinger er stadig en fugl, bare uden vinger" },
  { quote: "Lad være med at smaske, det er FUCKING irriterende" },
  { quote: "Pas på når du er ude og flyve, de styrter nogle gange" },
  { quote: "Jeg kan ikke finde på flere quotes, jeg er ikke ghandi" },
];

const classQuotes = document.getElementById("quotes");
const showQuotesBtn = document.getElementById("displayQuoteBtn");

showQuotesBtn.addEventListener("click", () => {
  classQuotes.innerText = getRandomQuote();
});

function getRandomQuote() {
  if (quotes.length == 0) {
    return "*'No quotes available'*";
  }
  return quotes[Math.floor(Math.random() * quotes.length)].quote;
}

/* Alternative shorter version:
document.getElementById("displayQuoteBtn").addEventListener("click", () => {
  classQuotes.innerText = quotes[Math.floor(Math.random() * quotes.length)].quote;
});
*/






// console.log(Math.random());
