export default class ScenePausa extends Phaser.Scene {

    sceneName;
    riprendi;

    constructor() {
        // Il costruttore della classe base Phaser.Scene prende come argomento il nome della scena
        super("scene_pausa");
    }

    init(data) {
        console.log("scene_pausa - Executing init()");
        this.sceneName = data.sceneName;
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_pausa - Executing preload()");
        this.load.image("pausa", "assets/UI/pausa.png"); //caricamento pannello del copertina di pausa
        this.load.image("pausa_riprendi", "assets/UI/pausa_riprendi.png");
        this.load.image("pausa_ricomincia", "assets/UI/pausa_ricomincia.png");
        this.load.image("pausa_copertina", "assets/UI/pausa_copertina.png");
        this.load.image("pausa_storia", "assets/UI/pausa_storia.png");
    }

    create() {          //va a creare nostra scena
        console.log("scene_pausa - Executing create()");

        this.pausa = this.add.image(0, 720, "pausa");
        this.pausa.setOrigin(0, 1);
        this.pausa.setInteractive();
        this.pausa.on("pointerdown", () => {
            this.scene.resume(this.sceneName);
            this.scene.stop();
        });


        //creo bottone riprendi il gioco
        this.riprendi = this.add.rectangle(745, 240, 415, 90, 0xFFFFFF, 0);
        this.riprendi.setOrigin(0, 1);
        this.riprendi.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.physics.add.existing(this.riprendi, true);    // true indica che il corpo è statico

        this.riprendi.on("pointerover", () => {
            this.pausa = this.add.image(0, 720, "pausa_riprendi");
            this.pausa.setOrigin(0, 1);
        })
        this.riprendi.on("pointerout", () => {
            this.pausa = this.add.image(0, 720, "pausa");
            this.pausa.setOrigin(0, 1);
        })
        this.riprendi.on("pointerdown", () => { //quando viene clickato il bottone riprende il gioco
            this.scene.resume(this.sceneName);
            this.scene.stop();
        });


        //creo bottone ricomincia il gioco
        this.ricomincia = this.add.rectangle(745, 365, 415, 90, 0xFFFFFF, 0);
        this.ricomincia.setOrigin(0, 1);
        this.ricomincia.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.physics.add.existing(this.ricomincia, true);    // true indica che il corpo è statico

        this.ricomincia.on("pointerover", () => {
            this.pausa = this.add.image(0, 720, "pausa_ricomincia");
            this.pausa.setOrigin(0, 1);
        })
        this.ricomincia.on("pointerout", () => {
            this.pausa = this.add.image(0, 720, "pausa");
            this.pausa.setOrigin(0, 1);
        })
        this.ricomincia.on("pointerdown", () => { //quando viene cliccato il bottone reinizia il gioco
            this.scene.stop(this.sceneName);
            this.scene.stop();
            this.scene.start("scene_villaggio");
        });


        //creo bottone copertina
        this.copertina = this.add.rectangle(745, 487, 415, 90, 0xFFFFFF, 0);
        this.copertina.setOrigin(0, 1);
        this.copertina.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.physics.add.existing(this.copertina, true);    // true indica che il corpo è statico

        this.copertina.on("pointerover", () => {
            this.pausa = this.add.image(0, 720, "pausa_copertina");
            this.pausa.setOrigin(0, 1);
        })
        this.copertina.on("pointerout", () => {
            this.pausa = this.add.image(0, 720, "pausa");
            this.pausa.setOrigin(0, 1);
        })

        this.copertina.on("pointerdown", () => { //quando viene cliccato il bottone manda alla copertina
            this.scene.stop(this.sceneName);
            this.scene.stop();
            this.scene.start("scene_copertina");
        });

         //creo bottone storia
         this.storia = this.add.rectangle(745, 616, 415, 90, 0xFFFFFF, 0);
         this.storia.setOrigin(0, 1);
         this.storia.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
         this.physics.add.existing(this.storia, true);    // true indica che il corpo è statico
 
         this.storia.on("pointerover", () => {
             this.pausa = this.add.image(0, 720, "pausa_storia");
             this.pausa.setOrigin(0, 1);
         })
         this.storia.on("pointerout", () => {
             this.pausa = this.add.image(0, 720, "pausa");
             this.pausa.setOrigin(0, 1);
         })
         this.storia.on("pointerdown", () => { //quando viene cliccato il bottone porta alla storia
            this.scene.stop(this.sceneName);
            this.scene.stop();
            this.scene.start("scene_tavola1");
         });
 

    }

    update() {
        //this.sceneName.restart();
    }
};
