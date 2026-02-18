
function toggleMenu() {
    var menu = document.getElementById('mobileMenu');
    var overlay = document.querySelector('.overlay');

    if (menu.classList.contains('active')) {
        menu.classList.remove('active');
        overlay.style.display = "none";
    } else {
        menu.classList.add('active');
        overlay.style.display = "block";
    }
}

// Функция для открытия/закрытия подменю
function toggleDropdown(menuId) {
    var menu = document.getElementById(menuId);
    
    // Закрываем все открытые подменю
    document.querySelectorAll('.dropdown-content').forEach(function(item) {
        if (item.id !== menuId) {
            item.classList.remove('active');
        }
    });

    // Переключаем класс active для текущего меню
    menu.classList.toggle('active');
}
