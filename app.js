document.addEventListener("DOMContentLoaded", () => {
  // Interactive Before / After comparison sliders
  document.querySelectorAll(".ba-slider").forEach((slider) => {
    const range = slider.querySelector(".ba-range");
    if (!range) return;
    const sync = () => {
      slider.style.setProperty("--pos", `${range.value}%`);
    };
    range.addEventListener("input", sync);
    sync();
  });

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((openItem) => {
        openItem.classList.remove("open");
        const openBtn = openItem.querySelector(".faq-q");
        if (openBtn) openBtn.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Prefill treatment select when jumping to booking
  document.querySelectorAll("[data-select-service]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const select = document.getElementById("booking-service");
      if (select) select.value = trigger.getAttribute("data-select-service");
    });
  });

  // Booking form feedback
  const form = document.getElementById("booking-form");
  const feedback = document.getElementById("form-feedback");
  if (form && feedback) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("booking-name")?.value || "").trim();
      const service = document.getElementById("booking-service")?.value || "مشاوره تخصصی";
      feedback.textContent = `${name || "مراجع گرامی"}، درخواست نوبت شما برای «${service}» در کلینیک سپهر ثبت شد. پذیرش کلینیک تا ۳۰ دقیقه آینده برای هماهنگی ساعت دقیق با شما تماس می‌گیرد.`;
      feedback.classList.add("show");
      form.reset();
    });
  }
});
