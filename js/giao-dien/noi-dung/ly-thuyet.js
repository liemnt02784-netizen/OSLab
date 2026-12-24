// TAB "CÁCH GIẢI": mỗi thuật toán một bài riêng gồm ý tưởng, các bước, ví dụ, chỗ dễ sai.
// Ví dụ lấy từ chính bộ giải với đề mẫu 1, nên luôn khớp với tab Chạy thử.
(function (OSV) {
  function muc(ten, ds, so) { return ds.length ? "<h2>" + ten + "</h2><" + (so ? "ol" : "ul") + "><li>" + ds.join("</li><li>") + "</li></" + (so ? "ol" : "ul") + ">" : ""; }
  function so(s) { return s.trim().split(/\s+/).map(Number); }
  function html(b) { return b.html; }
  function gon(n) { return Math.round(n * 10) / 10; }

  // ---------- 1. Cấp phát ----------
  function capPhat(chon) {
    return ["Kẻ bảng: dòng <b>M</b> ghi kích thước các vùng nhớ, dòng <b>còn lại</b> lúc đầu bằng M, mỗi tiến trình một dòng.", "Lấy tiến trình theo đúng thứ tự P1, P2…"]
      .concat(chon, "Trừ kích thước tiến trình vào dòng <b>còn lại</b> của vùng đó.", "Không vùng nào đủ thì ghi <b>TREO</b>, rồi xét tiến trình kế tiếp.");
  }
  var SO_CON_LAI = "Luôn so với phần <b>còn lại</b>, không so với kích thước ban đầu.", PHAN_MANH = "Tổng chỗ trống đủ mà vẫn treo là <b>phân mảnh ngoại</b>.";

  // ---------- 2. Thay trang ----------
  function thayTrang(khiTrung, khiNap, khiThay) {
    return ["Đánh số lượt 1, 2, 3… trên chuỗi tham chiếu, mỗi frame một dòng.",
      "Trang <b>đã có</b> trong frame là trúng: gạch dọc cột đó." + khiTrung,
      "Trang <b>chưa có</b> là lỗi trang: chép lại các frame. Còn frame trống thì nạp vào và <b>khoanh</b> lại." + khiNap]
      .concat(khiThay, "Đếm số cột không gạch, ghi <b>… PF</b>.");
  }
  var NAP_TRONG = "Nạp vào frame trống vẫn tính là lỗi trang, trừ khi đề nói trang đó đã nạp sẵn.";

  // ---------- 3. Đĩa ----------
  function dia(di) {
    return ["Kẻ trục từ 0 tới cylinder cuối, đánh dấu các yêu cầu và vị trí đầu đọc."].concat(di, "Mỗi lần đi vẽ một đoạn xuống phía dưới, ghi quãng đường |đích − hiện tại|.", "Cộng tất cả các đoạn.");
  }
  var NHAY = "Nhớ <b>cộng cả quãng nhảy</b>. Một số sách bỏ qua quãng này, tắt cộng được ở phần nhập.";

  // ---------- 4, 5. Điều phối ----------
  function dieuPhoi(chon, io) {
    return ["Kẻ trục thời gian ở trên, mỗi tiến trình một dòng" + (io ? ", thêm các dòng I/O" : "") + ", dưới cùng là hàng <b>Ready</b>.",
      "Tại mỗi thời điểm ghi ai đang nằm trong Ready, dạng P<sub>số</sub><sup>CPU còn cần</sup>. Ready rỗng thì ghi “/”."]
      .concat(chon, "Vẽ nét liền khi đang dùng CPU, nét đứt khi chờ trong Ready, đánh dấu × khi kết thúc.")
      .concat(io ? ["Hết một lần CPU thì sang I/O, xong I/O thì quay về Ready. <b>I/O riêng</b>: mỗi tiến trình một dòng, chạy song song được. <b>I/O chung</b>: một dòng, ai đến trước dùng trước."] : []);
  }
  var CHI_SO = muc("Tính r, w, t", ["<b>r</b> (response) = lúc được cấp CPU lần đầu − lúc đến.", "<b>w</b> (waiting) = tổng các đoạn nét đứt, tức thời gian nằm trong Ready.", "<b>t</b> (turnaround) = lúc kết thúc − lúc đến."]);
  var W_IO = ["Công thức <b>w = t − CPU</b> chỉ đúng khi không có I/O. Có I/O thì cứ cộng các đoạn nét đứt.", "Chờ thiết bị I/O không tính vào w, vì lúc đó tiến trình ở Waiting chứ không ở Ready."];
  var CUNG_LUC = "Nhiều tiến trình vào Ready cùng lúc thì xếp: tiến trình mới đến, rồi tiến trình vừa xong I/O";
  var DP = {
    fcfs: {
      y: "Ai vào Ready trước thì được CPU trước, giống xếp hàng mua vé. Đã được CPU thì giữ tới khi xong lần CPU đó, tức là <b>độc quyền</b> (non-preemptive).",
      chon: ["CPU rảnh thì <b>khoanh người đứng đầu</b> Ready.", "Cho chạy hết lần CPU đó, không ai được giành."],
      sai: ["Không so thời gian CPU dài hay ngắn, chỉ nhìn thứ tự vào hàng.", "Một tiến trình dài đứng đầu làm cả hàng phải chờ (convoy effect)."],
      saiIO: ["Xong I/O thì vào <b>cuối hàng</b> Ready, không được lấy lại chỗ cũ."]
    },
    sjf: {
      y: "Ưu tiên việc ngắn nhất để thời gian chờ trung bình nhỏ. Đã được CPU thì giữ tới khi xong lần CPU đó, tức là <b>độc quyền</b> (non-preemptive).",
      chon: ["CPU rảnh thì <b>khoanh người có số mũ nhỏ nhất</b> trong Ready. Bằng nhau thì lấy ai vào Ready trước.", "Cho chạy hết lần CPU đó, dù có người ngắn hơn vừa tới."],
      sai: ["Chỉ so những người <b>đang nằm trong Ready</b> lúc CPU rảnh, chưa đến thì chưa được xét.", "Có người ngắn hơn tới giữa chừng cũng không giành CPU. Giành là SRTF."],
      saiIO: ["Chỉ so <b>lần CPU hiện tại</b>, không cộng các lần CPU sau."]
    },
    srtf: {
      y: "Giống SJF nhưng được <b>giành CPU</b>, tức là <b>không độc quyền</b> (preemptive): lúc nào cũng để người còn ít thời gian nhất chạy.",
      chon: ["CPU rảnh thì <b>khoanh người có số mũ nhỏ nhất</b> trong Ready.", "Mỗi khi có người mới vào Ready, so với phần <b>còn lại</b> của người đang chạy. Nhỏ hơn hẳn thì giành CPU, người đang chạy quay về Ready với số mũ là phần còn lại."],
      sai: ["<b>Bằng nhau thì không giành</b>, người đang chạy chạy tiếp.", "So với phần còn lại, không so với thời gian CPU ban đầu."],
      saiIO: ["Người vừa xong I/O cũng giành được CPU, không chỉ người mới đến.", "Chỉ so <b>lần CPU hiện tại</b>, không cộng các lần CPU sau."]
    },
    rr: {
      y: "Chia đều CPU: mỗi lượt được chạy tối đa <b>q</b> đơn vị (quantum), chưa xong thì về cuối hàng chờ lượt sau. Đây là kiểu <b>không độc quyền</b> (preemptive).",
      chon: ["CPU rảnh thì <b>khoanh người đứng đầu</b> Ready.", "Cho chạy tối đa q đơn vị. Xong sớm thì nhường CPU ngay, còn dư thì về <b>cuối hàng</b> với số mũ là phần còn lại."],
      sai: [CUNG_LUC + ", cuối cùng mới tới tiến trình <b>vừa hết q</b>. Đảo thứ tự này là sai cả bài.", "Hết q mà Ready rỗng thì chính nó được chạy tiếp lượt mới."],
      saiIO: ["Hết lần CPU trước khi hết q thì sang I/O luôn. Lần sau được cấp đủ q mới, không cộng phần dư."]
    }
  };

  var BAI = {
    "cap-phat": {
      first: { y: "Dò các vùng nhớ từ trái sang phải, gặp vùng <b>đủ chỗ đầu tiên</b> thì đặt vào luôn. Nhanh vì không cần xem hết các vùng.", buoc: capPhat(["Dò <b>từ trái sang</b>, luôn bắt đầu lại từ vùng 1. Gặp vùng có còn lại ≥ kích thước cần thì dừng và đặt vào."]),
        sai: ["<b>Không được xếp lại vùng nhớ.</b> Kết quả phụ thuộc thứ tự vùng trong đề, tự xếp tăng hay giảm dần là có thể ra khác.", "Tiến trình sau vẫn dò lại từ vùng 1, không dò tiếp từ chỗ vừa đặt.", SO_CON_LAI, PHAN_MANH] },
      best: { y: "Chọn vùng <b>vừa khít nhất</b>, để dành các vùng lớn cho tiến trình lớn đến sau.", buoc: capPhat(["Xem <b>hết</b> các vùng, giữ lại những vùng có còn lại ≥ kích thước cần.", "Trong số đó lấy vùng còn lại <b>nhỏ nhất (MIN)</b>. Bằng nhau thì lấy vùng bên trái."]),
        sai: ["MIN chỉ tính trong các vùng <b>đủ chỗ</b>, không phải nhỏ nhất cả bảng.", SO_CON_LAI, "Hay để lại những mẩu trống rất nhỏ khó dùng tiếp.", PHAN_MANH] },
      worst: { y: "Chọn vùng <b>rộng nhất</b>, để phần thừa còn đủ lớn cho tiến trình khác dùng tiếp.", buoc: capPhat(["Xem <b>hết</b> các vùng, lấy vùng còn lại <b>lớn nhất (MAX)</b>. Bằng nhau thì lấy vùng bên trái.", "Vùng lớn nhất mà vẫn không đủ thì chắc chắn không vùng nào đủ."]),
        sai: ["Sau mỗi lần cấp phải <b>tìm MAX lại</b>, vì vùng vừa cấp có thể không còn lớn nhất.", SO_CON_LAI, "Vùng lớn bị xé nhỏ sớm nên tiến trình lớn đến sau dễ bị treo.", PHAN_MANH] }
    },
    "thay-trang": {
      fifo: { y: "Trang nào <b>vào frame trước</b> thì bị đẩy ra trước, giống xếp hàng. Không quan tâm trang đó có hay dùng hay không.", buoc: thayTrang(" Không đổi gì trong frame.", "", ["Hết frame trống: tìm trang có <b>vòng khoanh cũ nhất</b> (vào sớm nhất), thay trang mới vào đúng frame đó."]),
        sai: ["Trúng <b>không làm trang trẻ lại</b>, thứ tự vào vẫn giữ nguyên. Đây là chỗ khác LRU.", "Thêm frame có khi lại lỗi nhiều hơn (nghịch lý Belady). Thử đề mẫu 4: 3 frame lỗi 9 lần, 4 frame lỗi 10 lần.", NAP_TRONG] },
      lru: { y: "Trang nào <b>lâu nhất chưa được dùng</b> thì nhiều khả năng sắp tới cũng không cần, nên đẩy nó ra. LRU nhìn <b>về trước</b>, tức các lượt đã qua.", buoc: thayTrang("", "", ["Hết frame trống: <b>đếm ngược</b> từ lượt ngay trước, chỉ đếm <b>trang khác nhau</b>, gặp trang đã đếm thì bỏ qua.", "Đếm đủ <b>bằng số frame</b> thì dừng. Trang cuối cùng đếm tới là trang bị thay."]),
        sai: ["Đừng lấy số lượt trừ thẳng cho số frame, vì ở giữa có thể có trang trùng.", "Lượt trúng cũng tính là vừa dùng, nên vẫn phải đếm.", NAP_TRONG] },
      clock: { y: "Gần giống FIFO nhưng cho trang <b>cơ hội thứ hai</b>: trang nào được dùng lại thì có bit = 1 và được tha một lần khi kim quét tới.", buoc: thayTrang(" Bật bit của nó lên 1, <b>kim đứng yên</b>.", " Bit của nó bằng 0, kim chuyển sang frame kế tiếp.", ["Hết frame trống: nhìn frame kim đang chỉ. <b>Bit 1</b> thì hạ về 0 rồi đi tiếp, <b>bit 0</b> thì thay trang ở đó và kim sang frame kế tiếp.", "Ghi bit vào phần <b>Next</b> ở mọi cột, gạch chân bit mà kim đang chỉ. Cột ban đầu các bit bằng 0, kim ở frame 1."]),
        sai: ["Cột trúng vẫn phải ghi bit.", "Kim chỉ chạy khi nạp hoặc thay trang, không chạy khi trúng.", "Nhiều sách nạp trang với bit = 1, kết quả có thể khác. Bật tùy chọn ở phần nhập để so sánh.", NAP_TRONG] },
      opt: { y: "Đẩy trang <b>lâu nhất nữa mới dùng lại</b>. OPTIMAL nhìn <b>về sau</b> nên lỗi ít nhất, nhưng máy thật không biết trước tương lai, chỉ dùng làm mốc so sánh.", buoc: thayTrang(" Viết lại trang đó với số mũ mới.", " Ghi <b>số mũ</b> là lượt kế tiếp dùng lại trang đó, không dùng nữa thì ghi ∞.", ["Hết frame trống: tìm số mũ <b>lớn nhất (Max)</b>, thay trang đó."]),
        sai: ["Số mũ là lượt dùng lại <b>gần nhất ở phía sau</b>, không phải lần dùng cuối cùng.", "Nhiều trang cùng ∞ thì thay frame nằm trên cùng.", NAP_TRONG] }
    },
    dia: {
      fcfs: { y: "Yêu cầu nào <b>đến trước phục vụ trước</b>, đúng thứ tự trong đề. Công bằng, nhưng đầu đọc hay chạy qua chạy lại.", buoc: dia(["Đi lần lượt tới từng yêu cầu theo thứ tự đề cho."]), sai: ["Không sắp xếp lại các yêu cầu.", "Đừng quên đoạn đầu tiên, từ vị trí đầu đọc tới yêu cầu thứ nhất."] },
      sstf: { y: "Mỗi lần đều đi tới yêu cầu <b>gần đầu đọc nhất</b>, để đoạn kế tiếp ngắn nhất.", buoc: dia(["Tính khoảng cách từ <b>vị trí hiện tại</b> tới các yêu cầu còn lại, đi tới cái gần nhất.", "Tới nơi thì tính lại khoảng cách rồi chọn tiếp."]), sai: ["Khoảng cách tính từ chỗ đầu đọc <b>đang đứng</b>, không tính từ vị trí ban đầu.", "Yêu cầu ở xa có thể phải chờ rất lâu (starvation)."] },
      scan: { y: "Giống <b>thang máy</b>: đi hết một chiều tới tận biên, rồi quay đầu phục vụ phần còn lại.", buoc: dia(["Đi theo chiều đề cho, gặp yêu cầu nào phục vụ yêu cầu đó, tới tận <b>biên</b>.", "Quay đầu, phục vụ các yêu cầu còn lại theo chiều ngược."]), sai: ["Phải chạm <b>biên</b> rồi mới quay đầu. Quay ở yêu cầu cuối là LOOK.", "Phía bên kia không còn yêu cầu nào thì dừng ở yêu cầu cuối, không cần chạy tới biên."] },
      cscan: { y: "Chỉ phục vụ theo <b>một chiều</b>. Tới biên thì nhảy về biên bên kia rồi đi tiếp cùng chiều, để thời gian chờ đều hơn SCAN.", buoc: dia(["Đi theo chiều đề cho tới tận <b>biên</b>.", "<b>Nhảy</b> về biên bên kia (nét đứt), trên đường nhảy không phục vụ ai.", "Đi tiếp <b>cùng chiều</b> cho hết yêu cầu."]), sai: [NHAY, "Sau khi nhảy vẫn đi cùng chiều cũ, không quay đầu."] },
      look: { y: "Như SCAN nhưng <b>nhìn trước</b>: hết yêu cầu phía trước thì quay đầu ngay, không chạy tới biên.", buoc: dia(["Đi theo chiều đề cho tới <b>yêu cầu xa nhất</b> ở phía đó.", "Quay đầu, phục vụ các yêu cầu còn lại theo chiều ngược."]), sai: ["Không đi tới biên. Có đoạn chạm 0 hoặc cylinder cuối mà đó không phải yêu cầu là làm nhầm sang SCAN."] },
      clook: { y: "Như C-SCAN nhưng không chạm biên: tới yêu cầu xa nhất thì <b>nhảy thẳng</b> về yêu cầu xa nhất phía bên kia, rồi đi tiếp cùng chiều.", buoc: dia(["Đi theo chiều đề cho tới <b>yêu cầu xa nhất</b> ở phía đó.", "<b>Nhảy</b> về yêu cầu xa nhất phía bên kia (nét đứt).", "Đi tiếp <b>cùng chiều</b> cho hết yêu cầu."]), sai: [NHAY, "Nhảy về <b>yêu cầu</b> xa nhất, không nhảy về biên."] }
    },
    "tong-hop": {
      1: { y: "Chạy thay trang <b>riêng cho từng tiến trình</b>, mỗi tiến trình có chuỗi trang và số frame của nó. Kết quả cần lấy là lượt nào lỗi trang.", buoc: ["Lấy chuỗi tham chiếu và số frame của P1.", "Trang đầu tiên <b>đã nạp sẵn</b> nên không tính lỗi trang.", "Giải thay trang như bài thường, ghi lại các lượt lỗi trang.", "Làm lại với P2, P3."], sai: ["Các tiến trình không dùng chung frame.", "Cột 1 không gạch nhưng cũng không đếm vào PF, vì trang đầu đã nạp sẵn."] },
      2: { y: "Đổi kết quả thay trang thành <b>chuỗi CPU – I/O</b>: mỗi lượt dùng trang tốn CPU, lượt nào lỗi trang thì phải làm I/O (swap) trước.", buoc: ["Đọc bảng thay trang từ trái sang.", "Lượt <b>lỗi trang</b>: ghi I/O 2 rồi CPU 1.", "Lượt <b>trúng</b>: chỉ có CPU 1, nên cộng dồn vào lần CPU ngay trước.", "Viết thành chuỗi CPU – I/O – CPU…, bắt đầu bằng CPU của lượt 1."],
        vd: ["Lượt 1 đã nạp sẵn: CPU <b>1</b>.", "Lượt 2 lỗi trang: thêm I/O 2, CPU 1, thành <b>1 – 2 – 1</b>.", "Gặp lượt trúng ngay sau đó thì lần CPU cuối từ 1 thành 2: <b>1 – 2 – 2</b>."], sai: ["Trúng nhiều lượt liên tiếp thì cộng dồn hết vào một lần CPU, không viết rời.", "<b>Thay trang tốn 2 ms hay 4 ms?</b> Đề chưa nói rõ. Web tính 2 ms mỗi lỗi trang, cần tính cả swap-out lẫn swap-in thì bật tùy chọn gấp đôi."] },
      3: { y: "Lấy ba chuỗi CPU – I/O ở yêu cầu 2 đem <b>điều phối</b> như bài hỗn hợp CPU – I/O.", buoc: ["Viết chuỗi CPU – I/O của P1, P2, P3 lên đầu bài.", "Kẻ trục thời gian, mỗi tiến trình một dòng CPU và <b>một dòng I/O riêng</b>, dưới cùng là hàng Ready.", "Chọn tiến trình theo thuật toán đề yêu cầu (FCFS, SJF, SRTF hoặc RR).", "Tính r, w, t cho từng tiến trình rồi lấy trung bình."], sai: ["Sai một lỗi trang ở yêu cầu 1 là lệch cả phần này, nên kiểm lại chuỗi trước khi vẽ.", "Đề không cho thời điểm đến, web lấy cả ba cùng đến lúc 0."].concat(W_IO) }
    }
  };

  // ---------- ví dụ từ đề mẫu 1 ----------
  function viDu(id, alg, d) {
    var k;
    if (id === "cap-phat") {
      k = OSV.capPhat.chay(alg, so(d.vung), so(d.tt));
      return ["Vùng nhớ " + d.vung.split(" ").join(", ") + ". Tiến trình cần " + d.tt.split(" ").join(", ") + "."].concat(k.buoc.filter(function (b) { return b.chon >= 0 || b.xong || /TREO/.test(b.html); }).map(html));
    }
    if (id === "thay-trang") {
      k = OSV.thayTrang.chay(alg, so(d.chuoi), +d.frame, d);
      var tu = k.buoc.filter(function (b) { return b.nanNhan >= 0; }).slice(0, 3);
      return ["Chuỗi " + d.chuoi + ", " + d.frame + " frame. Ba lần thay trang đầu tiên:"].concat(tu.map(function (b) { return "Lượt " + (b.i + 1) + " cần trang " + k.chuoi[b.i] + ". " + b.html; }), "Cả chuỗi: <b>" + k.ketQua.loi + " PF</b>.");
    }
    if (id === "dia") {
      k = OSV.dia.chay(alg, { dau: +d.dau, yeuCau: so(d.yc), max: +d.max, huong: d.huong, tinhNhay: d.nhay }).ketQua;
      return ["Đầu đọc ở " + d.dau + ", đĩa 0–" + d.max + ", yêu cầu " + so(d.yc).join(", ") + (alg === "fcfs" || alg === "sstf" ? "." : ", đi lên trước."),
        "Đường đi: " + [d.dau].concat(k.diem.map(function (x) { return (x.loai === "nhay" ? "(nhảy) " : "") + x.c; })).join(" → ") + ".",
        "Tổng: " + k.diem.map(function (x) { return x.kc; }).join(" + ") + " = <b>" + k.tong + "</b>."];
    }
    var ds = d.ds.map(function (x) { return { den: +x[0], chuoi: so(x[1]) }; });
    k = OSV.dieuPhoi.chay(alg, ds, { q: +d.q });
    function tb(k) { return "r = " + gon(k.tb.r) + ", w = " + gon(k.tb.w) + ", t = " + gon(k.tb.t); }
    var kq = ["Trung bình" + (id === "cpu-io" ? " (I/O riêng)" : "") + ": <b>" + tb(k) + "</b>."];
    if (id === "cpu-io") kq.push("Trung bình (I/O chung): <b>" + tb(OSV.dieuPhoi.chay(alg, ds, { q: +d.q, io: ds.map(function () { return 0; }) })) + "</b>.");
    return [ds.map(function (x, i) { return "P" + (i + 1) + " đến lúc " + x.den + ", " + (id === "cpu-io" ? "chuỗi CPU – I/O " + x.chuoi.join(" – ") : "cần " + x.chuoi[0]); }).join("; ") + (alg === "rr" ? "; q = " + d.q : "") + ". Các lần cấp CPU đầu tiên:"]
      .concat(k.buoc.filter(function (b) { return b.pha === "cap" || /giành CPU/.test(b.html); }).slice(0, 5).map(html), kq);
  }

  OSV.lyThuyet = function (id, alg, mau) {
    var b, io = id === "cpu-io", dp = io || id === "cpu";
    if (dp) {
      var g = DP[alg];
      b = { y: g.y, buoc: dieuPhoi(g.chon, io), sai: g.sai.concat(io ? g.saiIO.concat(W_IO) : []) };
    } else b = BAI[id][alg];
    var vd = b.vd || (id === "tong-hop" ? [] : viDu(id, alg, mau));
    return "<h2>Ý tưởng</h2><p>" + b.y + "</p>" + muc("Các bước giải", b.buoc, true) + (dp ? CHI_SO : "") + (b.vd ? muc("Ví dụ", vd) : vd.length ? "<h2>Ví dụ với đề mẫu 1</h2><p>" + vd[0] + "</p><ul><li>" + vd.slice(1).join("</li><li>") + "</li></ul>" : "") + muc("Chỗ dễ sai", b.sai);
  };
})(globalThis.OSV = globalThis.OSV || {});
