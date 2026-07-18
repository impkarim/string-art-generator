StringArt.ImageProcessor = {
  loadAndProcess: function () {
    var cfg = StringArt.Config;
    var state = StringArt.State;
    var ctx = StringArt.DOM.ctx;
    var imgElement = StringArt.DOM.imageSrc;

    state.listenForKeys = false;
    StringArt.UI.showStep(1);
    StringArt.DOM.incrementalDrawing.classList.add("hidden");

    var base_image = new Image();
    base_image.src = imgElement.src;

    ctx.canvas.width = cfg.IMG_SIZE;
    ctx.canvas.height = cfg.IMG_SIZE;
    StringArt.DOM.ctx2.canvas.width = cfg.IMG_SIZE * 2;
    StringArt.DOM.ctx2.canvas.height = cfg.IMG_SIZE * 2;
    ctx.clearRect(0, 0, cfg.IMG_SIZE, cfg.IMG_SIZE);

    var w = base_image.width;
    var h = base_image.height;
    var sx = 0, sy = 0, sw = w, sh = h;
    if (h > w) { sh = w; sy = Math.floor((h - w) / 2); }
    else if (w > h) { sw = h; sx = Math.floor((w - h) / 2); }

    ctx.drawImage(base_image, sx, sy, sw, sh, 0, 0, cfg.IMG_SIZE, cfg.IMG_SIZE);

    var imgPixels = ctx.getImageData(0, 0, cfg.IMG_SIZE, cfg.IMG_SIZE);
    state.R = nj.ones([cfg.IMG_SIZE, cfg.IMG_SIZE]).multiply(0xff);
    var rdata = [];
    for (var y = 0; y < imgPixels.height; y++) {
      for (var x = 0; x < imgPixels.width; x++) {
        var i = (y * 4) * imgPixels.width + x * 4;
        var avg = (imgPixels.data[i] + imgPixels.data[i + 1] + imgPixels.data[i + 2]) / 3;
        imgPixels.data[i] = avg;
        imgPixels.data[i + 1] = avg;
        imgPixels.data[i + 2] = avg;
        rdata.push(avg);
      }
    }
    state.R.selection.data = rdata;
    ctx.putImageData(imgPixels, 0, 0, 0, 0, cfg.IMG_SIZE, cfg.IMG_SIZE);

    ctx.globalCompositeOperation = "destination-in";
    ctx.beginPath();
    ctx.arc(cfg.IMG_SIZE / 2, cfg.IMG_SIZE / 2, cfg.IMG_SIZE / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.font = "10px sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.fillText("IMP KARIM", cfg.IMG_SIZE - 8, cfg.IMG_SIZE - 16);
    ctx.font = "9px sans-serif";
    ctx.fillText("@imp.ka", cfg.IMG_SIZE - 8, cfg.IMG_SIZE - 5);
    ctx.restore();

    StringArt.PinCalculator.calculateNonBlocking();
  },
};