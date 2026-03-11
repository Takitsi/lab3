let executeBtn = document.getElementById("Execute");
let sentenceInput = document.getElementById("sentence");
let sentCount = document.getElementById("sent-count");
let wordsDiv = document.getElementById("words");
let countDiv = document.getElementById("count");

function processSentence() {
    let sentence = sentenceInput.value;
   
    let cleanSentence = sentence.replace(/[^\w\s-]/g, "");

    let words = cleanSentence.trim().split(" ").filter(w => w.length > 0);

    sentCount.value = words.length;

    wordsDiv.innerHTML = "";
    words.forEach(word => {
        let span = document.createElement("span");
        span.textContent = word;
        span.style.textDecoration = "underline";
        wordsDiv.appendChild(span);
        wordsDiv.appendChild(document.createTextNode(" "));
    });

    // This show count separately
    countDiv.textContent = "#Words: " + words.length;
}

executeBtn.addEventListener("click", processSentence);

