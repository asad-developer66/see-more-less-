let isExpanded = false;

function toggleText() {
  let text = document.getElementById("text");
  let button = document.querySelector("button");

  if (isExpanded === false) {
    text.innerText = "JavaScript is a very powerful language used to build dynamic websites. It allows developers to create interactive features like buttons, forms, themes, and much more.";
    button.innerText = "See Less";
    isExpanded = true;
  } else {
    text.innerText = "JavaScript is a very powerful language...";
    button.innerText = "See More";
    isExpanded = false;
  }
}
