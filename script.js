// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const header = document.querySelector('.header');
    
    if (hamburger && navMenu) {
        // Adjust menu top to match header height
        function updateNavMenuTop() {
            if (header) {
                navMenu.style.top = header.offsetHeight + 'px';
            }
        }
        window.addEventListener('resize', updateNavMenuTop);
        updateNavMenuTop();
        
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
});

// Blog Content Toggle Functionality
function toggleBlogContent(event, element) {
    event.preventDefault();
    
    const blogCard = element.closest('.blog-post-card');
    const fullContent = blogCard.querySelector('.blog-post-full-content');
    const description = blogCard.querySelector('.blog-post-description');
    
    if (fullContent.style.display === 'none' || fullContent.style.display === '') {
        // Show full content
        fullContent.style.display = 'block';
        description.style.display = 'none';
        element.textContent = 'Read Less';
        element.classList.add('expanded');
        
        // Add expanded class to card for styling
        blogCard.classList.add('expanded');
        
        // Smooth scroll to the card
        blogCard.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    } else {
        // Hide full content
        fullContent.style.display = 'none';
        description.style.display = 'block';
        element.textContent = 'Read More';
        element.classList.remove('expanded');
        
        // Remove expanded class from card
        blogCard.classList.remove('expanded');
    }
}

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Language Switcher Functionality
document.addEventListener('DOMContentLoaded', function() {
    const languageButtons = document.querySelectorAll('.lang-switch-btn[data-lang]');
    
    // Language translations
    const translations = {
        bn: {
            // Navigation
            'হোম': 'হোম',
            'পরিচিতি': 'পরিচিতি',
            'চেম্বার সমূহ': 'চেম্বার সমূহ',
            'গবেষণা': 'গবেষণা',
            'অ্যাপয়েন্টমেন্ট নিন': 'অ্যাপয়েন্টমেন্ট নিন',
            
            // Hero Section
            'ডাঃ আবদুল্লাহ আল মোছাব্বির': 'ডাঃ আবদুল্লাহ আল মোছাব্বির',
            'হেমাটোলজিস্ট ও গবেষক': 'হেমাটোলজিস্ট ও গবেষক',
            'এমবিবিএস (ডিএমসি), বিসিএস (স্বাস্থ্য), এমএসিপি (ইউএসএ), সিসিডি (বারডেম), এফসিপিএস (মেডিসিন ১ম পর্ব), এফসিপিএস (হেমাটোলজি)': 'এমবিবিএস (ডিএমসি), বিসিএস (স্বাস্থ্য), এমএসিপি (ইউএসএ), সিসিডি (বারডেম), এফসিপিএস (মেডিসিন ১ম পর্ব), এফসিপিএস (হেমাটোলজি)',
            'সহকারী অধ্যাপক': 'সহকারী অধ্যাপক',
            'হেমাটোলজি ও বিএমটি ইউনিট, ঢাকা মেডিকেল কলেজ হাসপাতাল': 'হেমাটোলজি ও বিএমটি ইউনিট, ঢাকা মেডিকেল কলেজ হাসপাতাল',
            'ডাঃ আবদুল্লাহ আল মোছাব্বির গত ১০ বছরেরও বেশি সময় ধরে রক্তরোগ, থ্যালাসেমিয়া ও ব্লাড ক্যান্সারের মতো জটিল রোগের চিকিৎসা সেবা প্রদান করছেন।': 'ডাঃ আবদুল্লাহ আল মোছাব্বির গত ১০ বছরেরও বেশি সময় ধরে রক্তরোগ, থ্যালাসেমিয়া ও ব্লাড ক্যান্সারের মতো জটিল রোগের চিকিৎসা সেবা প্রদান করছেন।',
            'বিস্তারিত জানুন': 'বিস্তারিত জানুন',
            'থ্যালাসেমিয়া, রক্তরোগ ও মেডিসিন বিশেষজ্ঞ': 'থ্যালাসেমিয়া, রক্তরোগ ও মেডিসিন বিশেষজ্ঞ',
            'সঠিক সময়ে সঠিক চিকিৎসা নিলে বেশিরভাগ রক্তরোগ সম্পূর্ণ নিরাময়যোগ্য।': 'সঠিক সময়ে সঠিক চিকিৎসা নিলে বেশিরভাগ রক্তরোগ সম্পূর্ণ নিরাময়যোগ্য।',
            
            // Quick Info Section
            '১০+ বছর অভিজ্ঞতা': '১০+ বছর অভিজ্ঞতা',
            'থ্যালাসেমিয়া, ব্লাড ক্যান্সার ও অন্যান্য রক্তরোগ চিকিৎসায়': 'থ্যালাসেমিয়া, ব্লাড ক্যান্সার ও অন্যান্য রক্তরোগ চিকিৎসায়',
            'বিশেষজ্ঞ চিকিৎসাসেবা': 'বিশেষজ্ঞ চিকিৎসাসেবা',
            'থ্যালাসেমিয়া, লিউকেমিয়া, লিম্ফোমা, মাইলোমা, আইটিপি ও কেমোথেরাপি': 'থ্যালাসেমিয়া, লিউকেমিয়া, লিম্ফোমা, মাইলোমা, আইটিপি ও কেমোথেরাপি',
            '১৫+ প্রকাশিত গবেষণা': '১৫+ প্রকাশিত গবেষণা',
            'স্বীকৃত জাতীয় ও আন্তর্জাতিক জার্নালে': 'স্বীকৃত জাতীয় ও আন্তর্জাতিক জার্নালে',
            
            // Footer
            'যোগাযোগ': 'যোগাযোগ',
            'অনুসরণ করুন': 'অনুসরণ করুন'
        },
        en: {
            // Navigation
            'হোম': 'Home',
            'পরিচিতি': 'About',
            'চেম্বার সমূহ': 'Chambers',
            'গবেষণা': 'Research',
            'অ্যাপয়েন্টমেন্ট নিন': 'Book Appointment',
            
            // Hero Section
            'ডাঃ আবদুল্লাহ আল মোছাব্বির': 'Dr. Abdullah Al Mosabbir',
            'হেমাটোলজিস্ট ও গবেষক': 'Hematologist & Researcher',
            'এমবিবিএস (ডিএমসি), বিসিএস (স্বাস্থ্য), এমএসিপি (ইউএসএ), সিসিডি (বারডেম), এফসিপিএস (মেডিসিন ১ম পর্ব), এফসিপিএস (হেমাটোলজি)': 'MBBS (DMC), BCS (Health), MACP (USA), CCD (BIRDEM), FCPS (Medicine P1), FCPS (Hematology)',
            'সহকারী অধ্যাপক': 'Assistant Professor',
            'হেমাটোলজি ও বিএমটি ইউনিট, ঢাকা মেডিকেল কলেজ হাসপাতাল': 'Hematology & BMT Unit, Dhaka Medical College Hospital',
            'ডাঃ আবদুল্লাহ আল মোছাব্বির গত ১০ বছরেরও বেশি সময় ধরে রক্তরোগ, থ্যালাসেমিয়া ও ব্লাড ক্যান্সারের মতো জটিল রোগের চিকিৎসা সেবা প্রদান করছেন।': 'Dr. Abdullah Al Mosabbir has been providing medical care for complex conditions like blood disorders, thalassemia, and blood cancers for over 10 years.',
            'বিস্তারিত জানুন': 'Learn More',
            'থ্যালাসেমিয়া, রক্তরোগ ও মেডিসিন বিশেষজ্ঞ': 'Thalassemia, Blood Disorders & Medicine Specialist',
            'সঠিক সময়ে সঠিক চিকিৎসা নিলে বেশিরভাগ রক্তরোগ সম্পূর্ণ নিরাময়যোগ্য।': 'With timely and appropriate treatment, most blood disorders are completely curable.',
            
            // Quick Info Section
            '১০+ বছর অভিজ্ঞতা': '10+ Years Experience',
            'থ্যালাসেমিয়া, ব্লাড ক্যান্সার ও অন্যান্য রক্তরোগ চিকিৎসায়': 'in treating thalassemia, blood cancer and other blood disorders',
            'বিশেষজ্ঞ চিকিৎসাসেবা': 'Specialized Medical Services',
            'থ্যালাসেমিয়া, লিউকেমিয়া, লিম্ফোমা, মাইলোমা, আইটিপি ও কেমোথেরাপি': 'Thalassemia, Leukemia, Lymphoma, Myeloma, ITP & Chemotherapy',
            '১৫+ প্রকাশিত গবেষণা': '15+ Published Research',
            'স্বীকৃত জাতীয় ও আন্তর্জাতিক জার্নালে': 'in recognized national and international journals',
            
            // Footer
            'যোগাযোগ': 'Contact',
            'অনুসরণ করুন': 'Follow Us'
        }
    };
    
    // Function to switch language
    function switchLanguage(lang) {
        console.log('Switching to language:', lang);
        
        // Update all elements with data-bn and data-en attributes
        document.querySelectorAll('[data-bn], [data-en]').forEach(element => {
            const bnText = element.getAttribute('data-bn');
            const enText = element.getAttribute('data-en');
            
            if (lang === 'bn' && bnText) {
                element.textContent = bnText;
            } else if (lang === 'en' && enText) {
                element.textContent = enText;
            }
        });
        
        // Update language switcher buttons (class + aria-pressed)
        languageButtons.forEach(btn => {
            const isCurrent = btn.getAttribute('data-lang') === lang;
            btn.classList.toggle('active', isCurrent);
            btn.setAttribute('aria-pressed', String(isCurrent));
        });

        // Set html lang attribute
        document.documentElement.setAttribute('lang', lang);
        
        // Store language preference
        localStorage.setItem('selectedLanguage', lang);
        
        // Notification removed - no longer showing language change popup
    }
    
    // Language switcher button click events
    languageButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            if (lang) {
                switchLanguage(lang);
            }
        });
    });
    
    // Load saved language preference on page load
    const savedLang = localStorage.getItem('selectedLanguage') || 'bn';
    console.log('Loading saved language:', savedLang);
    switchLanguage(savedLang);
    // Expose switchLanguage to global scope for the standalone toggle button
    window.switchLanguage = switchLanguage;
});

