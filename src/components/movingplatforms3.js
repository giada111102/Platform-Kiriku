export default class MovingPlatform3 extends Phaser.GameObjects.Sprite {

    floorHeight;
    initialX;       // posizione iniziale
    
    
    constructor(scene, x, y) {

        // Il costruttore della classe base Phaser.Scene prende come argomento la scena
		super(scene, x, y, "MovingPlatform3");
        scene.add.existing(this);
        this.initialX = x;
        this.floorHeight = y;
        scene.physics.add.existing(this);
        this.body.setImmovable(true);
        
    }

    animateMovingPlatform3() {

        this.body.setVelocityX(100);
        this.body.setVelocityY(-55);
        
        if (this.x > 3950) {
            this.x = 3250;
            this.y = 1220;
        }

    }

} 