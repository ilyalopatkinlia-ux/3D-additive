// Cyberpunk 3D Printing Careers - Interactive Effects

document.addEventListener('DOMContentLoaded', function() {
    console.log('%c [SYSTEM ONLINE] ', 'background: #00f3ff; color: #000; font-weight: bold; font-family: "Orbitron";');
    console.log('%c 3D Printing Careers Interface v2.1 ', 'color: #ff00ff; font-family: "Roboto Mono";');

    // Анимация счетчиков в статистике
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element, target) => {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 30);
    };

    // Запуск анимации при появлении в viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => {
        observer.observe(num);
    });

    // Эффект печатающего текста для подзаголовка
    const subtitle = document.querySelector('.subtitle');
    if (subtitle) {
        const originalText = subtitle.textContent;
        subtitle.textContent = '';
        let i = 0;
        
        const typeWriter = () => {
            if (i < originalText.length) {
                subtitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                // После печати добавляем мигающий курсор
                subtitle.innerHTML += ' <span class="blink">_</span>';
            }
        };
        
        // Задержка перед началом печати
        setTimeout(typeWriter, 1000);
    }

    // Случайный глитч-эффект для заголовка
    const glitchTitle = document.querySelector('.glitch');
    if (glitchTitle) {
        setInterval(() => {
            if (Math.random() > 0.7) {
                glitchTitle.style.textShadow = `
                    0.05em 0 0 ${Math.random() > 0.5 ? '#ff00ff' : '#00f3ff'},
                    -0.025em -0.05em 0 ${Math.random() > 0.5 ? '#00f3ff' : '#ff00ff'},
                    0.025em 0.05em 0 rgba(255,255,255,0.5)
                `;
                glitchTitle.style.transform = 'translate(' + 
                    (Math.random() * 4 - 2) + 'px,' + 
                    (Math.random() * 4 - 2) + 'px)';
                
                setTimeout(() => {
                    glitchTitle.style.textShadow = '';
                    glitchTitle.style.transform = '';
                }, 100);
            }
        }, 500);
    }

    // Эффект сканирования для карточек при наведении
    const cards = document.querySelectorAll('.cyber-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Динамическое свечение
            this.style.setProperty('--x', x + 'px');
            this.style.setProperty('--y', y + 'px');
            
            // Легкое изменение градиента
            const intensity = 0.3;
            this.style.boxShadow = 
                `0 0 30px rgba(0, 243, 255, ${intensity}),
                 inset 0 0 20px rgba(0, 243, 255, 0.1)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });

    // Анимация появления элементов при скролле
    const animatedElements = document.querySelectorAll('.cyber-card, .tech-item');
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        fadeInObserver.observe(el);
    });

    // Динамическое изменение цвета сетки
    const cyberGrid = document.querySelector('.cyber-grid');
    let hue = 200;
    
    function updateGridColor() {
        hue = (hue + 0.2) % 360;
        if (cyberGrid) {
            cyberGrid.style.backgroundImage = 
                `linear-gradient(rgba(${hue}, 150, 255, 0.05) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(${hue}, 150, 255, 0.05) 1px, transparent 1px)`;
        }
        requestAnimationFrame(updateGridColor);
    }
    
    // Медленная анимация цвета
    setInterval(() => {
        hue = (hue + 0.5) % 360;
        if (cyberGrid) {
            cyberGrid.style.backgroundImage = 
                `linear-gradient(rgba(${hue}, 150, 255, 0.05) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(${hue}, 150, 255, 0.05) 1px, transparent 1px)`;
        }
    }, 5000);

    // Системные звуки (опционально, можно отключить)
    const enableSounds = false;
    
    if (enableSounds && typeof Audio !== 'undefined') {
        // Только по клику на карточку
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const clickSound = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YQ'); // Заглушка
                clickSound.volume = 0.1;
                clickSound.play().catch(e => console.log('Audio disabled'));
            });
        });
    }
});

// Дополнительные системные функции
function systemDiagnostic() {
    const perf = performance.now().toFixed(2);
    return `System: OK | Render: ${perf}ms | Elements: ${document.querySelectorAll('*').length}`;
}

// Автоматическая проверка при загрузке
window.addEventListener('load', () => {
    setTimeout(() => {
        console.log('%c ' + systemDiagnostic() + ' ', 'background: #000; color: #00ff88; border: 1px solid #00ff88; padding: 2px;');
    }, 500);
});