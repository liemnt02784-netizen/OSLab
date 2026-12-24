// VẼ HÌNH, phần dùng chung. Mỗi hàm trong OSV.ve nhận kết quả đã tính sẵn và một bước, trả về chuỗi HTML / SVG.
(function (OSV) {
  // Mỗi tiến trình một màu, dùng chung cho mọi hình. Cam để dành cho nét đứt (chờ, nhảy).
  var MAU = ["#6D34D6", "#0B857D", "#D1246B", "#1D66D1", "#5B7F0A", "#8A4B2A", "#A21CAF", "#475569"];
  function mau(p) { return MAU[p % MAU.length]; }

  // Sau khi gắn vào trang: cuộn tới chỗ đang xét
  function theoDoi(el) {
    var tr = el.querySelector(".truot");
    if (tr) { var X = +tr.dataset.x; tr.scrollLeft = X > tr.clientWidth * .7 ? X - tr.clientWidth * .6 : 0; }
    el.querySelectorAll("[data-theo]").forEach(function (c) {
      var o = c.querySelectorAll("tr:first-child td")[+c.dataset.theo];
      // LRU: để cột đang xét sát mép phải, chừa chỗ cho phần đếm ngược bên trái
      if (o && "phai" in c.dataset) c.scrollLeft = Math.max(0, o.offsetLeft + o.offsetWidth + 12 - c.clientWidth);
      else if (o) { var q = o.offsetLeft; c.scrollLeft = q > c.clientWidth * .7 ? q - c.clientWidth * .6 : 0; }
    });
  }

  OSV.ve = { mau: mau, theoDoi: theoDoi };
})(globalThis.OSV = globalThis.OSV || {});
