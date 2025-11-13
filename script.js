// Modal Logic
const modal = document.getElementById("applyModal");
const openBtns = [
  document.getElementById("applyBtn"),
  document.getElementById("applyBtnHero"),
  document.getElementById("applyBtnCTA")
];
const closeBtn = document.querySelector(".close");

openBtns.forEach(btn => {
  if (btn) btn.addEventListener("click", () => modal.style.display = "block");
});

closeBtn.addEventListener("click", () => modal.style.display = "none");

window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

// 📨 FormSpark Integration
const form = document.getElementById("cryptxForm");
const successMsg = document.getElementById("formSuccess");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const jsonData = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://submit-form.com/eLWWWyxn2", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Authorization": "Bearer form_v1_GqOJaK5XEM2kYI0tdGtCZFCW"
        },
        body: JSON.stringify(jsonData)
      });

      if (response.ok) {
        form.reset();
        if (successMsg) successMsg.style.display = "block";
      } else {
        alert("⚠️ There was an issue submitting your application. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("⚠️ Network error. Please check your connection.");
    }
  });
}
