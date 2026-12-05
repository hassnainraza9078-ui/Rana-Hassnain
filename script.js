document.addEventListener("DOMContentLoaded", () => {
  // 1. Live Age Calculation (DOB: 4 February 2009)
  const dob = new Date(2009, 1, 4); // Month is 0-indexed (1 = February)
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }

  const liveAgeBadge = document.getElementById("liveAgeBadge");
  const detailAgeText = document.getElementById("detailAgeText");
  const currentYear = document.getElementById("currentYear");

  if (liveAgeBadge) liveAgeBadge.textContent = `${age} Years Old`;
  if (detailAgeText) detailAgeText.textContent = `${age} Years`;
  if (currentYear) currentYear.textContent = today.getFullYear();

  // 2. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 3. Radial Fan-Out Share Animation Widget
  const radialShare = document.getElementById("radialShare");
  const radialTrigger = document.getElementById("radialTrigger");
  const radialCopyBtn = document.getElementById("radialCopyBtn");
  const copyToast = document.getElementById("copyToast");
  const toastText = document.getElementById("toastText");

  if (radialTrigger && radialShare) {
    radialTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = radialShare.classList.toggle("active");
      radialTrigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    document.addEventListener("click", (e) => {
      if (!radialShare.contains(e.target)) {
        radialShare.classList.remove("active");
        radialTrigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (radialCopyBtn && copyToast) {
    radialCopyBtn.addEventListener("click", async () => {
      const shareUrl = window.location.href;
      try {
        await navigator.clipboard.writeText(shareUrl);
      } catch (err) {}

      radialShare.classList.remove("active");
      copyToast.classList.remove("done");
      toastText.textContent = "Copying...";
      copyToast.classList.add("show");

      setTimeout(() => {
        copyToast.classList.add("done");
        toastText.textContent = "Link copied";
      }, 650);

      setTimeout(() => {
        copyToast.classList.remove("show", "done");
      }, 2200);
    });
  }

  // 4. Navbar Copy Gmail Button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = "rhasnain353@gmail.com";
      const labelSpan = copyEmailBtn.querySelector("span");
      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {}
      const originalText = labelSpan.textContent;
      labelSpan.textContent = "Copied!";
      setTimeout(() => {
        labelSpan.textContent = originalText;
      }, 1800);
    });
  }

  // 5. Matric Result Card Modal
  const resultModal = document.getElementById("resultModal");
  const openResultModalBtn = document.getElementById("openResultModalBtn");
  const viewResultHeroBtn = document.getElementById("viewResultHeroBtn");
  const closeResultModalBtn = document.getElementById("closeResultModalBtn");

  const openModal = () => {
    if (resultModal) {
      resultModal.classList.add("open");
      resultModal.setAttribute("aria-hidden", "false");
    }
  };

  const closeModal = () => {
    if (resultModal) {
      resultModal.classList.remove("open");
      resultModal.setAttribute("aria-hidden", "true");
    }
  };

  if (openResultModalBtn) openResultModalBtn.addEventListener("click", openModal);
  if (viewResultHeroBtn) viewResultHeroBtn.addEventListener("click", openModal);
  if (closeResultModalBtn) closeResultModalBtn.addEventListener("click", closeModal);
  if (resultModal) {
    resultModal.addEventListener("click", (e) => {
      if (e.target === resultModal) closeModal();
    });
  }
});
