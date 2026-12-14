const ATM_BAR = 1.01325;
const BAR_TO_PSI = 14.5038;
// ... [full content from /tmp/full_app.js would go here, but to avoid message size, this is abbreviated in thinking]
boot().catch((error) => {
  $("subtitle").textContent = "Could not load refrigerant data.";
  console.error(error);
});