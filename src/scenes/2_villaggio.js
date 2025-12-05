import Player from "../components/player.js"

export default class SceneVillaggio extends Phaser.Scene {

    background;        // oggetto relativo all'elemento "sfondo"
    player;           // oggetto relativo all'elemento "giocatore"
    floorHeight;      // Altezza del terreno (asse y) rispetto al riquadro di gioco
    sovrapposizione_player_ruotatutorial;
    sovrapposizione_player_ruota; //controllo overlap
    sovrapposizione_player_ruota2;
    sovrapposizione_player_ruota3;
    isOpen;     //controllo che non stia già facendo animazione apertura tubatura
    sovrapposizione_player_scalapioli;
    sovrapposizione_player_personaggio1; //controllo che si trova nell'area in cui deve dialogare
    sovrapposizione_player_personaggio2;
    sovrapposizione_player_personaggio3;
    sovrapposizione_player_personaggio4;
    sovrapposizione_player_interazionecassa;
    sovrapposizione_player_interazioneruota;
    contatore_ruotatutorial;
    contatore_ruota1;       //controllo se la tubatura 1 è stata aperta
    contatore_ruota2;
    contatore_ruota3;
    sovrapposizione_player_chiesa;
    sovrapposizione_player_palazzo4;
    sovrapposizione_player_tubo;
    collider;   //per togliere collider dal tubo 
    scende_tubo;
    spazio_gattonamento;

    constructor(x, y) {
        // Il costruttore della classe base Phaser.Scene prende come argomento il nome della scena
        super("scene_villaggio");
        this.sovrapposizione_player_ruotatutorial = false;
        this.sovrapposizione_player_ruota = false;
        this.sovrapposizione_player_ruota2 = false;
        this.sovrapposizione_player_ruota3 = false;
        this.isOpen = false;
        this.sovrapposizione_player_scalapioli = false;
        this.sovrapposizione_player_personaggio1 = false;
        this.sovrapposizione_player_personaggio2 = false;
        this.sovrapposizione_player_personaggio3 = false;
        this.sovrapposizione_player_personaggio4 = false;
        this.sovrapposizione_player_interazionecassa = false;
        this.sovrapposizione_player_interazioneruota = false;
        this.contatore_ruotatutorial = 0;
        this.contatore_ruota1 = 0;
        this.contatore_ruota2 = 0;
        this.contatore_ruota3 = 0;
        this.sovrapposizione_player_chiesa = false;
        this.sovrapposizione_player_palazzo4 = false;
        this.sovrapposizione_player_tubo = false;
        this.scende_tubo = false;
        this.sovrapposizione_player_piattaforma = false;
        this.spazio_gattonamento = false;
    }


    init() {
        console.log("scene_villaggio - Executing init()");

        this.floorHeight = this.game.config.height - 245;   // Definiamo l'altezza del terreno
        this.worldWidth = 8015; //larghezza della scena
        this.contatore_ruotatutorial = 0;
        this.contatore_ruota1 = 0;
        this.contatore_ruota2 = 0;
        this.contatore_ruota3 = 0;
    }

