class OldSmsService {
    sendSms(text, phone) {
        console.log(`eski sms '${phone}': ${text}`);
    }
}

class NewSmsService {
    send(phone, message) {
        console.log(`yeni sms ${phone}: ${message}`);
    }
}

class SmsAdapter {
    constructor() {
        this.newService = new NewSmsService();
    }
    
    sendSms(text, phone) {  
        this.newService.send(phone, text);
    }
}

const smsSystem = new SmsAdapter();
smsSystem.sendSms("telefon numaras", "5551234567");