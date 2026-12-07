// Инициализация приложения
class DatingApp {
    constructor() {
        this.currentUser = null;
        this.users = [];
        this.matches = [];
        this.currentIndex = 0;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadMockData();
    }

    // Настройка обработчиков событий
    setupEventListeners() {
        // Вход
        document.getElementById('login-btn').addEventListener('click', () => {
            this.login();
        });

        // Навигация по вкладкам
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.target.dataset.tab;
                this.switchTab(tab);
            });
        });

        // Лайк/Дизлайк
        document.getElementById('like-btn').addEventListener('click', () => {
            this.likeUser();
        });

        document.getElementById('dislike-btn').addEventListener('click', () => {
            this.dislikeUser();
        });

        // Сохранение профиля
        document.getElementById('edit-profile-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProfile();
        });
    }

    // Авторизация через VK
    login() {
        // В реальном приложении здесь будет VK.Auth.login()
        // Для демо используем тестовые данные
        this.currentUser = {
            id: 1,
            name: 'Иван Петров',
            avatar: 'https://via.placeholder.com/150',
            age: 25,
            city: 'Москва',
            bio: 'Люблю путешествия и музыку',
            interests: ['музыка', 'спорт', 'путешествия']
        };

        this.showMainScreen();
        this.updateUserInfo();
        this.loadNextCard();
    }

    // Показать главный экран
    showMainScreen() {
        document.getElementById('auth-screen').classList.remove('active');
        document.getElementById('main-screen').classList.add('active');
    }

    // Обновить информацию о пользователе
    updateUserInfo() {
        document.getElementById('user-avatar').src = this.currentUser.avatar;
        document.getElementById('user-name').textContent = this.currentUser.name;
        
        // Заполнить профиль
        document.getElementById('profile-photo').src = this.currentUser.avatar;
        document.getElementById('profile-name').textContent = this.currentUser.name;
        document.getElementById('profile-age').textContent = `${this.currentUser.age} лет`;
        document.getElementById('bio-input').value = this.currentUser.bio || '';
        document.getElementById('interests-input').value = this.currentUser.interests?.join(', ') || '';
        document.getElementById('city-input').value = this.currentUser.city || '';
    }

    // Переключение вкладок
    switchTab(tabName) {
        // Убрать активность со всех кнопок
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Убрать активность со всех вкладок
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });

        // Активировать выбранную вкладку
        event.target.classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');

        // Загрузить данные для вкладки
        if (tabName === 'matches') {
            this.renderMatches();
        } else if (tabName === 'messages') {
            this.renderConversations();
        }
    }

    // Загрузка тестовых данных
    loadMockData() {
        this.users = [
            {
                id: 2,
                name: 'Анна Смирнова',
                avatar: 'https://via.placeholder.com/400x350/FF6B9D/FFFFFF?text=Anna',
                age: 23,
                city: 'Санкт-Петербург',
                bio: 'Фотограф и путешественник'
            },
            {
                id: 3,
                name: 'Мария Иванова',
                avatar: 'https://via.placeholder.com/400x350/C44569/FFFFFF?text=Maria',
                age: 26,
                city: 'Москва',
                bio: 'Обожаю кофе и книги'
            },
            {
                id: 4,
                name: 'Елена Козлова',
                avatar: 'https://via.placeholder.com/400x350/786FA6/FFFFFF?text=Elena',
                age: 24,
                city: 'Казань',
                bio: 'Спортсменка и активистка'
            },
            {
                id: 5,
                name: 'Ольга Новикова',
                avatar: 'https://via.placeholder.com/400x350/F8B500/FFFFFF?text=Olga',
                age: 27,
                city: 'Новосибирск',
                bio: 'Художник и мечтатель'
            }
        ];
    }

    // Загрузить следующую карточку
    loadNextCard() {
        if (this.currentIndex >= this.users.length) {
            this.currentIndex = 0;
        }

        const user = this.users[this.currentIndex];
        document.getElementById('card-photo').src = user.avatar;
        document.getElementById('card-name').textContent = user.name;
        document.getElementById('card-age').textContent = `${user.age} лет, ${user.city}`;
        document.getElementById('card-bio').textContent = user.bio;
    }

    // Лайк пользователя
    likeUser() {
        const currentUser = this.users[this.currentIndex];
        
        // Добавить в пары (в реальном приложении нужно проверить взаимный лайк)
        this.matches.push(currentUser);
        
        // Анимация лайка
        this.animateCard('right');
        
        setTimeout(() => {
            this.currentIndex++;
            this.loadNextCard();
        }, 300);
    }

    // Дизлайк пользователя
    dislikeUser() {
        // Анимация дизлайка
        this.animateCard('left');
        
        setTimeout(() => {
            this.currentIndex++;
            this.loadNextCard();
        }, 300);
    }

    // Анимация карточки
    animateCard(direction) {
        const card = document.getElementById('current-card');
        const translateX = direction === 'right' ? 200 : -200;
        const rotate = direction === 'right' ? 30 : -30;
        
        card.style.transition = 'transform 0.3s';
        card.style.transform = `translateX(${translateX}px) rotate(${rotate}deg)`;
        
        setTimeout(() => {
            card.style.transition = 'none';
            card.style.transform = 'translateX(0) rotate(0)';
        }, 300);
    }

    // Отобразить список пар
    renderMatches() {
        const container = document.getElementById('matches-list');
        container.innerHTML = '';

        if (this.matches.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #999;">У вас пока нет пар</p>';
            return;
        }

        this.matches.forEach(match => {
            const matchItem = document.createElement('div');
            matchItem.className = 'match-item';
            matchItem.innerHTML = `
                <img src="${match.avatar}" alt="${match.name}">
                <p>${match.name}</p>
            `;
            container.appendChild(matchItem);
        });
    }

    // Отобразить диалоги
    renderConversations() {
        const container = document.getElementById('conversations-list');
        container.innerHTML = '';

        if (this.matches.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #999;">Начните общение, найдя пару!</p>';
            return;
        }

        this.matches.forEach(match => {
            const conversation = document.createElement('div');
            conversation.className = 'conversation-item';
            conversation.innerHTML = `
                <img src="${match.avatar}" alt="${match.name}">
                <div>
                    <h4>${match.name}</h4>
                    <p style="color: #999;">Нажмите, чтобы начать чат</p>
                </div>
            `;
            container.appendChild(conversation);
        });
    }

    // Сохранить профиль
    saveProfile() {
        this.currentUser.bio = document.getElementById('bio-input').value;
        this.currentUser.interests = document.getElementById('interests-input').value.split(',').map(i => i.trim());
        this.currentUser.city = document.getElementById('city-input').value;
        
        alert('Профиль сохранен!');
    }
}

// Запуск приложения
document.addEventListener('DOMContentLoaded', () => {
    new DatingApp();
});