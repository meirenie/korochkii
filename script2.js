// Modern Login Form JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePasswordButton = document.querySelector('.toggle-password');
    const submitBtn = form.querySelector('.submit-btn');
    const rememberMeCheckbox = document.getElementById('rememberMe');

    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('nav');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Toggle password visibility
    if (togglePasswordButton) {
        togglePasswordButton.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.textContent = type === 'password' ? '👁️' : '🙈';
        });
    }

    // Load saved email if "Remember Me" was checked
    const savedEmail = localStorage.getItem('rememberedEmail');
    const remembered = localStorage.getItem('rememberMe') === 'true';
    
    if (remembered && savedEmail) {
        emailInput.value = savedEmail;
        rememberMeCheckbox.checked = true;
    }

    // Real-time validation
    const inputs = form.querySelectorAll('input[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });

    function validateField(field) {
        const errorMessage = field.closest('.form-group').querySelector('.error-message');
        let isValid = true;
        let errorText = '';

        // Remove previous error state
        field.classList.remove('error');
        errorMessage.classList.remove('show');
        errorMessage.textContent = '';

        // Required field validation
        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false;
            errorText = 'Это поле обязательно для заполнения';
        }

        // Email validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                errorText = 'Введите корректный email адрес';
            }
        }

        // Password validation
        if (field.type === 'password' && field.value) {
            if (field.value.length < 6) {
                isValid = false;
                errorText = 'Пароль должен содержать минимум 6 символов';
            }
        }

        if (!isValid) {
            field.classList.add('error');
            errorMessage.textContent = errorText;
            errorMessage.classList.add('show');
        }

        return isValid;
    }

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Remove any existing global error messages
        const existingError = form.querySelector('.error-message-global');
        if (existingError) {
            existingError.remove();
        }

        // Validate all fields
        let isFormValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
            return;
        }

        // Save email if "Remember Me" is checked
        if (rememberMeCheckbox.checked) {
            localStorage.setItem('rememberedEmail', emailInput.value);
            localStorage.setItem('rememberMe', 'true');
        } else {
            localStorage.removeItem('rememberedEmail');
            localStorage.removeItem('rememberMe');
        }

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Simulate login attempt
            const email = emailInput.value;
            const password = passwordInput.value;

            // Example: Check credentials (in real app, this would be an API call)
            // For demo purposes, we'll accept any email/password combination
            // In production, you would validate against your backend
            
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;

            // Show success message
            showSuccessMessage();

            // Redirect to dashboard/home after 1.5 seconds
            setTimeout(() => {
                // In a real application, you would redirect to the dashboard
                // window.location.href = 'dashboard.html';
                console.log('Login successful! Redirecting...');
                // For now, just show a message
                alert('Вход выполнен успешно! Добро пожаловать!');
            }, 1500);
        }, 1500);
    });

    function showSuccessMessage() {
        // Remove existing messages if any
        const existingMessage = form.querySelector('.success-message');
        const existingError = form.querySelector('.error-message-global');
        if (existingMessage) existingMessage.remove();
        if (existingError) existingError.remove();

        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message show';
        successMessage.innerHTML = `
            <span style="font-size: 24px;">✅</span>
            <div>
                <strong>Вход выполнен успешно!</strong>
                <p style="margin: 0; font-size: 14px; opacity: 0.9;">Перенаправление...</p>
            </div>
        `;
        
        form.insertBefore(successMessage, form.firstChild);

        // Remove message after redirect
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 1500);
    }

    function showErrorMessage(message) {
        // Remove existing messages if any
        const existingMessage = form.querySelector('.success-message');
        const existingError = form.querySelector('.error-message-global');
        if (existingMessage) existingMessage.remove();
        if (existingError) existingError.remove();

        // Create error message
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message-global show';
        errorMessage.innerHTML = `
            <span style="font-size: 24px;">❌</span>
            <div>
                <strong>Ошибка входа</strong>
                <p style="margin: 0; font-size: 14px; opacity: 0.9;">${message}</p>
            </div>
        `;
        
        form.insertBefore(errorMessage, form.firstChild);

        // Remove message after 5 seconds
        setTimeout(() => {
            errorMessage.classList.remove('show');
            setTimeout(() => errorMessage.remove(), 400);
        }, 5000);
    }

    // Social login buttons
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const provider = this.classList.contains('google-btn') ? 'Google' : 'VK';
            
            // Show loading state
            this.disabled = true;
            const originalText = this.innerHTML;
            this.innerHTML = '<span class="btn-loader"></span> Вход...';
            
            // Simulate social login (replace with actual OAuth implementation)
            setTimeout(() => {
                this.disabled = false;
                this.innerHTML = originalText;
                alert(`Вход через ${provider} будет реализован в ближайшее время`);
            }, 1000);
        });
    });

    // Forgot password link
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Функция восстановления пароля будет доступна в ближайшее время.\nПожалуйста, свяжитесь с поддержкой: info@korochki.est');
        });
    }

    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    if (nav.classList.contains('active')) {
                        nav.classList.remove('active');
                        mobileMenuToggle.classList.remove('active');
                    }
                }
            }
        });
    });

    // Add enter key support for form submission
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                form.dispatchEvent(new Event('submit'));
            }
        });
    });
});

