import Player from "../components/player.js"
import Gocce from "../components/goccia1.js"
import Gocce2 from "../components/goccia2.js"
import Gocce3 from "../components/goccia3.js"
import Gocce4 from "../components/goccia4.js"
import Gocce5 from "../components/goccia5.js"
import Gocce6 from "../components/goccia6.js"
import Gocce7 from "../components/goccia7.js"
import ColpoRana from "../components/colporana.js"

export default class SceneZonaFinale extends Phaser.Scene {

    sovrapposizione_player_rettangolovittoria;

    constructor() {

        super("scene_zonafinale");

        this.sovrapposizione_player_rettangolovittoria = false;
    }

    init() {
        console.log("scene_zonafinale - Executing init()");
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_zonafinale - Executing preload()");

        this.load.image("background3", "assets/images/background/backgroundscena3.png");
        this.load.image("piattaforma", "assets/images/environment_elements/scena3/piattaforma.png");
        this.load.image("Gocce", "assets/images/environment_elements/scena3/goccia.png");
        this.load.image("ColpoRana", "assets/images/environment_elements/scena3/sputo.png");
        this.load.image("luce", "assets/images/background/luci.png");
        this.load.image("rana", "assets/images/characters/1/rana.png");
        this.load.image("salto_piattaforma", "assets/images/environment_elements/scena3/salto_piattaforma.png");
        this.load.image("rettangolofinale", "assets/images/environment_elements/scena3/rettangolofinale.png");
        this.load.image("indietrobutton", "assets/images/environment_elements/copertina/indietrobutton.png");

        // Carichiamo l'immagine del giocatore in formato spritesheet
        const player_spritesheet_config = {
            frameWidth: 97,
            frameHeight: 135,
        };
        this.load.spritesheet("playerrun", "assets/images/characters/spritesheet_villaggio.png", player_spritesheet_config);

      
    }

