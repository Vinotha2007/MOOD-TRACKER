const form = document.getElementById("moodForm");
const moodInput = document.getElementById("mood");
const noteInput = document.getElementById("note");

let entries = JSON.parse(localStorage.getItem("moodEntries")) || [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const mood = parseInt(moodInput.value);
  const note = noteInput.value.trim();
  const date = new Date().toLocaleDateString();

  const entry = { mood, note, date };
  entries.push(entry);

  localStorage.setItem("moodEntries", JSON.stringify(entries));
  alert("Mood saved!");
  moodInput.value = "";
  noteInput.value = "";
  updateChart();
});

function updateChart() {
  const labels = entries.map(e => e.date);
  const data = entries.map(e => e.mood);

  const ctx = document.getElementById("moodChart").getContext("2d");

  if (window.moodChartInstance) window.moodChartInstance.destroy();

  window.moodChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Mood Level",
        data: data,
        backgroundColor: "rgba(90, 103, 216, 0.2)",
        borderColor: "#5a67d8",
        borderWidth: 2,
        tension: 0.3
      }]
    },
    options: {
      scales: {
        y: {
          min: 1,
          max: 5,
          ticks: {
            callback: function(value) {
              const moods = ["😣", "☹️", "😐", "🙂", "😊"];
              return moods[value - 1];
            }
          }
        }
      }
    }
  });
}

updateChart();
