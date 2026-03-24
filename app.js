const tg = window.Telegram.WebApp;
tg.expand(); // Разворачиваем на весь экран

// 1. Инициализация профиля
function initProfile() {
    const user = tg.initDataUnsafe?.user;
    if (user) {
        document.getElementById('user-name').innerText = `${user.first_name} (@${user.username})`;
        document.getElementById('user-bio').innerText = user.language_code === 'ru' ? 'Слушаю музыку' : 'Listening to music';
        if (user.photo_url) {
            document.getElementById('user-photo').src = user.photo_url;
        }
    }
}

// 2. Переключение вкладок
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');
}

// 3. Поиск (заглушка для прокси)
async function searchMusic() {
    const query = document.getElementById('query').value;
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '<p>Ищем...</p>';

    // Тут будет запрос к твоему Cloudflare Worker
    // const response = await fetch(`https://твой-воркер.workers.dev/search?q=${query}`);
    // const data = await response.json();
    
    // Временный пример результата
    resultsDiv.innerHTML = `
        <div class="glass-card" onclick="playTrack('Track Name', 'Artist', 'url.mp3')">
            <p>Пример трека (нужен Worker)</p>
        </div>
    `;
}

function playTrack(title, artist, url) {
    const audio = document.getElementById('audio-player');
    document.querySelector('.track-title').innerText = title;
    document.querySelector('.track-artist').innerText = artist;
    audio.src = url;
    audio.play();
}

initProfile();