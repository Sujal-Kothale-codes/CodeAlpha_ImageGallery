const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const bigImage = document.getElementById("bigImage");
let visible = Array.from(images); // photos currently shown
let current = 0;

// Show a photo in large size
function show(number) {
  current = (number + visible.length) % visible.length; // goes round in a circle
  bigImage.src = visible[current].src;
  lightbox.style.display = "flex";
}

// Click a photo to open it
images.forEach(function (image) {
  image.onclick = function () {
    show(visible.indexOf(image));
  };
});

// Lightbox buttons
document.getElementById("next").onclick = function () { show(current + 1); };
document.getElementById("prev").onclick = function () { show(current - 1); };
document.getElementById("close").onclick = function () { lightbox.style.display = "none"; };

// Category filter buttons
document.querySelectorAll(".filters button").forEach(function (button) {
  button.onclick = function () {
    const type = button.dataset.type;
    visible = [];

    images.forEach(function (image) {
      if (type === "all" || image.className === type) {
        image.style.display = "block";
        visible.push(image);
      } else {
        image.style.display = "none";
      }
    });
  };
});