// Single toggle button functionality
(function() {
    const btn = document.getElementById('lang-toggle-btn');
    if (!btn) return;
    function updateBtn() {
        const curr = document.documentElement.getAttribute('lang') || 'bn';
        // Display the language you can switch TO (not the current language)
        btn.textContent = curr === 'bn' ? 'En' : 'বাং';
    }
    updateBtn();
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const curr = document.documentElement.getAttribute('lang') || 'bn';
        const next = curr === 'bn' ? 'en' : 'bn';
        switchLanguage(next);
        updateBtn();
    });
})();

// Language notification function removed - no longer showing popup notifications

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll('.info-card, .hero-text, .doctor-image');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
});

// Form validation for appointment booking
function validateAppointmentForm() {
    const form = document.getElementById('appointmentForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        
        let isValid = true;
        let errorMessage = '';
        
        if (!name) {
            errorMessage += 'নাম প্রয়োজন।\n';
            isValid = false;
        }
        
        if (!phone) {
            errorMessage += 'ফোন নম্বর প্রয়োজন।\n';
            isValid = false;
        } else if (!/^01[3-9]\d{8}$/.test(phone)) {
            errorMessage += 'সঠিক ফোন নম্বর দিন।\n';
            isValid = false;
        }
        
        if (!date) {
            errorMessage += 'তারিখ নির্বাচন করুন।\n';
            isValid = false;
        }
        
        if (!time) {
            errorMessage += 'সময় নির্বাচন করুন।\n';
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            showMessage('আপনার অ্যাপয়েন্টমেন্ট সফলভাবে বুক হয়েছে। শীঘ্রই আমরা আপনার সাথে যোগাযোগ করব।', 'success');
            form.reset();
        } else {
            showMessage(errorMessage, 'error');
        }
    });
}

