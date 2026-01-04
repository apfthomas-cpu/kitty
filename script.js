const video = document.getElementById("introVideo");
const signup = document.getElementById("signup-container");

video.addEventListener("ended", () => {
  document.getElementById("video-container").style.display = "none";
  signup.classList.add("active");
});
