document.addEventListener("DOMContentLoaded", () => {
  // === GANTI EMAIL & NOMOR WHATSAPP KAMU DI SINI ===
  const emailAddress = "alfiahutasoit8@gmail.com"; // Ganti dengan alamat emailmu
  const whatsappNumber = "6283872766096";   // Format wajib awalan 62
  // =================================================

  const pesanAwal = encodeURIComponent("Halo Alfian, saya melihat website portofolio Anda.");
  const whatsappBtn = document.getElementById("whatsappBtn");

  // Deteksi perangkat: HP langsung buka aplikasi WhatsApp, laptop buka WhatsApp Web / Desktop
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isMobile) {
    whatsappBtn.href = `whatsapp://send?phone=${whatsappNumber}&text=${pesanAwal}`;
  } else {
    whatsappBtn.href = `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${pesanAwal}`;
  }

  // Fitur Salin Email Kontak
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyStatus = document.getElementById("copyStatus");

  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      copyStatus.textContent = `Email disalin: ${emailAddress}`;
      setTimeout(() => {
        copyStatus.textContent = "";
      }, 3000);
    } catch (err) {
      copyStatus.textContent = `Email: ${emailAddress}`;
    }
  });

  // Fitur Filter Kategori Proyek
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || selectedCategory === cardCategory) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
});