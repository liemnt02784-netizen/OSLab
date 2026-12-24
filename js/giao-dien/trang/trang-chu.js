// TRANG CHỦ: lưới thuật toán theo chủ đề, ô tìm kiếm và nút lọc
(function (OSV) {
  var MOTA = OSV.moTa, DS = OSV.danhMuc.ds;
  var SO_BAI = 3, chon = "", khung = document.getElementById("danh-sach-nhom"), loc = document.getElementById("loc-nhom"), tim = document.getElementById("tim");
  function boDau(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase(); }

  function ve() {
    var k = boDau(tim.value.trim()), tong = 0;
    khung.innerHTML = DS.map(function (b) {
      if (chon && chon !== b.id) return "";
      var muc = b.algs.filter(function (a) { return !k || boDau(a[1] + " " + b.ten + " " + b.ngan + " " + MOTA[b.id][1][a[0]]).indexOf(k) >= 0; });
      if (!muc.length) return "";
      tong += muc.length;
      var hien = !chon && !k ? muc.slice(0, SO_BAI) : muc;
      return '<section class="chu-de"><div class="chu-de-dau"><h2>' + b.ngan + "</h2><p>" + MOTA[b.id][0] + "</p>" +
        (hien.length < muc.length ? '<button type="button" class="nut nut-nho" data-nhom="' + b.id + '">Xem cả ' + muc.length + " bài</button>" : "") + '</div><div class="luoi-the">' +
        hien.map(function (a) {
          return '<a class="the-thuat-toan" href="hoc.html?tt=' + b.id + "&alg=" + a[0] + '"><div class="hinh-the">' + OSV.hinhThe(b.id, a[0]) + "</div><h3>" + a[1] + "</h3><p>" + MOTA[b.id][1][a[0]] + '</p><div class="nhan-the"><span class="huy-hieu">' + b.tuan + '</span><span class="vao-hoc">Học ngay <i>→</i></span></div></a>';
        }).join("") + "</div></section>";
    }).join("");
    document.getElementById("khong-thay").hidden = tong > 0;
    loc.innerHTML = [["", "Tất cả", DS.reduce(function (s, b) { return s + b.algs.length; }, 0)]].concat(DS.map(function (b) { return [b.id, b.ngan, b.algs.length]; })).map(function (n) {
      return '<button type="button" data-nhom="' + n[0] + '" aria-pressed="' + (n[0] === chon) + '">' + n[1] + " <small>" + n[2] + "</small></button>";
    }).join("");
  }
  function bam(e) { var n = e.target.closest("button[data-nhom]"); if (!n) return; chon = n.dataset.nhom; ve(); window.scrollTo(0, 0); }
  loc.addEventListener("click", bam); khung.addEventListener("click", bam);
  tim.addEventListener("input", function () { chon = ""; ve(); });
  document.getElementById("chan-nhom").innerHTML = DS.map(function (b) { return '<li><a href="hoc.html?tt=' + b.id + '">' + b.ngan + "</a></li>"; }).join("");
  OSV.huongDan(document.getElementById("nut-huong-dan"), { lay: function () { return OSV.noiDungHuongDan.trangChu(chon); } });
  ve();
})(globalThis.OSV = globalThis.OSV || {});
