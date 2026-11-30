tailwind.config = {
    theme: {
        extend: {
            colors: {
                nova: {
                    offwhite: '#F9F8F6',
                    beige: '#EBE6DF',
                    taupe: '#B8B0A5',
                    charcoal: '#232323',
                    graphite: '#1A1A1A',
                    accent: '#D4AF37' // Subtle metallic gold/warm tone for accents if needed
                }
            },
            fontFamily: {
                display: ['"Oswald"', 'sans-serif'], // Or Playfair Display/Cinzel for more editorial, but Oswald gives a strong athletic feel. Let's use 'Bebas Neue' or 'Oswald' for Display, and 'Inter' for body.
                body: ['"Inter"', 'sans-serif']
            },
            animation: {
                'fade-in': 'fadeIn 1.2s ease-out forwards',
                'slide-up': 'slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'reveal': 'reveal 1.5s cubic-bezier(0.77, 0, 0.175, 1) forwards'
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' }
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(40px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                reveal: {
                    '0%': { clipPath: 'inset(100% 0 0 0)' },
                    '100%': { clipPath: 'inset(0 0 0 0)' }
                }
            }
        }
    }
}
