document.addEventListener('DOMContentLoaded', () => {
    
    // Находим бургер и меню по их классам
    const burger = document.querySelector('.header__burger');
    const nav = document.querySelector('.header__nav');

    // Если эти элементы есть на странице, вешаем на бургер событие клика
    if (burger && nav) {
        burger.addEventListener('click', () => {
            // Переключаем класс --active (если его нет - добавляет, если есть - убирает)
            burger.classList.toggle('header__burger--active');
            nav.classList.toggle('header__nav--active');
        });
    }

    // === ЛОГИКА КАРУСЕЛИ ТОВАРОВ ===
    const track = document.querySelector('.products__track');
    const btnPrev = document.querySelector('.products__arrow--prev');
    const btnNext = document.querySelector('.products__arrow--next');

    if (track && btnPrev && btnNext) {
        // Шаг прокрутки: ширина одной видимой карточки + gap (примерно 340px)
        // Чтобы было идеально для любых экранов, берем половину ширины трека
        
        btnNext.addEventListener('click', () => {
            track.scrollBy({ left: track.clientWidth / 2, behavior: 'smooth' });
        });

        btnPrev.addEventListener('click', () => {
            track.scrollBy({ left: -track.clientWidth / 2, behavior: 'smooth' });
        });
    }

    // === ЛОГИКА ФОНОВОГО ВИДЕО ===
    const video = document.getElementById('bg-video');
    const videoBtn = document.getElementById('video-btn');

    if (video && videoBtn) {
        videoBtn.addEventListener('click', () => {
            // Если видео стоит на паузе
            if (video.paused) {
                video.play(); // Запускаем
                videoBtn.classList.add('video-block__btn--playing'); // Меняем иконку на Паузу
            } else {
                video.pause(); // Останавливаем
                videoBtn.classList.remove('video-block__btn--playing'); // Меняем иконку на Play
            }
        });
    }
});

