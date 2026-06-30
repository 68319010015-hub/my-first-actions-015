// ดึง Element จากหน้า HTML
const button = document.getElementById('action-btn');
const countDisplay = document.getElementById('click-count');

let count = 0;

// อาร์เรย์ของสีพื้นหลังที่จะสุ่มเปลี่ยน
const colors = ['#f0f2f5', '#e3faf2', '#feebf1', '#e8f4fd', '#fef5e7', '#f3e8ff'];

// ตรวจจับเหตุการณ์เมื่อมีการคลิกปุ่ม
button.addEventListener('click', () => {
    // 1. เพิ่มจำนวนคลิกขึ้นทีละ 1
    count++;
    countDisplay.textContent = count;

    // 2. สุ่มสีพื้นหลังของ body
    const randomIndex = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[randomIndex];
});