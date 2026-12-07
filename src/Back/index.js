class Background {
    constructor() {
        this.root = document.getElementById("root");
        this.nextBg = document.getElementById("next-bg");
        this.prevBg = document.getElementById("prev-bg");
        this.pictureNumber = 0;

        this.init();
    }

    init() {
        window.addEventListener("message", ({ data: hour }) => {
            this.pictureNumber = hour;
            this.changePic();
        });
        this.nextBg.addEventListener("click", () => this.changePicInc());
        this.prevBg.addEventListener("click", () => this.changePicDec());
    }

    getBGUrl(num) {
        return `https://picsum.photos/id/${+num || this.pictureNumber}/1440/990.webp`;
    }

    changePic() {
        const n = this.pictureNumber === 18 ? Math.floor(Math.random() * 50 + 1) : this.pictureNumber;

        const img = new Image();
        const src = this.getBGUrl(n);

        return new Promise((res) => {
            img.addEventListener("load", () => {
                this.root.style = `background-image: url('${src}')`;
                res();
            });
            img.src = src;
        });
    }

    changePicInc() {
        this.nextBg.setAttribute("disabled", true);
        const n = this.pictureNumber + 1;
        this.pictureNumber = n > 23 ? 0 : n;

        this.changePic().then(() => {
            this.nextBg.removeAttribute("disabled");
        });
    }
    changePicDec() {
        this.prevBg.setAttribute("disabled", true);
        const n = this.pictureNumber - 1;
        this.pictureNumber = n < 0 ? 23 : n;

        this.changePic().then(() => {
            this.prevBg.removeAttribute("disabled");
        });
    }
}

new Background();
