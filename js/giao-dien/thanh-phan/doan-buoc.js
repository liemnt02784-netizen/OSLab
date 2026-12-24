// ĐOÁN BƯỚC TIẾP THEO: hỏi trước khi vẽ bước quan trọng, chấm đúng sai và đếm điểm
(function (OSV) {
  OSV.doanBuoc = function (khung, diem, khiTraLoi) {
    var traLoi = {}, dang = -1, cauHoi = null;
    khung.addEventListener("click", function (e) {
      var n = e.target.closest("[data-k]"); if (!n || n.disabled) return;
      var k = +n.dataset.k, i = dang, ok = k === cauHoi.dung;
      traLoi[i] = ok; dang = -1;
      khung.querySelectorAll("button").forEach(function (b, j) { b.disabled = true; if (j === cauHoi.dung) b.classList.add("dung"); else if (j === k) b.classList.add("sai"); });
      khung.querySelector("p").textContent = (ok ? "Đúng. " : "Chưa đúng. ") + cauHoi.lyDo;
      var ds = Object.keys(traLoi); diem.textContent = "Đoán đúng " + ds.filter(function (d) { return traLoi[d]; }).length + "/" + ds.length;
      khiTraLoi(i);
    });
    return {
      daHoi: function (i) { return traLoi[i] !== undefined; },
      hoi: function (i, q) {
        if (dang === i) return;
        dang = i; cauHoi = q; khung.hidden = false;
        khung.innerHTML = "<b>" + q.cau + "</b><div>" + q.luaChon.map(function (l, k) { return '<button type="button" class="nut" data-k="' + k + '">' + l + "</button>"; }).join("") + '</div><p aria-live="polite"></p>';
        khung.querySelector("button").focus({ preventScroll: true });
        khung.scrollIntoView({ block: "nearest" });
      },
      dong: function () { khung.hidden = true; dang = -1; },
      lamLai: function () { traLoi = {}; diem.textContent = ""; this.dong(); }
    };
  };
})(globalThis.OSV = globalThis.OSV || {});