    create() {          //va a creare nostra scena
        console.log("scene_zonafinale - Executing create()");



        this.background = this.add.image(0, 720, "background3");
        this.background.setOrigin(0, 1);
        this.background.setScale(1);

        this.luce = this.add.image(0, 0, "luce");
        this.luce.setOrigin(0, 0);
        this.add.tween({
            targets: [this.luce],
            ease: 'Sine.easeInOut',
            duration: 500,
            delay: 100,
            alpha: {
                getStart: () => 1,
                getEnd: () => 0
            },
            yoyo: true,
            loop: -1
        });



        this.base1 = this.add.rectangle(0, 550, 180, 400);
        this.base1.setOrigin(0, 0);
        this.physics.add.existing(this.base1, true);

        this.rettangolovittoria = this.add.rectangle(1240, 415, 130, 40);
        this.rettangolovittoria.setOrigin(1, 1);
        this.physics.add.existing(this.rettangolovittoria, true);

        this.piattaforma = this.add.image(225, 563, "piattaforma");
        this.piattaforma.setOrigin(0, 0);

        this.rettangolopiattaforma = this.add.rectangle(225, 583, 115, 33);
        this.rettangolopiattaforma.setOrigin(0, 0);
        this.physics.add.existing(this.rettangolopiattaforma, true);

        this.piattaforma2 = this.add.image(358, 477, "piattaforma");
        this.piattaforma2.setOrigin(0, 0);

        this.rettangolopiattaforma2 = this.add.rectangle(358, 497, 115, 33);
        this.rettangolopiattaforma2.setOrigin(0, 0);
        this.physics.add.existing(this.rettangolopiattaforma2, true);

        this.piattaforma3 = this.add.image(491, 563, "piattaforma");
        this.piattaforma3.setOrigin(0, 0);

        this.rettangolopiattaforma3 = this.add.rectangle(491, 583, 115, 33);
        this.rettangolopiattaforma3.setOrigin(0, 0);
        this.physics.add.existing(this.rettangolopiattaforma3, true);

        this.piattaforma4 = this.add.image(624, 477, "piattaforma");
        this.piattaforma4.setOrigin(0, 0);

        this.rettangolopiattaforma4 = this.add.rectangle(624, 497, 115, 33);
        this.rettangolopiattaforma4.setOrigin(0, 0);
        this.physics.add.existing(this.rettangolopiattaforma4, true);

        this.piattaforma5 = this.add.image(757, 563, "piattaforma");
        this.piattaforma5.setOrigin(0, 0);

        this.rettangolopiattaforma5 = this.add.rectangle(757, 583, 115, 33);
        this.rettangolopiattaforma5.setOrigin(0, 0);
        this.physics.add.existing(this.rettangolopiattaforma5, true);

        this.moving_platform();

        // Player
        const thePlayer = new Player(this, 0, 500, 1280);
        // Aggiungi il player alla fisica
        this.player = this.physics.add.existing(thePlayer);

        this.createGocce1();
        this.createGocce2();
        this.createGocce3();
        this.createGocce4();
        this.createGocce5();
        this.createGocce6();
        this.createGocce7();
        this.createColpoRana();

        this.rana = this.add.image(1450, 568, "rana");
        this.rana.setOrigin(1, 1);
        this.physics.add.existing(this.rana, true);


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
            this.scene.launch("scene_pausa", { sceneName: "scene_zonafinale" });

        });
        this.bottonepausa.alpha = 1;


        this.physics.add.collider(this.player, this.base1);
        this.physics.add.collider(this.player, this.rettangolopiattaforma);
        this.physics.add.collider(this.player, this.rettangolopiattaforma2);
        this.physics.add.collider(this.player, this.rettangolopiattaforma3);
        this.physics.add.collider(this.player, this.rettangolopiattaforma4);
        this.physics.add.collider(this.player, this.rettangolopiattaforma5);

        this.physics.add.collider(this.rettangolovittoria, this.player, () => {
            this.sovrapposizione_player_rettangolovittoria = true;
        });

        this.physics.add.collider(this.rana, this.player, () => {
            this.scene.start("scene_zonafinale");
        });

        this.time.addEvent({ delay: 10000, callback: this.movimento_piattaforma, callbackScope: this });
        this.time.addEvent({ delay: 10000, callback: this.salto_movimentopiattaforma, callbackScope: this });
        this.time.addEvent({ delay: 10000, callback: this.rettangolo_movimentopiattaforma, callbackScope: this });

        this.saltomovingplatform();
        this.moving_rettangolo();

        //creo una immagine per il bottone. NB NON SEGUITE I TUTORIAL PER PHASER2, è stata completamente cambiata e non funzionano più
        this.indietrobutton = this.add.image(30, 50, "indietrobutton");
        this.indietrobutton.setOrigin(0, 1);
        this.indietrobutton.alpha = 0;
        this.indietrobutton.setInteractive(); //imposta l'immagine in modo che possa essere cliccata

        this.indietrobutton.on("pointerdown", () => { //quando viene clickato il bottone succedono cose
            this.scene.start("scene_copertina");
        });
    }

    moving_platform() {

        this.piattaformafinale = this.physics.add.group();
        this.piattaformafinale.create(890, 195, "piattaforma");

        this.piattaformafinale.children.iterate(function (platform) {
            platform.setImmovable(true);
            platform.body.allowGravity = false;
            platform.setOrigin(0, 0);
        });

    }

    moving_rettangolo() {

        this.rettangolofinale = this.physics.add.group();

        this.rettangolofinale.create(890, 219, "rettangolofinale");

        this.rettangolofinale.children.iterate(function (platform) {
            platform.setImmovable(true);
            platform.body.allowGravity = false;
            platform.setOrigin(0, 0);
        });

        this.physics.add.collider(this.rettangolofinale, this.player, () => {
            this.player.isJumping = false;
        });

    }

    saltomovingplatform() {

        this.piattaformafinalesalto = this.physics.add.group();
        this.piattaformafinalesalto.create(890, 220, "salto_piattaforma");

        this.piattaformafinalesalto.children.iterate(function (platform) {
            platform.setImmovable(true);
            platform.body.allowGravity = false;
            platform.setOrigin(0, 0);
        });

        this.physics.add.collider(this.piattaformafinalesalto, this.player, () => {
            this.player.isJumping = true;
        });


    }

    createGocce1() {

        this.Gocce = [];

        this.Gocce.push(new Gocce(this, 439, 117));

        this.GocceGroup = this.physics.add.group(this.Gocce);
        //sottrai le piattaforme all'effetto della gravità!
        this.GocceGroup.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setScale(1);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

        this.physics.add.collider(this.GocceGroup, this.player, () => {
            this.player.isJumping = false;
            this.scene.start("scene_haiperso");
        });
    }

    createGocce2() {

        this.Gocce2 = [];

        this.Gocce2.push(new Gocce2(this, 704, 45));

        this.GocceGroup2 = this.physics.add.group(this.Gocce2);

        this.GocceGroup2.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setScale(1);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

        this.physics.add.collider(this.GocceGroup2, this.player, () => {
            this.player.isJumping = false;
            this.scene.start("scene_haiperso");
        });
    }

    createGocce3() {

        this.Gocce3 = [];

        this.Gocce3.push(new Gocce3(this, 307, 45));

        this.GocceGroup3 = this.physics.add.group(this.Gocce3);

        this.GocceGroup3.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setScale(1);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

        this.physics.add.collider(this.GocceGroup3, this.player, () => {
            this.player.isJumping = false;
            this.scene.start("scene_haiperso");
        });
    }

    createGocce4() {

        this.Gocce4 = [];

        this.Gocce4.push(new Gocce4(this, 571, 92));

        this.GocceGroup4 = this.physics.add.group(this.Gocce4);

        this.GocceGroup4.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setScale(1);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

        this.physics.add.collider(this.GocceGroup4, this.player, () => {
            this.player.isJumping = false;
            this.scene.start("scene_haiperso");
        });
    }

    createGocce5() {

        this.Gocce5 = [];

        this.Gocce5.push(new Gocce5(this, 836, 75));

        this.GocceGroup5 = this.physics.add.group(this.Gocce5);

        this.GocceGroup5.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setScale(1);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

        this.physics.add.collider(this.GocceGroup5, this.player, () => {
            this.player.isJumping = false;
            this.scene.start("scene_haiperso");
        });
    }

    createGocce6() {

        this.Gocce6 = [];

        this.Gocce6.push(new Gocce6(this, 175, 75));

        this.GocceGroup6 = this.physics.add.group(this.Gocce6);

        this.GocceGroup6.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setScale(1);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

        this.physics.add.collider(this.GocceGroup6, this.player, () => {
            this.player.isJumping = false;
            this.scene.start("scene_haiperso");
        });
    }

    createGocce7() {

        this.Gocce7 = [];

        this.Gocce7.push(new Gocce7(this, 43, 45));

        this.GocceGroup7 = this.physics.add.group(this.Gocce7);

        this.GocceGroup7.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setScale(1);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

        this.physics.add.collider(this.GocceGroup7, this.player, () => {
            this.player.isJumping = false;
            this.scene.start("scene_haiperso");
        });
    }

    createColpoRana() {

        this.ColpoRana = [];

        this.ColpoRana.push(new ColpoRana(this, 1090, 430));
        this.ColpoRana.push(new ColpoRana(this, 1635, 430));

        this.ColpoRanaGroup = this.physics.add.group(this.ColpoRana);

        this.ColpoRanaGroup.children.iterate(function (platform) {
            platform.body.allowGravity = false;
            platform.setScale(1);
            platform.body.setImmovable(true);
            platform.body.setFrictionX(1);
        });

        this.physics.add.collider(this.ColpoRanaGroup, this.player, () => {
            this.player.isJumping = false;
            this.scene.start("scene_haiperso");
        });
    }

    movimento_piattaforma() {
        this.piattaformafinale.children.iterate(function (platform) {

            if (platform.y <= 195) {
                platform.body.setVelocityY(60);
            }

        });
    }

    movimento_piattaforma2() {
        this.piattaformafinale.children.iterate(function (platform) {

            if (platform.y <= 194) {
                platform.body.setVelocityY(60);
            }
            else if (platform.y >= 395) {
                platform.body.setVelocityY(-60);
            }
        });
    }

    salto_movimentopiattaforma() {
        this.piattaformafinalesalto.children.iterate(function (platform) {

            if (platform.y <= 220) {
                platform.body.setVelocityY(60);
            }

        });
    }

    salto_movimentopiattaforma2() {
        this.piattaformafinalesalto.children.iterate(function (platform) {

            if (platform.y <= 219) {
                platform.body.setVelocityY(60);
            }
            else if (platform.y >= 420) {
                platform.body.setVelocityY(-60);
            }
        });
    }

    rettangolo_movimentopiattaforma() {
        this.rettangolofinale.children.iterate(function (platform) {

            if (platform.y <= 219) {
                platform.body.setVelocityY(60);
            }

        });
    }

    rettangolo_movimentopiattaforma2() {
        this.rettangolofinale.children.iterate(function (platform) {

            if (platform.y <= 218) {
                platform.body.setVelocityY(60);
            }
            else if (platform.y >= 419) {
                platform.body.setVelocityY(-60);
            }
        });
    }

    update() {

        this.player.manageMovements();
        this.morte_acqua();
        this.elementi();
        this.movimento_piattaforma2();
        this.salto_movimentopiattaforma2();
        this.rettangolo_movimentopiattaforma2();
        this.scena_vittoria();

    }

    scena_vittoria() {
        if (this.sovrapposizione_player_rettangolovittoria == true) {

            this.scene.start("scene_haivinto");
        }
        this.sovrapposizione_player_rettangolovittoria = false;
    }

    elementi() {

        this.GocceGroup.children.iterate(function (platform) {
            platform.animateGocce();
        });

        this.GocceGroup2.children.iterate(function (platform) {
            platform.animateGocce2();
        });

        this.GocceGroup3.children.iterate(function (platform) {
            platform.animateGocce3();
        });

        this.GocceGroup4.children.iterate(function (platform) {
            platform.animateGocce4();
        });

        this.GocceGroup5.children.iterate(function (platform) {
            platform.animateGocce5();
        });

        this.GocceGroup6.children.iterate(function (platform) {
            platform.animateGocce6();
        });

        this.GocceGroup7.children.iterate(function (platform) {
            platform.animateGocce7();
        });

        this.ColpoRanaGroup.children.iterate(function (platform) {
            platform.animateColpoRana();
        });

    }

    morte_acqua() {
        if (this.player.y >= 700) {
            this.scene.start("scene_haiperso");
        }
    }

};
