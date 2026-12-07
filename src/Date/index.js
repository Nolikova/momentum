class Dates {
    constructor() {
        this.weekdayEl = document.getElementById("weekday");
        this.monthEl = document.getElementById("month");
        this.dayEl = document.getElementById("day");
        this.date = new Date();

        this.init();
    }

    init() {
        this.weekdayEl.textContent = this.weekday;
        this.monthEl.textContent = this.month;
        this.dayEl.textContent = this.day;
    }

    get weekday() {
        const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
        return days[this.date.getDay()];
    }

    get month() {
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        return months[this.date.getMonth()];
    }

    checkZero = (_, val) => (val < 10 ? `0${val}` : val);

    get day() {
        const n = this.date.getDate();
        return this.checkZero`${n}`;
    }
}

new Dates();
