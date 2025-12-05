export default class Player extends Phaser.Physics.Arcade.Sprite {

    cursorKeys;
    keySpace;
    KeyCodes;
    initialPosition;
    floorHeight;
    stepLength;         // lunghezza del passo
    isJumping;          // verifichiamo se l'animazione del giocatore è già in salto o no
    maxWidth;
    isOpen;             //controllo giro della ruota
    saliscala;          //controllo salita scala
    gattonamento_altezza;
    //Si aggiorna con il pulsante di shift ma viene vista da animatebackground solo al frame successivo
    entra_tubo;
    sopra_piattaforma;  //controllo animazione camminata
    

    constructor(scene, x, y, maxWidth) {

        // Il costruttore della classe base Phaser.Scene prende come argomento la scena
        super(scene, x, y, "playerrun");
        scene.add.existing(this);
        this.initialPosition = x;
        this.floorHeight = y;
        this.setOrigin(0, 1); // Punto pivot in basso a sinistra

        // Inizializziamo i valori di alcune proprietà
        this.isJumping = false; //di default il giocatore non sta saltando
        this.stepLength = 20;
        this.maxWidth = maxWidth;
        this.isOpen = false;
        this.saliscala = false;
        this.gattonamento_altezza = 75;
        this.entra_tubo = false;
        this.sopra_piattaforma = false;

        // Recuperiamo i riferimenti (oggetti) ai tasti cursore
        this.cursorKeys = scene.input.keyboard.createCursorKeys();

        // Recuperiamo il riferimento al tasto SPAZIO, A e D, F
        this.keySpace = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.KeyA = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);      //spostamento a sinistra
        this.KeyD = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);  //spostamento a destra
        this.KeyF = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        this.KeyS = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);  //in basso
        this.KeyW = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);  //spostamento in alto
        this.KeyE = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E); //interazione


        this.initAnimations();

    }

    initAnimations() {
        //creiamo l'animazione della corsa del personaggio tramite lo spritesheet
        this.anims.create({
            key: "playerMove",
            frames: this.anims.generateFrameNumbers("playerrun", {
                start: 0, //iniziamo dal primo frame
                end: 24, //e i primi 10 frame (fino alla fine della corsa)
            }),
            frameRate: 30, //aggiorniamo l'immagine ogni 15 frame per rendere l'animazione non troppo rapida
            repeat: -1 //ripetiamo all'infinito la stessa animazione
        });

        //creiamo l'animazione del personaggio che sta fermo
        this.anims.create({
            key: "playerStop",
            frames: this.anims.generateFrameNumbers("playerrun", {
                start: 25, //prendiamo un frame in cui il personaggio è fermo in una posizione ragionevole
                end: 25, //e riusiamo lo stesso frame, questo vuol dire che non verrà cambiata l'immagine
            }),
            frameRate: 15, //aggiornimao l'immagine ogni 15 frame per rendere l'animazione non troppo rapida
            repeat: -1 //ripetiamo all'infinito la stessa animazione
        });

        //creiamo l'animazione del salto del personaggio tramite lo spritesheet
        this.anims.create({
            key: "playerJump",
            frames: this.anims.generateFrameNumbers("playerrun", {
                start: 7, //iniziamo dal primo frame
                end: 7, //e i primi 10 frame (fino alla fine della corsa)
            }),
            frameRate: 15, //aggiornimao l'immagine ogni 15 frame per rendere l'animazione non troppo rapida
            repeat: -1
        });

        //creiamo l'animazione dell'apertura delle tubature
        this.anims.create({
            key: "playerOpen",
            frames: this.anims.generateFrameNumbers("playerrun", {
                start: 26, //iniziamo dal primo frame
                end: 37, //e i primi 10 frame (fino alla fine della corsa)
            }),
            frameRate: 24, //aggiornimao l'immagine ogni 15 frame per rendere l'animazione non troppo rapida
            repeat: -1                    // chiama funzione infinite volte ogni s, mettendo false eseguito una sola volta
        });

        //creiamo l'animazione della salita della scala
        this.anims.create({
            key: "playerScala",
            frames: this.anims.generateFrameNumbers("playerrun", {
                start: 38, //iniziamo dal primo frame
                end: 61,
            }),
            frameRate: 24,
            repeat: -1
        });

          //creiamo l'animazione dello stop sulla scala
          this.anims.create({
            key: "playerScalaStop",
            frames: this.anims.generateFrameNumbers("playerrun", {
                start: 43, //iniziamo dal primo frame
                end: 43,
            }),
            frameRate: 15,
            repeat: -1
        });


        this.anims.create({
            key: "playerEntraTubo",
            frames: this.anims.generateFrameNumbers("playerrun", {
                start: 63,
                end: 63,
            }),
            frameRate: 15,
            repeat: -1
        });


        this.anims.play("playerStop"); //facciamo partire l'animazione del personaggio, questa volta fermo
    }

    manageAnimations() {
        // Gestiamo separatamente le animazioni

        const curr_anim = this.anims.currentAnim.key;   // Otteniamo il nome dell'animazione corrente
        
        this.body.setSize(50, 122, true);
        this.body.setOffset(20, 10);  //hitbox giusta player

        if (this.body.velocity.y != 0 && this.saliscala == false && this.entra_tubo == false && this.sopra_piattaforma == false) {   //se non sta facendo azioni che si sviluppano in verticale allora sta saltando
            // Se mi sto muovendo verticalmente, l'animazione è playerJump
            if (curr_anim != "playerJump") {
                this.anims.play("playerJump");
                this.flipX = this.body.velocity.x < 0; // e configurerò il flip corretto.

            }
        }

        else if (this.body.velocity.x != 0) {
            // Se invece non mi muovo verticalmente, ma mi muovo
            // orizzontalmente, eseguirò l'animazione di Move
            if (curr_anim != "playerMove") {
                this.anims.play("playerMove");
                this.flipX = this.body.velocity.x < 0;   // e configurerò il flip corretto.

            }

        }

        else if (this.isOpen == true) {
            //animazione apertura tubature
            if (curr_anim != "playerOpen") {
                this.anims.play("playerOpen");
            }
        }

        else if (this.saliscala == true && this.body.velocity.y != 0) {
            if (curr_anim != "playerScala") {
                this.anims.play("playerScala");
            }
        }

       else if (this.saliscala == true && this.body.velocity.y == 0) {
            if (curr_anim != "playerScalaStop") {
                this.anims.play("playerScalaStop");
            }
        }

        else if (this.entra_tubo == true) {
            if (curr_anim != "playerEntraTubo") {
                this.anims.play("playerEntraTubo");
            }
        }

        else {
            // Per finire, se il giocatore è fermo sia sulla x che sulla y possiamo fermarlo
            if (this.isOpen == false && (this.saliscala == false) && (this.entra_tubo == false)) {
                this.anims.play("playerStop");
            }
        }


    }




    manageMovements() {

        // E' stato premuto il tasto freccia sinistra e il giocatore è a destra del limite sinistro del quadro?
        if (this.KeyA.isDown && this.body.x >= 0) {
            this.body.setVelocityX(-350);// Velocità per spostamento verso sinistra
            // E' stato premuto il tasto freccia destra e il giocatore è a sinistra del limite sinistro del quadro?
        } else if (this.KeyD.isDown && this.body.x <= this.maxWidth - this.displayWidth) {
            this.body.setVelocityX(350); // Velocità per spostamento verso destra
        } else {
            // In questa condizione non è stato premuto alcun tasto e possiamo fermare il giocatore
            // rispetto alla X
            this.body.setVelocityX(0);
        }


        if (this.keySpace.isDown) {
            if (!this.isJumping) {
                this.isJumping = true;
                this.body.setVelocityY(-300);  // Salto (caso con l'introduzione della fisica)
            }
        }

        //scala a pioli
        if (this.KeyW.isDown && this.saliscala == true) {
            this.body.setVelocityY(-200);
        }
        if (this.KeyW.isUp && this.saliscala == true) {
            this.body.setVelocityY(0);
        }
        if (this.KeyS.isDown && this.saliscala == true) {
            this.body.setVelocityY(200);
        }

        // Se il giocatore non sta premendo la barra spaziatrice e il personaggio non si muove sulle y, non c'è salto oppure è stato già gestito...
        if (this.keySpace.isUp && this.body.velocity.y == 0) {
            this.isJumping = false;
        }


        // Gestiamo le animazioni separatamente
        this.manageAnimations();

    }

    die() {
        // Nel nostro caso la morte del giocatore consiste nel reset alla posizione iniziale
        // del livello
        this.x = this.initialPosition;
    }

}






