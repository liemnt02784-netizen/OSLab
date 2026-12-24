// DROPDOWN dùng chung cho mọi trang. Gắn vào một <div id="x"></div>, nhãn dùng <label for="x-nut">.
//   var d = OSV.dropdown(div, { nhan, ds: [[giá trị, chữ]], gia, khiChon(giá trị) });
//   d.gia()  d.dat(ds, gia)
// Bàn phím: mũi tên, Home, End, gõ chữ để tìm, Enter hoặc Space để chọn, Esc để đóng.
(function (OSV) {
  var MUI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>', DAU = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';

  OSV.dropdown = function (goc, o) {
    var id = goc.id, ds = [], chon = 0, tro = 0, mo = false, go = "", hen;
    goc.classList.add("dropdown");
    goc.innerHTML = '<button type="button" class="o dropdown-nut" id="' + id + '-nut" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="' + id + '-ds"><span class="dropdown-chu"></span><i>' + MUI + '</i></button><ul class="dropdown-ds" id="' + id + '-ds" role="listbox" aria-label="' + o.nhan + '" hidden></ul>';
    var nut = goc.firstChild, bang = goc.lastChild;

    function viTri(gia) { for (var i = 0; i < ds.length; i++) if (String(ds[i][0]) === String(gia)) return i; return 0; }
    function ve() {
      // mọi lựa chọn chồng lên nhau trong nút, chỉ hiện cái đang chọn, nên nút không đổi bề rộng
      nut.querySelector(".dropdown-chu").innerHTML = ds.map(function (d, i) { return "<span" + (i === chon ? "" : ' class="an"') + ">" + d[1] + "</span>"; }).join("");
      bang.innerHTML = ds.map(function (d, i) { return '<li role="option" id="' + id + "-" + i + '" data-i="' + i + '" aria-selected="' + (i === chon) + '">' + d[1] + DAU + "</li>"; }).join("");
    }
    function troToi(i) {
      tro = Math.max(0, Math.min(ds.length - 1, i));
      [].forEach.call(bang.children, function (li, k) { li.classList.toggle("tro", k === tro); });
      nut.setAttribute("aria-activedescendant", id + "-" + tro);
      var li = bang.children[tro];
      if (li.offsetTop < bang.scrollTop) bang.scrollTop = li.offsetTop; else if (li.offsetTop + li.offsetHeight > bang.scrollTop + bang.clientHeight) bang.scrollTop = li.offsetTop + li.offsetHeight - bang.clientHeight;
    }
    function dong() { if (!mo) return; mo = false; bang.hidden = true; nut.setAttribute("aria-expanded", "false"); nut.removeAttribute("aria-activedescendant"); }
    function moRa() {
      mo = true; bang.hidden = false; nut.setAttribute("aria-expanded", "true"); goc.classList.remove("len", "phai");
      var n = nut.getBoundingClientRect(), b = bang.getBoundingClientRect();
      goc.classList.toggle("len", b.bottom > innerHeight - 8 && n.top - b.height > 72);        // dưới hết chỗ thì mở lên trên
      goc.classList.toggle("phai", b.right > document.documentElement.clientWidth - 8);
      troToi(chon);
    }
    function lay(i) { dong(); if (i === chon) return; chon = i; ve(); o.khiChon(ds[i][0]); }

    nut.addEventListener("click", function () { if (mo) dong(); else moRa(); });
    nut.addEventListener("blur", dong);
    bang.addEventListener("pointerdown", function (e) { e.preventDefault(); });      // giữ con trỏ ở nút
    bang.addEventListener("mousedown", function (e) { e.preventDefault(); });
    bang.addEventListener("pointermove", function (e) { var li = e.target.closest("li"); if (li && +li.dataset.i !== tro) troToi(+li.dataset.i); });
    bang.addEventListener("click", function (e) { var li = e.target.closest("li"); if (li) lay(+li.dataset.i); });
    nut.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var k = e.key, den = { ArrowDown: tro + 1, ArrowUp: tro - 1, Home: 0, End: ds.length - 1 }[k];
      if (den !== undefined) { e.preventDefault(); if (mo) troToi(den); else moRa(); }
      else if (k === "Enter" || (k === " " && !go)) { e.preventDefault(); if (mo) lay(tro); else moRa(); }
      else if (k === "Escape" && mo) { e.preventDefault(); e.stopPropagation(); dong(); }
      else if (k.length === 1) {
        e.preventDefault(); if (!mo) moRa();
        go += k.toLowerCase(); clearTimeout(hen); hen = setTimeout(function () { go = ""; }, 700);
        for (var i = 0; i < ds.length; i++) if (ds[i][1].toLowerCase().indexOf(go) >= 0) { troToi(i); break; }
      }
    });

    var d = { gia: function () { return ds[chon][0]; }, dat: function (moi, gia) { ds = moi; chon = viTri(gia); dong(); ve(); } };
    d.dat(o.ds, o.gia);
    return d;
  };
})(globalThis.OSV = globalThis.OSV || {});
