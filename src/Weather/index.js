class Weather {
    constructor() {
        this.defaultCity = "Minsk";

        this.sync = document.getElementById("sync");
        this.city = document.getElementById("city");
        this.icon = document.getElementById("icon");
        this.descr = document.getElementById("weather-descr");
        this.temp = document.getElementById("temperature");
        this.wind = document.getElementById("wind");
        this.humidity = document.getElementById("humidity");
        this.warning = document.getElementById("weather-warn");
        this.timeout = null;

        this.weather = {
            city: this.city.textContent.trim(),
        };

        this.init();
    }

    init() {
        let city = localStorage.getItem("city");

        if (!city) {
            city = this.defaultCity;
            this.city.textContent = city;
        }
        this.getWeather(city);

        this.city.addEventListener("keydown", (e) => {
            this.saveCity(e.target.textContent.trim());
            if (e.key === "Enter" || e.key === "Escape") {
                e.target.blur();
            }
        });
        this.city.addEventListener("blur", (e) => {
            this.getWeather(e.target.textContent.trim());
        });
        this.warning.addEventListener("click", () => {
            this.warning.classList.remove("visible");
            this.timeout = null;
            this.setWeather();
        });
    }

    getWeather(city) {
        const lang = /[а-яА-Я]/.test(city) ? "ru" : "en";
        const apiKey = "9970589aa4b0f5f119d0d54cc6198323";

        this.sync.classList.add("visible");
        return fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(
                city
            )}&lang=${lang}&appid=${apiKey}&units=metric`
        )
            .then((res) => {
                if (res.ok) return res.json();

                throw new Error();
            })
            .then(({ main, wind, weather }) => {
                this.weather.city = city;
                this.weather.humidity = main.humidity;
                this.weather.temp = +Number(main.temp).toFixed();
                this.weather.wind = wind.speed;
                this.weather.descr = weather[0].description;
                this.weather.icon = weather[0].id;

                this.weather.wind = wind.speed;
            })
            .catch(() => {
                this.saveCity(this.weather.city);
                this.warning.classList.add("visible");
                this.timeout = setTimeout(() => {
                    this.warning.classList.remove("visible");
                }, 4_000);
            })
            .finally(() => {
                this.sync.classList.remove("visible");
                this.setWeather();
            });
    }

    setWeather() {
        const { icon, descr, humidity, wind, temp } = this.weather;
        const ico = `<i class="weather-icon owf owf-${icon}"></i>`;

        this.icon.innerHTML = ico;
        this.descr.textContent = descr;
        this.temp.textContent = temp;
        this.wind.textContent = wind;
        this.humidity.textContent = humidity;

        this.city.innerHTML = this.weather.city;
    }
    saveCity(city) {
        localStorage.setItem("city", city);
    }
}

new Weather();
