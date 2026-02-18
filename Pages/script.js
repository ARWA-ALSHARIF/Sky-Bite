// ✅ تغيير النجوم عند التقييم
document.getElementById('starRating').addEventListener('click', function () {
  let rating = prompt("من 1 إلى 5 نجوم: كم تقيم رحلتك في مجلة التقنية الحديثة؟");
  rating = parseInt(rating);
  if (rating >= 1 && rating <= 5) {
    this.textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);
  } else {
    alert("من فضلك أدخل رقم بين 1 و5");
  }
});

// ✅ زر العودة لأعلى الصفحة
let scrollBtn = document.getElementById("scrollTopBtn");
window.onscroll = function () {
  if (document.body.scrollTop > 150 || document.documentElement.scrollTop > 150) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ✅ رسالة منبثقة للعروض
window.addEventListener('load', function () {
  const day = new Date().getDay();
  if (day === 5 || day === 6) {
    alert(" 📰 إصدار جديد من مجلة التقنية الحديثة متاح الآن! لا تفوّتوا مقالة هذا الشهر عن الذكاء الاصطناعي والتحول الرقمي 🤖");
  }
});
