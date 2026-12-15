Vue.createApp({
  data() {
    return {
      inputMinutes: 5,
      totalSeconds: 300,
      initialSeconds: 300,
      isRunning: false,
      hasStarted: false,
      timerId: null,
      endTime: null,
      radius: 85
    };
  },

  computed: {
    circumference() {
      return 2 * Math.PI * this.radius;
    },

    formattedTime() {
      const mins = Math.floor(this.totalSeconds / 60);
      const secs = this.totalSeconds % 60;

      const formattedMins = String(mins).padStart(2, "0");
      const formattedSecs = String(secs).padStart(2, "0");

      return `${formattedMins}:${formattedSecs}`;
    },

    strokeDashoffset() {
      if (this.initialSeconds === 0) {
        return this.circumference;
      }

      const progress =
        (this.initialSeconds - this.totalSeconds) /
        this.initialSeconds;

      return this.circumference * (1 - progress);
    }
  },

  methods: {
    startTimer() {
      const minutes = Number(this.inputMinutes);

      if (
        !Number.isInteger(minutes) ||
        minutes < 1 ||
        minutes > 99
      ) {
        alert("Пожалуйста, введите целое число от 1 до 99.");
        return;
      }

      clearInterval(this.timerId);

      this.totalSeconds = minutes * 60;
      this.initialSeconds = this.totalSeconds;
      this.endTime = Date.now() + this.totalSeconds * 1000;

      this.isRunning = true;
      this.hasStarted = true;

      this.timerId = setInterval(() => {
        const remainingMilliseconds = this.endTime - Date.now();

        this.totalSeconds = Math.max(
          0,
          Math.ceil(remainingMilliseconds / 1000)
        );

        if (this.totalSeconds === 0) {
          this.finishTimer();
        }
      }, 100);
    },

    finishTimer() {
      clearInterval(this.timerId);

      this.timerId = null;
      this.isRunning = false;
      this.endTime = null;

      alert("Время вышло!");
    },

    resetTimer() {
      clearInterval(this.timerId);

      this.timerId = null;
      this.endTime = null;
      this.isRunning = false;
      this.hasStarted = false;

      const minutes = Number(this.inputMinutes);

      this.totalSeconds =
        Number.isInteger(minutes) && minutes >= 1 && minutes <= 99
          ? minutes * 60
          : 300;

      this.initialSeconds = this.totalSeconds;
    },

    handleInput() {
      const minutes = Number(this.inputMinutes);

      if (this.inputMinutes === "" || !Number.isFinite(minutes)) {
        return;
      }

      if (minutes > 99) {
        this.inputMinutes = 99;
      }

      if (minutes < 1) {
        this.inputMinutes = 1;
      }

      if (Number.isInteger(Number(this.inputMinutes))) {
        this.totalSeconds = Number(this.inputMinutes) * 60;
        this.initialSeconds = this.totalSeconds;
        this.hasStarted = false;
      }
    }
  },

  mounted() {
    this.totalSeconds = this.inputMinutes * 60;
    this.initialSeconds = this.totalSeconds;
  },

  beforeUnmount() {
    clearInterval(this.timerId);
  }
}).mount("#app");
