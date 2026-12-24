// MÀN HÌNH điều phối CPU và điều phối hỗn hợp CPU – I/O
(function (OSV) {
  var N = OSV.oNhap, esc = N.esc;
  var CHU_GIAI = '<div class="chu-giai"><span><i class="ba"></i>nét liền: đang dùng CPU / I/O, mỗi tiến trình một màu</span><span><i class="d"></i>nét đứt: chờ trong Ready</span><span><i class="k"></i>được cấp CPU</span><span><b>P<sub>2</sub><sup>5</sup></b> P2 còn cần 5 đơn vị CPU</span><span><b>×</b> kết thúc</span></div>';

  function bangNhap(S, coIO) {
    var h = '<div class="cuon"><table class="bang-nhap"><tr><th></th><th>Đến lúc</th><th>' + (coIO ? "CPU – I/O – CPU…" : "Cần CPU") + "</th><th></th></tr>";
    S.ds.forEach(function (d, i) {
      h += "<tr><th>P" + (i + 1) + '</th><td><input class="o ngan" data-den="' + i + '" value="' + esc(d[0]) + '" inputmode="numeric" aria-label="P' + (i + 1) + ' đến lúc"></td><td><input class="o ' + (coIO ? "dai" : "ngan") + '" data-chuoi="' + i + '" value="' + esc(d[1]) + '" aria-label="P' + (i + 1) + (coIO ? " chuỗi CPU I/O" : " cần CPU") + '"></td><td>' +
        (S.ds.length > 1 ? '<button type="button" class="xoa" data-xoa="' + i + '" aria-label="Xóa P' + (i + 1) + '">×</button>' : "") + "</td></tr>";
    });
    return h + "</table></div>";
  }
  var NUT_THEM = '<button type="button" class="nut nut-nho" data-them>+ Thêm tiến trình</button>';
  function oQ(S) { return S.alg === "rr" ? N.nhom("Quantum q", "f-q", N.oChu("f-q", S.q, "ngan")) : ""; }
  function doc(S) {
    document.querySelectorAll("[data-den]").forEach(function (e) { S.ds[+e.dataset.den][0] = e.value; });
    document.querySelectorAll("[data-chuoi]").forEach(function (e) { S.ds[+e.dataset.chuoi][1] = e.value; });
    var q = document.getElementById("f-q"); if (q) S.q = q.value;
  }
  function ve(r, b, rong, gon) { return CHU_GIAI + OSV.ve.dieuPhoi(r.kq, b, rong, gon); }
  function bangRWT(r, b, ghi) {
    return "<h2>Kết quả r, w, t</h2>" + (b.kq ? OSV.ve.rwt(r.kq, b.kq) : '<p class="mo" style="margin:0">Hiện ở ba bước cuối, sau khi vẽ xong sơ đồ.</p>') + (ghi ? '<p class="mo">' + ghi + "</p>" : "");
  }

  OSV.manHinh.cpu = {
    form: function (S) { return '<div class="hai-cot">' + bangNhap(S, false) + '<div><div class="dong">' + NUT_THEM + oQ(S) + "</div></div></div>"; },
    doc: doc, ve: ve,
    phu: function (r, b) {
      return bangRWT(r, b) + (b.kq ? '<h2 style="margin-top:18px">File output.txt</h2><pre class="tep">' + r.kq.doan.cpu.map(function (d) { return (d.p + 1) + " " + (d.b - d.a); }).join("\n") + '</pre><p class="mo">Mỗi dòng: số tiến trình, thời gian CPU được cấp.</p>' : "");
    }
  };
  OSV.manHinh["cpu-io"] = {
    form: function (S) {
      return '<div class="hai-cot">' + bangNhap(S, true) + '<div><div class="dong">' + N.nhomChon("Thiết bị I/O", "th", OSV.danhMuc.tim("cpu-io").thietBi, S.th) + '</div><div class="dong">' + NUT_THEM + oQ(S) + "</div>" + (S.ghi ? '<p class="mo">' + S.ghi + "</p>" : "") + "</div></div>";
    },
    doc: doc, ve: ve,
    phu: function (r, b) { return bangRWT(r, b, r.ghi); }
  };
  OSV.manHinh.chungDP = { ve: ve, bangRWT: bangRWT };      // bài tổng hợp dùng lại
})(globalThis.OSV = globalThis.OSV || {});
