const sidebar = document.getElementById('sidebar');
const openBtn = document.getElementById('open-btn');
const closeBtn = document.getElementById('close-btn');

openBtn.addEventListener('click', () => {
    sidebar.classList.add('active');
    openBtn.classList.add('hidden');
});

closeBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
    openBtn.classList.remove('hidden');
});