// Palindrome Logic - Author: J. Johnson II
const palForm = document.getElementById("palForm");
const userText = document.getElementById("userText");
const resultBox = document.getElementById("resultBox");
const continueBox = document.getElementById("continueBox");

palForm.onsubmit = function(event) {
    event.preventDefault();
    let text = userText.value;
    let cleanText = text.split(" ").join("").toLowerCase();
    let reversed = cleanText.split("").reverse().join("");
    if (cleanText === reversed) {
        resultBox.innerHTML = `"${text}" is a palindrome!`;
    } else {
        resultBox.innerHTML = `"${text}" is not a palindrome.`;
    }
    continueBox.innerHTML = `
        <br>
        <button id="yesBtn">Try Again</button>
        <button id="noBtn">Finish</button>
    `;
    document.getElementById("yesBtn").onclick = function() {
        userText.value = "";
        resultBox.innerHTML = "Enter another text.";
        continueBox.innerHTML = "";
    }
    document.getElementById("noBtn").onclick = function() {
        resultBox.innerHTML = "Thanks for using the palindrome checker!";
        palForm.style.display = "none";
        continueBox.innerHTML = "";
    }
};
