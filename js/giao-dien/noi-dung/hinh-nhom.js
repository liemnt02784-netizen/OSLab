// HÌNH CỦA TỪNG NHÓM: dùng ở thanh bên và bảng hướng dẫn. Cùng nét, cùng màu với hình thẻ trang chủ.
(function (OSV) {
  var T = "#6D34D6", V = "#B99CF5", C = "#F59E42", X = "#19A79B";
  var HINH = {
    // thanh RAM có ba vùng: đã dùng, trống, đã dùng
    "cap-phat": '<path d="M12 5h24v38H12z" fill="#fff"/><path d="M12 5h24v12H12z" fill="' + T + '"/><path d="M12 28h24v9H12z" fill="' + C + '"/><path d="M12 37h24M6 11h6M6 22h6M6 33h6M36 11h6M36 22h6M36 33h6"/>',
    // trang này ra, trang kia vào
    "thay-trang": '<path d="M5 6h12l5 5v16H5z" fill="#fff"/><path d="M17 6v5h5M10 17h7M10 22h7"/><path d="M26 21h17v21H26z" fill="' + T + '"/><path d="M31 28h7M31 34h7" stroke="#fff"/><path d="M28 9h9v6m-4-3l4 4 4-4M20 39h-9v-6m-4 3l4-4 4 4" fill="none"/>',
    // mặt đĩa và tay đọc
    dia: '<circle cx="21" cy="27" r="17" fill="#fff"/><circle cx="21" cy="27" r="10.500" fill="' + V + '"/><circle cx="21" cy="27" r="3.500" fill="' + T + '"/><path d="M41 7L29 21" stroke-width="7"/><path d="M41 7L29 21" stroke="' + C + '" stroke-width="3"/><circle cx="41" cy="7" r="3.500" fill="' + C + '"/>',
    // con chip
    cpu: '<path d="M17 11V5M24 11V5M31 11V5M17 43v-6M24 43v-6M31 43v-6M11 17H5M11 24H5M11 31H5M43 17h-6M43 24h-6M43 31h-6"/><rect x="11" y="11" width="26" height="26" rx="3" fill="' + T + '"/><rect x="18" y="18" width="12" height="12" rx="1.500" fill="' + C + '"/>',
    // chip và ổ đĩa chuyền việc qua lại
    "cpu-io": '<path d="M10 7V3M17 7V3M7 11H3M7 18H3"/><rect x="7" y="7" width="15" height="15" rx="2.500" fill="' + T + '"/><path d="M25 30v10c0 2 4 3.500 9 3.500s9-1.500 9-3.500V30" fill="#fff"/><ellipse cx="34" cy="30" rx="9" ry="3.500" fill="' + X + '"/><path d="M27 11h8v8m-4-3l4 4 4-4M20 38h-7v-9m-4 3l4-4 4 4" fill="none"/>',
    // tờ đề ba câu
    "tong-hop": '<path d="M8 4h24l8 8v32H8z" fill="#fff"/><path d="M32 4v8h8"/><rect x="13" y="13" width="7" height="7" fill="' + T + '"/><rect x="13" y="24" width="7" height="7" fill="' + C + '"/><rect x="13" y="35" width="7" height="6" fill="' + X + '"/><path d="M25 17h9M25 28h9M25 38h9"/>'
  };
  OSV.hinhNhom = function (id) { return '<svg class="hinh-nhom" viewBox="0 0 48 48" fill="none" stroke="#1A1033" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + HINH[id] + "</svg>"; };
})(globalThis.OSV = globalThis.OSV || {});
