let dark = document.querySelector("#dark");
let night = document.querySelector("#night");
let weather = document.querySelector("#weather");
let textarea = document.querySelector("#textarea");
let total = document.querySelector("#total h1");
let word = document.querySelector("#word h1");
let sentence = document.querySelector("#sentence h1");
let cer = document.querySelector("#cer");
let exclude_space = document.querySelector("#exclude-space");

// Add transition to logo element
cer.style.transition = "background-color 0.3s ease";

// Dark / Light Mode Toggle
let isDarkMode = false;

dark.addEventListener("click", () => {
  isDarkMode = !isDarkMode;
  
  // Add smooth transition class for better animation
  document.body.style.transition = "all 0.3s ease";
  
  if (isDarkMode) {
    document.body.classList.add("dark");
    textarea.classList.add("classtext");
    cer.style.backgroundColor = "black";
  } else {
    document.body.classList.remove("dark");
    textarea.classList.remove("classtext");
    cer.style.backgroundColor = "white";
  }
});

// Function to count characters
function nmbreChar(textarea, excludeSpace = false) {
  let value = textarea.value;
  return excludeSpace ? value.replace(/\s/g, "") : value;
}

// Main input listener - update on text changes
textarea.addEventListener("input", updateStats);
exclude_space.addEventListener("change", updateStats);

// Add visual feedback on arrow key navigation
textarea.addEventListener("keydown", (e) => {
  // Add visual effect when using arrow keys
  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    textarea.style.transition = "border-color 0.2s ease";
    textarea.style.borderColor = "#d276f9";
    setTimeout(() => {
      textarea.style.borderColor = "";
    }, 200);
  }
});

function updateStats() {
  // Total Characters
  let totalChars = nmbreChar(textarea, exclude_space.checked).length;
  total.textContent = totalChars.toString().padStart(2, "0");

  // Word count
  let arrword = textarea.value.trim().split(/\s+/);
  word.textContent = arrword.filter(el => el.length > 0).length.toString().padStart(2, "0");

  // Sentence count
  let countSentence = (textarea.value.match(/[.!?]/g) || []).length;
  sentence.textContent = countSentence.toString().padStart(2, "0");

  // Character frequency
  let inp = textarea.value;
  let charObj = {};

  for (let char of inp) {
    if (/^[a-zA-Z0-9]$/.test(char)) {
      charObj[char] = (charObj[char] || 0) + 1;
    }
  }

  let lastArt = document.querySelector(".last-art");
  lastArt.innerHTML = "";
  let sorted = Object.entries(charObj).sort((a, b) => b[1] - a[1]);
  let totalFreq = Object.values(charObj).reduce((a, b) => a + b, 0);

  sorted.forEach(([letter, count]) => {
    let percentage = ((count / totalFreq) * 100).toFixed(2);

    let div = document.createElement("div");

    let span_letter = document.createElement("span");
    span_letter.textContent = letter;

    let pourcentage_ligne = document.createElement("div");
    pourcentage_ligne.className = "bar-fill";
    pourcentage_ligne.style.width = percentage + "%";

    let pourcentage_span = document.createElement("span");
    pourcentage_span.className = "bar-percentage";
    pourcentage_span.textContent = percentage + "%";

    div.appendChild(span_letter);
    div.appendChild(pourcentage_ligne);
    div.appendChild(pourcentage_span);
    lastArt.appendChild(div);
  });
}
