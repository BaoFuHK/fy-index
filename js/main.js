document.addEventListener('DOMContentLoaded', () => {
    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            // navbar.style.padding = '10px 0'; // Removed to keep consistent height
        } else {
            navbar.style.boxShadow = 'none'; // HK style usually flat until scroll
            // navbar.style.padding = '15px 0';
        }
    });

    // 移动端菜单切换
    // 使用 document.querySelector 获取页面上实际存在的第一个 .hamburger 元素
    // 因为 index.html, index_cn.html, index_tech.html 结构可能略有不同
    const hamburger = document.querySelector('.hamburger');
    
    // 获取导航菜单，兼容不同页面的类名
    const navMenu = document.querySelector('.nav-menu') || document.querySelector('.nav-links');
    
    // 获取汉堡图标，用于切换 class
    const hamburgerIcon = hamburger ? hamburger.querySelector('i') : null;
    
    if (hamburger && navMenu) {
        // 先移除旧的事件监听器（虽然 DOMContentLoaded 只运行一次，但为了保险起见，这里逻辑是全新的）
        // 实际上 cloneNode 可以移除事件监听器，或者我们确保代码逻辑正确
        
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation(); // 阻止冒泡，防止触发 document 点击关闭逻辑
            navMenu.classList.toggle('active');
            
            // Toggle Icon
            if (hamburgerIcon) {
                if (navMenu.classList.contains('active')) {
                    hamburgerIcon.classList.remove('fa-bars');
                    hamburgerIcon.classList.add('fa-times');
                } else {
                    hamburgerIcon.classList.remove('fa-times');
                    hamburgerIcon.classList.add('fa-bars');
                }
            }
        });

        // 点击页面其他地方关闭菜单
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                navMenu.classList.remove('active');
                if (hamburgerIcon) {
                    hamburgerIcon.classList.remove('fa-times');
                    hamburgerIcon.classList.add('fa-bars');
                }
            }
        });

        // 点击链接关闭移动端菜单
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (hamburgerIcon) {
                    hamburgerIcon.classList.remove('fa-times');
                    hamburgerIcon.classList.add('fa-bars');
                }
            });
        });
    }

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId) return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // 计算头部高度
                const headerOffset = 100; // Adjusted for HK style header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 简单的淡入动画
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.solution-box, .feature-row, .about-content, .hero-text').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});