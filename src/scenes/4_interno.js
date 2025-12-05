import Player from "../components/player.js"
import MovingEnemy from "../components/enemy.js";
import Ascensore from "../components/ascensore.js"
import MovingPlatform1 from "../components/movingplatforms1.js"
import MovingPlatform2 from "../components/movingplatforms2.js"
import MovingPlatform3 from "../components/movingplatforms3.js"

export default class SceneInterno extends Phaser.Scene {

    background;        // oggetto relativo all'elemento "sfondo"
    player;           // oggetto relativo all'elemento "giocatore"
    floorHeight;
    sovrapposizione_player_scalapioli;
    sovrapposizione_player_piattaforma; //controllo animazione camminata sui rulli obliqui e ascensore
    sovrapposizione_player_saggio;
    sovrapposizione_player_guardiapentita;

    constructor() {
        // Il costruttore della classe base Phaser.Scene prende come argomento il nome della scena
        super("scene_interno");
        this.sovrapposizione_player_scalapioli = false;
        this.sovrapposizione_player_piattaforma = false;
        this.sovrapposizione_player_saggio = false;
        this.sovrapposizione_player_guardiapentita = false;
    }

    init() {
        console.log("scene_interno - Executing init()");
        this.floorHeight = this.game.config.height - 190;
        this.worldWidth = 13600;
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_interno - Executing preload()");

        // carica gli sfondi
        this.load.image("background_base2", "assets/images/background/scena2/background2.png");


        // Carichiamo l'immagine del giocatore in formato spritesheet
        const player_spritesheet_config = {
            frameWidth: 97,
            frameHeight: 127,
        };
        this.load.spritesheet("playerrun", "assets/images/characters/spritesheet.png", player_spritesheet_config);

        // Carichiamo l'immagine del nemico in formato spritesheet
        const enemy_spritesheet_config = {
            frameWidth: 289,
            frameHeight: 161,
        };
        this.load.spritesheet("MovingEnemy", "assets/images/characters/spritesheet_guardia.png", enemy_spritesheet_config);

        //Carico asset enviroment
        this.load.image("3_dietro_ascensore", "assets/images/environment_elements/scena2/3_dietro_ascensore.png");
        this.load.image("tubo", "assets/images/environment_elements/scena2/tubo.png");
        this.load.image("lampadario", "assets/images/environment_elements/scena2/lampadario.png");
        this.load.image("scalapioli_2", "assets/images/environment_elements/scena2/scalapioli.png");
        this.load.image("scalalunga", "assets/images/environment_elements/scena2/scalalunga.png");
        this.load.image("vetratascatole", "assets/images/environment_elements/scena2/vetratascatole.png");
        this.load.image("bracciomeccanico", "assets/images/environment_elements/scena2/bracciomeccanico.png");
        this.load.image("ascensore", "assets/images/environment_elements/scena2/ascensore.png");
        this.load.image("ascensore_dietro", "assets/images/environment_elements/scena2/ascensore_dietro.png");
        this.load.image("ascensore_davanti", "assets/images/environment_elements/scena2/ascensore_davanti.png");
        this.load.image("MovingPlatform1", "assets/images/environment_elements/scena2/rullo1.png");
        this.load.image("MovingPlatform2", "assets/images/environment_elements/scena2/rullo2.png");
        this.load.image("MovingPlatform3", "assets/images/environment_elements/scena2/rullo3.png");
        this.load.image("testo_saggio", "assets/images/environment_elements/scena2/testo_saggio.png");
        this.load.image("guardiapentita", "assets/images/environment_elements/scena2/guardiapentita.png");
        this.load.image("testo_guardiapentita", "assets/images/environment_elements/scena2/testo_guardiapentita.png");
        this.load.image("comandoE_guardiapentita", "assets/images/environment_elements/scena2/comandoE.png");

        this.load.image("preso", "assets/images/environment_elements/scena2/preso.png");
    }

