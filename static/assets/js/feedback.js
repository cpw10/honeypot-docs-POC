//set up listeners for both feedback forms
feedbackFormMain = document.getElementById("feedbackForm");
locMain = "";
yesButtonMain = document.getElementById("yes" + locMain);
noButtonMain = document.getElementById("no" + locMain);
textareaInputMain = document.getElementById("textBox" + locMain);

feedbackFormToc = document.getElementById("feedbackForm-toc");
console.log(feedbackFormToc);
locToc = "-toc";
yesButtonToc = document.getElementById("yes" + locToc);
noButtonToc = document.getElementById("no" + locToc);
textareaInputToc = document.getElementById("textBox" + locToc);

document.addEventListener("DOMContentLoaded", setupEventListeners);

function setupEventListeners() {
  yesButtonMain.addEventListener("click", onYesClick);
  noButtonMain.addEventListener("click", onNoClick);
  textareaInputMain.addEventListener("input", clearErrorMsg);
  feedbackFormMain.addEventListener("submit", submitFeedbackForm);

  yesButtonToc.addEventListener("click", onYesClick);
  noButtonToc.addEventListener("click", onNoClick);
  textareaInputToc.addEventListener("input", clearErrorMsg);
  feedbackFormToc.addEventListener("submit", submitFeedbackForm);
}

function setFormFields(targetId) {
  // Set form fields depending on form name
  if (targetId.includes("-toc")) {
    loc = locToc;
  } else {
    loc = locMain;
  }

  isHelpful = document.getElementById("feedbackHelpful" + loc);
  textareaInput = document.getElementById("textBox" + loc);
  smileyIcon = document.getElementById("smiley" + loc);
  console.log(smileyIcon);
  frownyIcon = document.getElementById("frowny" + loc);
  errMsg = document.getElementById("errMsg" + loc);
  feedbackBox = document.getElementById("textFeedback" + loc);
  textLabel = document.getElementById("label" + loc);
  thankYou = document.getElementById("thankyou" + loc);
  submitSpan = document.getElementById("submitSpan" + loc);
}

function onYesClick(event) {
  event.preventDefault();

  console.log("yes " + event.target.id);
  setFormFields(event.target.id);

  clearErrorMsg();

  if (smileyIcon.src.match("smiley.svg")) {
    smileyIcon.src = "/images/smileyFilled.svg";
    frownyIcon.src = "/images/smileyFrown.svg"; // reset frown icon
    isHelpful.value = "yes";
    if (feedbackBox.classList.contains("hidden")) {
      feedbackBox.classList.remove("hidden");
    }
    textareaInput.placeholder = "Great! Any way we can improve?";
  } else {
    //smileyIcon.src = "/images/smiley.svg";
    //isHelpful.value = "";
  }
}

function onNoClick(event) {
  event.preventDefault();

  console.log("no " + event.target.id);
  setFormFields(event.target.id);

  clearErrorMsg();

  if (frownyIcon.src.match("smileyFrown.svg")) {
    frownyIcon.src = "/images/smileyFrownFilled.svg";
    smileyIcon.src = "/images/smiley.svg"; // reset smiley icon
    isHelpful.value = "no";
    if (feedbackBox.classList.contains("hidden")) {
      feedbackBox.classList.remove("hidden");
    }
    textareaInput.placeholder = "Oh, no! How can we improve?";
  } else {
    //frownyIcon.src = "/images/smileyFrown.svg";
    //isHelpful.value = "";
  }
}

function submitFeedbackForm(event) {
  event.preventDefault();

  console.log("submit " + event.target.id);
  setFormFields(event.target.id);

  if (isHelpful.value === "") {
    return createMissingHelpfulError();
  }

  postData("https://formspree.io/f/xeqnayvl", {
    name: "feedbackForm",
    found: isHelpful.value,
    feedback: textareaInput.value,
    pageURL: encodeURI(window.location.href),
  })
    .then(function (response) {
      if (response && !response.ok) {
        throw Error(`Error: ${response.status} - ${response.statusText}`);
      }

      // if someone hits submit button multiple times quickly
      // we may call get multiple events. If we're already displaying
      // the thank you message, just return.
      if (thankYou) {
        return;
      }

      // add success message to DOM
      tag = document.createElement("div");
      tag.setAttribute("id", "thankyou" + loc);
      text = document.createTextNode("Thank you for your feedback!");
      tag.appendChild(text);
      tag.classList.add("showSuccessMsg");

      feedbackBox.appendChild(tag);

      // Hide input box & submit button
      textareaInput.classList.add("hideBlock");
      textLabel.classList.add("hideBlock");
      submitSpan.classList.add("hideBlock");

      feedbackForm.reset();
    })
    .catch(function (error) {
      createFormSubmitError();

      // write error out to console in case Support needs to debug
      console.log(error);
    });
}

function createFormSubmitError() {
  // if text already exists, delete it along with any other children
  while (errMsg.firstChild) {
    errMsg.removeChild(errMsg.firstChild);
  }

  text = document.createTextNode(
    "An error occurred sending your feedback. If this continues, please contact "
  );
  a = document.createElement("a");
  link = document.createTextNode("support@honeypot.io");
  a.appendChild(link);
  a.href = "mailto:support@honeypot.io";
  a.setAttribute("id", "supportEmail");
  a.classList.add("errMsg");
  errMsg.appendChild(text);
  errMsg.append(a);
  errMsg.append(".");
}

function createMissingHelpfulError() {
  // if there is already error message present
  // remove all children except the text node
  while (errMsg.childNodes.length > 1) {
    errMsg.removeChild(errMsg.lastChild);
  }

  missingHelpfulMsg = "Please select Yes or No.";
  // if we have a textNode already, just change the message
  if (errMsg.firstChild) {
    errMsg.firstChild.nodeValue = missingHelpfulMsg;
    return;
  }

  // otherwise, create the text node
  text = document.createTextNode(missingHelpfulMsg);
  errMsg.appendChild(text);
}

function clearErrorMsg() {
  // if text already exists, delete it along with any other children
  while (errMsg.firstChild) {
    errMsg.removeChild(errMsg.firstChild);
  }
}
async function postData(url = "", data = {}) {
  const response = await fetch(url, {
    method: "POST",
    cache: "no-cache",
    headers: {
      "Content-Type": "application/json",
    },
    referrerPolicy: "no-referrer",
    body: JSON.stringify(data),
  });
  return response;
}