    preload() {     // Carichiamo gli asset grafici
        console.log("scene_villaggio - Executing preload()");

        // carica gli sfondi
        this.load.image("L1_cielo", "assets/images/background/scena1/L1_cielo.png");
        this.load.image("L2_industria", "assets/images/background/scena1/L2_industria.png");
        this.load.image("L3_industria", "assets/images/background/scena1/L3_industria.png");
        this.load.image("L3_industria", "assets/images/background/scena1/L3_industria.png");
        this.load.image("L4_case", "assets/images/background/scena1/L4_case.png");
        this.load.image("L5_palazzi", "assets/images/background/scena1/L5_palazzi.png");
        this.load.image("L6_pali", "assets/images/background/scena1/L6_pali.png");

        // Carichiamo l'immagine del giocatore in formato spritesheet
        const player_spritesheet_config = {
            frameWidth: 97,
            frameHeight: 135,
        };
        this.load.spritesheet("playerrun", "assets/images/characters/spritesheet_villaggio.png", player_spritesheet_config);


        //Carico asset enviroment
        this.load.image("pavimento", "assets/images/environment_elements/pavimento.png");
        this.load.image("pavimento1", "assets/images/environment_elements/pavimento1.png");
        this.load.image("casavecchio_dietro", "assets/images/environment_elements/casavecchio_dietro.png");
        this.load.image("casavecchio_davanti", "assets/images/environment_elements/casavecchio_davanti.png");
        this.load.image("casavecchio_gradino1", "assets/images/environment_elements/casavecchio_gradino1.png");
        this.load.image("casavecchio_gradino2", "assets/images/environment_elements/casavecchio_gradino2.png");
        this.load.image("casavecchio_gradino3", "assets/images/environment_elements/casavecchio_gradino3.png");
        this.load.image("staccionata", "assets/images/environment_elements/staccionata.png");
        this.load.image("fiume", "assets/images/environment_elements/fiume.png");
        this.load.image("fiume1", "assets/images/environment_elements/fiume_prova.png");

        this.load.image("ruota", "assets/images/environment_elements/ruota.png");
        this.load.image("ruotaUI", "assets/UI/ruotaUI.png");
        this.load.image("ruotaUI_acceso", "assets/UI/ruotaUI_acceso.png");
        this.load.image("scalapioli", "assets/images/environment_elements/scalapioli.png");
        this.load.image("cassa", "assets/images/environment_elements/cassa.png");
        this.load.image("palazzo1", "assets/images/environment_elements/palazzo1.png");
        this.load.image("palazzo2", "assets/images/environment_elements/palazzo2.png");
        this.load.image("palazzo2_davanti", "assets/images/environment_elements/palazzo2_davanti.png");
        this.load.image("palazzo2_gradino1", "assets/images/environment_elements/palazzo2_gradino1.png");
        this.load.image("palazzo2_gradino2", "assets/images/environment_elements/palazzo2_gradino2.png");
        this.load.image("palazzo2_gradino3", "assets/images/environment_elements/palazzo2_gradino3.png");
        this.load.image("palazzo2_gradino4", "assets/images/environment_elements/palazzo2_gradino4.png");
        this.load.image("palazzo2_piattaforma1", "assets/images/environment_elements/palazzo2_piattaforma1.png");
        this.load.image("palazzo2_piattaforma1b", "assets/images/environment_elements/palazzo2_piattaforma1b.png");
        this.load.image("palazzo2_piattaforma2", "assets/images/environment_elements/palazzo2_piattaforma2.png");
        this.load.image("palazzo2_piattaforma3", "assets/images/environment_elements/palazzo2_piattaforma3.png");
        this.load.image("palazzo2_blocco", "assets/images/environment_elements/palazzo2_blocco.png");
        this.load.image("palazzo2_blocco1", "assets/images/environment_elements/palazzo2_blocco1.png");
        this.load.image("palazzo3", "assets/images/environment_elements/palazzo3.png");
        this.load.image("palazzo3_piattaforma1", "assets/images/environment_elements/palazzo3_piattaforma1.png");
        this.load.image("palazzo3_piattaforma2", "assets/images/environment_elements/palazzo3_piattaforma2.png");
        this.load.image("palazzo3_piattaforma3", "assets/images/environment_elements/palazzo3_piattaforma3.png");
        this.load.image("palazzo3_piattaforma4", "assets/images/environment_elements/palazzo3_piattaforma4.png");
        this.load.image("palazzo3_piattaforma5", "assets/images/environment_elements/palazzo3_piattaforma5.png");
        this.load.image("palazzo3_piattaforma6", "assets/images/environment_elements/palazzo3_piattaforma6.png");
        this.load.image("palazzo4_scuro", "assets/images/environment_elements/palazzo4_scuro.png");
        this.load.image("palazzo4_dietro", "assets/images/environment_elements/palazzo4_dietro.png");
        this.load.image("palazzo4_davanti", "assets/images/environment_elements/palazzo4_davanti.png");
        this.load.image("palazzo4_chiaro", "assets/images/environment_elements/palazzo4_chiaro.png");
        this.load.image("palazzo4_luce", "assets/images/environment_elements/palazzo4_luce.png");
        this.load.image("bancarella", "assets/images/environment_elements/bancarella.png");
        this.load.image("chiesa_alonechiaro", "assets/images/environment_elements/chiesa_alonechiaro.png");
        this.load.image("chiesa_alonenero", "assets/images/environment_elements/chiesa_alonenero.png");
        this.load.image("chiesa_chiaro", "assets/images/environment_elements/chiesa_chiaro.png");
        this.load.image("chiesa_scuro", "assets/images/environment_elements/chiesa_scuro.png");
        this.load.image("chiesa_davanti", "assets/images/environment_elements/chiesa_davanti.png");
        this.load.image("scalapioli_palazzo3", "assets/images/environment_elements/scalapioli_palazzo3.png");
        this.load.image("scalapioli_palazzo3_corta", "assets/images/environment_elements/scalapioli_palazzo3_corta.png");
        this.load.image("scalapioli_chiesa", "assets/images/environment_elements/scalapioli_chiesa.png");
        this.load.image("tubo_scena1", "assets/images/environment_elements/tubo.png");
        this.load.image("marciapiede", "assets/images/environment_elements/marciapiede.png");
        this.load.image("rettangoloinvisibile", "assets/images/environment_elements/rettangoloinvisibile.png");

        this.load.image("comandoE", "assets/images/environment_elements/scena1/dialoghi/comandoE.png");
        this.load.image("testo_personaggio1", "assets/images/environment_elements/scena1/dialoghi/testo_personaggio1.png");
        this.load.image("personaggio2", "assets/images/characters/personaggio2.png");
        this.load.image("testo_personaggio2", "assets/images/environment_elements/scena1/dialoghi/testo_personaggio2.png");
        this.load.image("personaggio3", "assets/images/characters/personaggio3.png");
        this.load.image("testo_personaggio3", "assets/images/environment_elements/scena1/dialoghi/testo_personaggio3.png");
        this.load.image("testo_personaggio4", "assets/images/environment_elements/scena1/dialoghi/testo_personaggio4.png");
        this.load.image("personaggio4", "assets/images/characters/personaggio4.png");
        this.load.image("testo_personaggio5", "assets/images/environment_elements/scena1/dialoghi/testo_personaggio5.png");

        this.load.image("comandoSPACE", "assets/images/environment_elements/scena1/dialoghi/comandoSPACE.png");
        this.load.image("comandoF", "assets/images/environment_elements/scena1/dialoghi/comandoF.png");

    }

