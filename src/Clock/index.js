class Clock {
    constructor() {
        this.CIRCLE = 360;
        this.STEP_DEG = 6;
        this.MINS_IN_HOUR = 60;
        this.DAY_HALF = {
            AM: "AM",
            PM: "PM",
        };

        this.currHour = null;
        this.dayHalf = this.DAY_HALF.AM;
        this.secCssVar = "--sec";
        this.minCssVar = "--min";
        this.hourCssVar = "--hour";
        this.css = document.documentElement.style;

        this.digitalMain = document.getElementById("digital-main");
        this.digitalSec = document.getElementById("digital-sec");
        this.digitalDayHalf = document.getElementById("digital-day-half");

        this.start();
    }

    start = () => {
        setInterval(() => {
            this.changeAnalogClockTime("--hour", this.getHourDeg());
            this.changeAnalogClockTime("--min", this.getMinDeg());
            this.changeAnalogClockTime("--sec", this.getSecDeg());

            this.digitalMain.innerText = this.getDigitalClockMainTime();
            this.digitalSec.innerText = this.getDigitalClockSecTime();
            this.digitalDayHalf.innerText = this.dayHalf;

            this.postHour();
        }, 1000);
    };

    changeAnalogClockTime = (cssProp, deg) => {
        this.css.setProperty(cssProp, `${deg}deg`);
    };

    get date() {
        return new Date();
    }

    get seconds() {
        return this.date.getSeconds();
    }

    get minutes() {
        return this.date.getMinutes();
    }

    get hours() {
        return this.date.getHours();
    }

    getSecDeg = () => this.seconds * this.STEP_DEG;

    getMinDeg = () => this.minutes * this.STEP_DEG + (this.seconds / this.MINS_IN_HOUR) * this.STEP_DEG;

    getHourDeg = () => {
        this.dayHalf = this.hours <= 12 ? this.DAY_HALF.AM : this.DAY_HALF.PM;

        return (
            ((this.hours % 12) * this.CIRCLE) / 12 +
            Math.floor(this.minutes / 2) +
            +Number(this.seconds / this.MINS_IN_HOUR / 2).toFixed(2)
        );
    };

    checkZero = (_, val) => (val < 10 ? `0${val}` : val);

    getDigitalClockMainTime = () => {
        const h = this.checkZero`${this.hours}`;
        const m = this.checkZero`${this.minutes}`;
        return `${h}:${m}`;
    };

    getDigitalClockSecTime = () => this.checkZero`${this.seconds}`;

    postHour() {
        if (this.currHour !== this.hours) {
            this.currHour = this.hours;
            window.postMessage(this.currHour, window.origin);
            return;
        }
    }
}

new Clock();
