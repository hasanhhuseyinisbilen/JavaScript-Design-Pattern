class Button {
    render() { throw new Error("Method not implemented"); }
}

class TextField {
    render() { throw new Error("Method not implemented"); }
}

class WindowsButton extends Button {
    render() { console.log("Windows kare buton"); }
}

class WindowsTextField extends TextField {
    render() { console.log("Windows düz metin kutusu"); }
}

class MacButton extends Button {
    render() { console.log("macOS yuvarlak buton"); }
}

class MacTextField extends TextField {
    render() { console.log("macOS şık metin kutusu"); }
}

class WindowsUIFactory {
    createButton() { return new WindowsButton(); }
    createTextField() { return new WindowsTextField(); }
}

class MacUIFactory {
    createButton() { return new MacButton(); }
    createTextField() { return new MacTextField(); }
}

function renderUI(factory) {
    const btn = factory.createButton();
    const txt = factory.createTextField();
    btn.render();
    txt.render();
}

const isWindows = true;
const factory = isWindows ? new WindowsUIFactory() : new MacUIFactory();

renderUI(factory);