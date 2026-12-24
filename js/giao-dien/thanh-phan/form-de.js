// FORM NHẬP ĐỀ: nghe thay đổi trong form của một bài và ghi vào đề S.
//   o.lay() → { man, bai, S }   o.khiDoi(veLaiForm)   o.loi(chữ)
(function (OSV) {
  var TOI_DA = 8;
  OSV.formDe = function (el, o) {
    // điện thoại: form gập lại để hình nằm ngay trên cùng, bấm "Sửa đề" mới mở
    var khung = el.closest(".de"), nut = khung.querySelector(".nut-sua-de");
    nut.onclick = function () { var m = khung.classList.toggle("mo-de"); nut.setAttribute("aria-expanded", m); nut.textContent = m ? "Thu gọn" : "Sửa đề"; };
    el.addEventListener("change", function () { var c = o.lay(); c.man.doc(c.S); o.khiDoi(false); });
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button"), c = o.lay(), S = c.S; if (!b) return;
      c.man.doc(S);
      if (b.dataset.v !== undefined) S[b.closest("[data-chon]").dataset.chon] = b.dataset.v;
      else if (b.hasAttribute("data-them")) { if (S.ds.length >= TOI_DA) { o.loi("Tối đa " + TOI_DA + " tiến trình."); return; } S.ds.push(c.bai.themDong.slice()); }
      else if (b.dataset.xoa !== undefined) S.ds.splice(+b.dataset.xoa, 1);
      else return;
      o.khiDoi(true);
    });
  };
})(globalThis.OSV = globalThis.OSV || {});
