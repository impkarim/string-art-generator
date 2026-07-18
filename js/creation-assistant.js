StringArt.CreationAssistant = {
  _fillBackground: function (ctx, w, h) {
    ctx.fillStyle = "#f5f0e8";
    ctx.fillRect(0, 0, w, h);
  },

  _drawPins: function (ctx, highlight) {
    var state = StringArt.State;
    var pins = state.pinCoords;
    if (!pins || pins.length === 0) return;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (var i = 0; i < pins.length; i++) {
      var x = pins[i][0] * 2;
      var y = pins[i][1] * 2;
      var hl = highlight === i;

      ctx.beginPath();
      ctx.arc(x, y, hl ? 7 : 5, 0, Math.PI * 2);
      ctx.fillStyle = hl ? "#6c5ce7" : "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#1a1a2e";
      ctx.lineWidth = hl ? 1.5 : 0.8;
      ctx.stroke();

      ctx.fillStyle = hl ? "#ffffff" : "#1a1a2e";
      ctx.font = hl ? "bold 9px sans-serif" : "7px sans-serif";
      ctx.fillText(i.toString(), x, y + 0.5);
    }
    ctx.restore();

    ctx.save();
    ctx.font = "12px sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.fillStyle = "rgba(108, 92, 231, 0.25)";
    ctx.fillText("IMP KARIM", ctx.canvas.width - 10, ctx.canvas.height - 20);
    ctx.font = "10px sans-serif";
    ctx.fillText("@imp.ka", ctx.canvas.width - 10, ctx.canvas.height - 7);
    ctx.restore();
  },

  startCreating: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    var dom = StringArt.DOM;

    window.speechSynthesis.getVoices();
    dom.incrementalDrawing.classList.remove("hidden");

    dom.ctx3.canvas.width = cfg.IMG_SIZE * 2;
    dom.ctx3.canvas.height = cfg.IMG_SIZE * 2;
    dom.ctx3.clearRect(0, 0, cfg.IMG_SIZE * 2, cfg.IMG_SIZE * 2);
    this._fillBackground(dom.ctx3, cfg.IMG_SIZE * 2, cfg.IMG_SIZE * 2);
    this._drawPins(dom.ctx3);

    dom.incrementalCurrentStep.textContent = "";
    state.pointIndex = 0;
    if (state.pinCoords == null || state.pinCoords.length === 0) {
      StringArt.PinCalculator.calculateSync();
    }
    this.nextStep();
    state.listenForKeys = true;
  },

  startDrawing: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    var dom = StringArt.DOM;

    dom.incrementalDrawing.classList.remove("hidden");
    state.listenForKeys = false;

    dom.ctx3.canvas.width = cfg.IMG_SIZE * 2;
    dom.ctx3.canvas.height = cfg.IMG_SIZE * 2;
    dom.ctx3.clearRect(0, 0, cfg.IMG_SIZE * 2, cfg.IMG_SIZE * 2);
    this._fillBackground(dom.ctx3, cfg.IMG_SIZE * 2, cfg.IMG_SIZE * 2);
    this._drawPins(dom.ctx3);

    dom.incrementalCurrentStep.textContent = "";
    state.pointIndex = 0;
    if (state.pinCoords == null || state.pinCoords.length === 0) {
      StringArt.PinCalculator.calculateSync();
    }

    var j = 0;
    (function codeBlock() {
      if (j < cfg.MAX_LINES - 1) {
        state.pointIndex++;
        dom.ctx3.beginPath();
        dom.ctx3.moveTo(
          state.pinCoords[state.lineSequence[state.pointIndex - 1]][0] * 2,
          state.pinCoords[state.lineSequence[state.pointIndex - 1]][1] * 2
        );
        dom.ctx3.lineTo(
          state.pinCoords[state.lineSequence[state.pointIndex]][0] * 2,
          state.pinCoords[state.lineSequence[state.pointIndex]][1] * 2
        );
        dom.ctx3.strokeStyle = "#1a1a2e";
        dom.ctx3.lineWidth = cfg.LINE_WIDTH_INCREMENTAL;
        dom.ctx3.stroke();
        j++;
        setTimeout(codeBlock, 0);
      }
    })();
  },

  _lineLabel: function (lineNum, from, to) {
    return (
      '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px; ' +
      'margin-bottom: 12px; padding: 10px 16px; background: rgba(124, 92, 252, 0.08); ' +
      'border: 1px solid rgba(124, 92, 252, 0.15); border-radius: 10px;">' +

      '<span style="display: flex; align-items: center; gap: 6px; ' +
      'font-size: 0.72rem; font-weight: 600; color: #9492b0; text-transform: uppercase; ' +
      'letter-spacing: 0.5px;">' +
      'Line' +
      '<span style="font-family: \'JetBrains Mono\', monospace; font-size: 1.1rem; ' +
      'font-weight: 800; color: #eeedf2; letter-spacing: 0;">' + lineNum + '</span>' +
      '</span>' +

      '<span style="color: #5e5c78; font-size: 0.8rem;">→</span>' +

      '<span style="display: flex; align-items: center; gap: 6px; ' +
      'font-size: 0.72rem; font-weight: 600; color: #9492b0; text-transform: uppercase; ' +
      'letter-spacing: 0.5px;">' +
      'Pin' +
      '<span style="font-family: \'JetBrains Mono\', monospace; font-size: 1.1rem; ' +
      'font-weight: 800; color: #7c5cfc; letter-spacing: 0;">' + from + '</span>' +
      '</span>' +

      '<span style="display: flex; align-items: center; gap: 6px; ' +
      'padding: 2px 10px; background: rgba(124, 92, 252, 0.15); border-radius: 6px; ' +
      'font-size: 0.72rem; font-weight: 600; color: #9492b0; text-transform: uppercase; ' +
      'letter-spacing: 0.5px;">' +
      '<span style="font-size: 0.7rem;">→</span>' +
      '<span style="font-family: \'JetBrains Mono\', monospace; font-size: 1.1rem; ' +
      'font-weight: 800; color: #7c5cfc; letter-spacing: 0;">' + to + '</span>' +
      '</span>' +

      '</div>'
    );
  },

  nextStep: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    var dom = StringArt.DOM;

    if (state.pointIndex >= cfg.MAX_LINES - 1) return;

    // Commit previous highlight as a black line (skip on first call)
    if (state.pointIndex > 0) {
      dom.ctx3.putImageData(state.lastStepImage, 0, 0);
      dom.ctx3.beginPath();
      dom.ctx3.moveTo(
        state.pinCoords[state.lineSequence[state.pointIndex - 1]][0] * 2,
        state.pinCoords[state.lineSequence[state.pointIndex - 1]][1] * 2
      );
      dom.ctx3.lineTo(
        state.pinCoords[state.lineSequence[state.pointIndex]][0] * 2,
        state.pinCoords[state.lineSequence[state.pointIndex]][1] * 2
      );
      dom.ctx3.strokeStyle = "#1a1a2e";
      dom.ctx3.lineWidth = cfg.LINE_WIDTH_INCREMENTAL;
      dom.ctx3.stroke();
    }

    // Save state (pins + committed black lines)
    state.lastStepImage = dom.ctx3.getImageData(
      0, 0, cfg.IMG_SIZE * 2, cfg.IMG_SIZE * 2
    );

    // Move to next pin and highlight
    state.pointIndex++;
    var fromPin = state.lineSequence[state.pointIndex - 1];
    var toPin = state.lineSequence[state.pointIndex];

    dom.incrementalCurrentStep.innerHTML = this._lineLabel(
      state.pointIndex, fromPin, toPin
    );

    dom.ctx3.beginPath();
    dom.ctx3.moveTo(
      state.pinCoords[fromPin][0] * 2,
      state.pinCoords[fromPin][1] * 2
    );
    dom.ctx3.lineTo(
      state.pinCoords[toPin][0] * 2,
      state.pinCoords[toPin][1] * 2
    );
    dom.ctx3.strokeStyle = "#6c5ce7";
    dom.ctx3.lineWidth = cfg.LINE_WIDTH_HIGHLIGHT;
    dom.ctx3.stroke();

    this._drawPins(dom.ctx3, fromPin);
  },

  lastStep: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    var dom = StringArt.DOM;

    if (state.pointIndex < 2) return;
    state.pointIndex--;
    state.pointIndex--;

    // Redraw from scratch
    dom.ctx3.clearRect(0, 0, cfg.IMG_SIZE * 2, cfg.IMG_SIZE * 2);
    this._fillBackground(dom.ctx3, cfg.IMG_SIZE * 2, cfg.IMG_SIZE * 2);
    this._drawPins(dom.ctx3);

    // Draw all committed black lines up to pointIndex
    for (var i = 0; i < state.pointIndex; i++) {
      dom.ctx3.beginPath();
      dom.ctx3.moveTo(
        state.pinCoords[state.lineSequence[i]][0] * 2,
        state.pinCoords[state.lineSequence[i]][1] * 2
      );
      dom.ctx3.lineTo(
        state.pinCoords[state.lineSequence[i + 1]][0] * 2,
        state.pinCoords[state.lineSequence[i + 1]][1] * 2
      );
      dom.ctx3.strokeStyle = "#1a1a2e";
      dom.ctx3.lineWidth = cfg.LINE_WIDTH_INCREMENTAL;
      dom.ctx3.stroke();
    }

    state.lastStepImage = dom.ctx3.getImageData(
      0, 0, cfg.IMG_SIZE * 2, cfg.IMG_SIZE * 2
    );

    // Highlight current step
    state.pointIndex++;
    var fromPin = state.lineSequence[state.pointIndex - 1];
    var toPin = state.lineSequence[state.pointIndex];

    dom.incrementalCurrentStep.innerHTML = this._lineLabel(
      state.pointIndex, fromPin, toPin
    );

    dom.ctx3.beginPath();
    dom.ctx3.moveTo(
      state.pinCoords[fromPin][0] * 2,
      state.pinCoords[fromPin][1] * 2
    );
    dom.ctx3.lineTo(
      state.pinCoords[toPin][0] * 2,
      state.pinCoords[toPin][1] * 2
    );
    dom.ctx3.strokeStyle = "#6c5ce7";
    dom.ctx3.lineWidth = cfg.LINE_WIDTH_HIGHLIGHT;
    dom.ctx3.stroke();

    this._drawPins(dom.ctx3, fromPin);
  },
};