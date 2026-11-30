function welcome() {
  alert("مرحباً بك في التقرير البحثي الخاص بالطالبة هيام هاني");
}

var isDark = false;
function changeColor() {
  var page = document.getElementById("page");
  var content = document.getElementById("content");

  if (isDark == false) {
    page.style.backgroundColor = "#222222";
    content.style.backgroundColor = "#333333";
    content.style.color = "#ffffff";
    isDark = true;
  } else {
    page.style.backgroundColor = "#f0f0f0";
    content.style.backgroundColor = "white";
    content.style.color = "#000000";
    isDark = false;
  }
}
