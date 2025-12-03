// Show detailed info about Microglia or Astrocyte Analogy
function showMicrogliaInfo() {
  document.getElementById('popup-title').textContent = "Microglia: Cell Structure & Function";
  document.getElementById('popup-desc').textContent =
    "Microglia are immune cells of the brain and spinal cord. They are small, spider-like, and mobile. They constantly 'check' synapses for integrity and can change state to fight pathogens and clean up cellular debris.";
  document.getElementById('popup-modal').style.display = 'block';
}

function showAstrocyteInfo() {
  document.getElementById('popup-title').textContent = "Astrocyte Analogy: Cactus";
  document.getElementById('popup-desc').textContent =
    "This cactus model illustrates the parts of an astrocyte cell: the center is the cell body (soma), surrounded by extensions (endfeet), with cloud-like regions representing supportive functions.";
  document.getElementById('popup-modal').style.display = 'block';
}

function closePopup() {
  document.getElementById('popup-modal').style.display = 'none';
}

// Close popup when clicking outside the modal
window.onclick = function(event) {
  var modal = document.getElementById('popup-modal');
  if (event.target == modal) {
    closePopup(); 
  }
};