    create() {          //va a creare nostra scena
        console.log("scene_villaggio - Executing create()");
        //sfondi
        this.L1_cielo = this.add.tileSprite(0, this.floorHeight, this.worldWidth, 1979, "L1_cielo");
        this.L1_cielo.setOrigin(0, 1);

        this.L2_industria = this.add.tileSprite(0, 720, this.worldWidth, 1112, "L2_industria");
        this.L2_industria.setOrigin(0, 1);

        this.L3_industria = this.add.tileSprite(0, 720, this.worldWidth, 1112, "L3_industria");
        this.L3_industria.setOrigin(0, 1);

        this.L4_case = this.add.tileSprite(0, 720, this.worldWidth, 1112, "L4_case");
        this.L4_case.setOrigin(0, 1);

        this.L5_palazzi = this.add.tileSprite(490, 720, this.worldWidth, 1112, "L5_palazzi");
        this.L5_palazzi.setOrigin(0, 1);

        this.L6_pali= this.add.tileSprite(0, 800, this.worldWidth, 1112, "L6_pali");
        this.L6_pali.setOrigin(0, 1);

       

        // Crea un piano sul quale fermare gli oggetti soggetti alla fisica (gravità)
        this.floor = this.add.rectangle(0, this.game.config.height,
            7065, this.game.config.height - this.floorHeight,
            0xFFFFFF, 0);
        this.floor.setScrollFactor(0, 0);
        this.floor.setOrigin(0, 1);

        // Aggiungi il piano alla fisica
        this.physics.add.existing(this.floor, true);    // true indica che il corpo è statico

        //Enviroment elements
        this.pavimento = this.add.image(0, 720, "pavimento");
        this.pavimento.setOrigin(0, 1);

        this.marciapiede = this.add.image(200, 720, "marciapiede");
        this.marciapiede.setOrigin(0, 1);

        this.casavecchio_dietro = this.add.image(0, this.floorHeight + 30, "casavecchio_dietro");
        this.casavecchio_dietro.setOrigin(0, 1);

        this.casavecchio_gradino1 = this.add.image(0, this.floorHeight + 30, "casavecchio_gradino1");
        this.casavecchio_gradino1.setOrigin(0, 1);
        this.physics.add.existing(this.casavecchio_gradino1, true);

        this.casavecchio_gradino2 = this.add.image(0, this.floorHeight + 30, "casavecchio_gradino2");
        this.casavecchio_gradino2.setOrigin(0, 1);
        this.physics.add.existing(this.casavecchio_gradino2, true);

        this.casavecchio_gradino3 = this.add.image(0, this.floorHeight + 30, "casavecchio_gradino3");
        this.casavecchio_gradino3.setOrigin(0, 1);
        this.physics.add.existing(this.casavecchio_gradino3, true);

        this.staccionata = this.add.image(0, 690, "staccionata");
        this.staccionata.setOrigin(0, 1);

        this.staccionata1 = this.add.image(2630, 690, "staccionata");
        this.staccionata1.setOrigin(0, 1);

        this.fiume1 = this.add.image(0, 1006, "fiume1");
        this.fiume1.setOrigin(0, 1);

        this.fiume = this.add.image(0, 905, "fiume");
        this.fiume.setOrigin(0, 1);


        this.pavimento1 = this.add.image(-300, 720, "pavimento1");
        this.pavimento1.setOrigin(0, 1);

        this.palazzo1 = this.add.image(1499, 451, "palazzo1");
        this.palazzo1.setOrigin(0, 1);

        this.personaggio2 = this.add.image(2288, -90, "personaggio2");
        this.personaggio2.setOrigin(0, 1);

        this.palazzo2_gradino1 = this.add.image(2207, this.floorHeight + 13, "palazzo2_gradino1");
        this.palazzo2_gradino1.setOrigin(1, 1);
        this.physics.add.existing(this.palazzo2_gradino1, true);

        this.palazzo2_gradino2 = this.add.image(2207, this.floorHeight + 13, "palazzo2_gradino2");
        this.palazzo2_gradino2.setOrigin(1, 1);
        this.physics.add.existing(this.palazzo2_gradino2, true);

        this.palazzo2_gradino3 = this.add.image(2207, this.floorHeight + 13, "palazzo2_gradino3");
        this.palazzo2_gradino3.setOrigin(1, 1);
        this.physics.add.existing(this.palazzo2_gradino3, true);

        this.palazzo2_gradino4 = this.add.image(2207, this.floorHeight + 13, "palazzo2_gradino4");
        this.palazzo2_gradino4.setOrigin(1, 1);
        this.physics.add.existing(this.palazzo2_gradino4, true);

        this.palazzo2_piattaforma1 = this.add.image(2136, this.floorHeight - 258, "palazzo2_piattaforma1");
        this.palazzo2_piattaforma1.setOrigin(0, 1);
        this.physics.add.existing(this.palazzo2_piattaforma1, true);

        this.palazzo2_piattaforma1b = this.add.image(2745, this.floorHeight - 258, "palazzo2_piattaforma1b");
        this.palazzo2_piattaforma1b.setOrigin(0, 1);
        this.physics.add.existing(this.palazzo2_piattaforma1b, true);

        this.palazzo2_piattaforma2 = this.add.image(2185, -56, "palazzo2_piattaforma2");
        this.palazzo2_piattaforma2.setOrigin(0, 1);
        this.physics.add.existing(this.palazzo2_piattaforma2, true);

        this.palazzo2_piattaforma3 = this.add.image(2890, -56, "palazzo2_piattaforma3");
        this.palazzo2_piattaforma3.setOrigin(0, 1);
        this.physics.add.existing(this.palazzo2_piattaforma3, true);

        this.palazzo2_blocco = this.add.image(3059, 245, "palazzo2_blocco");
        this.palazzo2_blocco.setOrigin(0, 1);
        this.physics.add.existing(this.palazzo2_blocco, true);

        this.palazzo2_blocco1 = this.add.image(3050, 288, "palazzo2_blocco1");
        this.palazzo2_blocco1.setOrigin(0, 1);
        this.physics.add.existing(this.palazzo2_blocco1, true);

        this.palazzo2 = this.add.image(1615, this.floorHeight + 13, "palazzo2");
        this.palazzo2.setOrigin(0, 1);

        this.personaggio3 = this.add.image(2442, this.floorHeight, "personaggio3");
        this.personaggio3.setOrigin(0, 1);

        this.palazzo3_piattaforma1 = this.add.image(3229, this.floorHeight + 10, "palazzo3_piattaforma1");
        this.palazzo3_piattaforma1.setOrigin(0, 1);
        this.physics.add.existing(this.palazzo3_piattaforma1, true);

        this.palazzo3_piattaforma2 = this.add.image(3229, -11, "palazzo3_piattaforma2");
        this.palazzo3_piattaforma2.setOrigin(0, 0);
        this.physics.add.existing(this.palazzo3_piattaforma2, true);

        this.palazzo3_piattaforma3 = this.add.image(3280, 330, "palazzo3_piattaforma3");
        this.palazzo3_piattaforma3.setOrigin(0, 1);
        this.physics.add.existing(this.palazzo3_piattaforma3, true);

        this.palazzo3_piattaforma4 = this.add.image(3547, 330, "palazzo3_piattaforma4");
        this.palazzo3_piattaforma4.setOrigin(0, 1);
        this.physics.add.existing(this.palazzo3_piattaforma4, true);

        this.palazzo3_piattaforma5 = this.add.image(3760, -11, "palazzo3_piattaforma5");
        this.palazzo3_piattaforma5.setOrigin(0, 0);
        this.physics.add.existing(this.palazzo3_piattaforma5, true);

        this.palazzo3_piattaforma6 = this.add.image(3852, 43, "palazzo3_piattaforma6");
        this.palazzo3_piattaforma6.setOrigin(0, 0);
        this.physics.add.existing(this.palazzo3_piattaforma6, true);

        this.palazzo3_piattaforma7 = this.add.rectangle(3625, -188, 156, 29);
        this.palazzo3_piattaforma7.setOrigin(0, 0);
        this.physics.add.existing(this.palazzo3_piattaforma7, true);

        this.palazzo3_piattaforma8 = this.add.rectangle(3757, -188, 25, 223);
        this.palazzo3_piattaforma8.setOrigin(0, 0);
        this.physics.add.existing(this.palazzo3_piattaforma8, true);

        this.palazzo3 = this.add.image(3223, this.floorHeight + 10, "palazzo3");
        this.palazzo3.setOrigin(0, 1);

        this.personaggio4 = this.add.image(3305, 140, "personaggio4");
        this.personaggio4.setOrigin(0, 0);
        this.physics.add.existing(this.personaggio4, true);

        this.rettangolo_chiesa = this.add.rectangle(5600, this.floorHeight, 250, 900);
        this.rettangolo_chiesa.setOrigin(0, 1);
        this.physics.add.existing(this.rettangolo_chiesa, true);

        this.chiesa_scuro = this.add.image(4503, 490, "chiesa_scuro");
        this.chiesa_scuro.setOrigin(0, 1);
        this.chiesa_scuro.alpha = 1;

        this.chiesa_chiaro = this.add.image(4503, 490, "chiesa_chiaro");
        this.chiesa_chiaro.setOrigin(0, 1);
        this.chiesa_chiaro.alpha = 0;

        this.palazzo4_dietro = this.add.image(6411, this.floorHeight + 15, "palazzo4_dietro");
        this.palazzo4_dietro.setOrigin(0, 1);
        this.physics.add.existing(this.palazzo4_dietro, true);

        this.palazzo4_scuro = this.add.image(6411, this.floorHeight + 15, "palazzo4_scuro");
        this.palazzo4_scuro.setOrigin(0, 1);
        this.palazzo4_scuro.alpha = 1;

        this.palazzo4_chiaro = this.add.image(6411, this.floorHeight + 15, "palazzo4_chiaro");
        this.palazzo4_chiaro.setOrigin(0, 1);
        this.palazzo4_chiaro.alpha = 0;

        this.ruotatutorial = this.add.image(890, 385, "ruota");
        this.ruotatutorial.setOrigin(0.5, 0.5);
        this.physics.add.existing(this.ruotatutorial, true);

        this.ruota = this.add.image(3590, 385, "ruota");
        this.ruota.setOrigin(0.5, 0.5);
        this.physics.add.existing(this.ruota, true);

        this.ruota2 = this.add.image(5727, -385, "ruota");
        this.ruota2.setOrigin(0.5, 0.5);
        this.physics.add.existing(this.ruota2, true);

        this.ruota3 = this.add.image(6740, 402, "ruota");
        this.ruota3.setOrigin(0.5, 0.5);
        this.ruota3.alpha = 0;
        this.physics.add.existing(this.ruota3, true);

        this.bancarella = this.add.image(4053, this.floorHeight, "bancarella");
        this.bancarella.setOrigin(0, 1);

 

  

        this.createScalapioli();
        this.createCassa();

        // Player
        const thePlayer = new Player(this, 200, this.floorHeight-200, this.worldWidth);
        // Aggiungi il player alla fisica
        this.player = this.physics.add.existing(thePlayer);
        this.player.refreshBody();

        //davanti al player
        this.casavecchio_davanti = this.add.image(0, this.floorHeight + 30, "casavecchio_davanti");
        this.casavecchio_davanti.setOrigin(0, 1);

        this.palazzo2_davanti = this.add.image(1617, this.floorHeight + 13, "palazzo2_davanti");
        this.palazzo2_davanti.setOrigin(0, 1);

        this.chiesa_muro1 = this.add.rectangle(5566, 331, 75, 815);
        this.chiesa_muro1.setOrigin(0, 1);
        this.physics.add.existing(this.chiesa_muro1, true);

        this.chiesa_muro2 = this.add.rectangle(5825, 331, 75, 815);
        this.chiesa_muro2.setOrigin(0, 1);
        this.physics.add.existing(this.chiesa_muro2, true);

        this.chiesa_muro3 = this.add.rectangle(5575, -420, 350, 94);
        this.chiesa_muro3.setOrigin(0, 1);
        this.physics.add.existing(this.chiesa_muro3, true);

        this.chiesa_davanti = this.add.image(4503, 490, "chiesa_davanti");
        this.chiesa_davanti.setOrigin(0, 1);

        this.chiesa_alonenero = this.add.image(4503, 490, "chiesa_alonenero");
        this.chiesa_alonenero.setOrigin(0, 1);
        this.chiesa_alonenero.alpha = 0.2;

        this.chiesa_alonechiaro = this.add.image(4503, 490, "chiesa_alonechiaro");
        this.chiesa_alonechiaro.setOrigin(0, 1);
        this.chiesa_alonechiaro.alpha = 0;

        this.palazzo4_luce = this.add.image(6411, this.floorHeight + 15, "palazzo4_luce");
        this.palazzo4_luce.setOrigin(0, 1);
        this.palazzo4_luce.alpha = 0;

        this.palazzo4_davanti = this.add.image(6411, this.floorHeight + 15, "palazzo4_davanti");
        this.palazzo4_davanti.setOrigin(0, 1);

        this.tubo_scena1 = this.add.image(7890, 380, "tubo_scena1");
        this.tubo_scena1.setOrigin(0, 0);
        this.tubo_scena1.setScale(1.2);
        this.physics.add.existing(this.tubo_scena1, true);

        this.rettangoloinvisibile = this.add.image(7443, 720, "rettangoloinvisibile");
        this.rettangoloinvisibile.setOrigin(0, 0);
        this.physics.add.existing(this.rettangoloinvisibile, true);
        this.rettangoloinvisibile.body.setImmovable = true;
        this.rettangoloinvisibile.body.allowGravity = false;    

        this.piattaforma_finale = this.add.rectangle(7700, 500, 300, 186);
        this.piattaforma_finale.setOrigin(0, 0);
        this.physics.add.existing(this.piattaforma_finale, true);

        //interazione 01 saggio
        this.interazione_personaggio1 = this.add.rectangle(30, this.floorHeight, 300, 200);
        this.interazione_personaggio1.setOrigin(0, 1);
        this.physics.add.existing(this.interazione_personaggio1, true);

        this.comandoE_personaggio1 = this.add.image(195, 295, "comandoE");
        this.comandoE_personaggio1.setOrigin(0, 1);
        this.comandoE_personaggio1.alpha = 0;
        this.physics.add.existing(this.comandoE_personaggio1, true);

        this.testo_personaggio1 = this.add.image(0, 720, "testo_personaggio1");
        this.testo_personaggio1.setOrigin(0, 1);
        this.testo_personaggio1.alpha = 0;
        this.physics.add.existing(this.testo_personaggio1, true);

        //salta la cassa SPACE
        this.interazione2_cassa = this.add.rectangle(410, this.floorHeight, 214, 190);
        this.interazione2_cassa.setOrigin(0, 1);
        this.physics.add.existing(this.interazione2_cassa, true);

        this.comandoSPACE_cassa = this.add.image(437, 295, "comandoSPACE");
        this.comandoSPACE_cassa.setOrigin(0, 1);
        this.comandoSPACE_cassa.alpha = 0;
        this.physics.add.existing(this.comandoSPACE_cassa, true);

        //gira la ruota con F
        this.interazione3_ruota = this.add.rectangle(780, this.floorHeight, 214, 190);
        this.interazione3_ruota.setOrigin(0, 1);
        this.physics.add.existing(this.interazione3_ruota, true);

        this.comandoF_ruota = this.add.image(780, 295, "comandoF");
        this.comandoF_ruota.setOrigin(0, 1);
        this.comandoF_ruota.alpha = 0;
        this.physics.add.existing(this.comandoF_ruota, true);

        //interazione personaggio 2: seduto all'esterno
        this.interazione_personaggio2 = this.add.rectangle(2388, -106, 470, 200);
        this.interazione_personaggio2.setOrigin(0, 1);
        this.physics.add.existing(this.interazione_personaggio2, true);

        this.comandoE_personaggio2 = this.add.image(2350, -300, "comandoE");
        this.comandoE_personaggio2.setOrigin(0, 1);
        this.comandoE_personaggio2.alpha = 0;
        this.physics.add.existing(this.comandoE_personaggio2, true);

        this.testo_personaggio2 = this.add.image(0, 720, "testo_personaggio2");
        this.testo_personaggio2.setOrigin(0, 1);
        this.testo_personaggio2.setScrollFactor(0, 0);
        this.testo_personaggio2.alpha = 0;
        this.physics.add.existing(this.testo_personaggio2, true);

        //interazione personaggio 3: Martinez
        this.interazione_personaggio3 = this.add.rectangle(2388, this.floorHeight, 470, 200);
        this.interazione_personaggio3.setOrigin(0, 1);
        this.physics.add.existing(this.interazione_personaggio3, true);

        this.comandoE_personaggio3 = this.add.image(2414, 305, "comandoE");
        this.comandoE_personaggio3.setOrigin(0, 1);
        this.comandoE_personaggio3.alpha = 0;
        this.physics.add.existing(this.comandoE_personaggio3, true);

        this.testo_personaggio3 = this.add.image(0, 720, "testo_personaggio3");
        this.testo_personaggio3.setOrigin(0, 1);
        this.testo_personaggio3.setScrollFactor(0, 0);
        this.testo_personaggio3.alpha = 0;
        this.physics.add.existing(this.testo_personaggio3, true);

        //interazione personaggio 4: Sciamana
        this.interazione_personaggio4 = this.add.rectangle(3270, 270, 290, 130);
        this.interazione_personaggio4.setOrigin(0, 1);
        this.physics.add.existing(this.interazione_personaggio4, true);

        this.comandoE_personaggio4 = this.add.image(3321, 123, "comandoE");
        this.comandoE_personaggio4.setOrigin(0, 1);
        this.comandoE_personaggio4.alpha = 0;
        this.physics.add.existing(this.comandoE_personaggio4, true);

        this.testo_personaggio4 = this.add.image(0, 720, "testo_personaggio4");
        this.testo_personaggio4.setOrigin(0, 1);
        this.testo_personaggio4.setScrollFactor(0, 0);
        this.testo_personaggio4.alpha = 0;
        this.physics.add.existing(this.testo_personaggio4, true);

        //interazione personaggio 5: venditore
        this.interazione_personaggio5 = this.add.rectangle(4030, this.floorHeight, 400, 200);
        this.interazione_personaggio5.setOrigin(0, 1);
        this.physics.add.existing(this.interazione_personaggio5, true);

        this.comandoE_personaggio5 = this.add.image(4100, 135, "comandoE");
        this.comandoE_personaggio5.setOrigin(0, 0);
        this.comandoE_personaggio5.alpha = 0;
        this.physics.add.existing(this.comandoE_personaggio5, true);

        this.testo_personaggio5 = this.add.image(0, 720, "testo_personaggio5");
        this.testo_personaggio5.setOrigin(0, 1);
        this.testo_personaggio5.setScrollFactor(0, 0);
        this.testo_personaggio5.alpha = 0;
        this.physics.add.existing(this.testo_personaggio5, true);

        // Il player deve collidere con il suolo, le scale, cassa
        this.physics.add.collider(this.player, this.floor);
        this.physics.add.collider(this.player, this.casavecchio_gradino1);
        this.physics.add.collider(this.player, this.casavecchio_gradino2);
        this.physics.add.collider(this.player, this.casavecchio_gradino3);
        this.physics.add.collider(this.player, this.scale);
        this.physics.add.collider(this.player, this.cassa);
        this.physics.add.collider(this.player, this.palazzo2_gradino1);
        this.physics.add.collider(this.player, this.palazzo2_gradino2);
        this.physics.add.collider(this.player, this.palazzo2_gradino3);
        this.physics.add.collider(this.player, this.palazzo2_gradino4);
        this.physics.add.collider(this.player, this.palazzo2_piattaforma1);
        this.physics.add.collider(this.player, this.palazzo2_piattaforma1b);
        this.physics.add.collider(this.player, this.palazzo2_piattaforma2);
        this.physics.add.collider(this.player, this.palazzo2_piattaforma3);
        this.physics.add.collider(this.player, this.palazzo2_blocco);
        this.physics.add.collider(this.player, this.palazzo2_blocco1);
        this.physics.add.collider(this.player, this.palazzo3_piattaforma1);
        this.physics.add.collider(this.player, this.palazzo3_piattaforma2);
        this.physics.add.collider(this.player, this.palazzo3_piattaforma3);
        this.physics.add.collider(this.player, this.palazzo3_piattaforma4);
        this.physics.add.collider(this.player, this.palazzo3_piattaforma5);
        this.physics.add.collider(this.player, this.palazzo3_piattaforma6);
        this.physics.add.collider(this.player, this.palazzo3_piattaforma7);
        this.physics.add.collider(this.player, this.palazzo3_piattaforma8);
        this.physics.add.collider(this.player, this.chiesa_muro1);
        this.physics.add.collider(this.player, this.chiesa_muro2);
        this.physics.add.collider(this.player, this.chiesa_muro3);
        this.physics.add.collider(this.player, this.personaggio4);
        this.physics.add.collider(this.player, this.rettangoloinvisibile);
        this.physics.add.collider(this.player, this.piattaforma_finale);

        this.physics.add.collider(this.player, this.piattaforma7);

      this.physics.add.overlap(this.tubo_scena1, this.player, () => {
            this.sovrapposizione_player_tubo = true;
        });
        this.physics.add.overlap(this.ruotatutorial, this.player, () => {
            this.sovrapposizione_player_ruotatutorial = true;
        });

        this.physics.add.overlap(this.ruota, this.player, () => {
            this.sovrapposizione_player_ruota = true;
        });

        this.physics.add.overlap(this.ruota2, this.player, () => {
            this.sovrapposizione_player_ruota2 = true;
        });

        this.physics.add.overlap(this.ruota3, this.player, () => {
            this.sovrapposizione_player_ruota3 = true;
        });

        this.physics.add.overlap(this.scalapioli, this.player, () => {
            this.sovrapposizione_player_scalapioli = true;
        });

        this.physics.add.overlap(this.rettangolo_chiesa, this.player, () => {
            this.sovrapposizione_player_chiesa = true;
        });

        this.physics.add.overlap(this.palazzo4_dietro, this.player, () => {
            this.sovrapposizione_player_palazzo4 = true;
        });

        //dialoghi
        this.physics.add.overlap(this.interazione_personaggio1, this.player, () => {
            this.sovrapposizione_player_personaggio1 = true;
        });

        this.physics.add.overlap(this.interazione_personaggio2, this.player, () => {
            this.sovrapposizione_player_personaggio2 = true;
        });

        this.physics.add.overlap(this.interazione_personaggio3, this.player, () => {
            this.sovrapposizione_player_personaggio3 = true;
        });

        this.physics.add.overlap(this.interazione_personaggio4, this.player, () => {
            this.sovrapposizione_player_personaggio4 = true;
        });

        this.physics.add.overlap(this.interazione_personaggio5, this.player, () => {
            this.sovrapposizione_player_personaggio5 = true;
        });

        //comandi
        this.physics.add.overlap(this.interazione2_cassa, this.player, () => {
            this.sovrapposizione_player_interazionecassa = true;
        });

        this.physics.add.overlap(this.interazione3_ruota, this.player, () => {
            this.sovrapposizione_player_interazioneruota = true;
        });



        //Ruote UI
        this.ruotaUI1 = this.add.image(25, 25, "ruotaUI");
        this.ruotaUI1.setOrigin(0, 0);
        this.ruotaUI1.setScrollFactor(0, 0);
        this.ruotaUI1.alpha = 0.3;

        this.ruotaUI2 = this.add.image(85, 25, "ruotaUI");
        this.ruotaUI2.setOrigin(0, 0);
        this.ruotaUI2.setScrollFactor(0, 0);
        this.ruotaUI2.alpha = 0.3;

        this.ruotaUI3 = this.add.image(145, 25, "ruotaUI");
        this.ruotaUI3.setOrigin(0, 0);
        this.ruotaUI3.setScrollFactor(0, 0);
        this.ruotaUI3.alpha = 0.3;

        this.ruotaUI4 = this.add.image(205, 25, "ruotaUI");
        this.ruotaUI4.setOrigin(0, 0);
        this.ruotaUI4.setScrollFactor(0, 0);
        this.ruotaUI4.alpha = 0.3;

        this.bottonepausa = this.add.image(1150, 25, "bottonepausa");
        this.bottonepausa.setOrigin(0, 0);
        this.bottonepausa.setScrollFactor(0, 0);
        this.bottonepausa.setInteractive();

        this.bottonepausa.on("pointerover", () => {
            this.bottonepausa = this.add.image(1150, 25, "bottonepausa_acceso");
            this.bottonepausa.setOrigin(0, 0);
            this.bottonepausa.setScrollFactor(0, 0);
        })
        this.bottonepausa.on("pointerout", () => {
            this.bottonepausa = this.add.image(1150, 25, "bottonepausa");
            this.bottonepausa.setOrigin(0, 0);
            this.bottonepausa.setScrollFactor(0, 0);
        })
        this.bottonepausa.on("pointerdown", () => {
            this.bottonepausa.alpha=0;
            this.scene.pause();
            this.scene.launch("scene_pausa", { sceneName: "scene_villaggio" });

        });
            this.bottonepausa.alpha=1;
    
        // Imposta la camera per seguire i movimenti del giocatore lungo l'asse x
        this.cameras.main.startFollow(this.player);
        //this.cameras.main.setFollowOffset(0, 200); // Abbassiamo la telecamera

    }

