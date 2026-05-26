// TaskFlow AI - Interactive Kanban
console.log("TaskFlow AI initialized");

// Drag simulation - click to cycle columns
document.querySelectorAll('.task-card').forEach(card => {
  card.addEventListener('click', () => {
    card.style.transform = 'scale(1.02)';
    setTimeout(() => card.style.transform = '', 200);
  });
});

// AI insights rotation
const insights = [
  "Sprint velocity is 15% higher than last week. Consider adding the auth refactor task.",
  "Based on current pace, Sprint 24 will complete 89% of planned work.",
  "Team member DS has 3 high-priority tasks. Consider redistributing load.",
  "API rate limiting task is blocking 2 other features. Prioritize it.",
  "Average PR review time decreased by 22% this sprint."
];
let insightIdx = 0;
setInterval(() => {
  insightIdx = (insightIdx + 1) % insights.length;
  const el = document.querySelector('.ai-msg');
  if (el) { el.style.opacity = '0'; setTimeout(() => { el.textContent = insights[insightIdx]; el.style.opacity = '1'; }, 300); }
}, 8000);
