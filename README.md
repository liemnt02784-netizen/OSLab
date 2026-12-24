# OSLab

Web giải bài môn Lý thuyết hệ điều hành từng bước, theo cách thầy vẽ trên lớp. Giao diện neo-brutalism tím trắng.

Mở `index.html` bằng trình duyệt là dùng được, không cần cài gì.

| Bài | Thuật toán |
|---|---|
| Cấp phát bộ nhớ liên tục | First-fit, Best-fit, Worst-fit |
| Thay trang | FIFO, LRU, CLOCK, OPTIMAL |
| Lập lịch đĩa | FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK |
| Điều phối CPU | FCFS, SJF, SRTF, RR |
| Điều phối hỗn hợp CPU – I/O | như trên, I/O riêng / chung |
| Bài tổng hợp | thay trang → chuỗi CPU – I/O → điều phối |

## Cấu trúc

Chia lớp theo clean architecture, lớp ngoài gọi lớp trong, không có chiều ngược lại.

```
js/mien/                  thuật toán thuần, đưa số vào lấy các bước ra
js/ung-dung/              đọc đề, danh mục bài và đề mẫu, giải đề, trình phát
js/giao-dien/
  ve/                     vẽ bảng và sơ đồ (HTML, SVG)
  bai/                    form và khung kết quả của từng nhóm bài
  thanh-phan/             dropdown, thanh điều khiển, form đề, đoán bước, thanh bên, hướng dẫn từng chỗ
  noi-dung/               lời và hình: cách giải, hướng dẫn, mô tả, hình nhóm, hình thẻ
  trang/                  ráp các phần lại cho trang chủ, bài học, so sánh
css/                      nen, dropdown, huong-dan, hover, mỗi trang một tệp, man-hinh-nho nạp cuối
```

Thêm một nhóm bài: viết thuật toán ở `mien/`, khai báo ở `danh-muc.js` và `giai.js`, thêm màn hình ở `giao-dien/bai/`, lời hướng dẫn ở `noi-dung/huong-dan.js`, rồi thêm thẻ `<script>` vào các trang.

Dùng thẻ script thường, không dùng ES module, để mở thẳng tệp HTML vẫn chạy. Lời giảng từng bước đang nằm cùng thuật toán trong `mien/` vì nó mô tả chính bước đó.

## Kiểm thử

`node kiem-thu/kiem-thu.js` đối chiếu kết quả với các bài thầy đã giải. Bài kiểm thử cũng báo lỗi nếu lớp trong gọi nhầm lớp ngoài.
