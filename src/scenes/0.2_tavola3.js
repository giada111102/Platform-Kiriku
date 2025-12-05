export default class SceneTavola3 extends Phaser.Scene {

    constructor() {
        // Il costruttore della classe base Phaser.Scene prende come argomento il nome della scena
        super("scene_tavola3");
    }

    init() {
        console.log("scene_tavola3 - Executing init()");
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_tavola3 - Executing preload()");

        // carica l'immagine di sfondo
        this.load.image("tavola3", "assets/images/tavole/tavola3.jpg");
        this.load.image("testo3", "assets/images/tavole/testo3.png");

    }

    create() {          //va a creare nostra scena
        console.log("scene_tavola3 - Executing create()");

        //sfondo
        this.background = this.add.image(0, 720, "tavola3");
        this.background.setOrigin(0, 1);
        this.background.setScale(1);

        //creo una immagine per il bottone indietro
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
        this.frecciasinistra.on("pointerdown", () => { //quando viene clickato il bottone torna alla tavola 2
            this.scene.start("scene_tavola2");
        });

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
            this.scene.start("scene_villaggio");
        });

        //testo
        this.testo3 = this.add.image(0, 720, "testo3");
        this.testo3.setOrigin(0, 1);
        this.testo3.alpha = 0;

      //creo una immagine per il bottone apertura testi
      this.libroaperto4 = this.add.image(1185, 695, "libroaperto");
      this.libroaperto4.setOrigin(0, 1);
      this.libroaperto4.setInteractive(); //imposta l'immagine in modo che possa essere cliccata
      this.libroaperto4.on("pointerover", () => {
          this.libroaperto5 = this.add.image(1185, 695, "libroaperto_acceso");
          this.libroaperto5.setOrigin(0, 1);
      })
      this.libroaperto4.on("pointerout", () => {
          this.libroaperto5 = this.add.image(1185, 695, "libroaperto");
          this.libroaperto5.setOrigin(0, 1);
      })
  }

  update() {
      this.libroaperto4.on("pointerdown", () => { //quando viene cliccato il bottone apre l'immagine con i testi
          if (this.testo3.alpha == 0) {
              this.testo3.alpha = 1;
          } else if (this.testo3.alpha == 1) {
              this.testo3.alpha = 0;
          }
      });

  }
};
