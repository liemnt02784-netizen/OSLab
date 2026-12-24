// HÌNH TRÊN THẺ ở trang chủ: mỗi thuật toán một cảnh nói đúng ý tưởng của nó.
// Có ảnh anh/the/<bài>-<thuật toán>.png thì ảnh đè lên hình này (xem anh/PROMPT-ANH.md).
(function (OSV) {
  var D = "#1A1033", T = "#6D34D6", V = "#B99CF5", C = "#F59E42", X = "#19A79B", H = "#EC4C8B";
  function hop(x, y, w, h, mau, r) { return '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + D + '"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + mau + '" stroke="' + D + '" stroke-width="3"/>'; }
  function chu(x, y, s, co, mau) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (co || 16) + '" font-weight="800" style="fill:' + (mau || D) + '">' + s + "</text>"; }
  function duong(d, mau, day, them) { return '<path d="' + d + '" fill="none" stroke="' + (mau || D) + '" stroke-width="' + (day || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (them || "") + "/>"; }

  function o(x, y, w, h, mau, s, co, mauChu) { return hop(x, y, w, h, mau, 5) + chu(x + w / 2, y + h / 2 + (co || 17) * .36, s, co || 17, mauChu); }
  function so(x, y, n, nong) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="' + (nong ? C : "#fff") + '" stroke="' + D + '" stroke-width="2.500"/>' + chu(x, y + 5, n, 13); }
  // mũi tên cong từ (x1, y1) qua điểm kéo (cx, cy) tới (x2, y2); không có điểm kéo thì là mũi tên thẳng
  function ten(x1, y1, x2, y2, mau, day, cx, cy, them) {
    if (cx === undefined) { cx = (x1 + x2) / 2; cy = (y1 + y2) / 2; }
    var g = Math.atan2(y2 - cy, x2 - cx), d = 10, a = [g + 2.45, g - 2.45].map(function (r) { return (x2 + d * Math.cos(r)).toFixed(1) + " " + (y2 + d * Math.sin(r)).toFixed(1); });
    return duong("M" + x1 + " " + y1 + "Q" + cx + " " + cy + " " + x2 + " " + y2, mau, day || 4.500, them) + duong("M" + a[0] + "L" + x2 + " " + y2 + "L" + a[1], mau, day || 4.500);
  }
  function mo(x, y, w, h) { return '<rect x="' + (x - 2) + '" y="' + (y - 2) + '" width="' + (w + 7) + '" height="' + (h + 7) + '" fill="#EBE1FD" opacity=".6"/>'; }
  function thung(x, y, s) {              // ổ đĩa I/O, tâm (x, y)
    return '<path d="M' + (x - 23) + " " + (y - 13) + "v26a23 8 0 0 0 46 0v-26" + '" fill="#fff" stroke="' + D + '" stroke-width="3"/><ellipse cx="' + x + '" cy="' + (y - 13) + '" rx="23" ry="8" fill="' + V + '" stroke="' + D + '" stroke-width="3"/>' + chu(x, y + 13, s || "I/O", 15);
  }

  // ----- Cấp phát: cột là vùng trống, khối cam là tiến trình -----
  function capPhat(alg) {
    var cao = [28, 74, 50, 96], can = 40, k = OSV.capPhat.chay(alg, cao, [can]).ketQua.viTri[0], s = duong("M14 129H226", D, 3);
    cao.forEach(function (h, i) {
      var x = 24 + i * 50, y = 126 - h;
      s += hop(x, y, 38, h, "#fff", 3);
      if (i === k) s += '<rect x="' + x + '" y="' + (126 - can) + '" width="38" height="' + can + '" fill="' + C + '" stroke="' + D + '" stroke-width="3"/>' + chu(x + 19, 112, "P", 18);
      if (alg === "first" && i > k) s += mo(x, y, 38, h);
      if (h < can) s += duong("M" + (x + 14) + " 139l10 10m0-10l-10 10", "#C81E1E", 4);
    });
    if (alg === "first") return s + ten(14, 60, 35, 88, C, 4.500, 32, 62) + ten(56, 86, 90, 42, C, 4.500, 60, 26) + duong("M85 144l6 6 11-12", "#15803D", 4.500);
    return s + ten(43 + k * 50, alg === "best" ? 38 : 4, 43 + k * 50, alg === "best" ? 68 : 25, C, 5) + chu(43 + k * 50, 151, alg === "best" ? "MIN" : "MAX", 15, T);
  }

  // ----- Thay trang: khối cam là trang bị đẩy ra -----
  function thayTrang(alg) {
    if (alg === "clock") {
      var v = [[120, 32], [170, 80], [120, 128], [70, 80]], c = '<circle cx="120" cy="80" r="49" fill="none" stroke="' + D + '" stroke-width="3"/>';
      v.forEach(function (p, i) { c += o(p[0] - 19, p[1] - 16, 38, 32, i === 1 ? C : "#fff", [1, 0, 1, 1][i], 18); });
      return c + ten(146, 28, 174, 56, C, 4.500, 170, 32) + ten(120, 80, 146, 80, T, 6) + '<circle cx="120" cy="80" r="7" fill="' + T + '" stroke="' + D + '" stroke-width="3"/>';
    }
    // vào từ bên trái, ra ở bên phải
    if (alg === "fifo") return ten(12, 70, 38, 70, D) + [3, 0, 1].map(function (n, i) { return o(48 + i * 42, 50, 34, 40, "#fff", n, 19) + so(65 + i * 42, 113, 3 - i, i === 2); }).join("") + o(190, 50, 34, 40, C, 7, 19) + ten(172, 40, 206, 40, C, 4.500, 188, 14) + duong("M42 42V98M172 98V56", D, 3.500);
    // LRU đếm ngược về trước, OPTIMAL nhìn về sau
    var lui = alg === "lru", day = lui ? [2, 0, 3, 0, 4] : [4, 2, 3, 0, 3], dem = lui ? [3, "", 2, 1, ""] : ["", 1, 2, 3, ""], ra = lui ? 0 : 3, nay = lui ? 4 : 0;
    function X0(i) { return 18 + i * 42; }
    return day.map(function (n, i) { return o(X0(i), 66, 34, 38, i === ra ? C : i === nay ? T : "#fff", n, 19, i === nay ? "#fff" : D) + (dem[i] ? so(X0(i) + 17, 126, dem[i], i === ra) : i === nay ? "" : mo(X0(i), 66, 34, 38)); }).join("") +
      ten(X0(nay) + 17, 58, X0(ra) + 17, 57, C, 5, (X0(nay) + X0(ra)) / 2 + 17, lui ? -8 : 2) +
      (lui ? "" : duong("M176 26c10-15 34-15 44 0-10 15-34 15-44 0z", D, 3.500) + '<circle cx="198" cy="26" r="6" fill="' + T + '"/>');
  }

  // ----- Đĩa: chấm hồng là đầu đọc, số trong ô tròn là thứ tự phục vụ -----
  function dia(alg) {
    var yc = [46, 76, 146, 186], dau = 106, cham = alg === "scan" || alg === "cscan";
    var thuTu = { fcfs: [2, 4, 3, 1], sstf: [2, 1, 3, 4], scan: [4, 3, 1, 2], cscan: [3, 4, 1, 2], look: [4, 3, 1, 2], clook: [3, 4, 1, 2] }[alg], s = "";
    function nhay(a, b, tren, h, mau) { var d = tren ? -1 : 1, x = b > a ? 5 : -5; a += x; b -= x;      /* chừa khe để mũi tên này không dính mũi tên kế */
      return ten(a, 80 + d * 14, b, 80 + d * 15, mau, 4.500, (a + b) / 2, 80 + d * h); }
    if (alg === "fcfs") s = nhay(108, 184, true, 70, T) + nhay(186, 46, false, 112, X) + nhay(48, 144, true, 118, T) + nhay(144, 78, false, 62, X);
    else if (alg === "sstf") s = nhay(104, 78, true, 50, X) + nhay(74, 48, true, 50, X) + nhay(48, 144, false, 96, T) + nhay(150, 184, true, 54, T);
    else if (alg === "scan") s = duong("M106 48H188a29 32 0 0 1 29 32", T, 5) + ten(217, 80, 44, 112, X, 5, 217, 112, "").replace(/Q217 112 44 112/, "a29 32 0 0 1-29 32H44");
    else if (alg === "look") s = duong("M106 48H184a24 32 0 0 1 24 32", T, 5) + ten(208, 80, 44, 112, X, 5, 208, 112, "").replace(/Q208 112 44 112/, "a24 32 0 0 1-24 32H44");
    else if (alg === "cscan") s = ten(106, 48, 216, 48, T, 5) + ten(216, 120, 24, 120, C, 5, 120, 120, ' stroke-dasharray="9 8"') + ten(24, 48, 78, 48, T, 5);
    else s = ten(106, 48, 188, 48, T, 5) + ten(186, 104, 46, 104, C, 5, 116, 152, ' stroke-dasharray="9 8"') + ten(44, 48, 80, 48, T, 5);
    function vach(x) { return duong("M" + x + " 34V126", cham ? D : V, cham ? 7 : 4); }
    return duong("M16 80H224", D, 4) + vach(14) + vach(226) + s + yc.map(function (x, i) { return so(x, 80, thuTu[i]); }).join("") + '<circle cx="' + dau + '" cy="80" r="9" fill="' + H + '" stroke="' + D + '" stroke-width="3"/>';
  }

  // ----- Điều phối CPU: mỗi thuật toán một cảnh. Cột càng cao thì cần CPU càng lâu. -----
  function chip(cx, cy, r) {
    var s = "";
    [-14, 0, 14].forEach(function (d) { s += duong("M" + (cx + d) + " " + (cy - r - 9) + "V" + (cy + r + 9) + "M" + (cx - r - 9) + " " + (cy + d) + "H" + (cx + r + 9), D, 4); });
    return s + hop(cx - r, cy - r, r * 2, r * 2, "#fff", 7) + chu(cx, cy + 6, "CPU", 16);
  }
  function cot(x, n, mau, mo) {           // cột n đơn vị CPU, đứng trên vạch y = 126
    var s = "";
    for (var i = 0; i < n; i++) s += '<rect x="' + x + '" y="' + (126 - (i + 1) * 14) + '" width="30" height="14" fill="' + mau + '" stroke="' + D + '" stroke-width="3"/>';
    return '<rect x="' + (x + 3) + '" y="' + (129 - n * 14) + '" width="30" height="' + n * 14 + '" fill="' + D + '"/>' + s + (mo ? '<rect x="' + (x + 1.5) + '" y="' + (127.5 - n * 14) + '" width="27" height="' + (n * 14 - 3) + '" fill="#EBE1FD" opacity=".55"/>' : "");
  }
  function dieuPhoi(alg) {
    var san = duong("M12 129H146", D, 3);
    // xếp hàng: người đứng đầu vào CPU, dù cần lâu nhất
    if (alg === "fcfs") return san + cot(18, 1, H) + cot(61, 3, X) + cot(104, 5, T) + chip(196, 92, 24) + duong("M143 92h15m-7-7l7 7-7 7", C, 5) +
      [3, 2, 1].map(function (n, i) { var x = 33 + i * 43; return '<circle cx="' + x + '" cy="145" r="10" fill="' + (n === 1 ? C : "#fff") + '" stroke="' + D + '" stroke-width="2.500"/>' + chu(x, 150, n, 13); }).join("");
    // cùng hàng đó, nhưng người ngắn nhất vượt lên
    if (alg === "sjf") return san + cot(18, 1, H) + cot(61, 3, X, true) + cot(104, 5, T, true) + chip(196, 92, 24) + duong("M33 90C38 6 190 0 196 48m-9-8l9 9 8-10", C, 5) +
      [1, 3, 5].map(function (n, i) { return chu(33 + i * 43, 148, n, 16, i ? "#8E82A8" : D); }).join("");
    // đang chạy thì bị người ngắn hơn chen vào giữa
    if (alg === "srtf") return hop(18, 84, 62, 38, T, 5) + hop(160, 84, 62, 38, T, 5) + chu(49, 109, "P1", 18, "#fff") + chu(191, 109, "P1", 18, "#fff") +
      '<rect x="90" y="84" width="60" height="38" rx="5" fill="#fff" stroke="' + D + '" stroke-width="3" stroke-dasharray="6 5"/>' + hop(92, 16, 56, 36, X, 5) + chu(120, 40, "P2", 18, "#fff") + duong("M120 60v44m-10-10l10 10 10-10", C, 6) + duong("M18 142H222m-8-7l8 7-8 7", D, 3.500);
    // vòng tròn quanh CPU, mỗi người một lượt
    var s = "", tam = [[120, 25, T, "P1"], [178, 122, X, "P2"], [62, 122, H, "P3"]];
    s += duong("M146 28A62 62 0 0 1 184 96m-9-7l9 8 6-11", C, 5) + duong("M150 134A62 62 0 0 1 91 135m11-7l-11 7 9 9", C, 5) + duong("M56 98A62 62 0 0 1 93 29m-12 0l13 0-4 12", C, 5);
    return s + chip(120, 82, 23) + tam.map(function (p) { return hop(p[0] - 20, p[1] - 15, 40, 30, p[2], 7) + chu(p[0], p[1] + 6, p[3], 16, "#fff"); }).join("") + '<circle cx="212" cy="28" r="16" fill="#fff" stroke="' + D + '" stroke-width="3"/><path d="M212 28V12A16 16 0 0 1 228 28z" fill="' + C + '" stroke="' + D + '" stroke-width="3" stroke-linejoin="round"/>' + chu(212, 62, "q", 18);
  }
  // ----- CPU - I/O: ổ đĩa là chỗ làm I/O -----
  function honHop(alg) {
    var s = "";
    // xong I/O thì vòng về cuối hàng
    if (alg === "fcfs") return [["P3", H], ["P2", X]].map(function (p, i) { return o(64 + i * 42, 28, 34, 32, p[1], p[0], 15, "#fff"); }).join("") + '<rect x="22" y="28" width="34" height="32" rx="5" fill="#fff" stroke="' + D + '" stroke-width="3" stroke-dasharray="5 4"/>' + chu(39, 50, "P1", 15, T) +
      ten(145, 45, 162, 45, D, 4) + chip(199, 45, 21) + ten(199, 79, 199, 96, D, 4) + thung(199, 124) + duong("M170 124H51a12 12 0 0 1-12-12", C, 5) + ten(39, 114, 39, 70, C, 5);
    // chỉ so ô CPU đầu tiên của mỗi chuỗi
    if (alg === "sjf") return [[T, 2, 5, "P1", 28], [X, 4, 1, "P2", 98]].map(function (p, i) {
      var a = 16 + p[1] * 9, b = 16 + p[2] * 9, y = p[4], x = 42;
      return chu(22, y + 23, p[3], 16, p[0]) + o(x, y, a, 32, p[0], p[1], 17, "#fff") + (hop(x + a + 6, y + 8, 14, 16, "#fff", 3) + o(x + a + 26, y, b, 32, p[0], p[2], 17, "#fff") + mo(x + a + 6, y, b + 20, 32));
    }).join("") + '<rect x="36" y="20" width="47" height="50" rx="8" fill="none" stroke="' + C + '" stroke-width="4"/>' + ten(60, 74, 172, 80, C, 5, 74, 86) + chip(206, 80, 21);
    // người vừa xong I/O đẩy người đang chạy ra
    if (alg === "srtf") return chip(122, 50, 24) + thung(38, 114) + o(68, 97, 44, 34, X, "P2", 16, "#fff") + ten(88, 91, 99, 79, C, 6) + o(186, 14, 44, 34, T, "P1", 16, "#fff") + ten(158, 46, 182, 34, T, 4.500, undefined, undefined, ' stroke-dasharray="7 7"') + chu(91, 150, "còn 1", 13) + chu(208, 68, "còn 4", 13);
    // ba đường vào Ready, đúng thứ tự 1 - 2 - 3
    return o(16, 12, 48, 30, X, "Mới", 15, "#fff") + thung(40, 78) + o(16, 116, 48, 30, "#fff", "CPU", 15) + [27, 78, 131].map(function (y, i) { return ten(70, y, 142 , [52, 80, 108][i], C, 4.500) + so(88, [34, 78, 124][i], i + 1); }).join("") +
      '<rect x="152" y="22" width="60" height="116" rx="8" fill="#fff" stroke="' + D + '" stroke-width="3"/>' + [["1", X], ["2", H], ["3", T]].map(function (p, i) { return o(164, 32 + i * 34, 34, 26, p[1], p[0], 15, "#fff"); }).join("");
  }

  // ----- Bài tổng hợp: bảng frame -> chuỗi CPU - I/O -> sơ đồ -----
  function tongHop(a) {
    var s = "";
    if (a === "1") { [[7, 7, 7, 2], ["", 0, 0, 0], ["", "", 1, 1]].forEach(function (h, r) { h.forEach(function (v, c) { var n = (r === c && c < 3) || (r === 0 && c === 3); s += hop(48 + c * 37, 26 + r * 37, 34, 34, v === "" ? "#DCCBFF" : n ? C : "#fff", 4) + chu(65 + c * 37, 50 + r * 37, v, 18); }); }); return s; }
    // trang lỗi (cam) sinh ra I/O rồi CPU, trang trúng chỉ có CPU
    if (a === "2") return [[45, 2, true], [120, 1, false], [195, 3, true]].map(function (p) {
      return o(p[0] - 17, 16, 34, 36, p[2] ? C : "#fff", p[1], 19) + ten(p[0], 62, p[0], 84, D, 4) + (p[2] ? o(p[0] - 33, 96, 32, 34, "#fff", "I/O", 13) + o(p[0] + 3, 96, 32, 34, T, "CPU", 12, "#fff") : o(p[0] - 16, 96, 32, 34, T, "CPU", 12, "#fff"));
    }).join("");
    [[T, 1], ["#fff", 2], [T, 1]].forEach(function (p, i) { s += (i ? duong("M" + (72 + i * 36) + " 27h6", D, 3.500) : "") + o(80 + i * 36, 14, 26, 26, p[0], p[1], 14, i === 1 ? D : "#fff"); });
    [[24, 62, 44, T], [72, 86, 30, X], [106, 110, 26, H], [136, 62, 30, T], [170, 86, 42, X]].forEach(function (b) { s += hop(b[0], b[1], b[2], 17, b[3], 3); });
    return s + duong("M71 70H133M105 94H167", C, 3.500, ' stroke-dasharray="5 6"') + ten(18, 143, 224, 143, D, 3.500);
  }
  var VE = { "cap-phat": capPhat, "thay-trang": thayTrang, dia: dia, cpu: dieuPhoi, "cpu-io": honHop, "tong-hop": tongHop };
  OSV.hinhThe = function (tt, alg) { return '<svg viewBox="0 0 240 160" aria-hidden="true">' + VE[tt](alg) + '</svg><img src="anh/the/' + tt + "-" + alg + '.png" alt="" onerror="this.remove()">'; };
})(globalThis.OSV = globalThis.OSV || {});
