export default class Gocce4 extends Phaser.GameObjects.Sprite {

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

    animateGocce4() {

        this.body.setVelocityY(70);
        
        if (this.y > 570) {
            this.y = 50;
            var randomX = Phaser.Math.Between(543, 611);
            this.x = randomX;
        }

    }

} 