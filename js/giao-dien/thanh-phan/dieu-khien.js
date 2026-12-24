// THANH ĐIỀU KHIỂN: nút, thanh kéo, tốc độ và phím tắt cho một trình phát. Trang học và trang So sánh dùng chung.
//   o.khiDoi()  vẽ lại khi sang bước khác     o.veLai()  vẽ lại khi đổi cỡ cửa sổ
//   o.chan(d)   xem trinh-phat.js             o.nhan     true thì có ô ghi đang ở nhịp nào
(function (OSV) {
  function nut(lop, ten, trong) { return '<button type="button" class="nut ' + lop + '"' + (trong ? ' title="' + ten + '" aria-label="' + ten + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + trong + '"/></svg>' : ">" + ten) + "</button>"; }

  OSV.dieuKhien = function (goc, o) {
    goc.classList.add("trinh-phat");
    goc.innerHTML = nut("nut-dau", "Về đầu", "M6 5v14M19 5l-9 7 9 7z") + nut("nut-lui", "◀ Lùi") + nut("nut-chinh nut-phat", "▶ Phát") + nut("nut-tien", "Tiến ▶") + nut("nut-cuoi", "Đến cuối", "M18 5v14M5 5l9 7-9 7z") +
      (o.nhan ? '<span class="so-buoc" aria-live="polite"></span>' : "") + '<input class="tien-do" type="range" min="0" value="0" aria-label="Tiến độ">' +
      '<div class="toc-do"><label for="toc-do-nut">Tốc độ</label><div id="toc-do"></div></div>';
    function q(lop) { return goc.querySelector("." + lop); }
    var keo = q("tien-do"), tocDo = OSV.dropdown(goc.querySelector("#toc-do"), { nhan: "Tốc độ", ds: [[2600, "Chậm"], [1500, "Vừa"], [700, "Nhanh"]], gia: 1500, khiChon: function () {} });

    var may = OSV.trinhPhat({
      tocDo: tocDo.gia, chan: o.chan, khiTrangThai: hienNut,
      khiDoi: function () { hienViTri(); o.khiDoi(); }
    });
    function hienNut() { q("nut-phat").textContent = may && may.dangPhat ? "❚❚ Tạm dừng" : may && may.so && may.oCuoi() ? "↻ Xem lại" : "▶ Phát"; }
    function hienViTri() { keo.value = may.vt; hienNut(); }
    function di(d) { may.dung(); may.toi(d); }

    q("nut-dau").onclick = function () { di(0); };
    q("nut-lui").onclick = function () { di(may.vt - 1); };
    q("nut-tien").onclick = function () { di(may.vt + 1); };
    q("nut-cuoi").onclick = function () { di(may.so - 1); };
    q("nut-phat").onclick = may.batTat;
    keo.oninput = function () { may.dung(); may.dat(+keo.value); };
    document.addEventListener("keydown", function (e) {
      if (e.defaultPrevented || !goc.getClientRects().length || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.closest("input:not([type=range]):not([type=checkbox]), textarea, .dropdown")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); di(may.vt + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); di(may.vt - 1); }
      else if (e.key === " " && !e.target.closest("button, a, input")) { e.preventDefault(); may.batTat(); }
    });
    var cho; window.addEventListener("resize", function () { clearTimeout(cho); cho = setTimeout(function () { if (may.so && goc.getClientRects().length) o.veLai(); }, 120); });

    return {
      may: may, hien: hienViTri,
      nap: function (so) { keo.max = Math.max(0, so - 1); may.nap(so); if (so) may.dat(0); },
      ghiNhan: function (s) { q("so-buoc").textContent = s; },
      focusTien: function () { q("nut-tien").focus({ preventScroll: true }); }
    };
  };
})(globalThis.OSV = globalThis.OSV || {});
