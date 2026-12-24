// TRÌNH PHÁT: đang ở bước nào, có đang tự chạy không. Không đụng tới nút bấm hay hình vẽ.
//   o.khiDoi()       vừa sang bước khác
//   o.khiTrangThai() vừa phát hoặc dừng
//   o.tocDo()        số mili giây giữa hai bước
//   o.chan(d)        (tùy chọn) trả về true để giữ lại, chưa cho sang bước d
(function (OSV) {
  OSV.trinhPhat = function (o) {
    var may = { vt: 0, so: 0, dangPhat: false }, hen = null;
    function kep(d) { return Math.max(0, Math.min(may.so - 1, d)); }
    function henTiep() { hen = setTimeout(tiep, o.tocDo()); }
    function tiep() {
      if (!may.dangPhat) return;
      if (may.oCuoi()) { may.dung(); return; }
      if (may.toi(may.vt + 1)) henTiep();
    }
    may.oCuoi = function () { return may.vt === may.so - 1; };
    may.nap = function (so) { may.dung(); may.so = so; may.vt = 0; };
    may.dung = function () { may.dangPhat = false; clearTimeout(hen); o.khiTrangThai(); };
    may.dat = function (d) { if (!may.so) return; may.vt = kep(d); o.khiDoi(); };          // nhảy thẳng, không hỏi
    may.toi = function (d) {
      if (!may.so) return false;
      d = kep(d);
      if (d === may.vt + 1 && o.chan && o.chan(d)) { may.dung(); return false; }
      may.dat(d); return true;
    };
    may.batTat = function () {
      if (!may.so) return;
      if (may.dangPhat) { may.dung(); return; }
      may.dangPhat = true; may.dat(may.oCuoi() ? 0 : may.vt); henTiep();
    };
    return may;
  };
})(globalThis.OSV = globalThis.OSV || {});