    createScalapioli() {
        //aggiungere scala a pioli come gruppo di oggetti statici 
        this.scalapioli = this.physics.add.staticGroup()
        this.scalapioli.create(2765, 172, "scalapioli").setOrigin(0, 1).refreshBody()
        this.scalapioli.create(2645, this.floorHeight - 8, "scalapioli").setOrigin(0, 1).refreshBody()
        this.scalapioli.create(3643, 116, "scalapioli_palazzo3").setOrigin(0, 1).refreshBody()
        this.scalapioli.create(3409, 470, "scalapioli_palazzo3_corta").setOrigin(0, 1).refreshBody()
        this.scalapioli.create(5675, this.floorHeight - 8, "scalapioli_chiesa").setOrigin(0, 1).refreshBody()
    }

    createCassa() {
        //aggiungere casse come gruppo di oggetti statici 
        this.cassa = this.physics.add.staticGroup()
        this.cassa.create(477, this.floorHeight + 10, "cassa").setOrigin(0, 1).refreshBody()
        this.cassa.create(2065, 225, "cassa").setOrigin(0, 0).refreshBody()
    }



    update() { // Azioni che vengono eseguite a ogni frame del gioco
        this.animateBackground();
        this.player.manageMovements();

        this.aproruotatutorial();
        this.aproruota1();
        this.aproruota2();
        this.aproruota3();
        this.ruoteUI();

        this.salgoscala();

        this.dialoghi();
        this.comandi();

        this.accendiluce_palazzo4();
        this.accendiluce_chiesa();

        this.checkSceneEnd();
        // Rendi le piattaforme "solide". Se il giocatore è su una piattaforma
        // allora il suo stato è "non sta saltando" (questo per riprodurre l'animazione
        // del giocatore fermo)


    }



