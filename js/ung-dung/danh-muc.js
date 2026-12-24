// DANH MỤC: có những nhóm bài nào, thuật toán nào, đề mẫu nào. Chỉ có dữ liệu.
(function (OSV) {
  function cap(o) { return Object.keys(o).map(function (k) { return [k, o[k]]; }); }
  var DS = [];

  DS.push({
    id: "cap-phat", ten: "Cấp phát bộ nhớ liên tục", ngan: "Cấp phát bộ nhớ", tuan: "Tuần 2",
    algs: cap(OSV.capPhat.TEN),
    mau: [
      { ten: "Đề mẫu 1", d: { vung: "600 500 200 300", tt: "212 417 112 426" } },
      { ten: "Đề mẫu 2", d: { vung: "200 400 600 300 500", tt: "220 250 550 320" } },
      { ten: "Đề mẫu 3", d: { vung: "100 500 200 300 600", tt: "212 417 112 426" } }
    ]
  });
  DS.push({
    id: "thay-trang", ten: "Thay trang (bộ nhớ ảo)", ngan: "Thay trang", tuan: "Tuần 3",
    algs: cap(OSV.thayTrang.TEN),
    mau: [
      { ten: "Đề mẫu 1", d: { chuoi: "7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1", frame: 3, bitNap: false, napSan: false } },
      { ten: "Đề mẫu 2", d: { chuoi: "7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1", frame: 4, bitNap: false, napSan: false } },
      { ten: "Đề mẫu 3", d: { chuoi: "2 3 2 1 5 2 4 5 3 2 5 2", frame: 3, bitNap: false, napSan: false } },
      { ten: "Đề mẫu 4", d: { chuoi: "1 2 3 4 1 2 5 1 2 3 4 5", frame: 3, bitNap: false, napSan: false } },
      { ten: "Đề mẫu 5", d: { chuoi: "1 2 3 4 1 5 6 7 2 3 5 6 7 8 2 4 5 6 3 5", frame: 4, bitNap: false, napSan: true } }
    ]
  });
  DS.push({
    id: "dia", ten: "Lập lịch đĩa", ngan: "Lập lịch đĩa", tuan: "Tuần 6",
    algs: cap(OSV.dia.TEN),
    mau: [
      { ten: "Đề mẫu 1", d: { yc: "37 14 65 67 98 122 124 183", dau: 70, max: 199, huong: "len", nhay: true } },
      { ten: "Đề mẫu 2", d: { yc: "86 1470 913 1774 948 1509 1022 1750 130", dau: 143, max: 4999, huong: "len", nhay: true } },
      { ten: "Đề mẫu 3", d: { yc: "10 20 55 60 70", dau: 50, max: 99, huong: "len", nhay: true } }
    ]
  });
  DS.push({
    id: "cpu", ten: "Điều phối CPU", ngan: "Điều phối CPU", tuan: "Tuần 9",
    algs: cap(OSV.dieuPhoi.TEN),
    themDong: ["0", "3"],
    mau: [
      { ten: "Đề mẫu 1", d: { q: 2, ds: [["0", "5"], ["1", "3"], ["2", "1"], ["3", "2"]] } },
      { ten: "Đề mẫu 2", d: { q: 2, ds: [["0", "5"], ["0", "4"], ["0", "2"]] } }
    ]
  });
  DS.push({
    id: "cpu-io", ten: "Điều phối hỗn hợp CPU – I/O", ngan: "CPU – I/O", tuan: "Tuần 10–11",
    algs: cap(OSV.dieuPhoi.TEN),
    themDong: ["0", "2 3 2"],
    thietBi: [["rieng", "I/O riêng"], ["ban", "P1 riêng, còn lại chung"], ["chung", "I/O chung"]],
    mau: [
      { ten: "Đề mẫu 1", d: { q: 2, th: "rieng", ghi: "", ds: [["0", "3 4 3"], ["1", "2 2 2"], ["2", "1 1 5"]] } },
      { ten: "Đề mẫu 2", d: { q: 5, th: "rieng", ghi: "1 đơn vị = 10 ms, quantum 50 ms là q = 5. Kết quả r, w, t nhân lại với 10 ms.", ds: [["0", "1 4 1 4 1 4 1 4 1"], ["0", "2 7 2 7 3"], ["0", "13 6 2"]] } }
    ]
  });
  DS.push({
    id: "tong-hop", ten: "Bài tổng hợp: thay trang + điều phối", ngan: "Bài tổng hợp", tuan: "Đề ôn tập",
    algs: [["1", "Yêu cầu 1: thay trang"], ["2", "Yêu cầu 2: chuỗi CPU – I/O"], ["3", "Yêu cầu 3: điều phối"]],
    mau: [{ ten: "Đề mẫu 1", d: { tt: "fifo", dp: "fcfs", p: 0, q: 2, swap: 2, cpu: 1, hai: false, ds: [["1 2 3 4 1 4 5 3 1 2 4 1", 3], ["1 2 3 1 5 2 4 3 6 5 3 4", 4], ["1 2 4 2 1 2 3 4 5 4 1 5", 4]] } }]
  });

  OSV.danhMuc = {
    ds: DS,
    tim: function (id) { return DS.filter(function (b) { return b.id === id; })[0] || DS[0]; },
    tenAlg: function (bai, alg) { return bai.algs.filter(function (a) { return a[0] === String(alg); })[0][1]; },
    deMau: function (bai, i) { return JSON.parse(JSON.stringify(bai.mau[i || 0].d)); }      // bản sao, sửa thoải mái
  };
})(globalThis.OSV = globalThis.OSV || {});
