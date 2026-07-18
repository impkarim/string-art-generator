StringArt.LineCache = {
  precalculateNonBlocking: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    var utils = StringArt.Utils;
    console.log("Precalculating all lines...");
    StringArt.UI.setStatus("Precalculating all lines...");

    var total = cfg.N_PINS * cfg.N_PINS;
    state.lineCacheY = new Array(total);
    state.lineCacheX = new Array(total);
    state.lineCacheLength = new Array(total);
    state.lineCacheWeight = new Array(total);
    for (var i = 0; i < total; i++) {
      state.lineCacheLength[i] = 0;
      state.lineCacheWeight[i] = 1;
    }

    var a = 0;
    (function codeBlock() {
      if (a < cfg.N_PINS) {
        for (var b = a + cfg.MIN_DISTANCE; b < cfg.N_PINS; b++) {
          var x0 = state.pinCoords[a][0];
          var y0 = state.pinCoords[a][1];
          var x1 = state.pinCoords[b][0];
          var y1 = state.pinCoords[b][1];

          var d = Math.floor(
            Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0))
          );
          var xs = utils.linspace(x0, x1, d);
          var ys = utils.linspace(y0, y1, d);

          state.lineCacheY[b * cfg.N_PINS + a] = ys;
          state.lineCacheY[a * cfg.N_PINS + b] = ys;
          state.lineCacheX[b * cfg.N_PINS + a] = xs;
          state.lineCacheX[a * cfg.N_PINS + b] = xs;
          state.lineCacheLength[b * cfg.N_PINS + a] = d;
          state.lineCacheLength[a * cfg.N_PINS + b] = d;
        }
        a++;
        setTimeout(codeBlock, 0);
      } else {
        console.log("Done Precalculating Lines");
        StringArt.UI.setStatus("Done Precalculating Lines");
        StringArt.UI.showStep(3);
        StringArt.Engine.start();
      }
    })();
  },
};