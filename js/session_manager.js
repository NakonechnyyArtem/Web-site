// ===== СИСТЕМА УПРАВЛЕНИЯ СЕССИЕЙ =====

class SessionManager {
    constructor() {
        this.SESSION_KEY = 'isLoggedIn';
        this.USERNAME_KEY = 'userName';
        this.REMEMBER_KEY = 'rememberMe';
        this.SESSION_TIMEOUT = 30 * 60 * 1000; // 30 минут
        this.init();
    }

    // Инициализация системы
    init() {
        this.checkSessionTimeout();
        this.updateUI();
    }

    // Проверка авторизации
    isLoggedIn() {
        const sessionAuth = sessionStorage.getItem(this.SESSION_KEY);
        const localAuth = localStorage.getItem(this.SESSION_KEY);
        return sessionAuth === 'true' || localAuth === 'true';
    }

    // Получение имени пользователя
    getUserName() {
        const storedName = sessionStorage.getItem(this.USERNAME_KEY) || localStorage.getItem(this.USERNAME_KEY);
        // Всегда возвращаем "Студент" независимо от логина
        return 'Студент';
    }

    // Проверка времени сессии
    checkSessionTimeout() {
        const lastActivity = localStorage.getItem('lastActivity');
        if (lastActivity) {
            const timeDiff = Date.now() - parseInt(lastActivity);
            if (timeDiff > this.SESSION_TIMEOUT) {
                this.logout(false); // Выход без уведомления
            }
        }
    }

    // Обновление времени последней активности
    updateLastActivity() {
        localStorage.setItem('lastActivity', Date.now().toString());
    }

    // Вход в систему
    login(username, password) {
        // Проверка учетных данных
        if (this.validateCredentials(username, password)) {
            // Всегда сохраняем в localStorage для запоминания между сессиями
            localStorage.setItem(this.SESSION_KEY, 'true');
            localStorage.setItem(this.USERNAME_KEY, username);
            localStorage.setItem(this.REMEMBER_KEY, 'true');
            
            this.updateLastActivity();
            this.updateUI();
            return true;
        }
        return false;
    }

    // Выход из системы
    logout(showAlert = true) {
        // Удаляем данные авторизации из обоих хранилищ
        sessionStorage.removeItem(this.SESSION_KEY);
        sessionStorage.removeItem(this.USERNAME_KEY);
        localStorage.removeItem(this.SESSION_KEY);
        localStorage.removeItem(this.USERNAME_KEY);
        localStorage.removeItem(this.REMEMBER_KEY);
        localStorage.removeItem('lastActivity');
        
        if (showAlert) {
            alert('Вы успешно вышли из системы.');
        }
        
        this.updateUI();
    }

    // Полный выход (с удалением всех запомненных данных)
    fullLogout() {
        // Удаляем все данные авторизации
        sessionStorage.clear();
        localStorage.removeItem(this.SESSION_KEY);
        localStorage.removeItem(this.USERNAME_KEY);
        localStorage.removeItem(this.REMEMBER_KEY);
        localStorage.removeItem('lastActivity');
        
        alert('Вы успешно вышли из системы. Данные для автоматического входа удалены.');
        this.updateUI();
    }

    // Проверка учетных данных
    validateCredentials(username, password) {
        // Демонстрационные учетные данные
        const validCredentials = {
            'student': 'password123'
        };
        
        return validCredentials[username] === password;
    }

    // Обновление интерфейса
    updateUI() {
        const isLoggedIn = this.isLoggedIn();
        const userName = this.getUserName();
        
        // Обновляем элементы интерфейса, если они существуют
        this.updateUserInfo(isLoggedIn, userName);
        this.updateAuthStatus(isLoggedIn, userName);
        this.updatePersonalCabinetLink(isLoggedIn);
    }

    // Обновление информации о пользователе в шапке
    updateUserInfo(isLoggedIn, userName) {
        const userInfo = document.getElementById('userInfo');
        const headerUserName = document.getElementById('headerUserName');
        
        if (userInfo && headerUserName) {
            if (isLoggedIn) {
                userInfo.style.display = 'block';
                headerUserName.textContent = userName;
            } else {
                userInfo.style.display = 'none';
            }
        }
    }

