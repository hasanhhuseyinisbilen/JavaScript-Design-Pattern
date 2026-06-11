class GameServer {

    static #instance = null;
    static #isLock = false;
    static #requestCount = 0;

    players = [];
    rooms = [];

    constructor() {
        if (GameServer.#instance) {
            throw new Error("GameServer bir Singleton yapısıdır. Doğrudan 'new' kullanamazsınız. Lütfen GameServer.getInstance() kullanın.");
        }

        console.log("Oyun sunucusu oluşturuldu");

        GameServer.#instance = this;
    }

    static async getInstance() {

        if (!GameServer.#instance) {

            while (GameServer.#isLock) {
                await new Promise(resolve => setTimeout(resolve, 1));
            }
            if (!GameServer.#instance) {
                GameServer.#isLock = true;
                
                try {
                    new GameServer();
                } finally {
                    GameServer.#isLock = false;
                }
            }
        }

        GameServer.#requestCount++;

        return GameServer.#instance;
    }

    addPlayer(playerName) {

        this.players.push(playerName);

        console.log(playerName + " sunucuya bağlandı");
    }

    createRoom(roomName) {

        this.rooms.push(roomName);

        console.log(roomName + " odası oluşturuldu");
    }

    showPlayers() {

        console.log("Oyuncular:", this.players);
    }

    showRooms() {

        console.log("Odalar:", this.rooms);
    }
}


(async () => {

    const promises = [];

    for (let i = 1; i <= 10; i++) {
        promises.push(GameServer.getInstance());
    }

    const results = await Promise.all(promises);

    const server = results[0];

    server.addPlayer("Hüseyin");
    server.addPlayer("Ahmet");
    server.addPlayer("Mehmet");

    server.createRoom("Room-1");
    server.createRoom("Room-2");

    server.showPlayers();
    server.showRooms();

})();