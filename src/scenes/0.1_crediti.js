export default class SceneCrediti extends Phaser.Scene {

    constructor(){
        // Il costruttore della classe base Phaser.Scene prende come argomento il nome della scena
		super("scene_crediti");
    }

    init(){ 
        console.log("scene_crediti - Executing init()");
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_crediti - Executing preload()");
        
        // carica l'immagine di sfondo
        this.load.image("crediti", "assets/images/background/crediti.jpg");
    }

    create() {          //va a creare nostra scena
        console.log("scene_crediti - Executing create()");     

        //sfondo
        this.background = this.add.image(0, 720,"crediti");
        this.background.setOrigin(0,1);
        this.background.setScale(1);

        //creo una immagine per il bottone indietro -> copertina
        this.frecciasinistra = this.add.image(25, 25, "frecciasinistra");
        this.frecciasinistra.setOrigin(0, 0);
        this.frecciasinistra.setInteractive(); //imposta l'immagine in modo che possa essere cliccata

        this.frecciasinistra.on("pointerover", () => {
            this.frecciasinistra = this.add.image(25, 25, "frecciasinistra_acceso");
            this.frecciasinistra.setOrigin(0, 0);
        })
        this.frecciasinistra.on("pointerout", () => {
            this.frecciasinistra = this.add.image(25, 25, "frecciasinistra");
            this.frecciasinistra.setOrigin(0, 0);
        })
        this.frecciasinistra.on("pointerdown", () => { //quando viene cliccato il bottone succedono cose
            this.scene.start("scene_copertina");
        });
        
    }

    update(){
       
    }
};
