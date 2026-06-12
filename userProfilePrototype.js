class UserProfilePrototype {
    constructor(role, permissions, theme, language) {
        this.role = role;
        this.permissions = permissions;
        this.theme = theme;
        this.language = language;
    }

    clone() {
        return new UserProfilePrototype(
            this.role, 
            [...this.permissions], 
            this.theme, 
            this.language
        );
    }

    printProfile(username) {
        console.log(`[PROFİL] Kullanıcı: ${username} | Rol: ${this.role} | Temalar: ${this.theme} | İzinler: ${this.permissions.join(", ")}`);
    }
}

const defaultAdminTemplate = new UserProfilePrototype(
    "Admin", 
    ["READ", "WRITE", "DELETE", "MANAGE_USERS"], 
    "Dark_Mode", 
    "EN"
);

const huseyinProfile = defaultAdminTemplate.clone();
huseyinProfile.theme = "Light_Mode";

const ahmetProfile = defaultAdminTemplate.clone();
ahmetProfile.permissions.pop(); 

console.log("--- Aktif Sistem Profilleri ---");
huseyinProfile.printProfile("Hüseyin");
ahmetProfile.printProfile("Ahmet");