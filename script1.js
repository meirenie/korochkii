// Modern Registration Form JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const strengthFill = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    const submitBtn = form.querySelector('.submit-btn');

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
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            this.textContent = type === 'password' ? '👁️' : '🙈';
        });
    });

    // Password strength checker
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = checkPasswordStrength(password);
        
        strengthFill.className = 'strength-fill';
        if (password.length > 0) {
            strengthFill.classList.add(strength.level);
            strengthText.textContent = strength.text;
        } else {
            strengthText.textContent = 'Введите пароль';
        }
    });

    function checkPasswordStrength(password) {
        let strength = 0;
        
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z\d]/.test(password)) strength++;

        if (strength <= 2) {
            return { level: 'weak', text: 'Слабый пароль' };
        } else if (strength <= 3) {
            return { level: 'medium', text: 'Средний пароль' };
        } else {
            return { level: 'strong', text: 'Надёжный пароль' };
        }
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
        if (field.id === 'password' && field.value) {
            if (field.value.length < 8) {
                isValid = false;
                errorText = 'Пароль должен содержать минимум 8 символов';
            }
        }

        // Confirm password validation
        if (field.id === 'confirmPassword' && field.value) {
            if (field.value !== passwordInput.value) {
                isValid = false;
                errorText = 'Пароли не совпадают';
            }
        }

        // FIO validation
        if (field.id === 'fio' && field.value) {
            const fioParts = field.value.trim().split(/\s+/);
            if (fioParts.length < 2) {
                isValid = false;
                errorText = 'Введите полное ФИО (минимум имя и фамилия)';
            }
        }

        // Checkbox validation
        if (field.type === 'checkbox' && !field.checked) {
            isValid = false;
            errorText = 'Необходимо согласие с условиями';
        }

        if (!isValid) {
            field.classList.add('error');
            errorMessage.textContent = errorText;
            errorMessage.classList.add('show');
        }

        return isValid;
    }

    // Real-time password confirmation check
    confirmPasswordInput.addEventListener('input', function() {
        if (this.value && passwordInput.value) {
            validateField(this);
        }
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields
        let isFormValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        // Special check for password confirmation
        if (passwordInput.value !== confirmPasswordInput.value) {
            validateField(confirmPasswordInput);
            isFormValid = false;
        }

        if (!isFormValid) {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
            return;
        }

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;

            // Show success message
            showSuccessMessage();
            
            // Reset form after 2 seconds
            setTimeout(() => {
                form.reset();
                strengthFill.className = 'strength-fill';
                strengthText.textContent = 'Введите пароль';
                document.querySelectorAll('.error-message').forEach(msg => {
                    msg.classList.remove('show');
                });
                document.querySelectorAll('.error').forEach(input => {
                    input.classList.remove('error');
                });
            }, 2000);
        }, 2000);
    });

    function showSuccessMessage() {
        // Remove existing success message if any
        const existingMessage = form.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message show';
        successMessage.innerHTML = `
            <span style="font-size: 24px;">✅</span>
            <div>
                <strong>Регистрация успешна!</strong>
                <p style="margin: 0; font-size: 14px; opacity: 0.9;">Вы будете перенаправлены на страницу входа...</p>
            </div>
        `;
        
        form.insertBefore(successMessage, form.firstChild);

        // Remove message after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
            setTimeout(() => successMessage.remove(), 400);
        }, 5000);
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
});
