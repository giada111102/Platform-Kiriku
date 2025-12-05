export default class SceneTavola2 extends Phaser.Scene {

    constructor() {
        // Il costruttore della classe base Phaser.Scene prende come argomento il nome della scena
        super("scene_tavola2");
    }

    init() {
        console.log("scene_tavola2 - Executing init()");
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_tavola2 - Executing preload()");

        // carica l'immagine di sfondo
        this.load.image("tavola2", "assets/images/tavole/tavola2.jpg");
        this.load.image("testo2", "assets/images/tavole/testo2.png");

    }

    create() {          //va a creare nostra scena
        console.log("scene_tavola2 - Executing create()");

        //sfondo
        this.background = this.add.image(0, 720, "tavola2");
        this.background.setOrigin(0, 1);
        this.background.setScale(1);

        //creo una immagine per il bottone indietro -> torna alla tavola 1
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
        this.frecciasinistra.on("pointerdown", () => { //quando viene clickato il bottone succedono cose
            this.scene.start("scene_tavola1");
        });

        //creo una immagine per il bottone avanti -> tavola 3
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
        this.frecciadestra.on("pointerdown", () => { //quando viene clickato il bottone va alla tavola 3
            this.scene.start("scene_tavola3");
        });

        //testo
        this.testo2 = this.add.image(0, 720, "testo2");
        this.testo2.setOrigin(0, 1);
        this.testo2.alpha = 0;

        //creo una immagine per il bottone apertura testi
        this.libroaperto2 = this.add.image(1185, 695, "libroaperto");
        this.libroaperto2.setOrigin(0, 1);
        this.libroaperto2.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.libroaperto2.on("pointerover", () => {
            this.libroaperto3 = this.add.image(1185, 695, "libroaperto_acceso");
            this.libroaperto3.setOrigin(0, 1);
        })
        this.libroaperto2.on("pointerout", () => {
            this.libroaperto3 = this.add.image(1185, 695, "libroaperto");
            this.libroaperto3.setOrigin(0, 1);
        })
    }

    update() {
        this.libroaperto2.on("pointerdown", () => { //quando viene cliccato il bottone apre l'immagine con i testi
            if (this.testo2.alpha == 0) {
                this.testo2.alpha = 1;
            } else if (this.testo2.alpha == 1) {
                this.testo2.alpha = 0;
            }
        });

    }
};
