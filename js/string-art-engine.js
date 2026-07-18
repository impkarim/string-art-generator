StringArt.Engine = {
  start: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    var utils = StringArt.Utils;
    var renderer = StringArt.Renderer;

    console.log("Drawing Lines...");
    StringArt.UI.setStatus("Drawing Lines...");

    var R_data = nj
      .ones([cfg.IMG_SIZE, cfg.IMG_SIZE])
      .multiply(0xff)
      .subtract(
        nj.uint8(state.R.selection.data).reshape(cfg.IMG_SIZE, cfg.IMG_SIZE)
      );
    state.error = R_data;

    state.imgResult = nj.ones([cfg.IMG_SIZE, cfg.IMG_SIZE]).multiply(0xff);
    state.result = new cv.matFromArray(
      cfg.IMG_SIZE * cfg.SCALE,
      cfg.IMG_SIZE * cfg.SCALE,
      cv.CV_8UC1,
      nj.ones([cfg.IMG_SIZE * cfg.SCALE, cfg.IMG_SIZE * cfg.SCALE])
        .multiply(0xff).selection.data
    );
    state.lineMask = nj.zeros([cfg.IMG_SIZE, cfg.IMG_SIZE], "float64");

    state.lineSequence = [];
    state.currentPin = 0;
    state.lineSequence.push(state.currentPin);
    state.threadLength = 0;
    state.lastPins = [];

    var l = 0;
    (function codeBlock() {
      if (l < cfg.MAX_LINES) {
        if (l % 10 === 0) {
          renderer.drawProgress();
        }

        var maxErr = -1;
        var bestPin = -1;
        var bestIndex = -1;

        for (var offset = cfg.MIN_DISTANCE; offset < cfg.N_PINS - cfg.MIN_DISTANCE; offset++) {
          var testPin = (state.currentPin + offset) % cfg.N_PINS;
          if (utils.contains(state.lastPins, testPin)) continue;

          var idx = testPin * cfg.N_PINS + state.currentPin;
          var lineErr =
            utils.getLineErr(state.error, state.lineCacheY[idx], state.lineCacheX[idx]) *
            state.lineCacheWeight[idx];

          if (lineErr > maxErr) {
            maxErr = lineErr;
            bestPin = testPin;
            bestIndex = idx;
          }
        }

        state.lineSequence.push(bestPin);

        var xs = state.lineCacheX[bestIndex];
        var ys = state.lineCacheY[bestIndex];
        var weightVal = cfg.LINE_WEIGHT * state.lineCacheWeight[bestIndex];

        state.lineMask = nj.zeros([cfg.IMG_SIZE, cfg.IMG_SIZE], "float64");
        state.lineMask = utils.setLine(state.lineMask, ys, xs, weightVal);
        state.error = utils.subtractArrays(state.error, state.lineMask);

        var p = new cv.Point(
          state.pinCoords[state.currentPin][0] * cfg.SCALE,
          state.pinCoords[state.currentPin][1] * cfg.SCALE
        );
        var p2 = new cv.Point(
          state.pinCoords[bestPin][0] * cfg.SCALE,
          state.pinCoords[bestPin][1] * cfg.SCALE
        );
        cv.line(state.result, p, p2, new cv.Scalar(0, 0, 0), 2, cv.LINE_AA, 0);

        var x0 = state.pinCoords[state.currentPin][0];
        var y0 = state.pinCoords[state.currentPin][1];
        var x1 = state.pinCoords[bestPin][0];
        var y1 = state.pinCoords[bestPin][1];
        var dist = Math.sqrt(
          (x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)
        );
        state.threadLength += (cfg.HOOP_DIAMETER / cfg.IMG_SIZE) * dist;

        state.lastPins.push(bestPin);
        if (state.lastPins.length > 20) state.lastPins.shift();
        state.currentPin = bestPin;

        StringArt.DOM.drawStatus.textContent =
          l + " / " + cfg.MAX_LINES + " lines";
        StringArt.Renderer.updateProgressBar(l, cfg.MAX_LINES);

        l++;
        setTimeout(codeBlock, 0);
      } else {
        console.log("Done Drawing Lines");
        renderer.finalize();
      }
    })();
  },
};