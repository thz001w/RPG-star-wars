// ============================================
// STAR WARS RPG 3D - Jogo Principal
// ============================================

class StarWarsRPG {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.player = null;
        this.enemies = [];
        this.isPaused = false;
        this.isGameActive = false;
        
        // Player stats
        this.playerStats = {
            health: 100,
            maxHealth: 100,
            energy: 100,
            maxEnergy: 100,
            level: 1,
            exp: 0,
            maxExp: 100,
            attack: 10,
            defense: 5
        };

        // Game state
        this.gameState = {
            mission: "Explorar o planeta Tatooine...",
            missionStage: 0,
            inventory: ['🛡️', '⚔️', '💊'],
            kills: 0
        };

        // Input
        this.keys = {};
        this.mousePosition = { x: 0, y: 0 };
        this.raycaster = new THREE.Raycaster();

        this.init();
    }

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    init() {
        this.setupScene();
        this.setupCamera();
        this.setupRenderer();
        this.setupLights();
        this.createEnvironment();
        this.createPlayer();
        this.createEnemies();
        this.setupEventListeners();
        this.updateHUD();
        this.animate();
    }

    setupScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0e27);
        this.scene.fog = new THREE.Fog(0x0a0e27, 500, 1500);
    }

    setupCamera() {
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            2000
        );
        this.camera.position.set(0, 5, 15);
        this.camera.lookAt(0, 0, 0);
    }

    setupRenderer() {
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
        document.getElementById('game-container').appendChild(this.renderer.domElement);
    }

    setupLights() {
        // Luz ambiente
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        // Luz direcional (sol)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(50, 100, 50);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);

        // Luz azul ambiente (espaço)
        const blueLight = new THREE.PointLight(0x0099ff, 0.5);
        blueLight.position.set(-30, 50, -50);
        this.scene.add(blueLight);
    }

    // ============================================
    // CRIAÇÃO DO CENÁRIO
    // ============================================
    createEnvironment() {
        // Terreno
        const groundGeometry = new THREE.PlaneGeometry(400, 400);
        const groundMaterial = new THREE.MeshStandardMaterial({
            color: 0xd4a574,
            roughness: 0.9,
            metalness: 0.1
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // Rochas/Formações de terreno
        for (let i = 0; i < 15; i++) {
            const rock = this.createRock();
            this.scene.add(rock);
        }

        // Estrutura alienígena (base inimiga)
        this.createAlienStructure();

        // Árvores/Vegetação alienígena
        this.createAlienVegetation();
    }

    createRock() {
        const geometry = new THREE.IcosahedronGeometry(
            Math.random() * 3 + 2,
            2
        );
        const material = new THREE.MeshStandardMaterial({
            color: 0x8b7355,
            roughness: 0.8,
            metalness: 0.2
        });
        const rock = new THREE.Mesh(geometry, material);
        rock.position.set(
            (Math.random() - 0.5) * 300,
            0,
            (Math.random() - 0.5) * 300
        );
        rock.castShadow = true;
        rock.receiveShadow = true;
        rock.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        return rock;
    }

    createAlienStructure() {
        // Estrutura principal (cilindro)
        const mainStructure = new THREE.CylinderGeometry(15, 20, 30, 12);
        const metalMaterial = new THREE.MeshStandardMaterial({
            color: 0x333333,
            roughness: 0.3,
            metalness: 0.8
        });
        const structure = new THREE.Mesh(mainStructure, metalMaterial);
        structure.position.set(-80, 15, -100);
        structure.castShadow = true;
        structure.receiveShadow = true;
        this.scene.add(structure);

        // Antena
        const antennaGeometry = new THREE.CylinderGeometry(1, 1, 40, 8);
        const antenna = new THREE.Mesh(antennaGeometry, metalMaterial);
        antenna.position.set(-80, 45, -100);
        antenna.castShadow = true;
        this.scene.add(antenna);

        // Luz vermelha de alerta
        const alertLight = new THREE.PointLight(0xff0000, 0.8);
        alertLight.position.set(-80, 50, -100);
        this.scene.add(alertLight);
    }

    createAlienVegetation() {
        for (let i = 0; i < 8; i++) {
            // Tronco
            const trunkGeometry = new THREE.CylinderGeometry(1.5, 2, 8, 6);
            const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x4a4a2a });
            const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
            trunk.position.set(
                (Math.random() - 0.5) * 250,
                4,
                (Math.random() - 0.5) * 250
            );
            trunk.castShadow = true;
            trunk.receiveShadow = true;
            this.scene.add(trunk);

            // Folhagem
            const foliageGeometry = new THREE.IcosahedronGeometry(8, 2);
            const foliageMaterial = new THREE.MeshStandardMaterial({
                color: 0x2d5a2d,
                emissive: 0x1a3a1a
            });
            const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
            foliage.position.copy(trunk.position);
            foliage.position.y += 10;
            foliage.castShadow = true;
            foliage.receiveShadow = true;
            this.scene.add(foliage);
        }
    }

    // ============================================
    // CRIAÇÃO DO PERSONAGEM
    // ============================================
    createPlayer() {
        const playerGroup = new THREE.Group();

        // Corpo (cilindro)
        const bodyGeometry = new THREE.CylinderGeometry(1, 1, 2, 8);
        const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a1a });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        body.receiveShadow = true;
        playerGroup.add(body);

        // Cabeça (esfera)
        const headGeometry = new THREE.SphereGeometry(0.8, 8, 8);
        const headMaterial = new THREE.MeshStandardMaterial({ color: 0xc9a961 });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 1.5;
        head.castShadow = true;
        head.receiveShadow = true;
        playerGroup.add(head);

        // Lightsaber (cilindro brilhante)
        const saber = this.createLightsaber();
        playerGroup.add(saber);

        playerGroup.position.set(0, 0, 0);
        this.scene.add(playerGroup);
        this.player = playerGroup;
        this.player.velocity = new THREE.Vector3(0, 0, 0);
        this.player.speed = 0.5;
        this.player.health = this.playerStats.health;
    }

    createLightsaber() {
        const saber = new THREE.Group();
        
        // Cabo
        const handleGeometry = new THREE.CylinderGeometry(0.2, 0.2, 1, 8);
        const handleMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
        const handle = new THREE.Mesh(handleGeometry, handleMaterial);
        handle.position.set(0.8, 0, 0);
        handle.rotation.z = Math.PI / 2;
        saber.add(handle);

        // Lâmina de luz
        const bladeGeometry = new THREE.CylinderGeometry(0.3, 0.3, 3, 8);
        const bladeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
        const blade = new THREE.Mesh(bladeGeometry, bladeMaterial);
        blade.position.set(1.8, 0, 0);
        blade.rotation.z = Math.PI / 2;
        blade.castShadow = true;
        saber.add(blade);

        // Glow da lâmina
        const glowLight = new THREE.PointLight(0x00ff00, 0.5);
        glowLight.position.set(1.8, 0, 0);
        saber.add(glowLight);

        return saber;
    }

    // ============================================
    // CRIAÇÃO DE INIMIGOS
    // ============================================
    createEnemies() {
        const enemyPositions = [
            { x: 30, z: 30 },
            { x: -40, z: 50 },
            { x: 50, z: -30 },
            { x: -60, z: -50 },
            { x: 20, z: -60 }
        ];

        enemyPositions.forEach((pos, index) => {
            const enemy = this.createEnemy(pos.x, pos.z, index);
            this.enemies.push(enemy);
            this.scene.add(enemy);
        });
    }

    createEnemy(x, z, index) {
        const enemyGroup = new THREE.Group();
        const enemyType = index % 2 === 0 ? 'stormtrooper' : 'droid';

        if (enemyType === 'stormtrooper') {
            // Corpo branco
            const bodyGeometry = new THREE.BoxGeometry(1, 2, 0.8);
            const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
            const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
            body.castShadow = true;
            body.receiveShadow = true;
            enemyGroup.add(body);

            // Capacete
            const helmetGeometry = new THREE.SphereGeometry(0.6, 8, 8);
            const helmetMaterial = new THREE.MeshStandardMaterial({ color: 0xcccccc });
            const helmet = new THREE.Mesh(helmetGeometry, helmetMaterial);
            helmet.position.y = 1.2;
            helmet.castShadow = true;
            helmet.receiveShadow = true;
            enemyGroup.add(helmet);

            // Blaster
            const blasterGeometry = new THREE.BoxGeometry(0.2, 0.2, 0.8);
            const blasterMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
            const blaster = new THREE.Mesh(blasterGeometry, blasterMaterial);
            blaster.position.set(0.5, 0.5, 0);
            blaster.castShadow = true;
            enemyGroup.add(blaster);
        } else {
            // Droid (corpo cúbico)
            const bodyGeometry = new THREE.BoxGeometry(0.8, 1.5, 0.8);
            const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xff6600 });
            const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
            body.castShadow = true;
            body.receiveShadow = true;
            enemyGroup.add(body);

            // Cabeça redonda
            const headGeometry = new THREE.SphereGeometry(0.5, 8, 8);
            const headMaterial = new THREE.MeshStandardMaterial({ color: 0xff8833 });
            const head = new THREE.Mesh(headGeometry, headMaterial);
            head.position.y = 1.2;
            head.castShadow = true;
            head.receiveShadow = true;
            enemyGroup.add(head);

            // Antena
            const antennaGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1, 6);
            const antennaMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
            const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
            antenna.position.set(0, 1.7, 0);
            antenna.castShadow = true;
            enemyGroup.add(antenna);
        }

        enemyGroup.position.set(x, 0, z);
        enemyGroup.health = 30;
        enemyGroup.maxHealth = 30;
        enemyGroup.type = enemyType;
        enemyGroup.target = this.player;
        enemyGroup.speed = 0.3;
        enemyGroup.cooldown = 0;

        return enemyGroup;
    }

    // ============================================
    // LÓGICA DO JOGO
    // ============================================
    update() {
        if (!this.isGameActive || this.isPaused) return;

        // Movimento do jogador
        this.updatePlayerMovement();

        // Atualizar câmera
        this.updateCamera();

        // Atualizar inimigos
        this.updateEnemies();

        // Verificar colisões
        this.checkCollisions();

        // Atualizar HUD
        this.updateHUD();

        // Atualizar minimap
        this.updateMinimap();

        // Regenerar energia
        if (this.playerStats.energy < this.playerStats.maxEnergy) {
            this.playerStats.energy += 0.3;
        }
    }

    updatePlayerMovement() {
        const moveVector = new THREE.Vector3(0, 0, 0);
        const moveSpeed = 0.5;

        // W - Frente
        if (this.keys['w'] || this.keys['W']) {
            moveVector.z -= moveSpeed;
        }
        // A - Esquerda
        if (this.keys['a'] || this.keys['A']) {
            moveVector.x -= moveSpeed;
        }
        // S - Trás
        if (this.keys['s'] || this.keys['S']) {
            moveVector.z += moveSpeed;
        }
        // D - Direita
        if (this.keys['d'] || this.keys['D']) {
            moveVector.x += moveSpeed;
        }

        // Aplicar movimento
        this.player.position.add(moveVector);

        // Limitar movimento ao mapa
        this.player.position.x = Math.max(-180, Math.min(180, this.player.position.x));
        this.player.position.z = Math.max(-180, Math.min(180, this.player.position.z));

        // Rotacionar para a câmera
        this.player.lookAt(this.camera.position);
    }

    updateCamera() {
        const distance = 12;
        const height = 6;
        const offsetX = Math.sin(this.mousePosition.x * 0.005) * distance;
        const offsetZ = Math.cos(this.mousePosition.x * 0.005) * distance;

        this.camera.position.x = this.player.position.x + offsetX;
        this.camera.position.y = this.player.position.y + height + this.mousePosition.y * 0.01;
        this.camera.position.z = this.player.position.z + offsetZ;
        this.camera.lookAt(this.player.position.x, this.player.position.y + 1, this.player.position.z);
    }

    updateEnemies() {
        this.enemies.forEach(enemy => {
            if (enemy.health <= 0) return;

            const playerPos = this.player.position;
            const enemyPos = enemy.position;
            const distance = playerPos.distanceTo(enemyPos);

            // Mover em direção ao jogador
            if (distance > 3) {
                const direction = new THREE.Vector3().subVectors(playerPos, enemyPos).normalize();
                enemy.position.addScaledVector(direction, enemy.speed);
                enemy.lookAt(playerPos);
            }

            // Atacar
            enemy.cooldown++;
            if (distance < 5 && enemy.cooldown > 60) {
                this.enemyAttack(enemy);
                enemy.cooldown = 0;
            }
        });
    }

    checkCollisions() {
        // Colisão com inimigos
        this.enemies.forEach(enemy => {
            if (enemy.health > 0) {
                const distance = this.player.position.distanceTo(enemy.position);
                if (distance < 2) {
                    this.takePlayerDamage(5);
                }
            }
        });

        // Remover inimigos mortos do array
        this.enemies = this.enemies.filter(enemy => {
            if (enemy.health <= 0) {
                this.scene.remove(enemy);
                return false;
            }
            return true;
        });
    }

    enemyAttack(enemy) {
        this.takePlayerDamage(Math.floor(Math.random() * 5) + 3);
    }

    // ============================================
    // SISTEMA DE COMBATE
    // ============================================
    performAttack() {
        if (this.playerStats.energy < 10) {
            this.showNotification("Sem energia!");
            return;
        }

        this.playerStats.energy -= 10;

        // Raycasting para detectar inimigos
        this.raycaster.setFromCamera({ x: 0, y: 0 }, this.camera);
        const intersects = this.raycaster.intersectObjects(this.enemies, true);

        if (intersects.length > 0) {
            let targetEnemy = null;
            for (let obj = intersects[0].object; obj; obj = obj.parent) {
                if (this.enemies.includes(obj)) {
                    targetEnemy = obj;
                    break;
                }
            }

            if (targetEnemy) {
                const damage = Math.floor(Math.random() * 10) + 15;
                targetEnemy.health -= damage;
                
                // Efeito visual
                this.createHitEffect(targetEnemy.position);

                if (targetEnemy.health <= 0) {
                    this.enemyDefeated(targetEnemy);
                }
                
                this.showNotification(`⚔️ Dano: ${damage}`);
            }
        }
    }

    takePlayerDamage(damage) {
        const actualDamage = Math.max(1, damage - this.playerStats.defense);
        this.playerStats.health -= actualDamage;

        if (this.playerStats.health <= 0) {
            this.gameOver();
        }
    }

    enemyDefeated(enemy) {
        this.gameState.kills++;
        this.playerStats.exp += 25;

        // Verificar level up
        if (this.playerStats.exp >= this.playerStats.maxExp) {
            this.levelUp();
        }
    }

    levelUp() {
        this.playerStats.level++;
        this.playerStats.exp -= this.playerStats.maxExp;
        this.playerStats.maxExp += 50;
        this.playerStats.maxHealth += 20;
        this.playerStats.health = this.playerStats.maxHealth;
        this.playerStats.attack += 5;
        this.showNotification(`🎉 LEVEL UP! Nível ${this.playerStats.level}`);
    }

    // ============================================
    // EFEITOS VISUAIS
    // ============================================
    createHitEffect(position) {
        // Partículas de dano
        const particleGeometry = new THREE.SphereGeometry(0.3, 4, 4);
        const particleMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        particle.position.copy(position);
        this.scene.add(particle);

        // Remover após um tempo
        setTimeout(() => {
            this.scene.remove(particle);
        }, 500);
    }

    showNotification(text) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = text;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 2000);
    }

    // ============================================
    // HUD e INTERFACE
    // ============================================
    updateHUD() {
        // Atualizar barras de vida e energia
        const healthPercent = (this.playerStats.health / this.playerStats.maxHealth) * 100;
        const energyPercent = (this.playerStats.energy / this.playerStats.maxEnergy) * 100;
        const expPercent = (this.playerStats.exp / this.playerStats.maxExp) * 100;

        document.getElementById('health-bar').style.width = healthPercent + '%';
        document.getElementById('health-text').textContent = 
            `${Math.max(0, Math.floor(this.playerStats.health))}/${this.playerStats.maxHealth}`;

        document.getElementById('energy-bar').style.width = energyPercent + '%';
        document.getElementById('energy-text').textContent = 
            `${Math.max(0, Math.floor(this.playerStats.energy))}/${this.playerStats.maxEnergy}`;

        document.getElementById('level-text').textContent = `Nível: ${this.playerStats.level}`;
        document.getElementById('exp-text').textContent = `Exp: ${Math.floor(this.playerStats.exp)}/${this.playerStats.maxExp}`;

        // Atualizar missão
        const missionText = `${this.gameState.mission}\nInimigos Derrotados: ${this.gameState.kills}`;
        document.getElementById('mission-text').textContent = missionText;

        // Atualizar inventário
        const inventoryGrid = document.getElementById('inventory-grid');
        inventoryGrid.innerHTML = '';
        this.gameState.inventory.forEach((item, index) => {
            const slot = document.createElement('div');
            slot.className = 'inventory-slot';
            slot.textContent = item;
            inventoryGrid.appendChild(slot);
        });
    }

    updateMinimap() {
        const canvas = document.getElementById('minimap-canvas');
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const scale = width / 200;

        // Limpar
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, width, height);

        // Desenhar grade
        ctx.strokeStyle = '#003300';
        ctx.lineWidth = 0.5;
        for (let i = 0; i < width; i += 20) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, height);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(width, i);
            ctx.stroke();
        }

        // Desenhar inimigos
        this.enemies.forEach(enemy => {
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(
                (enemy.position.x + 100) * scale - 3,
                (enemy.position.z + 100) * scale - 3,
                6,
                6
            );
        });

        // Desenhar jogador
        ctx.fillStyle = '#00ff00';
        ctx.beginPath();
        ctx.arc(
            (this.player.position.x + 100) * scale,
            (this.player.position.z + 100) * scale,
            4,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }

    // ============================================
    // CONTROLES DE JOGO
    // ============================================
    startGame() {
        document.getElementById('main-menu').classList.add('hidden');
        this.isGameActive = true;
        this.playerStats.health = this.playerStats.maxHealth;
    }

    pause() {
        this.isPaused = !this.isPaused;
        document.getElementById('pause-menu').classList.toggle('hidden');
    }

    resume() {
        this.isPaused = false;
        document.getElementById('pause-menu').classList.add('hidden');
    }

    restart() {
        location.reload();
    }

    mainMenu() {
        location.reload();
    }

    gameOver() {
        this.isGameActive = false;
        this.showNotification(`GAME OVER! Inimigos Derrotados: ${this.gameState.kills}`);
        setTimeout(() => {
            this.pause();
        }, 1000);
    }

    showControls() {
        alert('CONTROLES:\nW/A/S/D - Mover\nMouse - Câmera\nClique - Atacar\nESPAÇO - Pular\nP - Pausa\n\nDerrote os inimigos para ganhar experiência!');
    }

    // ============================================
    // EVENT LISTENERS
    // ============================================
    setupEventListeners() {
        // Teclado
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;

            if (e.key === 'p' || e.key === 'P') {
                this.pause();
            }
            if (e.key === 'i' || e.key === 'I') {
                const invPanel = document.getElementById('inventory-panel');
                invPanel.classList.toggle('visible');
            }
        });

        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });

        // Mouse
        document.addEventListener('mousemove', (e) => {
            this.mousePosition.x = e.clientX;
            this.mousePosition.y = e.clientY;
        });

        document.addEventListener('click', () => {
            if (this.isGameActive && !this.isPaused) {
                this.performAttack();
            }
        });

        // Redimensionamento da janela
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    // ============================================
    // LOOP DE ANIMAÇÃO
    // ============================================
    animate = () => {
        requestAnimationFrame(this.animate);
        this.update();
        this.renderer.render(this.scene, this.camera);
    }
}

// ============================================
// INICIAR JOGO
// ============================================
const game = new StarWarsRPG();
