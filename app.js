/**
 * HỆ THỐNG QUẢN LÝ THIẾT BỊ IOT - SMARTLIFE (LEGACY CODE)
 * Vấn đề: Khởi tạo thủ công, thiếu nhất quán, quên biến trạng thái.
 */

// Kỹ thuật viên 1 thêm thiết bị: Quên thiết lập trạng thái bật/tắt (isOn)
let livingRoomLamp = { 
    deviceName: "Đèn phòng khách", 
    type: "Light" 
};

// Kỹ thuật viên 2 thêm thiết bị: Thiết lập sai logic (Thiết bị mới mua về mặc định phải đang tắt, nhưng lại set là true)
let bedroomAC = { 
    deviceName: "Điều hòa phòng ngủ", 
    type: "AirConditioner", 
    isOn: true,
    battery: 100
};

// Hàm hiển thị trạng thái (Sẽ bị lỗi hiển thị "undefined" với đèn phòng khách)
function checkDeviceStatus(device) {
    if (device.isOn === undefined) {
        console.error(`[LỖI NGHIÊM TRỌNG]: Thiết bị ${device.deviceName} bị thiếu trạng thái isOn!`);
    } else {
        console.log(`Thiết bị ${device.deviceName} đang ở trạng thái: ${device.isOn ? "BẬT" : "TẮT"}`);
    }
}

checkDeviceStatus(livingRoomLamp); 
checkDeviceStatus(bedroomAC);

