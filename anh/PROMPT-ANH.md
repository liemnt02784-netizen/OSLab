# Prompt tạo ảnh cho các thẻ ở trang chủ

Cách làm:

1. Mở ChatGPT, dán **một** prompt bên dưới mỗi lần, mỗi prompt ra một ảnh.
2. Ưng ảnh đầu tiên rồi thì ở **cùng cuộc chat** dán prompt kế tiếp, thêm câu: *“Giữ đúng phong cách, độ dày viền và màu của ảnh trước.”*
3. Tải ảnh về, đổi tên đúng như tiêu đề của prompt, bỏ vào thư mục `anh/the/`. Tải lại trang là ảnh hiện lên.

Ảnh phải là `.png`. Thẻ nào chưa có ảnh thì web dùng hình vẽ sẵn, nên làm dần cũng được.
Ở mục "Tất cả", mỗi chủ đề hiện 3 thẻ đầu, nên làm 3 ảnh đầu của mỗi chủ đề trước.

## Cấp phát bộ nhớ

### `cap-phat-first.png` (First-fit)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: bốn chiếc kệ trống xếp thành hàng từ trái sang, độ rộng khác nhau: vừa, to nhất, nhỏ, hơi to. Một thùng hàng vừa được đặt vào chiếc kệ đầu tiên bên trái, có mũi tên chỉ xuống kệ đó. Ba kệ còn lại trống.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho thùng hàng. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `cap-phat-best.png` (Best-fit)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: bốn chiếc kệ trống xếp thành hàng, độ rộng khác nhau. Thùng hàng nằm trong chiếc kệ nhỏ nhất vừa khít nó, gần như không còn khe hở. Ba kệ rộng hơn để trống.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho thùng hàng. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `cap-phat-worst.png` (Worst-fit)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: bốn chiếc kệ trống xếp thành hàng, độ rộng khác nhau. Một thùng hàng nhỏ nằm trong chiếc kệ rộng nhất, còn thừa rất nhiều chỗ bên cạnh. Ba kệ hẹp hơn để trống.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho thùng hàng. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

## Thay trang

### `thay-trang-fifo.png` (FIFO)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: ba tờ giấy đứng xếp hàng ngang trong một khay. Tờ ở đầu hàng bên phải đang bị đẩy ra ngoài theo mũi tên, một tờ mới đang đi vào từ cuối hàng bên trái.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho tờ giấy bị đẩy ra. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `thay-trang-lru.png` (LRU)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: ba tờ giấy trên kệ, hai tờ sạch mới, một tờ phủ mạng nhện và bụi vì lâu không ai dùng đang bị một bàn tay rút ra. Cạnh đó có chiếc đồng hồ với mũi tên quay ngược về quá khứ.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho tờ giấy bị rút ra. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `thay-trang-clock.png` (CLOCK)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một mặt đồng hồ tròn lớn, quanh viền có bốn tờ giấy ở vị trí 12, 3, 6, 9 giờ. Ba tờ có gắn một lá cờ nhỏ, một tờ không có cờ. Kim đồng hồ đang chỉ vào tờ không có cờ.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho tờ giấy bị kim chỉ. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `thay-trang-opt.png` (OPTIMAL)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một quả cầu pha lê đặt trên đế, bên trong thấy một tờ giấy và con đường dài dẫn ra xa. Bên cạnh là hai tờ giấy đang đứng yên.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho tờ giấy trong quả cầu. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

## Lập lịch đĩa

### `dia-fcfs.png` (FCFS)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một đĩa cứng tròn nhìn từ trên với cần đọc. Trên mặt đĩa có năm chấm nối nhau bằng một đường gấp khúc chạy qua chạy lại lộn xộn từ trong ra ngoài.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho chấm xuất phát. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `dia-sstf.png` (SSTF)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một đĩa cứng tròn nhìn từ trên với cần đọc. Đầu cần đọc vươn tới chấm nằm gần nó nhất bằng một mũi tên ngắn, các chấm khác ở xa.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho chấm gần nhất. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `dia-scan.png` (SCAN)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một chiếc thang máy trong giếng thang đang chạy lên tới tận tầng trên cùng, có mũi tên dài đi lên chạm trần rồi mũi tên vòng xuống. Vài tầng có người đứng đợi.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho buồng thang máy. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `dia-cscan.png` (C-SCAN)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một chiếc thang máy trong giếng thang chạy lên tới tận trần, sau đó một mũi tên nét đứt đưa nó về thẳng tầng dưới cùng để đi lên lại, tạo thành vòng một chiều.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho buồng thang máy. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `dia-look.png` (LOOK)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một chiếc thang máy quay đầu ngay ở tầng có người đợi cao nhất, các tầng phía trên trống và tối. Trên nóc thang có một đôi mắt đang nhìn lên.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho buồng thang máy. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `dia-clook.png` (C-LOOK)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một chiếc thang máy dừng ở tầng có người đợi cao nhất, một mũi tên nét đứt đưa nó về thẳng tầng có người đợi thấp nhất. Tầng trên cùng và dưới cùng đều trống.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho buồng thang máy. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