// Show message function
function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Style the message
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '100px';
    messageDiv.style.right = '20px';
    messageDiv.style.padding = '1rem 2rem';
    messageDiv.style.borderRadius = '10px';
    messageDiv.style.zIndex = '9999';
    messageDiv.style.maxWidth = '400px';
    messageDiv.style.fontSize = '1rem';
    messageDiv.style.fontWeight = '500';
    
    if (type === 'success') {
        messageDiv.style.backgroundColor = '#d4edda';
        messageDiv.style.color = '#155724';
        messageDiv.style.border = '1px solid #c3e6cb';
    } else {
        messageDiv.style.backgroundColor = '#f8d7da';
        messageDiv.style.color = '#721c24';
        messageDiv.style.border = '1px solid #f5c6cb';
    }
    
    document.body.appendChild(messageDiv);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 5000);
}

// Initialize appointment form validation when DOM is loaded
document.addEventListener('DOMContentLoaded', validateAppointmentForm);

// Contact form validation
function validateContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        let errorMessage = '';
        
        if (!name) {
            errorMessage += 'নাম প্রয়োজন।\n';
            isValid = false;
        }
        
        if (!phone) {
            errorMessage += 'ফোন নম্বর প্রয়োজন।\n';
            isValid = false;
        } else if (!/^01[3-9]\d{8}$/.test(phone)) {
            errorMessage += 'সঠিক ফোন নম্বর দিন।\n';
            isValid = false;
        }
        
        if (!message) {
            errorMessage += 'বার্তা লিখুন।\n';
            isValid = false;
        }
        
        if (isValid) {
            showMessage('আপনার বার্তা সফলভাবে পাঠানো হয়েছে। শীঘ্রই আমরা আপনার সাথে যোগাযোগ করব।', 'success');
            form.reset();
        } else {
            showMessage(errorMessage, 'error');
        }
    });
}

