const title = document.getElementById("page-title");
const eventTitle = document.getElementById("event-title");
const eventCopy = document.getElementById("event-copy");
const eventTag = document.getElementById("event-tag");
const bias = document.getElementById("bias");
const biasNote = document.getElementById("bias-note");

const views = {
  overview: "Overview",
  scanner: "Market scanner",
  agents: "AI agents",
  signals: "Signal journal",
  risk: "Risk laboratory"
};

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    title.textContent = views[button.dataset.view];
    eventTitle.textContent = views[button.dataset.view] + " selected";
    eventCopy.textContent = "This section is part of the interface foundation. Its analysis workflow will be added in the next build stage.";
    eventTag.textContent = "FOUNDATION";
  });
});

document.getElementById("scan-button").addEventListener("click", () => {
  bias.textContent = "WAIT";
  biasNote.textContent = "Demo agents disagree — no signal";
  eventTitle.textContent = "Demo analysis completed";
  eventCopy.textContent = "Trend Agent: mixed structure. Momentum Agent: neutral strength. Risk Agent: insufficient confirmation. Consensus Agent: WAIT. This is a fixed demonstration, not a live market prediction.";
  eventTag.textContent = "DEMO RESULT";
});
