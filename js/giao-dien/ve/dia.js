// VẼ sơ đồ đầu đọc đĩa
(function (OSV) {
  var LEN = "#6D34D6", XUONG = "#0B857D", NHAY = "#D9700B", DAU = "#D1246B";   // đi lên, đi xuống, nhảy, đầu đọc

  // ---------- Sơ đồ đầu đọc đĩa: trục cylinder phía trên, đường gấp khúc đi xuống ----------
  function dia(kq, o, b, rong, nho) {        // rong: chỉ trang So sánh truyền vào, để vừa nửa màn hình
    var W = rong || 940, L = nho ? 15 : 34, R = nho ? 17 : 34, diem = kq.ketQua.diem, buocY = nho ? 32 : 38, soHang = nho ? 4 : 3, yT = nho ? 74 : 62, y0 = yT + 42, H = y0 + diem.length * buocY + 34;
    function x(c) { return L + c / o.max * (W - L - R); }
    var moc = [0, o.max, o.dau].concat(o.yeuCau).filter(function (c, i, a) { return a.indexOf(c) === i; }).sort(function (a, c) { return a - c; });
    var da = {}; diem.slice(0, b.n).forEach(function (d) { da[d.c] = 1; });
    var h = '<svg viewBox="0 0 ' + W + " " + H + '" style="width:100%;min-width:' + (rong ? 0 : 660) + 'px;display:block" role="img" aria-label="Sơ đồ di chuyển đầu đọc">' +
      '<defs>' + [LEN, XUONG, NHAY].map(function (m, i) { return '<marker id="mui' + i + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + m + '"/></marker>'; }).join("") + "</defs>";
    h += '<path class="truc" d="M' + x(0) + " " + yT + "H" + x(o.max) + '"/>';
    var hangCuoi = [-99, -99, -99, -99];                   // nhãn sát nhau thì dời lên hàng trên cho khỏi đè
    moc.forEach(function (c, i) {
      var X = x(c), r = 0, khe = nho ? 8 + String(c).length * 7 : 30, sat = i + 1 < moc.length && x(moc[i + 1]) - X < khe && X > khe; while (r < soHang - 1 && X - hangCuoi[r] < khe) r++; hangCuoi[r] = X;
      h += '<path d="M' + X + " " + (yT + 8) + "V" + (H - 14) + '" stroke="#E3DAF0" stroke-dasharray="3 5"/><path class="truc" d="M' + X + " " + (yT - 8 - r * 15) + "V" + (yT + 8) + '"/>' +
        '<text x="' + (sat ? X + 3 : X) + '" y="' + (yT - 14 - r * 15) + '" text-anchor="' + (sat ? "end" : "middle") + '" font-size="' + (nho ? 12 : 14) + '" font-weight="' + (c === o.dau ? 800 : 600) + '" style="fill:' + (c === o.dau ? DAU : da[c] ? "#9A8FB0" : "#1B0B33") + '">' + c + "</text>";
    });
    var X0 = x(o.dau), Y0 = y0;
    h += '<text x="' + (X0 + 11) + '" y="' + (Y0 - 6) + '" font-size="13" font-weight="700" style="fill:' + DAU + '">đầu đọc</text>';
    for (var i = 0; i < b.n; i++) {
      var X = x(diem[i].c), Y = y0 + (i + 1) * buocY, moi = i === b.n - 1 && !b.xong, d = diem[i], loai = d.loai === "nhay" ? 2 : X < X0 ? 1 : 0, net = [LEN, XUONG, NHAY][loai];
      h += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X + '" y2="' + Y + '" stroke="' + net + '" stroke-width="' + (moi ? 5.5 : 4) + '"' + (d.loai === "nhay" ? ' stroke-dasharray="9 7"' : "") + (moi ? ' marker-end="url(#mui' + loai + ')"' : "") + "/>";
      var doc = Math.abs(X - X0) < 40;                // đoạn gần dựng đứng: ghi số bên cạnh
      h += '<text x="' + ((X0 + X) / 2 + (doc ? 18 : 0)) + '" y="' + ((Y0 + Y) / 2 + (doc ? 5 : -7)) + '" text-anchor="middle" font-size="14" font-weight="800" style="fill:' + net + ';paint-order:stroke;stroke:#fff;stroke-width:5px">' + d.kc + "</text>";
      X0 = X; Y0 = Y;
    }
    X0 = x(o.dau); h += '<circle cx="' + X0 + '" cy="' + y0 + '" r="7" fill="' + DAU + '" stroke="#1B0B33" stroke-width="2.5"/>';
    for (i = 0; i < b.n; i++) h += '<circle cx="' + x(diem[i].c) + '" cy="' + (y0 + (i + 1) * buocY) + '" r="5" fill="' + (diem[i].loai === "bien" || (diem[i].loai === "nhay" && !diem[i].laYc) ? "#fff" : "#1B0B33") + '" stroke="#1B0B33" stroke-width="2.5"/>';
    return h + "</svg>";
  }

  OSV.ve.dia = dia;
})(globalThis.OSV = globalThis.OSV || {});
