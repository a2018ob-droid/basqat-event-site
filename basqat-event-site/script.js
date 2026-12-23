// الموعد: 6 يناير 2027، الساعة 2:00 مساءً بتوقيت الرياض (UTC+3)
const target = new Date("2027-01-06T14:00:00+03:00").getTime();
const ids = ["days","hours","minutes","seconds"];
const pad = n => String(n).padStart(2,"0");
function updateCountdown(){
  let remaining = Math.max(0, target - Date.now());
  const days = Math.floor(remaining / 86400000); remaining %= 86400000;
  const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
  const minutes = Math.floor(remaining / 60000); remaining %= 60000;
  const seconds = Math.floor(remaining / 1000);
  [days,hours,minutes,seconds].forEach((v,i)=>document.getElementById(ids[i]).textContent = pad(v));
  if(Date.now() >= target){
    document.querySelector(".count-section .section-heading h2").textContent = "انطلق المعرض، ننتظركم!";
    document.querySelector(".count-section .section-heading p").textContent = "يسعدنا استقبالكم في جناح باسقات الجزيرة.";
  }
}
updateCountdown(); setInterval(updateCountdown,1000);

// تبديل هادئ بين صور واجهة المتجر.
const slides = [...document.querySelectorAll(".hero-slide")];
let current = 0;
// يبدأ بإعلان المعرض، ثم ينتقل إلى صورة متجر باسقات الجزيرة وعبارة "ترقبونا".
setInterval(()=>{
  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
}, 7000);
