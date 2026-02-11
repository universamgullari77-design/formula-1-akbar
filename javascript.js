const btn = document.getElementById("toggleMode");
const body = document.body;

btn.onclick = () => {
  body.classList.toggle("light");
  body.classList.toggle("dark");

  btn.textContent = body.classList.contains("dark")
    ? "🌙 Dark"
    : "☀️ Light";
};
