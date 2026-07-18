StringArt.Utils = {
  linspace: function (a, b, n) {
    if (typeof n === "undefined") n = Math.max(Math.round(b - a) + 1, 1);
    if (n < 2) return n === 1 ? [a] : [];
    var ret = Array(n);
    n--;
    for (var i = n; i >= 0; i--) {
      ret[i] = Math.floor((i * b + (n - i) * a) / n);
    }
    return ret;
  },

  getSum: function (arr) {
    var v = 0;
    for (var i = 0; i < arr.length; i++) v += arr[i];
    return v;
  },

  contains: function (arr, num) {
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] === num) return true;
    }
    return false;
  },

  subtractArrays: function (arr1, arr2) {
    for (var i = 0; i < arr1.selection.data.length; i++) {
      arr1.selection.data[i] -= arr2.selection.data[i];
      if (arr1.selection.data[i] < 0) arr1.selection.data[i] = 0;
      else if (arr1.selection.data[i] > 255) arr1.selection.data[i] = 255;
    }
    return arr1;
  },

  setLine: function (arr, coords1, coords2, lineVal) {
    for (var i = 0; i < coords1.length; i++) {
      arr.set(coords1[i], coords2[i], lineVal);
    }
    return arr;
  },

  getLineErr: function (arr, coords1, coords2) {
    var result = new Uint8Array(coords1.length);
    for (var i = 0; i < coords1.length; i++) {
      result[i] = arr.get(coords1[i], coords2[i]);
    }
    return StringArt.Utils.getSum(result);
  },
};