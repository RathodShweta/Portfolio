document.addEventListener('DOMContentLoaded', () => {
    // Certificate Map configuration (set image paths here to make badges clickable)
    const certificateMap = {
        'HTML5': '',
        'CSS3': '',
        'JavaScript': '',
        'React': '',
        'Node.js': '',
        'Express': '',
        'MongoDB': '',
        'PHP': '',
        'Python': ''
    };

    // Theme Switcher System
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    // Apply initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = activeTheme === 'dark' ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggle) return;
        const icon = themeToggle.querySelector('i');
        if (icon) {
            if (theme === 'dark') {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
        }
    }

    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.02,
        rootMargin: '0px 0px -20px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');

                // Handle progress bars specifically
                if (entry.target.classList.contains('skill-card')) {
                    const progressBars = entry.target.querySelectorAll('.progress-fill');
                    progressBars.forEach(bar => {
                        const level = bar.getAttribute('data-level');
                        bar.style.width = level;
                    });
                }

                // Handle stats counters specifically
                if (entry.target.classList.contains('stats-section')) {
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    statNumbers.forEach(stat => {
                        if (stat.classList.contains('counted')) return;
                        stat.classList.add('counted');
                        const target = parseFloat(stat.getAttribute('data-target'));
                        const isFloat = stat.getAttribute('data-target').includes('.');
                        const duration = 1500; // 1.5s
                        const startTime = performance.now();

                        const animate = (currentTime) => {
                            const elapsed = currentTime - startTime;
                            const progress = Math.min(elapsed / duration, 1);

                            // Easing: easeOutQuad
                            const easeProgress = progress * (2 - progress);
                            const val = easeProgress * target;

                            stat.innerText = isFloat ? val.toFixed(1) : Math.floor(val);

                            if (progress < 1) {
                                requestAnimationFrame(animate);
                            } else {
                                stat.innerText = isFloat ? target.toFixed(1) : target;
                            }
                        };
                        requestAnimationFrame(animate);
                    });
                }
            }
        });
    }, observerOptions);

    // Elements to observe
    const animElements = document.querySelectorAll('section, .edu-item, .skill-card, .project-card, .contact-item, .contact-form');
    animElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    // Custom CSS for observer animation
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Mobile Menu Toggle & Accessibility Controller
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navBackdrop = document.getElementById('nav-backdrop');
    const MOBILE_BREAKPOINT = 991;

    function setMobileMenuState(isOpen) {
        if (!hamburger || !navLinks) return;
        navLinks.classList.toggle('active', isOpen);
        if (navBackdrop) {
            navBackdrop.classList.toggle('active', isOpen);
        }
        hamburger.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('menu-open', isOpen);

        const icon = hamburger.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars', !isOpen);
            icon.classList.toggle('fa-times', isOpen);
        }
    }

    function closeMobileMenu() {
        setMobileMenuState(false);
    }

    if (hamburger && navLinks) {
        // Ensure hidden by default on load
        closeMobileMenu();

        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isCurrentlyOpen = navLinks.classList.contains('active');
            setMobileMenuState(!isCurrentlyOpen);
        });

        // Close menu when clicking a navigation link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        // Close menu when clicking the backdrop overlay
        if (navBackdrop) {
            navBackdrop.addEventListener('click', closeMobileMenu);
        }

        // Close menu when clicking outside the navbar
        document.addEventListener('click', (e) => {
            if (!navLinks.classList.contains('active')) return;
            const clickedInsideMenu = navLinks.contains(e.target);
            const clickedToggle = hamburger.contains(e.target);
            if (!clickedInsideMenu && !clickedToggle) {
                closeMobileMenu();
            }
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // Close menu when resizing to desktop width
        window.addEventListener('resize', () => {
            if (window.innerWidth > MOBILE_BREAKPOINT && navLinks.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // Close menu on history/hash navigation or page leave
        window.addEventListener('hashchange', closeMobileMenu);
        window.addEventListener('pagehide', closeMobileMenu);
    }



    // Smooth scroll for nav links (excluding placeholder "#")
    const navLinksList = document.querySelectorAll('.nav-links a');

    function getHeaderOffset() {
        const header = document.querySelector('header');
        return header ? header.offsetHeight : 80;
    }

    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                // If mobile menu is active, it will close via mobile menu click handler
                const elementPosition = target.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - getHeaderOffset();

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Smooth scroll to top for logo
    const logoLink = document.querySelector('.logo');
    if (logoLink) {
        logoLink.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ScrollSpy: Update active class on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + getHeaderOffset() + 20; // 20px buffer for triggering earlier

        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top + window.scrollY;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinksList.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        } else if (window.scrollY < 100) {
            navLinksList.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#home') {
                    link.classList.add('active');
                }
            });
        }
    });

    // Back to Top and Scroll Progress
    const backToTop = document.getElementById('back-to-top');
    const progressPath = document.querySelector('.back-to-top svg path');

    if (backToTop && progressPath) {
        const pathLength = progressPath.getTotalLength();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
        progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';

        const updateProgress = () => {
            const scroll = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const progress = pathLength - (scroll * pathLength / height);
            progressPath.style.strokeDashoffset = progress;

            if (scroll > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        };

        window.addEventListener('scroll', updateProgress);

        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Initialize once
        updateProgress();
    }

    // Custom Cursor Follower Logic
    const cursorDot = document.querySelector('.custom-cursor-dot');
    const cursorOutline = document.querySelector('.custom-cursor-outline');

    if (cursorDot && cursorOutline && window.innerWidth >= 992) {
        document.body.classList.add('custom-cursor-active');

        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 240, fill: "forwards" });
        });

        window.addEventListener('mousedown', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(0.85)';
        });
        window.addEventListener('mouseup', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
        });

        // Hover states for interactable elements
        const updateHoverables = () => {
            const basicHoverables = document.querySelectorAll('a, button, .filter-btn, .project-card, .theme-toggle-btn, .hamburger, .social-links a, .close-modal, .project-overlay, .close-cert-modal');
            const hoverables = Array.from(basicHoverables);
            
            // Add skill badges only if they are clickable (have a mapped certificate image)
            document.querySelectorAll('.skill-badge').forEach(badge => {
                const skillName = badge.textContent.trim();
                if (certificateMap[skillName]) {
                    hoverables.push(badge);
                }
            });

            hoverables.forEach(item => {
                item.removeEventListener('mouseenter', onMouseEnter);
                item.removeEventListener('mouseleave', onMouseLeave);
                item.addEventListener('mouseenter', onMouseEnter);
                item.addEventListener('mouseleave', onMouseLeave);
            });
        };

        function onMouseEnter() {
            cursorDot.classList.add('hovered');
            cursorOutline.classList.add('hovered');
        }

        function onMouseLeave() {
            cursorDot.classList.remove('hovered');
            cursorOutline.classList.remove('hovered');
        }

        updateHoverables();

        window.updateCursorHoverables = updateHoverables;
    }

    // Toast Notification System
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, type = 'success') {
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icon = document.createElement('i');
        if (type === 'success') {
            icon.className = 'fas fa-check-circle';
        } else {
            icon.className = 'fas fa-exclamation-circle';
        }

        const text = document.createElement('span');
        text.innerText = message;

        toast.appendChild(icon);
        toast.appendChild(text);
        toastContainer.appendChild(toast);

        // Trigger transition
        setTimeout(() => {
            toast.classList.add('show');
        }, 50);

        // Remove toast after 4s
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 400);
        }, 4000);
    }

    // Contact Form Validation and Mock Submit
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        const messageInput = document.getElementById('form-message');

        // Validation functions
        const validateInput = (input, minLength = 1) => {
            const group = input.closest('.form-group');
            if (input.value.trim().length < minLength) {
                group.classList.add('is-invalid');
                input.classList.add('is-invalid');
                return false;
            } else {
                group.classList.remove('is-invalid');
                input.classList.remove('is-invalid');
                return true;
            }
        };

        const validateEmail = (input) => {
            const group = input.closest('.form-group');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value.trim())) {
                group.classList.add('is-invalid');
                input.classList.add('is-invalid');
                return false;
            } else {
                group.classList.remove('is-invalid');
                input.classList.remove('is-invalid');
                return true;
            }
        };

        // Input validation on typing/change
        nameInput.addEventListener('input', () => validateInput(nameInput, 3));
        emailInput.addEventListener('input', () => validateEmail(emailInput));
        messageInput.addEventListener('input', () => validateInput(messageInput, 10));

        // Submit handler
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const isNameValid = validateInput(nameInput, 3);
            const isEmailValid = validateEmail(emailInput);
            const isMessageValid = validateInput(messageInput, 10);

            if (isNameValid && isEmailValid && isMessageValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerText;
                submitBtn.innerText = 'Sending...';
                submitBtn.disabled = true;

                const formData = new FormData(contactForm);
                // Access Key - Replace 'YOUR_ACCESS_KEY_HERE' with your real key from web3forms.com
                formData.append('access_key', 'afe86f9d-7089-46e6-85df-267e1fc61365');

                fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                })
                    .then(async (response) => {
                        let json = await response.json();
                        if (response.status === 200) {
                            showToast('Thank you! Your message has been sent successfully.', 'success');
                            contactForm.reset();
                        } else {
                            showToast(json.message || 'Something went wrong. Please try again.', 'error');
                        }
                    })
                    .catch((error) => {
                        showToast('Connection error. Please check your internet and try again.', 'error');
                    })
                    .finally(() => {
                        submitBtn.innerText = originalBtnText;
                        submitBtn.disabled = false;
                    });
            } else {
                showToast('Please correct the validation errors in the form.', 'error');
            }
        });
    }

    // Project Details Modal Handler
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('project-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalTags = document.getElementById('modal-tags');
    const modalDesc = document.getElementById('modal-desc');
    const modalCode = document.getElementById('modal-code');
    const modalDemo = document.getElementById('modal-demo');
    const closeModalBtn = document.querySelector('.close-modal');

    if (projectCards.length > 0 && modal) {
        projectCards.forEach(card => {
            const trigger = card.querySelector('.project-overlay');
            if (trigger) {
                trigger.style.cursor = 'pointer';
                trigger.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    // Set title
                    const titleElement = card.querySelector('h3');
                    if (titleElement && modalTitle) {
                        modalTitle.innerText = titleElement.innerText;
                    }
                    
                    // Set image
                    const imgElement = card.querySelector('.project-img img');
                    if (imgElement && modalImg) {
                        modalImg.src = imgElement.src;
                        modalImg.alt = imgElement.alt || 'Project Image';
                    }
                    
                    // Set tags
                    const tagsElement = card.querySelector('.project-tags');
                    if (tagsElement && modalTags) {
                        modalTags.innerHTML = tagsElement.innerHTML;
                    }
                    
                    // Set description
                    const description = card.getAttribute('data-description');
                    if (description && modalDesc) {
                        modalDesc.innerText = description;
                    }
                    
                    // Set code link
                    const codeLink = card.querySelector('.project-links a:first-child');
                    if (codeLink && modalCode) {
                        modalCode.href = codeLink.href;
                    }
                    
                    // Set demo link
                    const demoLink = card.querySelector('.project-links a:last-child');
                    if (demoLink && modalDemo) {
                        modalDemo.href = demoLink.href;
                    }
                    
                    modal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    
                    // Update cursor hoverables in case the modal content has elements we want the custom cursor to react to
                    if (window.updateCursorHoverables) {
                        window.updateCursorHoverables();
                    }
                });
            }
        });

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', closeModal);
        }
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    // Skill Badge Click and Certificate Modal Handler
    const skillBadges = document.querySelectorAll('.skill-badge');
    const certModal = document.getElementById('certificate-modal');
    const certModalImg = document.getElementById('cert-modal-img');
    const certModalTitle = document.getElementById('cert-modal-title');
    const closeCertModalBtn = document.querySelector('.close-cert-modal');

    if (skillBadges.length > 0 && certModal) {
        skillBadges.forEach(badge => {
            const skillName = badge.textContent.trim();
            const imagePath = certificateMap[skillName];
            
            if (imagePath) {
                badge.classList.add('is-clickable');
                badge.style.cursor = 'pointer';
                badge.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    // Set title
                    if (certModalTitle) {
                        certModalTitle.innerText = `${skillName} Certificate`;
                    }
                    
                    // Set image source
                    if (certModalImg) {
                        certModalImg.src = imagePath;
                        certModalImg.alt = `${skillName} Certificate`;
                    }
                    
                    certModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                    
                    if (window.updateCursorHoverables) {
                        window.updateCursorHoverables();
                    }
                });
            } else {
                badge.style.cursor = 'default';
            }
        });

        const closeCertModal = () => {
            certModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (closeCertModalBtn) {
            closeCertModalBtn.addEventListener('click', closeCertModal);
        }
        
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) {
                closeCertModal();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && certModal.classList.contains('active')) {
                closeCertModal();
            }
        });
    }

    // Internship Certificate Button Handler
    const viewInternshipCertBtn = document.querySelector('.view-internship-cert');
    if (viewInternshipCertBtn && certModal) {
        viewInternshipCertBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (certModalTitle) {
                certModalTitle.innerText = 'Symphonix IT Internship Certificate';
            }
            if (certModalImg) {
                certModalImg.src = 'assets/internship_cert.png';
                certModalImg.alt = 'Symphonix IT Internship Certificate';
            }
            certModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            if (window.updateCursorHoverables) {
                window.updateCursorHoverables();
            }
        });
    }
});
