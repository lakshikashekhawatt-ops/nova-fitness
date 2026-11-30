// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Common JS functions for all pages
document.addEventListener('DOMContentLoaded', () => {
    buildFooter();
    setupMobileMenu();
    
    // Page specific builds
    if (document.getElementById('programs-container')) {
        buildProgramsPreview();
    }
    if (document.getElementById('trainers-container')) {
        buildTrainers();
    }
    if (document.getElementById('testimonials-container')) {
        buildTestimonials();
    }
});

function buildFooter() {
    const footer = document.getElementById('global-footer');
    if (!footer) return;

    footer.innerHTML = `
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div class="col-span-1 md:col-span-1">
                <a href="index.html" class="flex items-center gap-2 mb-4">
                    <!-- Placeholder for the user's generated logo -->
                    <img src="assets/nova-logo.png" alt="Nova Fitness" class="h-10 object-contain" onerror="this.outerHTML='<span class=\\'font-display text-3xl tracking-widest uppercase\\'>${novaData.brand.name}</span>'">
                </a>
                <p class="text-nova-charcoal/70 text-sm font-light leading-relaxed">${novaData.brand.tagline}</p>
            </div>
            
            <div>
                <h4 class="font-display text-lg tracking-wider uppercase mb-6 text-nova-charcoal">Explore</h4>
                <ul class="space-y-4 text-sm tracking-wide font-light">
                    <li><a href="index.html" class="hover:text-nova-taupe transition-colors">Home</a></li>
                    <li><a href="about.html" class="hover:text-nova-taupe transition-colors">About</a></li>
                    <li><a href="programs.html" class="hover:text-nova-taupe transition-colors">Programs</a></li>
                    <li><a href="membership.html" class="hover:text-nova-taupe transition-colors">Membership</a></li>
                </ul>
            </div>
            
            <div>
                <h4 class="font-display text-lg tracking-wider uppercase mb-6 text-nova-charcoal">Contact</h4>
                <ul class="space-y-4 text-sm tracking-wide font-light text-nova-charcoal/80">
                    <li>${novaData.contact.address}</li>
                    <li><a href="tel:${novaData.contact.phone.replace(/\s+/g, '')}" class="hover:text-nova-charcoal transition-colors">${novaData.contact.phone}</a></li>
                    <li><a href="mailto:${novaData.contact.email}" class="hover:text-nova-charcoal transition-colors">${novaData.contact.email}</a></li>
                </ul>
            </div>
            
            <div>
                <h4 class="font-display text-lg tracking-wider uppercase mb-6 text-nova-charcoal">Social</h4>
                <ul class="space-y-4 text-sm tracking-wide font-light">
                    <li><a href="${novaData.social.instagram}" target="_blank" class="hover:text-nova-taupe transition-colors">Instagram</a></li>
                    <li><a href="${novaData.social.facebook}" target="_blank" class="hover:text-nova-taupe transition-colors">Facebook</a></li>
                </ul>
                <div class="mt-8">
                    <a href="https://wa.me/${novaData.contact.whatsapp}" target="_blank" class="flex items-center gap-2 text-sm tracking-wider uppercase font-semibold hover:text-green-600 transition-colors">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.571-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                        WhatsApp Us
                    </a>
                </div>
            </div>
        </div>
        <div class="max-w-7xl mx-auto border-t border-nova-charcoal/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs tracking-wider text-nova-charcoal/60">
            <p>&copy; ${new Date().getFullYear()} ${novaData.brand.name}. All rights reserved.</p>
            <p class="mt-4 md:mt-0">Premium Fitness Experience</p>
        </div>
    `;
}

function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    
    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('translate-x-full');
            const spans = btn.querySelectorAll('span');
            spans[0].classList.toggle('translate-y-1.5');
            spans[0].classList.toggle('rotate-45');
            spans[1].classList.toggle('-translate-y-1');
            spans[1].classList.toggle('-rotate-45');
        });
    }
}

function buildProgramsPreview() {
    const container = document.getElementById('programs-container');
    const previewPrograms = novaData.programs.slice(0, 3); // Take first 3
    
    let html = '';
    previewPrograms.forEach(prog => {
        html += `
            <a href="programs.html#${prog.id}" class="group block relative h-[450px] overflow-hidden">
                <img src="${prog.image}" alt="${prog.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                <div class="absolute inset-0 bg-gradient-to-t from-nova-graphite via-nova-graphite/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div class="absolute inset-0 p-8 flex flex-col justify-end">
                    <span class="text-nova-taupe text-xs tracking-widest uppercase mb-2">${prog.goal}</span>
                    <h3 class="font-display text-3xl tracking-wide uppercase mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform">${prog.title}</h3>
                    <p class="font-light text-sm text-nova-offwhite/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-3">${prog.description}</p>
                </div>
            </a>
        `;
    });
    container.innerHTML = html;
}

function buildTrainers() {
    const container = document.getElementById('trainers-container');
    let html = '';
    novaData.trainers.forEach(trainer => {
        html += `
            <div class="group cursor-pointer gsap-fade-up">
                <div class="relative overflow-hidden h-[450px] mb-6">
                    <img src="${trainer.image}" alt="${trainer.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0">
                    <div class="absolute inset-0 bg-nova-graphite/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <a href="contact.html?trainer=${trainer.name.replace(/\s+/g, '-').toLowerCase()}" class="border border-nova-offwhite text-nova-offwhite px-6 py-2 tracking-widest uppercase text-sm hover:bg-nova-offwhite hover:text-nova-graphite transition-colors transform translate-y-4 group-hover:translate-y-0">Book Session</a>
                    </div>
                </div>
                <h3 class="font-display text-2xl uppercase tracking-wide mb-1">${trainer.name}</h3>
                <p class="text-nova-taupe text-sm tracking-widest uppercase mb-3">${trainer.specialty}</p>
                <p class="font-light text-sm text-nova-charcoal/70">${trainer.bio}</p>
            </div>
        `;
    });
    container.innerHTML = html;
}

function buildTestimonials() {
    const container = document.getElementById('testimonials-container');
    let html = '';
    
    novaData.testimonials.forEach((test, index) => {
        html += `
            <div class="absolute inset-0 transition-opacity duration-1000 flex flex-col items-center justify-center testimonial-slide ${index === 0 ? 'opacity-100 z-10' : 'opacity-0 z-0'}">
                <svg class="w-10 h-10 text-nova-taupe/30 mb-8" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                <p class="text-xl md:text-3xl font-light leading-relaxed text-center mb-8 italic">"${test.quote}"</p>
                <div class="text-center">
                    <h4 class="font-display text-lg tracking-widest uppercase">${test.name}</h4>
                    <span class="text-nova-taupe text-xs tracking-widest uppercase">${test.goal}</span>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    // Simple slider logic
    let currentSlide = 0;
    const slides = container.querySelectorAll('.testimonial-slide');
    
    if (slides.length > 1) {
        setInterval(() => {
            slides[currentSlide].classList.remove('opacity-100', 'z-10');
            slides[currentSlide].classList.add('opacity-0', 'z-0');
            
            currentSlide = (currentSlide + 1) % slides.length;
            
            slides[currentSlide].classList.remove('opacity-0', 'z-0');
            slides[currentSlide].classList.add('opacity-100', 'z-10');
        }, 5000);
    }
}
