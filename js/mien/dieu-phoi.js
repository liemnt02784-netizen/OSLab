// ĐIỀU PHỐI CPU và ĐIỀU PHỐI HỖN HỢP CPU - I/O: FCFS, SJF, SRTF, RR
// Quy ước của thầy:
//  - Nhiều tiến trình vào Ready cùng lúc: (1) New, (2) Waiting, (3) Running. Cùng loại thì theo số thứ tự.
//  - SJF / SRTF so thời gian của LẦN CPU HIỆN TẠI (phần còn lại), không phải tổng.
//  - Bằng nhau thì ai đứng trước trong Ready được chọn; SRTF chỉ giành CPU khi NHỎ HƠN HẲN.
//  - I/O phục vụ theo FCFS.
//  - r = lúc chạy lần đầu - lúc đến;  w = tổng thời gian nằm trong Ready;  t = lúc xong - lúc đến.
(function (OSV) {
  var TEN = { fcfs: "FCFS", sjf: "SJF", srtf: "SRTF", rr: "RR" };

  // ds: [{ den, chuoi: [cpu, io, cpu, ...] }];  o: { q, io: [thiết bị của từng tiến trình], tenIO: [...] }
  function chay(alg, ds, o) {
    o = o || {};
    var q = o.q || 2, io = o.io || ds.map(function (_, i) { return i; });
    var tb = []; io.forEach(function (d) { if (!tb[d]) tb[d] = { cho: [], dang: null }; });
    var P = ds.map(function (d, i) { return { i: i, den: d.den, chuoi: d.chuoi, b: 0, con: d.chuoi[0], dau: -1, xong: -1, cho: [] }; });
    var doan = { cpu: [], ready: [], io: [], choIO: [] }, anh = {}, buoc = [];
    var ready = [], run = null, lat = 0, t = 0, soXong = 0;

    function ten(p) { return "P" + (p.i + 1); }
    function nhan(p) { return "P<sub>" + (p.i + 1) + "</sub><sup>" + p.con + "</sup>"; }
    function vaoReady(p) { ready.push(p); p.tuR = t; }
    function dungCPU() { doan.cpu.push({ p: run.i, a: run.tuC, b: t }); }

    while (soXong < P.length) {
      if (t > 5000) throw new Error("Dữ liệu quá dài, hãy giảm thời gian.");
      var sk = [], k, p, sangIO = null, veR = [];

      if (run && run.con === 0) {                               // hết lần CPU này
        p = run; dungCPU(); run = null;
        if (p.b + 1 < p.chuoi.length) { sangIO = p; }
        else { p.xong = t; soXong++; sk.push("<b>" + ten(p) + " kết thúc</b> (đánh dấu ×)"); }
      }
      tb.forEach(function (d, id) {                             // I/O xong
        if (d.dang && d.dang.het === t) {
          p = d.dang.p; doan.io.push({ p: p.i, tb: id, a: d.dang.a, b: t }); d.dang = null;
          p.b++;
          if (p.b < p.chuoi.length) { p.con = p.chuoi[p.b]; veR.push(p); }
          else { p.xong = t; soXong++; sk.push("<b>" + ten(p) + " kết thúc</b> sau I/O"); }
        }
      });
      if (sangIO) {
        p = sangIO; p.b++; p.tuIO = t;
        var d = tb[io[p.i]]; d.cho.push(p);
        var phaiCho = d.dang || d.cho.length > 1;
        sk.push(ten(p) + " xong lần CPU này, sang <b>I/O " + p.chuoi[p.b] + "</b>" + (phaiCho ? " nhưng thiết bị đang bận nên xếp hàng chờ I/O" : ""));
      }
      tb.forEach(function (d, id) {
        if (!d.dang && d.cho.length) {
          var x = d.cho.shift(); d.dang = { p: x, a: t, het: t + x.chuoi[x.b] };
          if (t > x.tuIO) { doan.choIO.push({ p: x.i, tb: id, a: x.tuIO, b: t }); sk.push(ten(x) + " tới lượt dùng I/O"); }
        }
      });

      // Đưa vào Ready theo ưu tiên (1) New, (2) Waiting, (3) Running
      var moi = P.filter(function (x) { return x.den === t; });
      moi.forEach(vaoReady);
      if (moi.length) sk.push("(1) New → Ready: " + moi.map(nhan).join(", "));
      veR.sort(function (a, b) { return a.i - b.i; }).forEach(vaoReady);
      if (veR.length) sk.push("(2) Waiting → Ready: " + veR.map(nhan).join(", ") + " (xong I/O)");
      if (alg === "rr" && run && lat === q) {
        p = run; dungCPU(); run = null; vaoReady(p);
        sk.push("(3) Running → Ready: " + nhan(p) + " (hết lượt q = " + q + ")");
      }
      if (alg === "srtf" && run && ready.length) {
        var nho = ready.reduce(function (a, b) { return b.con < a.con ? b : a; });
        if (nho.con < run.con) {
          p = run; dungCPU(); run = null; vaoReady(p);
          sk.push("(3) Running → Ready: " + nhan(p) + ", vì " + ten(nho) + " chỉ còn " + nho.con + " < " + p.con + " nên giành CPU");
        } else if (moi.length || veR.length) {
          sk.push(ten(run) + " đang chạy còn " + run.con + ", trong Ready nhỏ nhất là " + nho.con + ": không nhỏ hơn hẳn nên <b>" + ten(run) + " chạy tiếp</b>");
        }
      }

      var chon = null;
      if (!run && ready.length) {
        chon = 0;
        if (alg === "sjf" || alg === "srtf") for (k = 1; k < ready.length; k++) if (ready[k].con < ready[chon].con) chon = k;
      }
      anh[t] = { ds: ready.map(function (x) { return { p: x.i, con: x.con }; }), chon: chon };

      if (soXong < P.length && !run && chon === null) sk.push("Ready rỗng (ghi “/”), CPU rảnh");
      if (sk.length) buoc.push({ t: t, pha: "vao", html: "<b>t = " + t + "</b>. " + sk.join(". ") + "." });

      if (chon !== null) {
        var ung = ready.slice(); run = ready.splice(chon, 1)[0];
        lat = 0; run.tuC = t;
        if (run.dau < 0) run.dau = t;
        if (t > run.tuR) { doan.ready.push({ p: run.i, a: run.tuR, b: t }); run.cho.push([run.tuR, t]); }
        var ly = ung.length === 1 ? "chỉ có " + ten(run) + " trong Ready"
          : alg === "fcfs" ? ten(run) + " đứng đầu hàng (đến trước)"
          : alg === "rr" ? ten(run) + " đứng đầu hàng đợi vòng"
          : ten(run) + " có thời gian CPU nhỏ nhất (" + run.con + ")" + (ung.filter(function (x) { return x.con === run.con; }).length > 1 ? ", bằng nhau thì lấy ai vào Ready trước" : "");
        buoc.push({ t: t, pha: "cap", html: "<b>t = " + t + "</b>. Khoanh " + nhan(run) + ": " + ly + ". <b>Cấp CPU cho " + ten(run) + "</b>" +
          (alg === "rr" ? " tối đa " + Math.min(q, run.con) + " đơn vị." : "."),
          hoi: ung.length > 1 ? { cau: "t = " + t + ": " + TEN[alg] + " cấp CPU cho ai?", luaChon: ung.map(function (x) { return ten(x) + " (còn " + x.con + ")"; }), dung: chon, lyDo: ly.charAt(0).toUpperCase() + ly.slice(1) + "." } : null });
      }
      if (soXong < P.length) { if (run) { run.con--; lat++; } t++; }
    }

    var kq = P.map(function (p) {
      var w = p.cho.reduce(function (s, c) { return s + c[1] - c[0]; }, 0);
      return { den: p.den, dau: p.dau, xong: p.xong, cho: p.cho, r: p.dau - p.den, w: w, t: p.xong - p.den };
    });
    function tb3(c) { return kq.reduce(function (s, x) { return s + x[c]; }, 0) / kq.length; }
    var tbinh = { r: tb3("r"), w: tb3("w"), t: tb3("t") };
    var cc = t;
    buoc.push({ t: cc, pha: "kq", kq: 1, html: "<b>Response (r)</b> = lúc được cấp CPU lần đầu − lúc đến." });
    buoc.push({ t: cc, pha: "kq", kq: 2, html: "<b>Waiting (w)</b> = cộng các đoạn nét đứt màu cam, tức thời gian nằm trong Ready. Thời gian làm I/O và chờ I/O không tính." });
    buoc.push({ t: cc, pha: "kq", kq: 3, html: "<b>Turnaround (t)</b> = lúc kết thúc (×) − lúc đến. Xong bài." });
    doan.cpu.sort(function (a, b) { return a.a - b.a; });
    return { buoc: buoc, doan: doan, anh: anh, het: cc, ketQua: kq, tb: tbinh, io: io, tenIO: o.tenIO, ds: ds, alg: alg, q: q };
  }
  OSV.dieuPhoi = { TEN: TEN, chay: chay };
})(globalThis.OSV = globalThis.OSV || {});
