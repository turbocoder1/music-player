const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const albumImg = document.querySelector(".album-art img");

let isPlaying = false;

// دالة التشغيل
function playTrack() {
  isPlaying = true;
  playBtn.innerHTML = '<i class="fas fa-pause"></i>';
  albumImg.style.animationPlayState = "running"; // بدء دوران الصورة
  simulateProgress(); // تشغيل شريط التقدم الوهمي للفيديو
}

// دالة الإيقاف
function pauseTrack() {
  isPlaying = false;
  playBtn.innerHTML = '<i class="fas fa-play"></i>';
  albumImg.style.animationPlayState = "paused"; // إيقاف دوران الصورة
}

// التبديل عند الضغط على الزر الرئيسي
playBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
});

// محاكاة حركة شريط التقدم لتبدو تفاعلية وواقعية في الفيديو
let progressWidth = 0;
let progressInterval;

function simulateProgress() {
  clearInterval(progressInterval);
  progressInterval = setInterval(() => {
    if (!isPlaying) return;
    if (progressWidth >= 100) {
      progressWidth = 0; // إعادة من الأول
    }
    progressWidth += 0.5;
    progress.style.width = `${progressWidth}%`;
  }, 100);
}

// تأثيرات خفيفة لأزرار القفز
nextBtn.addEventListener("click", () => {
  progressWidth = 0;
  progress.style.width = "0%";
  playTrack();
});

prevBtn.addEventListener("click", () => {
  progressWidth = 0;
  progress.style.width = "0%";
  playTrack();
});
