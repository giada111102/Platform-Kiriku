export default class MovingPlatform1 extends Phaser.GameObjects.Sprite {

    floorHeight;
    initialX;       // posizione iniziale


    constructor(scene, x, y) {

        // Il costruttore della classe base Phaser.Scene prende come argomento la scena
        super(scene, x, y, "MovingPlatform1");
        scene.add.existing(this);
        this.initialX = x;
        this.floorHeight = y;
        scene.physics.add.existing(this);
        this.body.setImmovable(true);

    }

    animateMovingPlatform1() {

        this.body.setVelocityX(100);

        if (this.x > 5050) {
            this.x = 4050;
        }

    }

} 