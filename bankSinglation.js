class BankSystem {

    static #instance = null;
    static #isLock = false;
    static #sayi = 0;

    constructor() {

        if (BankSystem.#instance) {
            return BankSystem.#instance;
        }

        console.log("Banka sistemi oluşturuldu");

        BankSystem.#instance = this;
    }

    static async getInstance() {

        if (!BankSystem.#instance) {

            while (BankSystem.#isLock) {
                await new Promise(resolve => setTimeout(resolve, 1));
            }

            BankSystem.#isLock = true;

            if (!BankSystem.#instance) {
                BankSystem.#instance = new BankSystem();
            }

            BankSystem.#isLock = false;
        }

        BankSystem.#sayi++;

        console.log("Çağrı sayısı:", BankSystem.#sayi);

        return BankSystem.#instance;
    }
}


(async () => {

    const promises = [];

    for (let i = 0; i < 10; i++) {
        promises.push(BankSystem.getInstance());
    }

    const results = await Promise.all(promises);

    console.log(results[0] === results[9]);

})();