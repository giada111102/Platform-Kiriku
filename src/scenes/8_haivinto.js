export default class SceneHaivinto extends Phaser.Scene {

    constructor(){
        // Il costruttore della classe base Phaser.Scene prende come argomento il nome della scena
		super("scene_haivinto");
    }

    init(){ 
        console.log("scene_haivinto - Executing init()");
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_haivinto - Executing preload()");
        
        // carica l'immagine di sfondo
        this.load.image("haivinto", "assets/images/background/haivinto.png");
        this.load.image("haivinto_acceso", "assets/images/background/haivinto_acceso.png");
       
        //freccia indietro
        this.load.image("indietrobutton", "assets/images/environment_elements/copertina/indietrobutton.png");
        
    }

    create() {          //va a creare nostra scena
        console.log("scene_haivinto - Executing create()");     

        //sfondo
        this.background = this.add.image(0, 720,"haivinto");
        this.background.setOrigin(0, 1);
        this.background.setInteractive();

        this.copertina = this.add.rectangle(860, 120, 315, 80);
        this.copertina.setOrigin(0, 0);
        this.copertina.setInteractive();
        this.physics.add.existing(this.copertina, true);

        this.copertina.on("pointerover", () => {
            this.background = this.add.image(0, 720,"haivinto_acceso");
            this.background.setOrigin(0, 1);
        })
        this.copertina.on("pointerout", () => {
            this.background = this.add.image(0, 720,"haivinto");
            this.background.setOrigin(0, 1);
        })
        this.copertina.on("pointerdown", () => {
            this.scene.start("scene_copertina");
            this.scene.stop();
        })

    }

    update(){
    }
};
