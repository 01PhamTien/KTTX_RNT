# EventHub – React Native + Expo

Ứng dụng đặt vé sự kiện theo thiết kế Figma EventHub, triển khai bằng React Native + Expo, TypeScript và Expo Router.

## Công nghệ

- Expo SDK 57 (stable), React Native 0.86, React 19.2.3
- Expo Router cho điều hướng các màn hình
- react-native-svg cho artwork sự kiện dạng vector
- react-native-webview + Leaflet + OpenStreetMap cho bản đồ, không cần Google Maps API key
- expo-location để lấy GPS khi ứng dụng đang mở
- OSRM Routing để tính tuyến đường lái xe và hướng dẫn từng chặng ngay trong app
- Expo Go trên Android để chạy thử, không cần Android Studio/Emulator

SDK 57 yêu cầu Node.js 22.13.x trở lên. Expo Go bản Android hiện hành hỗ trợ SDK 57.

## Chạy ứng dụng

```powershell
node -v
npm -v
npm install
npx expo install --fix
npx expo start
```

Cài Expo Go trên điện thoại Android, kết nối cùng Wi-Fi với máy tính, quét QR trong Terminal. Nếu mạng LAN không hoạt động, chạy `npx expo start --tunnel`.

## Map View

- Mở từ tab Map ở thanh điều hướng, mục Nearby You trên Home hoặc nút View on map ở Event Details.
- Chọn ghim trên bản đồ để đổi sự kiện đang xem; chọn thẻ sự kiện để mở Event Details.
- Tìm kiếm và lọc theo danh mục.
- Nhấn nút Chỉ đường đến sự kiện để xin quyền vị trí, lấy GPS thật và tính tuyến đường lái xe.
- Tuyến đường, khoảng cách, thời gian ước tính và các bước rẽ được hiển thị ngay trong EventHub; không mở Google Maps.
- Nhấn Bắt đầu dẫn đường để theo dõi GPS và cập nhật hướng dẫn khi ứng dụng đang mở.
- Expo Go chỉ hỗ trợ theo dõi vị trí khi ứng dụng ở foreground; chưa có dẫn đường nền hoặc giọng nói khi tắt ứng dụng.
- Tọa độ sự kiện trong dữ liệu demo hiện vẫn là tọa độ mẫu gần đúng; cần cập nhật địa chỉ/toạ độ chính xác của từng sự kiện trước khi dùng thực tế.
- Dịch vụ OSRM công cộng là best-effort, không có SLA; phù hợp demo/đồ án, chưa phù hợp lưu lượng production. Khi phát hành cần dùng dịch vụ định tuyến có SLA hoặc tự host.
- Bản đồ dùng OpenStreetMap và hiển thị attribution; cần Internet. Với tile server công cộng phải tuân thủ chính sách sử dụng, nhận diện ứng dụng và giới hạn tải.

## Dẫn đường trong ứng dụng

- Xin quyền vị trí khi sử dụng app bằng `expo-location`.
- Tính tuyến lái xe bằng OSRM Route API (`steps=true`, `geometries=geojson`).
- Vẽ tuyến đường và vị trí hiện tại trên Leaflet; hiển thị chỉ dẫn từng bước trong app.
- Không chuyển sang Google Maps. Không hỗ trợ chỉ đường nền/giọng nói khi app đóng trong Expo Go.

## OTP demo

- Mã xác thực: `1234`
- Không gửi SMS/email thật.
- Đăng nhập/đăng ký là mô phỏng cục bộ, chưa có backend.

## 15 màn hình theo Figma

1. Splash Screen
2. Onboarding 1
3. Onboarding 2
4. Onboarding 3
5. Sign in
6. Sign up
7. Verification
8. Reset Password
9. Home
10. Search
11. See All Events
12. Event Details
13. Notification
14. My Profile
15. Map View – bản đồ sự kiện bằng Leaflet + OpenStreetMap trong WebView (tương thích Expo Go).

## Branch theo từng màn hình

- `01-khoi-dong`
- `02-gioi-thieu-1`
- `03-gioi-thieu-2`
- `04-gioi-thieu-3`
- `05-dang-nhap`
- `06-dang-ky`
- `07-xac-thuc`
- `08-dat-lai-mat-khau`
- `09-trang-chu`
- `10-tim-kiem`
- `11-danh-sach-su-kien`
- `12-chi-tiet-su-kien`
- `13-thong-bao`
- `14-ho-so-ca-nhan`

## Git workflow

- `main`: bản ổn định.
- `dev`: tích hợp.
- Mỗi màn hình có một branch riêng bằng tiếng Việt, sau đó Pull Request về `dev`.
- Chỉ đưa `dev` về `main` sau khi kiểm thử trên Expo Go.

## Thiết kế tham chiếu

Figma: https://www.figma.com/design/DSlYLncWUR6Va3Wg2eDGl8/Event-Booking-App--EventHub--Community---Community-?node-id=704-7854

Các màn hình được dựng bằng component React Native; không sử dụng ảnh chụp toàn màn hình làm background giả tương tác. Artwork minh họa được dựng bằng SVG để dự án tự chạy mà không cần cài thêm native module ngoài Expo Go.
