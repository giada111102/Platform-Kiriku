export default class Gocce2 extends Phaser.GameObjects.Sprite {

    floorHeight;
    initialX;       // posizione iniziale
    
    
    constructor(scene, x, y) {

        // Il costruttore della classe base Phaser.Scene prende come argomento la scena
		super(scene, x, y, "Gocce");
        scene.add.existing(this);
        this.initialX = x;
        this.floorHeight = y;
        scene.physics.add.existing(this);
        this.body.setImmovable(true);
        
    }

    animateGocce2() {

        this.body.setVelocityY(90);
        
        if (this.y > 480) {
            this.y = 50;
            var randomX = Phaser.Math.Between(675, 743);
            this.x = randomX;
        }

    }

} 