// External JavaScript for Railway Safety Awareness Website

// FEATURE 1: Safety Tip Changer (Home Page - DOM Manipulation)
var tips = [
  "Always use the foot overbridge or subway to cross railway tracks.",
  "Stay behind the yellow line until the train stops completely.",
  "Never board or get down from a moving train.",
  "Overhead wires carry 25,000 volts. Never climb on a train roof.",
  "Save helpline numbers 139 (Rail Madad) and 112 in your phone."
];
var tipIndex = 0;

function showNextTip() {
  tipIndex = tipIndex + 1;
  if (tipIndex >= tips.length) {
    tipIndex = 0;
  }
  document.getElementById("tipText").innerText = tips[tipIndex];
}

// FEATURE 2: Safe Journey Checklist Counter (Rules Page - DOM Manipulation)
function updateChecklist() {
  var checkboxes = document.getElementsByClassName("check-item");
  var count = 0;
  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      count = count + 1;
    }
  }
  var msg = count + " of " + checkboxes.length + " safety checks completed.";
  if (count === checkboxes.length) {
    msg = msg + " You are ready for a safe journey!";
  }
  document.getElementById("checkStatus").innerText = msg;
}

// FEATURE 3: Load Rules from XML File (Rules Page - XML DOM Parsing)
function loadXMLRules() {
  fetch("safety.xml")
    .then(function(response) { return response.text(); })
    .then(function(xmlText) {
      var parser = new DOMParser();
      var xmlDoc = parser.parseFromString(xmlText, "text/xml");
      var rules = xmlDoc.getElementsByTagName("rule");
      var output = "<ul class='simple-list'>";
      for (var i = 0; i < rules.length; i++) {
        var title = rules[i].getElementsByTagName("title")[0].textContent;
        var detail = rules[i].getElementsByTagName("detail")[0].textContent;
        output += "<li><b>" + title + ":</b> " + detail + "</li>";
      }
      output += "</ul>";
      document.getElementById("xmlOutput").innerHTML = output;
    })
    .catch(function() {
      document.getElementById("xmlOutput").innerText =
        "Open with VS Code Live Server to load safety.xml dynamically.";
    });
}

// FEATURE 4: Sign Meaning Viewer (Signs Page - DOM Manipulation)
function showSignMeaning(name, meaning) {
  var box = document.getElementById("signDetails");
  box.innerHTML = "<h3>" + name + "</h3><p>" + meaning + "</p>";
}

// FEATURE 5: Awareness Quiz Score Calculator (Quiz Page)
function checkQuiz() {
  var score = 0;
  var answers = ["b", "a", "b", "c", "a"]; // Correct options for Q1 to Q5

  for (var i = 1; i <= 5; i++) {
    var selected = document.querySelector('input[name="q' + i + '"]:checked');
    if (selected && selected.value === answers[i - 1]) {
      score = score + 1;
    }
  }

  var resultText = "Your Score: " + score + " / 5. ";
  if (score >= 4) {
    resultText += "Great job! You are a safety-aware passenger.";
  } else {
    resultText += "Please read the Safety Rules page and try again.";
  }
  document.getElementById("quizResult").innerText = resultText;
}

// FEATURE 6: Contact Form Validation (Contact Page)
function validateForm() {
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var mobile = document.getElementById("mobile").value.trim();
  var message = document.getElementById("message").value.trim();
  var msgBox = document.getElementById("formMsg");

  if (name === "" || name.length < 3) {
    msgBox.className = "error";
    msgBox.innerText = "Please enter your full name (at least 3 letters).";
    return false;
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    msgBox.className = "error";
    msgBox.innerText = "Please enter a valid email address.";
    return false;
  }
  if (mobile.length !== 10 || isNaN(mobile)) {
    msgBox.className = "error";
    msgBox.innerText = "Please enter a valid 10-digit mobile number.";
    return false;
  }
  if (message.length < 10) {
    msgBox.className = "error";
    msgBox.innerText = "Please write a message of at least 10 characters.";
    return false;
  }

  msgBox.className = "success";
  msgBox.innerText = "Thank you, " + name + "! Your feedback has been submitted.";
  return false; // Prevents page reload so user can see confirmation
}
