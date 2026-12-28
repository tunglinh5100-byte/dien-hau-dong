/* Kho Văn Khấn Đền Phủ & Tết Đinh Mùi 2027 — Trọn bộ 14 trang chi tiết + 1 Hub (chuẩn AEO/GEO/Discover) */
module.exports = function buildVanKhan2027({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap }) {
  const HUB_TU = '/vi/van-khan/';
  const HUB_URL = DOM + HUB_TU;
  const ADELA_ORG = {
    '@type': 'Organization',
    '@id': 'https://adela.com.vn/#organization',
    name: 'ADELA Building JSC',
    url: 'https://adela.com.vn/'
  };

  const PAGES = [
    /* ===================== CỤM 1: 4 BÀI VĂN KHẤN TẾT ĐINH MÙI 2027 (ĐỢT 3) ===================== */
    {
      group: 'tet',
      slug: 'van-khan-ong-cong-ong-tao-2027',
      short: 'Ông Công Ông Táo (23 Chạp)',
      badge: 'Thứ Bảy, 30/01/2027',
      title: 'Văn Khấn Ông Công Ông Táo 2027 (23 Tháng Chạp — 30/01/2027) Ngắn Gọn, Chuẩn Mực',
      desc: 'Bài văn khấn cúng Ông Công Ông Táo 23 tháng Chạp năm Bính Ngọ tiễn năm cũ sang Đinh Mùi 2027 (Thứ Bảy, 30/01/2027 DL): nút copy 1 chạm + tóm tắt gửi Zalo/FB, gợi ý mâm lễ gọn nhẹ và hướng dẫn thả cá chép văn minh.',
      cover: '/web/img/uploads/bai6-offerings-tray.webp',
      coverAlt: 'Mâm lễ cúng chay thanh tịnh với hoa tươi, trái cây sạch và nước tinh khiết dịp 23 tháng Chạp (Minh họa văn hóa tạo bằng AI)',
      loc: 'Ban thờ gia tiên hoặc khu vực bếp sạch sẽ trong gia đình',
      dates: '23 tháng Chạp năm Bính Ngọ: Thứ Bảy, 30/01/2027 DL (nên cúng trước 12h00 trưa)',
      deity: 'Táo Quân (Thổ Công, Thổ Địa, Thổ Kỳ — Vị thần giữ lửa bếp và gia đạo)',
      aeo: 'Văn khấn Ông Công Ông Táo 2027 (23 tháng Chạp = Thứ Bảy, 30/01/2027 DL) chuẩn mực gồm lời kính lễ Đông Trù Tư Mệnh Táo Phủ Thần Quân, tạ ơn một năm bếp ấm nhà yên và nguyện năm Đinh Mùi sống ngay thẳng, hòa thuận. Ưu tiên lễ gọn nhẹ và thả cá chép không vứt túi nilon xuống sông hồ.',
      prayerTitle: 'Bài Văn Khấn Cúng Ông Công Ông Táo 23 Tháng Chạp (30/01/2027)',
      prayer: `Con kính lạy Đông Trù Tư Mệnh Táo Phủ Thần Quân, cùng chư vị Thổ Công, Thổ Địa và gia thần bản gia.

Hôm nay là ngày 23 tháng Chạp năm Bính Ngọ (tức Thứ Bảy, ngày 30/01/2027 Dương lịch).
Tín chủ con là: … (họ và tên đại diện gia đình).
Hiện ngụ tại: … (địa chỉ gia đình).

Nhân ngày Táo Quân chầu trời cuối năm, chúng con thành tâm sắm sửa hương hoa, lễ vật thanh tịnh dâng lên trước án. Trước là bày tỏ lòng tri ân các vị thần linh đã giữ cho bếp nhà ấm êm, gia đạo bình an trong suốt một năm qua; sau là kính tiễn các Ngài lên chầu thiên đình.

Bước sang năm mới Đinh Mùi 2027, chúng con xin nguyện giữ gìn gia phong hòa thuận, nói lời tử tế, làm việc chân chính và biết trân trọng từng bữa cơm sum họp. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đình chúng con sức khỏe dồi dào, bình an và thuận lợi.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Lễ cúng Ông Công Ông Táo ngày 23 tháng Chạp (Thứ Bảy, 30/01/2027 Dương lịch) là mốc mở đầu đầy ấm áp của chuỗi phong tục Tết cổ truyền Việt Nam. Dù ở nhà phố hay chung cư hiện đại, chỉ cần một góc ban thờ sạch sẽ, mâm lễ vừa đủ và lời khấn chân thành là đã trọn vẹn ý nghĩa hướng về gia đình.',
      history: 'Trong tâm thức dân gian Việt Nam, Táo Quân gồm "hai ông một bà" — biểu tượng cho sự gắn kết thủy chung, giữ lửa bếp ăn và bảo vệ bình an cho từng mái nhà. Việc tiễn Táo Quân ngày 23 tháng Chạp thực chất là dịp để mỗi gia đình nhìn lại một năm đã qua, dọn dẹp gọn gàng không gian sống và nhắc nhau sống tử tế trước thềm năm mới.',
      order: [
        ['Ban thờ gia tiên (không gian chính)', 'Hoa tươi (cúc vàng), đĩa ngũ quả sạch, nước lọc, chén trà, trầu cau hoặc mâm cơm chay/mặn vừa ăn', 'Thắp hương vừa phải, giữ thông thoáng đặc biệt ở căn hộ chung cư'],
        ['Khu vực phóng sinh cá chép (nếu có)', 'Cá chép sống khỏe (1–3 con), đựng trong xô sạch', 'Thả nhẹ tay sát mặt nước tại sông/hồ sạch; tuyệt đối không vứt túi nilon hay tro vàng mã xuống nước']
      ],
      dos: [
        'Cúng gọn gàng vào buổi sáng ngày 23 tháng Chạp (30/01/2027) hoặc tối 22 tháng Chạp nếu gia đình bận rộn.',
        'Dọn dẹp sạch sẽ bếp núc trước khi làm lễ để mang đúng tinh thần đón Tết gọn gàng.',
        'Hạn chế tối đa đốt bộ mũ áo vàng mã lớn; có thể dùng lễ chay thanh tịnh và tiết kiệm.'
      ],
      donts: [
        'Không thả cá chép từ trên cầu cao xuống hoặc để nguyên túi nilon rơi xuống sông hồ.',
        'Không đổ tro vàng mã còn nóng trực tiếp xuống nước hoặc thùng rác dễ gây cháy.',
        'Không quá lo lắng nếu trễ sau 12h trưa — lòng thành và sự bình an trong nhà luôn quan trọng nhất.'
      ],
      faqs: [
        { q: 'Ngày 23 tháng Chạp cúng Ông Công Ông Táo 2027 là thứ mấy?', a: 'Ngày 23 tháng Chạp năm Bính Ngọ rơi vào Thứ Bảy, ngày 30/01/2027 Dương lịch — rất thuận tiện vì trùng cuối tuần để cả nhà sum họp.' },
        { q: 'Nhà chung cư không có ban thờ Táo Quân riêng thì cúng ở đâu?', a: 'Gia đình đặt lễ ngay tại ban thờ gia tiên/ban thờ thần linh chính trong nhà, không cần lập thêm ban ở bếp gây khói bụi.' },
        { q: 'Có bắt buộc phải mua cá chép sống không?', a: 'Không bắt buộc. Nhiều gia đình hiện đại thay bằng lễ chay gọn nhẹ hoặc hoa tươi để vừa bảo vệ môi trường vừa trang nghiêm.' }
      ],
      extraLink: ['/vi/van-khan/van-khan-giao-thua-tet-2027/', 'Xem tiếp: Văn khấn Giao thừa Tết Đinh Mùi 2027 (05/02/2027)']
    },
    {
      group: 'tet',
      slug: 'van-khan-giao-thua-tet-2027',
      short: 'Giao Thừa Tết 2027 (05/02)',
      badge: 'Thứ Sáu, 05/02/2027',
      title: 'Văn Khấn Giao Thừa Tết Đinh Mùi 2027 (Ngoài Trời & Trong Nhà — 05/02/2027)',
      desc: 'Trọn bộ bài văn khấn Giao thừa Tết Đinh Mùi 2027 (đêm 29 tháng Chạp, Thứ Sáu 05/02/2027 DL) ngắn gọn, dễ đọc cho cả ngoài trời và trong nhà, có nút copy 1 chạm + gửi Zalo/FB.',
      cover: '/web/img/uploads/bai9-three-realms-tam-phu-altar.webp',
      coverAlt: 'Không gian thờ cúng truyền thống trang nghiêm ánh nến vàng đêm Giao thừa đón năm mới (Minh họa văn hóa tạo bằng AI)',
      loc: 'Ban lễ ngoài trời (ban công/sân sạch) và ban thờ gia tiên trong nhà',
      dates: 'Đêm Giao thừa (29 tháng Chạp — tháng thiếu): tối Thứ Sáu, 05/02/2027 DL (23h00–00h30)',
      deity: 'Quan Hành Khiển năm Đinh Mùi, Chư vị Thần linh & Gia tiên tiền tổ',
      aeo: 'Đêm Giao thừa Tết Đinh Mùi 2027 rơi vào tối Thứ Sáu, 05/02/2027 DL (29 tháng Chạp vì tháng Chạp Bính Ngọ đủ 29 ngày). Cúng Giao thừa gồm 2 phần gọn gàng: tiễn năm cũ ngoài trời và kính mời gia tiên về sum họp trong nhà.',
      prayerTitle: 'Bài Văn Khấn Giao Thừa Tết Đinh Mùi 2027 (Dùng Gọn Cho Ngoài Trời & Trong Nhà)',
      prayer: `Con kính lạy chư vị Thiên thần, Quan Hành Khiển đương niên Bính Ngọ và Tân niên Đinh Mùi, cùng chư vị Thổ Công, Táo Quân và Gia tiên tiền tổ họ …

Giây phút Giao thừa năm Bính Ngọ chuyển sang năm mới Đinh Mùi (tối Thứ Sáu, ngày 05/02/2027 Dương lịch).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ gia đình).

Trong khoảnh khắc thiêng liêng giao hòa đất trời, gia đình chúng con thành tâm sắm sửa hương hoa, lễ vật thanh tịnh dâng lên kính lễ. Chúng con xin cúi đầu tiễn biệt năm cũ Bính Ngọ, tri ân mọi điều bình an và bài học quý giá đã qua; kính đón năm mới Đinh Mùi 2027 an khang, thịnh vượng.

Cúi xin các Ngài và Gia tiên chứng giám lòng thành, phù hộ cho đại gia đình chúng con một năm mới mạnh khỏe, bình an, tâm trí sáng suốt, vợ chồng hòa thuận, con cháu hiếu thảo và mọi việc chân chính đều hanh thông thuận lợi.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Năm Bính Ngọ 2026 có tháng Chạp thiếu (29 ngày), vì vậy đêm Giao thừa đón Tết Đinh Mùi 2027 rơi vào **tối Thứ Sáu, ngày 05/02/2027 Dương lịch**. Khoảnh khắc chuyển giao năm mới là dịp thiêng liêng để mỗi gia đình quây quần, gác lại mọi bộn bề cũ và gửi gắm lời chúc lành tới tổ tiên và người thân.',
      history: 'Lễ trừ tịch (cúng Giao thừa) mang ý nghĩa "tiễn cựu nghênh tân" — khép lại những điều chưa trọn vẹn của năm cũ và mở cửa đón luồng sinh khí mới. Theo nếp cổ truyền Việt Nam, gia đình thường đặt một mâm lễ nhỏ ngoài sân/ban công trước, sau đó thắp hương mời gia tiên trong nhà cùng sum họp đón xuân.',
      order: [
        ['1. Mâm lễ ngoài trời (ban công/hiên sạch)', 'Bánh chưng hoặc mâm ngũ quả, hoa tươi, chén trà/nước sạch, xôi chè nhẹ', 'Nếu trời gió hoặc ở chung cư, đặt gọn ở ban công và tránh lửa/khói lớn'],
        ['2. Ban thờ gia tiên trong nhà', 'Mâm cỗ mặn/chay tùy điều kiện, hoa tươi, mâm ngũ quả, đèn nến ấm áp', 'Đọc chậm rãi, hướng về gia tiên với lòng biết ơn']
      ],
      dos: [
        'Chuẩn bị sẵn mâm lễ từ khoảng 22h00 để không bị cập rập khi gần tới 23h55.',
        'Đóng gói bài khấn lưu sẵn trên điện thoại bằng nút Copy 1 chạm để không phải mở tìm giữa đêm.',
        'Tắt nến và kiểm tra an toàn điện, hương trước khi cả nhà đi ngủ.'
      ],
      donts: [
        'Không cãi vã, nói lời nặng nề hoặc gây tiếng ồn lớn ảnh hưởng hàng xóm.',
        'Không đốt pháo trái phép hoặc đốt lượng lớn vàng mã gây nguy cơ cháy nổ.',
        'Không ép mình thức quá khuya nếu nhà có người già, trẻ nhỏ — có thể làm lễ gọn trước 00h15.'
      ],
      faqs: [
        { q: 'Tết Đinh Mùi 2027 có ngày 30 Tết không?', a: 'Không. Tháng Chạp năm Bính Ngọ 2026 là tháng thiếu (29 ngày), nên đêm Giao thừa là tối 29 tháng Chạp (Thứ Sáu, 05/02/2027 Dương lịch).' },
        { q: 'Nhà chung cư không có sân thì cúng Giao thừa ngoài trời ở đâu?', a: 'Bạn có thể đặt mâm lễ nhỏ tại ban công sạch sẽ hoặc gộp chung thành một lần khấn trang nghiêm ngay tại ban thờ trong nhà.' },
        { q: 'Khung giờ nào phù hợp nhất để cúng Giao thừa 2027?', a: 'Phổ biến nhất là từ 23h30 tối 05/02/2027 đến 00h30 rạng sáng 06/02/2027 (giờ Tý).' }
      ],
      extraLink: ['/vi/van-khan/van-khan-mung-1-tet-dinh-mui-2027/', 'Xem tiếp: Văn khấn Mùng 1 Tết Đinh Mùi 2027 (06/02/2027)']
    },
    {
      group: 'tet',
      slug: 'van-khan-mung-1-tet-dinh-mui-2027',
      short: 'Mùng 1 Tết Đinh Mùi (06/02)',
      badge: 'Thứ Bảy, 06/02/2027',
      title: 'Văn Khấn Mùng 1 Tết Đinh Mùi 2027 (06/02/2027) — Cúng Gia Tiên & Thần Linh Chuẩn Mực',
      desc: 'Bài văn khấn Mùng 1 Tết Nguyên Đán Đinh Mùi 2027 (Thứ Bảy, 06/02/2027 DL) ngắn gọn, ấm áp dành cho mọi gia đình Việt: nút sao chép 1 chạm + tóm tắt gửi Zalo/FB, gợi ý mâm lễ và câu chúc đầu năm.',
      cover: '/web/img/uploads/bai11-phu-tay-ho-west-lake-cover.webp',
      coverAlt: 'Sắc xuân đầu năm mới trên kiến trúc truyền thống Việt Nam ấm áp và thanh bình (Minh họa văn hóa tạo bằng AI)',
      loc: 'Ban thờ Gia tiên & Thần linh tại gia đình',
      dates: 'Mùng 1 Tết Đinh Mùi (01/01 ÂL): Thứ Bảy, 06/02/2027 DL',
      deity: 'Chư vị Thần linh bản gia & Cửu huyền thất tổ, Gia tiên tiền tổ',
      aeo: 'Văn khấn Mùng 1 Tết Đinh Mùi 2027 (Thứ Bảy, 06/02/2027 DL) hướng tới sự tri ân tổ tiên và cầu một năm mới sức khỏe, bình an, hòa thuận. Chỉ cần hương hoa tươi, bánh chưng hoặc mâm lễ thanh tịnh và đọc rõ ràng, chân thành bằng tiếng Việt.',
      prayerTitle: 'Bài Văn Khấn Mùng 1 Tết Nguyên Đán Đinh Mùi 2027',
      prayer: `Con kính lạy chư vị Thổ Công, Táo Quân, Long Mạch, Gia thần bản gia, cùng Cửu huyền thất tổ, Ông Bà, Cha Mẹ và Gia tiên tiền tổ họ …

Hôm nay là ngày Mùng 1 tháng Giêng năm Đinh Mùi (tức Thứ Bảy, ngày 06/02/2027 Dương lịch).
Tín chủ con là: … (họ và tên đại diện gia đình).
Hiện ngụ tại: … (địa chỉ gia đình).

Nhân ngày đầu xuân năm mới Đinh Mùi 2027, chúng con cùng toàn thể con cháu thành tâm sửa soạn hương hoa, lễ vật thanh tịnh kính dâng lên trước án. Chúng con xin bày tỏ lòng biết ơn sâu sắc đối với công sinh thành, dưỡng dục của tổ tiên đã che chở cho gia đình bình an suốt năm qua.

Bước vào năm mới, chúng con xin nguyện giữ trọn đạo hiếu, sống đoàn kết yêu thương, làm ăn chân chính và giúp đỡ lẫn nhau. Cúi mong các Ngài và Gia tiên chứng giám lòng thành, phù hộ cho cả gia đình một năm mới mạnh khỏe, bình an, trí tuệ minh mẫn và mọi việc hanh thông tốt đẹp.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Sáng **Mùng 1 Tết Đinh Mùi 2027 (Thứ Bảy, 06/02/2027 DL)** là thời khắc bình yên và rộn ràng nhất trong năm. Trước khi chúc Tết họ hàng hay đi lễ đền phủ, việc cả nhà cùng dâng nén hương thơm lên ban thờ gia tiên là nét đẹp văn hóa gắn kết nhiều thế hệ người Việt.',
      history: 'Tết Nguyên Đán không chỉ là cột mốc chuyển giao thời gian mà còn là ngày hội của đạo hiếu và tình thân. Khác với các lời khấn nặng về cầu tài lợi, văn khấn Mùng 1 truyền thống luôn đặt lời tri ân tổ tiên và lời chúc bình an gia đạo lên hàng đầu.',
      order: [
        ['Ban thờ Thần linh & Gia tiên', 'Hoa tươi (đào, cúc, lay ơn), mâm ngũ quả, bánh chưng, trà nóng, nước sạch hoặc mâm cơm sum họp', 'Bày trí cân đối, sạch sẽ, không che khuất bát hương'],
        ['Sau khi hương tàn (đi lễ đầu xuân)', 'Lễ chay gọn gàng nếu ghé chùa, đền, phủ gần nhà', 'Tham khảo thêm Kho Văn Khấn 10 Đền Phủ ngay trên trang']
      ],
      dos: [
        'Mặc trang phục gọn gàng, sáng sủa và lịch sự khi làm lễ sáng Mùng 1.',
        'Khuyến khích cả nhà (đặc biệt con trẻ) cùng chắp tay chào tổ tiên để giữ nếp gia đình.',
        'Mở cửa đón ánh nắng sớm, giữ không khí nhà cửa ấm áp và tích cực.'
      ],
      donts: [
        'Không bắt buộc phải cúng mâm cao cỗ đầy gây lãng phí thực phẩm.',
        'Không vội vàng cãi vã hay nặng lời vào ngày đầu năm mới.',
        'Không đốt vàng mã tràn lan trong sân hoặc hành lang chung cư.'
      ],
      faqs: [
        { q: 'Mùng 1 Tết Đinh Mùi 2027 là ngày nào dương lịch?', a: 'Mùng 1 Tết Đinh Mùi 2027 rơi vào Thứ Bảy, ngày 06/02/2027 Dương lịch.' },
        { q: 'Sáng Mùng 1 nên cúng vào giờ nào là tốt nhất?', a: 'Bạn có thể cúng trong khoảng 7h00–10h30 sáng khi cả nhà đã thức dậy tươm tất và không khí trong lành.' },
        { q: 'Sau khi cúng Mùng 1 có nên đi lễ đền phủ ngay không?', a: 'Tùy sức khỏe và lịch trình gia đình; nếu đi đền chùa lớn như Phủ Tây Hồ, nên đi sớm hoặc sang Mùng 2–Mùng 3 để tránh quá đông.' }
      ],
      extraLink: ['/vi/van-khan/van-khan-ram-thang-gieng-2027/', 'Xem tiếp: Văn khấn Rằm tháng Giêng 2027 (20/02/2027)']
    },
    {
      group: 'tet',
      slug: 'van-khan-ram-thang-gieng-2027',
      short: 'Rằm Tháng Giêng (20/02)',
      badge: 'Thứ Bảy, 20/02/2027',
      title: 'Văn Khấn Rằm Tháng Giêng 2027 (Tết Nguyên Tiêu — 20/02/2027) Ngắn Gọn, Chuẩn Mực',
      desc: 'Bài văn khấn Rằm tháng Giêng (Lễ Thượng Nguyên) năm Đinh Mùi 2027 (Thứ Bảy, 20/02/2027 DL) có nút sao chép 1 chạm + copy gửi Zalo/FB, hướng dẫn sắm lễ chay tại nhà và khi đi đền chùa.',
      cover: '/web/img/uploads/bai6-altar-courtyard-etiquette.webp',
      coverAlt: 'Sân đền cổ kính thanh tịnh buổi sớm Rằm tháng Giêng đầu năm Đinh Mùi (Minh họa văn hóa tạo bằng AI)',
      loc: 'Ban thờ gia tiên tại nhà hoặc các chùa, đền, phủ dịp Thượng Nguyên',
      dates: 'Rằm tháng Giêng (15/01 ÂL): Thứ Bảy, 20/02/2027 DL',
      deity: 'Thần linh bản gia, Gia tiên tiền tổ (tại nhà) / Chư Phật & Tam Tòa Thánh Mẫu (đền chùa)',
      aeo: 'Rằm tháng Giêng 2027 (Tết Nguyên Tiêu / Thượng Nguyên) rơi vào Thứ Bảy, 20/02/2027 DL. Đây là ngày trăng tròn đầu tiên của năm mới — văn khấn chuẩn mực tập trung vào sự thanh tịnh, hướng thiện và cầu bình an cho cả gia đình.',
      prayerTitle: 'Bài Văn Khấn Rằm Tháng Giêng (Thượng Nguyên) Năm Đinh Mùi 2027',
      prayer: `Nam mô A Di Đà Phật! (3 lần — nếu niệm Phật theo nếp gia đình)

Con kính lạy chư vị Thần linh bản gia, Táo Quân, cùng Cửu huyền thất tổ và Gia tiên tiền tổ họ … (nếu lễ tại đền phủ: kính lạy Tam Tòa Thánh Mẫu và Hội Đồng Tứ Phủ).

Hôm nay là ngày Rằm tháng Giêng (15/01 Âm lịch) năm Đinh Mùi (tức Thứ Bảy, ngày 20/02/2027 Dương lịch).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân ngày Lễ Thượng Nguyên đầu năm, chúng con thành tâm sắm sửa hương hoa, trái cây tươi và lễ vật thanh tịnh dâng lên trước án. Chúng con xin bày tỏ lòng biết ơn tổ tiên và chư vị đã che chở cho gia đạo bình an trong những ngày đầu xuân.

Chúng con xin nguyện trong suốt năm Đinh Mùi 2027 giữ tâm bình an, làm nhiều việc thiện lành, sống biết sẻ chia và chăm lo chu đáo cho gia đình. Cúi mong chứng giám lòng thành, phù hộ cho gia đạo mạnh khỏe, hòa thuận, tâm trí sáng suốt và mọi việc hanh thông.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Dân gian có câu **"Lễ Phật quanh năm không bằng Rằm tháng Giêng"**. Năm Đinh Mùi 2027, ngày **Rằm tháng Giêng (15/01 ÂL) rơi đúng Thứ Bảy, 20/02/2027 Dương lịch** — rất thuận tiện để gia đình sum họp làm lễ Thượng Nguyên tại nhà hoặc cùng nhau du xuân thanh tịnh.',
      history: 'Tết Nguyên Tiêu (đêm rằm đầu tiên của năm) gắn liền với ước vọng về ánh sáng, sự viên mãn và khởi đầu trong lành. Trong truyền thống Việt Nam, mâm lễ Rằm tháng Giêng thường ưu tiên đồ chay nhẹ nhàng như chè trôi nước, xôi gấc, hoa tươi và trái cây sạch.',
      order: [
        ['Ban thờ gia tiên tại nhà', 'Hoa tươi, ngũ quả, nước tinh khiết, chè trôi nước hoặc mâm lễ chay gọn nhẹ', 'Cúng chính ngày 15/01 ÂL (20/02/2027) hoặc tối 14/01 ÂL (19/02/2027)'],
        ['Khi đi đền phủ (như Phủ Tây Hồ)', 'Bó hoa tươi nhỏ, trái cây sạch, hạn chế vàng mã', 'Nên đi trước 7h30 sáng hoặc sau giờ cao điểm trưa để tránh chen lấn']
      ],
      dos: [
        'Ưu tiên cúng chay, chè ngọt hoặc trái cây theo mùa để giữ đúng tinh thần thanh tịnh của Lễ Thượng Nguyên.',
        'Sắp xếp thời gian thăm gia đình hoặc làm một việc thiện nhỏ trong ngày Rằm.',
        'Kiểm tra an toàn phòng cháy nếu thắp hương và nến tại ban thờ gia đình.'
      ],
      donts: [
        'Không tham gia dịch vụ "dâng sao giải hạn" đắt đỏ gây tốn kém và hoang mang tâm lý.',
        'Không chen lấn xô đẩy tại các đền phủ đông người vào sáng Thứ Bảy 20/02/2027.',
        'Không rải tiền lẻ lên đĩa lễ hoặc tượng thờ.'
      ],
      faqs: [
        { q: 'Rằm tháng Giêng 2027 là ngày nào dương lịch?', a: 'Rằm tháng Giêng năm Đinh Mùi 2027 (15/01 ÂL) rơi vào Thứ Bảy, ngày 20/02/2027 Dương lịch.' },
        { q: 'Cúng Rằm tháng Giêng vào ngày 14/01 ÂL có được không?', a: 'Được. Nếu bận lịch sáng 15/01, bạn hoàn toàn có thể làm lễ trang nghiêm vào tối Thứ Sáu 19/02/2027 (14/01 ÂL).' },
        { q: 'Nên đi đền nào dịp Rằm tháng Giêng 2027 tại Hà Nội?', a: 'Phủ Tây Hồ là điểm đến phổ biến nhất; ngoài ra có thể chọn các ngôi đền gần nhà để giữ không khí yên tĩnh.' }
      ],
      extraLink: ['/vi/van-khan/van-khan-phu-tay-ho-2027/', 'Xem thêm: Văn khấn Phủ Tây Hồ 2027']
    },

    /* ===================== CỤM 2: 10 ĐỀN PHỦ LỚN (5 BÀI ĐỢT 1 + 5 BÀI ĐỢT 2) ===================== */
    {
      group: 'den',
      slug: 'van-khan-phu-tay-ho-2027',
      short: 'Phủ Tây Hồ (Hà Nội)',
      badge: '15/01 & 03/03 ÂL',
      title: 'Văn Khấn Phủ Tây Hồ 2027 Chuẩn Mực, Ngắn Gọn & Hướng Dẫn Sắm Lễ Chay',
      desc: 'Bài văn khấn Phủ Tây Hồ (Hà Nội) đầu xuân Đinh Mùi 2027 có nút sao chép 1 chạm: lịch Rằm tháng Giêng 20/02/2027, hội 03/03 ÂL (09/04/2027), bảng sắm lễ chay, thứ tự đặt lễ và lưu ý kiêng kỵ thực tế.',
      cover: '/web/img/uploads/bai11-phu-tay-ho-west-lake-cover.webp',
      coverAlt: 'Không gian Phủ Tây Hồ cổ kính soi bóng mặt hồ tĩnh lặng buổi sớm đầu xuân tại Hà Nội (Minh họa văn hóa tạo bằng AI)',
      loc: 'Phường Quảng An, quận Tây Hồ, Hà Nội',
      dates: 'Mùng 1 Tết: 06/02/2027 (T7) · Rằm tháng Giêng: 20/02/2027 (T7) · Chính tiệc 03/03 ÂL: 09/04/2027 (T6)',
      deity: 'Tam Tòa Thánh Mẫu & Thánh Mẫu Liễu Hạnh',
      aeo: 'Văn khấn Phủ Tây Hồ đầu xuân Đinh Mùi 2027 (Mùng 1 Tết 06/02/2027, Rằm tháng Giêng 20/02/2027) chuẩn mực gồm 4 phần gọn nhẹ: kính lễ Tam Tòa Thánh Mẫu – xưng danh ngày tháng – tri ân bình an năm cũ – nguyện cầu sức khỏe, sống thiện lành. Kết hợp lễ chay thanh tịnh và hạn chế vàng mã là đủ trọn vẹn.',
      prayerTitle: 'Bài Văn Khấn Phủ Tây Hồ Đầu Xuân Đinh Mùi 2027 (Đọc Tại Phủ Chính)',
      prayer: `Nam mô A Di Đà Phật! (3 lần — nếu giữ thói quen niệm Phật trước khi khấn)

Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Đệ Nhất Thượng Thiên Thánh Mẫu Liễu Hạnh, cùng chư vị Hội Đồng Tam – Tứ Phủ, Ban Sơn Trang và chư vị tiền nhân bản phủ Phủ Tây Hồ.

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân dịp đầu xuân năm mới Đinh Mùi 2027, chúng con thành tâm sắm sửa hương hoa, lễ vật thanh tịnh dâng lên trước án Phủ Tây Hồ. Trước là bày tỏ lòng tri ân một năm qua gia đạo được bình an, che chở; sau là kính chúc bản phủ khói hương bền vững, nhân dân an lạc.

Chúng con xin nguyện trong năm mới giữ tâm ngay thẳng, nói lời tử tế, làm việc chân chính, biết kính trên nhường dưới và chăm lo chu toàn cho gia đình. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con sức khỏe dồi dào, tâm trí sáng suốt, gia đình hòa thuận và mọi việc hanh thông thuận lợi.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Nằm trên bán đảo xanh mát nhô ra giữa mặt Hồ Tây, Phủ Tây Hồ là một trong những điểm hành hương đầu năm quen thuộc và đông đúc nhất của người dân Thủ đô. Nơi đây thờ Thánh Mẫu Liễu Hạnh — một trong Tứ Bất Tử của văn hóa Việt Nam — cùng hệ thống điện thờ Tam Tòa Thánh Mẫu, Động Sơn Trang và Lầu Cô, Lầu Cậu.',
      history: 'Theo sử sách và truyền thuyết dân gian, Phủ Tây Hồ được xây dựng khoảng thế kỷ XVII tại làng Nghi Tàm cũ, gắn với huyền tích về cuộc tao ngộ văn thơ tao nhã giữa Thánh Mẫu Liễu Hạnh và trạng nguyên Phùng Khắc Khoan bên bờ Hồ Tây.',
      order: [
        ['Phủ Chính (Ban Công Đồng & Tam Tòa Thánh Mẫu)', 'Hoa tươi (cúc vàng, sen, huệ), ngũ quả sạch, trầu cau têm gọn, nước lọc, bánh oản chay', 'Không đặt lễ mặn, tiền lẻ hay vàng mã lên ban thờ chính; lùi ra sau vạch khi khấn để nhường lối'],
        ['Động Sơn Trang (lối đi phía sau)', 'Trái cây tươi theo mùa, trà xanh, nước mát gọn nhẹ (tránh đồ nhựa cồng kềnh)', 'Khấn nhỏ nhẹ, tránh chen lấn trong khu vực trần thấp'],
        ['Lầu Cô, Lầu Cậu (hai bên sân phủ)', 'Bó hoa nhỏ, gói bánh hoặc trái cây sạch vừa đủ', 'Giữ vệ sinh chung, thu dọn bao bì nilon sau khi thụ lộc']
      ],
      dos: [
        'Ưu tiên đi vào buổi sáng sớm (6h00–7h30) hoặc ngày thường sau Rằm tháng Giêng để tránh ùn tắc đường Xuân Diệu – Đặng Thai Mai.',
        'Mặc trang phục kín đáo, lịch sự (quần dài, áo có tay); tháo mũ và giữ giọng nói nhỏ nhẹ trong nội điện.',
        'Hạn chế tối đa vàng mã; chỉ thắp 1 nén hương hoặc chắp tay vái lễ tại khu vực quy định.',
        'Bỏ tiền công đức gọn gàng vào hòm công đức chính thức thay vì rải tiền lẻ lên đĩa lễ.'
      ],
      donts: [
        'Không tin vào các lời chèo kéo xem bói, giải hạn hay mua "lộc" giá cao ở khu vực cổng ngoài.',
        'Không đọc to bài khấn hoặc dùng điện thoại quay phát livestream trực diện vào người khác đang hành lễ.',
        'Không chen lấn đứng chắn ngay chính giữa cửa ra vào tam quan.'
      ],
      faqs: [
        { q: 'Phủ Tây Hồ mở cửa mấy giờ dịp đầu năm 2027?', a: 'Phủ Tây Hồ thường mở cửa đón khách từ khoảng 5h00 sáng đến 19h00 tối hằng ngày; riêng Mùng 1 Tết (06/02/2027) và Rằm tháng Giêng (20/02/2027), giờ mở cửa có thể kéo dài hơn.' },
        { q: 'Đi lễ Phủ Tây Hồ có bắt buộc sắm lễ mặn không?', a: 'Hoàn toàn không. Một mâm lễ chay gồm hoa tươi, quả sạch, nước tinh khiết, trà hoặc bánh oản đã rất trang nghiêm.' },
        { q: 'Chính tiệc Phủ Tây Hồ năm Đinh Mùi 2027 là ngày nào?', a: 'Hai mốc đông nhất là Rằm tháng Giêng 15/01 ÂL (Thứ Bảy, 20/02/2027 DL) và Tiệc Thánh Mẫu Liễu Hạnh 03/03 ÂL (Thứ Sáu, 09/04/2027 DL).' }
      ],
      extraLink: ['/vi/di-san/phu-tay-ho-ha-noi-den-phu-tho-mau-lieu-hanh-kinh-nghiem-di-le/', 'Đọc bài chuyên sâu về lịch sử Phủ Tây Hồ']
    },
    {
      group: 'den',
      slug: 'van-khan-den-ong-hoang-muoi-2027',
      short: 'Đền Ông Hoàng Mười (Nghệ An)',
      badge: '10/10 ÂL (07/11/2027)',
      title: 'Văn Khấn Đền Ông Hoàng Mười 2027 (Nghệ An) Chuẩn Mực & Hướng Dẫn Sắm Lễ Chay',
      desc: 'Bài văn khấn Đền Ông Hoàng Mười (Hưng Nguyên, Nghệ An) đầu xuân 2027 có nút sao chép 1 chạm: mốc chính tiệc 10/10 ÂL (Chủ Nhật 07/11/2027 DL), ý nghĩa Địa Phủ, mâm lễ chay và phép tắc đi lễ.',
      cover: '/web/img/uploads/bai12-woodcarving-lacquer-craft.webp',
      coverAlt: 'Kiến trúc điện thờ gỗ sơn son thếp vàng cổ kính vùng Bắc Trung Bộ Việt Nam (Minh họa văn hóa tạo bằng AI)',
      loc: 'Xã Hưng Thịnh, huyện Hưng Nguyên, tỉnh Nghệ An',
      dates: 'Mùng 1 Tết: 06/02/2027 (T7) · Đông khách cả tháng Giêng · Chính tiệc 10/10 ÂL: 07/11/2027 (CN)',
      deity: 'Quan Hoàng Mười (Hàng Ông Hoàng — Địa Phủ)',
      aeo: 'Văn khấn Đền Ông Hoàng Mười năm Đinh Mùi 2027 hướng tới lòng tri ân vị danh tướng văn võ song toàn thuộc Địa Phủ (cõi mẹ đất sinh sôi, sắc vàng) tại Nghệ An. Bài khấn ngắn gọn đủ 4 bước, kết hợp lễ chay thanh tịnh.',
      prayerTitle: 'Bài Văn Khấn Đền Ông Hoàng Mười Đầu Xuân & Ngày Tiệc 2027',
      prayer: `Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Hội Đồng Tam – Tứ Phủ, cùng Quan Hoàng Mười trấn thủ vùng sông Lam xứ Nghệ và chư vị tiền nhân bản đền.

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Hôm nay chúng con thành tâm về trước cửa đền dâng hương hoa, lễ vật thanh tịnh kính lễ Ngài. Con xin tri ân công đức mở mang bờ cõi, giúp dân an cư lạc nghiệp và giữ gìn đạo lý nhân nghĩa vùng sông Lam.

Bước vào năm Đinh Mùi 2027, con xin nguyện giữ tâm trong sáng, chăm chỉ học tập và làm việc chân chính, sống biết sẻ chia với gia đình và cộng đồng. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con sức khỏe vững vàng, trí tuệ minh mẫn, công việc hanh thông và bình an trọn vẹn.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Nằm yên bình bên dòng sông Mộc vùng Hưng Nguyên (Nghệ An), Đền Ông Hoàng Mười (Đền Xuân Am) là di tích tâm linh – văn hóa nổi tiếng bậc nhất xứ Nghệ, rất đông du khách ghé thăm ngay từ những ngày đầu xuân Đinh Mùi 2027.',
      history: 'Trong hệ thống điện thần Đạo Mẫu Tứ Phủ, Ông Hoàng Mười là vị Hoàng nổi tiếng văn võ song toàn, gắn liền với sắc vàng rực rỡ của Địa Phủ (cõi mẹ đất nuôi dưỡng vạn vật). Văn hóa đi lễ tại đây đề cao tinh thần hiếu học, chính trực và nghĩa tình.',
      order: [
        ['Thượng Điện (Ban Tam Tòa Thánh Mẫu & Hội Đồng)', 'Hoa cúc vàng, ngũ quả tươi, trầu cau, nước lọc và bánh oản chay', 'Bày lễ gọn gàng ở hai bên, không che khuất tầm nhìn ban chính'],
        ['Trung Điện & Cung thờ Ông Hoàng Mười', 'Hoa tươi, trái cây theo mùa, trà xanh hoặc hộp bánh gọn nhẹ', 'Hạn chế dùng rượu bia hay đồ nhựa khó phân hủy khi dâng lễ'],
        ['Các ban tả hữu (Sơn Trang, Cô, Cậu)', 'Hoa quả tươi nhẹ nhàng, chắp tay thành kính', 'Giữ trật tự, tránh xô đẩy trong mùa cao điểm đầu năm']
      ],
      dos: [
        'Kết hợp ghé thăm các di tích lịch sử vùng sông Lam (Nghệ An – Hà Tĩnh) để hành trình xuân thêm giàu ý nghĩa văn hóa.',
        'Chọn hoa cúc vàng hoặc hoa tươi trang nhã phù hợp sắc màu biểu tượng của Địa Phủ.',
        'Giữ gìn vệ sinh khuôn viên đền, không thả rác hoặc túi nilon xuống sông Mộc.'
      ],
      donts: [
        'Không viết sớ cầu chuyện cờ bạc, trả đũa hay lợi ích bất chính.',
        'Không đốt vàng mã với số lượng lớn gây khói bụi ngột ngạt.',
        'Không tự ý chạm vào đồ thờ tự, sắc phong hay hiện vật cổ trưng bày.'
      ],
      faqs: [
        { q: 'Chính tiệc Đền Ông Hoàng Mười năm 2027 là ngày nào dương lịch?', a: 'Chính tiệc 10/10 Âm lịch năm Đinh Mùi 2027 rơi vào Chủ Nhật, ngày 07/11/2027 Dương lịch.' },
        { q: 'Đi lễ Đền Ông Hoàng Mười nên mặc trang phục màu gì?', a: 'Không bắt buộc phải mặc theo màu sắc riêng; quan trọng nhất là trang phục kín đáo, lịch sự, gọn gàng.' },
        { q: 'Phân biệt Ông Hoàng Mười và Ông Hoàng Bảy thế nào?', a: 'Ông Hoàng Bảy (Bảo Hà, Lào Cai) gắn với biên cương Tây Bắc; Ông Hoàng Mười (Nghệ An) gắn với vùng sông Lam miền Trung và sắc vàng của Địa Phủ.' }
      ],
      extraLink: ['/vi/di-san/so-sanh-ong-hoang-bay-bao-ha-va-ong-hoang-muoi-nghe-an-lich-su-bieu-tuong/', 'So sánh lịch sử Ông Hoàng Bảy & Ông Hoàng Mười']
    },
    {
      group: 'den',
      slug: 'van-khan-den-ong-hoang-bay-bao-ha-2027',
      short: 'Đền Bảo Hà — Ông Hoàng Bảy',
      badge: '17/07 ÂL (18/08/2027)',
      title: 'Văn Khấn Đền Ông Hoàng Bảy (Bảo Hà, Lào Cai) 2027 Chuẩn Mực & Văn Minh',
      desc: 'Bài văn khấn Đền Bảo Hà (Đền Ông Hoàng Bảy, Lào Cai) đầu xuân Đinh Mùi 2027 có nút sao chép 1 chạm: lịch tiệc 17/07 ÂL (18/08/2027 DL), lịch sử giữ yên biên cương, sắm lễ chay và đính chính hiểu lầm.',
      cover: '/web/img/uploads/bai6-altar-courtyard-etiquette.webp',
      coverAlt: 'Sân đền cổ kính nép mình bên núi non miền Bắc với du khách ăn mặc trang nhã đi lễ đầu xuân (Minh họa văn hóa tạo bằng AI)',
      loc: 'Xã Bảo Hà, huyện Bảo Yên, tỉnh Lào Cai',
      dates: 'Mùng 1 Tết: 06/02/2027 (T7) · Du xuân tháng Giêng · Chính tiệc 17/07 ÂL: 18/08/2027 (T4)',
      deity: 'Thần Vệ Quốc Hoàng Bảy (Danh tướng biên cương Tây Bắc)',
      aeo: 'Văn khấn Đền Ông Hoàng Bảy (Bảo Hà, Lào Cai) năm 2027 nhấn mạnh lòng biết ơn vị danh tướng giữ yên biên cương sông Hồng và nguyện làm ăn chân chính. Bài khấn chuẩn gồm 4 bước ngắn gọn, tránh tuyệt đối quan niệm cầu cờ bạc hay mê tín.',
      prayerTitle: 'Bài Văn Khấn Đền Ông Hoàng Bảy (Bảo Hà) Năm Đinh Mùi 2027',
      prayer: `Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Hội Đồng Tam – Tứ Phủ, cùng Thần Vệ Quốc Hoàng Bảy trấn giữ vùng Bảo Hà (Lào Cai) và chư vị tướng sĩ tiền nhân.

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân dịp đầu xuân năm mới, chúng con thành tâm về trước đền Bảo Hà dâng hương hoa, lễ vật thanh tịnh để tưởng nhớ công đức Ngài và các thế hệ đi trước đã giữ yên bờ cõi sông Hồng.

Chúng con xin nguyện một năm Đinh Mùi 2027 sống ngay thẳng, lao động chân chính, giữ gìn chữ tín và yêu thương gia đình. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con mạnh khỏe, bình an, tâm trí vững vàng và mọi công việc chính đáng đều hanh thông thuận lợi.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Tựa lưng vào đồi Cấm bên bờ sông Hồng, Đền Bảo Hà (Bảo Yên, Lào Cai) là Di tích lịch sử – văn hóa quốc gia thu hút hàng triệu lượt khách mỗi năm.',
      history: 'Cuối thời Lê (thế kỷ XVIII), tướng quân Hoàng Bảy dẫn quân bảo vệ vùng biên cương Bảo Hà – Lào Cai, giúp đồng bào khai khẩn ruộng nương. Giá trị cốt lõi của Đền Bảo Hà là lòng yêu nước và đạo lý uống nước nhớ nguồn.',
      order: [
        ['Ban Công Đồng & Thượng Điện', 'Hoa tươi, ngũ quả sạch, trầu cau, nước lọc và bánh oản chay', 'Bày gọn hai bên bàn lễ, không đặt vật nặng che bát hương'],
        ['Cung thờ chính Ông Hoàng Bảy', 'Trà xanh sạch, trái cây tươi, hoa cúc hoặc hoa huệ trắng', 'Giữ giọng khấn nhỏ nhẹ, lịch sự nhường chỗ cho đoàn đi sau'],
        ['Ban Sơn Trang & tả hữu', 'Lễ chay gọn nhẹ, hạn chế bao bì nhựa và thuốc lá', 'Không xả rác quanh khuôn viên đền ven sông Hồng']
      ],
      dos: [
        'Lên lịch đi ban ngày; di chuyển cao tốc Hà Nội – Lào Cai an toàn.',
        'Giữ thái độ tôn kính vị danh tướng giữ nước — cầu bình an, sức khỏe, ý chí vững vàng.',
        'Thụ lộc gọn gàng mang về gia đình thay vì bỏ lại trên bàn lễ.'
      ],
      donts: [
        'Tuyệt đối không biến Đền Bảo Hà thành nơi xin số đề, cầu cờ bạc hay mê tín dị đoan.',
        'Không mua sắm vàng mã quá khổ gây cháy nổ và ô nhiễm.',
        'Không chen lấn xô đẩy khi hành lễ tại chính điện.'
      ],
      faqs: [
        { q: 'Ngày tiệc chính Đền Bảo Hà (Ông Hoàng Bảy) năm 2027 là ngày nào?', a: 'Chính tiệc 17/07 Âm lịch năm Đinh Mùi 2027 rơi vào Thứ Tư, ngày 18/08/2027 Dương lịch.' },
        { q: 'Đi lễ Đền Bảo Hà có nên dâng lễ chay không?', a: 'Rất nên. Lễ chay (hoa tươi, quả sạch, trà thơm, nước tinh khiết) trang nghiêm và tiết kiệm.' },
        { q: 'Đền Bảo Hà cách Hà Nội bao xa?', a: 'Khoảng 220–240 km theo tuyến cao tốc Nội Bài – Lào Cai.' }
      ],
      extraLink: ['/vi/di-san/den-bao-ha-lao-cai-va-den-song-son-thanh-hoa-den-phu-hanh-huong/', 'Cẩm nang hành hương Đền Bảo Hà & Đền Sòng Sơn']
    },
    {
      group: 'den',
      slug: 'van-khan-den-ba-chua-kho-2027',
      short: 'Đền Bà Chúa Kho (Bắc Ninh)',
      badge: '14/01 ÂL (19/02/2027)',
      title: 'Văn Khấn Đền Bà Chúa Kho (Bắc Ninh) 2027 Chuẩn Mực — Giải Mã Đúng Tục "Vay Lộc"',
      desc: 'Bài văn khấn Đền Bà Chúa Kho (làng Cổ Mễ, Bắc Ninh) đầu xuân Đinh Mùi 2027 có nút sao chép 1 chạm: chính tiệc 14/01 ÂL (Thứ Sáu 19/02/2027 DL), bảng sắm lễ chay và đính chính hiểu lầm vay – trả lễ.',
      cover: '/web/img/uploads/bai6-offerings-tray.webp',
      coverAlt: 'Mâm lễ chay thanh tịnh gồm hoa tươi, ngũ quả và trầu cau trong không gian đền truyền thống Bắc Ninh (Minh họa văn hóa tạo bằng AI)',
      loc: 'Làng Cổ Mễ, phường Vũ Ninh, TP. Bắc Ninh, tỉnh Bắc Ninh',
      dates: 'Mùng 1 Tết: 06/02/2027 (T7) · Chính tiệc 14/01 ÂL: Thứ Sáu, 19/02/2027 · Rằm tháng Giêng: 20/02/2027 (T7)',
      deity: 'Bà Chúa Kho (Bậc tiền nhân coi giữ kho lương thời Lý)',
      aeo: 'Văn khấn Đền Bà Chúa Kho đầu xuân Đinh Mùi 2027 (chính tiệc 14/01 ÂL = Thứ Sáu 19/02/2027 DL) thể hiện tâm nguyện noi gương người phụ nữ làng Cổ Mễ thời Lý: chăm chỉ, tiết kiệm và giữ chữ tín. Bài khấn không mang tính vay nợ tâm linh.',
      prayerTitle: 'Bài Văn Khấn Đền Bà Chúa Kho Đầu Xuân Đinh Mùi 2027',
      prayer: `Con kính lạy Bà Chúa Kho cùng chư vị tiền nhân bản đền Cổ Mễ (Bắc Ninh).

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân dịp đầu xuân năm mới Đinh Mùi 2027, chúng con thành tâm dâng hương hoa, lễ vật thanh tịnh kính lễ trước án. Con xin bày tỏ lòng biết ơn công đức của Ngài đã tận tụy trông coi kho lương, giúp dân vượt qua gian khó và để lại tấm gương về sự cần cù, liêm chính.

Bước sang năm mới, con xin nguyện noi theo đức chăm chỉ, chi tiêu tiết kiệm, quản lý công việc minh bạch và giữ chữ tín với mọi người. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con sức khỏe dồi dào, bình an vững vàng và công việc chân chính gặp nhiều thuận lợi.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Mỗi dịp tháng Giêng, con đường lên núi Kho (làng Cổ Mễ, TP. Bắc Ninh) lại tấp nập dòng người hành hương. Chuẩn bị bài văn khấn đúng mực giúp bạn bước vào đền với tâm thế sáng suốt thay vì lo sợ chuyện "vay phải trả lãi gấp đôi".',
      history: 'Theo thần tích Kinh Bắc, Bà Chúa Kho là người phụ nữ tài đức thời Lý có công chiêu dân lập ấp và coi giữ kho lương quốc gia trên núi Kho. Hình ảnh "vay lộc" là ước lệ nhắc người đi làm ăn giữ kỷ luật và biết tri ân.',
      order: [
        ['Ban Công Đồng / Tiền Tế', 'Hoa tươi, ngũ quả sạch, trầu cau, nước lọc và hộp trà hoặc bánh nhỏ', 'Bày gọn gàng, tránh đặt mâm quá khổ gây tắc nghẽn'],
        ['Cung thờ chính Bà Chúa Kho', 'Lễ chay thanh tịnh, hương nhẹ (ưu tiên 1 nén hương hoặc vái tay)', 'Đọc thầm bài khấn, nhường chỗ cho người đến sau'],
        ['Các ban tả hữu bản đền', 'Trái cây theo mùa, giữ trật tự nhẹ nhàng', 'Gửi đóng góp tu bổ vào hòm công đức chính thức']
      ],
      dos: [
        'Nên đi vào ngày thường trong tháng Giêng để tránh tắc nghẽn dịp 14/01 ÂL (19/02/2027).',
        'Xem lời khấn đầu năm là cam kết tự giác của bản thân về kỷ luật làm việc và chi tiêu.',
        'Lựa chọn lễ chay sạch sẽ, dễ thụ lộc mang về.'
      ],
      donts: [
        'Không tin rằng đốt nhiều tiền vàng mã hay đổi tiền lẻ sẽ đổi được tài lộc.',
        'Không hoang mang sợ bị "phạt nặng" nếu cuối năm bận chưa kịp quay lại tạ lễ.',
        'Không rải tiền lẻ trực tiếp lên bàn thờ hoặc nhét vào tượng thờ.'
      ],
      faqs: [
        { q: 'Chính tiệc Đền Bà Chúa Kho năm Đinh Mùi 2027 là ngày nào?', a: 'Chính tiệc 14/01 ÂL rơi vào Thứ Sáu, ngày 19/02/2027 Dương lịch.' },
        { q: 'Cuối năm chưa kịp quay lại tạ lễ có sao không?', a: 'Không sao cả. Bạn có thể bày tỏ lòng tri ân tại nhà hoặc quay lại lúc thuận tiện.' },
        { q: 'Có cần thuê người viết sớ dài không?', a: 'Không bắt buộc. Khấn bằng tiếng Việt giản dị và chân thành đã trọn vẹn lễ nghĩa.' }
      ],
      extraLink: ['/vi/di-san/den-ba-chua-kho-bac-ninh-dau-xuan-2027-ngay-tiec-vay-loc/', 'Xem phân tích sâu về tục "vay lộc" Đền Bà Chúa Kho']
    },
    {
      group: 'den',
      slug: 'van-khan-phu-day-nam-dinh-2027',
      short: 'Phủ Dầy (Nam Định)',
      badge: '03/03 ÂL (09/04/2027)',
      title: 'Văn Khấn Phủ Dầy (Nam Định) 2027 Chuẩn Mực — Đại Lễ Tháng Ba 03/03 ÂL (09/04/2027)',
      desc: 'Bài văn khấn Phủ Dầy (Vụ Bản, Nam Định) năm Đinh Mùi 2027 có nút sao chép 1 chạm: lịch chính tiệc Thánh Mẫu Liễu Hạnh 03/03 ÂL (Thứ Sáu 09/04/2027 DL), thứ tự thăm Tiên Hương – Vân Cát – Lăng Mẫu và sắm lễ chay.',
      cover: '/web/img/uploads/bai10-phu-day-sanctuary-cover.webp',
      coverAlt: 'Quần thể Phủ Dầy cổ kính tại Nam Định đón mùa lễ hội Tháng Ba Tiệc Mẫu (Minh họa văn hóa tạo bằng AI)',
      loc: 'Xã Kim Thái, huyện Vụ Bản, tỉnh Nam Định',
      dates: 'Mùng 1 Tết: 06/02/2027 (T7) · Hội Phủ Dầy (03/03 ÂL): Thứ Sáu, 09/04/2027 DL',
      deity: 'Đệ Nhất Thánh Mẫu Liễu Hạnh (Trung tâm Thờ Mẫu Tam – Tứ Phủ)',
      aeo: 'Văn khấn Phủ Dầy (Nam Định) năm Đinh Mùi 2027 hướng tới tri ân Thánh Mẫu Liễu Hạnh trong đại lễ lớn nhất năm của Đạo Mẫu (03/03 ÂL = Thứ Sáu, 09/04/2027 DL). Bài khấn 4 bước dùng chung trang nghiêm tại Phủ Tiên Hương, Phủ Vân Cát và Lăng Mẫu.',
      prayerTitle: 'Bài Văn Khấn Phủ Dầy (Phủ Tiên Hương / Vân Cát / Lăng Mẫu) 2027',
      prayer: `Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Đệ Nhất Thượng Thiên Thánh Mẫu Liễu Hạnh, cùng chư vị Hội Đồng Tam – Tứ Phủ và các bậc tiền nhân tại quần thể di tích Phủ Dầy (Nam Định).

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân dịp đầu xuân / mùa hội Tháng Ba năm Đinh Mùi 2027, chúng con thành tâm hành hương về chốn tổ Phủ Dầy, dâng hương hoa lễ vật thanh tịnh kính lễ Thánh Mẫu. Con xin tri ân công đức che chở, tinh thần hiếu nghĩa, yêu thương con người và di sản văn hóa quý báu mà cha ông đã gìn giữ bao đời.

Chúng con xin nguyện sống thiện lương, kính trọng ông bà cha mẹ, giữ hòa thuận gia đình và làm ăn ngay thẳng. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con sức khỏe dồi dào, bình an vững vàng và tâm trí sáng suốt.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Nhắc đến câu truyền tụng "Tháng Tám giỗ Cha, tháng Ba giỗ Mẹ", "giỗ Mẹ" chính là lễ hội Phủ Dầy tại Vụ Bản, Nam Định — trung tâm thực hành tín ngưỡng Thờ Mẫu Tam phủ (UNESCO 2016) lớn nhất cả nước.',
      history: 'Quần thể Phủ Dầy gồm hơn 20 công trình lớn nhỏ, tiêu biểu là Phủ Tiên Hương (Phủ Chính), Phủ Vân Cát và Lăng Mẫu Liễu Hạnh — biểu tượng cho lòng nhân ái, hiếu thảo và khát vọng tự do của người phụ nữ Việt Nam.',
      order: [
        ['Phủ Tiên Hương (Phủ Chính)', 'Hoa cúc vàng hoặc hoa sen, ngũ quả sạch, trầu cau, bánh oản chay', 'Không gian trung tâm; giữ trật tự và trang phục kín đáo'],
        ['Phủ Vân Cát', 'Hoa tươi, trái cây theo mùa, nước lọc và trà khô gọn nhẹ', 'Hạn chế mang vàng mã cồng kềnh qua sân phủ đông người'],
        ['Lăng Mẫu Liễu Hạnh', 'Bó hoa tươi giản dị, 1 nén hương thơm hoặc vái tay thành kính', 'Đi chậm rãi, giữ sự yên tĩnh trang nghiêm tại khu lăng']
      ],
      dos: [
        'Đi theo lộ trình Phủ Tiên Hương → Phủ Vân Cát → Lăng Mẫu; mang giày dễ đi bộ.',
        'Lắng nghe nghệ thuật Hát Chầu Văn truyền thống nếu có buổi diễn xướng cộng đồng.',
        'Chủ động mang nước uống cá nhân và giữ gìn vệ sinh di tích.'
      ],
      donts: [
        'Không quay phim, chụp ảnh quá sát làm phiền các nghi lễ đang diễn ra.',
        'Không chen lấn trong lễ rước kiệu dịp 03/03 ÂL (09/04/2027).',
        'Không nghe theo dịch vụ tâm linh thu phí cao quanh khu vực lễ hội.'
      ],
      faqs: [
        { q: 'Hội Phủ Dầy năm 2027 là ngày nào dương lịch?', a: 'Chính tiệc 03/03 ÂL năm Đinh Mùi 2027 rơi vào Thứ Sáu, ngày 09/04/2027 Dương lịch.' },
        { q: 'Thứ tự thăm quan các điểm chính Phủ Dầy thế nào?', a: 'Phổ biến nhất là Phủ Tiên Hương → Phủ Vân Cát → Lăng Mẫu Liễu Hạnh.' },
        { q: 'Có cần sắm 3 mâm lễ riêng biệt không?', a: 'Không bắt buộc. Chỉ cần lễ chay nhỏ gọn hoặc dâng hương hoa thanh tịnh là đủ.' }
      ],
      extraLink: ['/vi/di-san/phu-day-nam-dinh-le-hoi-den-phu-thang-ba-tiec-mau/', 'Đọc bài chuyên sâu về Hội Phủ Dầy Nam Định']
    },
    /* --- 5 BÀI ĐỢT 2 MỚI --- */
    {
      group: 'den',
      slug: 'van-khan-den-mau-dong-dang-2027',
      short: 'Đền Mẫu Đồng Đăng (Lạng Sơn)',
      badge: '10/01 ÂL (15/02/2027)',
      title: 'Văn Khấn Đền Mẫu Đồng Đăng 2027 (Lạng Sơn) — Lễ Hội Mùng 10 Giêng (15/02/2027)',
      desc: 'Bài văn khấn Đền Mẫu Đồng Đăng (Cao Lộc, Lạng Sơn) đầu xuân Đinh Mùi 2027 có nút sao chép 1 chạm: chính hội 10/01 ÂL (Thứ Hai, 15/02/2027 DL), gợi ý sắm lễ chay và lưu ý di chuyển cửa khẩu.',
      cover: '/web/img/uploads/bai6-modest-attire-gate.webp',
      coverAlt: 'Cổng tam quan ngôi đền cổ miền biên cương phía Bắc trong nắng xuân đầu năm (Minh họa văn hóa tạo bằng AI)',
      loc: 'Thị trấn Đồng Đăng, huyện Cao Lộc, tỉnh Lạng Sơn',
      dates: 'Mùng 1 Tết: 06/02/2027 (T7) · Lễ hội chính 10/01 ÂL: Thứ Hai, 15/02/2027 DL',
      deity: 'Tam Tòa Thánh Mẫu, Thánh Mẫu Liễu Hạnh & Ban Sơn Trang',
      aeo: 'Văn khấn Đền Mẫu Đồng Đăng (Lạng Sơn) năm Đinh Mùi 2027 (lễ hội chính 10/01 ÂL = Thứ Hai, 15/02/2027 DL) thể hiện lòng tri ân nơi địa đầu Tổ quốc, cầu bình an, sức khỏe và công việc thuận lợi.',
      prayerTitle: 'Bài Văn Khấn Đền Mẫu Đồng Đăng Đầu Xuân Đinh Mùi 2027',
      prayer: `Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Đệ Nhất Thượng Thiên Thánh Mẫu Liễu Hạnh, Đệ Nhị Thượng Ngàn Thánh Mẫu, cùng Hội Đồng Tứ Phủ và chư vị Sơn Trang bản đền Đồng Đăng (Lạng Sơn).

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân dịp đầu xuân năm mới Đinh Mùi 2027, chúng con thành tâm hành hương về miền biên cương xứ Lạng, dâng hương hoa lễ vật thanh tịnh kính lễ trước án. Con xin kính chúc đất nước thái bình, biên cương vững chãi, nhân dân no ấm yên vui.

Chúng con xin nguyện sống ngay thẳng, làm ăn chân chính, biết kính trọng người lớn tuổi và giữ gìn tình cảm gia đình. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con sức khỏe dồi dào, đi lại bình an và mọi việc hanh thông thuận lợi.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Nằm ngay gần cửa khẩu quốc tế vùng biên cương xứ Lạng, Đền Mẫu Đồng Đăng (hay Đồng Đăng Linh Tự) nổi tiếng bởi kiến trúc độc đáo nằm sát núi đá tự nhiên và lễ hội đầu xuân tưng bừng vào **Mùng 10 tháng Giêng (Thứ Hai, 15/02/2027 DL)**.',
      history: 'Đền được xây dựng từ lâu đời và gắn liền với huyền tích cuộc gặp gỡ giữa Thánh Mẫu Liễu Hạnh và trạng nguyên Phùng Khắc Khoan sau chuyến đi sứ. Trong suốt nhiều thế kỷ, ngôi đền là điểm tựa tinh thần vững chắc của người dân các dân tộc vùng cao Lạng Sơn.',
      order: [
        ['Chính Điện (Tam Tòa Thánh Mẫu & Mẫu Liễu Hạnh)', 'Hoa tươi, ngũ quả sạch, trầu cau, nước lọc và bánh oản chay', 'Không đặt lễ mặn hay vàng mã cồng kềnh vào trong cung'],
        ['Ban Sơn Trang & động đá tự nhiên', 'Trái cây rừng/theo mùa, trà thơm xứ Lạng gọn nhẹ', 'Di chuyển cẩn thận bậc đá khi đông người']
      ],
      dos: [
        'Mặc áo ấm gọn gàng và mang giày bám tốt vì thời tiết tháng Giêng xứ Lạng thường se lạnh, có sương ẩm.',
        'Kết hợp tham quan văn hóa ẩm thực và chợ biên giới Lạng Sơn văn minh.',
        'Giữ vệ sinh chung, tránh để lại rác nhựa trong khuôn viên đền.'
      ],
      donts: [
        'Không tin lời mời chào đổi tiền lẻ chênh lệch cao hay mua "bùa bình an" không rõ nguồn gốc.',
        'Không chen lấn xô đẩy tại khu vực cổng hẹp và động đá ngày 10/01 ÂL.',
        'Không xả khói hương dày đặc trong khu vực trần đá kín.'
      ],
      faqs: [
        { q: 'Lễ hội Đền Mẫu Đồng Đăng năm 2027 là ngày nào?', a: 'Chính hội 10/01 Âm lịch rơi vào Thứ Hai, ngày 15/02/2027 Dương lịch.' },
        { q: 'Đi lễ Đền Mẫu Đồng Đăng cần chuẩn bị gì?', a: 'Lễ chay thanh tịnh gọn nhẹ, trang phục kín đáo giữ ấm và giày dép thoải mái đi bậc đá.' },
        { q: 'Đền Mẫu Đồng Đăng cách TP. Lạng Sơn bao xa?', a: 'Đền cách trung tâm TP. Lạng Sơn khoảng 14 km về hướng bắc, đường đi thuận tiện bằng ô tô.' }
      ],
      extraLink: ['/vi/tra-cuu-di-le-2027/?den=mau-dong-dang', 'Xem nhanh trên công cụ tra cứu 10 đền phủ']
    },
    {
      group: 'den',
      slug: 'van-khan-den-song-son-2027',
      short: 'Đền Sòng Sơn (Thanh Hóa)',
      badge: '26/02 & 03/03 ÂL',
      title: 'Văn Khấn Đền Sòng Sơn 2027 (Thanh Hóa) Chuẩn Mực — Chính Tiệc 26/02 & 03/03 ÂL',
      desc: 'Bài văn khấn Đền Sòng Sơn (Bỉm Sơn, Thanh Hóa) đầu xuân Đinh Mùi 2027 có nút sao chép 1 chạm: chính tiệc 26/02 ÂL (02/04/2027) và 03/03 ÂL (09/04/2027), sắm lễ chay và lưu ý hành hương.',
      cover: '/web/img/uploads/bai9-four-palaces-silk-robes.webp',
      coverAlt: 'Sắc màu y phục truyền thống Tứ Phủ rực rỡ trang nghiêm trong không gian di sản Đạo Mẫu (Minh họa văn hóa tạo bằng AI)',
      loc: 'Phường Bắc Sơn, thị xã Bỉm Sơn, tỉnh Thanh Hóa',
      dates: 'Mùng 1 Tết: 06/02/2027 · Tiệc Đền Sòng 26/02 ÂL: 02/04/2027 (T6) & 03/03 ÂL: 09/04/2027 (T6)',
      deity: 'Thánh Mẫu Liễu Hạnh & Cô Chín Sòng Sơn',
      aeo: 'Văn khấn Đền Sòng Sơn (Bỉm Sơn, Thanh Hóa) năm 2027 tri ân Thánh Mẫu Liễu Hạnh và Cô Chín Sòng Sơn nơi cửa ngõ xứ Thanh. Hai mốc chính tiệc 2027 là Thứ Sáu 02/04/2027 (26/02 ÂL) và Thứ Sáu 09/04/2027 (03/03 ÂL).',
      prayerTitle: 'Bài Văn Khấn Đền Sòng Sơn Đầu Xuân & Mùa Tiệc 2027',
      prayer: `Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Đệ Nhất Thượng Thiên Thánh Mẫu Liễu Hạnh, kính lạy Cô Chín Sòng Sơn cùng Hội Đồng Tứ Phủ và chư vị tiền nhân bản đền Sòng Sơn (Thanh Hóa).

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Hôm nay chúng con thành tâm về trước cửa đền Sòng Sơn dâng hương hoa, lễ vật thanh tịnh kính lễ Thánh Mẫu và Cô Chín. Con xin tri ân công đức che chở, giúp dân trừ tà bảo thiện và gìn giữ di sản văn hóa thiêng liêng của vùng đất xứ Thanh.

Chúng con xin nguyện giữ tâm hiền lành, nói năng lễ độ, chăm chỉ làm việc và biết yêu thương gia đình. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con mạnh khỏe, bình an, tâm trí vững vàng và mọi sự hanh thông.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Tọa lạc bên quốc lộ 1A tại thị xã Bỉm Sơn (Thanh Hóa), Đền Sòng Sơn (Sùng Sơn) được mệnh danh là "đền thiêng bậc nhất xứ Thanh" — nơi nổi tiếng linh thiêng gắn với Thánh Mẫu Liễu Hạnh và huyền tích Cô Chín Giếng ngay gần kề.',
      history: 'Đền Sòng Sơn được xây dựng từ thời vua Lê Hiển Tông (thế kỷ XVIII), gắn liền với câu chuyện Thánh Mẫu Liễu Hạnh hiển linh tại vùng đèo Ba Dội – Tam Điệp để giúp dân và dạy đạo lý nhân nghĩa. Nhiều đoàn hành hương thường kết hợp đi Đền Sòng Sơn cùng Đền Cô Chín trong cùng buổi.',
      order: [
        ['Đền Sòng Sơn (Chính Điện Mẫu Liễu Hạnh)', 'Hoa sen hoặc hoa huệ trắng, ngũ quả sạch, trầu cau, nước tinh khiết', 'Đặt gọn hai bên ban, lùi ra sau vạch khi khấn'],
        ['Đền Cô Chín (cách khoảng 1 km)', 'Hoa tươi màu hồng/trắng nhẹ nhàng, trái cây sạch, bánh oản', 'Giữ trật tự quanh khu vực giếng nước cổ, không thả tiền lẻ xuống giếng']
      ],
      dos: [
        'Kết hợp tham quan Đền Sòng Sơn và Đền Cô Chín trong cùng lộ trình để tiết kiệm thời gian.',
        'Đi vào sáng sớm ngày thường để tránh lưu lượng xe cộ đông đúc trên trục Quốc lộ 1A.',
        'Giữ cảnh quan giếng nước cổ trong sạch, không thả rác hay tiền xu xuống nước.'
      ],
      donts: [
        'Không tin vào dịch vụ xem bói, gọi hồn hay phán số mệnh thu phí ở ngoài cổng đền.',
        'Không đốt quá nhiều vàng mã gây khói bụi khu vực chính điện.',
        'Không chen lấn đứng chắn lối ra vào khi dâng lễ.'
      ],
      faqs: [
        { q: 'Chính tiệc Đền Sòng Sơn năm 2027 là ngày nào?', a: 'Hai ngày chính tiệc quan trọng là 26/02 ÂL (Thứ Sáu, 02/04/2027 DL) và 03/03 ÂL (Thứ Sáu, 09/04/2027 DL).' },
        { q: 'Đi Đền Sòng Sơn có nên ghé Đền Cô Chín không?', a: 'Rất thuận tiện vì Đền Cô Chín chỉ cách Đền Sòng Sơn khoảng 1 km và gắn liền với nhau trong truyền thống hành hương xứ Thanh.' },
        { q: 'Có cần sắm lễ mặn khi đi Đền Sòng Sơn không?', a: 'Không bắt buộc. Lễ chay thanh tịnh luôn được khuyến khích.' }
      ],
      extraLink: ['/vi/di-san/den-bao-ha-lao-cai-va-den-song-son-thanh-hoa-den-phu-hanh-huong/', 'Cẩm nang hành hương Đền Sòng Sơn & Đền Bảo Hà']
    },
    {
      group: 'den',
      slug: 'van-khan-den-bac-le-2027',
      short: 'Đền Bắc Lệ (Lạng Sơn)',
      badge: '20/09 ÂL (17/10/2027)',
      title: 'Văn Khấn Đền Bắc Lệ 2027 (Lạng Sơn) Chuẩn Mực — Rừng Xanh Nhạc Phủ & Sắm Lễ Chay',
      desc: 'Bài văn khấn Đền Bắc Lệ (Hữu Lũng, Lạng Sơn) đầu xuân Đinh Mùi 2027 có nút sao chép 1 chạm: chính tiệc 20/09 ÂL (Chủ Nhật, 17/10/2027 DL), phụng thờ Mẫu Thượng Ngàn và hướng dẫn đi lễ xanh.',
      cover: '/web/img/uploads/bai12-dao-mau-heritage-museum.webp',
      coverAlt: 'Không gian trưng bày di sản văn hóa Đạo Mẫu Tứ Phủ trang nghiêm giữa thiên nhiên xanh mát (Minh họa văn hóa tạo bằng AI)',
      loc: 'Xã Tân Thành, huyện Hữu Lũng, tỉnh Lạng Sơn',
      dates: 'Đông khách cả tháng Giêng (từ 06/02/2027) · Chính tiệc 20/09 ÂL: Chủ Nhật, 17/10/2027 DL',
      deity: 'Đệ Nhị Thượng Ngàn Thánh Mẫu, Chầu Bé Bắc Lệ & Ban Sơn Trang',
      aeo: 'Văn khấn Đền Bắc Lệ (Hữu Lũng, Lạng Sơn) năm 2027 hướng tới lòng biết ơn Mẫu Thượng Ngàn (Nhạc Phủ — sắc xanh rừng núi) và Chầu Bé Bắc Lệ. Chính tiệc năm Đinh Mùi là 20/09 ÂL (Chủ Nhật, 17/10/2027 DL).',
      prayerTitle: 'Bài Văn Khấn Đền Bắc Lệ (Mẫu Thượng Ngàn & Chầu Bé) 2027',
      prayer: `Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Đệ Nhị Thượng Ngàn Thánh Mẫu (Nhạc Phủ), kính lạy Chầu Bé Bắc Lệ cùng chư vị Sơn Trang bản đền Bắc Lệ (Lạng Sơn).

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Hôm nay chúng con thành tâm về giữa núi rừng xanh mát bản đền Bắc Lệ, dâng hương hoa lễ vật thanh sạch kính lễ các Ngài. Con xin tri ân thiên nhiên chở che, công đức bảo hộ bình an cho nhân dân vùng núi rừng xứ Lạng.

Chúng con xin nguyện sống chan hòa với thiên nhiên, giữ tâm thiện lương, chăm chỉ lao động và chăm lo chu toàn cho gia đình. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con mạnh khỏe, bình an và cuộc sống hài hòa thuận lợi.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Ẩn mình trên ngọn đồi cao rợp bóng cây cổ thụ tại xã Tân Thành (Hữu Lũng, Lạng Sơn), Đền Bắc Lệ mang vẻ đẹp thanh tịnh hiếm có của không gian **Nhạc Phủ** (rừng núi xanh mát).',
      history: 'Đền Bắc Lệ là một trong những ngôi đền cổ kính nhất vùng Đông Bắc phụng thờ Mẫu Thượng Ngàn — vị Mẫu biểu tượng cho sự sống rừng núi, cây cối và nguồn nước sạch — cùng Chầu Bé Bắc Lệ nổi tiếng gần xa bởi lòng từ bi chở che cho người dân.',
      order: [
        ['Ban Công Đồng & Thượng Điện (Mẫu Thượng Ngàn)', 'Hoa tươi, trái cây rừng theo mùa, chè xanh, nước tinh khiết', 'Hạn chế bao bì nhựa và tuyệt đối không xả rác ra khu vực đồi rừng'],
        ['Cung thờ Chầu Bé Bắc Lệ & Ban Sơn Trang', 'Lễ chay gọn nhẹ, hương nhẹ, vái tay thành kính', 'Đi chậm rãi trên bậc thang đền']
      ],
      dos: [
        'Mặc giày thể thao/giày đế bệt dễ leo bậc đá và trang phục lịch sự kín đáo.',
        'Giữ nguyên vẻ xanh sạch cho rừng cổ thụ quanh đền — mang rác cá nhân về đúng nơi quy định.',
        'Có thể ghé thăm vào sáng cuối tuần dịp tháng Giêng hoặc chính tiệc 20/09 ÂL (17/10/2027).'
      ],
      donts: [
        'Không bẻ cành, ngắt hoa hay khắc tên lên cây cổ thụ và vách đá quanh đền.',
        'Không đốt vàng mã lớn gần tán cây khô dễ gây cháy rừng.',
        'Không sử dụng tiền lẻ rải khắp gốc cây hay kẽ đá.'
      ],
      faqs: [
        { q: 'Chính tiệc Đền Bắc Lệ năm 2027 là ngày nào?', a: 'Chính tiệc 20/09 Âm lịch năm Đinh Mùi 2027 rơi vào Chủ Nhật, ngày 17/10/2027 Dương lịch.' },
        { q: 'Đền Bắc Lệ thờ ai là chính?', a: 'Thờ Đệ Nhị Thượng Ngàn Thánh Mẫu (Nhạc Phủ) cùng Chầu Bé Bắc Lệ và chư vị Sơn Trang.' },
        { q: 'Đền Bắc Lệ cách Hà Nội bao xa?', a: 'Khoảng 80–90 km về hướng Đông Bắc theo cao tốc Bắc Giang – Lạng Sơn, rất thuận tiện đi về trong ngày.' }
      ],
      extraLink: ['/vi/tra-cuu-di-le-2027/?den=bac-le', 'Xem nhanh trên công cụ tra cứu 10 đền phủ']
    },
    {
      group: 'den',
      slug: 'van-khan-den-chua-thac-bo-2027',
      short: 'Đền Chúa Thác Bờ (Hòa Bình)',
      badge: '07/01 ÂL (12/02/2027)',
      title: 'Văn Khấn Đền Chúa Thác Bờ 2027 (Hòa Bình) — Khai Hội 07/01 ÂL (12/02/2027)',
      desc: 'Bài văn khấn Đền Chúa Thác Bờ (lòng hồ sông Đà, Hòa Bình) đầu xuân Đinh Mùi 2027 có nút sao chép 1 chạm: khai hội 07/01 ÂL (Thứ Sáu, 12/02/2027), chính tiệc 12/04 ÂL (17/05/2027) và lưu ý an toàn đi thuyền.',
      cover: '/web/img/uploads/bai11-phu-tay-ho-west-lake-cover.webp',
      coverAlt: 'Khung cảnh ngôi đền thanh bình soi bóng mặt hồ non nước hữu tình buổi sớm (Minh họa văn hóa tạo bằng AI)',
      loc: 'Xã Vầy Nưa (Đà Bắc) & xã Thung Nai (Cao Phong), tỉnh Hòa Bình',
      dates: 'Khai hội 07/01 ÂL: Thứ Sáu, 12/02/2027 DL · Chính tiệc 12/04 ÂL: Thứ Hai, 17/05/2027 DL',
      deity: 'Hai Bà Chúa Thác Bờ (Nữ thần hộ mệnh vùng sông Đà)',
      aeo: 'Văn khấn Đền Chúa Thác Bờ (Hòa Bình) năm Đinh Mùi 2027 tôn vinh Hai Bà Chúa có công giúp dân vượt thác dữ trên sông Đà. Khai hội đầu xuân là 07/01 ÂL (Thứ Sáu, 12/02/2027 DL), chính tiệc 12/04 ÂL (17/05/2027 DL).',
      prayerTitle: 'Bài Văn Khấn Đền Chúa Thác Bờ Đầu Xuân Đinh Mùi 2027',
      prayer: `Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Hai Bà Chúa Thác Bờ cùng chư vị Hội Đồng Tứ Phủ và bản đền sông Đà (Hòa Bình).

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân dịp đầu xuân năm mới Đinh Mùi 2027, chúng con thành tâm vượt sóng hồ sông Đà về dâng hương hoa lễ vật thanh tịnh trước án Chúa Thác Bờ. Con xin tri ân công đức che chở, giúp người dân vùng Tây Bắc vượt qua thác ghềnh và xây dựng cuộc sống ấm no.

Chúng con xin nguyện sống thiện lương, giữ gìn môi trường sông nước sạch đẹp và làm ăn chân chính. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con đi lại bình an, mưa thuận gió hòa, sức khỏe dồi dào và công việc thuận buồm xuôi gió.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Nằm giữa khung cảnh núi non kỳ vĩ của lòng hồ thủy điện sông Đà, Đền Chúa Thác Bờ là một trong những tuyến hành hương đầu xuân thơ mộng nhất miền Bắc, đặc biệt sôi động từ ngày **Lễ Khai Hạ 07/01 ÂL (Thứ Sáu, 12/02/2027 DL)**.',
      history: 'Đền phụng thờ hai người phụ nữ dân tộc Mường và Dao (Đinh Thị Vân và người con gái dân tộc Dao) đã có công giúp vua Lê Lợi vượt thác dữ sông Đà trong cuộc kháng chiến chống giặc Minh thế kỷ XV, sau được nhân dân suy tôn là vị thần hộ mệnh vùng sông nước Tây Bắc.',
      order: [
        ['Đền Chúa Thác Bờ (bờ trái Đà Bắc / bờ phải Cao Phong)', 'Hoa tươi, quả sạch, trà ấm và nước tinh khiết', 'Gọn nhẹ để dễ mang lên thuyền di chuyển qua lòng hồ'],
        ['Động Thác Bờ (nếu có ghé thăm)', 'Chắp tay vái lễ thanh tịnh, hạn chế hương khói trong hang đá', 'Chú ý bậc thang ẩm trơn và ánh sáng yếu']
      ],
      dos: [
        'Bắt buộc mặc áo phao đúng quy cách trong suốt thời gian đi tàu/thuyền trên lòng hồ sông Đà.',
        'Chọn nhà tàu được cấp phép an toàn, không đi thuyền chở quá số người quy định.',
        'Giữ sạch lòng hồ — không vứt vỏ chai, túi nilon hay đồ lễ xuống nước.'
      ],
      donts: [
        'Không đứng sát mũi thuyền chụp ảnh khi tàu đang chạy sóng lớn.',
        'Không tin lời chào mời mua vật phẩm "cầu lộc" giá cao tại bến tàu.',
        'Không thắp nhiều hương khói trong động đá hẹp.'
      ],
      faqs: [
        { q: 'Ngày khai hội Đền Chúa Thác Bờ năm 2027 là ngày nào?', a: 'Lễ Khai Hạ 07/01 Âm lịch rơi vào Thứ Sáu, ngày 12/02/2027 Dương lịch.' },
        { q: 'Chính tiệc Đền Chúa Thác Bờ năm 2027 là ngày nào?', a: 'Chính tiệc 12/04 Âm lịch rơi vào Thứ Hai, ngày 17/05/2027 Dương lịch.' },
        { q: 'Đi Đền Chúa Thác Bờ nên đi bến tàu nào?', a: 'Hai bến phổ biến nhất là cảng Thung Nai (Cao Phong) và bến Bích Hạ (TP. Hòa Bình), đều có tàu du lịch cấp phép.' }
      ],
      extraLink: ['/vi/tra-cuu-di-le-2027/?den=chua-thac-bo', 'Xem nhanh trên công cụ tra cứu 10 đền phủ']
    },
    {
      group: 'den',
      slug: 'van-khan-den-cua-ong-2027',
      short: 'Đền Cửa Ông (Quảng Ninh)',
      badge: '03/02 & 03/08 ÂL',
      title: 'Văn Khấn Đền Cửa Ông 2027 (Quảng Ninh) — Hội Xuân 03/02 ÂL (10/03/2027)',
      desc: 'Bài văn khấn Đền Cửa Ông (Cẩm Phả, Quảng Ninh) năm Đinh Mùi 2027 có nút sao chép 1 chạm: hội xuân 03/02 ÂL (Thứ Tư, 10/03/2027), chính hội 03/08 ÂL (Thứ Sáu, 03/09/2027) và hướng dẫn tham quan Đền Thượng – Trung – Hạ.',
      cover: '/web/img/uploads/bai12-woodcarving-lacquer-craft.webp',
      coverAlt: 'Nghệ thuật điêu khắc gỗ truyền thống trang nghiêm trong không gian đền thờ anh hùng dân tộc vùng biển Đông Bắc (Minh họa văn hóa tạo bằng AI)',
      loc: 'Phường Cửa Ông, TP. Cẩm Phả, tỉnh Quảng Ninh',
      dates: 'Hội xuân 03/02 ÂL: Thứ Tư, 10/03/2027 DL · Chính hội 03/08 ÂL: Thứ Sáu, 03/09/2027 DL',
      deity: 'Hưng Nhượng Đại Vương Trần Quốc Tảng (Nhà Trần) & Hệ thống Thờ Mẫu',
      aeo: 'Văn khấn Đền Cửa Ông (Cẩm Phả, Quảng Ninh) năm Đinh Mùi 2027 tri ân Hưng Nhượng Đại Vương Trần Quốc Tảng cùng các tướng lĩnh nhà Trần bảo vệ vùng biển Đông Bắc. Hội xuân 03/02 ÂL (10/03/2027), chính hội 03/08 ÂL (03/09/2027).',
      prayerTitle: 'Bài Văn Khấn Đền Cửa Ông (Đền Thượng / Trung / Hạ) Năm 2027',
      prayer: `Con kính lạy Đức Thánh Trần Hưng Đạo Đại Vương, kính lạy Hưng Nhượng Đại Vương Trần Quốc Tảng, cùng chư vị tướng lĩnh nhà Trần và chư vị tiền nhân bản đền Cửa Ông (Quảng Ninh).

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân dịp đầu xuân / mùa hội Đền Cửa Ông năm Đinh Mùi 2027, chúng con thành tâm về vùng biển Cẩm Phả dâng hương hoa lễ vật thanh tịnh kính lễ các Ngài. Con xin bày tỏ lòng tri ân sâu sắc tới công đức giữ yên bờ cõi, đánh đuổi ngoại xâm và bảo vệ bình an cho nhân dân vùng biển Đông Bắc.

Chúng con xin nguyện sống có trách nhiệm, giữ lòng yêu nước, lao động chân chính và chăm lo cho gia đình hòa thuận. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con sức khỏe dồi dào, bình an vững vàng và mọi công việc chính đáng đều hanh thông.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Nằm trên ngọn đồi nhìn thẳng ra vịnh Bái Tử Long hùng vĩ, Đền Cửa Ông (TP. Cẩm Phả, Quảng Ninh) là một trong số ít di tích lịch sử – văn hóa quốc gia đặc biệt có đầy đủ ba khu **Đền Hạ – Đền Trung – Đền Thượng** quy tụ trọn vẹn cả hệ thống anh hùng nhà Trần và tín ngưỡng Thờ Mẫu.',
      history: 'Đền được lập để phụng thờ Hưng Nhượng Đại Vương Trần Quốc Tảng (con trai thứ ba của Hưng Đạo Đại Vương Trần Quốc Tuấn), người có công lớn trong cuộc kháng chiến chống quân Nguyên – Mông và trấn giữ vùng biên hải Đông Bắc. Quần thể mang đậm khí phách hào hùng của đất Việt.',
      order: [
        ['Đền Hạ & Đền Trung (phía chân và lưng đồi)', 'Hoa tươi, trái cây sạch, trà xanh và nước lọc gọn nhẹ', 'Kết hợp chiêm ngưỡng kiến trúc và không gian thờ Mẫu tại Đền Trung'],
        ['Đền Thượng (đỉnh đồi hướng vịnh Bái Tử Long)', 'Lễ chay thanh tịnh, chắp tay thành kính dâng hương tại khu vực quy định', 'Lối lên nhiều bậc đá; giữ nhịp đi đều cho người lớn tuổi']
      ],
      dos: [
        'Mang giày đế bệt hoặc giày thể thao để leo bậc đá lên Đền Thượng thoải mái và an toàn.',
        'Dành thời gian ngắm toàn cảnh vịnh Bái Tử Long từ sân Đền Thượng.',
        'Giữ thái độ tôn kính lịch sử dân tộc và vệ sinh cảnh quan biển đảo.'
      ],
      donts: [
        'Không rải tiền lẻ lên đĩa lễ hoặc tượng thờ.',
        'Không đốt vàng mã với số lượng lớn trong khuôn viên di tích quốc gia đặc biệt.',
        'Không chen lấn trên lối cầu thang hẹp những ngày cao điểm hội.'
      ],
      faqs: [
        { q: 'Lễ hội Đền Cửa Ông năm 2027 diễn ra vào ngày nào?', a: 'Hội xuân 03/02 ÂL rơi vào Thứ Tư, ngày 10/03/2027 Dương lịch; chính hội 03/08 ÂL rơi vào Thứ Sáu, ngày 03/09/2027 Dương lịch.' },
        { q: 'Nên thăm quan Đền Cửa Ông theo thứ tự nào?', a: 'Thứ tự truyền thống là Đền Hạ → Đền Trung → Đền Thượng (từ chân đồi lên đỉnh đồi nhìn ra vịnh).' },
        { q: 'Đền Cửa Ông có thu vé vào cửa không?', a: 'Không, di tích mở cửa miễn phí đón người dân và du khách tham quan chiêm bái.' }
      ],
      extraLink: ['/vi/di-le-dau-nam-2027/', 'Xem cẩm nang đi lễ đầu năm Đinh Mùi 2027']
    }
  ];

  const TET_PAGES = PAGES.filter(p => p.group === 'tet');
  const DEN_PAGES = PAGES.filter(p => p.group === 'den');

  const STYLE = `<style>
.vk-box{background:rgba(28,12,11,.94);border:1px solid #e6b552;border-radius:16px;padding:20px;margin:18px 0 22px;box-shadow:0 10px 28px rgba(0,0,0,.35)}
.vk-text{background:rgba(255,244,214,.06);border-left:3px solid #e6b552;border-radius:8px;padding:16px 18px;font-style:italic;line-height:1.75;color:#f7eee0;white-space:pre-line;margin:10px 0 14px}
.vk-act{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.vk-ok{color:#f6dc96;font-size:.9rem;font-weight:600}
.vk-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin:14px 0 24px}
.vk-card{background:rgba(36,16,16,.88);border:1px solid rgba(230,181,82,.35);border-radius:14px;padding:16px;text-decoration:none;color:inherit;display:block;transition:border-color .15s}
.vk-card.tet{background:linear-gradient(145deg,rgba(116,24,20,.92),rgba(42,14,12,.95));border-color:#e6b552}
.vk-card:hover{border-color:#f6dc96}
.vk-card h3{margin:0 0 6px;color:#f6dc96;font-size:1.06rem}
.vk-badge{display:inline-block;background:rgba(230,181,82,.16);border:1px solid rgba(230,181,82,.42);color:#f6dc96;border-radius:999px;padding:2px 9px;font-size:.78rem;font-weight:600;margin-bottom:8px}
</style>`;

  // 1. Build Hub /vi/van-khan/ (2 cụm rõ ràng: Tết Đinh Mùi 2027 nổi trên cùng + 10 Đền Phủ Lớn)
  const hubTitle = 'Kho Văn Khấn Tết Đinh Mùi 2027 & 10 Đền Phủ Lớn (Sao Chép 1 Chạm)';
  const hubDesc = 'Trọn bộ 14 bài văn khấn chuẩn mực dịp Tết Đinh Mùi 2027 (Mùng 1: 06/02/2027): 4 bài Tết đại chúng (Ông Công Ông Táo, Giao thừa, Mùng 1, Rằm tháng Giêng) và 10 đền phủ lớn nhất cả nước. Nút copy 1 chạm & gửi Zalo/FB.';
  const hubCover = '/web/img/uploads/bai11-phu-tay-ho-west-lake-cover.webp';
  const hubFaqs = [
    { q: 'Các mốc ngày quan trọng của Tết Đinh Mùi 2027 là khi nào?', a: '23 tháng Chạp (Ông Công Ông Táo): Thứ Bảy 30/01/2027 · Đêm Giao thừa (29 Chạp): Thứ Sáu 05/02/2027 · Mùng 1 Tết: Thứ Bảy 06/02/2027 · Rằm tháng Giêng: Thứ Bảy 20/02/2027.' },
    { q: 'Vì sao các bài văn khấn tại đây đều ngắn gọn và dùng tiếng Việt?', a: 'Theo tinh thần "Kính mà không mê — Tin mà vẫn tự chủ", lời khấn là sự bày tỏ lòng tri ân và nguyện sống thiện lành; câu chữ rõ ràng, thành tâm luôn có giá trị hơn đọc vẹt văn cổ.' },
    { q: 'Kho văn khấn có thu phí hay dịch vụ cúng lễ không?', a: 'Hoàn toàn miễn phí, phục vụ giáo dục và bảo tồn văn hóa Đạo Mẫu (UNESCO 2016), không nhận quyên góp hay dịch vụ tâm linh.' }
  ];
  const hubLd = ldTag({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': HUB_URL + '#page', name: hubTitle, description: hubDesc, url: HUB_URL, inLanguage: HL.vi, dateModified: '2026-12-28', publisher: ADELA_ORG, about: THUC_THE, mainEntity: { '@type': 'ItemList', itemListElement: PAGES.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: DOM + HUB_TU + p.slug + '/' })) } },
      ADELA_ORG,
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home('vi') }, { '@type': 'ListItem', position: 2, name: 'Kho Văn Khấn 2027', item: HUB_URL }] },
      { '@type': 'FAQPage', mainEntity: hubFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    ]
  });

  const renderCard = (p, isTet) => `<a class="vk-card${isTet ? ' tet' : ''}" href="${rel(HUB_TU, HUB_TU + p.slug + '/')}"><span class="vk-badge">${esc(p.badge)}</span><h3>${esc(p.short)}</h3><p style="margin:0 0 6px;font-size:.86rem;opacity:.86">📍 ${esc(p.loc)}</p><p style="margin:0 0 8px;font-size:.84rem;color:#eadccd">${esc(p.deity)}</p><span style="color:#f6dc96;font-weight:600;font-size:.9rem">Xem bài khấn &amp; copy 1 chạm →</span></a>`;
  const tetCardsHtml = TET_PAGES.map(p => renderCard(p, true)).join('');
  const denCardsHtml = DEN_PAGES.map(p => renderCard(p, false)).join('');
  const hubFaqHtml = hubFaqs.map(f => `<details style="background:rgba(36,16,16,.78);border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:12px 16px;margin-bottom:10px"><summary style="cursor:pointer;font-weight:600;color:#f6dc96">${esc(f.q)}</summary><p style="margin:8px 0 0;line-height:1.6">${esc(f.a)}</p></details>`).join('');

  const hubThan = `<article class="van">${STYLE}
<p class="ngay"><a href="${rel(HUB_TU, U.home('vi'))}">Đạo Mẫu</a> · <a href="${rel(HUB_TU, '/vi/di-le-dau-nam-2027/')}">Đi Lễ Đầu Năm 2027</a> · Kho Văn Khấn (14 bài)</p>
<h1>${esc(hubTitle)}</h1>
<p><b>Tóm tắt (AEO):</b> Trọn bộ <b>14 bài văn khấn chuẩn mực</b> cho mùa Tết <b>Đinh Mùi 2027</b> (23 Chạp <b>30/01</b> · Giao thừa <b>05/02</b> · Mùng 1 Tết <b>06/02</b> · Rằm tháng Giêng <b>20/02/2027</b>). Mỗi bài đều có <b>nút sao chép toàn văn 1 chạm</b>, <b>copy tóm tắt gửi Zalo/Facebook</b>, bảng sắm lễ chay và lưu ý thực tế.</p>

<div style="display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 22px">
  <a class="nut" href="${rel(HUB_TU, '/vi/xong-dat-xuat-hanh-2027/')}">🧭 Xông đất &amp; Xuất hành 2027 →</a>
  <a class="nut phu" href="${rel(HUB_TU, '/vi/tra-cuu-di-le-2027/')}">Tra cứu theo mong cầu &amp; lịch tiệc</a>
  <a class="nut phu" href="${rel(HUB_TU, '/vi/lich-mo-hoi-va-kieng-ky-di-le-dau-xuan-2027/')}">Lịch mở hội &amp; 5 kiêng kỵ</a>
  <a class="nut phu" href="${rel(HUB_TU, '/vi/di-le-dau-nam-2027/')}">Cẩm nang đi lễ đầu năm 2027</a>
  <a class="nut phu" href="${rel(HUB_TU, '/pl/')}?ngu=vi">Sân Đền 3D Tương Tác</a>
</div>

<h2>Văn Khấn Tết Đinh Mùi 2027 (4 Bài Quan Trọng Nhất)</h2>
<div class="vk-cards">${tetCardsHtml}</div>

<h2>Văn Khấn 10 Đền Phủ Lớn (Đầu Xuân &amp; Chính Tiệc 2027)</h2>
<div class="vk-cards">${denCardsHtml}</div>

<h2>Nguyên Tắc Chung Khi Cúng Lễ Đầu Xuân 2027</h2>
<ul>
<li><b>Tâm thành hơn lễ trọng:</b> Mâm lễ chay gọn nhẹ (hoa tươi, quả sạch, nước tinh khiết, trầu cau) hoàn toàn đầy đủ và thân thiện môi trường.</li>
<li><b>Giữ tinh thần tỉnh táo:</b> Đi lễ để tri ân tiền nhân và tái tạo bình an nội tâm — tuyệt đối không tin lời hù dọa mê tín, giải hạn thu phí cao hay rải tiền lẻ lên ban thờ.</li>
<li><b>Tra cứu thêm:</b> Xem bài hướng dẫn chung <a href="${rel(HUB_TU, '/vi/di-san/van-khan-di-le-den-phu-dau-nam-2027-sam-le-chay/')}">Văn khấn đi lễ đền phủ đầu năm 2027</a> hoặc <a href="${rel(HUB_TU, U.map('vi'))}">Bản đồ 100 Đền Phủ</a>.</li>
</ul>

<h2>Câu Hỏi Thường Gặp</h2>
${hubFaqHtml}
</article>`;

  ghi(HUB_TU.slice(1) + 'index.html', trang('vi', HUB_TU, { vi: HUB_URL }, { title: hubTitle, description: hubDesc, ogType: 'website' }, hubCover, hubLd, hubThan));
  sitemap.push({ alt: { vi: HUB_URL }, pri: '0.96', img: abs(hubCover), imgTitle: hubTitle });

  // 2. Build all 14 detail pages
  for (const p of PAGES) {
    const tu = HUB_TU + p.slug + '/';
    const url = DOM + tu;
    const sameGroup = PAGES.filter(x => x.group === p.group && x.slug !== p.slug).slice(0, 4);
    const crossGroup = PAGES.filter(x => x.group !== p.group).slice(0, 2);
    const relatedCards = sameGroup.concat(crossGroup).map(x => `<a class="vk-card${x.group === 'tet' ? ' tet' : ''}" href="${rel(tu, HUB_TU + x.slug + '/')}"><span class="vk-badge">${esc(x.badge)}</span><h3>${esc(x.short)}</h3><span style="color:#f6dc96;font-size:.88rem">Xem văn khấn 2027 →</span></a>`).join('');
    const orderRows = p.order.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('');
    const dosHtml = p.dos.map(x => `<li>${esc(x)}</li>`).join('');
    const dontsHtml = p.donts.map(x => `<li>${esc(x)}</li>`).join('');
    const faqHtml = p.faqs.map(f => `<details style="background:rgba(36,16,16,.78);border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:12px 16px;margin-bottom:10px"><summary style="cursor:pointer;font-weight:600;color:#f6dc96">${esc(f.q)}</summary><p style="margin:8px 0 0;line-height:1.6">${esc(f.a)}</p></details>`).join('');
    const summaryText = `${p.title}\n📅 ${p.dates}\n📍 ${p.loc}\n\n${p.aeo}\n\nXem toàn văn & copy 1 chạm: ${url}`;

    const ld = ldTag({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Article', '@id': url + '#article', headline: p.title, description: p.desc, image: abs(p.cover), datePublished: '2026-12-28', dateModified: '2026-12-28', inLanguage: HL.vi, author: ADELA_ORG, publisher: ADELA_ORG, mainEntityOfPage: url, about: THUC_THE },
        ADELA_ORG,
        ORG,
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home('vi') },
          { '@type': 'ListItem', position: 2, name: 'Kho Văn Khấn 2027', item: HUB_URL },
          { '@type': 'ListItem', position: 3, name: p.short, item: url }
        ] },
        { '@type': 'FAQPage', mainEntity: p.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
      ]
    });

    const summaryJson = JSON.stringify(summaryText).replace(/</g, '\\u003c');
    const than = `<article class="van">${STYLE}
<p class="ngay"><a href="${rel(tu, U.home('vi'))}">Đạo Mẫu</a> · <a href="${rel(tu, HUB_TU)}">Kho Văn Khấn 2027</a> · ${esc(p.short)}</p>
<h1>${esc(p.title)}</h1>
<p><b>Câu trả lời ngắn gọn (AEO):</b> ${esc(p.aeo)}</p>

<figure style="margin:14px 0 18px">
  <img src="${p.cover}" alt="${esc(p.coverAlt)}" width="1200" height="630" style="width:100%;height:auto;border-radius:14px">
  <figcaption>${esc(p.coverAlt)}.</figcaption>
</figure>

<section class="vk-box" aria-label="Thông tin nhanh">
  <p style="margin:0 0 6px"><b style="color:#f6dc96">Địa điểm:</b> ${esc(p.loc)}</p>
  <p style="margin:0 0 6px"><b style="color:#f6dc96">Đối tượng phụng thờ:</b> ${esc(p.deity)}</p>
  <p style="margin:0"><b style="color:#f6dc96">Mốc ngày năm Đinh Mùi 2027:</b> ${esc(p.dates)}</p>
</section>

<h2>1. ${esc(p.prayerTitle)}</h2>
<p>Bạn có thể đọc thầm hoặc nói nhỏ vừa đủ nghe bằng tiếng Việt giản dị, trang nghiêm. Bấm nút bên dưới để lưu ngay bài khấn vào điện thoại hoặc gửi cho người thân qua Zalo/Facebook:</p>
<div class="vk-box">
  <div class="vk-text" id="vk-prayer">${esc(p.prayer)}</div>
  <div class="vk-act">
    <button type="button" class="nut" id="vk-copy" style="cursor:pointer">📋 Copy toàn văn 1 chạm</button>
    <button type="button" class="nut phu" id="vk-zalo" style="cursor:pointer">💬 Copy tóm tắt gửi Zalo/FB</button>
    <button type="button" class="nut phu" id="vk-share" style="cursor:pointer">🔗 Chia sẻ link</button>
    <span class="vk-ok" id="vk-ok"></span>
  </div>
</div>

<h2>2. Bối Cảnh Văn Hóa &amp; Giá Trị Lịch Sử</h2>
<p>${esc(p.intro)}</p>
<p>${esc(p.history)}</p>

<h2>3. Bảng Gợi Ý Sắm Lễ &amp; Thứ Tự Thực Hiện</h2>
<div style="overflow-x:auto">
<table>
<thead><tr><th>Ban thờ / Khu vực</th><th>Gợi ý lễ chay gọn nhẹ</th><th>Lưu ý phép tắc</th></tr></thead>
<tbody>${orderRows}</tbody>
</table>
</div>

<h2>4. Nên Làm &amp; Kiêng Kỵ Thực Tế Dịp 2027</h2>
<p>Giữ đúng tinh thần <b>“Kính mà không mê — Tin mà vẫn tự chủ”</b> để mùa lễ thực sự mang lại sự bình an và tôn trọng di sản:</p>
<h3>Nên làm</h3>
<ul>${dosHtml}</ul>
<h3>Lưu ý kiêng kỵ thực tế</h3>
<ul>${dontsHtml}</ul>

<h2>5. Câu Hỏi Thường Gặp</h2>
${faqHtml}

<p style="margin:18px 0"><a href="${rel(tu, p.extraLink[0])}" style="color:#f6dc96;font-weight:600">→ ${esc(p.extraLink[1])}</a></p>

<div style="display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 24px">
  <a class="nut" href="${rel(tu, '/vi/tra-cuu-di-le-2027/')}">Tra cứu nhanh 10 đền phủ →</a>
  <a class="nut phu" href="${rel(tu, '/vi/di-le-dau-nam-2027/')}">Cẩm nang đi lễ 2027</a>
  <a class="nut phu" href="${rel(tu, '/pl/')}?ngu=vi">Sân Đền 3D Tương Tác</a>
  <a class="nut phu" href="${rel(tu, HUB_TU)}">Về Kho Văn Khấn (14 bài)</a>
</div>

<h2>Xem Thêm Văn Khấn Tết &amp; Đền Phủ Khác</h2>
<div class="vk-cards">${relatedCards}</div>

<script>
(function(){
  var ok = document.getElementById('vk-ok');
  var txt = document.getElementById('vk-prayer').textContent;
  var summary = ${summaryJson};
  function cp(s, msg){
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(s).then(function(){ ok.textContent = msg; }).catch(function(){ fb(s, msg); });
    } else fb(s, msg);
  }
  function fb(s, msg){
    var ta = document.createElement('textarea'); ta.value = s; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); ok.textContent = msg; } catch (e) { ok.textContent = 'Chạm giữ đoạn văn để sao chép.'; }
    document.body.removeChild(ta);
  }
  document.getElementById('vk-copy').addEventListener('click', function(){ cp(txt, '✓ Đã sao chép toàn văn!'); });
  document.getElementById('vk-zalo').addEventListener('click', function(){ cp(summary, '✓ Đã copy tóm tắt để dán gửi Zalo/FB!'); });
  document.getElementById('vk-share').addEventListener('click', function(){
    if (navigator.share) navigator.share({ title: document.title, url: location.href }).catch(function(){ cp(location.href, '✓ Đã sao chép link!'); });
    else cp(location.href, '✓ Đã sao chép link!');
  });
})();
</script>
</article>`;

    ghi(tu.slice(1) + 'index.html', trang('vi', tu, { vi: url }, { title: p.title, description: p.desc, ogType: 'article' }, p.cover, ld, than));
    sitemap.push({ alt: { vi: url }, pri: p.group === 'tet' ? '0.94' : '0.92', img: abs(p.cover), imgTitle: p.title });
  }
};
