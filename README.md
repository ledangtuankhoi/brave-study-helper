# Brave Study Continue Helper

Một extension Manifest V3 tối giản cho Brave/Chromium, hỗ trợ trang học có hộp thoại tạm dừng hoặc xác nhận phiên học.

Extension chỉ xử lý hai hộp thoại cụ thể của trang:

1. **“Bạn đã vừa rời màn hình, hãy bấm màn hình để tiếp tục học”** — bấm nút tiếp tục.
2. **“Bạn đang học trên nhiều cửa sổ hoặc thiết bị mới”** — bấm **“Xác nhận”** để chọn cửa sổ hiện tại.

Nó không bấm **“Bỏ qua”**, không tìm theo tên bài học và không mô phỏng chuột toàn hệ thống. Extension chỉ hành động khi tìm thấy đúng nội dung hộp thoại tiếng Việt được mô tả ở trên.

## Cài trên Brave

1. Tải repository hoặc giải nén file ZIP.
2. Mở `manifest.json` và thay `YOUR-STUDY-DOMAIN` bằng domain trang học của bạn.
3. Mở `brave://extensions`.
4. Bật **Developer mode**.
5. Chọn **Load unpacked**.
6. Chọn đúng thư mục `brave-study-helper` có chứa `manifest.json`.
7. Mở hoặc tải lại trang học.

Sau khi sửa code, quay lại `brave://extensions` và bấm **Reload** cho extension.

## Kiểm tra hoạt động

1. Mở DevTools bằng `F12`.
2. Chọn tab **Console**.
3. Khi extension nạp thành công, sẽ thấy:

```text
[Brave Study Helper] loaded
```

Khi tự bấm hộp thoại, Console sẽ ghi một trong các dòng:

```text
[Brave Study Helper] clicked multi-window confirmation
[Brave Study Helper] clicked study pause continuation
```

## Cấu trúc

```text
brave-study-helper/
├── manifest.json
├── content.js
├── LICENSE
└── README.md
```

## Quyền riêng tư

- Không có `host_permissions` bổ sung ngoài domain bạn tự cấu hình trong `manifest.json`.
- Không gửi dữ liệu ra Internet.
- Không đọc mật khẩu, cookie, lịch sử duyệt web hoặc nội dung ngoài trang được khai báo.
- Không gọi API bên ngoài.

## Giới hạn quan trọng

Extension chỉ bấm các nút HTML hiện diện trên trang. Nếu website yêu cầu cửa sổ phải thật sự ở foreground, kiểm tra `visibility/focus`, hoặc có cơ chế chống thao tác tự động khác, extension có thể không làm trang tiếp tục học.

Extension không vượt CAPTCHA, đăng nhập, kiểm tra bảo mật hoặc giới hạn tài khoản.

Đây là công cụ cá nhân, không liên kết hay được bảo chứng bởi website học.

## Gỡ cài đặt

Mở `brave://extensions`, tìm **Brave Study Continue Helper** và chọn **Remove**.

## License

MIT License — xem [LICENSE](LICENSE).
