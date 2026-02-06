const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const yayContainer = document.getElementById('yayContainer');
const container = document.querySelector('.container'); // 버튼 숨길 부모

// --- Yes 버튼 클릭 시 YAYY + GIF 표시, 버튼 숨기기 ---
yesBtn.addEventListener('click', () => {
    yayContainer.classList.remove('hidden');  // YAYYYYY + GIF 표시
    yesBtn.style.display = 'none';            // Yes 버튼 숨김
    noBtn.style.display = 'none';             // No 버튼 숨김

    // container 세로 길이를 두 배로 늘리기
    container.style.height = container.offsetHeight * 2 + 'px';
});

// --- No 버튼 조금씩 움직이게 (화면 안쪽 제한) ---
noBtn.addEventListener('mouseenter', () => {
    const currentX = noBtn.offsetLeft;
    const currentY = noBtn.offsetTop;

    const moveX = (Math.random() - 0.5) * 500; // -50 ~ 50 px
    const moveY = (Math.random() - 0.5) * 500;

    let newX = currentX + moveX;
    let newY = currentY + moveY;

    const margin = 20;
    const maxX = window.innerWidth - noBtn.offsetWidth - margin;
    const maxY = window.innerHeight - noBtn.offsetHeight - margin;
    const minX = margin;
    const minY = margin;

    if (newX < minX) newX = minX;
    if (newX > maxX) newX = maxX;
    if (newY < minY) newY = minY;
    if (newY > maxY) newY = maxY;

    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
});
