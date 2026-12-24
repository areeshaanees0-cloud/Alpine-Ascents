const checkboxes = document.querySelectorAll(".checklist-item");

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

function updateProgress() {

    let totalTasks = checkboxes.length;
    let completedTasks = document.querySelectorAll(".checklist-item:checked").length;

    let percentage = (completedTasks / totalTasks) * 100;

    progressBar.style.width = percentage + "%";

    progressText.innerText = Math.round(percentage) + "% Completed";
}

checkboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", updateProgress);
});
let visitors = localStorage.getItem("alpineVisitors");

if (visitors === null) {
    visitors = 1;
} else {
    visitors = Number(visitors) + 1;
}

localStorage.setItem("alpineVisitors", visitors);

document.getElementById("visitorCount").innerText = visitors;
function changeMap(place) {
  document.getElementById('mountainMap').src = "https://www.google.com/maps?q=" + place + "&output=embed";
}
function showOrgDetail(name) {
  if (name === 'himalayan' || name === 'The Himalayan Club') {
    alert("The Himalayan Club\n\nIndia\n\nFounded in 1928. It works for the protection of the Himalayas and supports climbers.");
  } else if (name === 'alpine' || name === 'Alpine Club of Pakistan') {
    alert("Alpine Club of Pakistan\n\nIslamabad, Pakistan\n\nPakistan's largest climbing club, organizing expeditions to K2 and Nanga Parbat. Founded in 1974.");
  } else if (name === 'uiaa' || name === 'UIAA') {
    alert("UIAA\n\nSwitzerland\n\nThe world's largest federation of climbing clubs, making safety rules for mountaineering.");
  } else {
    alert(name);
  }
}