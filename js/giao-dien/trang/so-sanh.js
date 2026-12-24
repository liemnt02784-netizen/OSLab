// TRANG SO SÁNH: chạy nhiều thuật toán trên cùng một đề, đi cùng nhịp với nhau.
// Nhóm có từ 4 thuật toán trở xuống thì hiện hết theo lưới 2x2, nhiều hơn (lập lịch đĩa) thì chọn 2.
(function (OSV) {
  function $(id) { return document.getElementById(id); }
  var DM = OSV.danhMuc, DS = DM.ds.filter(function (b) { return b.id !== "tong-hop"; }), qs = new URLSearchParams(location.search);
  var bai, man, S, hai = ["scan", "cscan"], chay = [], nhip = [];

  function ten(a) { return DM.tenAlg(bai, a); }
  function chonHai() { return bai.algs.length > 4; }
  function cacAlg() { return chonHai() ? hai : bai.algs.map(function (a) { return a[0]; }); }
  // Form của bài học hiện ô nhập theo thuật toán (q, hướng đi, bit…), nên lấy thuật toán cần nhiều ô nhất
  function algForm() {
    var uu = { "thay-trang": ["clock"], cpu: ["rr"], "cpu-io": ["rr"], dia: ["cscan", "clook", "scan", "look"] }[bai.id] || [], co = cacAlg();
    return uu.filter(function (a) { return co.indexOf(a) >= 0; })[0] || co[0];
  }

  // ---------- các thành phần ----------
  var dk = OSV.dieuKhien($("dieu-khien"), { nhan: true, khiDoi: hien, veLai: hien });
  OSV.huongDan($("nut-huong-dan"), { lay: function () { return OSV.noiDungHuongDan.soSanh(bai.id); }, khiMo: function () { dk.may.dung(); } });
  var ddMau = OSV.dropdown($("chon-mau"), { nhan: "Đề mẫu", ds: [["", ""]], khiChon: function (i) { S = DM.deMau(bai, i); veForm(); tinh(); } });
  var ddHai = ["ss-a", "ss-b"].map(function (id, i) {
    return OSV.dropdown($(id), { nhan: i ? "Thuật toán bên phải" : "Thuật toán bên trái", ds: [["", ""]], khiChon: function (a) {
      man.doc(S);
      if (a === hai[1 - i]) hai.reverse(); else hai[i] = a;   // chọn trùng thì đổi chỗ hai bên
      veForm(); tinh();
    } });
  });
  OSV.formDe($("form"), { lay: function () { return { man: man, bai: bai, S: S }; }, loi: loi, khiDoi: function (veLai) { if (veLai) veForm(); tinh(); } });
  $("chon-bai").addEventListener("click", function (e) { var b = e.target.closest("[data-bai]"); if (b) doiBai(b.dataset.bai); });

  // ---------- chọn bài, nhập đề ----------
  function loi(s) { $("loi").textContent = s; }
  function doiBai(id) {
    bai = DS.filter(function (b) { return b.id === id; })[0] || DS[0];
    man = OSV.manHinh[bai.id]; S = DM.deMau(bai);
    $("chon-bai").innerHTML = DS.map(function (b) { return '<button type="button" data-bai="' + b.id + '" aria-pressed="' + (b === bai) + '">' + b.ngan + "</button>"; }).join("");
    ddMau.dat(bai.mau.map(function (m, i) { return [i, m.ten]; }), 0);
    $("chon-hai").hidden = !chonHai();
    veForm(); tinh();
  }
  function veForm() {
    if (chonHai()) ddHai.forEach(function (d, i) { d.dat(bai.algs, hai[i]); });
    S.alg = algForm(); $("form").innerHTML = man.form(S);
    try { history.replaceState(null, "", "?tt=" + bai.id + (chonHai() ? "&a=" + hai[0] + "&b=" + hai[1] : "")); } catch (e) { /* mở bằng file:// có thể bị chặn */ }
  }

  // ---------- tính ----------
  function tinh() {
    try {
      chay = cacAlg().map(function (a) { return { alg: a, kq: OSV.giai(bai.id, Object.assign({}, S, { alg: a })) }; });
      loi(""); $("ket-qua").hidden = false;
    } catch (e) { loi(e.message); $("ket-qua").hidden = true; chay = []; dk.nap(0); return; }
    // nhịp chung: tiến trình thứ mấy, lượt thứ mấy, lần đi thứ mấy hoặc thời điểm t
    var gio = Math.max.apply(null, chay.map(function (c) { return c.kq.theoGio || 0; })), co = {};
    chay.forEach(function (c) { c.kq.buoc.forEach(function (b) { co[c.kq.moc(b)] = 1; }); });
    for (var t = 0; t < gio; t++) co[t] = 1;
    nhip = Object.keys(co).map(Number).sort(function (a, b) { return a - b; });
    $("luoi").innerHTML = chay.map(function (c) { return '<section class="the o-ss"><header><h2>' + ten(c.alg) + '</h2><div class="ket"></div></header><div class="hinh"><div class="thu"></div></div><p class="loi-ss"></p></section>'; }).join("") + (chay.length === 3 ? '<section class="the ket-ss" id="ket-ss"></section>' : "");
    $("duoi-luoi").innerHTML = chay.length === 3 ? "" : '<section class="the ket-ss rong-ss" id="ket-ss"></section>';
    dk.nap(nhip.length);
  }
  // Bước cuối cùng của thuật toán này tính tới nhịp chung m
  function buocTai(kq, m) {
    var b = kq.buoc[0];
    kq.buoc.forEach(function (x) { if (kq.moc(x) <= m) b = x; });
    // điều phối: giữa hai sự kiện nét vẽ vẫn phải dài thêm theo thời gian
    return kq.theoGio && b.t < m && m <= kq.theoGio ? Object.assign({}, b, { t: m, pha: "cap" }) : b;
  }

  // ---------- vẽ ----------
  function hien() {
    var dt = OSV.ve.manNho(), vt = dk.may.vt, m = nhip[vt], o = $("luoi").querySelectorAll(".o-ss"), chuGiai = [], het = true;
    var nho = chay[0].kq.ket.map(function (_, k) { return Math.min.apply(null, chay.map(function (c) { return c.kq.ket[k].v; })); });
    chay.forEach(function (c, i) {
      var b = buocTai(c.kq, m), hinh = o[i].querySelector(".hinh"), thu = o[i].querySelector(".thu");
      thu.style.zoom = 1;
      thu.innerHTML = man.ve(c.kq, b, dt ? hinh.clientWidth : Math.max(440, hinh.clientWidth), dt ? "nho" : true);
      var cg = thu.querySelector(".chu-giai");
      if (cg) { cg.querySelectorAll(":scope > span").forEach(function (s) { if (chuGiai.indexOf(s.outerHTML) < 0) chuGiai.push(s.outerHTML); }); cg.remove(); }
      c.xong = b === c.kq.buoc[c.kq.buoc.length - 1]; het = het && c.xong;
      o[i].querySelector(".loi-ss").innerHTML = b.html;
    });
    if (dt) o.forEach(function (x) { OSV.ve.theoDoi(x); }); else thuNho(o);
    chay.forEach(function (c, i) {
      o[i].querySelector(".ket").innerHTML = c.xong ? c.kq.ket.map(function (k, j) { return "<span" + (het && k.v === nho[j] ? ' class="tot"' : "") + ">" + nhan(k) + "</span>"; }).join("") : "";
    });
    $("chu-thich").innerHTML = chuGiai.join("");
    dk.ghiNhan(het && vt === nhip.length - 1 ? "Xong" : chay[0].kq.tenMoc(m));
    ketLuan(het, nho);
  }
  // Hình rộng hơn khung thì thu nhỏ, cùng một tỉ lệ cho mọi khung
  function thuNho(o) {
    var tiLe = 1;
    o.forEach(function (x) { x.querySelectorAll(".cuon, .truot, .thu").forEach(function (e) { var du = e.scrollWidth - e.clientWidth, r = x.querySelector(".hinh").clientWidth; if (du > 1) tiLe = Math.min(tiLe, r / (r + du)); }); });
    o.forEach(function (x) { x.querySelector(".thu").style.zoom = Math.max(.62, tiLe); OSV.ve.theoDoi(x); });
  }
  function nhan(k) {
    if (bai.id === "cap-phat") return "Treo: " + k.chu;
    if (bai.id === "dia") return "Tổng " + k.chu;
    return bai.id === "thay-trang" ? k.chu : k.ten.match(/\((.)\)/)[1] + " = " + k.chu;
  }
  function ketLuan(het, nho) {
    var h = "<h2>Kết quả</h2>";
    if (!het) { $("ket-ss").innerHTML = h + '<p class="mo">Chạy tới cuối để so kết quả.</p>'; return; }
    $("ket-ss").innerHTML = h + '<div class="nhom-cot">' + chay[0].kq.ket.map(function (k, j) {
      var lon = Math.max.apply(null, chay.map(function (c) { return c.kq.ket[j].v; })) || 1;
      return "<div><h3>" + k.ten + '</h3><div class="cot-ss">' + chay.map(function (c) {
        var x = c.kq.ket[j];
        return "<span>" + ten(c.alg) + '</span><div class="' + (x.v === nho[j] ? "tot" : "") + '"><i style="width:' + (x.v / lon * 70).toFixed(1) + '%"></i><b>' + x.chu + "</b></div>";
      }).join("") + "</div></div>";
    }).join("") + '</div><p class="mo">Màu xanh là tốt nhất trong đề này. Đổi đề thì thứ hạng có thể đổi.</p>';
  }

  var a = qs.get("a"), b = qs.get("b");
  if (OSV.dia.TEN[a] && OSV.dia.TEN[b] && a !== b) hai = [a, b];
  doiBai(qs.get("tt"));
})(globalThis.OSV = globalThis.OSV || {});
