class solider {
    march() { throw new Error("March doldurulmalı"); }
}

class baseVehicle {
    drive() { throw new Error("Drive doldurulmalı"); }
}

class HumanSolider extends solider {
    march() {
        console.log("Askerler yürüyüşe geçti...");
    }
}

class AlienSolider extends solider {
    march() {
        console.log("Uzaylılar harekette geçti...");
    }
}

class HumanCar extends baseVehicle {
    drive() {
        console.log("İnsan aracı oluşturuldu...");
    }
}

class AlienCar extends baseVehicle {
    drive() {
        console.log("Uzaylı aracı oluşturuldu");
    }
}

class HumanFactory {
    createSoldier() {
        return new HumanSolider();
    }
    createVehicle() {
        return new HumanCar();
    }
}

class AlienFactory {
    createSoldier() {
        return new AlienSolider();
    }
    createVehicle() {
        return new AlienCar();
    }
}

const Secilen_Irk = "insan";
let oyunFabrikasi;          

if (Secilen_Irk === "uzaylı") {
    oyunFabrikasi = new AlienFactory();
} else if (Secilen_Irk === "insan") {
    oyunFabrikasi = new HumanFactory();
}

console.log(`--- ${Secilen_Irk.toUpperCase()} ORDUSU SAVAŞ ALANINA İNİYOR ---`);

const asker = oyunFabrikasi.createSoldier();
const arac  = oyunFabrikasi.createVehicle();

asker.march();
arac.drive();