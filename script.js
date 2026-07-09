// เพิ่มการเลื่อนแบบ Smooth Scrolling เมื่อกดที่เมนู
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// เพิ่มลูกเล่นให้ Section ค่อยๆ แสดงเมื่อเลื่อนถึง
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        if (top >= offset) {
            sec.style.opacity = '1';
            sec.style.transition = '0.8s';
        }
    });
});