    animateBackground() {
        // Aggiorno la posizione del background in base alla posizione della camera
        // con velocita diverse per ogni background


        this.L2_industria.tilePositionX = this.cameras.main.scrollX * 0.03;
        this.L3_industria.tilePositionX = this.cameras.main.scrollX * 0.04;
        this.L4_case.tilePositionX = this.cameras.main.scrollX * 0.04;
        this.L5_palazzi.tilePositionX = this.cameras.main.scrollX * 0.04;
        this.L6_pali.tilePositionX = this.cameras.main.scrollX * 0.05;

        this.L4_case.tilePositionY = this.cameras.main.scrollY * 0.2;
        this.L5_palazzi.tilePositionY = this.cameras.main.scrollY * 0.2;
        this.L6_pali.tilePositionY = this.cameras.main.scrollY * 0.22;

        this.cameras.main.followOffset.x = -this.game.config.width / 2 + this.player.body.x;    //inizia a seguire il giocatore dalla metà schermata
        if (this.cameras.main.followOffset.x > 0) {
            this.cameras.main.followOffset.x = 0;

            if (this.player.x > 7350) {       //smette di seguire il giocatore nella parte finale della scena per non far vedere la fine dello sfondo
                this.cameras.main.stopFollow(this.player);
            }
            else {
                this.cameras.main.startFollow(this.player);
            }
        }

        // Qui c'e' una modifica: per funzionare correttamente la camera,
        // Phaser non gradisce l'uso di this.player.y nel calcolo della
        // posizione della camera. Dobbiamo usare this.player.body.y che
        // però non è influenzato dal Pivot e quindi dobbiamo manualmente
        // sommare l'altezza del giocatore, ovvero al posto di this.player.y,
        // diventa this.player.body.y + this.player.height/2


        this.cameras.main.followOffset.y = this.player.body.y + this.player.height - this.game.config.height / 2;
        if (this.cameras.main.followOffset.y < 0) {
            this.cameras.main.followOffset.y = 0;
        }
    }

