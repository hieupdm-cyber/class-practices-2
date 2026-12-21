/**
 * HỆ THỐNG QUẢN LÝ THIẾT BỊ IOT - SMARTLIFE (LEGACY CODE)
 * Vấn đề: Khởi tạo thủ công, thiếu nhất quán, quên biến trạng thái.
 */

// Kỹ thuật viên 1 thêm thiết bị: Quên thiết lập trạng thái bật/tắt (isOn)
// let livingRoomLamp = { 
//     deviceName: "Đèn phòng khách", 
//     type: "Light" 
// };

// // Kỹ thuật viên 2 thêm thiết bị: Thiết lập sai logic (Thiết bị mới mua về mặc định phải đang tắt, nhưng lại set là true)
// let bedroomAC = { 
//     deviceName: "Điều hòa phòng ngủ", 
//     type: "AirConditioner", 
//     isOn: true,
//     battery: 100
// };

// // Hàm hiển thị trạng thái (Sẽ bị lỗi hiển thị "undefined" với đèn phòng khách)
// function checkDeviceStatus(device) {
//     if (device.isOn === undefined) {
//         console.error(`[LỖI NGHIÊM TRỌNG]: Thiết bị ${device.deviceName} bị thiếu trạng thái isOn!`);
//     } else {
//         console.log(`Thiết bị ${device.deviceName} đang ở trạng thái: ${device.isOn ? "BẬT" : "TẮT"}`);
//     }
// }

// checkDeviceStatus(livingRoomLamp); 
// checkDeviceStatus(bedroomAC);

class Device {
    constructor(deviceName, type) {
        this.deviceId =crypto.randomUUID();
        this.deviceName = deviceName;
        this.type = type;
        this.isOn = false;
        this.battery = 100;

        console.log(`Thiết bị ${this.deviceName} vừa được kích hoạt`);
    }

    checkDeviceStatus() {
        if (this.isOn === undefined) {
        console.error(`[LỖI NGHIÊM TRỌNG]: Thiết bị ${this.deviceName} bị thiếu trạng thái isOn!`);
        } else {
        console.log(`Thiết bị ${this.deviceName} đang ở trạng thái: ${this.isOn ? "BẬT" : "TẮT"}`);
        }
    }
}

const livingRoomLamp = new Device("Đèn phòng khách", "Light");
const bedroomAC = new Device("Điều hoà phòng ngủ", "AirConditioner");
const kitchenStove = new Device("Bếp điện thông minh", "Stove");

livingRoomLamp.checkDeviceStatus();
bedroomAC.checkDeviceStatus();
kitchenStove.checkDeviceStatus();

console.log(livingRoomLamp);
console.log(bedroomAC);
console.log(kitchenStove);

// ---------- Result

// Thiết bị Đèn phòng khách vừa được kích hoạt
// Thiết bị Điều hoà phòng ngủ vừa được kích hoạt
// Thiết bị Bếp điện thông minh vừa được kích hoạt
// Thiết bị Đèn phòng khách đang ở trạng thái: TẮT
// Thiết bị Điều hoà phòng ngủ đang ở trạng thái: TẮT
// Thiết bị Bếp điện thông minh đang ở trạng thái: TẮT
// Device {
//   deviceId: '672b3216-e7f8-4d8a-8126-fe7cd33e0e0a',
//   deviceName: 'Đèn phòng khách',
//   type: 'Light',
//   isOn: false,
//   battery: 100
// }
// Device {
//   deviceId: '2b3f4a3b-576e-4633-a08c-fb2d678105e3',
//   deviceName: 'Điều hoà phòng ngủ',
//   type: 'AirConditioner',
//   isOn: false,
//   battery: 100
// }
// Device {
//   deviceId: 'b5b20023-c974-4955-a184-31af0351109f',
//   deviceName: 'Bếp điện thông minh',
//   type: 'Stove',
//   isOn: false,
//   battery: 100
// }
