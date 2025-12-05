export default class SceneCopertina extends Phaser.Scene {

    constructor() {
        // Il costruttore della classe base Phaser.Scene prende come argomento il nome della scena
        super("scene_copertina");
    }

    init() {
        console.log("scene_copertina - Executing init()");
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_copertina - Executing preload()");

        // Carichiamo gli asset grafici
        this.load.image("copertina", "assets/images/tavole/copertina.jpg"); // carica l'immagine di sfondo


        this.load.image("bottonepausa", "assets/UI/bottonepausa.png"); //caricamento bottone menu di pausa
        this.load.image("bottonepausa_acceso", "assets/UI/bottonepausa_acceso.png"); //caricamento bottone menu di pausa

        this.load.image("frecciasinistra", "assets/UI/frecciasinistra.png"); //freccia indietro
        this.load.image("frecciasinistra_acceso", "assets/UI/frecciasinistra_acceso.png"); //freccia indietro
        this.load.image("frecciadestra", "assets/UI/frecciadestra.png");
        this.load.image("frecciadestra_acceso", "assets/UI/frecciadestra_acceso.png");
        this.load.image("libroaperto", "assets/UI/libroaperto.png");
        this.load.image("libroaperto_acceso", "assets/UI/libroaperto_acceso.png");

    }

    create() {          //va a creare nostra scena
        console.log("scene_copertina - Executing create()");

        //sfondo
        this.background = this.add.image(0, 720, "copertina");
        this.background.setOrigin(0, 1);
        this.background.setScale(1);



        //creo bottone gioca
        this.gioca = this.add.rectangle(506, 414, 138, 94);
        this.gioca.setOrigin(0, 0);
        this.gioca.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.physics.add.existing(this.gioca, true);    // true indica che il corpo è statico
        this.gioca.on("pointerdown", () => { //quando viene cliccato il bottone manda alla copertina
            this.scene.start("scene_villaggio");
        });

        //creo bottone gioca 1
        this.gioca1 = this.add.rectangle(507, 531, 138, 65);
        this.gioca1.setOrigin(0, 0);
        this.gioca1.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.physics.add.existing(this.gioca1, true);    // true indica che il corpo è statico
        this.gioca1.on("pointerdown", () => { //quando viene cliccato il bottone manda alla copertina
            this.scene.start("scene_villaggio");
        });

        //creo bottone storia
        this.storia = this.add.rectangle(659, 414, 138, 94);
        this.storia.setOrigin(0, 0);
        this.storia.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.physics.add.existing(this.storia, true);    // true indica che il corpo è statico
        this.storia.on("pointerdown", () => { //quando viene cliccato il bottone manda alla copertina
            this.scene.start("scene_tavola1");
        });

        //creo bottone storia 1
        this.storia1 = this.add.rectangle(670, 531, 138, 65);
        this.storia1.setOrigin(0, 0);
        this.storia1.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.physics.add.existing(this.storia1, true);    // true indica che il corpo è statico
        this.storia1.on("pointerdown", () => { //quando viene cliccato il bottone manda alla copertina
            this.scene.start("scene_tavola1");
        });


        //creo bottone crediti
        this.crediti = this.add.rectangle(816, 414, 138, 94);
        this.crediti.setOrigin(0, 0);
        this.crediti.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.physics.add.existing(this.crediti, true);    // true indica che il corpo è statico
        this.crediti.on("pointerdown", () => { //quando viene cliccato il bottone manda alla copertina
            this.scene.start("scene_crediti");
        });

        //creo bottone storia 1
        this.crediti1 = this.add.rectangle(863, 531, 138, 65);
        this.crediti1.setOrigin(0, 0);
        this.crediti1.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
        this.physics.add.existing(this.crediti1, true);    // true indica che il corpo è statico
        this.crediti1.on("pointerdown", () => { //quando viene cliccato il bottone manda alla copertina
            this.scene.start("scene_crediti");
        });



    }

    update() {

    }
};