## Điều phối CPU

### `cpu-fcfs.png` (FCFS)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: ba nhân vật nhỏ xếp hàng ngay ngắn trước một con chip CPU lớn, người đầu hàng đang bước vào chip.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho người đầu hàng. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `cpu-sjf.png` (SJF)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: ba nhân vật ôm ba chồng hộp cao thấp khác nhau đứng trước một con chip CPU lớn. Người ôm chồng thấp nhất được mời vào trước.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho người ôm chồng thấp nhất. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `cpu-srtf.png` (SRTF)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một con chip CPU lớn có ghế ngồi. Một nhân vật ôm một hộp nhỏ đang chen vào ghế, nhân vật ôm chồng hộp cao phải đứng dậy nhường chỗ.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho người chen vào. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `cpu-rr.png` (RR)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: ba nhân vật đứng thành vòng tròn quanh một con chip CPU, các mũi tên cong nối họ thành vòng xoay, giữa có chiếc đồng hồ cát nhỏ.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho đồng hồ cát. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

## CPU – I/O

### `cpu-io-fcfs.png` (FCFS có I/O)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: bên trái là con chip CPU, bên phải là chiếc máy in. Ba nhân vật xếp hàng trước CPU, hai mũi tên cong nối CPU với máy in thành vòng qua lại.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho người đầu hàng. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `cpu-io-sjf.png` (SJF có I/O)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: bên trái là con chip CPU, bên phải là chiếc máy in. Người cầm hộp nhỏ nhất bước vào CPU, người khác đang đứng đợi giấy ở máy in.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho người cầm hộp nhỏ nhất. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `cpu-io-srtf.png` (SRTF có I/O)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một nhân vật chạy từ chiếc máy in bên phải về con chip CPU bên trái, tay cầm một hộp nhỏ, người đang ngồi ở CPU giật mình đứng dậy.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho người đang chạy về. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `cpu-io-rr.png` (RR có I/O)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: con chip CPU với đồng hồ cát phía trên và chiếc máy in bên cạnh. Hai vòng mũi tên: một vòng quay lại hàng đợi, một vòng đi qua máy in.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho đồng hồ cát. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

## Bài tổng hợp

### `tong-hop-1.png` (Yêu cầu 1: thay trang)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: ba chồng giấy của ba người khác nhau, mỗi chồng nằm trong một khay riêng có số ngăn khác nhau, có một tờ đang được đổi ở khay giữa.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho tờ đang được đổi. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `tong-hop-2.png` (Yêu cầu 2: chuỗi CPU – I/O)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một chuỗi năm mắt xích nằm ngang, xen kẽ hình con chip CPU và hình chiếc ổ đĩa.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho mắt xích ở giữa. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```

### `tong-hop-3.png` (Yêu cầu 3: điều phối)

```text
Vẽ một hình minh họa ngang tỉ lệ 3:2 (1536×1024) cho thẻ bài học về hệ điều hành.
Nội dung: một bảng kế hoạch lớn với ba hàng thanh ngang dài ngắn so le nhau như biểu đồ Gantt, một con chip CPU nhỏ gắn ở góc bảng.
Phong cách: icon phẳng kiểu neo-brutalism dễ thương, hình khối đơn giản, viền rất dày màu tím than #1A1033, bóng cứng lệch xuống góc phải cùng màu viền, màu phẳng không chuyển sắc. Bảng màu: tím #6D34D6, tím nhạt #B99CF5, trắng, và một điểm nhấn cam #F59E42 cho một thanh ngang. Nền trơn một màu tím rất nhạt #EBE1FD.
Bố cục: vật thể nằm giữa, chừa lề rộng bốn phía, tối đa 5 vật thể, nhìn rõ khi thu nhỏ còn 240 px.
Không có chữ, không có số, không có logo, không khung viền quanh ảnh.
```
