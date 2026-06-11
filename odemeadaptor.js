class OldPaymentSystem {
    makePayment(cardNo, amount) {
        console.log(`Eski banka ${amount} nolu karttan ${cardNo}.`);
    }
}

class NewPaymentSystem {
    executePayment(amount, cardNumber) {
        console.log(`Yeni Bnka ${amount} nolu karttan ${cardNumber}.`);
    }
}

class PaymentAdapter {
    constructor() {
        this.newBank = new NewPaymentSystem();
    }

    makePayment(cardNo, amount) {
        this.newBank.executePayment(amount, cardNo);
    }
}

const posTerminal = new PaymentAdapter();
posTerminal.makePayment("1234-5678-9012-3456", 750);