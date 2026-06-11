class KaranlikTema {
    renkVer() {
        return "siyah";
    }
}

class AydinlikTema {
    renkVer() {
        return "beyaz";
    }
}

class WebSayfasi {
    constructor(tema){
        this.tema = tema;
    }
    ciz(){
        const renk = this.tema.renkVer();
        console.log(`Web sayfası ${renk} arka plan ile ekrana çizildi.`);
    }
}
const koyuRenk = new KaranlikTema();
const acikRenk = new AydinlikTema();

const anaSayfa = new WebSayfasi(koyuRenk);
anaSayfa.ciz();