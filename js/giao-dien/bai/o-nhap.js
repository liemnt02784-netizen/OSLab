// CÁC Ô NHẬP dùng chung cho form của mọi bài
(function (OSV) {
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function nhom(nhan, id, o) { return '<div class="nhom"><label for="' + id + '">' + nhan + "</label>" + o + "</div>"; }
  function oChu(id, v, lop) { return '<input class="o ' + (lop || "dai") + '" id="' + id + '" value="' + esc(v) + '" autocomplete="off" inputmode="' + (lop === "ngan" ? "numeric" : "text") + '">'; }
  function chonNut(id, ds, v) { return '<div class="chon" data-chon="' + id + '">' + ds.map(function (d) { return '<button type="button" data-v="' + d[0] + '" aria-pressed="' + (String(d[0]) === String(v)) + '">' + d[1] + "</button>"; }).join("") + "</div>"; }
  function nhomChon(nhan, id, ds, v) { return '<div class="nhom"><span class="nhan">' + nhan + "</span>" + chonNut(id, ds, v) + "</div>"; }
  function cong(id, v, nhan) { return '<label class="cong-tac"><input type="checkbox" id="' + id + '"' + (v ? " checked" : "") + ">" + nhan + "</label>"; }

  OSV.oNhap = { esc: esc, nhom: nhom, oChu: oChu, nhomChon: nhomChon, cong: cong };
  OSV.manHinh = {};        // mỗi bài tự đăng ký: form, doc, ve, phu
})(globalThis.OSV = globalThis.OSV || {});
