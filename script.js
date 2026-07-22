const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    1,
    0.1,
    1000
);

const container =
document.querySelector(".circle");
const renderer = new THREE.WebGLRenderer({
    alpha:true,
    antialias: true,
});
renderer .setSize(container.clientWidth,
    container.clientHeight);
    //renderer.setpixelRatio(window.devicePixelRatio);
container.innerHTML = "";
container.appendChild(renderer.domElement);
const geometry = new THREE.IcosahedronGeometry(1.5,5);
const material = new THREE.MeshPhysicalMaterial({
    color: 0x00d4ff,
    emissive: 0x0066ff,
    emissiveIntensity: 6,
    metalness: 1,
    roughness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0
});
const mesh = new THREE.Mesh(geometry, material);scene.add(mesh);
const light1 = new THREE.PointLight(0xffffff, 2);light1.position.set(5, 5, 5);
scene.add(light1);
const light2 = new THREE.AmbientLight(0x404040, 1.5);
scene.add(light2);
const light3 = new THREE.PointLight(0x00d4ff, 3);
light3.position.set(-5, -5, 5);
scene.add(light3);
const starsGeometry = new THREE.BufferGeometry();
const starsCount = 1000;

const positions = [];

for (let i = 0; i < starsCount; i++) {
    positions.push(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30
    );
}

starsGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
);

const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.03
});
const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);
camera.position.z = 3;
function animate() {
    requestAnimationFrame(animate);
    mesh.rotation.x += 0.005;
    mesh.rotation.y += 0.008;
    mesh.position.y = Math.sin(Date.now()* 0.001) *0.15;
    stars.rotation.y += 0.0005;
stars.rotation.x += 0.0002;
    renderer.render(scene, camera);
}
animate();
