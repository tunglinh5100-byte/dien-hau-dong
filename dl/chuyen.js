/* Đi lễ cuối năm – các chuyến xe. Đền lấy từ danh sách 125 đền phủ chị Quỳnh gửi 12/12/2026 (phụ lục sách tr.724–735), chia theo cung đường */
const CHUYEN = [
{
"so": 1,
"cung": "Phủ Dầy – Nam Định",
"mo": "Đất Mẹ Vụ Bản, nơi Mẫu Liễu Hạnh giáng sinh",
"den": [
{
"ten": "Phủ Quảng Cung",
"tinh": "Nam Định",
"tho": "Mẫu Liễu Hạnh",
"dc": "Thôn Vỉ Nhuế, xã Yên Đồng, huyện Ý Yên",
"tiec": "4/3"
},
{
"ten": "Phủ Giáp Ba",
"tinh": "Nam Định",
"tho": "Mẫu Đệ Tam",
"dc": "Xã Quang Trung, huyện Vụ Bản",
"tiec": ""
},
{
"ten": "Đền Trình",
"tinh": "Nam Định",
"tho": "Chầu Đệ Tứ",
"dc": "Quần thể di tích Phủ Dầy, xã Kim Thái, huyện Vụ Bản",
"tiec": "14/3"
},
{
"ten": "Phủ chính Tiên Hương",
"tinh": "Nam Định",
"tho": "Mẫu Liễu Hạnh",
"dc": "Quần thể di tích Phủ Dầy, thôn Tiên Hương, xã Kim Thái, huyện Vụ Bản",
"tiec": "3/3"
},
{
"ten": "Phủ Dầy Vân Cát",
"tinh": "Nam Định",
"tho": "Mẫu Liễu Hạnh",
"dc": "Quần thể di tích Phủ Dầy, xã Kim Thái, huyện Vụ Bản",
"tiec": "3/3"
},
{
"ten": "Lăng Mẫu Phủ Dầy",
"tinh": "Nam Định",
"tho": "Mẫu Liễu Hạnh",
"dc": "Quần thể di tích Phủ Dầy, xã Kim Thái, huyện Vụ Bản",
"tiec": "3/3"
}
]
},
{
"so": 2,
"cung": "Nam Định – Hà Nam",
"mo": "Phủ Bóng, Tiên Đình và các đền thờ Đức Thánh Trần",
"den": [
{
"ten": "Phủ Bóng",
"tinh": "Nam Định",
"tho": "Mẫu Liễu Hạnh",
"dc": "Quần thể di tích Phủ Dầy, thôn Tiên Hương, xã Kim Thái, huyện Vụ Bản",
"tiec": "3/3"
},
{
"ten": "Phủ Nội Tiên Đình",
"tinh": "Nam Định",
"tho": "Tổ tiên Mẫu trong lần giáng sinh thứ 2",
"dc": "Quần thể di tích Phủ Dầy, thôn Tiên Hương, xã Kim Thái, huyện Vụ Bản",
"tiec": "3/3"
},
{
"ten": "Đền Trần",
"tinh": "Nam Định",
"tho": "14 vị vua nhà Trần và Đức Thánh Trần",
"dc": "Phường Lộc Vượng, TP Nam Định",
"tiec": "15/1 và 20/8"
},
{
"ten": "Đền Bảo Lộc",
"tinh": "Nam Định",
"tho": "Đức Thánh Trần",
"dc": "Xã Mỹ Phúc, huyện Mỹ Lộc",
"tiec": "20/8"
},
{
"ten": "Đền Trần Thương",
"tinh": "Hà Nam",
"tho": "Đức thánh Trần",
"dc": "Xã Nhân Đạo, huyện Lý Nhân",
"tiec": "20-08"
}
]
},
{
"so": 3,
"cung": "Hà Nam – Hưng Yên",
"mo": "Bờ sông Hồng: Quan Đệ Tam, Cô Bơ, phố Hiến",
"den": [
{
"ten": "Đền Lảnh Giang",
"tinh": "Hà Nam",
"tho": "Quan Lớn Đệ Tam",
"dc": "Xã Mộc Nam, huyện Duy Tiên",
"tiec": "24-06"
},
{
"ten": "Đền Tam Giang",
"tinh": "Hà Nam",
"tho": "Cô Bơ",
"dc": "Xã Mộc Nam, huyện Duy Tiên",
"tiec": ""
},
{
"ten": "Đền Xích Đằng",
"tinh": "Hưng Yên",
"tho": "Quan Lớn Đệ Tam",
"dc": "Phố Xích Đằng, phường Lam Sơn",
"tiec": "24/6"
},
{
"ten": "Đền Mẫu Phố Hiến",
"tinh": "Hưng Yên",
"tho": "Dương Quý Phi",
"dc": "Phường Quang Trung, TP Hưng Yên",
"tiec": "10/3 đến 13/3"
},
{
"ten": "Đền Tân La",
"tinh": "Hưng Yên",
"tho": "Chầu Bát",
"dc": "Thôn Đoàn Thượng, xã Bảo Khê, thành phố Hưng Yên",
"tiec": "17/3"
},
{
"ten": "Đền Đậu An (Thuỵ Ứng Quán)",
"tinh": "Hưng Yên",
"tho": "Vua Cha Ngọc Hoàng",
"dc": "Thôn An Xá, xã An Viên, huyện Tiên Lữ",
"tiec": "6/4 đến 8/4"
}
]
},
{
"so": 4,
"cung": "Hưng Yên – Thái Bình",
"mo": "Về đất Vua Cha Bát Hải Động Đình",
"den": [
{
"ten": "Đền Phù Ủng",
"tinh": "Hưng Yên",
"tho": "Tướng quân Phạm Ngũ Lão",
"dc": "Xã Phù Ủng, huyện Ân Thi",
"tiec": ""
},
{
"ten": "Đền Tiên La",
"tinh": "Thái Bình",
"tho": "Chầu Bát Nàn",
"dc": "Thôn Tiên La, xã Đoan Hùng, huyện Hưng Hà",
"tiec": "17/3"
},
{
"ten": "Đền Đồng Bằng",
"tinh": "Thái Bình",
"tho": "Vua Cha Bát Hải Động Đình",
"dc": "Xã An Lễ, huyện Quỳnh Phụ",
"tiec": "20~25/8"
},
{
"ten": "Đền Quan Đệ Nhất",
"tinh": "Thái Bình",
"tho": "Quan Lớn Đệ Nhất",
"dc": "Xã An Lễ, huyện Quỳnh Phụ",
"tiec": ""
},
{
"ten": "Đền Quan Lớn Điều Thất",
"tinh": "Thái Bình",
"tho": "Quan Lớn Điều Thất",
"dc": "Xã An Lễ, huyện Quỳnh Phụ",
"tiec": "20/8"
},
{
"ten": "Đền Trình Đức Vua Cha Bát Hải",
"tinh": "Thái Bình",
"tho": "Quan Lớn Đệ Bát",
"dc": "Xã An Lễ, huyện Quỳnh Phụ",
"tiec": "20/8"
}
]
},
{
"so": 5,
"cung": "Thái Bình – Hải Dương",
"mo": "Cửa sông Tranh, đất Quan Đệ Ngũ Tuần Tranh",
"den": [
{
"ten": "Đền A Sào",
"tinh": "Thái Bình",
"tho": "Đức Thánh Trần",
"dc": "Thôn A Sào, xã An Thái, huyện Quỳnh Phụ",
"tiec": "10/2; 20/8"
},
{
"ten": "Đền Hưng Long",
"tinh": "Thái Bình",
"tho": "Quan Hoàng Bơ",
"dc": "Thôn Hưng Long, xã Đông Long, huyện Tiền Hải",
"tiec": "13/6"
},
{
"ten": "Đền thờ Đức Thánh Quan lớn Đệ Tứ",
"tinh": "Hải Phòng",
"tho": "Quan lớn Đệ Tứ",
"dc": "Thị trấn Vĩnh Bảo, huyện Vĩnh Bảo",
"tiec": "24/4"
},
{
"ten": "Đền Tranh",
"tinh": "Hải Dương",
"tho": "Quan Lớn Đệ Ngũ Tuần Tranh",
"dc": "Xã Đồng Tâm, huyện Ninh Giang",
"tiec": "14/2 và 25/5"
},
{
"ten": "Đền Đoan Cửa Sông",
"tinh": "Hải Dương",
"tho": "Quan Lớn Đệ Ngũ Tuần Tranh",
"dc": "Ngã ba sông Tranh, huyện Ninh Giang",
"tiec": "25/5"
},
{
"ten": "Đền Tranh cửa sông (Bà Lịch)",
"tinh": "Hải Dương",
"tho": "Quan Lớn Đệ Ngũ Tuần Tranh",
"dc": "Sông Tranh, huyện Ninh Giang",
"tiec": "25/5"
}
]
},
{
"so": 6,
"cung": "Hải Phòng – Chí Linh",
"mo": "Biển Đồ Sơn ngược về Kiếp Bạc",
"den": [
{
"ten": "Đền Cô Chín Suối Rồng",
"tinh": "Hải Phòng",
"tho": "Cô Chín",
"dc": "Phường Ngọc Xuyên, quận Đồ Sơn",
"tiec": ""
},
{
"ten": "Đền Vạn Ngạng (Hoàng Sơn Linh Từ)",
"tinh": "Hải Phòng",
"tho": "Tiên Bằng Công Chúa, Ông Hoàng Bơ",
"dc": "Quận Đồ Sơn",
"tiec": "06 đến 08/03"
},
{
"ten": "Đền Tiên Nga",
"tinh": "Hải Phòng",
"tho": "Chúa Năm Phương",
"dc": "Phường Máy Tơ, quận Ngô Quyền",
"tiec": "16/6"
},
{
"ten": "Đền Kiếp Bạc",
"tinh": "Hải Dương",
"tho": "Đức Thánh Trần",
"dc": "Xã Hưng Đạo, huyện Chí Linh",
"tiec": "15/8 đến 20/8"
},
{
"ten": "Đền Nam Tào",
"tinh": "Hải Dương",
"tho": "Quan Nam Tào",
"dc": "Xã Hưng Đạo, huyện Chí Linh",
"tiec": ""
},
{
"ten": "Đền Bắc Đẩu",
"tinh": "Hải Dương",
"tho": "Quan Bắc Đẩu",
"dc": "Xã Hưng Đạo, huyện Chí Linh",
"tiec": ""
}
]
},
{
"so": 7,
"cung": "Hà Nội – Bắc Ninh",
"mo": "Phủ Tây Hồ, đền Ghềnh, Bà Chúa Kho",
"den": [
{
"ten": "Phủ Tây Hồ",
"tinh": "Hà Nội",
"tho": "Thánh Mẫu Thần Chủ",
"dc": "Phường Quảng An, quận Tây Hồ",
"tiec": "3/3 và 13/8"
},
{
"ten": "Đền Ghềnh",
"tinh": "Hà Nội",
"tho": "Thánh Mẫu Thoải cung",
"dc": "Thôn Ái Mộ, phường Bồ Đề, quận Long Biên",
"tiec": ""
},
{
"ten": "Đền Bà Chúa Kho",
"tinh": "Bắc Ninh",
"tho": "Bà Chúa Kho",
"dc": "Làng Cổ Mễ, phường Vũ Ninh, TP Bắc Ninh",
"tiec": ""
},
{
"ten": "Đền Bà Chúa Tài Lộc",
"tinh": "Bắc Ninh",
"tho": "Chúa Tài Lộc",
"dc": "Xóm Hồ, Mão Điền, Thuận Thành, Bắc Ninh",
"tiec": ""
},
{
"ten": "Đền Sinh",
"tinh": "Hải Dương",
"tho": "Mẫu Sinh",
"dc": "Chí Linh, Hải Dương",
"tiec": ""
}
]
},
{
"so": 8,
"cung": "Thường Tín – Ba Vì",
"mo": "Đền Sở, đền Dầm rồi lên núi Tản",
"den": [
{
"ten": "Đền Sở",
"tinh": "Hà Nội",
"tho": "Thánh Mẫu Cửu Trùng",
"dc": "Thôn Bằng Sở, xã Ninh Sở, huyện Thường Tín",
"tiec": ""
},
{
"ten": "Đền Dầm",
"tinh": "Hà Nội",
"tho": "Thánh Mẫu Thoải Cung",
"dc": "Thôn Bằng Sở, xã Ninh Sở, huyện Thường Tín",
"tiec": "1/2 đến 10/2"
},
{
"ten": "Đền Đại Lộ",
"tinh": "Hà Nội",
"tho": "Tứ vị Hồng Nương",
"dc": "Xã Ninh Sở, huyện Thường Tín",
"tiec": ""
},
{
"ten": "Đền Và",
"tinh": "Hà Nội",
"tho": "Đức Thánh Tản Viên",
"dc": "Phường Trung Hưng, thị xã Sơn Tây",
"tiec": "Rằm tháng Giêng"
},
{
"ten": "Đền Thượng",
"tinh": "Hà Nội",
"tho": "Đức Thánh Tản Viên",
"dc": "Rừng Quốc gia Ba Vì, huyện Ba Vì",
"tiec": ""
},
{
"ten": "Đền Đá Đen",
"tinh": "Hà Nội",
"tho": "Chúa Đá Đen",
"dc": "Xã Tân Lịch, huyện Ba Vì",
"tiec": ""
}
]
},
{
"so": 9,
"cung": "Ninh Bình – Bỉm Sơn",
"mo": "Đồi Ngang, đền Dâu, đền Sòng",
"den": [
{
"ten": "Đền Mẫu Phủ Đồi Ngang",
"tinh": "Ninh Bình",
"tho": "Mẫu Liễu Hạnh, Cậu Bé Đồi Ngang",
"dc": "Thôn 3, xã Phú Long, huyện Nho Quan",
"tiec": "3/3 và 20/2"
},
{
"ten": "Đền Cô Đôi Thượng",
"tinh": "Ninh Bình",
"tho": "Cô Đôi Thượng Ngàn",
"dc": "Làng Bồng Lai, Văn Phương, huyện Nho Quan",
"tiec": "6/1; 2/2; 15/10"
},
{
"ten": "Đền Dâu",
"tinh": "Ninh Bình",
"tho": "Mẫu Liễu Hạnh",
"dc": "TP Tam Điệp",
"tiec": "3/3"
},
{
"ten": "Đền Quán Cháo",
"tinh": "Ninh Bình",
"tho": "Mẫu Liễu Hạnh",
"dc": "TP Tam Điệp",
"tiec": "3/3"
},
{
"ten": "Đền Sòng",
"tinh": "Thanh Hoá",
"tho": "Mẫu Liễu Hạnh",
"dc": "Khu số 6, phường Bắc Sơn, thị xã Bỉm Sơn",
"tiec": "1~26/2"
},
{
"ten": "Đền Chín Giếng",
"tinh": "Thanh Hoá",
"tho": "Cô Chín Giếng",
"dc": "Khu số 5, phường Bắc Sơn, xã Bỉm Sơn",
"tiec": "9/9"
}
]
},
{
"so": 10,
"cung": "Thạch Thành – Hà Trung",
"mo": "Phố Cát, Phủ Mỗ, đền Cây Thị",
"den": [
{
"ten": "Đền Mẫu Phố Cát",
"tinh": "Thanh Hoá",
"tho": "Mẫu Liễu Hạnh",
"dc": "Xã Thành Vân, huyện Thạch Thành",
"tiec": "24/2"
},
{
"ten": "Đền Quan Giám Sát",
"tinh": "Thanh Hoá",
"tho": "Quan Lớn Đệ Nhị",
"dc": "Xã Thành Vân, huyện Thạch Thành",
"tiec": "11/11"
},
{
"ten": "Phủ Mỗ",
"tinh": "Thanh Hoá",
"tho": "Mẫu Liễu Hạnh",
"dc": "Xã Hà Thành, huyện Hà Trung",
"tiec": "7/3"
},
{
"ten": "Đền Cây Thị",
"tinh": "Thanh Hoá",
"tho": "Chầu Đệ Tứ Khâm Sai",
"dc": "Xã Hà Ngọc, huyện Hà Trung",
"tiec": ""
},
{
"ten": "Đền Quan Triệu Tường",
"tinh": "Thanh Hoá",
"tho": "Quan Triệu Tường",
"dc": "Xã Hà Long, huyện Hà Trung",
"tiec": "24/3"
}
]
},
{
"so": 11,
"cung": "Hà Trung – Hậu Lộc",
"mo": "Hàn Sơn, Ba Bông, Mẫu Hàn – Phong Mục",
"den": [
{
"ten": "Đền Hàn Sơn",
"tinh": "Thanh Hoá",
"tho": "Mẫu Đệ Tam và Đức Ông Lê Thọ Vực",
"dc": "Xã Hà Sơn, huyện Hà Trung",
"tiec": ""
},
{
"ten": "Đền Ba Bông",
"tinh": "Thanh Hoá",
"tho": "Cô Bơ Thoải Cung",
"dc": "Xã Hà Sơn, huyện Hà Trung",
"tiec": "12/6"
},
{
"ten": "Đền Mẫu Hàn - Phong Mục",
"tinh": "Thanh Hoá",
"tho": "Mẫu Đệ Tam",
"dc": "Xã Châu Lộc, huyện Hậu Lộc",
"tiec": "10/6"
},
{
"ten": "Đền Quan Giám Hàn Sơn",
"tinh": "Thanh Hoá",
"tho": "Quan Lớn Đệ Nhị giám Sát",
"dc": "Thôn Phong Mục, xã Châu Lộc, huyện Hậu Lộc",
"tiec": ""
},
{
"ten": "Đền Cô Tám",
"tinh": "Thanh Hoá",
"tho": "Cô Tám Đồi Chè",
"dc": "Xã Châu Lộc, huyện Hậu Lộc",
"tiec": "8/8"
},
{
"ten": "Đền Cô Đôi",
"tinh": "Thanh Hoá",
"tho": "Cô Đôi Thượng",
"dc": "Xã Châu Lộc, huyện Hậu Lộc",
"tiec": ""
}
]
},
{
"so": 12,
"cung": "Nghệ An – Hà Tĩnh",
"mo": "Đền Cờn, Mỏ Hạc, Chợ Củi – đất Ông Hoàng Mười",
"den": [
{
"ten": "Đền Cờn trong",
"tinh": "Nghệ An",
"tho": "Tứ vị Hồng Nương",
"dc": "Phường Quỳnh Phương, thị xã Hoàng Mai",
"tiec": "20.21/1"
},
{
"ten": "Đền Cờn ngoài",
"tinh": "Nghệ An",
"tho": "Quan Hoàng Chín",
"dc": "Xã Quỳnh Phương, huyện Quỳnh Lưu",
"tiec": "19~21/1"
},
{
"ten": "Đền Bà Cô",
"tinh": "Nghệ An",
"tho": "Quế Hoa Công Chúa",
"dc": "Phường Hưng Hoà, TP Vinh, Nghệ An",
"tiec": ""
},
{
"ten": "Mỏ Hạc Linh Từ",
"tinh": "Nghệ An",
"tho": "Quan Hoàng Mười",
"dc": "Hưng Thịnh, Hưng Nguyên",
"tiec": "10/10"
},
{
"ten": "Đền Chợ Củi",
"tinh": "Hà Tĩnh",
"tho": "Ông Hoàng Mười",
"dc": "Xã Xuân Hồng, huyện Nghi Xuân",
"tiec": "10/10"
},
{
"ten": "Đền Dinh đô Quan Hoàng Mười",
"tinh": "Hà Tĩnh",
"tho": "Ông Hoàng Mười",
"dc": "Phường Trung Lương, thị xã Hồng Lĩnh",
"tiec": "10/10"
}
]
},
{
"so": 13,
"cung": "Hà Tĩnh – Quảng Bình",
"mo": "Truông Bát, Kỳ Anh, Mẫu Quảng Bình",
"den": [
{
"ten": "Đền Truông Bát",
"tinh": "Hà Tĩnh",
"tho": "Chúa Lộc Hoa",
"dc": "Truông bát, Thạch Hà, Hà Tĩnh",
"tiec": ""
},
{
"ten": "Đền Mẫu kỳ Anh",
"tinh": "Hà Tĩnh",
"tho": "Nguyễn Thị Bích Châu",
"dc": "Kỳ Ninh, Kỳ Anh, Hà Tĩnh",
"tiec": ""
},
{
"ten": "Đền Mẫu Liễu Hạnh",
"tinh": "Quảng Bình",
"tho": "Mẫu Liễu Hạnh",
"dc": "Thôn Vĩnh Sơn, xã Quảng Đông, huyện Quảng Trạch",
"tiec": ""
},
{
"ten": "Đền Mẫu Quảng Bình",
"tinh": "Quảng Bình",
"tho": "Mẫu Liễu Hạnh",
"dc": "Quảng Đông, Quảng Trạch, Quảng Bình",
"tiec": ""
}
]
},
{
"so": 14,
"cung": "Lạng Sơn – Hữu Lũng",
"mo": "Bắc Lệ, Đèo Kẻng, Chầu Lục, Chúa Cà Phê",
"den": [
{
"ten": "Đền Công Đồng Bắc Lệ",
"tinh": "Lạng Sơn",
"tho": "Mẫu thượng và Chầu Bé",
"dc": "Xã Tân Thành, huyện Hữu Lũng",
"tiec": "20/9"
},
{
"ten": "Đền Đèo Kẻng",
"tinh": "Lạng Sơn",
"tho": "Mẫu Thượng",
"dc": "Thôn Vườn Chè, xã Tân Thành, huyện Hữu Lũng",
"tiec": ""
},
{
"ten": "Đền Chầu Lục",
"tinh": "Lạng Sơn",
"tho": "Chầu Lục",
"dc": "Thôn 94, xã Hoà Lạc, huyện Hữu Lũng",
"tiec": "20/5 và 20/9"
},
{
"ten": "Đền Quan Giám Sát",
"tinh": "Lạng Sơn",
"tho": "Quan Lớn Đệ Nhị",
"dc": "Thôn Việt Thắng, xã Hoà Lạc, huyện Hữu Lũng",
"tiec": "10/11"
},
{
"ten": "Đền Chúa Cà Phê",
"tinh": "Lạng Sơn",
"tho": "Chúa Cà Phê",
"dc": "Xã Hoà Thắng, huyện Hữu Lũng",
"tiec": ""
}
]
},
{
"so": 15,
"cung": "Lạng Sơn – Chi Lăng",
"mo": "Các Chầu xứ Lạng và Cô Bé Suối Ngang",
"den": [
{
"ten": "Đền Cô Bé Suối Ngang",
"tinh": "Lạng Sơn",
"tho": "Cô Bé Suối Ngang",
"dc": "Xã Hoà Thắng, huyện Hữu Lũng",
"tiec": "12/9"
},
{
"ten": "Đền Cô Voi Xô",
"tinh": "Lạng Sơn",
"tho": "Cô Bé",
"dc": "Hoà Thắng, Hữu Lũng",
"tiec": ""
},
{
"ten": "Đền Chầu Năm",
"tinh": "Lạng Sơn",
"tho": "Chầu Năm",
"dc": "Thôn Lân Bông, thị trấn Chi Lăng, huyện Chi Lăng",
"tiec": "20/5"
},
{
"ten": "Đền Chầu Bát",
"tinh": "Lạng Sơn",
"tho": "Chầu Bát",
"dc": "Thị trấn Đồng Mỏ, huyện Chi Lăng",
"tiec": ""
},
{
"ten": "Đền Chầu Mười",
"tinh": "Lạng Sơn",
"tho": "Chầu Mười",
"dc": "Mỏ Ba, xã Hoà Bình, huyện Chi Lăng",
"tiec": ""
}
]
},
{
"so": 16,
"cung": "Xứ Lạng – Cao Bằng",
"mo": "Kỳ Cùng, Đồng Đăng, lên Cao Bằng",
"den": [
{
"ten": "Đền Kỳ Cùng",
"tinh": "Lạng Sơn",
"tho": "Quan Lớn Đệ Ngũ",
"dc": "Phường Vĩnh Trại, TP Lạng Sơn",
"tiec": "22~27/1 và 25/5"
},
{
"ten": "Đền Mẫu Đồng Đăng",
"tinh": "Lạng Sơn",
"tho": "Mẫu",
"dc": "Khu Lò Rèn, thị trấn Đồng Đăng, huyện Cao Lộc",
"tiec": "10/1"
},
{
"ten": "Đền Chúa then",
"tinh": "Lạng Sơn",
"tho": "Chúa then",
"dc": "Thôn Nà Lùng, xã Hoàng Văn, huyện Bình Gia",
"tiec": ""
},
{
"ten": "Đền Mẫu Ngọc Thanh",
"tinh": "Cao Bằng",
"tho": "Mẫu",
"dc": "Đông Khê, Tân Giang, TP Cao Bằng",
"tiec": ""
}
]
},
{
"so": 17,
"cung": "Bắc Giang – Thái Nguyên",
"mo": "Suối Mỡ, Nguyệt Hồ, Cô Chín Thượng, Mỏ Bạch",
"den": [
{
"ten": "Quần thể di tích đền Suối Mỡ",
"tinh": "Bắc Giang",
"tho": "Mẫu đệ nhị Quế Hoa Mỵ Nương",
"dc": "Xã Nghĩa Phương, huyện Lục Nam",
"tiec": "01-04 âm lịch"
},
{
"ten": "Đền Cô Bé Chí Mìu",
"tinh": "Bắc Giang",
"tho": "Cô Bé Chí Mìu",
"dc": "Hương Sơn, Lạng Giang, Bắc Giang",
"tiec": ""
},
{
"ten": "Đền thờ Chúa Then",
"tinh": "Bắc Giang",
"tho": "Chúa Then",
"dc": "Hương Sơn, Lạng Giang",
"tiec": ""
},
{
"ten": "Đền Nguyệt Hồ",
"tinh": "Bắc Giang",
"tho": "Chúa Đệ Nhị Nguyệt Hồ",
"dc": "Xã Hương Vĩ, huyện Yên Thế",
"tiec": "15-02"
},
{
"ten": "Đền Cô Chín Thượng",
"tinh": "Bắc Giang",
"tho": "Cô Chín",
"dc": "Đông Sơn, Yên thế",
"tiec": ""
},
{
"ten": "Đền Mỏ Bạch",
"tinh": "Thái Nguyên",
"tho": "Chầu Bẩy",
"dc": "Phường Quang Vinh, TP Thái Nguyên",
"tiec": ""
}
]
},
{
"so": 18,
"cung": "Tuyên Quang",
"mo": "Đền Hạ, Ỷ La, Mẫu Dùm, đền Cấm",
"den": [
{
"ten": "Đền Hạ (đền Mẫu Tam Cờ)",
"tinh": "Tuyên Quang",
"tho": "Phương Dung Công Chúa",
"dc": "Tổ 3, đường Chiến thắng Sông Lô, phường Tân Quang, TP Tuyên Quang",
"tiec": "12/2; 12/7"
},
{
"ten": "Đền Mẫu Ỷ La",
"tinh": "Tuyên Quang",
"tho": "Phương Dung Công Chúa",
"dc": "Tổ 4, phường Ỷ La, TP Tuyên Quang",
"tiec": "10~16/2"
},
{
"ten": "Đền Kiếp Bạc (thờ vọng)",
"tinh": "Tuyên Quang",
"tho": "Đức Thánh Trần",
"dc": "Tổ 3, phường Tân Quang, TP Tuyên Quang",
"tiec": ""
},
{
"ten": "Đền Thượng (Mẫu Dùm)",
"tinh": "Tuyên Quang",
"tho": "Ngọc Lân Công Chúa, Mẫu Thượng",
"dc": "Xã Tràng Đà, huyện Yên Sơn",
"tiec": "12/2"
},
{
"ten": "Đền Cấm",
"tinh": "Tuyên Quang",
"tho": "Mẫu Thượng Ngàn",
"dc": "Xã Tràng Đà, huyện Yên Sơn",
"tiec": ""
},
{
"ten": "Đền Minh Lương",
"tinh": "Tuyên Quang",
"tho": "Cô Bé Minh Lương",
"dc": "Xã Lăng Quán, huyện Yên Sơn",
"tiec": ""
}
]
},
{
"so": 19,
"cung": "Tuyên Quang – Yên Bái",
"mo": "Thác Cái, Thác Con, Đông Cuông",
"den": [
{
"ten": "Đền Cô",
"tinh": "Tuyên Quang",
"tho": "Ngọc Dong Công Chúa",
"dc": "Thôn Đồng Bừa, xã Đồng Lợi, Sơn Dương",
"tiec": ""
},
{
"ten": "Đền Cây Xanh",
"tinh": "Tuyên Quang",
"tho": "Mẫu Thượng",
"dc": "Tân Hà, Minh Xuân",
"tiec": ""
},
{
"ten": "Đền Thác Cái",
"tinh": "Tuyên Quang",
"tho": "Chúa Thác Cái",
"dc": "Km61 xã Yên Phú, huyện Hàm Yên",
"tiec": ""
},
{
"ten": "Đền Thác Con",
"tinh": "Tuyên Quang",
"tho": "Chúa Thác Con",
"dc": "Thôn Bến Đền, xã Bạch Xa, huyện Hàm Yên",
"tiec": ""
},
{
"ten": "Đền Đông Cuông",
"tinh": "Yên Bái",
"tho": "Mẫu Đệ Nhị, Chầu Đệ Nhị",
"dc": "Xã Đông Cuông, huyện Văn Yên",
"tiec": "Ngày Mão tháng 1 và ngày Mão tháng 9"
},
{
"ten": "Đền Tuần Quán",
"tinh": "Yên Bái",
"tho": "Bà Lớn Tuần",
"dc": "Tổ 3, phường Yên Ninh, TP Yên Bái",
"tiec": ""
}
]
},
{
"so": 20,
"cung": "Lào Cai – Sa Pa",
"mo": "Bảo Hà – đất Ông Hoàng Bảy",
"den": [
{
"ten": "Đền Bảo Hà",
"tinh": "Lào Cai",
"tho": "Quan Hoàng Bẩy",
"dc": "Xã Bảo Hà, huyện Bảo Yên",
"tiec": "17/7"
},
{
"ten": "Đền Tân An",
"tinh": "Lào Cai",
"tho": "Cô Bé Tân An",
"dc": "Xã Tân An, huyện Văn Bàn",
"tiec": "17/1"
},
{
"ten": "Đền Đôi Cô",
"tinh": "Lào Cai",
"tho": "Đôi Cô Cam Đường",
"dc": "Phường Bình Minh, TP Lào Cai",
"tiec": "13/9"
},
{
"ten": "Đền Thượng Lào Cai",
"tinh": "Lào Cai",
"tho": "Trần Triều và Tứ Phủ",
"dc": "Phường Lào Cai, TP Lào Cai",
"tiec": "15/1"
},
{
"ten": "Đền Mẫu Lào Cai",
"tinh": "Lào Cai",
"tho": "Công đồng",
"dc": "Phường Lào Cai, TP Lào Cai",
"tiec": "3/3"
},
{
"ten": "Đền Tả Van",
"tinh": "Lào Cai",
"tho": "Cô Bé Tả Van",
"dc": "Lao Chải, Sa Pa",
"tiec": ""
}
]
},
{
"so": 21,
"cung": "Hà Giang",
"mo": "Cực Bắc: Mẫu Cấm Sơn, Thác Da",
"den": [
{
"ten": "Đền Mẫu Cấm Sơn Linh Từ",
"tinh": "Hà Giang",
"tho": "Công đồng",
"dc": "Tổ 6, phường Nguyễn Trãi, TP Hà Giang",
"tiec": ""
},
{
"ten": "Đền Thác Da",
"tinh": "Hà Giang",
"tho": "Chầu Đệ Nhị",
"dc": "Tổ 8, phường Trần Phú, TP Hà Giang",
"tiec": ""
},
{
"ten": "Đền Đôi Cô Cầu Má",
"tinh": "Hà Giang",
"tho": "Đôi Cô Nhân Thần Bản Cảnh",
"dc": "Xã Đạo Đức, huyện Vị Xuyên",
"tiec": ""
}
]
},
{
"so": 22,
"cung": "Vĩnh Phúc – Phú Thọ",
"mo": "Tây Thiên, Tam Đảo, Âu Cơ",
"den": [
{
"ten": "Đền Quốc Mẫu Tây Thiên",
"tinh": "Vĩnh Phúc",
"tho": "Chúa Tây Thiên",
"dc": "Đại Đình, Tam Đảo",
"tiec": "15/2"
},
{
"ten": "Đền Chúa Thượng",
"tinh": "Vĩnh Phúc",
"tho": "Mẫu Thượng Ngàn",
"dc": "Tam Đảo",
"tiec": ""
},
{
"ten": "Đền Cậu Bé Trường Sinh",
"tinh": "Vĩnh Phúc",
"tho": "Cậu Bé Trường Sinh",
"dc": "Cầu Đên, Chân Suối, Km14, đại lộ Tam Đảo",
"tiec": ""
},
{
"ten": "Đền Chúa Lâm Thao",
"tinh": "Phú Thọ",
"tho": "Chúa Lâm Thao",
"dc": "Thị trấn Lâm Thao",
"tiec": "25/12"
},
{
"ten": "Đền Âu Cơ",
"tinh": "Phú Thọ",
"tho": "Mẫu Âu Cơ",
"dc": "Xã Hiền Lương, huyện Hạ Hoà, tỉnh Phú Thọ",
"tiec": ""
}
]
},
{
"so": 23,
"cung": "Hòa Bình",
"mo": "Sông Đà – đất Chúa Thác Bờ, Cô Đôi Thượng Ngàn",
"den": [
{
"ten": "Đền Chúa Thác Bờ",
"tinh": "Hoà Bình",
"tho": "Chúa Thác Bờ",
"dc": "Xã Thung Nai, huyện Cao Phong",
"tiec": "08/01 và 12/4"
},
{
"ten": "Động Chúa Thác Bờ",
"tinh": "Hoà Bình",
"tho": "Chúa Thác Bờ",
"dc": "Xã Thung Bai, huyện Cao Phong",
"tiec": ""
},
{
"ten": "Đền Thượng Bồng Lai",
"tinh": "Hoà Bình",
"tho": "Cô Đôi Thượng Ngàn",
"dc": "Thị trấn Cao Phong, huyện Cao Phong",
"tiec": "2/2"
},
{
"ten": "Đền Đông Sơn",
"tinh": "Hoà Bình",
"tho": "Diệu Tín Thiền Sư",
"dc": "Thị trấn Cao Phong, Cao Phong",
"tiec": ""
},
{
"ten": "Đền Chúa Thác Bờ",
"tinh": "Hoà Bình",
"tho": "Chúa Thác Bờ, Cô Bé Thác Bờ",
"dc": "Xóm Phố Bờ, xã Vầy Nưa, Đà Bắc",
"tiec": "08/01 và 12/4"
},
{
"ten": "Động Tam Hoà",
"tinh": "Hưng Yên",
"tho": "Tam Toà",
"dc": "Xã Phú Lão, huyện Lạc Thuỷ",
"tiec": ""
}
]
}
];
