// Three.js Scene for Hero Background using pure Vanilla JS
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('canvas-container');

    if (!container) return;

    // Scene Setup
    const scene = new THREE.Scene();
    // scene.fog = new THREE.FogExp2(0xffffff, 0.002); // Removed fog for clearer glass effect

    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 20;
    camera.position.y = 0;
    camera.position.x = 2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Lighting - Enhanced for better realism
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight.position.set(10, 20, 30);
    scene.add(dirLight);

    const dirLight2 = new THREE.DirectionalLight(0xa8c5ff, 1.5);
    dirLight2.position.set(-10, -10, 20);
    scene.add(dirLight2);

    const blueLight = new THREE.PointLight(0x4285f4, 3, 50);
    blueLight.position.set(-10, 0, 10);
    scene.add(blueLight);

    const blueLight2 = new THREE.PointLight(0x6ba3ff, 2, 50);
    blueLight2.position.set(10, 10, 5);
    scene.add(blueLight2);

    // DNA Structure Container
    const dnaGroup = new THREE.Group();
    scene.add(dnaGroup);

    // DNA Parameters
    const DNA_LENGTH = 70;
    const HELIX_RADIUS = 4.2; // Wider radius
    const TURNS = 2.5; // Fewer turns
    const POINTS_PER_TURN = 40;
    const TOTAL_POINTS = TURNS * POINTS_PER_TURN;

    // Create Curves
    const pointsA = [];
    const pointsB = [];

    for (let i = 0; i <= TOTAL_POINTS; i++) {
        const theta = (i / POINTS_PER_TURN) * Math.PI * 2;
        const y = (i - TOTAL_POINTS / 2) * 0.3; // More compact

        // Strand A
        pointsA.push(new THREE.Vector3(
            Math.cos(theta) * HELIX_RADIUS,
            y,
            Math.sin(theta) * HELIX_RADIUS
        ));

        // Strand B (180 offset)
        pointsB.push(new THREE.Vector3(
            Math.cos(theta + Math.PI) * HELIX_RADIUS,
            y,
            Math.sin(theta + Math.PI) * HELIX_RADIUS
        ));
    }

    const curveA = new THREE.CatmullRomCurve3(pointsA);
    const curveB = new THREE.CatmullRomCurve3(pointsB);

    // Glass Material - Blue colored DNA strands
    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x4067B5,   // #4067B5 color
        emissive: 0x2A4570, // Darker blue glow
        emissiveIntensity: 0.5,
        metalness: 0.4,
        roughness: 0.2,
        transmission: 0.2,
        thickness: 1.5,
        transparent: true,
        opacity: 0.95,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        side: THREE.DoubleSide
    });

    // Create Tubes - Thicker and more visible
    const tubeGeometryA = new THREE.TubeGeometry(curveA, 128, 0.5, 20, false);
    const strandA = new THREE.Mesh(tubeGeometryA, glassMaterial);
    dnaGroup.add(strandA);

    const tubeGeometryB = new THREE.TubeGeometry(curveB, 128, 0.5, 20, false);
    const strandB = new THREE.Mesh(tubeGeometryB, glassMaterial);
    dnaGroup.add(strandB);

    // Rungs - Blue color
    const rungMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x5080C8,
        emissive: 0x4067B5,
        emissiveIntensity: 0.3,
        metalness: 0.4,
        roughness: 0.2,
        transparent: true,
        opacity: 0.85,
        clearcoat: 0.8
    });

    const RUNG_COUNT = 20;
    for (let i = 0; i < RUNG_COUNT; i++) {
        const t = i / (RUNG_COUNT - 1);
        const posA = curveA.getPointAt(t);
        const posB = curveB.getPointAt(t);

        const distance = posA.distanceTo(posB);
        const cylinderGeo = new THREE.CylinderGeometry(0.18, 0.18, distance, 12);
        const rung = new THREE.Mesh(cylinderGeo, rungMaterial);

        rung.position.copy(posA).add(posB).multiplyScalar(0.5);
        rung.lookAt(posB);
        rung.rotateX(Math.PI / 2);

        dnaGroup.add(rung);
    }

    // Add capsule/pill shapes at key points with gradient effect
    const capsulePositions = [0.25, 0.55, 0.75];
    capsulePositions.forEach((pos, index) => {
        const posA = curveA.getPointAt(pos);
        const posB = curveB.getPointAt(pos);
        const midpoint = new THREE.Vector3().addVectors(posA, posB).multiplyScalar(0.5);

        // Create capsule group
        const capsuleGroup = new THREE.Group();

        // Blue solid part (left half)
        const capsuleMaterialBlue = new THREE.MeshPhysicalMaterial({
            color: 0x2D4A7A,
            emissive: 0x1A2D4A,
            emissiveIntensity: 0.3,
            metalness: 0.4,
            roughness: 0.2,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1
        });

        // Light blue/transparent part (right half)
        const capsuleMaterialLight = new THREE.MeshPhysicalMaterial({
            color: 0x6B8FC0,
            emissive: 0x4067B5,
            emissiveIntensity: 0.4,
            metalness: 0.2,
            roughness: 0.1,
            transmission: 0.6,
            transparent: true,
            opacity: 0.7,
            clearcoat: 1.0
        });

        const capsuleLength = 2.5;
        const capsuleRadius = 0.7;
        
        // Blue half cylinder
        const cylinderGeoBlue = new THREE.CylinderGeometry(capsuleRadius, capsuleRadius, capsuleLength/2, 20);
        const capsuleBlue = new THREE.Mesh(cylinderGeoBlue, capsuleMaterialBlue);
        capsuleBlue.position.set(-capsuleLength/4, 0, 0);
        capsuleBlue.rotation.z = Math.PI / 2;
        
        // Light half cylinder
        const cylinderGeoLight = new THREE.CylinderGeometry(capsuleRadius, capsuleRadius, capsuleLength/2, 20);
        const capsuleLight = new THREE.Mesh(cylinderGeoLight, capsuleMaterialLight);
        capsuleLight.position.set(capsuleLength/4, 0, 0);
        capsuleLight.rotation.z = Math.PI / 2;
        
        // Sphere caps
        const sphereGeo = new THREE.SphereGeometry(capsuleRadius, 20, 20);
        const capLeft = new THREE.Mesh(sphereGeo, capsuleMaterialBlue);
        const capRight = new THREE.Mesh(sphereGeo, capsuleMaterialLight);
        
        capLeft.position.set(-capsuleLength/2, 0, 0);
        capRight.position.set(capsuleLength/2, 0, 0);
        
        capsuleGroup.add(capsuleBlue);
        capsuleGroup.add(capsuleLight);
        capsuleGroup.add(capLeft);
        capsuleGroup.add(capRight);
        
        capsuleGroup.position.copy(midpoint);
        capsuleGroup.rotation.z = Math.PI / 2 + (index * 0.3);
        
        dnaGroup.add(capsuleGroup);
    });

    // Rotate for best angle
    dnaGroup.rotation.z = Math.PI / 7;
    dnaGroup.rotation.y = 0.4;
    dnaGroup.rotation.x = -0.2;
    dnaGroup.position.set(1, 0, 0);
    dnaGroup.scale.set(0.9, 0.9, 0.9);

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);

        // Rotate DNA Helix slowly
        dnaGroup.rotation.y += 0.002;

        // Floating effect
        dnaGroup.position.y = Math.sin(Date.now() * 0.001) * 0.5;

        // Mouse interaction
        camera.position.x += (mouseX - camera.position.x) * 0.05;
        camera.position.y += (-mouseY - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    // Mouse Movement
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - window.innerWidth / 2) * 0.01;
        mouseY = (event.clientY - window.innerHeight / 2) * 0.01;
    });

    // Resize Handler
    window.addEventListener('resize', () => {
        if (!container) return;
        const width = container.clientWidth;
        const height = container.clientHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        
        // Adjust camera for mobile
        if (window.innerWidth <= 768) {
            camera.position.z = 25;
            dnaGroup.scale.set(0.7, 0.7, 0.7);
        } else if (window.innerWidth <= 1024) {
            camera.position.z = 22;
            dnaGroup.scale.set(0.8, 0.8, 0.8);
        } else {
            camera.position.z = 20;
            dnaGroup.scale.set(0.9, 0.9, 0.9);
        }
    });
    
    // Initial mobile check
    if (window.innerWidth <= 768) {
        camera.position.z = 25;
        dnaGroup.scale.set(0.7, 0.7, 0.7);
    } else if (window.innerWidth <= 1024) {
        camera.position.z = 22;
        dnaGroup.scale.set(0.8, 0.8, 0.8);
    }

    animate();
});
