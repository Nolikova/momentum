class Greeting {
    constructor() {
        this.nameEl = document.getElementById("name");
        this.greetingEl = document.getElementById("greeting");
        this.storage = localStorage;
        this.default = "[Enter name]";
        this.greets = {
            morning: "Good morning,",
            afternoon: "Good afternoon,",
            evening: "Good evening,",
            night: "Good night,",
        };

        this.init();
    }

    init() {
        if (this.name) {
            this.nameEl.textContent = this.name;
        } else {
            this.nameEl.textContent = this.default;
            this.nameEl.classList.add("disabled");
        }
        this.nameEl.addEventListener("click", () => {
            this.checkVal();
        });

        this.nameEl.addEventListener("keydown", (e) => {
            this.name = this.nameEl.textContent;
            if (e.key === "Enter" || e.key === "Escape") {
                this.nameEl.blur();
                return;
            }
        });
        this.nameEl.addEventListener("blur", () => {
            this.checkVal();
        });
        window.addEventListener("message", ({ data }) => {
            this.setText(data);
        });
    }

    checkVal() {
        switch (this.nameEl.textContent.trim()) {
            case this.default:
                if (!this.nameEl.classList.contains("disabled")) {
                    this.nameEl.classList.add("disabled");
                }
                break;
            case "":
                this.nameEl.textContent = this.default;
                if (!this.nameEl.classList.contains("disabled")) {
                    this.nameEl.classList.add("disabled");
                }
                this.clear();
                break;
            default:
                this.name = this.nameEl.textContent.trim();
                this.nameEl.textContent = this.name;
                if (this.nameEl.classList.contains("disabled")) {
                    this.nameEl.classList.remove("disabled");
                }
        }
    }

    get name() {
        return this.storage.getItem("name");
    }

    set name(val) {
        this.storage.setItem("name", val);
    }

    clear() {
        this.storage.removeItem("name");
    }

    setText(hour) {
        this.greetingEl.textContent = this.getGreetingText(hour);
    }

    getGreetingText(hours) {
        if (hours >= 6 && hours < 12) {
            return this.greets.morning;
        }
        if (hours >= 12 && hours < 18) {
            return this.greets.afternoon;
        }
        if (hours >= 18 && hours <= 23) {
            return this.greets.evening;
        }
        return this.greets.night;
    }
}

new Greeting();
