StringArt.Renderer = {
  _addWatermark: function (canvasId) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    ctx.save();
    ctx.font = "13px sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.fillStyle = "rgba(108, 92, 231, 0.2)";
    ctx.fillText("IMP KARIM", canvas.width - 12, canvas.height - 22);
    ctx.font = "11px sans-serif";
    ctx.fillText("@imp.ka", canvas.width - 12, canvas.height - 8);
    ctx.restore();
  },

  drawProgress: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    var dsize = new cv.Size(cfg.IMG_SIZE * 2, cfg.IMG_SIZE * 2);
    var dst = new cv.Mat();
    cv.resize(state.result, dst, dsize, 0, 0, cv.INTER_AREA);
    cv.imshow("canvasOutput2", dst);
    this._addWatermark("canvasOutput2");
    dst.delete();
  },

  updateProgressBar: function (current, total) {
    var pct = Math.min(100, Math.round((current / total) * 100));
    var fill = document.getElementById("progressFill");
    if (fill) fill.style.width = pct + "%";
  },

  finalize: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    var dsize = new cv.Size(cfg.IMG_SIZE * 2, cfg.IMG_SIZE * 2);
    var dst = new cv.Mat();
    cv.resize(state.result, dst, dsize, 0, 0, cv.INTER_AREA);

    console.log("complete");
    StringArt.Renderer.updateProgressBar(cfg.MAX_LINES, cfg.MAX_LINES);
    StringArt.DOM.drawStatus.textContent =
      cfg.MAX_LINES + " Lines drawn | 100% complete";

    cv.imshow("canvasOutput2", dst);
    this._addWatermark("canvasOutput2");
    console.log(state.lineSequence);
    StringArt.UI.setStatus("Complete");

    dst.delete();
    state.result.delete();

    // Auto-start step by step mode
    setTimeout(function () {
      StringArt.CreationAssistant.startCreating();
    }, 400);
  },
};