    create() {          //va a creare nostra scena
        console.log("scene_interno - Executing create()");

        this.cameras.main.setRoundPixels(true);

        //Enviroment elements


        this.muro1 = this.add.rectangle(311, 345, 171, 638, 0xFFFFFF, 0);
        this.muro1.setOrigin(0, 0);
        this.physics.add.existing(this.muro1, true);

        this.muro2 = this.add.rectangle(31, 345, 171, 638, 0xFFFFFF, 0);
        this.muro2.setOrigin(0, 0);
        this.physics.add.existing(this.muro2, true);

        this.pavimento1 = this.add.rectangle(0, 1465, 759, 78, 0xFFFFFF, 0);
        this.pavimento1.setOrigin(0, 0);
        this.physics.add.existing(this.pavimento1, true);

        this.pavimento2 = this.add.rectangle(762, 1377, 1423, 49, 0xFFFFFF, 0);
        this.pavimento2.setOrigin(0, 0);
        this.physics.add.existing(this.pavimento2, true);

        this.pavimento3 = this.add.rectangle(1160, 686, 1462, 63, 0xFFFFFF, 0);
        this.pavimento3.setOrigin(0, 0);
        this.physics.add.existing(this.pavimento3, true);

        this.pavimento4 = this.add.rectangle(2557, 320, 74, 491, 0xFFFFFF, 0);
        this.pavimento4.setOrigin(0, 0);
        this.physics.add.existing(this.pavimento4, true);

        this.pavimento5 = this.add.rectangle(2483, 250, 190, 102, 0xFFFFFF, 0);
        this.pavimento5.setOrigin(0, 0);
        this.physics.add.existing(this.pavimento5, true);

        this.pavimento6 = this.add.rectangle(2355, 250, 1942, 102, 0xFFFFFF, 0);
        this.pavimento6.setOrigin(1, 0);
        this.physics.add.existing(this.pavimento6, true);

        this.pavimento7 = this.add.rectangle(4160, 590, 1234, 235, 0xFFFFFF, 0);
        this.pavimento7.setOrigin(0, 0);
        this.physics.add.existing(this.pavimento7, true);

        this.pavimento8 = this.add.rectangle(1190, 318, 113, 612, 0xFFFFFF, 0);
        this.pavimento8.setOrigin(0, 1);
        this.physics.add.existing(this.pavimento8, true);

        this.pavimento9 = this.add.rectangle(4070, 508, 142, 306, 0xFFFFFF, 0); //muri scatole vetro
        this.pavimento9.setOrigin(0, 0);
        this.physics.add.existing(this.pavimento9, true);

        this.pavimento10 = this.add.rectangle(5380, 508, 352, 306, 0xFFFFFF, 0);
        this.pavimento10.setOrigin(0, 0);
        this.physics.add.existing(this.pavimento10, true);

        this.contenitore1 = this.add.rectangle(2732, 301, 504, 411, 0xFFFFFF, 0);
        this.contenitore1.setOrigin(0, 0);
        this.physics.add.existing(this.contenitore1, true);

        this.contenitore1b = this.add.rectangle(2830, 257, 313, 455, 0xFFFFFF, 0);
        this.contenitore1b.setOrigin(0, 0);
        this.physics.add.existing(this.contenitore1b, true);

        this.contenitore2 = this.add.rectangle(3435, 326, 313, 355, 0xFFFFFF, 0);
        this.contenitore2.setOrigin(0, 0);
        this.physics.add.existing(this.contenitore2, true);

        this.contenitore2b = this.add.rectangle(3356, 389, 490, 436, 0xFFFFFF, 0);
        this.contenitore2b.setOrigin(0, 0);
        this.physics.add.existing(this.contenitore2b, true);

        this.murodestra = this.add.rectangle(5830, 233, 80, 2157, 0xFFFFFF, 0);
        this.murodestra.setOrigin(0, 0);
        this.physics.add.existing(this.murodestra, true);

        this.pavimento11 = this.add.rectangle(4000, 1241, 1855, 94, 0xFFFFFF, 0);
        this.pavimento11.setOrigin(0, 0);
        this.physics.add.existing(this.pavimento11, true);

        this.piattaforma1 = this.add.rectangle(3435, 1465, 340, 70, 0xFFFFFF, 0);
        this.piattaforma1.setOrigin(0, 0);
        this.physics.add.existing(this.piattaforma1, true);

        this.piattaforma2 = this.add.rectangle(2912, 1721, 356, 659, 0xFFFFFF, 0);
        this.piattaforma2.setOrigin(0, 0);
        this.physics.add.existing(this.piattaforma2, true);

        this.piattaforma3 = this.add.rectangle(3380, 2087, 465, 71, 0xFFFFFF, 0);
        this.piattaforma3.setOrigin(0, 0);
        this.physics.add.existing(this.piattaforma3, true);

        this.pavimento12 = this.add.rectangle(4000, 2301, 1855, 94, 0xFFFFFF, 0);
        this.pavimento12.setOrigin(0, 0);
        this.physics.add.existing(this.pavimento12, true);

        //sfondo
        this.background2 = this.add.image(0, 2399, "background_base2");
        this.background2.setOrigin(0, 1);

        this.bracciomeccanico = this.physics.add.sprite(4930, 0, "bracciomeccanico");
        this.bracciomeccanico.setOrigin(0, 0);
        this.bracciomeccanico.body.allowGravity = false;
        this.bracciomeccanico.body.setImmovable(true);

        this.createScalapioli2();
        this.createMovingPlatforms1();
        this.createMovingPlatforms2();
        this.createMovingPlatforms3();

        this.vetratascatole = this.add.image(4070, 495, "vetratascatole");
        this.vetratascatole.setOrigin(0, 0);

        this.guardiapentita = this.add.image(4490, 2300, "guardiapentita");
        this.guardiapentita.setOrigin(0, 1);
        this.physics.add.existing(this.guardiapentita, true);

        // Player
        const thePlayer = new Player(this, 200, 650, 10000);
        // Aggiungi il player alla fisica
        this.player = this.physics.add.existing(thePlayer);
        // Imposta la camera per seguire i movimenti del giocatore lungo l'asse x
        this.cameras.main.startFollow(this.player);
        //this.cameras.main.setFollowOffset(0, 200); // Abbassiamo la telecamera

        //davanti al player
        this.createMovingEnemy();
        this.createAscensore();

        this.tubo = this.add.image(197, 346, "tubo");
        this.tubo.setOrigin(0, 0);

        this.lampadario = this.add.image(1233, 273, "lampadario");
        this.lampadario.setOrigin(0, 0)

        this.lampadario1 = this.add.image(4396, 834, "lampadario");
        this.lampadario1.setOrigin(0, 0)

        this.ascensore_davanti = this.add.image(881, 343, "ascensore_davanti");
        this.ascensore_davanti.setOrigin(0, 0);

        this.preso = this.add.image(0, 720, "preso");
        this.preso.setOrigin(0, 1);
        this.preso.setScrollFactor(0, 0);
        this.preso.alpha = 0;


        //interazione 01 saggio
        this.interazione_saggio = this.add.rectangle(0, 1492, 750, 300);
        this.interazione_saggio.setOrigin(0, 1);
        this.physics.add.existing(this.interazione_saggio, true);

        this.testo_saggio = this.add.image(0, 720, "testo_saggio");
        this.testo_saggio.setOrigin(0, 1);
        this.testo_saggio.alpha = 0;
        this.testo_saggio.setScrollFactor(0, 0);
        this.physics.add.existing(this.testo_saggio, true);

        //interazione personaggio guardia pentita
        this.interazione_guardiapentita = this.add.rectangle(4100, 2300, 600, 200);
        this.interazione_guardiapentita.setOrigin(0, 1);
        this.physics.add.existing(this.interazione_guardiapentita, true);

        this.comandoE_guardiapentita = this.add.image(4600, 2000, "comandoE_guardiapentita");
        this.comandoE_guardiapentita.setOrigin(0, 0);
        this.comandoE_guardiapentita.alpha = 0;
        this.physics.add.existing(this.comandoE_guardiapentita, true);

        this.testo_guardiapentita = this.add.image(0, 720, "testo_guardiapentita");
        this.testo_guardiapentita.setOrigin(0, 1);
        this.testo_guardiapentita.setScrollFactor(0, 0);
        this.testo_guardiapentita.alpha = 0;
        this.physics.add.existing(this.testo_guardiapentita, true);

        //UI
        this.bottonepausa = this.add.image(1150, 25, "bottonepausa");
        this.bottonepausa.setOrigin(0, 0);
        this.bottonepausa.setScrollFactor(0, 0);
        this.bottonepausa.setInteractive();

        this.bottonepausa.on("pointerover", () => {
            this.bottonepausa = this.add.image(1150, 25, "bottonepausa_acceso");
            this.bottonepausa.setOrigin(0, 0);
            this.bottonepausa.setScrollFactor(0, 0);
        })
        this.bottonepausa.on("pointerout", () => {
            this.bottonepausa = this.add.image(1150, 25, "bottonepausa");
            this.bottonepausa.setOrigin(0, 0);
            this.bottonepausa.setScrollFactor(0, 0);
        })
        this.bottonepausa.on("pointerdown", () => {
            this.bottonepausa.alpha = 0;
            this.scene.pause();
            this.scene.launch("scene_pausa", { sceneName: "scene_interno" });

        });
        this.bottonepausa.alpha = 1;

        // Il player deve collidere con il pavimento, le tubature
        this.physics.add.collider(this.player, this.muro1);
        this.physics.add.collider(this.player, this.muro2);
        this.physics.add.collider(this.player, this.pavimento1);
        this.physics.add.collider(this.player, this.pavimento2);
        this.physics.add.collider(this.player, this.pavimento3);
        this.physics.add.collider(this.player, this.gradino1);
        this.physics.add.collider(this.player, this.gradino2);
        this.physics.add.collider(this.player, this.gradino3);
        this.physics.add.collider(this.player, this.gradino4);
        this.physics.add.collider(this.player, this.gradino5);
        this.physics.add.collider(this.player, this.pavimento4);
        this.physics.add.collider(this.player, this.pavimento5);
        this.physics.add.collider(this.player, this.pavimento6);
        this.physics.add.collider(this.player, this.contenitore1);
        this.physics.add.collider(this.player, this.contenitore1b);
        this.physics.add.collider(this.player, this.contenitore2);
        this.physics.add.collider(this.player, this.contenitore2b);
        this.physics.add.collider(this.player, this.pavimento7);
        this.physics.add.collider(this.player, this.pavimento8);
        this.physics.add.collider(this.player, this.pavimento9);
        this.physics.add.collider(this.player, this.pavimento10);
        this.physics.add.collider(this.player, this.murodestra);
        this.physics.add.collider(this.player, this.pavimento11);
        this.physics.add.collider(this.player, this.piattaforma1);
        this.physics.add.collider(this.player, this.piattaforma2);
        this.physics.add.collider(this.player, this.piattaforma3);
        this.physics.add.collider(this.player, this.pavimento12);

        this.physics.add.collider(this.bracciomeccanico, this.player);
        this.physics.add.overlap(this.scalapioli, this.player, () => {
            this.sovrapposizione_player_scalapioli = true;
        });

        this.physics.add.overlap(this.interazione_saggio, this.player, () => {
            this.sovrapposizione_player_saggio = true;
        });
        this.physics.add.overlap(this.interazione_guardiapentita, this.player, () => {
            this.sovrapposizione_player_guardiapentita = true;
        });

    }

