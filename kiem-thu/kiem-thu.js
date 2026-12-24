// Đối chiếu phần tính với các bài thầy đã giải. Chạy: node kiem-thu/kiem-thu.js
["mien/cap-phat", "mien/thay-trang", "mien/dia", "mien/dieu-phoi", "ung-dung/so", "ung-dung/danh-muc", "ung-dung/giai", "ung-dung/trinh-phat"].forEach(function (f) { require("../js/" + f + ".js"); });
var OSV = globalThis.OSV, dat = 0, hong = 0;
function bang(ten, co, can) {
  var a = JSON.stringify(co), b = JSON.stringify(can);
  if (a === b) dat++; else { hong++; console.log("SAI  " + ten + "\n  ra  " + a + "\n  cần " + b); }
}
function r1(x) { return Math.round(x * 10) / 10; }

// --- Tuần 2: cấp phát ---
function cp(alg, m, p) { var k = OSV.capPhat.chay(alg, m, p).ketQua; return [k.viTri, k.con]; }
var m4 = [600, 500, 200, 300], p4 = [212, 417, 112, 426];
bang("bài 4 first", cp("first", m4, p4), [[0, 1, 0, -1], [276, 83, 200, 300]]);
bang("bài 4 best", cp("best", m4, p4), [[3, 1, 2, 0], [174, 83, 88, 88]]);
bang("bài 4 worst", cp("worst", m4, p4), [[0, 1, 0, -1], [276, 83, 200, 300]]);
var m6 = [100, 500, 200, 300, 600];
bang("bài 6 first", cp("first", m6, p4), [[1, 4, 1, -1], [100, 176, 200, 300, 183]]);
bang("bài 6 best", cp("best", m6, p4), [[3, 1, 2, 4], [100, 83, 88, 88, 174]]);
bang("bài 6 worst", cp("worst", m6, p4), [[4, 1, 4, -1], [100, 83, 200, 300, 276]]);
// Bài 5 theo ĐÚNG thứ tự vùng nhớ trong đề (bài làm cũ đã xếp giảm dần nên First-fit lệch)
bang("bài 5 first", cp("first", [200, 400, 600, 300, 500], [220, 250, 550, 320]), [[1, 2, -1, 2], [200, 180, 30, 300, 500]]);

