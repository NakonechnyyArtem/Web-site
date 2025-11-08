// ===== ЛИЧНЫЙ КАБИНЕТ - УПРАВЛЕНИЕ СЕССИЕЙ =====

// Проверка авторизации при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Проверяем авторизацию через глобальный менеджер сессий
    if (typeof sessionManager !== 'undefined' && sessionManager.isLoggedIn()) {
        // Пользователь авторизован - отображаем информацию
        const userName = sessionManager.getUserName();
        const userNameElement = document.getElementById('userName');
        
        if (userNameElement) {
            userNameElement.textContent = userName;
        }
        
        // Обновляем время последней активности
        sessionManager.updateLastActivity();
        
        console.log('Пользователь авторизован:', userName);
    } else {
        // Пользователь не авторизован - перенаправляем на главную
        alert('Доступ запрещен. Необходима авторизация.');
        window.location.href = '../index.html';
        return;
    }
});

// Функция выхода из системы
function logout() {
    if (typeof sessionManager !== 'undefined') {
        sessionManager.logout();
    } else {
        // Fallback для совместимости
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('userName');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userName');
        alert('Вы успешно вышли из системы.');
    }
    
    window.location.href = '../index.html';
}