// MÀN HÌNH bài tổng hợp: ba yêu cầu nối nhau
(function (OSV) {
  var N = OSV.oNhap, esc = N.esc, DP = OSV.manHinh.chungDP;
  function $(id) { return document.getElementById(id); }
  function cap(o) { return Object.keys(o).map(function (k) { return [k, o[k]]; }); }
  function veChuoi(c, cuoi) { return c.map(function (v, i) { return '<i class="' + (i % 2 ? "io" : "") + (cuoi !== undefined && i >= c.length - cuoi ? " cuoi" : "") + '">' + v + "</i>"; }).join("<span>–</span>"); }
  function cacChuoi(r) {
    return "<h2>Chuỗi CPU – I/O (" + r.tenTT + ")</h2>" + r.chuoi.map(function (c, i) { return '<div class="chuoi"><b>P' + (i + 1) + "</b>" + veChuoi(c.chuoi) + "</div>"; }).join("") + '<p class="mo">Ô tím là CPU, ô trắng là I/O (swap).</p>';
  }
  function veVietChuoi(r, b) {
    var cot = r.bang.ketQua.cot, io = r.chuoi[r.p].buoc;
    function hang(ten, f) { return '<tr><th class="trai">' + ten + "</th>" + cot.map(function (c, i) { return '<td class="' + (i === b.i ? "ht " : "") + (ten === "Lỗi trang" ? (c.loi ? "f" : "") : "") + '">' + f(c, i) + "</td>"; }).join("") + "</tr>"; }
    return '<p class="phu-de">P' + (r.p + 1) + ", " + r.tenTT + '</p><div class="cuon"><table class="b trang">' + hang("Lượt", function (_, i) { return i + 1; }) + hang("Trang", function (_, i) { return r.de.ref[i]; }) + hang("Lỗi trang", function (c) { return c.loi ? "F" : c.napSan ? "sẵn" : ""; }) +
      hang("I/O", function (c, i) { return i <= b.i && io[i].io ? io[i].io : ""; }) + hang("CPU", function (c, i) { return i <= b.i ? r.cpu : ""; }) + '</table></div><p class="phu-de" style="margin-top:20px">Chuỗi đang viết</p><div class="chuoi">' + (b.chuoi.length ? veChuoi(b.chuoi, b.cuoi) : "…") + "</div>";
  }

  OSV.manHinh["tong-hop"] = {
    form: function (S) {
      var h = '<div class="hai-cot"><div class="cuon"><table class="bang-nhap"><tr><th></th><th>Chuỗi tham chiếu trang</th><th>Số frame</th></tr>' + S.ds.map(function (d, i) {
        return "<tr><th>P" + (i + 1) + '</th><td><input class="o dai" data-ref="' + i + '" value="' + esc(d[0]) + '" aria-label="P' + (i + 1) + ' chuỗi tham chiếu"></td><td><input class="o ngan" data-fr="' + i + '" value="' + esc(d[1]) + '" inputmode="numeric" aria-label="P' + (i + 1) + ' số frame"></td></tr>';
      }).join("") + "</table></div>";
      h += '<div><div class="dong">' + N.nhomChon("Thay trang bằng", "tt", cap(OSV.thayTrang.TEN), S.tt) + (S.alg === "3" ? N.nhomChon("Điều phối bằng", "dp", cap(OSV.dieuPhoi.TEN), S.dp) : N.nhomChon("Xem tiến trình", "p", S.ds.map(function (_, i) { return [i, "P" + (i + 1)]; }), S.p)) + "</div>";
      return h + '<div class="dong">' + N.nhom("Swap (ms/block)", "f-swap", N.oChu("f-swap", S.swap, "ngan")) + N.nhom("CPU (ms/block)", "f-cpu", N.oChu("f-cpu", S.cpu, "ngan")) + (S.alg === "3" && S.dp === "rr" ? N.nhom("Quantum q", "f-q", N.oChu("f-q", S.q, "ngan")) : "") + N.cong("f-hai", S.hai, "Thay trang tính cả swap-out và swap-in (gấp đôi)") + "</div></div></div>";
    },
    doc: function (S) {
      document.querySelectorAll("[data-ref]").forEach(function (e) { S.ds[+e.dataset.ref][0] = e.value; });
      document.querySelectorAll("[data-fr]").forEach(function (e) { S.ds[+e.dataset.fr][1] = e.value; });
      S.swap = $("f-swap").value; S.cpu = $("f-cpu").value; S.hai = $("f-hai").checked; if ($("f-q")) S.q = $("f-q").value;
    },
    ve: function (r, b, rong, gon) {
      if (r.yeuCau === "1") return '<p class="phu-de">P' + (r.p + 1) + ", " + r.de.f + " frame, " + r.tenTT + "</p>" + OSV.ve.thayTrang(r.bang, b, gon === "nho" && rong);
      return r.yeuCau === "2" ? veVietChuoi(r, b) : DP.ve(r, b, rong, gon);
    },
    phu: function (r, b) {
      return (r.yeuCau === "3" ? DP.bangRWT(r, b, "Đề không cho thời điểm đến nên cả ba cùng đến lúc 0, mỗi tiến trình một thiết bị I/O riêng.") + '<div style="height:16px"></div>' : "") + cacChuoi(r);
    }
  };
})(globalThis.OSV = globalThis.OSV || {});
