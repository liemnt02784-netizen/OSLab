// THANH BÊN của trang học: mỗi bài một nhóm có hình, bên dưới là các thuật toán
(function (OSV) {
  OSV.thanhBen = function (nav, nut, khiChon) {
    function mo(m) { nav.classList.toggle("mo", m); nut.setAttribute("aria-expanded", m); }
    nut.onclick = function () { mo(!nav.classList.contains("mo")); };
    nav.addEventListener("click", function (e) {
      var a = e.target.closest("[data-alg]"); if (!a) return;
      mo(false);
      if (!(e.metaKey || e.ctrlKey || e.shiftKey) && khiChon(a.dataset.tt, a.dataset.alg)) e.preventDefault();
    });
    return {
      ve: function (tt, alg) {
        nav.innerHTML = OSV.danhMuc.ds.map(function (b) {
          return '<div class="nhom-ben"><h3>' + OSV.hinhNhom(b.id) + b.ngan + "</h3>" + b.algs.map(function (a) {
            var chon = b.id === tt && a[0] === alg;
            return '<a href="hoc.html?tt=' + b.id + "&alg=" + a[0] + '" data-tt="' + b.id + '" data-alg="' + a[0] + '"' + (chon ? ' class="dang-chon" aria-current="page"' : "") + ">" + a[1] + "</a>";
          }).join("") + "</div>";
        }).join("");
      },
      // cuộn trong thanh bên tới bài đang chọn, không cuộn cả trang
      cuonToi: function () { var a = nav.querySelector(".dang-chon"); if (a) nav.scrollTop = Math.max(0, a.offsetTop - nav.clientHeight / 2); }
    };
  };
})(globalThis.OSV = globalThis.OSV || {});
