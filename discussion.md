# 1. Tại sao em không đưa isOn và battery vào làm parameters của Constructor giống như deviceName?
"Vì isOn và battery là những trạng thái mặc định do hệ thống quy định, không phụ thuộc vào thông tin từng thiết bị. Theo yêu cầu, mọi thiết bị mới đều phải ở trạng thái tắt (false) và có pin 100%. Vì vậy, em gán trực tiếp hai giá trị này bên trong Constructor để đảm bảo tính nhất quán dữ liệu và tránh việc người khởi tạo truyền sai hoặc quên giá trị."
# 2. Hàm Constructor được tự động gọi khi nào trong vòng đời của một Object?
"Constructor được JavaScript tự động gọi khi em sử dụng từ khóa new để tạo một Instance từ Class. Mỗi lần sử dụng new, một Instance mới được tạo ra và this sẽ tham chiếu đến Instance đó. Nhờ vậy, các thuộc tính trong Constructor được khởi tạo riêng cho từng thiết bị."
# 3. Nếu thầy muốn nâng cấp: Cứ mỗi khi một thiết bị được tạo ra, hệ thống tự động in ra màn hình câu 'Thiết bị X vừa được kích hoạt', em sẽ đặt lệnh console.log ở đâu là tối ưu nhất?
"Em sẽ đặt lệnh console.log() bên trong Constructor, ngay sau khi các thuộc tính của thiết bị được khởi tạo. Vì Constructor tự động chạy mỗi khi có một Instance mới được tạo bằng new, nên em không cần gọi thêm một hàm thông báo riêng cho từng thiết bị."

Ví dụ áp dụng vào code hiện tại:
constructor(deviceName, type) {
    this.deviceId = crypto.randomUUID();
    this.deviceName = deviceName;
    this.type = type;
    this.isOn = false;
    this.battery = 100;

    console.log(`Thiết bị ${this.deviceName} vừa được kích hoạt`);
}