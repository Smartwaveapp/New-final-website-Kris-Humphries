export function setCurrentYear(elementId = "current-year") {
  const target = document.getElementById(elementId);
  if (target) {
    target.textContent = new Date().getFullYear();
  }
}
