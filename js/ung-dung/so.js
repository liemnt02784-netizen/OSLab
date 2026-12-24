// ĐỌC SỐ người dùng gõ vào, sai thì báo lỗi bằng lời. Kèm hàm làm tròn khi hiện kết quả.
(function (OSV) {
  function docDay(s, ten, o) {
    o = o || {};
    var tu = String(s).trim().split(/[\s,;\-–]+/).filter(Boolean);
    if (!tu.length) throw new Error(ten + ": chưa có số nào.");
    if (tu.length > (o.max || 40)) throw new Error(ten + ": tối đa " + (o.max || 40) + " số.");
    return tu.map(function (x) {
      if (!/^\d+$/.test(x)) throw new Error(ten + ": “" + x + "” không phải số nguyên không âm.");
      if (+x < (o.min || 0)) throw new Error(ten + ": mỗi số phải từ " + (o.min || 0) + " trở lên.");
      if (+x > (o.tran || 99999)) throw new Error(ten + ": " + x + " lớn quá, tối đa " + (o.tran || 99999) + ".");
      return +x;
    });
  }
  function docSo(s, ten, min, max) {
    var n = Number(s);
    if (String(s).trim() === "" || !Number.isInteger(n) || n < min || n > max) throw new Error(ten + " phải là số nguyên từ " + min + " đến " + max + ".");
    return n;
  }
  function lamTron(x) { return String(Math.round(x * 10) / 10); }

  OSV.so = { docDay: docDay, docSo: docSo, lamTron: lamTron };
})(globalThis.OSV = globalThis.OSV || {});
