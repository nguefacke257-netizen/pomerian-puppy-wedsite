// ==========================================
// GSAP & SCROLL ANIMATIONS
// ==========================================

gsap.registerPlugin(ScrollTrigger);

// Hero Text Animation
gsap.timeline()
    .from(".hero-title .word", {
        duration: 0.8,
        y: 100,
        opacity: 0,
        stagger: 0.2,
        ease: "back.out"
    })
    .from(".hero-subtitle", {
        duration: 0.8,
        y: 20,
        opacity: 0,
        ease: "back.out"
    }, "-=0.5")
    .from(".hero-buttons", {
        duration: 0.8,
        y: 20,
        opacity: 0,
        ease: "back.out"
    }, "-=0.5");

// Floating Cards Animation
gsap.to(".float-card", {
    duration: 3,
    y: -20,
    stagger: 0.1,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
});

// Puppies Section - Stagger Animation on Scroll
gsap.to(".puppy-card", {
    scrollTrigger: {
        trigger: ".puppies-section",
        start: "top center",
        toggleActions: "play none none none"
    },
    duration: 0.6,
    y: 0,
    opacity: 1,
    stagger: 0.1,
    ease: "power2.out"
});

// About Section - Image Animation
gsap.from(".image-wrapper", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 80%",
    },
    duration: 0.8,
    x: -50,
    opacity: 0,
    ease: "power2.out"
});

gsap.from(".about-content", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 80%",
    },
    duration: 0.8,
    x: 50,
    opacity: 0,
    ease: "power2.out"
});

// Stats Counter Animation
const statsElements = document.querySelectorAll(".stat h3");
statsElements.forEach(stat => {
    const finalValue = parseInt(stat.textContent);
    
    ScrollTrigger.create({
        trigger: stat,
        onEnter: () => {
            gsap.fromTo(stat, 
                { innerText: 0 },
                { 
                    innerText: finalValue, 
                    duration: 2,
                    snap: { innerText: 1 },
                    ease: "power2.out",
                    onUpdate: function() {
                        if (finalValue > 10) {
                            stat.innerText = Math.ceil(this.targets()[0].innerText) + (finalValue > 100 ? "+" : "");
                        }
                    }
                }
            );
        },
        once: true
    });
});

// Timeline Animation
gsap.to(".timeline-item", {
    scrollTrigger: {
        trigger: ".adoption-section",
        start: "top 80%",
    },
    duration: 0.5,
    opacity: 1,
    y: 0,
    stagger: 0.15,
    ease: "power2.out"
});

// Guarantee Cards Animation
gsap.to(".guarantee-card", {
    scrollTrigger: {
        trigger: ".guarantee-section",
        start: "top 80%",
    },
    duration: 0.6,
    opacity: 1,
    y: 0,
    stagger: 0.1,
    ease: "power2.out"
});

// Testimonials Animation
gsap.to(".testimonial-card", {
    scrollTrigger: {
        trigger: ".testimonials-section",
        start: "top 80%",
    },
    duration: 0.6,
    opacity: 1,
    y: 0,
    stagger: 0.1,
    ease: "power2.out"
});

// FAQ Animation
gsap.to(".faq-item", {
    scrollTrigger: {
        trigger: ".faq-section",
        start: "top 80%",
    },
    duration: 0.5,
    opacity: 1,
    y: 0,
    stagger: 0.08,
    ease: "power2.out"
});

// Parallax Effect on Hero Video
gsap.to(".video-overlay", {
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
    },
    opacity: 0.3,
    ease: "none"
});

// ==========================================
// HAMBURGER MENU
// ==========================================

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        hamburger.classList.toggle("active");
    });

    // Close menu when link is clicked
    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            hamburger.classList.remove("active");
        });
    });
}

// ==========================================
// FAQ ACCORDION
// ==========================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const header = item.querySelector(".faq-header");
    
    header.addEventListener("click", () => {
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove("active");
            }
        });
        
        // Toggle current item
        item.classList.toggle("active");
        
        // GSAP animation for smooth opening
        if (item.classList.contains("active")) {
            gsap.to(item.querySelector(".faq-content"), {
                duration: 0.3,
                maxHeight: 300,
                ease: "power2.out"
            });
        } else {
            gsap.to(item.querySelector(".faq-content"), {
                duration: 0.3,
                maxHeight: 0,
                ease: "power2.in"
            });
        }
    });
});

// ==========================================
// FORM HANDLING
// ==========================================

const adoptionForm = document.getElementById("adoptionForm");

