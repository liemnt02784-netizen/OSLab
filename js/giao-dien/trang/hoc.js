// TRANG HỌC: nối form, thanh điều khiển, khung vẽ, câu đoán và thanh bên của một bài
(function (OSV) {
  function $(id) { return document.getElementById(id); }
  var DM = OSV.danhMuc, qs = new URLSearchParams(location.search);
  var bai = DM.tim(qs.get("tt")), man = OSV.manHinh[bai.id], S = DM.deMau(bai), kq = null;
  S.alg = bai.algs.some(function (a) { return a[0] === qs.get("alg"); }) ? qs.get("alg") : bai.algs[0][0];

  // ---------- các thành phần ----------
  var doan = OSV.doanBuoc($("cau-hoi"), $("diem"), function (i) { dk.may.vt = i; dk.hien(); hien(); dk.focusTien(); });
  var dk = OSV.dieuKhien($("dieu-khien"), {
    khiDoi: function () { doan.dong(); hien(); if (kq && dk.may.vt && OSV.ve.gapForm()) OSV.ve.hienBuoc($("san-khau"), document.querySelector(".giai-thich")); }, veLai: hien,
    chan: function (d) {
      if (!$("che-do-doan").checked || !kq.buoc[d].hoi || doan.daHoi(d)) return false;
      doan.hoi(d, kq.buoc[d].hoi); return true;
    }
  });
  var ben = OSV.thanhBen($("thanh-ben"), $("nut-menu"), function (tt, alg) { if (tt !== bai.id) return false; doiAlg(alg); return true; });
  OSV.huongDan($("nut-huong-dan"), { lay: function () { return OSV.noiDungHuongDan.hoc(bai.id, S.alg); }, khiMo: function () { dk.may.dung(); moTab("chay"); } });
  OSV.formDe($("form"), { lay: function () { return { man: man, bai: bai, S: S }; }, loi: loi, khiDoi: function (veLai) { if (veLai) veKhung(); chay(); } });

  // ---------- vẽ ----------
  function loi(s) { $("loi").textContent = s; }
  function veKhung() {
    $("form").innerHTML = man.form(S);
    $("ten-bai").textContent = DM.tenAlg(bai, S.alg);
    $("ly-thuyet").innerHTML = OSV.lyThuyet(bai.id, S.alg, bai.mau[0].d);
    ben.ve(bai.id, S.alg);
  }
  function hien() {
    var b = kq.buoc[dk.may.vt], sk = $("san-khau"), nho = OSV.ve.manNho();
    sk.innerHTML = man.ve(kq, b, sk.clientWidth - (nho ? 20 : 40), nho && "nho");
    var cg = sk.querySelector(".chu-giai");          // chú thích nằm trên khung vẽ
    $("chu-thich").innerHTML = cg ? cg.innerHTML : ""; if (cg) cg.remove();
    var tr = sk.querySelector(".truot"); $("goi-y-vuot").hidden = !(nho && tr && tr.scrollWidth > tr.clientWidth + 1);
    OSV.ve.theoDoi(sk);
    $("so-buoc").textContent = "Bước " + (dk.may.vt + 1) + "/" + kq.buoc.length;
    $("loi-giang").innerHTML = b.html;
    if (man.phu) $("the-phu").innerHTML = man.phu(kq, b);
  }
  function chay() {
    doan.lamLai();
    try { kq = OSV.giai(bai.id, S); loi(""); $("ket-qua").hidden = false; }
    catch (e) { loi(e.message); $("ket-qua").hidden = true; kq = null; }
    dk.nap(kq ? kq.buoc.length : 0);
  }
  function doiAlg(a) {
    man.doc(S); S.alg = a;                           // cùng bài thì giữ nguyên số đã nhập
    try { history.replaceState(null, "", "?tt=" + bai.id + "&alg=" + a); } catch (e) { /* mở bằng file:// có thể bị chặn, không ảnh hưởng gì */ }
    veKhung(); chay();
  }

  // ---------- khung trang ----------
  document.title = bai.ten + " | OSLab";
  $("nhom-bai").textContent = bai.ngan;
  $("the-phu").hidden = !man.phu;
  if (bai.id !== "tong-hop") $("nut-so-sanh").href = "so-sanh.html?tt=" + bai.id;
  $("nhom-mau").hidden = bai.mau.length < 2;
  OSV.dropdown($("chon-mau"), {
    nhan: "Đề mẫu", ds: bai.mau.map(function (m, i) { return [i, m.ten]; }), gia: 0,
    khiChon: function (i) { var a = S.alg; S = DM.deMau(bai, i); S.alg = a; veKhung(); chay(); }
  });
  $("che-do-doan").onchange = function () { if (!this.checked) doan.dong(); };
  function moTab(ten) {
    if ($("tab-" + ten).hidden === false) return;
    dk.may.dung();
    document.querySelectorAll("#tab button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.tab === ten); });
    $("tab-chay").hidden = ten !== "chay"; $("tab-ly").hidden = ten !== "ly";
    if (ten === "chay" && kq) hien();
  }
  $("tab").addEventListener("click", function (e) { var b = e.target.closest("[data-tab]"); if (b) moTab(b.dataset.tab); });

  veKhung(); chay(); ben.cuonToi();
})(globalThis.OSV = globalThis.OSV || {});