// Initialize contact form validation when DOM is loaded
document.addEventListener('DOMContentLoaded', validateContactForm);

// Set minimum date for appointment form
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;
        dateInput.setAttribute('min', formattedDate);
    }
});

// Preloader functionality
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
});

// Back to top button
function createBackToTopButton() {
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.className = 'back-to-top';
    backToTop.style.position = 'fixed';
    backToTop.style.bottom = '30px';
    backToTop.style.right = '30px';
    backToTop.style.width = '50px';
    backToTop.style.height = '50px';
    backToTop.style.borderRadius = '50%';
    backToTop.style.backgroundColor = '#dc3545';
    backToTop.style.color = 'white';
    backToTop.style.border = 'none';
    backToTop.style.cursor = 'pointer';
    backToTop.style.fontSize = '20px';
    backToTop.style.zIndex = '1000';
    backToTop.style.display = 'none';
    backToTop.style.transition = 'all 0.3s ease';
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });
    
    document.body.appendChild(backToTop);
}

// Initialize back to top button
document.addEventListener('DOMContentLoaded', createBackToTopButton);

// Tab functionality for পরিচিতি section
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    if (tabButtons.length > 0 && tabPanes.length > 0) {
        // Ensure first tab is active by default
        const firstButton = tabButtons[0];
        const firstPane = tabPanes[0];
        
        if (firstButton && firstPane) {
            firstButton.classList.add('active');
            firstPane.classList.add('active');
        }
        
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const targetTab = this.getAttribute('data-tab');
                
                // Remove active class from all buttons and panes
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanes.forEach(pane => pane.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Show corresponding tab pane
                const targetPane = document.getElementById(targetTab);
                if (targetPane) {
                    targetPane.classList.add('active');
                }
                
                // Add animation effect
                const activePane = document.querySelector('.tab-pane.active');
                if (activePane) {
                    activePane.style.opacity = '0';
                    activePane.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        activePane.style.transition = 'all 0.5s ease-out';
                        activePane.style.opacity = '1';
                        activePane.style.transform = 'translateY(0)';
                    }, 50);
                }
            });
        });
        
        // Test: Log that tabs are initialized
        console.log('পরিচিতি section tabs initialized successfully');
    }
});

// Initialize animations for tab content when visible
document.addEventListener('DOMContentLoaded', function() {
    const tabSection = document.querySelector('.parichiti-section');
    
    if (tabSection) {
        const tabObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });
        
        tabObserver.observe(tabSection);
        
        // Observe tab content elements
        const tabElements = document.querySelectorAll('.intro-grid, .chamber-grid, .membership-item, .certificate-category');
        tabElements.forEach(el => {
            tabObserver.observe(el);
        });
    }
}); 