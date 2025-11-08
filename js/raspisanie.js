// Данные расписания
const scheduleData = {
    odd: [
        ['09:00-10:30', 'Программирование (лек.)<br><small>ауд. 101, Петров И.И.</small>', 'Информатика (пр.)<br><small>ауд. 203, Волков А.С.</small>', 'Базы данных (лаб.)<br><small>ауд. 205, Сидорова А.В.</small>', 'Дискретная математика (лек.)<br><small>ауд. 301, Козлов В.П.</small>', 'Веб-технологии (пр.)<br><small>ауд. 401, Морозова Е.С.</small>', ''],
        ['10:30-12:00', 'Веб-технологии (лаб.)<br><small>ауд. 401, Морозова Е.С.</small>', 'Программирование (пр.)<br><small>ауд. 101, Петров И.И.</small>', 'Алгоритмы и структуры данных (лек.)<br><small>ауд. 302, Новиков Д.М.</small>', 'Базы данных (пр.)<br><small>ауд. 205, Сидорова А.В.</small>', 'Дискретная математика (пр.)<br><small>ауд. 301, Козлов В.П.</small>', ''],
        ['12:00-13:30', '', '', '', '', '', ''],
        ['13:30-15:00', 'Дискретная математика (лаб.)<br><small>ауд. 301, Козлов В.П.</small>', 'Базы данных (лек.)<br><small>ауд. 205, Сидорова А.В.</small>', 'Информатика (лаб.)<br><small>ауд. 203, Волков А.С.</small>', 'Программирование (лаб.)<br><small>ауд. 101, Петров И.И.</small>', '', ''],
        ['15:00-16:30', 'Алгоритмы и структуры данных (пр.)<br><small>ауд. 302, Новиков Д.М.</small>', 'Веб-технологии (лек.)<br><small>ауд. 401, Морозова Е.С.</small>', 'Программирование (пр.)<br><small>ауд. 101, Петров И.И.</small>', '', 'Информатика (лек.)<br><small>ауд. 203, Волков А.С.</small>', ''],
        ['16:30-18:00', '', '', '', 'Базы данных (лаб.)<br><small>ауд. 205, Сидорова А.В.</small>', '', '']
    ],
    even: [
        ['09:00-10:30', 'Базы данных (лек.)<br><small>ауд. 205, Сидорова А.В.</small>', 'Алгоритмы и структуры данных (пр.)<br><small>ауд. 302, Новиков Д.М.</small>', 'Программирование (лаб.)<br><small>ауд. 101, Петров И.И.</small>', 'Веб-технологии (пр.)<br><small>ауд. 401, Морозова Е.С.</small>', 'Дискретная математика (лек.)<br><small>ауд. 301, Козлов В.П.</small>', ''],
        ['10:30-12:00', 'Дискретная математика (пр.)<br><small>ауд. 301, Козлов В.П.</small>', 'Веб-технологии (лаб.)<br><small>ауд. 401, Морозова Е.С.</small>', 'Информатика (лек.)<br><small>ауд. 203, Волков А.С.</small>', 'Алгоритмы и структуры данных (лаб.)<br><small>ауд. 302, Новиков Д.М.</small>', 'Программирование (лек.)<br><small>ауд. 101, Петров И.И.</small>', ''],
        ['12:00-13:30', '', '', '', '', '', ''],
        ['13:30-15:00', 'Веб-технологии (лек.)<br><small>ауд. 401, Морозова Е.С.</small>', 'Программирование (пр.)<br><small>ауд. 101, Петров И.И.</small>', 'Базы данных (пр.)<br><small>ауд. 205, Сидорова А.В.</small>', 'Дискретная математика (лаб.)<br><small>ауд. 301, Козлов В.П.</small>', 'Информатика (пр.)<br><small>ауд. 203, Волков А.С.</small>', ''],
        ['15:00-16:30', 'Информатика (пр.)<br><small>ауд. 203, Волков А.С.</small>', 'Дискретная математика (пр.)<br><small>ауд. 301, Козлов В.П.</small>', 'Базы данных (лаб.)<br><small>ауд. 205, Сидорова А.В.</small>', '', 'Веб-технологии (лаб.)<br><small>ауд. 401, Морозова Е.С.</small>', ''],
        ['16:30-18:00', '', '', '', 'Программирование (пр.)<br><small>ауд. 101, Петров И.И.</small>', '', '']
    ]
};

let currentWeek = 'odd';

// Функция переключения недели
function showWeek(week) {
    currentWeek = week;
    
    // Обновление кнопок
    const oddBtn = document.getElementById('oddBtn');
    const evenBtn = document.getElementById('evenBtn');
    
    if (week === 'odd') {
        oddBtn.style.backgroundColor = '#3498db';
        evenBtn.style.backgroundColor = '#95a5a6';
        document.getElementById('currentWeek').textContent = 'Верхняя';
    } else {
        oddBtn.style.backgroundColor = '#95a5a6';
        evenBtn.style.backgroundColor = '#3498db';
        document.getElementById('currentWeek').textContent = 'Нижняя';
    }
    
    // Обновление таблицы
    updateSchedule();
}

// Функция обновления расписания
function updateSchedule() {
    const tbody = document.getElementById('scheduleTable');
    tbody.innerHTML = '';
    
    scheduleData[currentWeek].forEach(row => {
        const tr = document.createElement('tr');
        row.forEach((cell, index) => {
            const td = document.createElement('td');
            td.style.padding = '12px';
            td.style.border = '1px solid #bdc3c7';
            td.style.textAlign = 'center';
            
            if (cell === '') {
                // Пустая ячейка
                td.innerHTML = '&nbsp;';
                td.style.backgroundColor = '#f8f9fa';
                td.style.color = '#bdc3c7';
            } else if (index === 0) {
                // Время
                td.innerHTML = cell;
                td.style.backgroundColor = '#ecf0f1';
                td.style.fontWeight = 'bold';
                td.style.color = '#2c3e50';
            } else {
                // Занятие
                td.innerHTML = cell;
                
                // Цветовое кодирование по типу занятий
                if (cell.includes('(лек.)')) {
                    td.style.backgroundColor = '#e8f5e8'; // Зеленый для лекций
                } else if (cell.includes('(пр.)')) {
                    td.style.backgroundColor = '#fff3cd'; // Желтый для практик
                } else if (cell.includes('(лаб.)')) {
                    td.style.backgroundColor = '#f3e5f5'; // Фиолетовый для лабораторных
                }
            }
            
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    showWeek('odd');
});