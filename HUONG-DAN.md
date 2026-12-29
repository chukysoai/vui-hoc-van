# Vui học vần: hướng dẫn cho người lớn

## Đưa lên iPad
Ứng dụng cần một địa chỉ `https` để cài lên màn hình chính, chạy khi mất mạng và thu âm.

1. Đưa thư mục này lên một nơi lưu trữ web tĩnh, ví dụ Netlify, Cloudflare Pages hoặc GitHub Pages. Không cần đưa `giong-mau`, `tools` và `.claude`.
2. Mở địa chỉ đó trên iPad bằng Safari.
3. Bấm nút Chia sẻ, chọn "Thêm vào MH chính" (Add to Home Screen).
4. Luôn mở bằng biểu tượng vừa thêm. Lần đầu cần có mạng, đợi trang hiện đủ rồi mới tắt mạng.

Ai có địa chỉ cũng mở được ứng dụng trống, nhưng không thấy tên, tiến độ hay bản thu của nhà bạn: những thứ đó chỉ nằm trên iPad.

## Đường học
43 bài, 114 vần, chia năm phần: Âm và chữ, Vần dễ, Vần có âm cuối, Vần đôi, Vần khó. Mỗi bài có bốn bước:

1. Chữ mới hoặc Vần mới: nghe, chọn đúng mặt chữ (bài có chữ mới thì tô chữ trước).
2. Ghép tiếng: ghép âm đầu, vần và dấu.
3. Học từ: nghe chọn hình, nhìn hình nhớ từ, chọn chữ viết đúng.
4. Tập đọc: đọc từ và câu cho người lớn nghe.

- Bấm "Học hôm nay" để học tiếp các bước chưa giỏi. Sau mỗi bước có nút "Nghỉ". Mỗi ngày khoảng 10-15 phút là đủ.
- Bốn chấm tròn dưới mỗi bài là bốn bước: đầy là đã giỏi (đúng ngay lần đầu từ 80%), nửa là cần ôn thêm.
- Không bài nào bị khóa. Bé nào ở trình độ nào thì chạm vào bài đó. Giỏi cả bốn bước thì ứng dụng gợi ý bài kế tiếp.
- Nút "Dạy con bài này" cho biết con cần đạt gì, chơi gì ở nhà và chỗ con hay vướng.
- Khi con đọc: chờ khoảng 5 giây rồi mới gợi ý. Bấm "Cần luyện thêm" nếu con đọc sai hoặc phải nhắc.

## Trò chơi và trứng nở
- "Qua sông về tổ", "Tàu chở vần" và "Gió thổi chữ" dùng từ và câu của bài đang học. Không đếm giờ, chọn sai không mất gì.
- Học hoặc chơi xong ba phần thì một quả trứng nở. Có 36 con vật, mỗi bé một bộ riêng.
- Những vần giọng Nam đọc giống nhau (an/ang, at/ac) không bao giờ nằm chung trong một câu hỏi nghe.

## Bảng chữ cái
Ở "Chơi tự do" > "Bảng chữ cái":
- Chọn "Chữ thường" hoặc "Chữ hoa". Tiến độ của hai loại được ghi riêng.
- Chọn "Đọc âm" (a, bờ, cờ) hoặc "Đọc tên chữ" (a, bê, xê). Nên theo đúng cách cô giáo đang dạy. Ghép vần luôn dùng âm.
- Chạm một chữ để xem chữ hoa cạnh chữ thường, nghe âm, tên chữ, từ ví dụ và tô chữ.
- "Con đọc chữ": con đọc trước, mở ra nghe, rồi người lớn bấm "Đọc đúng" hoặc "Chưa nhớ". Mỗi lượt 5 chữ, ưu tiên chữ chưa vững.
- "Nghe tìm chữ": nghe rồi chọn chữ. Ô màu xanh là chữ con làm đúng ở lần gần nhất.

## Giọng đọc
Thứ tự dùng: giọng người nhà thu, rồi tệp giọng máy trong `audio`, rồi giọng tiếng Việt có sẵn trên iPad.

- Thu giọng: Người lớn > Thu giọng người nhà. Nên thu trước bốn nhóm Âm, Vần, Tên dấu, Bảng chữ cái (khoảng 170 mục ngắn).
- Giọng iPad: Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói > Tiếng Việt (tên mục có thể khác theo phiên bản).
- Tạo giọng máy: xem đầu tệp `tools/tao_giong.py`.

## Lưu ý
- Dữ liệu nằm trên iPad. Xóa biểu tượng hoặc xóa dữ liệu Safari có thể làm mất, nên tải bản sao lưu mỗi tháng.
- Nét tô theo mẫu chữ viết thường tiểu học (Quyết định 31/2002/QĐ-BGD&ĐT), có số thứ tự và chiều nét. Tô bằng ngón tay giúp nhớ mặt chữ và thứ tự nét; cầm bút vẫn cần luyện trên vở.
- Thêm từ hoặc câu: sửa `js/lessons.js`, rồi đổi `VERSION` trong `sw.js` để iPad tải bản mới.
