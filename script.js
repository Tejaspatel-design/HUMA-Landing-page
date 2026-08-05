// --- NAVIGATION BAR SCROLL LOGIC ---
const navbar = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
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