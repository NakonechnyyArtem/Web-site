// ===== СИСТЕМА ОБРАТНОЙ СВЯЗИ =====

// Функция отправки формы обратной связи
function submitFeedback(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const topic = document.getElementById('topic').value;
    const message = document.getElementById('message').value.trim();
    const consent = document.getElementById('consent').checked;
    
    // Валидация
    if (!name || !email || !topic || !message) {
        alert('Пожалуйста, заполните все обязательные поля.');
        return;
    }
    
    if (!consent) {
        alert('Необходимо согласие на обработку персональных данных.');
        return;
    }
    
    // Валидация email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Пожалуйста, введите корректный email адрес.');
        return;
    }
    
    // Показываем сообщение об успехе
    alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
    
    // Очистка формы
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('topic').value = '';
    document.getElementById('message').value = '';
    document.getElementById('consent').checked = false;
    
    console.log('Форма обратной связи отправлена');
}

// Функция для переключения FAQ
function toggleFAQ(faqId) {
    const faq = document.getElementById(faqId);
    const icon = document.getElementById(faqId + '-icon');
    
    if (faq.style.display === 'none' || faq.style.display === '') {
        faq.style.display = 'block';
        icon.textContent = '^'; // развернут
    } else {
        faq.style.display = 'none';
        icon.textContent = 'v'; // свернут
    }
}