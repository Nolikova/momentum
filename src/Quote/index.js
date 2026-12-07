class Quote {
    constructor() {
        this.text = document.getElementById("quote");
        this.nextBtn = document.getElementById("quote-next");
        this.prevBtn = document.getElementById("quote-prev");
        this.author = document.getElementById("quote-author");
        this.quotes = [];
        this.step = this.quotes.length;

        this.init();
    }

    init() {
        this.fetchQuote();
        this.checkPrev();

        this.nextBtn.addEventListener("click", () => this.fetchQuote());
        this.prevBtn.addEventListener("click", () => this.getPrev());
    }
    fetchQuote() {
        if (this.step + 1 >= this.quotes.length) {
            const url = "https://dummyjson.com/quotes/random";
            return fetch(url)
                .then((res) => {
                    if (!res.ok) throw new Error("Failed to load quote.");
                    return res.json();
                })
                .then(({ id, author, quote }) => {
                    if (id) {
                        this.step = this.quotes.push({ id, quote, author }) - 1;
                        this.setQuote(this.step);
                    }
                })
                .catch((e) => console.warn(e));
        }

        this.step += 1;
        this.setQuote(this.step);
    }
    getPrev() {
        this.step -= 1;
        this.setQuote(this.step);
    }
    setQuote(num) {
        this.text.textContent = this.quotes[num].quote;
        this.author.textContent = this.quotes[num].author || "Unknown Author";
        this.checkPrev();
    }
    checkPrev() {
        if (this.step <= 0) {
            this.prevBtn.setAttribute("disabled", true);
            return false;
        }
        if (this.prevBtn.getAttribute("disabled")) {
            this.prevBtn.removeAttribute("disabled");
        }
        return true;
    }
}

new Quote();
