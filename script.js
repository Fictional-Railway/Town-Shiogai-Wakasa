document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".global-nav a");
  const sections = document.querySelectorAll("main .section");

  const sectionMargin = 200;

  window.addEventListener("scroll", () => {
    let currentId = "";
    sections.forEach(section => {
      const top = section.offsetTop - sectionMargin;
      if (window.pageYOffset >= top) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".global-nav a");
  const sections = document.querySelectorAll("main .section");
  const hamburger = document.getElementById("hamburger");
  const globalNav = document.getElementById("global-nav");

  const sectionMargin = 200;

  // スクロールでナビリンクのアクティブ切替
  window.addEventListener("scroll", () => {
    let currentId = "";
    sections.forEach(section => {
      const top = section.offsetTop - sectionMargin;
      if (window.pageYOffset >= top) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });

  // ハンバーガーメニュー開閉
  hamburger.addEventListener("click", () => {
    globalNav.classList.toggle("open");
  });

  // メニューリンククリックで閉じる（モバイル時）
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      globalNav.classList.remove("open");
    });
  });
});

// ===== 緊急速報の閉じるボタン =====
document.getElementById("alert-close").addEventListener("click", () => {
  document.getElementById("alert-box").style.display = "none";
});

// ===== 防災行政無線ボタン =====
document.getElementById("pa-button").addEventListener("click", () => {
  alert("【防災行政無線・最新】\n現在、避難を要する情報はありません。");
});

// ===== キーワードクリック動作 =====
document.querySelectorAll(".kw-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    alert(`キーワード検索：${chip.textContent}`);
  });
});
