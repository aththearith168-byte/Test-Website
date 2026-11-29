        const btn = document.getElementById('mobile-menu-btn');
        const closeBtn = document.getElementById('close-menu-btn');
        const menu = document.getElementById('mobile-menu');
        const overlay = document.getElementById('mobile-menu-overlay');

        function openMenu() {
            // Show overlay
            overlay.classList.remove('hidden');
            // Small delay to allow display block to apply before changing opacity for transition
            setTimeout(() => {
                overlay.classList.remove('opacity-0');
                overlay.classList.add('opacity-100');
            }, 10);

            // Slide in menu
            menu.classList.remove('translate-x-full');
            menu.classList.add('translate-x-0');

            // Prevent body scrolling
            document.body.style.overflow = 'hidden';
        }

        function closeMenu() {
            // Slide out menu
            menu.classList.remove('translate-x-0');
            menu.classList.add('translate-x-full');

            // Fade out overlay
            overlay.classList.remove('opacity-100');
            overlay.classList.add('opacity-0');

            // Hide overlay after transition completes
            setTimeout(() => {
                overlay.classList.add('hidden');
            }, 300);

            // Restore body scrolling
            document.body.style.overflow = '';
        }

        btn.addEventListener('click', openMenu);
        closeBtn.addEventListener('click', closeMenu);
        overlay.addEventListener('click', closeMenu);

        // Close menu if window is resized to desktop size
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                closeMenu();
            }
        });