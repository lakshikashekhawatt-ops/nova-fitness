gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    // 1. Cinematic Intro Sequence
    const introSequence = document.getElementById('intro-sequence');
    const mainContent = document.getElementById('main-content');
    const skipBtn = document.getElementById('skip-intro');

    if (introSequence && mainContent) {
        // If reduced motion is preferred, skip intro immediately
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion || sessionStorage.getItem('nova_intro_seen')) {
            introSequence.style.display = 'none';
            mainContent.style.opacity = '1';
            mainContent.style.visibility = 'visible';
            initScrollAnimations();
        } else {
            // Run cinematic intro
            document.body.style.overflow = 'hidden';
            
            const tl = gsap.timeline({
                onComplete: () => {
                    sessionStorage.setItem('nova_intro_seen', 'true');
                    document.body.style.overflow = '';
                    initScrollAnimations();
                }
            });

            // Show skip button after 2s
            gsap.to(skipBtn, { opacity: 1, duration: 1, delay: 2 });
            
            skipBtn.addEventListener('click', () => {
                tl.progress(1);
            });

            tl.to('.intro-text', {
                y: '0%',
                duration: 1.5,
                stagger: 0.3,
                ease: "power4.out",
                delay: 0.5
            })
            .to('.intro-text', {
                y: '-100%',
                duration: 1.2,
                stagger: 0.2,
                ease: "power4.in",
                delay: 1.5
            })
            .to(introSequence, {
                y: '-100%',
                duration: 1.2,
                ease: "power3.inOut"
            })
            .to(mainContent, {
                opacity: 1,
                duration: 1,
                ease: "power2.out"
            }, "-=0.5");
        }
    } else {
        // Not homepage, just init scroll anims
        initScrollAnimations();
        if(mainContent) {
            gsap.to(mainContent, { opacity: 1, duration: 0.5 });
        }
    }
});

function initScrollAnimations() {
    // Fade Up Elements
    gsap.utils.toArray('.gsap-fade-up').forEach(element => {
        gsap.fromTo(element, 
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Reveal Elements (Image masks)
    gsap.utils.toArray('.gsap-reveal').forEach(element => {
        gsap.fromTo(element,
            { clipPath: 'inset(100% 0 0 0)' },
            {
                clipPath: 'inset(0 0 0 0)',
                duration: 1.5,
                ease: "power3.inOut",
                scrollTrigger: {
                    trigger: element,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Parallax Hero
    const heroImg = document.getElementById('hero-img');
    if (heroImg) {
        gsap.to(heroImg, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: heroImg.parentElement,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    }

    // Navbar interaction on scroll
    const navbar = document.getElementById('navbar');
    if(navbar) {
        ScrollTrigger.create({
            start: 'top -80',
            onUpdate: (self) => {
                if (self.direction === 1) {
                    navbar.classList.add('-translate-y-full');
                } else {
                    navbar.classList.remove('-translate-y-full');
                    navbar.classList.add('bg-nova-graphite/90', 'backdrop-blur-md');
                }
                
                if (self.scroll() === 0) {
                    navbar.classList.remove('bg-nova-graphite/90', 'backdrop-blur-md');
                }
            }
        });
    }
}

    // Cinematic Gym Tour Animation
    const tourContainer = document.querySelector('.tour-container');
    const tourPanels = gsap.utils.toArray('.tour-panel');
    
    if (tourContainer && tourPanels.length > 0) {
        let tlTour = gsap.timeline({
            scrollTrigger: {
                trigger: '#gym-tour',
                start: "center center",
                end: "+=1500", // pin for 1500px of scrolling
                scrub: 1,
                pin: true,
                anticipatePin: 1
            }
        });
        
        // Animate the first panel fading and scaling up to reveal the second
        tlTour.to(tourPanels[0], {
            scale: 1.5,
            opacity: 0,
            duration: 1,
            ease: "power2.inOut"
        })
        // Second panel
        .fromTo(tourPanels[1], { scale: 1 }, { scale: 1.5, opacity: 0, duration: 1, ease: "power2.inOut" }, "+=0.5")
        // Third panel slightly scales
        .to(tourPanels[2], { scale: 1.1, duration: 1, ease: "power2.out" }, "+=0.5");
    }