    // Обновление статуса авторизации
    updateAuthStatus(isLoggedIn, userName) {
        const authStatus = document.getElementById('authStatus');
        const authStatusText = document.getElementById('authStatusText');
        
        if (authStatus && authStatusText) {
            if (isLoggedIn) {
                authStatus.innerHTML = '<span style="color: #27ae60;">✓ Авторизован</span>';
                authStatusText.innerHTML = `<strong>Вы авторизованы как ${userName}.</strong><br>Можете перейти в личный кабинет без ввода пароля.`;
            } else {
                authStatus.innerHTML = '<span style="color: #e74c3c;">✗ Требуется вход</span>';
                authStatusText.innerHTML = '<strong>Вы не авторизованы.</strong><br>Для доступа к личному кабинету требуется ввести логин и пароль.';
            }
        }
    }

    // Обновление ссылки на личный кабинет
    updatePersonalCabinetLink(isLoggedIn) {
        const personalCabinetLink = document.getElementById('personalCabinetLink');
        
        if (personalCabinetLink) {
            if (isLoggedIn) {
                personalCabinetLink.textContent = '👤 Личный кабинет (открыть)';
                personalCabinetLink.style.color = '#27ae60';
            } else {
                personalCabinetLink.textContent = '👤 Личный кабинет (войти)';
                personalCabinetLink.style.color = '#3498db';
            }
        }
    }

    // Обработка клика на личный кабинет
    handlePersonalCabinetClick(event) {
        event.preventDefault();
        
        if (this.isLoggedIn()) {
            // Пользователь авторизован - переходим сразу
            window.location.href = 'studentam/lichnyy_kabinet.html';
        } else {
            // Пользователь не авторизован - показываем форму входа
            this.showLoginModal();
        }
    }

    // Показать модальное окно входа
    showLoginModal() {
        const loginModal = document.getElementById('loginModal');
        if (loginModal) {
            loginModal.style.display = 'block';
        }
    }

    // Закрыть модальное окно входа
    closeLoginModal() {
        const loginModal = document.getElementById('loginModal');
        const errorMessage = document.getElementById('errorMessage');
        const loginForm = document.getElementById('loginForm');
        
        if (loginModal) {
            loginModal.style.display = 'none';
        }
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
        if (loginForm) {
            loginForm.reset();
        }
    }

    // Переход в личный кабинет
    goToPersonalCabinet() {
        window.location.href = 'studentam/lichnyy_kabinet.html';
    }
}

// ===== ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ СОВМЕСТИМОСТИ =====

// Создаем глобальный экземпляр менеджера сессий
const sessionManager = new SessionManager();

// Глобальные функции для вызова из HTML
function checkAuth() {
    return sessionManager.isLoggedIn();
}

function getUserName() {
    return sessionManager.getUserName();
}

function showLoginModal() {
    sessionManager.showLoginModal();
}

function closeLoginModal() {
    sessionManager.closeLoginModal();
}

function logout() {
    sessionManager.logout();
}

function goToPersonalCabinet() {
    sessionManager.goToPersonalCabinet();
}

function handlePersonalCabinetClick(event) {
    sessionManager.handlePersonalCabinetClick(event);
}

// ===== ОБРАБОТЧИКИ СОБЫТИЙ =====

// Обработка формы входа
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const errorMessage = document.getElementById('errorMessage');
            
            if (sessionManager.login(username, password)) {
                // Успешный вход
                sessionManager.closeLoginModal();
                
                // Переходим в личный кабинет через небольшую задержку
                setTimeout(() => {
                    sessionManager.goToPersonalCabinet();
                }, 500);
            } else {
                // Показываем ошибку
                if (errorMessage) {
                    errorMessage.style.display = 'block';
                    setTimeout(() => {
                        errorMessage.style.display = 'none';
                    }, 3000);
                }
            }
        });
    }

    // Закрытие модального окна при клике вне его
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.addEventListener('click', function(e) {
            if (e.target === this) {
                sessionManager.closeLoginModal();
            }
        });
    }

    // Обработчик для ссылки личного кабинета
    const personalCabinetLink = document.getElementById('personalCabinetLink');
    if (personalCabinetLink) {
        personalCabinetLink.addEventListener('click', handlePersonalCabinetClick);
    }

    // Обновление времени активности при взаимодействии с страницей
    document.addEventListener('click', function() {
        if (sessionManager.isLoggedIn()) {
            sessionManager.updateLastActivity();
        }
    });

    // Инициализация при загрузке страницы
    sessionManager.updateUI();
    
    // Показываем текущий статус в консоли для отладки
    console.log('Текущий статус авторизации:', sessionManager.isLoggedIn());
    console.log('SessionStorage:', {
        isLoggedIn: sessionStorage.getItem('isLoggedIn'),
        userName: sessionStorage.getItem('userName')
    });
    console.log('LocalStorage:', {
        isLoggedIn: localStorage.getItem('isLoggedIn'),
        userName: localStorage.getItem('userName')
    });
});
