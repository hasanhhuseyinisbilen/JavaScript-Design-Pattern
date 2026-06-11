class Product {
    constructor(name,price) {
        this.name = name;
        this.price = price;
    }
    getPrice(){
        return this.price;
    }
}

class Box {
    constructor(){
        this.items = [];
    }

    add(item) {
        this.items.push(item);
    }

    getPrice(){
        let total = 0;

        for(let item of this.items) {
            total += item.getPrice();
        }
        return total;
    }
}
const mainBigBox = new Box();
const headphone = new Product("Bluetooth Headphone", 100);
mainBigBox.add(headphone);

const smallBox = new Box();

const cable = new Product("Charging Cable", 20);
const caseCover = new Product("Phone Case", 30);
smallBox.add(cable);
smallBox.add(caseCover);

mainBigBox.add(smallBox);
console.log("Total Order Price:", mainBigBox.getPrice());