const faqs = document.querySelectorAll(".faq");
const search = document.getElementById("search");

faqs.forEach(faq => {
  faq.querySelector(".faq-question").addEventListener("click", () => {
    faqs.forEach(item => {
      if (item !== faq) item.classList.remove("active");
    });
    faq.classList.toggle("active");
  });
});

// Search filter
search.addEventListener("keyup", () => {
  const value = search.value.toLowerCase();

  faqs.forEach(faq => {
    const text = faq.querySelector(".faq-question").innerText.toLowerCase();
    faq.style.display = text.includes(value) ? "block" : "none";
  });
});
