// Токен Telegram бота
const TELEGRAM_BOT_TOKEN = '8718577612:AAFUxzamY_W-r4vsgXmWQLWBggvSzp9TVNA';
const TELEGRAM_CHAT_ID = '-100XXXXXXXXXX'; // Замени на chat_id группы (с минусом для групп)

// Приветственное сообщение для бота (используй в BotFather /setdescription)
const BOT_WELCOME_MESSAGE = `🤖 Бот Медиленд для заявок

Функции:
- Получает заявки с mediland.kg
- Отправляет данные сотрудникам

Преимущества:
- Быстрая обработка
- Мгновенные уведомления
- Все в одном месте

Инструкция:
1. Получить заявку
2. Позвонить пациенту
3. Записать на приём

Тел: +996 550‒91‒13‒53
Адрес: Улица Айни, 20/1, Бишкек`;
let selectedBranch = '';

const branchNameInput = document.getElementById('branchName');
const branchHiddenInput = document.getElementById('branch');

function updateSelectedBranch(branch, button) {
    selectedBranch = branch;
    branchNameInput.value = branch;
    branchHiddenInput.value = branch;

    document.querySelectorAll('.branch-card').forEach(card => {
        card.classList.toggle('selected', card.dataset.branch === branch);
    });
}

document.querySelectorAll('.btn-branch-select').forEach(button => {
    button.addEventListener('click', () => {
        updateSelectedBranch(button.dataset.branch, button);
    });
});

document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Сбор данных формы
    const fullName = document.getElementById('fullName').value.trim();
    const birthDate = document.getElementById('birthDate').value;
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const rehabTypeSelect = document.getElementById('rehabType');
    const rehabType = rehabTypeSelect.options[rehabTypeSelect.selectedIndex].text;
    const message = document.getElementById('message').value.trim();
    const photosInput = document.getElementById('photos');
    const branch = branchHiddenInput.value;

    // Валидация обязательных полей
    if (!fullName || !birthDate || !phone || !rehabType || !branch) {
        alert('Пожалуйста, заполните все обязательные поля и выберите филиал.');
        return;
    }

    // Проверка email если заполнен
    if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Пожалуйста, введите корректный email.');
            return;
        }
    }

    // Формирование сообщения для Telegram
    const telegramMessage = `
📋 Новая заявка на регистрацию в Медиленд

👤 ФИО: ${fullName}
🏢 Выбранный филиал: ${branch}
📅 Дата рождения: ${birthDate}
📞 Телефон: ${phone}
${email ? `📧 Email: ${email}` : ''}
🏥 Тип реабилитации: ${rehabType}
${message ? `📝 Дополнительная информация: ${message}` : ''}
${photosInput.files.length > 0 ? `📷 Количество загруженных фотографий: ${photosInput.files.length}` : ''}

Заявка отправлена с сайта mediland.kg
`;

    // Отправка сообщения на Telegram
    sendToTelegram(telegramMessage.trim());

    // Показ сообщения об успехе и очистка формы
    alert('Регистрация успешно отправлена! Мы свяжемся с вами в ближайшее время.');
    this.reset();
    selectedBranch = '';
    branchNameInput.value = '';
    branchHiddenInput.value = '';
    document.querySelectorAll('.branch-card').forEach(card => card.classList.remove('selected'));
});

function sendToTelegram(text) {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    const data = {
        chat_id: TELEGRAM_CHAT_ID,
        text: text,
        parse_mode: 'HTML'
    };

    fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        if (!result.ok) {
            console.error('Ошибка отправки в Telegram:', result);
        }
    })
    .catch(error => {
        console.error('Ошибка подключения к Telegram:', error);
    });
}