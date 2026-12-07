class Player {
    constructor() {
        this.trackName = document.getElementById("track-name");
        this.playBtn = document.getElementById("play");
        this.playBtnIcon = document.getElementById("play-icon");
        this.playPrev = document.getElementById("play-prev");
        this.playNext = document.getElementById("play-next");
        this.track = document.getElementById("track");
        this.trackBar = document.getElementById("track-bar");
        this.download = document.getElementById("download");
        this.soundRange = document.getElementById("sound");
        this.volumeOff = document.getElementById("volume-off");
        this.volumeOffIcon = document.getElementById("volume-off-icon");
        this.playerCurrent = document.getElementById("player-current-t");
        this.playerTotal = document.getElementById("player-total-t");

        this.player = new Audio();
        this.sounds = ["Svaty_instrumental", "Svaty_vot_i_stali_dni_koroche", "Svaty_vse_povtoritsia"];
        this.currentTrack = 0;
        this.currentTime = 0;
        this.duration = 0;
        this.timerId = null;

        this.init();
    }
    init() {
        this.setPlayIcon();
        this.player.volume = this.soundRange.value;
        this.setVolumeIcon(+this.soundRange.value === 0);
        this.setCurrentTrackName();

        this.playBtn.addEventListener("click", () => this.play());
        this.soundRange.addEventListener("change", ({ target }) => this.setVolume(target.value));
        this.playNext.addEventListener("click", this.next);
        this.playPrev.addEventListener("click", this.prev);
        this.download.addEventListener("click", (e) => {
            e.preventDefault();
            const l = document.createElement("a");
            l.setAttribute("download", this.sounds[this.currentTrack]);
            l.setAttribute("href", this.player.src || this.link);
            l.click();
            l.remove();
        });
        this.player.addEventListener("canplaythrough", () => {
            this.duration = this.player.duration;
            this.countTotal();
        });
        this.player.addEventListener("timeupdate", this.countProgress);
        window.addEventListener("resize", this.countProgress);
        this.player.addEventListener("ended", () => {
            this.setProgress(0);
            this.next();
        });
        this.track.addEventListener("mouseup", ({ clientX }) => {
            this.rewindTrack(clientX);
        });
        this.volumeOff.addEventListener("click", () => {
            this.player.muted = !this.player.muted;
            this.soundRange.value = this.player.muted ? 0 : this.player.volume;
            this.setVolumeIcon(this.player.muted);
        });
    }

    play({ next, playFrom } = {}) {
        this.checkPrev();

        if (playFrom !== undefined) {
            this.player.currentTime = playFrom;
            return;
        }

        if (next) {
            this.setCurrentTrackName();
            this.player.src = next;
            this.player.oncanplaythrough = this.player.play;
            this.player.play();
            this.timerId = setInterval(this.updateTime, 1_000);
            this.setPlayIcon();
            return;
        }

        if (!this.player.src) {
            this.setCurrentTrackName();
            this.player.src = this.link;
            this.player.play();
            this.timerId = setInterval(this.updateTime, 1_000);
            this.setPlayIcon();
            return;
        } else if (this.player.paused) {
            this.player.play();
            this.timerId = setInterval(this.updateTime, 1_000);
            this.setPlayIcon();
            return;
        } else {
            clearInterval(this.timerId);
            this.player.pause();
            this.setPlayIcon();
        }
    }
    setPlayIcon = () => {
        this.playBtnIcon.textContent = this.player.paused ? "play_arrow" : "pause";
    };

    stop() {
        this.player.stop();
        clearInterval(this.timerId);
    }

    get link() {
        return `./assets/sound/${this.sounds[this.currentTrack]}.mp3`;
    }

    next = () => {
        if (this.playPrev.hasAttribute("disabled")) this.playPrev.removeAttribute("disabled");
        this.currentTrack = (this.currentTrack + 1) % this.sounds.length;
        this.play({ next: this.link });
    };
    prev = () => {
        const n = this.currentTrack - 1;
        this.currentTrack = n < 0 ? this.sounds.length - 1 : n;
        this.play({ next: this.link });
    };
    setVolume = (value) => {
        this.player.volume = value;
        if (this.player.volume === 0) this.player.muted = true;
        else this.player.muted = false;
        this.setVolumeIcon(+value === 0);
    };
    setVolumeIcon = (isMuted) => {
        this.volumeOffIcon.textContent = isMuted ? "volume_off" : "volume_up";
    };

    checkPrev = () => {
        if (this.currentTrack === 0) this.playPrev.setAttribute("disabled", true);
    };
    setCurrentTrackName() {
        this.trackName.textContent = this.currentTrackName;
    }
    get currentTrackName() {
        return `${this.checkZero(this.currentTrack + 1)} – ${this.sounds[this.currentTrack].replaceAll("_", " ")}`;
    }
    countProgress = () => {
        this.setProgress(+(100 / this.duration).toFixed(1) * +this.player.currentTime.toFixed(1));
    };
    setProgress = (n) => {
        this.trackBar.style = `margin-left: ${n}%`;
    };
    updateTime = () => {
        const min = this.checkZero(Math.floor(this.player.currentTime / 60));
        const sec = this.checkZero(Math.floor(this.player.currentTime - min * 60));
        this.playerCurrent.textContent = `${min}:${sec}`;
    };
    countTotal = () => {
        const min = this.checkZero(Math.floor(this.duration / 60));
        const sec = this.checkZero(Math.floor(this.duration - min * 60));
        this.playerTotal.textContent = `${min}:${sec}`;
    };
    checkZero = (val) => {
        return val < 10 ? `0${val}` : val;
    };
    rewindTrack = (x = 0) => {
        const props = this.track.getBoundingClientRect();
        const absD = +Math.abs(x).toFixed(5);
        const start = +props.left.toFixed(5);
        const width = +props.width.toFixed(5);
        const updT = ((absD - start) / width) * 100;

        this.setProgress(updT);
        this.play({ playFrom: (this.duration / 100) * updT });
    };
}

new Player();
