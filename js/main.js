// 헤더 스크롤 효과
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// 햄버거 메뉴
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('mainNav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mainNav.classList.toggle('open');
});
document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mainNav.classList.remove('open');
  });
});

// 통계 숫자 카운트 애니메이션
function animateCount(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString();
    if (current >= target) clearInterval(timer);
  }, 16);
}

const statsBar = document.querySelector('.stats-bar');
let statsAnimated = false;
const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    document.querySelectorAll('.stat-num').forEach(animateCount);
  }
}, { threshold: 0.3 });
if (statsBar) statsObserver.observe(statsBar);

// 학과 탭
document.querySelectorAll('.dept-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.dept-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const college = tab.getAttribute('data-college');
    document.querySelectorAll('.dept-card').forEach(card => {
      card.classList.toggle('hidden', card.getAttribute('data-college') !== college);
    });
  });
});

// 공지사항 탭
document.querySelectorAll('.notice-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.notice-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const type = tab.getAttribute('data-type');
    document.querySelectorAll('.notice-item').forEach(item => {
      const show = type === 'all' || item.getAttribute('data-type') === type;
      item.style.display = show ? '' : 'none';
    });
  });
});

// 상단 이동 버튼
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 스크롤 애니메이션 (카드 페이드인)
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.about-card, .dept-card, .faculty-card, .admission-card, .notice-item'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
