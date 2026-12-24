// GIẢI ĐỀ: nhận đề người dùng nhập (S), kiểm tra, gọi thuật toán ở lớp miền, trả về kết quả để vẽ.
// Không biết gì về HTML của trang. Mỗi kết quả luôn có `buoc`; bốn mục đầu còn có phần để đi cùng nhịp khi so sánh:
//   moc(b): bước b thuộc nhịp nào, tenMoc(m): tên nhịp, ket: các con số đem so (nhỏ hơn là tốt hơn)
(function (OSV) {
  var docDay = OSV.so.docDay, docSo = OSV.so.docSo, TT = OSV.thayTrang, DP = OSV.dieuPhoi;

  function capPhat(S) {
    var vung = docDay(S.vung, "Vùng nhớ", { min: 1, max: 10 }), tt = docDay(S.tt, "Tiến trình", { min: 1, max: 10 });
    var kq = OSV.capPhat.chay(S.alg, vung, tt), treo = kq.ketQua.treo;
    return {
      buoc: kq.buoc, vung: vung, tt: tt, ketQua: kq.ketQua,
      moc: function (b) { return b.xong ? tt.length : b.p; },
      tenMoc: function (m) { return m < 0 ? "Bắt đầu" : m < tt.length ? "Tiến trình P" + (m + 1) : "Xong"; },
      ket: [{ ten: "Tiến trình bị treo", v: treo.length, chu: treo.join(", ") || "không có" }]
    };
  }

  function thayTrang(S) {
    var chuoi = docDay(S.chuoi, "Chuỗi tham chiếu", { max: 40, tran: 999 }), f = docSo(S.frame, "Số frame", 1, 8);
    var kq = TT.chay(S.alg, chuoi, f, { napSan: S.napSan, bitNap: S.bitNap });
    return {
      buoc: kq.buoc, alg: S.alg, kq: kq,
      moc: function (b) { return b.xong ? chuoi.length : b.i; },
      tenMoc: function (m) { return m < chuoi.length ? "Lượt " + (m + 1) + "/" + chuoi.length : "Xong"; },
      ket: [{ ten: "Lỗi trang", v: kq.ketQua.loi, chu: kq.ketQua.loi + " PF" }]
    };
  }

  function dia(S) {
    var max = docSo(S.max, "Cylinder cuối", 1, 99999), dau = docSo(S.dau, "Đầu đọc", 0, max), yc = docDay(S.yc, "Yêu cầu", { max: 25 });
    yc.forEach(function (c) { if (c > max) throw new Error("Yêu cầu " + c + " vượt quá cylinder cuối " + max + "."); });
    var kq = OSV.dia.chay(S.alg, { dau: dau, yeuCau: yc, max: max, huong: S.huong, tinhNhay: S.nhay });
    return {
      buoc: kq.buoc, alg: S.alg, kq: kq, de: { dau: dau, yeuCau: yc, max: max },
      moc: function (b) { return b.n; },
      tenMoc: function (m) { return m ? "Lần đi thứ " + m : "Bắt đầu"; },
      ket: [{ ten: "Tổng quãng dịch chuyển", v: kq.ketQua.tong, chu: String(kq.ketQua.tong) }]
    };
  }

  // ---------- điều phối ----------
  function docTienTrinh(S, coIO) {
    return S.ds.map(function (d, i) {
      var ten = "P" + (i + 1), c = docDay(d[1], ten + (coIO ? " chuỗi CPU – I/O" : " cần CPU"), { min: 1, max: coIO ? 41 : 1, tran: 300 });
      return { den: docSo(d[0], ten + " đến lúc", 0, 500), chuoi: c };
    });
  }
  // Tiến trình nào dùng thiết bị I/O nào
  function chiaThietBi(kieu, n) {
    var io = [], i; for (i = 0; i < n; i++) io.push(kieu === "chung" ? 0 : kieu === "ban" ? (i ? 1 : 0) : i);
    return { io: io, tenIO: kieu === "ban" ? ["I/O X", "I/O Y"] : kieu === "chung" ? ["I/O"] : null };
  }
  function ketQuaDieuPhoi(kq, ghi) {
    return {
      buoc: kq.buoc, kq: kq, ghi: ghi, theoGio: kq.het,
      moc: function (b) { return b.t; }, tenMoc: function (m) { return "t = " + m; },
      ket: [["r", "Response"], ["w", "Waiting"], ["t", "Turnaround"]].map(function (c) { return { ten: c[1] + " (" + c[0] + ") trung bình", v: kq.tb[c[0]], chu: OSV.so.lamTron(kq.tb[c[0]]) }; })
    };
  }
  function cpu(S) { return ketQuaDieuPhoi(DP.chay(S.alg, docTienTrinh(S, false), { q: docSo(S.q, "Quantum", 1, 300) })); }
  function cpuIO(S) {
    var ds = docTienTrinh(S, true), q = docSo(S.q, "Quantum", 1, 300);
    return ketQuaDieuPhoi(DP.chay(S.alg, ds, Object.assign({ q: q }, chiaThietBi(S.th, ds.length))), S.ghi);
  }

  // ---------- bài tổng hợp: thay trang → chuỗi CPU – I/O → điều phối ----------
  function tongHop(S) {
    var ds = S.ds.map(function (d, i) { return { ref: docDay(d[0], "P" + (i + 1), { max: 30, tran: 999 }), f: docSo(d[1], "P" + (i + 1) + " số frame", 1, 8) }; });
    var o = { swap: docSo(S.swap, "Swap", 1, 50), cpu: docSo(S.cpu, "CPU", 1, 50), swapHaiChieu: S.hai }, q = docSo(S.q, "Quantum", 1, 300), p = +S.p;
    var bang = ds.map(function (d) { return TT.chay(S.tt, d.ref, d.f, { napSan: true }); });
    var chuoi = bang.map(function (k) { return TT.vietChuoi(k.ketQua, o); });
    var r = { yeuCau: S.alg, tenTT: TT.TEN[S.tt], p: p, de: ds[p], bang: bang[p], chuoi: chuoi, cpu: o.cpu };
    if (S.alg === "1") r.buoc = bang[p].buoc;
    else if (S.alg === "2") r.buoc = buocVietChuoi(r, o);
    else { r.kq = DP.chay(S.dp, chuoi.map(function (c) { return { den: 0, chuoi: c.chuoi }; }), { q: q }); r.buoc = r.kq.buoc; }
    return r;
  }
  function buocVietChuoi(r, o) {
    var P = "P" + (r.p + 1), ch = r.chuoi[r.p];
    var B = [{ i: -1, chuoi: [], html: "Dựa vào bảng thay trang của " + P + ": mỗi lượt cần <b>CPU " + o.cpu + "</b> để thực thi trang. Lượt nào lỗi trang thì trước đó phải tốn <b>I/O " + o.swap + "</b> để swap." }];
    ch.buoc.forEach(function (x, i) {
      var c = r.bang.ketQua.cot[i], t = r.de.ref[i], cs = x.chuoi, cuoi = cs[cs.length - 1], ht;
      if (c.napSan) ht = "Lượt 1, trang " + t + " đã nạp sẵn: không swap, chỉ cần CPU " + o.cpu + ".";
      else if (c.loi) ht = "Lượt " + (i + 1) + ", trang " + t + " <b>lỗi trang</b>" + (c.thay && o.swapHaiChieu ? " và phải thay trang (swap-out + swap-in)" : "") + ": thêm <b>I/O " + x.io + "</b>, rồi <b>CPU " + o.cpu + "</b>.";
      else ht = "Lượt " + (i + 1) + ", trang " + t + " <b>trúng</b>: không có I/O, cộng dồn vào lần CPU trước: " + (cuoi - o.cpu) + " + " + o.cpu + " = <b>" + cuoi + "</b>.";
      B.push({ i: i, chuoi: cs, cuoi: c.loi ? 2 : 1, html: ht, hoi: i ? { cau: "Lượt " + (i + 1) + " cần trang " + t + ". Chuỗi thay đổi thế nào?", luaChon: ["Thêm I/O rồi CPU", "Cộng dồn vào CPU trước"], dung: c.loi ? 0 : 1, lyDo: c.loi ? "Lỗi trang nên phải swap trước khi chạy." : "Trang đã có trong frame nên CPU chạy tiếp luôn." } : null });
    });
    B.push({ i: r.de.ref.length, chuoi: ch.chuoi, cuoi: 0, html: "Chuỗi yêu cầu CPU – I/O của <b>" + P + "</b>: " + ch.chuoi.join(" – ") + "." });
    return B;
  }

  var GIAI = { "cap-phat": capPhat, "thay-trang": thayTrang, dia: dia, cpu: cpu, "cpu-io": cpuIO, "tong-hop": tongHop };
  OSV.giai = function (id, S) { return GIAI[id](S); };
})(globalThis.OSV = globalThis.OSV || {});
