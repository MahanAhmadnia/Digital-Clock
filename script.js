// JavaScript...is Great (-_+)

const currentTime = document.querySelector('.currentTime');
const currentDate = document.querySelector('.currentDate');

function updateClock() {
    const date = new Date();

    currentTime.textContent = date.toLocaleTimeString();

    currentDate.textContent = date.toLocaleDateString('en-US', {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

updateClock();

setInterval(updateClock, 1000);