// VẼ bảng cấp phát và các ô nhớ
(function (OSV) {
  var mau = OSV.ve.mau;

  // ---------- Bảng cấp phát (giống bảng Excel: M, còn lại, P1...) ----------
  function capPhat(vung, tt, b) {
    var h = '<table class="b fit"><tr><th>M</th>' + vung.map(function (v) { return "<td>" + v + "</td>"; }).join("") + "</tr>";
    h += '<tr class="con-lai"><th>còn lại</th>' + b.con.map(function (v) { return "<td>" + v + "</td>"; }).join("") + "</tr>";
    tt.forEach(function (can, p) {
      h += "<tr" + (p === b.p ? ' class="dang"' : "") + "><th>P" + (p + 1) + ": " + can + "</th>";
      for (var k = 0; k < vung.length; k++) {
        var dat = b.viTri[p] === k, x = b.p === p && b.xet.filter(function (e) { return e.k === k; })[0];
        if (dat) h += '<td class="dat" style="background:' + mau(p) + '">' + can + "</td>";
        else if (x && b.viTri[p] === undefined) h += '<td class="' + (x.du ? "duoc" : "khong") + '"><small>' + (x.du ? "đủ, dư " + x.thua : "thiếu " + -x.thua) + "</small></td>";
        else h += "<td></td>";
      }
      h += '<td class="ngoai">' + (b.viTri[p] === -1 ? "TREO" : "") + "</td></tr>";
    });
    h += "</table>";
    h += '<div class="ram">' + vung.map(function (v, k) {
      var trong = tt.map(function (can, p) {
        return b.viTri[p] === k ? '<i style="width:' + (can / v * 100) + "%;background:" + mau(p) + '">P' + (p + 1) + "</i>" : "";
      }).join("");
      return '<figure style="flex-grow:' + v + '"' + (b.chon === k ? ' class="sang"' : "") + '><div class="o-nho">' + trong + "</div><figcaption>Vùng " + (k + 1) + "<br>trống " + b.con[k] + "/" + v + "</figcaption></figure>";
    }).join("") + "</div>";
    return h;
  }

  OSV.ve.capPhat = capPhat;
})(globalThis.OSV = globalThis.OSV || {});