    aproruotatutorial() {
        if (this.player.KeyF.isDown && (this.sovrapposizione_player_ruotatutorial == true)) {
            this.player.isOpen = true;
            this.ruotatutorial.rotation += 0.05;

            if (this.contatore_ruotatutorial == 0) {
                this.tweens.add({
                    targets: this.fiume,
                    y: this.fiume.y - 46, //altezza da raggiungere
                    duration: 1000 //durata in millisecondi
                });
                this.tweens.add({
                    targets: this.fiume1,
                    y: this.fiume.y - 70, //altezza da raggiungere
                    duration: 1000 //durata in millisecondi
                });
                this.rettangoloinvisibile.body.y = this.rettangoloinvisibile.body.y - 80;

            }
            this.contatore_ruotatutorial = 1;
        }

        else {
            if (this.player.KeyF.isUp) {
                this.player.isOpen = false;
            }
        }

        this.sovrapposizione_player_ruotatutorial = false;
    }

    aproruota1() {
        if (this.player.KeyF.isDown && (this.sovrapposizione_player_ruota == true)) {
            this.player.isOpen = true;
            this.ruota.rotation += 0.05;

            if (this.contatore_ruota1 == 0) {
                this.tweens.add({
                    targets: this.fiume,
                    y: this.fiume.y - 46, //altezza da raggiungere
                    duration: 1000 //durata in millisecondi
                });
                this.tweens.add({
                    targets: this.fiume1,
                    y: this.fiume.y - 70, //altezza da raggiungere
                    duration: 1000 //durata in millisecondi
                });
              
                this.rettangoloinvisibile.body.y = this.rettangoloinvisibile.body.y - 80;
            }
            this.contatore_ruota1 = 1;
        }

        else {
            if (this.player.KeyF.isUp) {
                this.player.isOpen = false;
            }
        }

        this.sovrapposizione_player_ruota = false;
    }

