// VẼ sơ đồ điều phối và bảng r, w, t
(function (OSV) {
  var mau = OSV.ve.mau, so1 = OSV.so.lamTron;

  // ---------- Sơ đồ điều phối vẽ như thầy: trục giờ, P1.., I/O.., hàng Ready ----------
  function dieuPhoi(kq, b, rong, gon) {  // gon: cột giờ hẹp hơn, cho trang So sánh
    var nho = gon === "nho", n = kq.ds.length, het = kq.het, T = b.t, sauCap = b.pha !== "vao", coIO = kq.ds.some(function (d) { return d.chuoi.length > 1; });
    var cacIO = coIO ? kq.io.filter(function (d, i, a) { return a.indexOf(d) === i; }).sort() : [];
    var NL = nho ? 46 : 74, u = Math.max(nho ? 27 : gon ? 34 : 46, Math.min(66, ((rong || 900) - NL - (nho ? 48 : 70)) / Math.max(het, 1))), hP = nho ? 40 : 50, hR = nho ? 36 : 42, X0 = nho ? 15 : 22;
    var y0 = 34, yP = y0 + 52, ySep = yP + n * hP - 22, yI = ySep + 46, yD = coIO ? yI + cacIO.length * hP - 12 : ySep + 26;
    var sauR = 1; Object.keys(kq.anh).forEach(function (t) { sauR = Math.max(sauR, kq.anh[t].ds.length); });
    var H = yD + 28 + sauR * hR, W = X0 + het * u + 44;
    function x(t) { return X0 + t * u; }
    function line(c, x1, y1, x2, y2, m) { return '<line class="' + c + '"' + (m ? ' style="stroke:' + m + '"' : "") + ' x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>'; }
    function truc(y) {
      var s = '<path class="truc" d="M' + x(0) + " " + y + "H" + (x(het) + 32) + "m-10 -7l10 7l-10 7\"/>";
      for (var t = 0; t <= het; t++) s += line("truc", x(t), y - 7, x(t), y + 7);
      return s;
    }
    var trai = "", s = '<rect class="dai-ht" x="' + (x(T) - (nho ? 11 : 13)) + '" y="0" width="' + (nho ? 22 : 26) + '" height="' + H + '" rx="6"/>', t;
    for (t = 0; t <= het; t++) s += '<text x="' + x(t) + '" y="16" text-anchor="middle" font-size="15" font-weight="800">' + t + "</text>";
    s += truc(y0);
    trai += '<text x="' + (NL - (nho ? 5 : 8)) + '" y="' + (y0 + 5) + '" text-anchor="end" font-size="15" font-weight="800" style="fill:#6D34D6">' + OSV.dieuPhoi.TEN[kq.alg] + "</text>";

    var soDaGhi = {};
    function so(t, y, cam, p) {
      var k = t + ":" + y; if (soDaGhi[k]) return ""; soDaGhi[k] = 1;
      return '<text class="so' + (cam ? " cam" : "") + '"' + (cam || p === undefined ? "" : ' style="fill:' + mau(p) + '"') + ' x="' + x(t) + '" y="' + (y - 13) + '">' + t + "</text>";
    }
    function doan(d, y, cho) {
      if (d.a > T || (d.a === T && !cho && !sauCap && d.loaiCPU)) return "";
      var den = Math.min(d.b, T), m = cho ? "moc-cho" : "moc", r = "", mp = cho ? "" : mau(d.p);
      if (den > d.a) r += line(cho ? "cho" : "net", x(d.a), y, x(den), y, mp);
      r += line(m, x(d.a), y - 9, x(d.a), y + 9, mp);
      if (d.b <= T && !cho) r += line(m, x(d.b), y - 9, x(d.b), y + 9, mp);
      return r;
    }
    for (var p = 0; p < n; p++) (function (p) {
      var y = yP + p * hP;
      trai += '<text class="nhan-p" x="' + (NL - (nho ? 5 : 8)) + '" y="' + (y + 5) + '" style="fill:' + mau(p) + '">P' + (p + 1) + "</text>";
      s += line("nen-dong", x(0), y, x(het) + 26, y);
      var c = kq.doan.cpu.filter(function (d) { return d.p === p; });
      kq.doan.ready.filter(function (d) { return d.p === p; }).forEach(function (d) { s += doan(d, y, true); });
      c.forEach(function (d) { d.loaiCPU = true; s += doan(d, y, false); });
      c.forEach(function (d) { if (d.a < T || (d.a === T && sauCap)) s += so(d.a, y, false, p); if (d.b <= T) s += so(d.b, y, false, p); });
      kq.doan.ready.forEach(function (d) { if (d.p === p && d.a <= T) s += so(d.a, y, true); });
      if (kq.ketQua[p].xong <= T) { var X = x(kq.ketQua[p].xong) + 14; s += '<path d="M' + (X - 6) + " " + (y - 6) + "l12 12m0 -12l-12 12\" stroke=\"" + mau(p) + "\" stroke-width=\"3\"/>"; }
    })(p);
    s += line("ngan-cach", x(0), ySep, x(het) + 32, ySep); trai += line("ngan-cach", 8, ySep, NL, ySep);

    cacIO.forEach(function (tb, k) {
      var y = yI + k * hP, chung = kq.io.filter(function (d) { return d === tb; }).length > 1;
      trai += '<text class="nhan-p" x="' + (NL - (nho ? 5 : 8)) + '" y="' + (y + 5) + '">' + (kq.tenIO ? kq.tenIO[tb] : cacIO.length > 1 ? "I/O" + (tb + 1) : "I/O") + "</text>";
      s += line("nen-dong", x(0), y, x(het) + 26, y);
      kq.doan.io.filter(function (d) { return d.tb === tb && d.a <= T; }).forEach(function (d) {
        s += doan(d, y, false) + so(d.a, y, false, d.p); if (d.b <= T) s += so(d.b, y, false, d.p);
        if (chung) s += '<text class="so ai" style="fill:' + mau(d.p) + '" x="' + (x(d.a) + Math.min(u, (d.b - d.a) * u) / 2) + '" y="' + (y - 13) + '">P' + (d.p + 1) + "</text>";
      });
      kq.doan.choIO.filter(function (d) { return d.tb === tb && d.a <= T; }).forEach(function (d) {
        s += '<text class="so cam" x="' + x(d.a) + '" y="' + (y + 21) + '">P' + (d.p + 1) + " chờ</text>";
      });
    });

    s += truc(yD);
    trai += '<text class="nhan-p" x="' + (NL - (nho ? 5 : 8)) + '" y="' + (yD + 38) + '">Ready</text>';
    var truoc = null;
    for (t = 0; t <= Math.min(T, het); t++) {
      var a = kq.anh[t]; if (!a) continue;
      var chon = t < T || sauCap ? a.chon : null;
      var khoa = JSON.stringify(a.ds);
      if (khoa === truoc && chon === null && t !== T) { if (a.ds.length) s += '<text class="r" x="' + x(t) + '" y="' + (yD + 38) + '">…</text>'; continue; }
      truoc = chon === null ? khoa : null;
      if (!a.ds.length) { if (t < het) s += '<text class="r" x="' + x(t) + '" y="' + (yD + 38) + '">/</text>'; continue; }
      a.ds.forEach(function (r, k) {
        var Y = yD + 38 + k * hR;
        // P ở giữa bên trái, số trên (CPU còn cần) và số dưới (số tiến trình) thẳng cột, cách đều chữ P
        var hai = String(r.con).length > 1 ? 3 : 0, m = ' style="fill:' + mau(r.p) + '"';
        s += '<text class="r"' + m + ' x="' + (x(t) - 5 - hai) + '" y="' + Y + '">P</text><text class="r nho"' + m + ' x="' + (x(t) + 2 - hai) + '" y="' + (Y - 7) + '">' + r.con + '</text><text class="r nho"' + m + ' x="' + (x(t) + 2 - hai) + '" y="' + (Y + 5) + '">' + (r.p + 1) + "</text>";
        if (chon === k) s += '<ellipse class="khoanh" style="stroke:' + mau(r.p) + '" cx="' + x(t) + '" cy="' + (Y - 5.5) + '" rx="' + (nho ? 14 : gon ? 16 : 20) + '" ry="18"/>';
      });
    }
    return '<div class="so-do' + (nho ? " nho" : "") + '"><svg width="' + NL + '" height="' + H + '">' + trai + '</svg><div class="truot" data-x="' + x(T) + '"><svg width="' + W + '" height="' + H + '" role="img" aria-label="Sơ đồ điều phối đến thời điểm ' + T + '">' + s + "</svg></div></div>";
  }

  // r, w, t viết kèm phép tính, hiện dần theo bước cuối
  function rwt(kq, muc) {
    function o(m, h) { return "<td>" + (muc >= m ? h.replace(/^[^<]*<sub>[^<]*<\/sub>[^<]*/, '<span class="lien">$&</span>') : "") + "</td>"; }
    var h = '<table class="rwt">';
    kq.ketQua.forEach(function (k, i) {
      var s = "<sub>" + (i + 1) + "</sub>";
      var w = k.cho.length ? k.cho.map(function (c) { return "(" + c[1] + " − " + c[0] + ")"; }).join(" + ") : "không chờ";
      h += "<tr>" + o(1, "r" + s + " = " + k.r + "<br><small>" + k.dau + " − " + k.den + "</small>") + o(2, "w" + s + " = " + k.w + "<br><small>" + w + "</small>") + o(3, "t" + s + " = " + k.t + "<br><small>" + k.xong + " − " + k.den + "</small>") + "</tr>";
    });
    return h + '<tr class="tb">' + o(1, "r<sub>tb</sub> = " + so1(kq.tb.r)) + o(2, "w<sub>tb</sub> = " + so1(kq.tb.w)) + o(3, "t<sub>tb</sub> = " + so1(kq.tb.t)) + "</tr></table>";
  }

  OSV.ve.dieuPhoi = dieuPhoi; OSV.ve.rwt = rwt;
})(globalThis.OSV = globalThis.OSV || {});
