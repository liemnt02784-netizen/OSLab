// MÀN HÌNH cấp phát bộ nhớ
(function (OSV) {
  var N = OSV.oNhap;
  function $(id) { return document.getElementById(id); }
  OSV.manHinh["cap-phat"] = {
    form: function (S) { return '<div class="dong">' + N.nhom("Kích thước các vùng nhớ (KB)", "f-vung", N.oChu("f-vung", S.vung)) + N.nhom("Tiến trình P1, P2… cần (KB)", "f-tt", N.oChu("f-tt", S.tt)) + "</div>"; },
    doc: function (S) { S.vung = $("f-vung").value; S.tt = $("f-tt").value; },
    ve: function (r, b) { return OSV.ve.capPhat(r.vung, r.tt, b); },
    phu: function (r) {
      return "<h2>File output.txt</h2><pre class=\"tep\">" + r.tt.length + "\n" + r.ketQua.viTri.join(" ") + "\n" + r.vung.length + "\n" + r.ketQua.con.join(" ") + '</pre><p class="mo">Dòng 2 là vị trí cấp phát (đếm từ 0, −1 là treo), dòng 4 là kích thước còn lại.</p>';
    }
  };
})(globalThis.OSV = globalThis.OSV || {});
