const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navList");

menuToggle.addEventListener("click", () => {
  navList.classList.toggle("show");
});

/* contect */

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Get values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let event = document.getElementById("event").value;
  let message = document.getElementById("message").value.trim();

  if(name && email && phone && event && message){
    alert("✅ Thank you " + name + "! Your message has been sent successfully.");
    this.reset(); // Clear form after submit
  } else {
    alert("⚠️ Please fill in all fields.");
  }
});



//carsole

let index = 0;
const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slides img").length;

setInterval(() => {
  index++;
  if (index >= totalSlides) {
    index = 0;
  }
  slides.style.transform = `translateX(${-index * 100}%)`;
}, 2000); // 2 seconds





let slideIndex = 0;
let slides = document.getElementsByClassName("slide");
let dots = document.getElementsByClassName("dot");
let timer;

function showSlides(n) {
  if (n >= slides.length) { slideIndex = 0; }
  if (n < 0) { slideIndex = slides.length - 1; }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex].style.display = "block";
  dots[slideIndex].className += " active";
}

function nextSlide(n) {
  slideIndex += n;
  showSlides(slideIndex);
  resetTimer();
}

function currentSlide(n) {
  slideIndex = n;
  showSlides(slideIndex);
  resetTimer();
}

function autoSlide() {
  slideIndex++;
  showSlides(slideIndex);
}

function resetTimer() {
  clearInterval(timer);
  timer = setInterval(autoSlide, 3000); // Auto slide every 3s
}

// Init
document.querySelector(".prev").addEventListener("click", () => nextSlide(-1));
document.querySelector(".next").addEventListener("click", () => nextSlide(1));
Array.from(dots).forEach((dot, i) => dot.addEventListener("click", () => currentSlide(i)));

showSlides(slideIndex);
timer = setInterval(autoSlide, 3000);


document.querySelectorAll(".booked").forEach(btn => {
  btn.addEventListener("click", function () {
    // Save event data
    localStorage.setItem("eventName", this.dataset.event);
    localStorage.setItem("eventPrice", this.dataset.price);

    // Redirect to form page
    window.location.href = "form.html";
  });
});



