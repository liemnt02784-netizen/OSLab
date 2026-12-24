// MÀN HÌNH thay trang
(function (OSV) {
  var N = OSV.oNhap;
  function $(id) { return document.getElementById(id); }
  function chuGiai(alg, f) {
    var rieng = {
      opt: "<span>Số mũ: lượt dùng lại kế tiếp, ∞ là không dùng nữa</span>",
      lru: '<span><em class="dem chot">' + f + "</em>hàng Đếm: đếm ngược đủ " + f + " trang khác nhau, trang cuối bị thay, – là trùng</span>",
      clock: "<span><u>0</u> bit đang được kim chỉ</span>"
    };
    return '<div class="chu-giai"><span><i class="k"></i>trang mới nạp (lỗi trang)</span><span><i class="g"></i>đường xanh: trúng, không lỗi trang</span>' + (rieng[alg] || "") + "</div>";
  }
  OSV.manHinh["thay-trang"] = {
    form: function (S) {
      return '<div class="dong">' + N.nhom("Chuỗi tham chiếu trang", "f-chuoi", N.oChu("f-chuoi", S.chuoi)) + N.nhom("Số frame", "f-frame", N.oChu("f-frame", S.frame, "ngan")) + '</div><div class="dong">' + N.cong("f-nap", S.napSan, "Trang đầu đã nạp sẵn (không tính lỗi)") +
        (S.alg === "clock" ? N.cong("f-bit", S.bitNap, "Nạp trang mới với bit = 1 (cách của nhiều sách, thầy dùng bit = 0)") : "") + "</div>";
    },
    doc: function (S) { S.chuoi = $("f-chuoi").value; S.frame = $("f-frame").value; S.napSan = $("f-nap").checked; if ($("f-bit")) S.bitNap = $("f-bit").checked; },
    ve: function (r, b, rong, gon) { return chuGiai(r.alg, r.kq.soFrame) + OSV.ve.thayTrang(r.kq, b, gon === "nho" && rong); }
  };
})(globalThis.OSV = globalThis.OSV || {});
