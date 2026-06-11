class BulletType {
    constructor(name, damage, sprite){
        this.name = name;
        this.damage = damage;
        this.sprite = sprite;
    }

    draw(x,y,rotation){
        console.log(`Bullet [${this.name}] rendered at (${x}, ${y}) with ${rotation}° rotation.`)
    }
}

class BulletFactory {
    constructor() {
        this.bulletTypes = {};
    }

    getBulletType(name, damage, sprite) {
        const key = `${name}_${damage}`;

        if (!this.bulletTypes[key]) {
            this.bulletTypes[key] = new BulletType(name, damage, sprite);
            console.log(`[Factory] New heavy model loaded to RAM: ${name}`);
        }
        return this.bulletTypes[key];
    }
}
class Bullet {
    constructor(x, y, rotation, type) {
        this.x = x;               
        this.y = y;               
        this.rotation = rotation; 
        this.type = type;    
    }
    render() {
        this.type.draw(this.x, this.y, this.rotation);
    }
}
const bulletFactory = new BulletFactory();
const activeBullets = [];

const pistolType = bulletFactory.getBulletType("9mm_Pistol", 15, "pistol_bullet.obj");
const magnumType = bulletFactory.getBulletType("44_Magnum", 45, "magnum_bullet.obj");


activeBullets.push(new Bullet(10, 20, 90, pistolType));
activeBullets.push(new Bullet(15, 22, 90, pistolType)); 
activeBullets.push(new Bullet(100, 200, 45, magnumType));

activeBullets.push(new Bullet(18, 25, 90, pistolType)); 

for (let bullet of activeBullets) {
    bullet.render();
}