class TileType {
    constructor(name, texture, isSolid) {
        this.name = name;
        this.texture = texture;
        this.isSolid = isSolid;
    }

    render(x, y) {
        console.log(`[ÇİZİM] ${this.name} zemini (Katı: ${this.isSolid}) Vector2(${x}, ${y}) konumuna çizildi.`);
    }
}

class TileFactory {
    constructor() {
        this.tiles = {};
    }

    getTileType(name, texture, isSolid) {
        const key = name;
        if (!this.tiles[key]) {
            this.tiles[key] = new TileType(name, texture, isSolid);
            console.log(`[RAM] ${name} için 4K stilize kaplama hafızaya bir kez yüklendi.`);
        }
        return this.tiles[key];
    }
}

class GameTile {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
    }

    draw() {
        this.type.render(this.x, this.y);
    }
}

const factory = new TileFactory();
const levelGrid = [];

const grassType = factory.getTileType("Stylized_Grass", "grass_4k.png", true);
const snowType = factory.getTileType("HandPainted_Snow", "snow_4k.png", true);

for (let i = 0; i < 5; i++) {
    levelGrid.push(new GameTile(i, 0, grassType));
}

levelGrid.push(new GameTile(5, 1, snowType));
levelGrid.push(new GameTile(6, 1, snowType));

console.log("\n--- Seviye Oluşturucu: Harita Çiziliyor ---");
for (let tile of levelGrid) {
    tile.draw();
}