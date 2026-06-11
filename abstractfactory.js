
class Snowman {

    attack() {
        console.log("Kartopu saldırısı");
    }

}

class IceGround {

    load() {
        console.log("Buz zemini yüklendi");
    }

}

class IceBullet {

    shoot() {
        console.log("Buz mermisi ateşlendi");
    }

}


class IceThemeFactory {

    createEnemy() {
        return new Snowman();
    }

    createGround() {
        return new IceGround();
    }

    createBullet() {
        return new IceBullet();
    }

}

const factory = new IceThemeFactory();

const enemy = factory.createEnemy();
const ground = factory.createGround();
const bullet = factory.createBullet();

ground.load();
enemy.attack();
bullet.shoot();