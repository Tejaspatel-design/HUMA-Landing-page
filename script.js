// --- NAVIGATION BAR SCROLL LOGIC ---
const navbar = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
// --- PRELOADER LOGIC ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('huma-preloader');
    
    // Gives the CSS loading bar animation time to finish (2.2 seconds)
    setTimeout(() => {
        // Fade out the preloader
        preloader.classList.add('preloader-hidden');
        // Allow the user to scroll again
        document.body.classList.remove('loading');
    }, 2200); 
});
// --- THREE.JS 3D CANVAS SETUP ---
const canvasContainer = document.getElementById('anatomy-canvas');

// 1. Initialize Scene, Camera, and Renderer
const scene = new THREE.Scene();

// Set camera aspect ratio based on the specific container, not the whole window
const camera = new THREE.PerspectiveCamera(75, canvasContainer.clientWidth / canvasContainer.clientHeight, 0.1, 1000);
camera.position.z = 4; // Pull camera back slightly

const renderer = new THREE.WebGLRenderer({ 
    alpha: true, // Allows the CSS background/typography to show through
    antialias: true // Smooths out jagged edges
}); 
renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Clear out the HTML placeholder image and append the 3D canvas
canvasContainer.innerHTML = ''; 
canvasContainer.appendChild(renderer.domElement);

// 2. Lighting (Simulating a medical/holographic environment)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4); 
scene.add(ambientLight);

// Cyan light coming from the top right
const cyanLight = new THREE.PointLight(0x2DD4BF, 2, 50); 
cyanLight.position.set(2, 3, 2);
scene.add(cyanLight);

// Purple light coming from the bottom left
const purpleLight = new THREE.PointLight(0x7C3AED, 2, 50); 
purpleLight.position.set(-2, -3, 2);
scene.add(purpleLight);

// 3. Holographic Placeholder (Until Blender model is ready)
// Using a TorusKnot to simulate complex geometry with a wireframe material
const geometry = new THREE.TorusKnotGeometry(1.2, 0.3, 100, 16);
const material = new THREE.MeshStandardMaterial({
    color: 0x2DD4BF,
    wireframe: true,
    transparent: true,
    opacity: 0.6,
    emissive: 0x0a192f, // Subtle inner glow
    emissiveIntensity: 0.5
});
const holographicMesh = new THREE.Mesh(geometry, material);
scene.add(holographicMesh);

// --- BLENDER MODEL LOADER (Commented out for future use) ---
/* 
const loader = new THREE.GLTFLoader();
loader.load('path/to/your/exported_model.glb', function(gltf) {
    // Remove the placeholder
    scene.remove(holographicMesh); 
    
    const humanBody = gltf.scene;
    // Adjust scale and position based on your specific Blender export
    humanBody.scale.set(1, 1, 1); 
    humanBody.position.y = -1; 
    
    scene.add(humanBody);
}, undefined, function (error) {
    console.error('Error loading the 3D model:', error);
});
*/

// 4. Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Slowly rotate the placeholder to make the UI feel alive
    holographicMesh.rotation.y += 0.003;
    holographicMesh.rotation.x += 0.002;

    // If using the loaded model, rotate that instead:
    // if (humanBody) humanBody.rotation.y += 0.005;

    renderer.render(scene, camera);
}
animate();

// 5. Responsive Resizing
// Ensures the 3D model doesn't stretch or distort when the window is resized
window.addEventListener('resize', () => {
    const width = canvasContainer.clientWidth;
    const height = canvasContainer.clientHeight;
    
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
});
// --- SCROLL REVEAL ANIMATIONS ---
// --- TYPEWRITER EFFECT LOGIC ---
const typeTarget = document.getElementById('typewriter-text');
const textToType = typeTarget ? typeTarget.getAttribute('data-text') : '';
let charIndex = 0;
let isTyping = false;

function typeWriter() {
    if (charIndex < textToType.length) {
        // Add a blinking cursor effect
        typeTarget.innerHTML = textToType.substring(0, charIndex + 1) + '<span style="color: #2DD4BF; border-right: 3px solid #2DD4BF; padding-right: 2px; animation: blink 1s step-end infinite;"></span>';
        charIndex++;
        setTimeout(typeWriter, 50); // Adjust typing speed here (lower is faster)
    } else {
        // Remove the cursor when finished
        typeTarget.innerHTML = textToType; 
    }
}

// --- SCROLL REVEAL ANIMATIONS ---
const revealElements = document.querySelectorAll('.reveal-on-scroll');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // 1. Typewriter Logic (already exists)
            if (entry.target.classList.contains('section-header') && !isTyping) {
                isTyping = true;
                setTimeout(typeWriter, 400); 
            }

            // 2. NEW: Stat Bar Animation Logic
            // If the element revealed is the report visual, trigger the bars
            if (entry.target.classList.contains('report-visual')) {
                const bars = entry.target.querySelectorAll('.stat-bar-fill');
                bars.forEach(bar => {
                    // Grab the target width from the HTML data attribute and apply it
                    const targetWidth = bar.getAttribute('data-width');
                    setTimeout(() => {
                        bar.style.width = targetWidth;
                    }, 300); // Slight delay so the user sees them fill
                });
            }
            
            observer.unobserve(entry.target); 
        }
    });
}, {
    root: null,
    threshold: 0.15, 
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});
// --- 3D TILT & GLOW EFFECT FOR BENTO CARDS ---
const bentoCards = document.querySelectorAll('.bento-card');

bentoCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        card.style.transition = 'none'; 
        
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top; 
        
        // Feed coordinates to CSS for the glow effect
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -8; 
        const rotateY = ((x - centerX) / centerX) * 8;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.4s ease, border-color 0.4s ease';
        card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
    });
});
// --- SEAMLESS INFINITE SCROLL LOGIC (Marquee & Carousel) ---

// 1. Clone Marquee Content
const marqueeContent = document.querySelector('.marquee-content');
if (marqueeContent) {
    const clone = marqueeContent.innerHTML;
    marqueeContent.innerHTML += clone; // Duplicates the content inline
}

// 2. Clone Fact Carousel Cards
const factTrack = document.getElementById('fact-track');
if (factTrack) {
    const cards = Array.from(factTrack.children);
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        factTrack.appendChild(clone);
    });
}