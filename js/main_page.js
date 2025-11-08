// ===== ГЛАВНАЯ СТРАНИЦА - ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ =====

// Дополнительные функции для главной страницы
// Основная логика авторизации теперь в session_manager.js

// Функция для показа дополнительной информации
function showAdditionalInfo() {
    console.log('Дополнительная информация о сайте');
}

// ===== СЛАЙДЕР =====
let currentSlideIndex = 0;
const slides = [
    'images/slider_1.jpeg',
    'images/slider_2.jpg',
    'images/slider_3.jpg'
];

// Функция для изменения слайда
function changeSlide(direction) {
    currentSlideIndex += direction;
    
    if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    } else if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    }
    
    updateSlider();
}

// Функция для перехода к конкретному слайду
function currentSlide(index) {
    currentSlideIndex = index - 1;
    updateSlider();
}

// Функция для обновления слайдера
function updateSlider() {
    const sliderImage = document.getElementById('sliderImage');
    const dots = document.querySelectorAll('.slider-dot');
    
    if (sliderImage) {
        sliderImage.src = slides[currentSlideIndex];
    }
    
    // Обновление индикаторов
    dots.forEach((dot, index) => {
        if (index === currentSlideIndex) {
            dot.style.backgroundColor = '#3498db';
            dot.classList.add('active');
        } else {
            dot.style.backgroundColor = '#bbb';
            dot.classList.remove('active');
        }
    });
}

// Автоматическая смена слайдов
let slideInterval;

function startSlider() {
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000); // Меняем слайд каждые 5 секунд
}

function stopSlider() {
    if (slideInterval) {
        clearInterval(slideInterval);
    }
}

// ===== ЭФФЕКТ УВЕЛИЧЕНИЯ ДЛЯ КАРТИНОК =====
function setupImageHover() {
    const newsImages = document.querySelectorAll('.news-image');
    
    newsImages.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.zIndex = '10';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
        });
    });
}

// Инициализация дополнительных функций при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Дополнительная инициализация для главной страницы
    console.log('Главная страница загружена');
    
    // Можно добавить дополнительные функции здесь
    showAdditionalInfo();
    
    // Инициализация слайдера
    if (document.getElementById('sliderImage')) {
        updateSlider();
        startSlider();
        
        // Остановка автопрокрутки при наведении на слайдер
        const slider = document.getElementById('slider');
        if (slider) {
            slider.addEventListener('mouseenter', stopSlider);
            slider.addEventListener('mouseleave', startSlider);
        }
    }
    
    // Инициализация эффекта hover для картинок
    setupImageHover();
});
