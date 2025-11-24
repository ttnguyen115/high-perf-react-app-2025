/**
 * Inline script to prevent theme flashing
 * This runs immediately when the page loads, before React hydration
 */
export function getThemeScript() {
    return `
        (function() {
            function getStoredTheme() {
                try {
                    return localStorage.getItem('theme') || 'system';
                } catch {
                    return 'system';
                }
            }
            
            function getSystemTheme() {
                return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            }
            
            function applyTheme() {
                const theme = getStoredTheme();
                const actualTheme = theme === 'system' ? getSystemTheme() : theme;
                
                document.documentElement.classList.remove('light', 'dark');
                document.documentElement.classList.add(actualTheme);
                
                // Set data attribute for CSS selectors that might need it
                document.documentElement.setAttribute('data-theme', actualTheme);
            }
            
            // Apply theme immediately
            applyTheme();
            
            // Enable smooth transitions after initial theme application
            requestAnimationFrame(function() {
                requestAnimationFrame(function() {
                    document.documentElement.classList.add('theme-loaded');
                });
            });
            
            // Listen for system theme changes
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function() {
                const currentTheme = getStoredTheme();
                if (currentTheme === 'system') {
                    applyTheme();
                }
            });
        })();
    `;
}
