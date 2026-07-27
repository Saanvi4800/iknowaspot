const map = L.map('map').setView([20, 0], 2); // [lat, lng], zoom level

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
  maxZoom: 19,
  noWrap: true
}).addTo(map);
map.setView([20, 0], 3);


function toggleDropdown() {
  const checkboxes = document.getElementById("checkboxes");
  checkboxes.classList.toggle("show");
}


function updateSelection(radioInput) {
  const textContainer = document.getElementById("selected-text");

  textContainer.innerText = radioInput.parentElement.textContent.trim();
  
 
  toggleDropdown();
}

window.onclick = function(event) {
  if (!event.target.matches('.select-box') && !event.target.closest('.multiselect')) {
    const dropdowns = document.getElementsByClassName("dropdown-content");
    for (let i = 0; i < dropdowns.length; i++) {
      dropdowns[i].classList.remove("show");
    }
  }
}
