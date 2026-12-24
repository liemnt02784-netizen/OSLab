// LẬP LỊCH ĐĨA: FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK (lên / xuống)
(function (OSV) {
  var TEN = { fcfs: "FCFS", sstf: "SSTF", scan: "SCAN", cscan: "C-SCAN", look: "LOOK", clook: "C-LOOK" };

  function chay(alg, o) {               // o: { dau, yeuCau, max, huong: "len" | "xuong", tinhNhay }
    var dau = o.dau, len = o.huong !== "xuong", bien = len ? o.max : 0, bienKia = len ? 0 : o.max;
    var diem = [];                      // { c, loai: "yc" | "bien" | "nhay", lyDo }
    function them(ds, loai, lyDo) { ds.forEach(function (c) { diem.push({ c: c, loai: loai, lyDo: lyDo }); }); }

    if (alg === "fcfs") them(o.yeuCau, "yc", "đến lượt theo thứ tự yêu cầu");
    else if (alg === "sstf") {
      var con = o.yeuCau.slice(), ht = dau;
      while (con.length) {
        var g = 0;
        for (var k = 1; k < con.length; k++) if (Math.abs(con[k] - ht) < Math.abs(con[g] - ht)) g = k;
        diem.push({ c: con[g], loai: "yc", lyDo: "gần đầu đọc nhất (cách " + Math.abs(con[g] - ht) + ")", ung: con.slice() });
        ht = con[g]; con.splice(g, 1);
      }
    } else {
      var tang = o.yeuCau.slice().sort(function (a, b) { return a - b; });
      var truoc = tang.filter(function (c) { return len ? c >= dau : c <= dau; });
      var sau = tang.filter(function (c) { return len ? c < dau : c > dau; });
      if (!len) truoc.reverse();
      var chieu = len ? "lên" : "xuống";
      them(truoc, "yc", "gặp trên đường đi " + chieu);
      var cuoi = truoc.length ? truoc[truoc.length - 1] : dau;
      if (sau.length) {
        if ((alg === "scan" || alg === "cscan") && cuoi !== bien) them([bien], "bien", "đi tới tận biên " + bien);
        if (alg === "scan" || alg === "look") {
          if (len) sau.reverse();       // quay đầu: gặp cái gần nhất trước
          them(sau, "yc", "gặp khi quay đầu đi " + (len ? "xuống" : "lên"));
        } else {
          if (!len) sau.reverse();      // C-: nhảy về đầu kia rồi đi tiếp CÙNG chiều
          if (alg === "cscan") {
            them([bienKia], "nhay", "nhảy về biên bên kia " + bienKia);
            if (sau[0] === bienKia) { diem[diem.length - 1].laYc = true; sau.shift(); }
            them(sau, "yc", "tiếp tục đi " + chieu);
          } else {
            them(sau, "yc", "tiếp tục đi " + chieu);
            var dNhay = diem[diem.length - sau.length];
            dNhay.loai = "nhay"; dNhay.laYc = true; dNhay.lyDo = "nhảy thẳng về yêu cầu xa nhất phía bên kia";
          }
        }
      }
    }

    var tong = 0, vt = dau, buoc = [], tinhNhay = o.tinhNhay !== false;
    diem.forEach(function (d) {
      d.tu = vt; d.kc = Math.abs(d.c - vt); d.tinh = d.loai !== "nhay" || tinhNhay;
      if (d.tinh) tong += d.kc;
      d.tong = tong; vt = d.c;
    });
    var conLai = o.yeuCau.slice();
    buoc.push({ n: 0, tong: 0, html: "Đầu đọc đang ở cylinder <b>" + dau + "</b>. Đánh dấu các yêu cầu lên trục 0…" + o.max + "." });
    diem.forEach(function (d, i) {
      var hoi = null, duyNhat = conLai.filter(function (c, k) { return conLai.indexOf(c) === k; });
      var ung = duyNhat.filter(function (c) { return c !== d.c; }).sort(function (a, b) { return Math.abs(a - d.tu) - Math.abs(b - d.tu); }).slice(0, 3);
      if (d.loai === "bien" || (duyNhat.length && ung.length)) {
        var lc = ung.concat(d.c).sort(function (a, b) { return a - b; });
        if (lc.length > 1) hoi = { cau: "Từ cylinder " + d.tu + ", " + TEN[alg] + " đi tới đâu tiếp theo?", luaChon: lc.map(String), dung: lc.indexOf(d.c), lyDo: d.c + ": " + d.lyDo + "." };
      }
      if (d.loai === "yc" || d.laYc) { var x = conLai.indexOf(d.c); if (x >= 0) conLai.splice(x, 1); }
      buoc.push({ n: i + 1, tong: d.tong, hoi: hoi, html: "Từ " + d.tu + (d.loai === "nhay" ? " nhảy tới " : " đi tới ") + "<b>" + d.c + "</b>: " + d.lyDo + ". Dịch |" + d.c + " − " + d.tu + "| = " + d.kc +
        (d.tinh ? ", tổng <b>" + d.tong + "</b>." : ", <b>không cộng</b> quãng nhảy (theo tùy chọn).") });
    });
    var phep = diem.filter(function (d) { return d.tinh; }).map(function (d) { return d.kc; }).join(" + ") || "0";
    buoc.push({ n: diem.length, tong: tong, xong: true, html: "Xong. Tổng số bước dịch chuyển = " + phep + " = <b>" + tong + "</b>." });
    return { buoc: buoc, ketQua: { diem: diem, tong: tong } };
  }
  OSV.dia = { TEN: TEN, chay: chay };
})(globalThis.OSV = globalThis.OSV || {});
