let dark = document.querySelector("#btn1");
let textarea = document.querySelector("#input1");
let total = document.querySelector("#box5 h1");
let word = document.querySelector("#box6 h1");
let sentence = document.querySelector("#box7 h1");
let cer = document.querySelector("#box3");
let exclude = document.querySelector("#check1");

let darkMode = false;

dark.onclick = function() {
  if (darkMode == false) {
    darkMode = true;
    document.body.classList.add("dark");
    textarea.classList.add("classtext");
    cer.style.backgroundColor = "black";
  } else {
    darkMode = false;
    document.body.classList.remove("dark");
    textarea.classList.remove("classtext");
    cer.style.backgroundColor = "white";
  }
};

textarea.oninput = updateStats;
exclude.onchange = updateStats;

function updateStats() {
  let text = textarea.value;
  
  if (exclude.checked == true) {
    let newText = "";
    for (let i = 0; i < text.length; i++) {
      if (text[i] != " ") {
        newText = newText + text[i];
      }
    }
    let totalChars = newText.length;
    
    if (totalChars < 10) {
      total.innerHTML = "0" + totalChars;
    } else {
      total.innerHTML = totalChars;
    }
  } else {
    let totalChars = text.length;
    
    if (totalChars < 10) {
      total.innerHTML = "0" + totalChars;
    } else {
      total.innerHTML = totalChars;
    }
  }

  let words = text.split(" ");
  let count = 0;
  for (let i = 0; i < words.length; i++) {
    if (words[i] != "") {
      count = count + 1;
    }
  }
  
  if (count < 10) {
    word.innerHTML = "0" + count;
  } else {
    word.innerHTML = count;
  }

  let sCount = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] == "." || text[i] == "!" || text[i] == "?") {
      sCount = sCount + 1;
    }
  }
  
  if (sCount < 10) {
    sentence.innerHTML = "0" + sCount;
  } else {
    sentence.innerHTML = sCount;
  }

  let letters = {};
  
  for (let i = 0; i < text.length; i++) {
    let ch = text[i];
    let isLetter = false;
    
    if (ch >= "a" && ch <= "z") {
      isLetter = true;
    }
    if (ch >= "A" && ch <= "Z") {
      isLetter = true;
    }
    if (ch >= "0" && ch <= "9") {
      isLetter = true;
    }
    
    if (isLetter == true) {
      if (letters[ch] == undefined) {
        letters[ch] = 1;
      } else {
        letters[ch] = letters[ch] + 1;
      }
    }
  }
  
  let container = document.querySelector(".last-art");
  container.innerHTML = "";
  
  let pairs = [];
  for (let letter in letters) {
    pairs.push([letter, letters[letter]]);
  }
  
  for (let i = 0; i < pairs.length; i++) {
    for (let j = 0; j < pairs.length - 1; j++) {
      if (pairs[j][1] < pairs[j + 1][1]) {
        let t = pairs[j];
        pairs[j] = pairs[j + 1];
        pairs[j + 1] = t;
      }
    }
  }
  
  let totalLetters = 0;
  for (let i = 0; i < pairs.length; i++) {
    totalLetters = totalLetters + pairs[i][1];
  }
  
  for (let i = 0; i < pairs.length; i++) {
    let letter = pairs[i][0];
    let num = pairs[i][1];
    let p = (num / totalLetters) * 100;
    let pStr = p.toFixed(2);
    
    let div = document.createElement("div");
    let s1 = document.createElement("span");
    s1.innerHTML = letter;
    
    let bar = document.createElement("div");
    bar.className = "bar";
    bar.style.width = pStr + "%";
    
    let s2 = document.createElement("span");
    s2.className = "s2";
    s2.innerHTML = pStr + "%";
    
    div.appendChild(s1);
    div.appendChild(bar);
    div.appendChild(s2);
    container.appendChild(div);
  }
}
