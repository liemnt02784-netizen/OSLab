// VẼ bảng thay trang
(function (OSV) {
  // ---------- Bảng thay trang như thầy viết: khoanh trang mới nạp, cột trúng gạch dọc,
  // số mũ của OPTIMAL / LRU, phần Next của CLOCK có gạch chân ở chỗ kim chỉ ----------
  function thayTrang(kq, b, rong) {     // rong: chỉ điện thoại truyền vào, bảng dài thì ngắt thành nhiều hàng
    var cot = kq.ketQua.cot, clock = kq.alg === "clock", opt = kq.alg === "opt", lru = kq.alg === "lru", n = kq.chuoi.length, f, tu = 0, den = n;
    // dau: ô ở cột ban đầu (trước lượt 1), chỉ CLOCK cần
    function hang(ten, o, lop, dau) {
      var h = "<tr" + (lop ? ' class="' + lop + '"' : "") + "><th>" + ten + "</th>" + (clock && !tu ? "<td>" + (dau || "") + "</td>" : "");
      for (var i = tu; i < den; i++) { var r = o(i, i < b.soCot ? cot[i] : null) || ["", ""]; h += '<td class="' + (r[1] || "") + (i === b.i && !b.xong ? " ht" : "") + '">' + r[0] + "</td>"; }
      return h + "</tr>";
    }
    function mu(c, f) {
      if (opt) return "<sup>" + (c.ke[f] === Infinity ? "∞" : c.ke[f] + 1) + "</sup>";
      return "";
    }
    // số trang luôn nằm giữa cột, số mũ treo ở góc phải phía trên nên không đè lên đường gạch
    function o(so, mu) { return '<span class="so-trang">' + so + mu + "</span>"; }
    function bit(v, coKim) { return '<span class="bit' + (coKim ? " kim" : "") + '">' + v + "</span>"; }
    function bang() {
    var h = '<div class="cuon" data-theo="' + b.i + '"' + (lru ? " data-phai" : "") + '><table class="trang">';
    h += hang("Lượt", function (i) { return [i + 1]; }, "luot");
    h += hang("Trang", function (i) { return [kq.chuoi[i]]; }, "chuoi-trang");
    for (f = 0; f < kq.soFrame; f++) (function (f) {
      h += hang("Frame " + (f + 1), function (i, c) {
        if (!c) return null;
        if (!c.loi && !c.napSan) return [c.trung === f ? o('<span class="sua">' + c.fr[f] + "</span>", mu(c, f)) : "", "gach"];
        if (c.fr[f] === null) return null;
        return [o(c.moi === f ? '<span class="khoanh-trang">' + c.fr[f] + "</span>" : c.fr[f], mu(c, f))];
      }, "o-frame");
    })(f);
    if (opt) h += hang("Max", function (i, c) { return c && c.thay ? [c.moc] : null; }, "moc-tim");
    // LRU: đếm ngược của bước đang xem, số cuối cùng là trang bị thay
    if (lru) h += hang("Đếm", function (i) {
      var d = (b.dem || []).filter(function (d) { return d.i === i; })[0];
      return d ? [d.so ? '<span class="dem' + (d.so === kq.soFrame ? " chot" : "") + '">' + d.so + "</span>" : "–"] : null;
    }, "moc-tim");
    if (clock) for (f = 0; f < kq.soFrame; f++) (function (f) {
      h += hang(f ? "" : "Next", function (i, c) { return c ? [bit(c.bit[f], c.kim === f)] : b.canThay && i === b.i ? [bit(b.bit[f], b.kim === f)] : null; }, "next" + (f ? "" : " dau-next"), bit(0, f === 0));
    })(f);
    return h + '</table></div>';
    }
    var h = "", moi = n;
    if (rong) { moi = Math.max(5, Math.floor((rong - 52) / 25.5) - (clock ? 1 : 0)); moi = Math.ceil(n / Math.ceil(n / moi)); }
    for (; tu < n; tu += moi) { den = Math.min(n, tu + moi); h += bang(); }
    h += '<p class="pf"><b>' + b.loi + " PF</b>" + (b.xong ? "" : " tới lượt này") + "</p>";
    return h;
  }

  OSV.ve.thayTrang = thayTrang;
})(globalThis.OSV = globalThis.OSV || {});
