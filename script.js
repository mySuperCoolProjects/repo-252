const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  30,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
let mesh;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.OctahedronGeometry(20);
const color = new THREE.Color('#7833aa');
console.log(color.getHex());

const textureLoader = new THREE.TextureLoader();
textureLoader.crossOrigin = true;
textureLoader.load('assets/texture.jpg', texture => {
  const material = new THREE.MeshPhongMaterial({
    color: color.getHex(),
    bumpMap: texture
  });
  mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);
  render();
});

camera.position.z = 100;

const light1 = new THREE.PointLight(0xffffff, 1.5);
light1.position.set(10, 0, 80);
scene.add(light1);

const light2 = new THREE.PointLight(0xffffff, 1.5);
light2.position.set(25, 0, -80);
scene.add(light2);

const render = () => {
  requestAnimationFrame(render);
  mesh.rotation.x += 0.01;
  mesh.rotation.y += 0.01;
  renderer.render(scene, camera);
};
