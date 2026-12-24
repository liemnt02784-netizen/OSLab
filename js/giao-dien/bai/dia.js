// MÀN HÌNH lập lịch đĩa
(function (OSV) {
  var N = OSV.oNhap;
  function $(id) { return document.getElementById(id); }
  function motChieu(alg) { return alg === "cscan" || alg === "clook"; }
  function chuGiai(r) {
    function co(huong) { return r.kq.ketQua.diem.some(function (d) { return d.loai !== "nhay" && (d.c - d.tu) * huong > 0; }); }
    return '<div class="chu-giai">' + (co(1) ? "<span><i></i>đi lên</span>" : "") + (co(-1) ? '<span><i class="x"></i>đi xuống</span>' : "") + (motChieu(r.alg) ? '<span><i class="d"></i>nhảy về đầu bên kia</span>' : "") + "<span>Số trên đoạn: quãng dịch chuyển</span></div>";
  }
  OSV.manHinh.dia = {
    form: function (S) {
      var coHuong = S.alg !== "fcfs" && S.alg !== "sstf";
      return '<div class="dong">' + N.nhom("Chuỗi yêu cầu (cylinder)", "f-yc", N.oChu("f-yc", S.yc)) + N.nhom("Đầu đọc", "f-dau", N.oChu("f-dau", S.dau, "ngan")) + N.nhom("Cylinder cuối", "f-max", N.oChu("f-max", S.max, "ngan")) +
        (coHuong ? N.nhomChon("Hướng đi đầu tiên", "huong", [["len", "Lên (up)"], ["xuong", "Xuống (down)"]], S.huong) : "") + "</div>" +
        (motChieu(S.alg) ? '<div class="dong">' + N.cong("f-nhay", S.nhay, "Cộng cả quãng nhảy về đầu bên kia") + "</div>" : "");
    },
    doc: function (S) { S.yc = $("f-yc").value; S.dau = $("f-dau").value; S.max = $("f-max").value; if ($("f-nhay")) S.nhay = $("f-nhay").checked; },
    ve: function (r, b, rong, gon) { return chuGiai(r) + OSV.ve.dia(r.kq, r.de, b, gon && rong, gon === "nho"); }
  };
})(globalThis.OSV = globalThis.OSV || {});
