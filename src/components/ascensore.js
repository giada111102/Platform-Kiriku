export default class Ascensore extends Phaser.GameObjects.Sprite {

    floorHeight;
    initialX;       // posizione iniziale
    
    
    constructor(scene, x, y) {

        // Il costruttore della classe base Phaser.Scene prende come argomento la scena
		super(scene, x, y, "ascensore");
        scene.add.existing(this);
        this.initialX = x;
        this.floorHeight = y;
        scene.physics.add.existing(this);
        this.body.setImmovable(true);
        
    }

    animateAscensore() {

        this.body.setVelocityY(-100);
        
        if (this.y < 377) {
            this.y = 1528;
        }

    }

} 