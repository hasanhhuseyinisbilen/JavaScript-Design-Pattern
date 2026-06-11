class Pizza {
    getPrice() { 
        return 150; 
    }
    getIngredients() { 
        return "Klasik Hamur, Sos, Peynir"; 
    }
}

class SucukDecorator {
    constructor(pizza) { 
        this.pizza = pizza; 
    }
    getPrice() { 
        return this.pizza.getPrice() + 40; 
    }
    getIngredients() { 
        return this.pizza.getIngredients() + ", Sucuk"; 
    }
}

class ZeytinDecorator {
    constructor(pizza) { 
        this.pizza = pizza; 
    }
    getPrice() { 
        return this.pizza.getPrice() + 15; 
    }
    getIngredients() { 
        return this.pizza.getIngredients() + ", Zeytin"; 
    }
}

class BiberDecorator {
    constructor(pizza) { 
        this.pizza = pizza; 
    }
    getPrice() { 
        return this.pizza.getPrice() + 10; 
    }
    getIngredients() { 
        return this.pizza.getIngredients() + ", Biber"; 
    }
}

let siparis = new Pizza();
siparis = new SucukDecorator(siparis);
siparis = new ZeytinDecorator(siparis);
siparis = new BiberDecorator(siparis);

console.log(siparis.getIngredients());
console.log(siparis.getPrice());