/* Kho Văn Khấn Đi Lễ Đền Phủ & Đầu Xuân Đinh Mùi 2027 — Đợt 1 (1 hub + 5 trang chi tiết chuẩn AEO/GEO) */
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
    {
      slug: 'van-khan-phu-tay-ho-2027',
      short: 'Phủ Tây Hồ (Hà Nội)',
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
      intro: 'Nằm trên bán đảo xanh mát nhô ra giữa mặt Hồ Tây, Phủ Tây Hồ là một trong những điểm hành hương đầu năm quen thuộc và đông đúc nhất của người dân Thủ đô. Nơi đây thờ Thánh Mẫu Liễu Hạnh — một trong Tứ Bất Tử của văn hóa Việt Nam — cùng hệ thống điện thờ Tam Tòa Thánh Mẫu, Động Sơn Trang và Lầu Cô, Lầu Cậu. Giữa không gian lễ hội sôi động những ngày đầu xuân 2027, việc chuẩn bị sẵn một lời khấn súc tích và mâm lễ gọn nhẹ sẽ giúp bạn giữ trọn sự tĩnh tại.',
      history: 'Theo sử sách và truyền thuyết dân gian, Phủ Tây Hồ được xây dựng khoảng thế kỷ XVII tại làng Nghi Tàm cũ, gắn với huyền tích về cuộc tao ngộ văn thơ tao nhã giữa Thánh Mẫu Liễu Hạnh và trạng nguyên Phùng Khắc Khoan bên bờ Hồ Tây. Không chỉ là chốn sinh hoạt tín ngưỡng của người Việt thuộc di sản Đạo Mẫu (UNESCO 2016), quần thể di tích còn mang giá trị lịch sử – mỹ thuật đặc sắc với nghệ thuật chạm khắc gỗ, hoành phi câu đối cổ và khung cảnh giao hòa sông nước hiếm có ngay giữa lòng Hà Nội.',
      order: [
        ['Phủ Chính (Ban Công Đồng & Tam Tòa Thánh Mẫu)', 'Hoa tươi (cúc vàng, sen, huệ), ngũ quả sạch, trầu cau têm gọn, nước lọc, bánh oản chay', 'Không đặt lễ mặn, tiền lẻ hay vàng mã lên ban thờ chính; lùi ra sau vạch khi khấn để nhường lối'],
        ['Động Sơn Trang (lối đi phía sau)', 'Trái cây tươi theo mùa, trà xanh, nước mát gọn nhẹ (tránh đồ nhựa cồng kềnh)', 'Khấn nhỏ nhẹ, tránh chen lấn trong khu vực trần thấp'],
        ['Lầu Cô, Lầu Cậu (hai bên sân phủ)', 'Bó hoa nhỏ, gói bánh hoặc trái cây sạch vừa đủ', 'Giữ vệ sinh chung, thu dọn bao bì nilon sau khi thụ lộc']
      ],
      dos: [
        'Ưu tiên đi vào buổi sáng sớm (6h00–7h30) hoặc ngày thường sau Rằm tháng Giêng để tránh ùn tắc đường Xuân Diệu – Đặng Thai Mai.',
        'Mặc trang phục kín đáo, lịch sự (quần dài, áo có tay); tháo mũ và giữ giọng nói nhỏ nhẹ trong nội điện.',
        'Hạn chế tối đa vàng mã; chỉ thắp 1 nén hương hoặc chắp tay vái lễ tại khu vực quy định để bảo vệ kiến trúc gỗ cổ và không khí chung.',
        'Bỏ tiền công đức gọn gàng vào hòm công đức chính thức thay vì rải tiền lẻ lên đĩa lễ hoặc nhét tay tượng.'
      ],
      donts: [
        'Không tin vào các lời chèo kéo xem bói, giải hạn hay mua "lộc" giá cao ở khu vực cổng ngoài.',
        'Không đọc to bài khấn hoặc dùng điện thoại quay phát livestream trực diện vào người khác đang hành lễ.',
        'Không chen lấn đứng chắn ngay chính giữa cửa ra vào tam quan.'
      ],
      faqs: [
        { q: 'Phủ Tây Hồ mở cửa mấy giờ dịp đầu năm 2027?', a: 'Phủ Tây Hồ thường mở cửa đón khách từ khoảng 5h00 sáng đến 19h00 tối hằng ngày; riêng các ngày cao điểm như Mùng 1 Tết (06/02/2027) và Rằm tháng Giêng (20/02/2027), giờ mở cửa có thể kéo dài hơn theo thông báo của ban quản lý di tích.' },
        { q: 'Đi lễ Phủ Tây Hồ có bắt buộc sắm lễ mặn không?', a: 'Hoàn toàn không. Một mâm lễ chay gồm hoa tươi, quả sạch, nước tinh khiết, trà hoặc bánh oản đã rất trang nghiêm và phù hợp chủ trương bảo vệ môi trường tại Hà Nội.' },
        { q: 'Chính tiệc Phủ Tây Hồ năm Đinh Mùi 2027 là ngày nào?', a: 'Hai mốc đông nhất là Rằm tháng Giêng 15/01 ÂL (Thứ Bảy, 20/02/2027 DL) và Tiệc Thánh Mẫu Liễu Hạnh 03/03 ÂL (Thứ Sáu, 09/04/2027 DL).' }
      ],
      extraLink: ['/vi/di-san/phu-tay-ho-ha-noi-den-phu-tho-mau-lieu-hanh-kinh-nghiem-di-le/', 'Đọc bài chuyên sâu về lịch sử Phủ Tây Hồ']
    },
    {
      slug: 'van-khan-den-ong-hoang-muoi-2027',
      short: 'Đền Ông Hoàng Mười (Nghệ An)',
      title: 'Văn Khấn Đền Ông Hoàng Mười 2027 (Nghệ An) Chuẩn Mực & Hướng Dẫn Sắm Lễ Chay',
      desc: 'Bài văn khấn Đền Ông Hoàng Mười (Hưng Nguyên, Nghệ An) đầu xuân 2027 có nút sao chép 1 chạm: mốc chính tiệc 10/10 ÂL (Chủ Nhật 07/11/2027 DL), ý nghĩa Địa Phủ, mâm lễ chay và phép tắc đi lễ.',
      cover: '/web/img/uploads/bai12-woodcarving-lacquer-craft.webp',
      coverAlt: 'Kiến trúc điện thờ gỗ sơn son thếp vàng cổ kính vùng Bắc Trung Bộ Việt Nam (Minh họa văn hóa tạo bằng AI)',
      loc: 'Xã Hưng Thịnh, huyện Hưng Nguyên, tỉnh Nghệ An',
      dates: 'Mùng 1 Tết: 06/02/2027 (T7) · Đông khách cả tháng Giêng · Chính tiệc 10/10 ÂL: 07/11/2027 (CN)',
      deity: 'Quan Hoàng Mười (Hàng Ông Hoàng — Địa Phủ)',
      aeo: 'Văn khấn Đền Ông Hoàng Mười năm Đinh Mùi 2027 hướng tới lòng tri ân vị danh tướng văn võ song toàn thuộc Địa Phủ (cõi mẹ đất sinh sôi, sắc vàng) tại Nghệ An. Bài khấn ngắn gọn đủ 4 bước, kết hợp lễ chay thanh tịnh và tâm niệm học hành, lao động ngay thẳng là đúng chuẩn văn hóa.',
      prayerTitle: 'Bài Văn Khấn Đền Ông Hoàng Mười Đầu Xuân & Ngày Tiệc 2027',
      prayer: `Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Hội Đồng Tam – Tứ Phủ, cùng Quan Hoàng Mười trấn thủ vùng sông Lam xứ Nghệ và chư vị tiền nhân bản đền.

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Hôm nay chúng con thành tâm về trước cửa đền dâng hương hoa, lễ vật thanh tịnh kính lễ Ngài. Con xin tri ân công đức mở mang bờ cõi, giúp dân an cư lạc nghiệp và giữ gìn đạo lý nhân nghĩa vùng sông Lam.

Bước vào năm Đinh Mùi 2027, con xin nguyện giữ tâm trong sáng, chăm chỉ học tập và làm việc chân chính, sống biết sẻ chia với gia đình và cộng đồng. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con sức khỏe vững vàng, trí tuệ minh mẫn, công việc hanh thông và bình an trọn vẹn.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Nằm yên bình bên dòng sông Mộc vùng Hưng Nguyên (Nghệ An), Đền Ông Hoàng Mười (còn gọi là Đền Xuân Am) là di tích tâm linh – văn hóa nổi tiếng bậc nhất xứ Nghệ. Dù ngày chính tiệc rơi vào mùng 10 tháng 10 âm lịch (Chủ Nhật, 07/11/2027 DL), ngay từ những ngày đầu xuân Đinh Mùi rất đông người dân, học sinh sinh viên và doanh nhân khắp cả nước đã tìm về đây dâng hương cầu trí tuệ và công việc hanh thông.',
      history: 'Trong hệ thống điện thần Đạo Mẫu Tứ Phủ, Ông Hoàng Mười là vị Hoàng nổi tiếng văn võ song toàn, gắn liền với sắc vàng rực rỡ của Địa Phủ (cõi mẹ đất nuôi dưỡng vạn vật). Tại Nghệ An, nhân dân gắn hình tượng Ngài với các bậc trung thần, danh tướng có công bảo vệ quê hương và chăm lo đời sống người dân sông Lam. Vì vậy, văn hóa đi lễ tại đây đề cao tinh thần hiếu học, chính trực và nghĩa tình — hoàn toàn khác xa những tin đồn cầu may rủi đỏ đen.',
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
        'Không đốt vàng mã với số lượng lớn gây khói bụi ngột ngạt ảnh hưởng người cao tuổi và trẻ nhỏ.',
        'Không tự ý chạm vào đồ thờ tự, sắc phong hay hiện vật cổ trưng bày trong nội điện.'
      ],
      faqs: [
        { q: 'Chính tiệc Đền Ông Hoàng Mười năm 2027 là ngày nào dương lịch?', a: 'Chính tiệc Đền Ông Hoàng Mười (10/10 Âm lịch) năm Đinh Mùi 2027 rơi vào Chủ Nhật, ngày 07/11/2027 Dương lịch. Ngoài ra, dịp đầu năm mới (Tết 06/02/2027 – Rằm tháng Giêng 20/02/2027) đền cũng đón rất đông khách hành hương.' },
        { q: 'Đi lễ Đền Ông Hoàng Mười nên mặc trang phục màu gì?', a: 'Không bắt buộc phải mặc theo màu sắc riêng; quan trọng nhất là trang phục kín đáo, lịch sự, gọn gàng và dễ di chuyển.' },
        { q: 'Có thể phân biệt Ông Hoàng Mười và Ông Hoàng Bảy thế nào?', a: 'Ông Hoàng Bảy (Bảo Hà, Lào Cai) gắn với vùng biên cương Tây Bắc và sắc xanh tím/lam; Ông Hoàng Mười (Nghệ An) gắn với vùng sông Lam miền Trung và sắc vàng của Địa Phủ.' }
      ],
      extraLink: ['/vi/di-san/so-sanh-ong-hoang-bay-bao-ha-va-ong-hoang-muoi-nghe-an-lich-su-bieu-tuong/', 'So sánh lịch sử Ông Hoàng Bảy & Ông Hoàng Mười']
    },
    {
      slug: 'van-khan-den-ong-hoang-bay-bao-ha-2027',
      short: 'Đền Bảo Hà — Ông Hoàng Bảy',
      title: 'Văn Khấn Đền Ông Hoàng Bảy (Bảo Hà, Lào Cai) 2027 Chuẩn Mực & Văn Minh',
      desc: 'Bài văn khấn Đền Bảo Hà (Đền Ông Hoàng Bảy, Lào Cai) đầu xuân Đinh Mùi 2027 có nút sao chép 1 chạm: lịch tiệc 17/07 ÂL (18/08/2027 DL), lịch sử giữ yên biên cương, sắm lễ chay và đính chính hiểu lầm.',
      cover: '/web/img/uploads/bai6-altar-courtyard-etiquette.webp',
      coverAlt: 'Sân đền cổ kính nép mình bên núi non miền Bắc với du khách ăn mặc trang nhã đi lễ đầu xuân (Minh họa văn hóa tạo bằng AI)',
      loc: 'Xã Bảo Hà, huyện Bảo Yên, tỉnh Lào Cai',
      dates: 'Mùng 1 Tết: 06/02/2027 (T7) · Du xuân tháng Giêng · Chính tiệc 17/07 ÂL: 18/08/2027 (T4)',
      deity: 'Thần Vệ Quốc Hoàng Bảy (Danh tướng biên cương Tây Bắc)',
      aeo: 'Văn khấn Đền Ông Hoàng Bảy (Bảo Hà, Lào Cai) năm 2027 nhấn mạnh lòng biết ơn vị danh tướng giữ yên biên cương sông Hồng và nguyện làm ăn chân chính. Bài khấn chuẩn gồm 4 bước ngắn gọn, tránh tuyệt đối quan niệm cầu cờ bạc hay mê tín may rủi.',
      prayerTitle: 'Bài Văn Khấn Đền Ông Hoàng Bảy (Bảo Hà) Năm Đinh Mùi 2027',
      prayer: `Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Hội Đồng Tam – Tứ Phủ, cùng Thần Vệ Quốc Hoàng Bảy trấn giữ vùng Bảo Hà (Lào Cai) và chư vị tướng sĩ tiền nhân.

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân dịp đầu xuân năm mới, chúng con thành tâm về trước đền Bảo Hà dâng hương hoa, lễ vật thanh tịnh để tưởng nhớ công đức Ngài và các thế hệ đi trước đã giữ yên bờ cõi sông Hồng.

Chúng con xin nguyện một năm Đinh Mùi 2027 sống ngay thẳng, lao động chân chính, giữ gìn chữ tín và yêu thương gia đình. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con mạnh khỏe, bình an, tâm trí vững vàng và mọi công việc chính đáng đều hanh thông thuận lợi.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Tựa lưng vào đồi Cấm xanh thẳm bên bờ sông Hồng thơ mộng, Đền Bảo Hà (huyện Bảo Yên, Lào Cai) là Di tích lịch sử – văn hóa quốc gia thu hút hàng triệu lượt khách mỗi năm. Nơi đây phụng thờ Ông Hoàng Bảy — vị danh tướng được nhân dân kính trọng bởi công lao đánh giặc giữ biên ải Tây Bắc. Dịp đầu xuân Đinh Mùi 2027, hành hương về Bảo Hà cần giữ trọn nét đẹp văn minh và tỉnh táo.',
      history: 'Theo lịch sử truyền khẩu vùng Tây Bắc, vào cuối thời Lê (khoảng thế kỷ XVIII), tướng quân Hoàng Bảy dẫn quân lên bảo vệ vùng biên cương Bảo Hà – Lào Cai, đánh dẹp giặc phỉ và giúp đồng bào khai khẩn ruộng nương, xây dựng cuộc sống ấm no. Sau khi ông hy sinh bên dòng sông Hồng, triều đình và nhân dân đã lập đền thờ ngay tại nơi ông an nghỉ. Chính di sản anh hùng ấy tạo nên giá trị cốt lõi của Đền Bảo Hà: lòng yêu nước, tinh thần bảo vệ cộng đồng và đạo lý uống nước nhớ nguồn.',
      order: [
        ['Ban Công Đồng & Thượng Điện', 'Hoa tươi, ngũ quả sạch, trầu cau, nước lọc và bánh oản chay', 'Bày gọn hai bên bàn lễ, không đặt vật nặng che bát hương'],
        ['Cung thờ chính Ông Hoàng Bảy', 'Trà xanh sạch, trái cây tươi, hoa cúc hoặc hoa huệ trắng', 'Giữ giọng khấn nhỏ nhẹ, lịch sự nhường chỗ cho đoàn đi sau'],
        ['Ban Sơn Trang & tả hữu', 'Lễ chay gọn nhẹ, hạn chế bao bì nhựa và thuốc lá', 'Không xả rác quanh khuôn viên đền ven sông Hồng']
      ],
      dos: [
        'Lên lịch đi vào ban ngày sáng sủa; nếu di chuyển cao tốc Hà Nội – Lào Cai nên nghỉ ngơi đầy đủ, bảo đảm an toàn giao thông.',
        'Giữ thái độ tôn kính vị danh tướng giữ nước — cầu bình an, sức khỏe, ý chí vững vàng trong lao động.',
        'Thụ lộc gọn gàng mang về gia đình thay vì bỏ lại thức ăn thừa trên bàn lễ.'
      ],
      donts: [
        'Tuyệt đối không biến Đền Bảo Hà thành nơi xin số đề, cầu cờ bạc hay mê tín dị đoan.',
        'Không mua sắm vàng mã quá khổ gây cháy nổ và ô nhiễm không gian ven đồi rừng.',
        'Không chen lấn xô đẩy khi hành lễ tại chính điện.'
      ],
      faqs: [
        { q: 'Ngày tiệc chính Đền Bảo Hà (Ông Hoàng Bảy) năm 2027 là ngày nào?', a: 'Chính tiệc Đền Bảo Hà (17/07 Âm lịch) năm Đinh Mùi 2027 rơi vào Thứ Tư, ngày 18/08/2027 Dương lịch. Ngoài ra, mùa lễ hội đầu xuân (từ 06/02 đến 20/02/2027) cũng đón lượng khách rất lớn.' },
        { q: 'Đi lễ Đền Bảo Hà có nên dâng lễ chay không?', a: 'Rất nên. Lễ chay (hoa tươi, quả sạch, trà thơm, nước tinh khiết) vừa trang nghiêm, tiết kiệm, vừa góp phần bảo vệ cảnh quan di tích quốc gia.' },
        { q: 'Đền Bảo Hà cách Hà Nội bao xa?', a: 'Đền nằm ở xã Bảo Hà (Bảo Yên, Lào Cai), cách Hà Nội khoảng 220–240 km theo tuyến cao tốc Nội Bài – Lào Cai, thuận tiện đi về trong ngày hoặc kết hợp du lịch Sa Pa.' }
      ],
      extraLink: ['/vi/di-san/den-bao-ha-lao-cai-va-den-song-son-thanh-hoa-den-phu-hanh-huong/', 'Cẩm nang hành hương Đền Bảo Hà & Đền Sòng Sơn']
    },
    {
      slug: 'van-khan-den-ba-chua-kho-2027',
      short: 'Đền Bà Chúa Kho (Bắc Ninh)',
      title: 'Văn Khấn Đền Bà Chúa Kho (Bắc Ninh) 2027 Chuẩn Mực — Giải Mã Đúng Tục "Vay Lộc"',
      desc: 'Bài văn khấn Đền Bà Chúa Kho (làng Cổ Mễ, Bắc Ninh) đầu xuân Đinh Mùi 2027 có nút sao chép 1 chạm: chính tiệc 14/01 ÂL (Thứ Sáu 19/02/2027 DL), bảng sắm lễ chay và đính chính hiểu lầm vay – trả lễ.',
      cover: '/web/img/uploads/bai6-offerings-tray.webp',
      coverAlt: 'Mâm lễ chay thanh tịnh gồm hoa tươi, ngũ quả và trầu cau trong không gian đền truyền thống Bắc Ninh (Minh họa văn hóa tạo bằng AI)',
      loc: 'Làng Cổ Mễ, phường Vũ Ninh, TP. Bắc Ninh, tỉnh Bắc Ninh',
      dates: 'Mùng 1 Tết: 06/02/2027 (T7) · Chính tiệc 14/01 ÂL: Thứ Sáu, 19/02/2027 · Rằm tháng Giêng: 20/02/2027 (T7)',
      deity: 'Bà Chúa Kho (Bậc tiền nhân coi giữ kho lương thời Lý)',
      aeo: 'Văn khấn Đền Bà Chúa Kho đầu xuân Đinh Mùi 2027 (chính tiệc 14/01 ÂL = Thứ Sáu 19/02/2027 DL) thể hiện tâm nguyện noi gương người phụ nữ làng Cổ Mễ thời Lý: chăm chỉ, tiết kiệm và giữ chữ tín. Bài khấn không mang tính vay nợ tâm linh mà là lời tự nhắc kỷ luật tài chính.',
      prayerTitle: 'Bài Văn Khấn Đền Bà Chúa Kho Đầu Xuân Đinh Mùi 2027',
      prayer: `Con kính lạy Bà Chúa Kho cùng chư vị tiền nhân bản đền Cổ Mễ (Bắc Ninh).

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân dịp đầu xuân năm mới Đinh Mùi 2027, chúng con thành tâm dâng hương hoa, lễ vật thanh tịnh kính lễ trước án. Con xin bày tỏ lòng biết ơn công đức của Ngài đã tận tụy trông coi kho lương, giúp dân vượt qua gian khó và để lại tấm gương về sự cần cù, liêm chính.

Bước sang năm mới, con xin nguyện noi theo đức chăm chỉ, chi tiêu tiết kiệm, quản lý công việc minh bạch và giữ chữ tín với mọi người. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con sức khỏe dồi dào, bình an vững vàng và công việc chân chính gặp nhiều thuận lợi.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Mỗi dịp tháng Giêng, con đường lên núi Kho (làng Cổ Mễ, TP. Bắc Ninh) lại tấp nập dòng người hành hương về Đền Bà Chúa Kho. Thế nhưng, không ít lời truyền miệng đã biến nơi đây thành "ngân hàng tâm linh" khiến nhiều người lo sợ chuyện "vay phải trả lãi gấp đôi". Chuẩn bị một bài văn khấn đúng mực sẽ giúp bạn bước vào đền với tâm thế sáng suốt và nhẹ nhàng.',
      history: 'Theo thần tích vùng Kinh Bắc, Bà Chúa Kho là người phụ nữ tài đức thời Lý đã có công chiêu dân lập ấp, phát triển nông nghiệp ven bờ sông Cầu và được giao trọng trách coi giữ kho lương quốc gia trên núi Kho. Khi bà mất, nhân dân tôn kính lập đền thờ. Hình ảnh "vay lộc đầu năm" vốn là ước lệ nhắc người đi làm ăn giữ kỷ luật, biết trân trọng từng đồng vốn và nhớ quay lại tri ân sau một năm lao động.',
      order: [
        ['Ban Công Đồng / Tiền Tế', 'Hoa tươi, ngũ quả sạch, trầu cau, nước lọc và hộp trà hoặc bánh nhỏ', 'Bày gọn gàng, tránh đặt mâm quá khổ gây tắc nghẽn'],
        ['Cung thờ chính Bà Chúa Kho', 'Lễ chay thanh tịnh, hương nhẹ (ưu tiên 1 nén hương hoặc vái tay)', 'Đọc thầm bài khấn, nhường chỗ cho người đến sau'],
        ['Các ban tả hữu bản đền', 'Trái cây theo mùa, giữ trật tự nhẹ nhàng', 'Gửi đóng góp tu bổ vào hòm công đức chính thức']
      ],
      dos: [
        'Nên đi vào các ngày thường trong tháng Giêng hoặc đầu tháng Hai âm lịch để tránh tắc nghẽn dịp 14/01 ÂL (19/02/2027).',
        'Xem lời khấn đầu năm là cam kết tự giác của chính bản thân về kỷ luật làm việc và chi tiêu.',
        'Lựa chọn lễ chay sạch sẽ, dễ thụ lộc mang về để không lãng phí.'
      ],
      donts: [
        'Không tin rằng đốt nhiều tiền vàng mã hay đặt cọc đổi tiền lẻ sẽ đổi được tài lộc.',
        'Không hoang mang sợ bị "phạt nặng" nếu cuối năm bận rộn chưa kịp quay lại tạ lễ.',
        'Không rải tiền lẻ trực tiếp lên bàn thờ hoặc nhét vào tượng thờ.'
      ],
      faqs: [
        { q: 'Chính tiệc Đền Bà Chúa Kho năm Đinh Mùi 2027 là ngày nào?', a: 'Chính tiệc Đền Bà Chúa Kho (14 tháng Giêng Âm lịch) rơi vào Thứ Sáu, ngày 19/02/2027 Dương lịch — ngay trước Rằm tháng Giêng (Thứ Bảy, 20/02/2027 DL).' },
        { q: 'Cuối năm lỡ chưa kịp quay lại tạ lễ Đền Bà Chúa Kho có sao không?', a: 'Không sao cả. Đền tôn vinh đạo lý biết ơn và tinh thần tự giác; bạn hoàn toàn có thể bày tỏ lòng tri ân tại nhà hoặc quay lại bất cứ lúc nào thuận tiện.' },
        { q: 'Đi lễ Đền Bà Chúa Kho có cần thuê người viết sớ dài không?', a: 'Không bắt buộc. Tự tay khấn thầm bằng tiếng Việt giản dị, rõ ràng và chân thành đã trọn vẹn lễ nghĩa.' }
      ],
      extraLink: ['/vi/di-san/den-ba-chua-kho-bac-ninh-dau-xuan-2027-ngay-tiec-vay-loc/', 'Xem phân tích sâu về tục "vay lộc" Đền Bà Chúa Kho']
    },
    {
      slug: 'van-khan-phu-day-nam-dinh-2027',
      short: 'Phủ Dầy (Nam Định)',
      title: 'Văn Khấn Phủ Dầy (Nam Định) 2027 Chuẩn Mực — Đại Lễ Tháng Ba 03/03 ÂL (09/04/2027)',
      desc: 'Bài văn khấn Phủ Dầy (Vụ Bản, Nam Định) năm Đinh Mùi 2027 có nút sao chép 1 chạm: lịch chính tiệc Thánh Mẫu Liễu Hạnh 03/03 ÂL (Thứ Sáu 09/04/2027 DL), thứ tự thăm Tiên Hương – Vân Cát – Lăng Mẫu và sắm lễ chay.',
      cover: '/web/img/uploads/bai10-phu-day-sanctuary-cover.webp',
      coverAlt: 'Quần thể Phủ Dầy cổ kính tại Nam Định đón mùa lễ hội Tháng Ba Tiệc Mẫu (Minh họa văn hóa tạo bằng AI)',
      loc: 'Xã Kim Thái, huyện Vụ Bản, tỉnh Nam Định',
      dates: 'Mùng 1 Tết: 06/02/2027 (T7) · Hội Phủ Dầy (03/03 ÂL): Thứ Sáu, 09/04/2027 DL',
      deity: 'Đệ Nhất Thánh Mẫu Liễu Hạnh (Trung tâm Thờ Mẫu Tam – Tứ Phủ)',
      aeo: 'Văn khấn Phủ Dầy (Nam Định) năm Đinh Mùi 2027 hướng tới tri ân Thánh Mẫu Liễu Hạnh trong dịp đại lễ lớn nhất năm của Đạo Mẫu (03/03 ÂL = Thứ Sáu, 09/04/2027 DL). Bài khấn 4 bước ngắn gọn, dùng chung trang nghiêm tại Phủ Tiên Hương, Phủ Vân Cát và Lăng Mẫu.',
      prayerTitle: 'Bài Văn Khấn Phủ Dầy (Phủ Tiên Hương / Vân Cát / Lăng Mẫu) 2027',
      prayer: `Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Đệ Nhất Thượng Thiên Thánh Mẫu Liễu Hạnh, cùng chư vị Hội Đồng Tam – Tứ Phủ và các bậc tiền nhân tại quần thể di tích Phủ Dầy (Nam Định).

Hôm nay là ngày … tháng … năm Đinh Mùi (2027).
Tín chủ con là: … (họ và tên đầy đủ).
Hiện ngụ tại: … (địa chỉ ngắn gọn).

Nhân dịp đầu xuân / mùa hội Tháng Ba năm Đinh Mùi 2027, chúng con thành tâm hành hương về chốn tổ Phủ Dầy, dâng hương hoa lễ vật thanh tịnh kính lễ Thánh Mẫu. Con xin tri ân công đức che chở, tinh thần hiếu nghĩa, yêu thương con người và di sản văn hóa quý báu mà cha ông đã gìn giữ bao đời.

Chúng con xin nguyện sống thiện lương, kính trọng ông bà cha mẹ, giữ hòa thuận gia đình và làm ăn ngay thẳng. Cúi mong các Ngài chứng giám lòng thành, phù hộ cho gia đạo chúng con sức khỏe dồi dào, bình an vững vàng và tâm trí sáng suốt.

Tín chủ con lễ bạc tâm thành, cúi xin chứng giám!`,
      intro: 'Dân gian Việt Nam có câu truyền tụng: "Tháng Tám giỗ Cha, tháng Ba giỗ Mẹ". Nhắc đến "giỗ Mẹ" chính là nói tới lễ hội Phủ Dầy tại huyện Vụ Bản, tỉnh Nam Định — trung tâm thực hành tín ngưỡng Thờ Mẫu Tam phủ (UNESCO 2016) lớn nhất cả nước. Dù bạn về Phủ Dầy dịp du xuân đầu năm hay đúng ngày hội 03/03 ÂL (09/04/2027 DL), việc hiểu rõ lộ trình và chuẩn bị lời khấn gọn nhẹ sẽ giúp chuyến đi thêm trọn vẹn.',
      history: 'Quần thể di tích Phủ Dầy bao gồm hơn 20 công trình lớn nhỏ gắn liền với cuộc đời và huyền tích giáng trần của Thánh Mẫu Liễu Hạnh, tiêu biểu nhất là Phủ Tiên Hương (Phủ Chính), Phủ Vân Cát và Lăng Mẫu. Với người dân Việt, hình tượng Thánh Mẫu Liễu Hạnh đại diện cho vẻ đẹp người phụ nữ Việt Nam giàu lòng nhân ái, khát vọng tự do, hiếu thảo và chở che cho cộng đồng trước thiên tai, dịch bệnh.',
      order: [
        ['Phủ Tiên Hương (Phủ Chính)', 'Hoa cúc vàng hoặc hoa sen, ngũ quả sạch, trầu cau, bánh oản chay', 'Không gian trung tâm; giữ trật tự và trang phục kín đáo'],
        ['Phủ Vân Cát', 'Hoa tươi, trái cây theo mùa, nước lọc và trà khô gọn nhẹ', 'Hạn chế mang vàng mã cồng kềnh qua sân phủ đông người'],
        ['Lăng Mẫu Liễu Hạnh', 'Bó hoa tươi giản dị, 1 nén hương thơm hoặc vái tay thành kính', 'Đi chậm rãi, giữ sự yên tĩnh trang nghiêm tại khu lăng']
      ],
      dos: [
        'Sắp xếp lộ trình hợp lý giữa Phủ Tiên Hương – Phủ Vân Cát – Lăng Mẫu; mang giày bệt hoặc giày thể thao dễ đi bộ.',
        'Dành thời gian lắng nghe nghệ thuật Hát Chầu Văn truyền thống nếu có buổi diễn xướng cộng đồng dịp lễ hội.',
        'Chủ động mang nước uống cá nhân và bỏ rác đúng nơi quy định để bảo vệ cảnh quan di tích quốc gia.'
      ],
      donts: [
        'Không quay phim, chụp ảnh trực diện quá sát làm phiền các nghi lễ Hầu đồng đang diễn ra.',
        'Không chen lấn xô đẩy trong lễ rước kiệu và hoa trượng hội dịp 03/03 ÂL (09/04/2027).',
        'Không nghe theo lời quảng cáo dịch vụ tâm linh thu phí cao quanh khu vực lễ hội.'
      ],
      faqs: [
        { q: 'Hội Phủ Dầy (Chính tiệc Mẫu Liễu Hạnh) năm 2027 là ngày nào dương lịch?', a: 'Chính tiệc 03/03 Âm lịch năm Đinh Mùi 2027 rơi vào Thứ Sáu, ngày 09/04/2027 Dương lịch. Các hoạt động lễ hội thường diễn ra sôi nổi từ đầu tháng Ba âm lịch.' },
        { q: 'Thứ tự thăm quan các điểm chính ở quần thể Phủ Dầy nên thế nào?', a: 'Phổ biến nhất là đi lần lượt Phủ Tiên Hương (Phủ Chính) → Phủ Vân Cát → Lăng Mẫu Liễu Hạnh, vừa thuận tiện di chuyển vừa trọn vẹn ý nghĩa văn hóa.' },
        { q: 'Đi lễ Phủ Dầy có cần chuẩn bị 3 mâm lễ riêng biệt không?', a: 'Không bắt buộc. Bạn chỉ cần sắm lễ chay nhỏ gọn cho từng điểm hoặc dâng hương hoa thanh tịnh với lòng thành kính là đủ.' }
      ],
      extraLink: ['/vi/di-san/phu-day-nam-dinh-le-hoi-den-phu-thang-ba-tiec-mau/', 'Đọc bài chuyên sâu về Hội Phủ Dầy Nam Định']
    }
  ];

  // Shared inline style + copy script helper
  const STYLE = `<style>
.vk-box{background:rgba(28,12,11,.94);border:1px solid #e6b552;border-radius:16px;padding:20px;margin:18px 0 22px;box-shadow:0 10px 28px rgba(0,0,0,.35)}
.vk-text{background:rgba(255,244,214,.06);border-left:3px solid #e6b552;border-radius:8px;padding:16px 18px;font-style:italic;line-height:1.75;color:#f7eee0;white-space:pre-line;margin:10px 0 14px}
.vk-act{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.vk-ok{color:#f6dc96;font-size:.9rem;font-weight:600}
.vk-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin:14px 0 24px}
.vk-card{background:rgba(36,16,16,.88);border:1px solid rgba(230,181,82,.35);border-radius:14px;padding:16px;text-decoration:none;color:inherit;display:block;transition:border-color .15s}
.vk-card:hover{border-color:#e6b552}
.vk-card h3{margin:0 0 6px;color:#f6dc96;font-size:1.08rem}
</style>`;

  // 1. Build Hub /vi/van-khan/
  const hubTitle = 'Kho Văn Khấn Đi Lễ Đền Phủ & Đầu Xuân Đinh Mùi 2027 (Sao Chép 1 Chạm)';
  const hubDesc = 'Tổng hợp trọn bộ văn khấn đi lễ đền phủ Đạo Mẫu đầu xuân Đinh Mùi 2027 (Tết 06/02/2027): Phủ Tây Hồ, Đền Ông Hoàng Mười, Đền Ông Hoàng Bảy, Đền Bà Chúa Kho, Phủ Dầy — có nút sao chép 1 chạm và bảng sắm lễ chay.';
  const hubCover = '/web/img/uploads/bai11-phu-tay-ho-west-lake-cover.webp';
  const hubFaqs = [
    { q: 'Tết Nguyên Đán Đinh Mùi 2027 rơi vào ngày nào dương lịch?', a: 'Mùng 1 Tết Đinh Mùi 2027 (01/01 ÂL) rơi vào Thứ Bảy, ngày 06/02/2027 Dương lịch (đêm Giao thừa là tối Thứ Sáu 05/02/2027).' },
    { q: 'Vì sao các bài văn khấn tại đây đều ngắn gọn và dùng tiếng Việt?', a: 'Theo tinh thần "Kính mà không mê — Tin mà vẫn tự chủ", lời khấn là sự bày tỏ lòng tri ân và nguyện sống thiện lành; câu chữ rõ ràng, thành tâm luôn có giá trị hơn việc đọc vẹt văn cổ.' },
    { q: 'Kho văn khấn có thu phí hay dịch vụ cúng lễ không?', a: 'Hoàn toàn miễn phí, phục vụ giáo dục và bảo tồn văn hóa Đạo Mẫu (UNESCO 2016), không nhận quyên góp hay dịch vụ tâm linh.' }
  ];
  const hubLd = ldTag({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': HUB_URL + '#page', name: hubTitle, description: hubDesc, url: HUB_URL, inLanguage: HL.vi, publisher: ADELA_ORG, about: THUC_THE, mainEntity: { '@type': 'ItemList', itemListElement: PAGES.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: DOM + HUB_TU + p.slug + '/' })) } },
      ADELA_ORG,
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home('vi') }, { '@type': 'ListItem', position: 2, name: 'Kho Văn Khấn 2027', item: HUB_URL }] },
      { '@type': 'FAQPage', mainEntity: hubFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    ]
  });
  const cardsHtml = PAGES.map(p => `<a class="vk-card" href="${rel(HUB_TU, HUB_TU + p.slug + '/')}"><h3>${esc(p.short)}</h3><p style="margin:0 0 6px;font-size:.86rem;opacity:.85">📍 ${esc(p.loc)}</p><p style="margin:0 0 8px;font-size:.86rem;color:#eadccd">📅 ${esc(p.dates)}</p><span style="color:#f6dc96;font-weight:600;font-size:.92rem">Xem bài khấn &amp; sao chép →</span></a>`).join('');
  const hubFaqHtml = hubFaqs.map(f => `<details style="background:rgba(36,16,16,.78);border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:12px 16px;margin-bottom:10px"><summary style="cursor:pointer;font-weight:600;color:#f6dc96">${esc(f.q)}</summary><p style="margin:8px 0 0;line-height:1.6">${esc(f.a)}</p></details>`).join('');
  const hubThan = `<article class="van">${STYLE}
<p class="ngay"><a href="${rel(HUB_TU, U.home('vi'))}">Đạo Mẫu</a> · <a href="${rel(HUB_TU, '/vi/di-le-dau-nam-2027/')}">Đi Lễ Đầu Năm 2027</a> · Kho Văn Khấn</p>
<h1>${esc(hubTitle)}</h1>
<p><b>Tóm tắt (AEO):</b> Kho văn khấn chuẩn văn hóa Đạo Mẫu (UNESCO 2016) dành riêng cho mùa hành hương xuân <b>Đinh Mùi 2027</b> (Mùng 1 Tết: <b>Thứ Bảy, 06/02/2027 DL</b>). Mỗi bài đều có nút <b>sao chép 1 chạm</b>, bảng gợi ý sắm lễ chay thanh tịnh, ngày chính tiệc đã kiểm chứng và lưu ý kiêng kỵ thực tế.</p>

<div style="display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 22px">
  <a class="nut" href="${rel(HUB_TU, '/vi/tra-cuu-di-le-2027/')}">Tra cứu nhanh 10 đền phủ →</a>
  <a class="nut phu" href="${rel(HUB_TU, '/vi/di-le-dau-nam-2027/')}">Cẩm nang đi lễ đầu năm 2027</a>
  <a class="nut phu" href="${rel(HUB_TU, '/pl/')}?ngu=vi">Sân Đền 3D Tương Tác</a>
</div>

<h2>Chọn Đền Phủ Để Xem Văn Khấn Chi Tiết (Đợt 1 — 5 Đền Lớn Nhất)</h2>
<div class="vk-cards">${cardsHtml}</div>

<h2>Nguyên Tắc Chung Khi Đi Lễ Đầu Xuân 2027</h2>
<ul>
<li><b>Tâm thành hơn lễ trọng:</b> Một mâm lễ chay gọn nhẹ (hoa tươi, quả sạch, nước tinh khiết, trầu cau) hoàn toàn đầy đủ và thân thiện môi trường.</li>
<li><b>Giữ tinh thần tỉnh táo:</b> Đi lễ để tri ân tiền nhân và tái tạo bình an nội tâm — tuyệt đối không tin lời hù dọa mê tín, giải hạn thu phí cao hay rải tiền lẻ lên ban thờ.</li>
<li><b>Tra cứu thêm:</b> Xem bài hướng dẫn chung <a href="${rel(HUB_TU, '/vi/di-san/van-khan-di-le-den-phu-dau-nam-2027-sam-le-chay/')}">Văn khấn đi lễ đền phủ đầu năm 2027</a> hoặc <a href="${rel(HUB_TU, U.map('vi'))}">Bản đồ 100 Đền Phủ</a>.</li>
</ul>

<h2>Câu Hỏi Thường Gặp</h2>
${hubFaqHtml}
</article>`;

  ghi(HUB_TU.slice(1) + 'index.html', trang('vi', HUB_TU, { vi: HUB_URL }, { title: hubTitle, description: hubDesc, ogType: 'website' }, hubCover, hubLd, hubThan));
  sitemap.push({ alt: { vi: HUB_URL }, pri: '0.95', img: abs(hubCover), imgTitle: hubTitle });

  // 2. Build 5 detail pages
  for (const p of PAGES) {
    const tu = HUB_TU + p.slug + '/';
    const url = DOM + tu;
    const otherLinks = PAGES.filter(x => x.slug !== p.slug).map(x => `<a class="vk-card" href="${rel(tu, HUB_TU + x.slug + '/')}"><h3>${esc(x.short)}</h3><span style="color:#f6dc96;font-size:.88rem">Xem văn khấn 2027 →</span></a>`).join('');
    const orderRows = p.order.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('');
    const dosHtml = p.dos.map(x => `<li>${esc(x)}</li>`).join('');
    const dontsHtml = p.donts.map(x => `<li>${esc(x)}</li>`).join('');
    const faqHtml = p.faqs.map(f => `<details style="background:rgba(36,16,16,.78);border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:12px 16px;margin-bottom:10px"><summary style="cursor:pointer;font-weight:600;color:#f6dc96">${esc(f.q)}</summary><p style="margin:8px 0 0;line-height:1.6">${esc(f.a)}</p></details>`).join('');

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

    const than = `<article class="van">${STYLE}
<p class="ngay"><a href="${rel(tu, U.home('vi'))}">Đạo Mẫu</a> · <a href="${rel(tu, HUB_TU)}">Kho Văn Khấn 2027</a> · ${esc(p.short)}</p>
<h1>${esc(p.title)}</h1>
<p><b>Câu trả lời ngắn gọn (AEO):</b> ${esc(p.aeo)}</p>

<figure style="margin:14px 0 18px">
  <img src="${p.cover}" alt="${esc(p.coverAlt)}" width="1200" height="630" style="width:100%;height:auto;border-radius:14px">
  <figcaption>${esc(p.coverAlt)}.</figcaption>
</figure>

<section class="vk-box" aria-label="Thông tin nhanh">
  <p style="margin:0 0 6px"><b style="color:#f6dc96">Địa chỉ:</b> ${esc(p.loc)}</p>
  <p style="margin:0 0 6px"><b style="color:#f6dc96">Đối tượng phụng thờ:</b> ${esc(p.deity)}</p>
  <p style="margin:0"><b style="color:#f6dc96">Mốc ngày năm Đinh Mùi 2027:</b> ${esc(p.dates)}</p>
</section>

<h2>1. ${esc(p.prayerTitle)}</h2>
<p>Bạn có thể đọc thầm hoặc nói nhỏ vừa đủ nghe bằng tiếng Việt giản dị, trang nghiêm. Bấm nút bên dưới để lưu ngay bài khấn vào điện thoại trước khi lên đường:</p>
<div class="vk-box">
  <div class="vk-text" id="vk-prayer">${esc(p.prayer)}</div>
  <div class="vk-act">
    <button type="button" class="nut" id="vk-copy" style="cursor:pointer">📋 Sao chép văn khấn 1 chạm</button>
    <button type="button" class="nut phu" id="vk-share" style="cursor:pointer">🔗 Chia sẻ trang này</button>
    <span class="vk-ok" id="vk-ok"></span>
  </div>
</div>

<h2>2. Bối Cảnh Văn Hóa &amp; Giá Trị Lịch Sử</h2>
<p>${esc(p.intro)}</p>
<p>${esc(p.history)}</p>

<h2>3. Bảng Gợi Ý Sắm Lễ Chay &amp; Thứ Tự Đặt Lễ</h2>
<div style="overflow-x:auto">
<table>
<thead><tr><th>Ban thờ / Khu vực</th><th>Gợi ý lễ chay gọn nhẹ</th><th>Lưu ý phép tắc</th></tr></thead>
<tbody>${orderRows}</tbody>
</table>
</div>

<h2>4. Nên Làm &amp; Kiêng Kỵ Thực Tế Khi Đi Lễ 2027</h2>
<p>Giữ đúng tinh thần <b>“Kính mà không mê — Tin mà vẫn tự chủ”</b> để chuyến hành hương thực sự mang lại sự bình an và tôn trọng di sản:</p>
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
  <a class="nut phu" href="${rel(tu, HUB_TU)}">Về Kho Văn Khấn</a>
</div>

<h2>Xem Thêm Văn Khấn Các Đền Phủ Lớn Khác</h2>
<div class="vk-cards">${otherLinks}</div>

<script>
(function(){
  var ok = document.getElementById('vk-ok');
  var txt = document.getElementById('vk-prayer').textContent;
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
  document.getElementById('vk-copy').addEventListener('click', function(){ cp(txt, '✓ Đã sao chép văn khấn!'); });
  document.getElementById('vk-share').addEventListener('click', function(){
    if (navigator.share) navigator.share({ title: document.title, url: location.href }).catch(function(){ cp(location.href, '✓ Đã sao chép link!'); });
    else cp(location.href, '✓ Đã sao chép link!');
  });
})();
</script>
</article>`;

    ghi(tu.slice(1) + 'index.html', trang('vi', tu, { vi: url }, { title: p.title, description: p.desc, ogType: 'article' }, p.cover, ld, than));
    sitemap.push({ alt: { vi: url }, pri: '0.92', img: abs(p.cover), imgTitle: p.title });
  }
};
