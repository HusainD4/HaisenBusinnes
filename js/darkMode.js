        // Dark mode toggle
        function toggleDarkMode() {
            isDarkMode = !isDarkMode;
            document.body.classList.toggle('light-mode');
            localStorage.setItem('darkMode', isDarkMode);
            
            const icon = document.getElementById('darkModeIcon');
            icon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
            
            showToast(isDarkMode ? 'Light mode enabled' : 'Dark mode enabled', 'info');
        }