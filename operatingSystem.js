class LinuxOS {
    run(programName) {
        return `Running ${programName} on Linux environment.`;
    }
}

class WindowsOS {
    run(programName) {
        return `Running ${programName}.exe on Windows environment.`;
    }
}

class Application {
    constructor(os) {
        this.os = os;
    }

    open(programName) {
        const result = this.os.run(programName);
        console.log(result);
    }
}

const linux = new LinuxOS();
const windows = new WindowsOS();

const databaseApp = new Application(linux);
databaseApp.open("PostgreSQL");

const editorApp = new Application(windows);
editorApp.open("VSCode");