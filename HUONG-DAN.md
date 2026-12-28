# Vui học vần: hướng dẫn cho người lớn

## Đưa lên iPad
Ứng dụng cần một địa chỉ `https` để cài lên màn hình chính, chạy khi mất mạng và thu âm.

1. Đưa thư mục này lên một nơi lưu trữ web tĩnh, ví dụ Netlify, Cloudflare Pages hoặc GitHub Pages. Không cần đưa `giong-mau`, `tools` và `.claude`.
2. Mở địa chỉ đó trên iPad bằng Safari.
3. Bấm nút Chia sẻ, chọn "Thêm vào MH chính" (Add to Home Screen).
4. Luôn mở bằng biểu tượng vừa thêm. Lần đầu cần có mạng, đợi trang hiện đủ rồi mới tắt mạng.

Ai có địa chỉ cũng mở được ứng dụng trống, nhưng không thấy tên, tiến độ hay bản thu của nhà bạn: những thứ đó chỉ nằm trên iPad.

## Một buổi học (khoảng 10-15 phút)
- Tô chữ (khi có chữ mới), ghép vần, nghe chọn hình, nhớ từ, chọn chữ đúng, rồi đọc cùng người lớn.
- Khi con đọc: chờ khoảng 5 giây rồi mới gợi ý. Bấm "Cần luyện thêm" nếu con đọc sai hoặc phải nhắc.
- Từ làm sai sẽ quay lại trong buổi và vào mục "Cần luyện" cho tới khi con làm đúng vào một ngày khác.
- Đọc đúng ít nhất 80% số từ của bài thì lần sau sang bài mới. Bạn đổi bài bằng cách chạm vào "Đường học".

## Giọng đọc
Thứ tự dùng: giọng người nhà thu, rồi tệp giọng máy trong `audio`, rồi giọng tiếng Việt có sẵn trên iPad.

- Thu giọng: Người lớn > Thu giọng người nhà. Nên thu trước ba nhóm Âm, Vần, Tên dấu (54 mục ngắn).
- Giọng iPad: Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói > Tiếng Việt (tên mục có thể khác theo phiên bản).
- Tạo giọng máy: xem đầu tệp `tools/tao_giong.py`.

## Lưu ý
- Dữ liệu nằm trên iPad. Xóa biểu tượng hoặc xóa dữ liệu Safari có thể làm mất, nên tải bản sao lưu mỗi tháng.
- Nét tô là chữ in đơn giản, không phải mẫu chữ viết thường của Bộ GD&ĐT; tập viết đẹp vẫn nên luyện trên vở.
- Thêm từ hoặc câu: sửa `js/content.js`, rồi đổi `VERSION` trong `sw.js` để iPad tải bản mới.
