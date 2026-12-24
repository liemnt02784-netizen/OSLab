// MÔ TẢ NGẮN: mỗi nhóm một câu, mỗi thuật toán một câu
(function (OSV) {
  OSV.moTa = {
    "cap-phat": ["Đặt tiến trình vào vùng nhớ trống.", { first: "Lấy vùng đủ chỗ đầu tiên, tính từ trái sang.", best: "Lấy vùng đủ chỗ mà phần còn lại nhỏ nhất.", worst: "Lấy vùng còn lại lớn nhất." }],
    "thay-trang": ["Frame đầy thì đẩy trang nào ra?", { fifo: "Đẩy trang vào sớm nhất, không quan tâm có dùng lại.", lru: "Đẩy trang lâu nhất chưa dùng: đếm ngược theo số frame.", clock: "Kim quay vòng, bit 1 được tha một lần.", opt: "Đẩy trang lâu nhất nữa mới dùng lại: tìm Max." }],
    dia: ["Đầu đọc đi theo thứ tự nào để ít phải dịch chuyển?", { fcfs: "Phục vụ đúng thứ tự yêu cầu gửi tới.", sstf: "Luôn tới yêu cầu gần đầu đọc nhất.", scan: "Đi tới tận cùng đĩa rồi quay ngược lại.", cscan: "Đi một chiều, chạm cuối thì về đầu bên kia.", look: "Như SCAN nhưng quay lại ở yêu cầu cuối.", clook: "Như C-SCAN nhưng chỉ đi giữa các yêu cầu." }],
    cpu: ["Nhiều tiến trình, một CPU, tính r, w, t.", { fcfs: "Ai tới trước chạy trước, chạy tới khi xong.", sjf: "Ai cần ít CPU nhất thì chạy trước.", srtf: "Như SJF nhưng được giành CPU giữa chừng.", rr: "Mỗi người một lượt q, chưa xong thì về cuối hàng." }],
    "cpu-io": ["Tiến trình xen kẽ dùng CPU và chờ I/O.", { fcfs: "Xong I/O thì xếp lại cuối hàng Ready.", sjf: "So lần dùng CPU sắp tới, không giành CPU.", srtf: "Người về từ I/O có thể giành CPU.", rr: "Chia lượt q, chú ý thứ tự vào Ready." }],
    "tong-hop": ["Đề ôn tập ghép thay trang với điều phối.", { 1: "Điền bảng frame cho từng tiến trình.", 2: "Đổi mỗi lỗi trang thành một lần I/O.", 3: "Vẽ sơ đồ điều phối từ chuỗi vừa viết." }]
  };
})(globalThis.OSV = globalThis.OSV || {});