// --- Tuần 3: thay trang ---
function cot(alg, s, f, o) {
  return OSV.thayTrang.chay(alg, s, f, o).ketQua.cot.map(function (c) { return c.loi ? c.fr.map(function (x) { return x === null ? "" : x; }).join(" ").trim() : ""; });
}
var s3 = [2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 2];
bang("FIFO", cot("fifo", s3, 3), ["2", "2 3", "", "2 3 1", "5 3 1", "5 2 1", "5 2 4", "", "3 2 4", "", "3 5 4", "3 5 2"]);
bang("LRU", cot("lru", s3, 3), ["2", "2 3", "", "2 3 1", "2 5 1", "", "2 5 4", "", "3 5 4", "3 5 2", "", ""]);
bang("CLOCK", cot("clock", s3, 3), ["2", "2 3", "", "2 3 1", "2 5 1", "", "2 5 4", "", "2 5 3", "", "", ""]);
bang("OPT", cot("opt", s3, 3), ["2", "2 3", "", "2 3 1", "2 3 5", "", "4 3 5", "", "", "2 3 5", "", ""]);
// file demo của thầy, 12 lượt 3 frame và 22 lượt 4 frame
bang("demo CLOCK 3", cot("clock", [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3), ["1", "1 2", "1 2 3", "4 2 3", "4 1 3", "4 1 2", "5 1 2", "", "", "3 1 2", "3 4 2", "3 4 5"]);
bang("demo CLOCK 3, bit và kim", (function () {
  var c = OSV.thayTrang.chay("clock", [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3).ketQua.cot;
  return [c.map(function (x) { return x.bit[1]; }).join(""), c.map(function (x) { return x.bit[2]; }).join(""), c.map(function (x) { return x.kim; }).join("")];
})(), ["000000011000", "000000001000", "120120111120"]);
var s22 = [1, 2, 3, 4, 5, 3, 4, 1, 6, 7, 8, 7, 8, 9, 7, 8, 9, 5, 4, 5, 4, 2];
bang("demo CLOCK 4", cot("clock", s22, 4), ["1", "1 2", "1 2 3", "1 2 3 4", "5 2 3 4", "", "", "5 1 3 4", "6 1 3 4", "6 7 3 4", "6 7 8 4", "", "", "6 7 8 9", "", "", "", "5 7 8 9", "4 7 8 9", "4 5 8 9", "", "4 5 2 9"]);
bang("demo LRU 4", cot("lru", s22, 4), ["1", "1 2", "1 2 3", "1 2 3 4", "5 2 3 4", "", "", "5 1 3 4", "6 1 3 4", "6 1 7 4", "6 1 7 8", "", "", "6 9 7 8", "", "", "", "5 9 7 8", "5 9 4 8", "", "", "5 9 4 2"]);

// Video tuần 3 của thầy (7mMBEAhPyPg): chuỗi 7 0 1 2 0 3…, bảng thầy viết tay
var sv = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1];
function pf(alg, f) { return OSV.thayTrang.chay(alg, sv, f).ketQua.loi; }
bang("video, số PF", [pf("fifo", 3), pf("fifo", 4), pf("opt", 3), pf("opt", 4), pf("lru", 3), pf("lru", 4), pf("clock", 3)], [15, 10, 9, 8, 12, 8, 11]);
bang("video FIFO 4", cot("fifo", sv, 4), ["7", "7 0", "7 0 1", "7 0 1 2", "", "3 0 1 2", "", "3 4 1 2", "", "", "3 4 0 2", "", "", "3 4 0 1", "2 4 0 1", "", "", "2 7 0 1", "", ""]);
bang("video OPT 4", cot("opt", sv, 4), ["7", "7 0", "7 0 1", "7 0 1 2", "", "3 0 1 2", "", "3 0 4 2", "", "", "", "", "", "1 0 4 2", "", "", "", "1 0 7 2", "", ""]);
bang("video LRU 4", cot("lru", sv, 4), ["7", "7 0", "7 0 1", "7 0 1 2", "", "3 0 1 2", "", "3 0 4 2", "", "", "", "", "", "3 0 1 2", "", "", "", "7 0 1 2", "", ""]);
bang("video LRU 4, Min", OSV.thayTrang.chay("lru", sv, 4).ketQua.cot.filter(function (c) { return c.thay; }).map(function (c) { return c.moc; }), [1, 3, 8, 12]);
// Mẹo đếm ngược phải luôn chọn đúng trang mà LRU thay, kể cả với chuỗi ngẫu nhiên
(function () {
  var sai = 0, hat = 7, lan = 0;
  for (var t = 0; t < 400; t++) {
    var ch = [], fr = 1 + t % 6;
    for (var j = 0; j < 25; j++) { hat = (hat * 1103515245 + 12345) % 2147483648; ch.push(Math.floor(hat / 65536) % 8); }
    OSV.thayTrang.chay("lru", ch, fr, { napSan: t % 2 === 1 }).buoc.forEach(function (b) { if (b.dem) { lan++; var d = b.dem[b.dem.length - 1]; if (d.so !== fr || ch[d.i] !== b.bo) sai++; } });
  }
  bang("LRU đếm ngược", [sai, lan > 0], [0, true]);
})();
bang("video CLOCK 3", cot("clock", sv, 3), ["7", "7 0", "7 0 1", "2 0 1", "", "2 0 3", "", "4 0 3", "4 0 2", "3 0 2", "", "", "", "3 1 2", "", "0 1 2", "", "0 1 7", "", ""]);
bang("video CLOCK 3, Next", (function () { var c = OSV.thayTrang.chay("clock", sv, 3).ketQua.cot; return [0, 1, 2].map(function (f) { return c.map(function (x) { return x.bit[f]; }).join(""); }).concat(c.map(function (x) { return x.kim + 1; }).join("")); })(), ["00000000000110000011", "00001011001110001001", "00000000000010100000", "23122112122223322111"]);

// --- Tuần 6: đĩa ---
var yc = [37, 14, 65, 67, 98, 122, 124, 183];
function d(alg, huong, o) { return OSV.dia.chay(alg, Object.assign({ dau: 70, yeuCau: yc, max: 199, huong: huong }, o)).ketQua.tong; }
bang("đĩa 0-199", [d("fcfs"), d("sstf"), d("scan", "xuong"), d("scan", "len"), d("cscan", "xuong"), d("cscan", "len"), d("look", "len"), d("look", "xuong"), d("clook", "xuong"), d("clook", "len")],
  [225, 225, 253, 314, 370, 395, 282, 225, 310, 335]);
var o5 = { dau: 143, max: 4999, yeuCau: [86, 1470, 913, 1774, 948, 1509, 1022, 1750, 130] };
bang("đĩa 0-4999", ["fcfs", "sstf", "scan", "look", "cscan", "clook"].map(function (a) { return d(a, "len", o5); }), [7081, 1745, 9769, 3319, 9985, 3363]);

// --- Điều phối hỗn hợp, demo 21.1A trong video ---
var demo = [{ den: 0, chuoi: [3, 4, 3] }, { den: 1, chuoi: [2, 2, 2] }, { den: 2, chuoi: [1, 1, 5] }];
function dp(alg, io, ds, q) {
  var k = OSV.dieuPhoi.chay(alg, ds || demo, { q: q || 2, io: io });
  return [k.ketQua.map(function (x) { return [x.r, x.w, x.t]; }), [r1(k.tb.r), r1(k.tb.w), r1(k.tb.t)]];
}
var RI = [0, 1, 2], CH = [0, 0, 0];
bang("I/O riêng FCFS", dp("fcfs", RI), [[[0, 0, 10], [2, 5, 11], [3, 8, 15]], [1.7, 4.3, 12]]);
bang("I/O riêng SJF", dp("sjf", RI), [[[0, 6, 16], [3, 6, 12], [1, 2, 9]], [1.3, 4.7, 12.3]]);
bang("I/O riêng SRTF", dp("srtf", RI), [[[0, 0, 10], [3, 5, 11], [1, 7, 14]], [1.3, 4, 11.7]]);
bang("I/O riêng RR", dp("rr", RI), [[[0, 5, 15], [1, 1, 7], [2, 7, 14]], [1, 4.3, 12]]);
bang("I/O chung FCFS", dp("fcfs", CH), [[[0, 0, 10], [2, 3, 11], [3, 5, 15]], [1.7, 2.7, 12]]);
bang("I/O chung SJF", dp("sjf", CH), [[[0, 0, 10], [3, 3, 11], [1, 5, 15]], [1.3, 2.7, 12]]);
bang("I/O chung SRTF", dp("srtf", CH), [[[0, 0, 10], [3, 3, 11], [1, 5, 15]], [1.3, 2.7, 12]]);
bang("I/O chung RR", dp("rr", CH), [[[0, 5, 16], [1, 1, 7], [2, 5, 13]], [1, 3.7, 12]]);
// Bài 10, bảng Excel của thầy trong video (FCFS, TH1)
var b10 = [{ den: 0, chuoi: [1, 4, 1, 4, 1, 4, 1, 4, 1] }, { den: 0, chuoi: [2, 7, 2, 7, 3] }, { den: 0, chuoi: [13, 6, 2] }];
bang("bài 10 FCFS TH1", OSV.dieuPhoi.chay("fcfs", b10, { io: RI }).doan.cpu.map(function (x) { return "P" + (x.p + 1) + ":" + x.a + "-" + x.b; }),
  ["P1:0-1", "P2:1-3", "P3:3-16", "P1:16-17", "P2:17-19", "P1:21-22", "P3:22-24", "P1:26-27", "P2:27-30", "P1:31-32"]);
// w = t - CPU - I/O - chờ I/O, phải đúng với mọi dữ liệu
var lech = 0;
for (var v = 0; v < 3000; v++) {
  var ng = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var ds = [], n = ng(1, 5);
  for (var i = 0; i < n; i++) { var c = []; for (var j = ng(1, 7); j > 0; j--) c.push(ng(1, 6)); ds.push({ den: ng(0, 8), chuoi: c }); }
  var k = OSV.dieuPhoi.chay(["fcfs", "sjf", "srtf", "rr"][v % 4], ds, { q: ng(1, 4), io: ds.map(function () { return ng(0, 1); }) });
  k.ketQua.forEach(function (x, i) {
    var tong = ds[i].chuoi.reduce(function (a, b) { return a + b; }, 0);
    var cho = k.doan.choIO.filter(function (z) { return z.p === i; }).reduce(function (a, z) { return a + z.b - z.a; }, 0);
    if (x.w !== x.t - tong - cho) lech++;
  });
  for (i = 1; i < k.doan.cpu.length; i++) if (k.doan.cpu[i].a < k.doan.cpu[i - 1].b) lech++;
}
bang("3000 bộ ngẫu nhiên", lech, 0);
// Chuỗi CPU-I/O
var kt = OSV.thayTrang.chay("fifo", [1, 2, 3, 4, 1, 4, 5, 3, 1, 2, 4, 1], 3, { napSan: true });
bang("chuỗi CPU-I/O P1 FIFO", OSV.thayTrang.vietChuoi(kt.ketQua, { swap: 2, cpu: 1 }).chuoi, [1, 2, 1, 2, 1, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 1, 2, 1]);

// --- Lớp ứng dụng: chạy được không cần trình duyệt ---
OSV.danhMuc.ds.forEach(function (b) {
  var loi = [];
  b.algs.forEach(function (a) { b.mau.forEach(function (_, i) {
    var r = OSV.giai(b.id, Object.assign(OSV.danhMuc.deMau(b, i), { alg: a[0] }));
    if (!r.buoc.length || (b.id !== "tong-hop" && (!r.ket.length || typeof r.moc(r.buoc[0]) !== "number"))) loi.push(a[0] + i);
  }); });
  bang("giải " + b.id, loi, []);
});
var nhatKy = [], may = OSV.trinhPhat({ tocDo: function () { return 1; }, khiTrangThai: function () {}, khiDoi: function () { nhatKy.push(may.vt); }, chan: function (d) { return d === 2; } });
may.nap(4); may.toi(1); may.toi(2); may.dat(2); may.toi(9); may.toi(-5);
bang("trình phát", nhatKy, [1, 2, 3, 0]);

// --- Kiến trúc: lớp trong không được gọi lớp ngoài ---
var fs = require("fs"), path = require("path"), goc = path.join(__dirname, "..");
function tep(d) { return fs.readdirSync(d).reduce(function (a, f) { var p = path.join(d, f); return a.concat(fs.statSync(p).isDirectory() ? tep(p) : p); }, []); }
function pham(lop, cam) { return tep(path.join(goc, "js", lop)).filter(function (p) { return cam.test(fs.readFileSync(p, "utf8").replace(/\/\/.*$/gm, "")); }).map(function (p) { return path.relative(goc, p); }); }
bang("miền không biết lớp ngoài", pham("mien", /\b(document|window|location)\b|OSV\.(so|danhMuc|giai|trinhPhat|ve|oNhap|manHinh)\b/), []);
bang("ứng dụng không biết giao diện", pham("ung-dung", /\b(document|window|location)\b|OSV\.(ve|oNhap|manHinh|dropdown|dieuKhien)\b/), []);
["index.html", "hoc.html", "so-sanh.html"].forEach(function (f) {
  var h = fs.readFileSync(path.join(goc, f), "utf8"), m = h.match(/(?:src|href)="(?:js|css)\/[^"]+"/g).map(function (x) { return x.split('"')[1]; });
  bang(f + " nạp đủ tệp", m.filter(function (x) { return !fs.existsSync(path.join(goc, x)); }), []);
});

console.log("\nĐạt " + dat + ", hỏng " + hong);
process.exit(hong ? 1 : 0);
