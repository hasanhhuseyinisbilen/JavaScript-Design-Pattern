class EnemyPrototype {
    constructor(name, health, speed, weapon) {
        this.name = name;
        this.health = health;
        this.speed = speed;
        this.weapon = weapon;
    }

    clone() {
        return new EnemyPrototype(this.name, this.health, this.speed, this.weapon);
    }

    displayInfo() {
        console.log(`[DÜŞMAN] Adı: ${this.name} | Can: ${this.health} | Hız: ${this.speed} | Silah: ${this.weapon}`);
    }
}

const masterZombie = new EnemyPrototype("Zombi", 100, 5, "Balta");

const zombie1 = masterZombie.clone();
const zombie2 = masterZombie.clone();

zombie2.health = 150;
zombie2.name = "Güçlendirilmiş Zombi";

console.log("--- Sahnedeki Düşmanlar ---");
zombie1.displayInfo();
zombie2.displayInfo();