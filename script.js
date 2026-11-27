
/* =========================
   トップページの画像スライダー
========================= */

const slider = document.querySelector(".slider");
const track = document.querySelector(".slider-track");
const dots = document.querySelectorAll(".dot");

// トップページにスライダーがあるときだけ実行
if (slider && track && track.children.length > 0) {

  const originalSlides = Array.from(track.children);

  // 最後と最初の画像を複製
  const firstClone = originalSlides[0].cloneNode(true);
  const lastClone = originalSlides[originalSlides.length - 1].cloneNode(true);

  track.appendChild(firstClone);
  track.insertBefore(lastClone, track.firstChild);

  const slides = Array.from(track.children);

  let current = 1;

  // スライドの位置を調整
  function showSlide(animate = true) {

    const slide = slides[current];

    track.style.transition = animate
      ? "transform 0.7s ease"
      : "none";

    const sliderCenter = slider.clientWidth / 2;
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;

    track.style.transform =
      `translateX(${sliderCenter - slideCenter}px)`;

    // ドットの切り替え
    const dotIndex = (current - 1 + dots.length) % dots.length;

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === dotIndex);
    });
  }

  // 次のスライド
  function nextSlide() {
    current++;
    showSlide();
  }

  // ドットをクリック
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      current = index + 1;
      showSlide();
    });
  });

  // 最後・最初の画像をつなげる
  track.addEventListener("transitionend", () => {

    if (current === slides.length - 1) {
      current = 1;
      showSlide(false);
    }

    if (current === 0) {
      current = slides.length - 2;
      showSlide(false);
    }
  });

  // 画面サイズ変更
  window.addEventListener("resize", () => {
    showSlide(false);
  });

  // 最初の表示と自動スライド
  showSlide(false);
  setInterval(nextSlide, 4000);
}