if (adoptionForm) {
    adoptionForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const formData = {
            fullName: document.getElementById("fullName").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            location: document.getElementById("location").value,
            preference: document.getElementById("preference").value,
            message: document.getElementById("message").value
        };
        
        console.log("Form Data:", formData);
        
        // Show success message
        const submitBtn = adoptionForm.querySelector("button[type='submit']");
        const originalText = submitBtn.textContent;
        
        gsap.to(submitBtn, {
            duration: 0.3,
            backgroundColor: "#28a745",
            onComplete: () => {
                submitBtn.textContent = "✓ Application Submitted!";
                
                setTimeout(() => {
                    gsap.to(submitBtn, {
                        duration: 0.3,
                        backgroundColor: ""
                    });
                    submitBtn.textContent = originalText;
                    adoptionForm.reset();
                }, 2000);
            }
        });
        
        // Here you would typically send the data to a server
        // Example:
        // fetch('/api/adoption-form', { method: 'POST', body: JSON.stringify(formData) })
    });
}

// ==========================================
// NEWSLETTER FORM
// ==========================================

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const input = newsletterForm.querySelector("input");
        const button = newsletterForm.querySelector("button");
        const email = input.value;
        
        console.log("Newsletter subscription:", email);
        
        // Show success animation
        gsap.to(button, {
            duration: 0.3,
            backgroundColor: "#28a745",
            onComplete: () => {
                button.innerHTML = '<i class="fas fa-check"></i>';
                
                setTimeout(() => {
                    gsap.to(button, {
                        duration: 0.3,
                        backgroundColor: ""
                    });
                    button.innerHTML = '<i class="fas fa-paper-plane"></i>';
                    input.value = "";
                }, 1500);
            }
        });
    });
}

// ==========================================
// SMOOTH SCROLL BEHAVIOR
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // Smooth scroll on navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// ==========================================
// VIDEO PLAY BUTTON FUNCTIONALITY
// ==========================================

const playButtons = document.querySelectorAll(".play-button");

playButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.stopPropagation();
        
        const card = button.closest(".puppy-card");
        const cardImage = card.querySelector(".card-image");
        
        // Create a modal or lightbox effect
        gsap.to(button, {
            duration: 0.3,
            scale: 1.2,
            yoyo: true,
            repeat: 1
        });
        
        console.log("Video play clicked for puppy card");
        // You can add a modal/lightbox here
    });
});

// ==========================================
// MOUSE MOVE PARALLAX EFFECT
// ==========================================

document.addEventListener("mousemove", (e) => {
    const floatingCards = document.querySelectorAll(".float-card");
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    floatingCards.forEach((card, index) => {
        gsap.to(card, {
            duration: 0.5,
            x: x * 20 - 10,
            y: y * 20 - 10,
            ease: "sine.out"
        });
    });
});

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

let scrollTopBtn = document.createElement("button");
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.id = "scrollTopBtn";
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border: none;
    background: linear-gradient(135deg, #FF6B9D, #C239B3);
    color: white;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    z-index: 999;
    box-shadow: 0 10px 30px rgba(255, 107, 157, 0.3);
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = "flex";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener("click", () => {
    gsap.to(window, { duration: 1, scrollTo: 0, ease: "power2.inOut" });
});

// Hover effect for scroll top button
scrollTopBtn.addEventListener("mouseenter", () => {
    gsap.to(scrollTopBtn, { duration: 0.3, scale: 1.1 });
});

scrollTopBtn.addEventListener("mouseleave", () => {
    gsap.to(scrollTopBtn, { duration: 0.3, scale: 1 });
});

// ==========================================
// LAZY LOADING IMAGES
// ==========================================

if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.src) {
                    img.style.opacity = "0";
                    gsap.to(img, { duration: 0.5, opacity: 1 });
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll("img").forEach(img => imageObserver.observe(img));
}

// ==========================================
// CONTACT LINK HANDLERS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // WhatsApp
    const whatsappLink = document.querySelector('.whatsapp');
    if (whatsappLink) {
        whatsappLink.addEventListener('click', (e) => {
            console.log('WhatsApp contact initiated');
        });
    }

    // Messenger
    const messengerLink = document.querySelector('.messenger');
    if (messengerLink) {
        messengerLink.addEventListener('click', (e) => {
            console.log('Messenger contact initiated');
        });
    }

    // Email
    const emailLink = document.querySelector('.email');
    if (emailLink) {
        emailLink.addEventListener('click', (e) => {
            console.log('Email contact initiated');
        });
    }

    // Phone
    const phoneLink = document.querySelector('.phone');
    if (phoneLink) {
        phoneLink.addEventListener('click', (e) => {
            console.log('Phone contact initiated');
        });
    }
});

// ==========================================
// INITIAL PAGE SETUP
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // Set initial opacity for animated elements
    gsap.set([".puppy-card", ".timeline-item", ".guarantee-card", ".testimonial-card", ".faq-item"], {
        opacity: 0,
        y: 20
    });

    // Enable pointer events for interactive elements
    document.querySelectorAll(".btn, .nav-menu a, input, textarea, select").forEach(el => {
        el.style.pointerEvents = "auto";
    });
});

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================

// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize
window.addEventListener('resize', debounce(() => {
    ScrollTrigger.refresh();
}, 250));

// Log initialization
console.log("🐾 Pomeranian Paradise website loaded successfully!");
console.log("✨ Animations and interactions enabled");
