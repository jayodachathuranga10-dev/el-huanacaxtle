document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Header Scroll Effect
    // ==========================================
    const header = document.querySelector('.main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check immediately on load


    // ==========================================
    // 2. Mobile Navigation Toggle
    // ==========================================
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            mainNav.classList.toggle('active');
        });

        // Close mobile nav when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                mainNav.classList.remove('active');
            });
        });
    }


    // ==========================================
    // 3. Scrollspy (Highlight active nav link)
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    const scrollspy = () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.main-nav a[href*=${sectionId}]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    };
    
    window.addEventListener('scroll', scrollspy);


    // ==========================================
    // 4. Menu Tabs Interactivity
    // ==========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuGrids = document.querySelectorAll('.menu-grid');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Toggle active buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Toggle active grids
            menuGrids.forEach(grid => {
                if (grid.id === `tab-${targetTab}`) {
                    grid.classList.add('active');
                } else {
                    grid.classList.remove('active');
                }
            });
        });
    });


    // ==========================================
    // 5. Reservation Form Handler & Animations
    // ==========================================
    const resForm = document.getElementById('reservationForm');
    const submitBtn = document.getElementById('formSubmitBtn');
    const successState = document.getElementById('formSuccessState');
    const resetBtn = document.getElementById('formResetBtn');

    if (resForm) {
        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando solicitud...';
            submitBtn.style.opacity = '0.7';
            
            // Simulate API request delay
            setTimeout(() => {
                // Fade out form
                resForm.style.opacity = '0';
                
                setTimeout(() => {
                    resForm.classList.add('hidden');
                    successState.classList.remove('hidden');
                    // Scroll container to form header
                    successState.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 350);
                
            }, 1500);
        });
    }

    if (resetBtn && resForm && successState && submitBtn) {
        resetBtn.addEventListener('click', () => {
            // Reset fields
            resForm.reset();
            
            // Transition back to form
            successState.classList.add('hidden');
            resForm.classList.remove('hidden');
            resForm.style.opacity = '1';
            
            // Reset submit button state
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Solicitud';
            submitBtn.style.opacity = '1';
        });
    }


    // ==========================================
    // 6. Leaflet Map Initialization
    // ==========================================
    // Coordinates of Restaurant El Huanacaxtle (Culiacán-Guamúchil Hwy KM 12.5)
    // Approximate Latitude: 24.8967, Longitude: -107.5020
    const huanacaxtleCoords = [24.8967, -107.5020];
    
    try {
        const map = L.map('leafletMap', {
            center: huanacaxtleCoords,
            zoom: 14,
            zoomControl: true,
            scrollWheelZoom: false // Avoid zooming map when scrolling page
        });

        // Add tile layer (OpenStreetMap with styled tone)
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);

        // Custom Green Pin Icon
        const greenIcon = L.icon({
            iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41]
        });

        // Add Marker
        const marker = L.marker(huanacaxtleCoords, { icon: greenIcon }).addTo(map);
        
        // Add Popup
        marker.bindPopup(`
            <div style="font-family: 'Outfit', sans-serif; text-align: center; color: #1e352f;">
                <h4 style="margin: 0 0 4px; font-family: 'Playfair Display', Georgia, serif; font-size: 1.1rem; font-weight: bold;">Restaurant El Huanacaxtle</h4>
                <p style="margin: 0 0 8px; font-size: 0.85rem;">Carretera Culiacán-Guamúchil Km 12.5</p>
                <a href="https://maps.app.goo.gl/MVD56pfiSuwYHbHWA" target="_blank" style="display: inline-block; background-color: #c85c50; color: #fff; text-decoration: none; padding: 4px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600;">Abrir en Maps 🗺️</a>
            </div>
        `).openPopup();
        
    } catch (error) {
        console.error("Error al inicializar el mapa de Leaflet:", error);
        // Fallback: If Leaflet fails to load (e.g. offline), show a fallback background
        const mapElement = document.getElementById('leafletMap');
        if (mapElement) {
            mapElement.innerHTML = `
                <div style="height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; background-color:#eae6df; color:#1e352f; text-align:center; padding: 20px;">
                    <span style="font-size:2rem; margin-bottom:10px;">📍</span>
                    <h4 style="margin:0 0 5px;">Restaurant El Huanacaxtle</h4>
                    <p style="font-size:0.9rem; margin-bottom:10px;">Carretera Culiacán - Guamúchil Km 12.5</p>
                    <a href="https://maps.app.goo.gl/MVD56pfiSuwYHbHWA" target="_blank" style="background-color:#c85c50; color:#fff; padding:6px 12px; border-radius:4px; text-decoration:none; font-size:0.85rem; font-weight:600;">Ver Mapa en Google Maps</a>
                </div>
            `;
        }
    }

});
