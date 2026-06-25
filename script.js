/**
 * PacRacer - 3D Симулятор машины с персонажем Пакманом
 * Управляет:
 * 1. Эффектом шапки при скролле.
 * 2. Мобильным меню (бургер).
 * 3. Закрытием меню при клике на ссылку.
 * 4. Параллакс-эффектом для фоновых точек.
 * 5. Функцией замены заглушек на реальные изображения.
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Получаем элементы DOM ---
    const header = document.getElementById('main-header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-list a');
    const pixelDotsBg = document.getElementById('pixel-dots');

    // --- 1. Обработчик скролла для шапки ---
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Параллакс-эффект для фоновых точек на главном экране
        if (pixelDotsBg) {
            const scrollValue = window.scrollY;
            // Смещаем фон точек медленнее, чем скролл
            pixelDotsBg.style.transform = `translateY(${scrollValue * 0.3}px)`;
        }
    }

    // Запускаем при скролле
    window.addEventListener('scroll', handleHeaderScroll);
    // Проверяем начальное состояние
    handleHeaderScroll();

    // --- 2. Мобильное меню ---
    function toggleMobileMenu() {
        mainNav.classList.toggle('active');
        mobileMenuBtn.classList.toggle('open');
        
        // Блокируем скролл body когда меню открыто
        if (mainNav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // --- 3. Закрытие меню при клике на ссылку ---
    function closeMobileMenu() {
        mainNav.classList.remove('active');
        mobileMenuBtn.classList.remove('open');
        document.body.style.overflow = '';
    }

    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Закрытие меню при клике вне его области
    document.addEventListener('click', (e) => {
        if (!mainNav.contains(e.target) && 
            !mobileMenuBtn.contains(e.target) && 
            mainNav.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // --- 4. Функция для замены заглушек на реальные изображения ---
    /**
     * Как использовать:
     * 1. Создай папку images в корне проекта.
     * 2. Помести туда файлы: hero-character.png, car-customization.png, 
     *    garage.png, city.png, parts/engine.png и т.д.
     * 3. Раскомментируй вызовы функции replaceImage ниже.
     */

    function replaceImage(selector, imageSrc, altText) {
        const element = document.querySelector(selector);
        if (!element) return;

        // Очищаем содержимое
        element.innerHTML = '';

        // Создаём новый элемент img
        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = altText;
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        img.style.borderRadius = 'var(--radius)';
        
        // Если это была карточка детали, убираем border-radius
        if (element.classList.contains('part-placeholder')) {
            img.style.borderRadius = '0';
        }

        element.appendChild(img);
    }

    /**
     * Примеры замены (раскомментируй и укажи свои пути):
     */
    // Замена главного персонажа на hero-section
    // replaceImage('#hero-img', 'images/hero-character.png', 'Шар-Пакман');
    
    // Замена скриншота геймплея
    // replaceImage('.gameplay-screenshot .img-placeholder', 'images/garage.png', 'Геймплей');
    
    // Замена демонстрации машины
    // replaceImage('.car-showcase .img-placeholder', 'images/car-customization.png', 'Собранная машина');
    
    // Замена изображения города
    // replaceImage('.world-image .img-placeholder', 'images/city.png', '3D Город');
    
    // Замена иконок деталей
    // replaceImage('.part-card:nth-child(1) .img-placeholder', 'images/parts/engine.png', 'Двигатель');
    // replaceImage('.part-card:nth-child(2) .img-placeholder', 'images/parts/tires.png', 'Шины');

    console.log('🚗 PacRacer готов! Строй свою тачку мечты!');
});