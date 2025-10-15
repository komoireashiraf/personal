// Handle CV download (download CV click handler)
document.getElementById("downloadCV").addEventListener("click", function (e) {
  e.preventDefault();
  window.location.href = "Ashiraf_Komoire_CV.pdf";
});

// Simple click handler for the floating bot button (you can wire this to a chat widget)
const chatFab = document.querySelector(".chat-fab");
if (chatFab) {
  chatFab.addEventListener("click", () => {
    alert("Chat widget coming soon!");
  });
}