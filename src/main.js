// Importiamo le scene 
import SceneCopertina from "./scenes/0_copertina.js";
import SceneCrediti from "./scenes/0.1_crediti.js";
import SceneTavola1 from "./scenes/0.2_tavola1.js";
import SceneTavola2 from "./scenes/0.2_tavola2.js";
import SceneTavola3 from "./scenes/0.2_tavola3.js";
import SceneVillaggio from "./scenes/2_villaggio.js";
import SceneInterno from "./scenes/4_interno.js";
import SceneZonaFinale from "./scenes/5_zonafinale.js";
import ScenePausa from "./scenes/6_pausa.js";
import SceneHaiperso from "./scenes/7_haiperso.js";
import SceneHaivinto from "./scenes/8_haivinto.js";



// Definiamo la configurazione di lancio del gioco
const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: 0x000000, // sfondo nero
    scene: [SceneCopertina, SceneCrediti, SceneTavola1, SceneTavola2, SceneTavola3, SceneVillaggio, SceneInterno, SceneZonaFinale, ScenePausa, SceneHaiperso, SceneHaivinto],
    pixelArt: true,
    parent: "game_area", // Specifica il div contenitore
    physics: {
        default: 'arcade',
        arcade: {
           gravity: {
                y: 400,
            },
            debug: false
        }
        
    }



};

//creiamo il gioco a partire dalla configurazione iniziale
const game = new Phaser.Game(config);

// Carichiamo la scena se non eseguiamo questa istruzione viene creata una
// scena a partire dalla prima specificata nell'array "scene"
// della configurazione di gioco
game.scene.start("scene_copertina");

