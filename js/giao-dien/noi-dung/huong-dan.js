// NỘI DUNG HƯỚNG DẪN SỬ DỤNG, viết riêng cho từng danh mục.
// Mỗi mục: [tên, lời, chỗ cần chỉ trên trang]. Muốn sửa lời thì sửa ở đây.
(function (OSV) {
  var DM = OSV.danhMuc;
  var CACH = " Các số cách nhau bằng dấu cách. Sửa xong bấm Enter là web tính lại.";
  var NHAP = {
    "cap-phat": function () { return "Ô thứ nhất gõ kích thước các vùng nhớ, ô thứ hai gõ kích thước P1, P2… Mỗi ô tối đa 10 số." + CACH; },
    "thay-trang": function (a) { return "Gõ chuỗi tham chiếu (tối đa 40 trang) và số frame từ 1 đến 8." + CACH + " Bật <b>Trang đầu đã nạp sẵn</b> khi đề cho sẵn trang đầu trong bộ nhớ." + (a === "clock" || !a ? " CLOCK có thêm công tắc chọn bit lúc nạp là 0 hay 1." : ""); },
    dia: function (a) { return "Gõ chuỗi yêu cầu (tối đa 25 số), vị trí đầu đọc và cylinder cuối cùng của đĩa." + CACH + (a === "fcfs" || a === "sstf" ? "" : " Chọn hướng đi đầu tiên theo đề.") + (!a || a === "cscan" || a === "clook" ? " C-SCAN và C-LOOK chọn được có cộng quãng nhảy hay không." : ""); },
    cpu: function (a) { return "Mỗi dòng là một tiến trình: đến lúc mấy giờ và cần bao nhiêu CPU. Thêm dòng bằng <b>+ Thêm tiến trình</b> (tối đa 8), xóa bằng dấu ×." + (a === "rr" || !a ? " RR cần thêm quantum q." : ""); },
    "cpu-io": function (a) { return "Cột chuỗi gõ xen kẽ CPU, I/O, CPU… Ví dụ <b>3 4 3</b> là CPU 3, I/O 4, CPU 3. Chọn thiết bị I/O riêng hay chung theo đề." + (a === "rr" || !a ? " RR cần thêm quantum q." : ""); },
    "tong-hop": function (a) { return "Mỗi tiến trình một chuỗi tham chiếu và số frame. Chọn thuật toán thay trang, " + (a === "3" ? "thuật toán điều phối," : "tiến trình muốn xem,") + " rồi nhập thời gian swap và CPU cho mỗi block."; }
  };
  var HINH = {
    "cap-phat": function () { return "Dòng <b>còn lại</b> trừ dần sau mỗi tiến trình. Ô có màu là chỗ được cấp, <b>TREO</b> là không vùng nào đủ. Dãy hộp bên dưới là bộ nhớ lúc đó."; },
    "thay-trang": function (a) {
      return "Vòng tròn tím là trang mới nạp (lỗi trang). Đường xanh lá dọc cột là trúng." + ({
        lru: " Hàng <b>Đếm</b> đếm ngược các trang khác nhau, đủ số frame thì trang cuối bị thay.",
        opt: " Số mũ là lượt dùng lại kế tiếp, hàng <b>Max</b> cho biết vì sao chọn trang đó.",
        clock: " Các hàng <b>Next</b> là bit của từng frame, gạch chân là chỗ kim đang chỉ."
      }[a] || "");
    },
    dia: function () { return "Đi từ trên xuống. Nét tím là đi lên, xanh ngọc là đi xuống, nét đứt cam là nhảy về đầu bên kia. Số trên mỗi đoạn là quãng dịch chuyển."; },
    cpu: function () { return "Nét liền là đang chạy CPU, nét đứt cam là chờ. Hàng <b>Ready</b> bên dưới ghi ai đang xếp hàng, số nhỏ phía trên là CPU còn cần, khoanh tròn là được chọn."; },
    "cpu-io": function () { return "Phần trên là CPU, phần giữa là I/O, dưới cùng là hàng <b>Ready</b>. Nét đứt cam là chờ. Xong I/O thì tiến trình quay lại Ready."; }
  };
  HINH["tong-hop"] = function (a) { return a === "1" ? HINH["thay-trang"]() : a === "2" ? "Mỗi lượt lỗi trang thêm một ô I/O (trắng) rồi một ô CPU (tím). Lượt trúng thì cộng dồn vào ô CPU trước." : HINH["cpu-io"](); };
  var RWT = "Ba bước cuối tính lần lượt r, w, t, kèm phép trừ và trung bình.";
  var KET = {
    "cap-phat": ["Khung dưới cùng ghi sẵn nội dung file output.txt để đối chiếu với bài thực hành.", "#the-phu"],
    "thay-trang": ["Số <b>PF</b> dưới bảng là số lỗi trang tính tới lượt đang xem.", "#san-khau .pf"],
    dia: ["Bước cuối cùng cộng tất cả các đoạn thành tổng quãng dịch chuyển.", ".giai-thich"],
    cpu: [RWT, "#the-phu"], "cpu-io": [RWT, "#the-phu"],
    "tong-hop": ["Khung dưới cùng là chuỗi CPU – I/O của cả ba tiến trình, dùng làm đề cho yêu cầu 3.", "#the-phu"]
  };
  var DT = OSV.ve ? OSV.ve.gapForm : function () { return matchMedia("(max-width: 700px), (max-height: 480px)").matches; };      // đang xem bằng điện thoại
  function suaDe() { return DT() ? "Bấm <b>Sửa đề</b> để mở các ô nhập. " : ""; }
  function phim() { return DT() ? "" : PHIM; }
  var PHIM = " Phím tắt: <kbd>Space</kbd> <kbd>←</kbd> <kbd>→</kbd>";

  OSV.noiDungHuongDan = {
    hoc: function (id, alg) {
      var bai = DM.tim(id);
      return { id: id, ten: bai.ngan + ": " + DM.tenAlg(bai, alg), loi: "Web sẽ chỉ từng chỗ trên trang bài học này. Bấm Tiếp để bắt đầu.", muc: [
        ["Chọn thuật toán", "Danh sách mọi nhóm và thuật toán. Đổi thuật toán trong cùng nhóm thì đề đã nhập vẫn giữ nguyên.", "#thanh-ben, #nut-menu"],
        ["Nhập đề của bạn", (bai.mau.length > 1 ? "Chọn một đề mẫu, hoặc tự nhập. " : "") + suaDe() + NHAP[id](alg), "#the-de"],
        ["Chạy từng bước", "Bấm <b>Phát</b> để tự chạy, <b>Tiến</b> và <b>Lùi</b> để đi từng bước. Kéo thanh trượt để nhảy tới chỗ cần xem." + phim(), "#dieu-khien"],
        ["Đọc hình", HINH[id](alg), "#san-khau"],
        ["Xem kết quả", KET[id][0], KET[id][1]],
        ["Tự kiểm tra", (DT() ? "Bấm <b>Sửa đề</b> rồi bật" : "Bật") + " <b>Đoán bước tiếp theo</b>, web hỏi bạn trước khi vẽ bước quan trọng.", "#hop-doan, .nut-sua-de"],
        ["Xem cách giải", "Tab <b>Cách giải</b> có ý tưởng, các bước làm bài và chỗ dễ sai của thuật toán này.", "#tab"]
      ] };
    },
    soSanh: function (id) {
      var bai = DM.tim(id), nhieu = bai.algs.length > 4;
      return { id: id, ten: "So sánh: " + bai.ngan, loi: "Web sẽ chỉ cách đặt các thuật toán cạnh nhau. Bấm Tiếp để bắt đầu.", muc: (nhieu ? [["Chọn hai thuật toán", "Nhóm này có " + bai.algs.length + " thuật toán, bạn chọn hai cái để đặt cạnh nhau. Chọn trùng thì hai bên đổi chỗ.", "#chon-hai"]] : []).concat([
        ["Nhập một đề chung", suaDe() + NHAP[id](), "#the-de"],
        ["Chạy cùng lúc", "Bấm <b>Phát</b> một lần, mọi hình chạy cùng nhịp nên so được ở từng thời điểm." + phim(), "#dieu-khien"],
        ["Đọc hình", HINH[id](), "#luoi"],
        ["So kết quả", "Chạy tới cuối thì hiện kết quả. Màu xanh lá là tốt nhất trong đề đang nhập.", "#ket-ss"]
      ]) };
    },
    trangChu: function (id) {
      var bai = id && DM.tim(id);
      return { id: id || "tong-hop", ten: bai ? bai.ngan : "Chào bạn đến với OSLab", loi: bai ? "Cách dùng trang chủ với nhóm bài này. Bấm Tiếp để bắt đầu." : "Mình chỉ nhanh cách dùng web. Bấm Tiếp để bắt đầu, hoặc Bỏ qua nếu bạn đã biết.", muc: [
        bai ? ["Nhóm này học gì", OSV.moTa[id][0] + " Gồm " + bai.algs.map(function (a) { return a[1]; }).join(", ") + ".", "#danh-sach-nhom"]
          : ["Chọn nhóm bài", "Bấm một nhóm để chỉ xem các thuật toán của nhóm đó.", "#loc-nhom"],
        ["Tìm thuật toán", "Gõ tên, không cần dấu. Ví dụ <b>clock</b> hoặc <b>thay trang</b>.", ".o-tim"],
        ["Mở bài học", "Bấm vào một thẻ để chạy thử với đề của bạn và xem cách giải.", "#danh-sach-nhom .the-thuat-toan"],
        ["So sánh", "Tab <b>So sánh</b> chạy nhiều thuật toán trên cùng một đề.", ".dieu-huong a:last-child"]
      ] };
    }
  };
})(globalThis.OSV = globalThis.OSV || {});