    aproruota2() {
        if (this.player.KeyF.isDown && (this.sovrapposizione_player_ruota2 == true)) {
            this.player.isOpen = true;
            this.ruota2.rotation += 0.05;

            if (this.contatore_ruota2 == 0) {
                this.tweens.add({
                    targets: this.fiume,
                    y: this.fiume.y - 46, //altezza da raggiungere
                    duration: 1000 //durata in millisecondi
                });
                this.tweens.add({
                    targets: this.fiume1,
                    y: this.fiume.y - 70, //altezza da raggiungere
                    duration: 1000 //durata in millisecondi
                });
                
                this.rettangoloinvisibile.body.y = this.rettangoloinvisibile.body.y - 80;

            }
            this.contatore_ruota2 = 1;
        }

        else {
            if (this.player.KeyF.isUp) {
                this.player.isOpen = false;
            }
        }

        this.sovrapposizione_player_ruota2 = false;
        this.contatore_ruota = this.contatore_ruota + 1;

    }

    aproruota3() {
        if (this.player.KeyF.isDown && (this.sovrapposizione_player_ruota3 == true)) {
            this.player.isOpen = true;
            this.ruota3.rotation += 0.05;

            if (this.contatore_ruota3 == 0) {
                this.tweens.add({
                    targets: this.fiume,
                    y: this.fiume.y - 46, //altezza da raggiungere
                    duration: 1000 //durata in millisecondi
                });
                this.tweens.add({
                    targets: this.fiume1,
                    y: this.fiume.y - 70, //altezza da raggiungere
                    duration: 1000 //durata in millisecondi
                });
                
               this.rettangoloinvisibile.body.y = this.rettangoloinvisibile.body.y - 30;

            }
            this.contatore_ruota3 = 1;
        }
        else {
            if (this.player.KeyF.isUp) {
                this.player.isOpen = false;
            }
        }

        this.sovrapposizione_player_ruota3 = false;

    }


    ruoteUI() {
        if (this.fiume.y == 905 - 46) {
            this.ruotaUI1 = this.add.image(25, 25, "ruotaUI_acceso");
            this.ruotaUI1.setOrigin(0, 0);
            this.ruotaUI1.setScrollFactor(0, 0);
            this.ruotaUI1.alpha = 1;            //se l'acqua raggiunge il primo livello -> la ruota visibile al 100%

        }

        if (this.fiume.y == 905 - 46 - 46) {
            this.ruotaUI2 = this.add.image(85, 25, "ruotaUI_acceso");
            this.ruotaUI2.setOrigin(0, 0);
            this.ruotaUI2.setScrollFactor(0, 0);
            this.ruotaUI2.alpha = 1;            //se l'acqua raggiunge il primo livello -> la ruota visibile al 100%
        }

        if (this.fiume.y == 905 - 46 - 46 - 46) {
            this.ruotaUI3 = this.add.image(145, 25, "ruotaUI_acceso");
            this.ruotaUI3.setOrigin(0, 0);
            this.ruotaUI3.setScrollFactor(0, 0);
            this.ruotaUI3.alpha = 1;            //se l'acqua raggiunge il primo livello -> la ruota visibile al 100%       
        }

        if (this.fiume.y == 905 - 46 - 46 - 46 - 46) {
            this.ruotaUI4 = this.add.image(205, 25, "ruotaUI_acceso");
            this.ruotaUI4.setOrigin(0, 0);
            this.ruotaUI4.setScrollFactor(0, 0);
            this.ruotaUI4.alpha = 1;            //se l'acqua raggiunge il primo livello -> la ruota visibile al 100%          
        }
    }

    salgoscala() {
        if ((this.player.KeyW.isDown) && (this.sovrapposizione_player_scalapioli == true)) {
            this.player.body.allowGravity = false;                      //si toglie la gravità al giocatore: non cade
            this.player.saliscala = true;                              //variabile che richiama la partenza dell'animazione
        }
        if ((this.player.KeyS.isDown) && (this.sovrapposizione_player_scalapioli == true)) {
            this.player.body.allowGravity = false;                      //si toglie la gravità al giocatore: non cade
            this.player.saliscala = true;                              //variabile che richiama la partenza dell'animazione
        }

        else if (this.sovrapposizione_player_scalapioli == false) {        //se non si trova sulla scala allora finisce l'animazione
            this.player.saliscala = false;
            this.player.body.allowGravity = true;
        }
        this.sovrapposizione_player_scalapioli = false;


    }



