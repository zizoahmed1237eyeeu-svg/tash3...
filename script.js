// زر رسالة الترحيب
var welcomeBtn = document.getElementById("welcomeBtn");
var welcomeBox = document.getElementById("welcomeBox");

welcomeBtn.addEventListener("click", function () {
  welcomeBox.hidden = false;
  welcomeBox.textContent = "مرحباً بكم في صفحتي";
});

// زر تغيير لون الخلفية (فاتح / داكن)
var themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
// زر رسالة الترحيب: كل ضغطة بتضيف رسالة جديدة
var welcomeBtn = document.getElementById("welcomeBtn");
var welcomeBox = document.getElementById("welcomeBox");
var count = 0;

welcomeBtn.addEventListener("click", function () {
  count++;
  var msg = document.createElement("div");
  msg.className = "welcome-box";
  msg.textContent = "مرحباً بكم في صفحتي (" + count + ")";
  welcomeBox.appendChild(msg);
});

// زر تغيير لون الخلفية (فاتح / داكن)
var themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});