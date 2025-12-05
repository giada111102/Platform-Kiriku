export default class ColpoRana extends Phaser.GameObjects.Sprite {

    floorHeight;
    initialX;       // posizione iniziale
    
    
    constructor(scene, x, y) {

        // Il costruttore della classe base Phaser.Scene prende come argomento la scena
		super(scene, x, y, "ColpoRana");
        scene.add.existing(this);
        this.initialX = x;
        this.floorHeight = y;
        scene.physics.add.existing(this);
        this.body.setImmovable(true);
        
    }

    animateColpoRana() {

        this.body.setVelocityX(-150);
    
        if (this.x < 0) {
            this.x = 1150;
        }

    }

} 