    createMovingEnemy() {
        // Inserisco i nemici in movimento
        this.MovingEnemy = [];

        this.MovingEnemy.push(new MovingEnemy(this, 1600, this.pavimento2.y));
        this.MovingEnemy.push(new MovingEnemy(this, 2500, this.pavimento5.y));

        this.MovingEnemyGroup = this.physics.add.group(this.MovingEnemy);
        // ...sottrai le piattaforme all'effetto della gravità!
        this.MovingEnemyGroup.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

        // Rendi i nemici "solidi". Se il giocatore va sopra il nemico
        // allora il suo stato è "non sta saltando" (questo per riprodurre l'animazione
        // del giocatore fermo).
        this.physics.add.collider(this.MovingEnemyGroup, this.player, () => {
            this.player.isJumping = false;
            this.preso.alpha = 1;
            this.MovingEnemyGroup.children.iterate(function (enemy) {
                enemy.kirikupreso = true;
            });

            this.time.delayedCall(2000, function () {
                this.scene.start("scene_interno");
            }, [], this);
        });
    }

    createAscensore() {
        // Inserisco le piattaforme in movimento
        this.MovingPlatform = [];

        this.MovingPlatform.push(new Ascensore(this, 993, 628));
        this.MovingPlatform.push(new Ascensore(this, 993, 928));
        this.MovingPlatform.push(new Ascensore(this, 993, 1228));
        this.MovingPlatform.push(new Ascensore(this, 993, 1528));
        this.MovingPlatform.push(new Ascensore(this, 993, 328));


        this.MovingPlatformGroup = this.physics.add.group(this.MovingPlatform);
        // ...sottrai le piattaforme all'effetto della gravità!
        this.MovingPlatformGroup.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setScale(1);
            platform.body.setImmovable(true);
            platform.body.setFrictionY(1);
        });

        this.physics.add.collider(this.MovingPlatformGroup, this.player, () => {
            this.player.isJumping = false;
            this.sovrapposizione_player_piattaforma = true;
        });
    }

    createMovingPlatforms1() {
        // Inserisco le piattaforme in movimento
        this.MovingPlatform1 = [];

        this.MovingPlatform1.push(new MovingPlatform1(this, 4250, 760));
        this.MovingPlatform1.push(new MovingPlatform1(this, 5050, 760));
        this.MovingPlatform1.push(new MovingPlatform1(this, 4850, 760));
        this.MovingPlatform1.push(new MovingPlatform1(this, 4650, 760));
        this.MovingPlatform1.push(new MovingPlatform1(this, 4450, 760));


        this.MovingPlatform1 = this.physics.add.group(this.MovingPlatform1);
        // ...sottrai le piattaforme all'effetto della gravità!
        this.MovingPlatform1.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setOrigin(0, 1);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });
    }

    createMovingPlatforms2() {
        // Inserisco le piattaforme in movimento
        this.MovingPlatform2 = [];

        this.MovingPlatform2.push(new MovingPlatform2(this, 3050, 1245));
        this.MovingPlatform2.push(new MovingPlatform2(this, 2850, 1245));
        this.MovingPlatform2.push(new MovingPlatform2(this, 2650, 1245));
        this.MovingPlatform2.push(new MovingPlatform2(this, 2450, 1245));


        this.MovingPlatformGroup2 = this.physics.add.group(this.MovingPlatform2);
        // ...sottrai le piattaforme all'effetto della gravità!
        this.MovingPlatformGroup2.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setOrigin(0, 0);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

    }

    createMovingPlatforms3() {
        // Inserisco le piattaforme in movimento obliquo
        this.MovingPlatform3 = [];

        this.MovingPlatform3.push(new MovingPlatform3(this, 3925, 1220));
        // this.MovingPlatform3.push(new MovingPlatform3(this, 3750, 1200));
        this.MovingPlatform3.push(new MovingPlatform3(this, 3575, 1220));
        // this.MovingPlatform3.push(new MovingPlatform3(this, 3400, 1200));


        this.MovingPlatformGroup3 = this.physics.add.group(this.MovingPlatform3);
        // ...sottrai le piattaforme all'effetto della gravità!
        this.MovingPlatformGroup3.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setScale(1);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

    }

    createScalapioli2() {
        //aggiungere scala a pioli come gruppo di oggetti statici 
        this.scalapioli = this.physics.add.staticGroup()
        this.scalapioli.create(2377, 678, "scalapioli_2").setOrigin(0, 1).refreshBody()
        this.scalapioli.create(5727, 1241, "scalalunga").setOrigin(0, 1).refreshBody()

    }



    update() {
        this.animateBackground2();

        this.MovingPlatformGroup.children.iterate(function (platform) {
            platform.animateAscensore();
        });

        this.MovingPlatform1.children.iterate(function (platform) {
            platform.animateMovingPlatform1();
        });

        this.MovingPlatformGroup2.children.iterate(function (platform) {
            platform.animateMovingPlatform2();
        });

        this.MovingPlatformGroup3.children.iterate(function (platform) {
            platform.animateMovingPlatform3();
        });

        this.player.manageMovements();

        this.MovingEnemyGroup.children.iterate(function (enemy) {
            enemy.animateMovingEnemy();
        });

        this.MovingEnemyGroup.children.iterate(function (enemy) {
            enemy.manageMovements();
        });

        this.animateBraccioMeccanico();

        this.salgoscala2();
        this.salgosupiattaforme();

        this.dialoghi();
        this.checkSceneEnd();

    }

    animateBackground2() {
        /*this.background2.tilePositionX = this.cameras.main.scrollX * 0.5;
        this.background2.tilePositionY = this.cameras.main.scrollY * 0.5;*/

        this.cameras.main.followOffset.x = -this.game.config.width / 2 + this.player.body.x;
        if (this.cameras.main.followOffset.x > 0) {
            this.cameras.main.followOffset.x = 0;

        }

        // Qui c'e' una modifica: per funzionare correttamente la camera,
        // Phaser non gradisce l'uso di this.player.y nel calcolo della
        // posizione della camera. Dobbiamo usare this.player.body.y che
        // però non è influenzato dal Pivot e quindi dobbiamo manualmente
        // sommare l'altezza del giocatore, ovvero al posto di this.player.y,
        // diventa this.player.body.y + this.player.height/2


        this.cameras.main.followOffset.y = this.player.body.y + this.player.height - this.game.config.height / 2;

        if (this.cameras.main.followOffset.y < 2200) {
            this.cameras.main.followOffset.y = 0;

        }

    }

    animateBraccioMeccanico() {
        if (this.bracciomeccanico.y <= 0 && this.bracciomeccanico.x >= 4930) {
            this.bracciomeccanico.body.setVelocityY(55);
            this.bracciomeccanico.body.setVelocityX(0);
        }
        if (this.bracciomeccanico.y >= 200 && this.bracciomeccanico.x >= 4464) {
            this.bracciomeccanico.body.setVelocityY(0);
            this.bracciomeccanico.body.setVelocityX(-150);
        } else if (this.bracciomeccanico.x <= 4862 && this.bracciomeccanico.y >= 0) {
            this.bracciomeccanico.body.setVelocityY(-55);
            this.bracciomeccanico.body.setVelocityX(0);
        } else if (this.bracciomeccanico.y <= 0 && this.bracciomeccanico.x <= 4930) {
            this.bracciomeccanico.body.setVelocityY(0);
            this.bracciomeccanico.body.setVelocityX(150);
        }
    }


    salgoscala2() {
        if ((this.player.KeyW.isDown) && (this.sovrapposizione_player_scalapioli == true)) {
            this.player.body.allowGravity = false;                      //si toglie la gravità al giocatore: non cade
            this.player.saliscala = true;                              //variabile che richiama la partenza dell'animazione
        }

        else if (this.sovrapposizione_player_scalapioli == false) {        //se non si trova sulla scala allora finisce l'animazione
            this.player.saliscala = false;
            this.player.body.allowGravity = true;
        }
        this.sovrapposizione_player_scalapioli = false;

        if ((this.player.KeyS.isDown) && (this.sovrapposizione_player_scalapioli == true)) {
            this.player.body.allowGravity = false;                      //si toglie la gravità al giocatore: non cade
            this.player.saliscala = true;                              //variabile che richiama la partenza dell'animazione
        }
    }

    salgosupiattaforme() {   //fa partire animazione camminata di kiriku quando è sopra le piattafome in movimento
        if (this.sovrapposizione_player_piattaforma == true) {
            this.player.sopra_piattaforma = true;
        }
        else {
            this.player.sopra_piattaforma = false;
        }
        this.sovrapposizione_player_piattaforma = false;
    }

    dialoghi() {
        //Personaggio 1: saggio
        if (this.sovrapposizione_player_saggio == true) {
            this.testo_saggio.alpha = 1;
        }

        if (this.sovrapposizione_player_saggio == false) {
            this.testo_saggio.alpha = 0;
        }
        this.sovrapposizione_player_saggio = false;
    

    //Personaggio guardia pentita
    if (this.sovrapposizione_player_guardiapentita == true) {
        this.comandoE_guardiapentita.alpha = 1;

        if (this.player.KeyE.isDown && (this.sovrapposizione_player_guardiapentita == true)) {
            this.testo_guardiapentita.alpha = 1;
        }
        if (this.testo_guardiapentita.alpha == 1) {
            this.comandoE_guardiapentita.alpha = 0;
        }
    }

    if (this.sovrapposizione_player_guardiapentita == false) {
        this.comandoE_guardiapentita.alpha = 0;
        this.testo_guardiapentita.alpha = 0;
    }
    this.sovrapposizione_player_guardiapentita = false;
}

    checkSceneEnd() {
        // Avvia la scena successiva in caso di superamento dell'area visualizzata
        if (this.player.y >= 2395) {
            this.scene.start("scene_interno");
        }
        if(this.player.x>= 5188 && this.player.y >= 1890){
            this.scene.start("scene_zonafinale");

        }
    }
};
