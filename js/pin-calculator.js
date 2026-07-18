StringArt.PinCalculator = {
  calculateNonBlocking: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    console.log("Calculating pins...");
    StringArt.UI.setStatus("Calculating pins...");

    state.pinCoords = [];
    state.center = cfg.IMG_SIZE / 2;
    state.radius = cfg.IMG_SIZE / 2 - 0.5;
    var i = 0;

    (function codeBlock() {
      if (i < cfg.N_PINS) {
        var angle = (2 * Math.PI * i) / cfg.N_PINS;
        state.pinCoords.push([
          Math.floor(state.center + state.radius * Math.cos(angle)),
          Math.floor(state.center + state.radius * Math.sin(angle)),
        ]);
        i++;
        setTimeout(codeBlock, 0);
      } else {
        console.log("Done Calculating pins");
        StringArt.UI.setStatus("Done Calculating pins");
        StringArt.UI.showStep(2);
        StringArt.LineCache.precalculateNonBlocking();
      }
    })();
  },

  calculateSync: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    state.pinCoords = [];
    state.center = cfg.IMG_SIZE / 2;
    state.radius = cfg.IMG_SIZE / 2 - 0.5;
    for (var i = 0; i < cfg.N_PINS; i++) {
      var angle = (2 * Math.PI * i) / cfg.N_PINS;
      state.pinCoords.push([
        Math.floor(state.center + state.radius * Math.cos(angle)),
        Math.floor(state.center + state.radius * Math.sin(angle)),
      ]);
    }
  },
};