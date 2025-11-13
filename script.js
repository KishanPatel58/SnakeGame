const loadingbar = document.querySelector('.loading-bar-progress');
const loadingtext = document.querySelector('.progress');
const loadingpage = document.querySelector('.loader');
const form = document.getElementById('#Form');
let time = 0;

function updateLoadingProgress() {
    if (time <= 5000) {
        loadingbar.style.width = time / 50 + '%';
        loadingtext.textContent = time / 50 + '%';
        time += 100;
    } else {
        loadingpage.style.transform = 'translateY(-100%)';
    }
}

setInterval(updateLoadingProgress, 100);

form.addEventListener('submit', (e) => {
    e.preventDefault();
});

// page selection
let page = ''
const input = document.querySelectorAll('input');
const button = document.getElementById('#Startbtn');

input.forEach(inp => {
    inp.addEventListener('change', () => {
        page = inp.value;
    });
});

button.addEventListener('click', () => {
    if (page == 'Desktop'){
        window.location.href = 'desktop.html';
    }
    else{
        window.location.href = 'mobile.html';
    }
});