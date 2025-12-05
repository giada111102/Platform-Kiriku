export default class MovingEnemy extends Phaser.Physics.Arcade.Sprite {

    floorHeight;
    initialX;       // posizione iniziale
    kirikupreso;

    constructor(scene, x, y) {

        // Il costruttore della classe base Phaser.Scene prende come argomento la scena
        super(scene, x, y, "MovingEnemy");
        scene.physics.add.existing(this);
        this.initialX = x;
        this.floorHeight = y;
        scene.add.existing(this);
        this.setOrigin(0, 1);
        this.kirikupreso = false;

        this.body.allowGravity = false;
        this.body.setImmovable(true);
        this.body.setFrictionX(1);

        this.initAnimation();
    }

    animateMovingEnemy() {
        if (this.kirikupreso == true) { //si ferma se cattura
            this.body.setVelocityX(0);
        }
        else if (this.kirikupreso == false) {
            if (this.x >= this.initialX) {
                this.body.setVelocityX(-150);
                this.flipX = true; // Inverte l'orientamento dell'immagine del giocatore rispetto all'asse x
                this.setOrigin(1, 1);
            }

            if (this.x <= (this.initialX - 400)) {
                this.body.setVelocityX(150);
                this.flipX = false; // Inverte l'orientamento dell'immagine del giocatore rispetto all'asse x
                this.setOrigin(0, 1);
            }
        }
        this.kirikupreso = false;
    }

    initAnimation() {
        this.anims.create({
            key: "enemyMove",
            frames: this.anims.generateFrameNumbers("MovingEnemy", {
                start: 0, //iniziamo dal primo frame
                end: 27, //e i primi 10 frame (fino alla fine della corsa)
            }),
            frameRate: 15, //aggiorniamo l'immagine ogni 15 frame per rendere l'animazione non troppo rapida
            repeat: -1 //ripetiamo all'infinito la stessa animazione
        });

        this.anims.create({
            key: "enemyStop",
            frames: this.anims.generateFrameNumbers("MovingEnemy", {
                start: 27, //iniziamo dal primo frame
                end: 27, //e i primi 10 frame (fino alla fine della corsa)
            }),
            frameRate: 15, //aggiorniamo l'immagine ogni 15 frame per rendere l'animazione non troppo rapida
            repeat: -1 //ripetiamo all'infinito la stessa animazione
        });

        this.anims.play("enemyMove"); //facciamo partire l'animazione del personaggio

    }

    manageAnimations() {
        const curr_anim1 = this.anims.currentAnim.key;

        if (this.body.velocity.x == 0) {
            if (curr_anim1 != "enemyStop") {
                this.anims.play("enemyStop");
            }

        } else {
            if (curr_anim1 != "enemyMove") {
                this.anims.play("enemyMove");
            }
        }
    }
    manageMovements() {

        this.manageAnimations();
    }

} 