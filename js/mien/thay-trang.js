// THAY TRANG: FIFO, LRU, CLOCK, OPTIMAL
// Quy ước theo bài của thầy:
//  - Cột có lỗi trang mới ghi lại các frame và khoanh trang mới, cột trúng (hit) chỉ gạch dọc.
//  - Số mũ: OPTIMAL ghi lượt dùng lại kế tiếp (tìm Max).
//  - LRU không ghi số mũ: đếm ngược các trang khác nhau, đủ bằng số frame thì trang cuối cùng đếm tới bị thay.
//  - CLOCK: trang vừa nạp có bit = 0, chỉ khi được dùng lại bit mới lên 1 (đúng như file demo của thầy).
//    Nhiều sách nạp trang với bit = 1, bật bằng tùy chọn bitNap = 1.
//  - OPTIMAL: nhiều trang cùng "không dùng nữa" thì thay frame có số nhỏ nhất.
(function (OSV) {
  var VC = Infinity;

  function chay(alg, chuoi, soFrame, tuyChon) {
    tuyChon = tuyChon || {};
    var bitNap = tuyChon.bitNap ? 1 : 0;
    var fr = [], vao = [], cuoi = [], bit = [], kim = 0, loi = 0, thay = 0, cot = [], buoc = [];
    for (var f = 0; f < soFrame; f++) { fr.push(null); vao.push(-1); cuoi.push(-1); bit.push(0); }

    function keTiep(trang, i) {
      for (var k = i + 1; k < chuoi.length; k++) if (chuoi[k] === trang) return k;
      return VC;
    }
    function soKe(k) { return k === VC ? "∞" : k + 1; }
    function chup(i, them) {
      return Object.assign({
        i: i, fr: fr.slice(), vao: vao.slice(), cuoi: cuoi.slice(), bit: bit.slice(), kim: kim,
        ke: fr.map(function (p) { return p === null ? null : keTiep(p, i); }),
        soCot: cot.length, loi: loi, nanNhan: -1, moi: -1, trung: -1
      }, them);
    }
    function nap(f, i) {
      fr[f] = chuoi[i]; vao[f] = i; cuoi[f] = i; bit[f] = bitNap;
      if (alg === "clock") kim = (f + 1) % soFrame;
    }
    function ghiCot(o) {
      cot.push(Object.assign({ fr: fr.slice(), bit: bit.slice(), kim: kim, cuoi: cuoi.slice(), moi: -1, trung: -1, ke: fr.map(function (p) { return p === null ? null : keTiep(p, cot.length); }) }, o));
    }

    chuoi.forEach(function (trang, i) {
      var co = fr.indexOf(trang), so = i + 1;
      if (i === 0 && tuyChon.napSan) {
        nap(0, 0);
        ghiCot({ loi: false, thay: false, napSan: true, moi: 0 });
        buoc.push(chup(i, { moi: 0, html: "Trang <b>" + trang + "</b> đã được nạp sẵn lên frame trước khi chạy (đề cho), nên <b>không tính lỗi trang</b>." }));
        return;
      }
      if (co >= 0) {
        cuoi[co] = i; bit[co] = 1;
        ghiCot({ loi: false, thay: false, trung: co });
        buoc.push(chup(i, { trung: co, html: "Lượt " + so + " cần trang <b>" + trang + "</b>: đã có ở frame " + (co + 1) + " nên <b>trúng</b>, gạch dọc cột này." +
          (alg === "lru" ? " Các frame giữ nguyên." : "") +
          (alg === "opt" ? " Sửa số mũ của trang " + trang + " thành " + soKe(keTiep(trang, i)) + "." : "") +
          (alg === "clock" ? " Bật bit của frame " + (co + 1) + " lên 1, kim đứng yên." : "") +
          (alg === "fifo" ? " FIFO không quan tâm việc dùng lại, thứ tự vào giữ nguyên." : "") }));
        return;
      }
      loi++;
      var trong = fr.indexOf(null);
      if (trong >= 0) {
        nap(trong, i);
        ghiCot({ loi: true, thay: false, moi: trong });
        buoc.push(chup(i, { moi: trong, html: "Lượt " + so + " cần trang <b>" + trang + "</b>: chưa có nên <b>lỗi trang</b>. Còn frame trống, nạp vào frame " + (trong + 1) + " và khoanh lại." +
          (alg === "opt" ? " Số mũ " + soKe(keTiep(trang, i)) + ": " + (keTiep(trang, i) === VC ? "về sau không dùng nữa." : "lượt kế tiếp dùng lại trang này.") : "") +
          (alg === "clock" ? " Bit của nó là " + bitNap + ", kim chuyển sang frame " + (kim + 1) + "." : "") }));
        return;
      }

      // Hết frame trống: chọn nạn nhân
      var nan = 0, k, viSao, moc = null, dem = null;
      var truoc = fr.slice();
      buoc.push(chup(i, { canThay: true, html: "Lượt " + so + " cần trang <b>" + trang + "</b>: chưa có nên <b>lỗi trang</b>, mà các frame đã đầy. Phải chọn một trang để đẩy ra." }));
      if (alg === "fifo") {
        for (k = 1; k < soFrame; k++) if (vao[k] < vao[nan]) nan = k;
        viSao = "trang " + fr[nan] + " vào sớm nhất (lượt " + (vao[nan] + 1) + ")";
      } else if (alg === "lru") {
        for (k = 1; k < soFrame; k++) if (cuoi[k] < cuoi[nan]) nan = k;
        moc = cuoi[nan] + 1;
        // dem: các lượt đã đi qua khi đếm ngược, so = 0 là trang trùng nên bỏ qua
        dem = [];
        for (var thayRoi = [], j = i - 1; thayRoi.length < soFrame; j--) {
          if (thayRoi.indexOf(chuoi[j]) < 0) thayRoi.push(chuoi[j]), dem.push({ i: j, so: thayRoi.length });
          else dem.push({ i: j, so: 0 });
        }
        viSao = "đếm ngược từ lượt " + (so - 1) + " được " + soFrame + " trang khác nhau (" + thayRoi.join(", ") + (dem.length > soFrame ? "; gặp trùng thì bỏ qua" : "") + "), trang cuối cùng đếm tới là " + fr[nan];
      } else if (alg === "opt") {
        var ke = fr.map(function (p) { return keTiep(p, i); });
        for (k = 1; k < soFrame; k++) if (ke[k] > ke[nan]) nan = k;
        moc = soKe(ke[nan]);
        viSao = "Max = " + moc + ", " + (ke[nan] === VC ? "trang " + fr[nan] + " về sau không dùng nữa" : "trang " + fr[nan] + " lâu nhất nữa mới dùng lại (lượt " + moc + ")");
      } else {
        while (bit[kim]) {
          var qua = kim;
          bit[kim] = 0; kim = (kim + 1) % soFrame;
          buoc.push(chup(i, { canThay: true, xoaBit: qua, html: "Kim chỉ frame " + (qua + 1) + " (trang " + fr[qua] + ") có bit = 1: cho cơ hội thứ hai, <b>hạ bit về 0</b> rồi quay kim sang frame " + (kim + 1) + "." }));
        }
        nan = kim;
        viSao = "kim chỉ frame " + (nan + 1) + " (trang " + fr[nan] + ") có bit = 0";
      }
      thay++;
      var bo = fr[nan];
      nap(nan, i);
      ghiCot({ loi: true, thay: true, moi: nan, bo: bo, moc: moc });
      buoc.push(chup(i, {
        moi: nan, nanNhan: nan, bo: bo, dem: dem,
        hoi: { cau: "Cần nạp trang " + trang + ", trang nào bị đẩy ra?", luaChon: truoc.map(function (p, f) { return "Trang " + p + " (frame " + (f + 1) + ")"; }), dung: nan, lyDo: viSao.charAt(0).toUpperCase() + viSao.slice(1) + "." },
        html: "Đẩy trang <b>" + bo + "</b> vì " + viSao + ". Nạp trang <b>" + trang + "</b> vào frame " + (nan + 1) + "." + (alg === "clock" ? " Kim chuyển sang frame " + (kim + 1) + "." : "")
      }));
    });
    var n = chuoi.length;
    buoc.push(chup(n - 1, { xong: true, html: "Xong: đếm các cột không gạch được <b>" + loi + " PF</b> (lỗi trang) trên " + n + " lượt" + (tuyChon.napSan ? " (không tính trang đầu nạp sẵn)" : "") + ", trong đó " + thay + " lần phải thay trang." }));
    return { buoc: buoc, ketQua: { cot: cot, loi: loi, thay: thay }, chuoi: chuoi, soFrame: soFrame, alg: alg };
  }

  // Viết chuỗi CPU-I/O từ kết quả thay trang: lỗi trang = 1 lần I/O (swap), mỗi trang = 1 lần CPU.
  // Các lần CPU liền nhau (trúng liên tiếp) được cộng dồn.
  function vietChuoi(ketQua, o) {
    var chuoi = [], buoc = [];
    ketQua.cot.forEach(function (c, i) {
      var io = 0;
      if (c.loi) io = o.swap * (c.thay && o.swapHaiChieu ? 2 : 1);
      if (io && chuoi.length) chuoi.push(io, o.cpu);
      else if (chuoi.length) chuoi[chuoi.length - 1] += o.cpu;
      else { if (io) chuoi.ioDau = io; chuoi.push(o.cpu); }
      buoc.push({ i: i, io: io, chuoi: chuoi.slice() });
    });
    return { chuoi: chuoi, buoc: buoc, ioDau: chuoi.ioDau || 0 };
  }

  OSV.thayTrang = { TEN: { fifo: "FIFO", lru: "LRU", clock: "CLOCK", opt: "OPTIMAL" }, chay: chay, vietChuoi: vietChuoi };
})(globalThis.OSV = globalThis.OSV || {});
