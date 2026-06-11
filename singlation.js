class Singleton {
    static #instance = null;
    static #isLock = false;
    static sayi = 0;

    constructor() {
        if (Singleton.#instance) {
            throw new Error("Singleton bir yapıdır. Doğrudan 'new' kullanamazsınız. Lütfen Singleton.getSingleton() kullanın.");
        }
        console.log("Ben Oluştumm");
        Singleton.#instance = this;
    }

    static async getSingleton() {
        if (!Singleton.#instance) {
            while (Singleton.#isLock) {
                await new Promise(resolve => setTimeout(resolve, 1));
            }

            if (!Singleton.#instance) {
                Singleton.#isLock = true;
                try {
                    new Singleton();
                } finally {
                    Singleton.#isLock = false;
                }
            }
        }

        Singleton.sayi++;
        console.log(`Deneme sayısı (İstek sıra numarası): ${Singleton.sayi}`);
        return Singleton.#instance;
    }
}


(async () => {
    const promises = [];
    for (let i = 0; i < 10; i++) {
        promises.push(Singleton.getSingleton());
    }
    
    const results = await Promise.all(promises);

    console.log("Hepsi aynı nesne mi?:", results[0] === results[9]);

})();