// Modern Application Form JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('applicationForm');
    const phoneInput = document.getElementById('phone');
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

    // Phone number formatting
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                if (value[0] === '8') {
                    value = '7' + value.substring(1);
                }
                if (value[0] !== '7' && value[0] !== '+') {
                    value = '7' + value;
                }
                
                let formattedValue = '+7';
                if (value.length > 1) {
                    formattedValue += ' (' + value.substring(1, 4);
                }
                if (value.length >= 4) {
                    formattedValue += ') ' + value.substring(4, 7);
                }
                if (value.length >= 7) {
                    formattedValue += '-' + value.substring(7, 9);
                }
                if (value.length >= 9) {
                    formattedValue += '-' + value.substring(9, 11);
                }
                
                e.target.value = formattedValue;
            }
        });

        phoneInput.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value.length <= 4) {
                this.value = '';
            }
        });
    }

    // Real-time validation
    const inputs = form.querySelectorAll('input[required], select[required], textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });

        if (input.type === 'radio') {
            input.addEventListener('change', function() {
                // Validate all radio buttons in the group
                const radioGroup = form.querySelectorAll(`input[name="${this.name}"]`);
                radioGroup.forEach(radio => {
                    const formGroup = radio.closest('.form-group');
                    if (formGroup) {
                        validateRadioGroup(formGroup);
                    }
                });
            });
        }
    });

    function validateField(field) {
        const errorMessage = field.closest('.form-group').querySelector('.error-message');
        let isValid = true;
        let errorText = '';

        // Remove previous error state
        field.classList.remove('error');
        if (errorMessage) {
            errorMessage.classList.remove('show');
            errorMessage.textContent = '';
        }

        // Required field validation
        if (field.hasAttribute('required')) {
            if (field.type === 'checkbox' && !field.checked) {
                isValid = false;
                errorText = 'Необходимо согласие';
            } else if (field.type !== 'checkbox' && field.type !== 'radio' && !field.value.trim()) {
                isValid = false;
                errorText = 'Это поле обязательно для заполнения';
            }
        }

        // Email validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                errorText = 'Введите корректный email адрес';
            }
        }

        // Phone validation
        if (field.type === 'tel' && field.value) {
            const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
            if (!phoneRegex.test(field.value)) {
                isValid = false;
                errorText = 'Введите корректный номер телефона';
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

        // Select validation
        if (field.tagName === 'SELECT' && field.hasAttribute('required') && !field.value) {
            isValid = false;
            errorText = 'Выберите значение из списка';
        }

        if (!isValid) {
            field.classList.add('error');
            if (errorMessage) {
                errorMessage.textContent = errorText;
                errorMessage.classList.add('show');
            }
        }

        return isValid;
    }

    function validateRadioGroup(formGroup) {
        const radioButtons = formGroup.querySelectorAll('input[type="radio"]');
        const errorMessage = formGroup.querySelector('.error-message');
        const isChecked = Array.from(radioButtons).some(radio => radio.checked);

        if (!isChecked) {
            radioButtons.forEach(radio => {
                radio.classList.add('error');
            });
            if (errorMessage) {
                errorMessage.textContent = 'Выберите один из вариантов';
                errorMessage.classList.add('show');
            }
            return false;
        } else {
            radioButtons.forEach(radio => {
                radio.classList.remove('error');
            });
            if (errorMessage) {
                errorMessage.classList.remove('show');
            }
            return true;
        }
    }

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Remove any existing messages
        const existingSuccess = form.querySelector('.success-message');
        const existingError = form.querySelector('.error-message-global');
        if (existingSuccess) existingSuccess.remove();
        if (existingError) existingError.remove();

        // Validate all fields
        let isFormValid = true;
        
        // Validate all input fields
        inputs.forEach(input => {
            if (input.type === 'radio') {
                // Radio buttons are handled separately
                return;
            }
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        // Validate radio groups
        const radioGroups = form.querySelectorAll('.radio-group');
        radioGroups.forEach(radioGroup => {
            const formGroup = radioGroup.closest('.form-group');
            if (formGroup) {
                if (!validateRadioGroup(formGroup)) {
                    isFormValid = false;
                }
            }
        });

        if (!isFormValid) {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                if (firstError.tagName !== 'INPUT' || firstError.type !== 'radio') {
                    firstError.focus();
                }
            }
            return;
        }

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');

        // Get form data
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;

            // Show success message
            showSuccessMessage(data);
            
            // Reset form after 3 seconds
            setTimeout(() => {
                form.reset();
                document.querySelectorAll('.error-message').forEach(msg => {
                    msg.classList.remove('show');
                });
                document.querySelectorAll('.error').forEach(input => {
                    input.classList.remove('error');
                });
            }, 3000);
        }, 2000);
    });

    function showSuccessMessage(data) {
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
                <strong>Заявка отправлена успешно!</strong>
                <p style="margin: 0; font-size: 14px; opacity: 0.9;">Мы свяжемся с вами в ближайшее время по указанному телефону или email.</p>
            </div>
        `;
        
        form.insertBefore(successMessage, form.firstChild);

        // Scroll to top to show message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Log form data (in production, send to server)
        console.log('Application submitted:', data);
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
                <strong>Ошибка отправки заявки</strong>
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

    // Add enter key support (but not for textarea)
    form.querySelectorAll('input:not([type="radio"]):not([type="checkbox"])').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.tagName !== 'TEXTAREA') {
                e.preventDefault();
                // Find next input or submit form
                const formElements = Array.from(form.elements);
                const currentIndex = formElements.indexOf(this);
                const nextElement = formElements[currentIndex + 1];
                
                if (nextElement && (nextElement.tagName === 'INPUT' || nextElement.tagName === 'SELECT' || nextElement.tagName === 'TEXTAREA')) {
                    nextElement.focus();
                } else {
                    form.dispatchEvent(new Event('submit'));
                }
            }
        });
    });
});

