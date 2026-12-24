// CẤP PHÁT BỘ NHỚ LIÊN TỤC: First-fit, Best-fit, Worst-fit
// Hàm chay() trả về { buoc, ketQua }. Mỗi bước tự chứa đủ dữ liệu để vẽ, nên lùi / tua không cần tính lại.
(function (OSV) {
  var TEN = { first: "First-fit", best: "Best-fit", worst: "Worst-fit" };

  function chay(alg, vung, tienTrinh) {
    var con = vung.slice(), viTri = [], buoc = [];
    function chup(them) {
      return Object.assign({ con: con.slice(), viTri: viTri.slice(), p: -1, xet: [], chon: -1 }, them);
    }
    buoc.push(chup({ html: "Có " + vung.length + " vùng nhớ và " + tienTrinh.length + " tiến trình xếp hàng theo thứ tự P1, P2… Dòng <b>còn lại</b> lúc đầu bằng đúng kích thước vùng nhớ." }));

    tienTrinh.forEach(function (can, p) {
      var ten = "P" + (p + 1), xet = [], chon = -1;
      for (var k = 0; k < con.length; k++) {
        var du = con[k] >= can;
        xet.push({ k: k, du: du, thua: con[k] - can });
        if (!du) continue;
        if (chon < 0) chon = k;
        else if (alg === "best" && con[k] < con[chon]) chon = k;
        else if (alg === "worst" && con[k] > con[chon]) chon = k;
        if (alg === "first") break;             // gặp vùng đủ chỗ đầu tiên là dừng
      }
      var duCho = xet.filter(function (x) { return x.du; });
      var cach = {
        first: "dò từ trái sang, gặp vùng đủ chỗ đầu tiên thì dừng",
        best: "xem hết các vùng đủ chỗ, sẽ lấy vùng <b>nhỏ nhất</b> (MIN)",
        worst: "xem hết các vùng đủ chỗ, sẽ lấy vùng <b>lớn nhất</b> (MAX)"
      }[alg];
      var hoi = {
        cau: ten + " cần " + can + " KB. " + TEN[alg] + " đặt vào vùng nào?",
        luaChon: con.map(function (c, k) { return "Vùng " + (k + 1) + " (còn " + c + ")"; }).concat("Không vùng nào (TREO)"),
        dung: chon < 0 ? con.length : chon
      };
      buoc.push(chup({ p: p, xet: xet, html: "<b>" + ten + " cần " + can + " KB</b>: " + cach + ". Vùng đủ chỗ: " +
        (duCho.length ? duCho.map(function (x) { return "vùng " + (x.k + 1) + " (còn " + con[x.k] + ")"; }).join(", ") : "không có") + "." }));

      if (chon < 0) {
        viTri.push(-1);
        hoi.lyDo = "Không vùng nào còn từ " + can + " KB trở lên.";
        var tong = con.reduce(function (a, b) { return a + b; }, 0);
        buoc.push(chup({ p: p, xet: xet, hoi: hoi, html: "Không vùng nào còn đủ " + can + " KB nên <b>" + ten + " bị TREO</b>. " +
          (tong >= can ? "Tổng chỗ trống vẫn là " + tong + " KB nhưng nằm rời rạc: đây là <b>phân mảnh ngoại</b>." : "") }));
      } else {
        var truoc = con[chon];
        con[chon] -= can; viTri.push(chon);
        hoi.lyDo = "Vùng " + (chon + 1) + " còn " + truoc + " KB, " + { first: "là vùng đủ chỗ đầu tiên.", best: "nhỏ nhất trong các vùng đủ chỗ.", worst: "lớn nhất trong các vùng đủ chỗ." }[alg];
        buoc.push(chup({ p: p, xet: xet, chon: chon, hoi: hoi, html: "Đặt <b>" + ten + "</b> vào <b>vùng " + (chon + 1) + "</b>. Còn lại: " + truoc + " − " + can + " = <b>" + con[chon] + "</b> KB." }));
      }
    });
    var treo = viTri.map(function (v, i) { return v < 0 ? "P" + (i + 1) : null; }).filter(Boolean);
    buoc.push(chup({ xong: true, html: "Xong. " + (treo.length ? "Bị treo: <b>" + treo.join(", ") + "</b>." : "Mọi tiến trình đều được cấp phát.") + " Còn lại: " + con.join(", ") + " KB." }));
    return { buoc: buoc, ketQua: { viTri: viTri, con: con, treo: treo } };
  }
  OSV.capPhat = { TEN: TEN, chay: chay };
})(globalThis.OSV = globalThis.OSV || {});
