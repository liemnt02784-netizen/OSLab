// HƯỚNG DẪN SỬ DỤNG: làm mờ trang, chiếu sáng lần lượt từng chỗ, cạnh đó có thẻ giải thích.
// Mở bằng nút "? Hướng dẫn" trên header, tự mở một lần ở lần đầu vào web.
//   o.lay()   nội dung theo danh mục đang mở, xem noi-dung/huong-dan.js
//   o.khiMo() (tùy chọn) dọn trang trước khi bắt đầu, ví dụ dừng phát
(function (OSV) {
  var KHOA = "oslab-da-xem-huong-dan";

  OSV.huongDan = function (nut, o) {
    var ds = [], vt = 0, nen = null, den, the;

    function tao(lop) { var e = document.createElement("div"); e.className = lop; document.body.appendChild(e); return e; }
    // "#a, #b": lấy chỗ đầu tiên đang hiện trên trang
    function tim(chon) { return [].filter.call(document.querySelectorAll(chon), function (e) { return e.getClientRects().length; })[0] || null; }

    function batDau() {
      if (nen) return;
      if (o.khiMo) o.khiMo();
      var n = o.lay();
      ds = [{ ten: n.ten, loi: n.loi, hinh: OSV.hinhNhom(n.id) }].concat(n.muc.filter(function (m) { return tim(m[2]); }).map(function (m) { return { ten: m[0], loi: m[1], chon: m[2] }; }));
      nen = tao("hd-nen"); den = tao("hd-den"); the = tao("hd-the");
      the.setAttribute("role", "dialog"); the.setAttribute("aria-modal", "true"); the.setAttribute("aria-labelledby", "hd-ten");
      nen.onclick = ketThuc;
      window.addEventListener("resize", datCho); window.addEventListener("scroll", datCho, { passive: true });
      document.addEventListener("keydown", phim, true);
      toi(0);
    }
    function ketThuc() {
      if (!nen) return;
      [nen, den, the].forEach(function (e) { e.remove(); }); nen = null;
      window.removeEventListener("resize", datCho); window.removeEventListener("scroll", datCho);
      document.removeEventListener("keydown", phim, true);
      try { localStorage.setItem(KHOA, "1"); } catch (e) { /* trình duyệt chặn lưu trữ */ }
      nut.focus({ preventScroll: true });
    }

    function toi(i) {
      if (i < 0) return;
      if (i >= ds.length) { ketThuc(); return; }
      vt = i;
      var b = ds[vt], el = b.chon && tim(b.chon), cuoi = vt === ds.length - 1;
      if (el) {
        var cao = el.getBoundingClientRect().height;
        if (cao > innerHeight - 260) window.scrollTo({ top: scrollY + el.getBoundingClientRect().top - 84, behavior: "instant" });   // khu vực cao: canh theo mép trên
        else el.scrollIntoView({ block: "center", behavior: "instant" });
      }
      the.innerHTML = (b.hinh || "") + '<div class="hd-so">' + (vt + 1) + "/" + ds.length + '</div><h3 id="hd-ten">' + b.ten + "</h3><p>" + b.loi + '</p><div class="hd-nut"><button type="button" class="nut" data-l="bo">' + (cuoi ? "Đóng" : "Bỏ qua") + "</button><span></span>" +
        (vt ? '<button type="button" class="nut" data-l="truoc">← Trước</button>' : "") + '<button type="button" class="nut nut-chinh" data-l="tiep">' + (cuoi ? "Bắt đầu" : "Tiếp →") + "</button></div>";
      the.querySelector('[data-l="bo"]').onclick = ketThuc;
      the.querySelector('[data-l="tiep"]').onclick = function () { toi(vt + 1); };
      if (vt) the.querySelector('[data-l="truoc"]').onclick = function () { toi(vt - 1); };
      datCho();
      the.querySelector('[data-l="tiep"]').focus({ preventScroll: true });
    }

    // Ô sáng ôm khu vực, thẻ đặt ở chỗ còn trống: dưới, trên, phải, trái, cuối cùng mới đè lên
    function datCho() {
      var el = ds[vt].chon && tim(ds[vt].chon), W = document.documentElement.clientWidth, H = innerHeight, rong = Math.min(360, W - 24), LE = 8, CACH = 14;
      the.style.width = rong + "px";
      var cao = the.offsetHeight, x, y;
      if (!el) { den.style.cssText = "top:50%;left:50%;width:0;height:0;border:0"; the.style.left = (W - rong) / 2 + "px"; the.style.top = Math.max(12, (H - cao) / 2) + "px"; return; }
      var r = el.getBoundingClientRect(), t = Math.max(4, r.top - LE), l = Math.max(4, r.left - LE), d = Math.min(H - 4, r.bottom + LE), p = Math.min(W - 4, r.right + LE);
      den.style.cssText = "top:" + t + "px;left:" + l + "px;width:" + (p - l) + "px;height:" + (d - t) + "px";
      function kep(v, max) { return Math.max(12, Math.min(v, max - 12)); }
      x = kep(l, W - rong); y = kep(t, H - cao);
      if (d + CACH + cao <= H - 8) y = d + CACH;
      else if (t - CACH - cao >= 8) y = t - CACH - cao;
      else if (p + CACH + rong <= W - 8) x = p + CACH;
      else if (l - CACH - rong >= 8) x = l - CACH - rong;
      else { x = kep(p - rong - 12, W - rong); y = H - cao - 14; }
      the.style.left = x + "px"; the.style.top = y + "px";
    }

    // Esc thoát, ← → đi lại, Tab chỉ chạy trong thẻ, phím khác không lọt xuống trang
    function phim(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var trong = the.contains(document.activeElement);
      if (e.key === "Escape") ketThuc();
      else if (e.key === "ArrowRight") toi(vt + 1);
      else if (e.key === "ArrowLeft") toi(vt - 1);
      else if (e.key === "Tab") {
        var n = [].slice.call(the.querySelectorAll("button")), i = n.indexOf(document.activeElement);
        n[(i + (e.shiftKey ? -1 : 1) + n.length) % n.length].focus();
      }
      else if ((e.key === "Enter" || e.key === " ") && trong) { e.stopPropagation(); return; }     // để nút đang chọn tự bấm
      e.preventDefault(); e.stopPropagation();
    }

    nut.onclick = batDau;
    var daXem = false; try { daXem = localStorage.getItem(KHOA) === "1"; } catch (e) { daXem = true; }
    if (!daXem) setTimeout(batDau, 500);
  };
})(globalThis.OSV = globalThis.OSV || {});
