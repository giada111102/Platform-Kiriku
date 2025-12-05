export default class SceneTavola1 extends Phaser.Scene {

    constructor() {
        // Il costruttore della classe base Phaser.Scene prende come argomento il nome della scena
        super("scene_tavola1");
    }

    init() {
        console.log("scene_tavola1 - Executing init()");
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_tavola1 - Executing preload()");

        // carica l'immagine di sfondo
        this.load.image("tavola1", "assets/images/tavole/tavola1.jpg");
        this.load.image("testo1", "assets/images/tavole/testo1.png");

    }

    create() {          //va a creare nostra scena
        console.log("scene_tavola1 - Executing create()");

        //sfondo
        this.background = this.add.image(0, 720, "tavola1");
        this.background.setOrigin(0, 1);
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

        //creo una immagine per il bottone avanti -> tavola 2
        this.frecciadestra = this.add.image(1185, 25, "frecciadestra");
        this.frecciadestra.setOrigin(0, 0);
        this.frecciadestra.setInteractive(); //imposta l'immagine in modo che possa essere cliccata

        this.frecciadestra.on("pointerover", () => {
            this.frecciadestra = this.add.image(1185, 25, "frecciadestra_acceso");
            this.frecciadestra.setOrigin(0, 0);
        })
        this.frecciadestra.on("pointerout", () => {
            this.frecciadestra = this.add.image(1185, 25, "frecciadestra");
            this.frecciadestra.setOrigin(0, 0);
        })

        this.frecciadestra.on("pointerdown", () => { //quando viene clickato il bottone va alla tavola 2
            this.scene.start("scene_tavola2");
        });

        //testo
        this.testo1 = this.add.image(0, 720, "testo1");
        this.testo1.setOrigin(0, 1);
        this.testo1.alpha = 0;

        //creo una immagine per il bottone apertura testi
        this.libroaperto1 = this.add.image(1185, 695, "libroaperto");
        this.libroaperto1.setOrigin(0, 1);
        this.libroaperto1.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.libroaperto1.on("pointerover", () => {
            this.libroaperto1a = this.add.image(1185, 695, "libroaperto_acceso");
            this.libroaperto1a.setOrigin(0, 1);
        })
        this.libroaperto1.on("pointerout", () => {
            this.libroaperto1a = this.add.image(1185, 695, "libroaperto");
            this.libroaperto1a.setOrigin(0, 1);
        })
    }

    update() {
        this.libroaperto1.on("pointerdown", () => { //quando viene cliccato il bottone apre l'immagine con i testi
            if (this.testo1.alpha == 0) {
                this.testo1.alpha = 1;
            } else if (this.testo1.alpha == 1) {
                this.testo1.alpha = 0;
            }
        });

    }
};
