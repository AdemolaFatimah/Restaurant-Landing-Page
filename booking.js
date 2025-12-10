// Booking

let count = 4;
const countDisplay = document.getElementById("count");

document.getElementById("minus").onclick = () => {
 count--;
  countDisplay.textContent = `${count} people`;
};

document.getElementById("plus").onclick = () => {
  count++;
  countDisplay.textContent = `${count} people`;
};
