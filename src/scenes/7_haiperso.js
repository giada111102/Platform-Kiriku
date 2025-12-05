export default class SceneHaiperso extends Phaser.Scene {

    constructor(){
        // Il costruttore della classe base Phaser.Scene prende come argomento il nome della scena
		super("scene_haiperso");
    }

    init(){ 
        console.log("scene_haiperso - Executing init()");
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_haiperso - Executing preload()");
        
        // carica l'immagine di sfondo
        this.load.image("haiperso", "assets/images/background/haiperso.png");
        this.load.image("haiperso_acceso", "assets/images/background/haiperso_acceso.png");
       
        //freccia indietro
        this.load.image("indietrobutton", "assets/images/environment_elements/copertina/indietrobutton.png");
        
    }

    create() {          //va a creare nostra scena
        console.log("scene_haiperso - Executing create()");     

        //sfondo
        this.background = this.add.image(0, 720,"haiperso");
        this.background.setOrigin(0,1);
        this.background.setInteractive();

        this.riprova = this.add.rectangle(396, 720, 365, 96);
        this.riprova.setOrigin(0, 1);
        this.riprova.setInteractive();
        this.physics.add.existing(this.riprova, true);

        this.riprova.on("pointerover", () => {
            this.background = this.add.image(0, 720,"haiperso_acceso");
            this.background.setOrigin(0, 1);
        })
        this.riprova.on("pointerout", () => {
            this.background = this.add.image(0, 720,"haiperso");
            this.background.setOrigin(0, 1);
        })
        this.riprova.on("pointerdown", () => {
            this.scene.start("scene_zonafinale");
            this.scene.stop();
        })

    }

    update(){
    }
};
