StringArt.DOM = {};

StringArt.UI = {
  init: function () {
    var dom = StringArt.DOM;

    dom.imageSrc = document.getElementById("imageSrc");
    dom.fileInput = document.getElementById("fileInput");
    dom.ctx = document.getElementById("canvasOutput").getContext("2d");
    dom.ctx2 = document.getElementById("canvasOutput2").getContext("2d");
    dom.ctx3 = document.getElementById("canvasOutput3").getContext("2d");
    dom.status = document.getElementById("status");
    dom.drawStatus = document.getElementById("drawStatus");
    dom.incrementalDrawing = document.getElementById("incrementalDrawing");
    dom.incrementalCurrentStep = document.getElementById("incrementalCurrentStep");
    dom.numberOfPins = document.getElementById("numberOfPins");
    dom.numberOfLines = document.getElementById("numberOfLines");
    dom.lineWeight = document.getElementById("lineWeight");
    dom.toast = document.getElementById("toast");
    dom.progressFill = document.getElementById("progressFill");
    dom.uploadArea = document.getElementById("uploadArea");

    this.bindEvents();
    this.setStatus("Generator is ready.");
  },

  bindEvents: function () {
    var dom = StringArt.DOM;
    var self = this;

    dom.uploadArea.addEventListener("click", function () {
      dom.fileInput.click();
    });

    dom.fileInput.addEventListener("change", function (e) {
      dom.imageSrc.src = URL.createObjectURL(e.target.files[0]);
    });

    dom.imageSrc.onload = function () {
      StringArt.ImageProcessor.loadAndProcess();
    };

    dom.numberOfPins.value = StringArt.Config.N_PINS;
    dom.numberOfPins.addEventListener("keyup", function (event) {
      StringArt.Config.N_PINS = parseInt(event.target.value);
    });

    dom.numberOfLines.value = StringArt.Config.MAX_LINES;
    dom.numberOfLines.addEventListener("keyup", function (event) {
      StringArt.Config.MAX_LINES = parseInt(event.target.value);
    });

    dom.lineWeight.value = StringArt.Config.LINE_WEIGHT;
    dom.lineWeight.addEventListener("keyup", function (event) {
      StringArt.Config.LINE_WEIGHT = parseInt(event.target.value);
    });

    document.body.onkeydown = function (e) {
      if (!StringArt.State.listenForKeys) return;
      if (e.keyCode === 32 || e.keyCode === 39) {
        StringArt.CreationAssistant.nextStep();
      } else if (e.keyCode === 37) {
        StringArt.CreationAssistant.lastStep();
      }
    };
  },

  showStep: function (id) {
    var step1 = document.getElementById("step1");
    var step2 = document.getElementById("step2");
    var step3 = document.getElementById("step3");

    step1.classList.add("hidden");
    step2.classList.add("hidden");
    step3.classList.add("hidden");

    switch (id) {
      case 1: step1.classList.remove("hidden"); break;
      case 2: step2.classList.remove("hidden"); break;
      case 3: step3.classList.remove("hidden"); break;
    }
  },

  setStatus: function (msg) {
    var el = StringArt.DOM.status;
    el.innerHTML = '<span class="dot"></span> ' + msg;
  },

  showToast: function (msg, duration) {
    var el = StringArt.DOM.toast;
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timeout);
    el._timeout = setTimeout(function () {
      el.classList.remove("show");
    }, duration || 3000);
  },
};

document.addEventListener("DOMContentLoaded", function () {
  StringArt.UI.init();
});