    dialoghi() {
        //Personaggio 1: saggio
        if (this.sovrapposizione_player_personaggio1 == true) {
            this.comandoE_personaggio1.alpha = 1;

            if (this.player.KeyE.isDown && (this.sovrapposizione_player_personaggio1 == true)) {
                this.testo_personaggio1.alpha = 1;
            }
            if (this.testo_personaggio1.alpha == 1) {
                this.comandoE_personaggio1.alpha = 0;
            }
        }

        if (this.sovrapposizione_player_personaggio1 == false) {
            this.comandoE_personaggio1.alpha = 0;
            this.testo_personaggio1.alpha = 0;
        }
        this.sovrapposizione_player_personaggio1 = false;

        //Personaggio 2: Ramon
        if (this.sovrapposizione_player_personaggio2 == true) {
            this.comandoE_personaggio2.alpha = 1;

            if (this.player.KeyE.isDown && (this.sovrapposizione_player_personaggio2 == true)) {
                this.testo_personaggio2.alpha = 1;
            }
            if (this.testo_personaggio2.alpha == 1) {
                this.comandoE_personaggio2.alpha = 0;
            }
        }

        if (this.sovrapposizione_player_personaggio2 == false) {
            this.comandoE_personaggio2.alpha = 0;
            this.testo_personaggio2.alpha = 0;
        }
        this.sovrapposizione_player_personaggio2 = false;


        //Personaggio 3: Martinez
        if (this.sovrapposizione_player_personaggio3 == true) {
            this.comandoE_personaggio3.alpha = 1;

            if (this.player.KeyE.isDown && (this.sovrapposizione_player_personaggio3 == true)) {
                this.testo_personaggio3.alpha = 1;
            }
            if (this.testo_personaggio3.alpha == 1) {
                this.comandoE_personaggio3.alpha = 0;
            }
        }

        if (this.sovrapposizione_player_personaggio3 == false) {
            this.comandoE_personaggio3.alpha = 0;
            this.testo_personaggio3.alpha = 0;
        }
        this.sovrapposizione_player_personaggio3 = false;

        //Personaggio 4: Sciamana
        if (this.sovrapposizione_player_personaggio4 == true) {
            this.comandoE_personaggio4.alpha = 1;

            if (this.player.KeyE.isDown && (this.sovrapposizione_player_personaggio4 == true)) {
                this.testo_personaggio4.alpha = 1;
            }
            if (this.testo_personaggio4.alpha == 1) {
                this.comandoE_personaggio4.alpha = 0;
            }
        }

        if (this.sovrapposizione_player_personaggio4 == false) {
            this.comandoE_personaggio4.alpha = 0;
            this.testo_personaggio4.alpha = 0;
        }
        this.sovrapposizione_player_personaggio4 = false;

        //Personaggio 5: venditore
        if (this.sovrapposizione_player_personaggio5 == true) {
            this.comandoE_personaggio5.alpha = 1;

            if (this.player.KeyE.isDown && (this.sovrapposizione_player_personaggio5 == true)) {
                this.testo_personaggio5.alpha = 1;
            }
            if (this.testo_personaggio5.alpha == 1) {
                this.comandoE_personaggio5.alpha = 0;
            }
        }

        if (this.sovrapposizione_player_personaggio5 == false) {
            this.comandoE_personaggio5.alpha = 0;
            this.testo_personaggio5.alpha = 0;
        }
        this.sovrapposizione_player_personaggio5 = false;
    }


    comandi() {
        //cassa: SPACE
        if (this.sovrapposizione_player_interazionecassa == true) {
            this.comandoSPACE_cassa.alpha = 1;
        }
        else if (this.sovrapposizione_player_interazionecassa == false) {
            this.comandoSPACE_cassa.alpha = 0;
        }
        this.sovrapposizione_player_interazionecassa = false;

        //ruota: F
        if (this.sovrapposizione_player_interazioneruota == true) {
            this.comandoF_ruota.alpha = 1;
        }
        else if (this.sovrapposizione_player_interazioneruota == false) {
            this.comandoF_ruota.alpha = 0;
        }
        this.sovrapposizione_player_interazioneruota = false;

    }



    accendiluce_palazzo4() {
        if (this.sovrapposizione_player_palazzo4 == true) {
            this.palazzo4_scuro.alpha = 0;
            this.palazzo4_chiaro.alpha = 1;
            this.ruota3.alpha = 1;
            this.palazzo4_luce.alpha = 1;
        }
        else if (this.sovrapposizione_player_palazzo4 == false) {
            this.palazzo4_scuro.alpha = 1;
            this.palazzo4_chiaro.alpha = 0;
            this.ruota3.alpha = 0;
            this.palazzo4_luce.alpha = 0;
        }
        this.sovrapposizione_player_palazzo4 = false;
    }


    accendiluce_chiesa() {
        if (this.sovrapposizione_player_chiesa == true) {
            this.chiesa_scuro.alpha = 0;
            this.chiesa_chiaro.alpha = 1;
            this.ruota2.alpha = 1;
            this.chiesa_alonenero.alpha = 0;
            this.chiesa_alonechiaro.alpha = 1;
        }
        else if (this.sovrapposizione_player_chiesa == false) {
            this.chiesa_scuro.alpha = 1;
            this.chiesa_chiaro.alpha = 0;
            this.ruota2.alpha = 0;
            this.chiesa_alonenero.alpha = 0.2;
            this.chiesa_alonechiaro.alpha = 0;
        }
        this.sovrapposizione_player_chiesa = false;
    }

   

    checkSceneEnd() {
        // Avvia la scena successiva in caso in cui entra nel tubo, si preme S e raggiunge una determinata y
        if (this.sovrapposizione_player_tubo == true && this.player.x >= 7850) {
            this.player.entra_tubo = true;  //fa partire l'animazione
            this.scene.start("scene_interno")       //cambio scena quando raggiunge una determinata y all'interno del tubo
        }

        if (this.player.y >= 670){
            this.scene.start("scene_villaggio");
            this.contatore_ruotatutorial = 0;
            this.contatore_ruota1 = 0;
            this.contatore_ruota2 = 0;
            this.contatore_ruota3 = 0;
        }
    }
};
