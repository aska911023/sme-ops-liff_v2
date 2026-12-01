// 中 → 越對照（自然鍵）。key = 元件中 t() 內的中文字串。
// 主要使用者為外籍移工，用語以台灣勞動現場常見的越南語說法為準。
// 查不到的 key 會原樣回傳中文，可逐批補。
export default {
  // ── 假別 ──
  '特休': 'Phép năm',
  '事假': 'Nghỉ việc riêng',
  '病假': 'Nghỉ ốm',
  '婚假': 'Nghỉ kết hôn',
  '喪假': 'Nghỉ tang',
  '產假': 'Nghỉ thai sản',
  '陪產假': 'Nghỉ chăm vợ sinh',
  '產檢假': 'Nghỉ khám thai',
  '生理假': 'Nghỉ ngày đèn đỏ',
  '家庭照顧假': 'Nghỉ chăm sóc gia đình',
  '公假': 'Nghỉ công vụ',
  '公傷假': 'Nghỉ tai nạn lao động',
  '公傷病假': 'Nghỉ tai nạn lao động',
  '育嬰假': 'Nghỉ nuôi con nhỏ',
  '謀職假': 'Nghỉ tìm việc',
  '無薪假': 'Nghỉ không lương',
  '半薪假': 'Nghỉ hưởng nửa lương',
  '天災假': 'Nghỉ do thiên tai',
  '天災': 'Thiên tai',
  '補休': 'Nghỉ bù',
  '留停': 'Tạm hoãn hợp đồng',
  '哺乳時間': 'Thời gian cho con bú',

  // ── 假別簡稱（班表格子用）──
  '事': 'Riêng',
  '病': 'Ốm',
  '產': 'Thai sản',
  '休': 'Nghỉ',
  '無': 'Không',

  // ── 薪資性質 ──
  '有薪': 'Có lương',
  '無薪': 'Không lương',
  '半薪': 'Nửa lương',

  // ── 狀態 ──
  '待審核': 'Chờ duyệt',
  '待簽核': 'Chờ ký duyệt',
  '已核准': 'Đã duyệt',
  '已通過': 'Đã duyệt',
  '已退回': 'Bị trả lại',
  '已駁回': 'Bị từ chối',
  '已拒絕': 'Bị từ chối',
  '已取消': 'Đã hủy',
  '已完成': 'Đã hoàn thành',
  '已核銷': 'Đã thanh toán',
  '尚未到': 'Chưa đến lượt',
  '處理中…': 'Đang xử lý…',
  '送出中...': 'Đang gửi...',
  '已有人簽核': 'Đã có người duyệt',
  '此任務已被審過或不存在': 'Mục này đã được duyệt hoặc không còn tồn tại',

  // ── 出勤 ──
  '上班打卡': 'Chấm công vào',
  '下班打卡': 'Chấm công ra',
  '未打卡': 'Chưa chấm công',
  '缺卡': 'Thiếu chấm công',
  '缺上班卡': 'Thiếu chấm công vào',
  '缺下班卡': 'Thiếu chấm công ra',
  '打卡異常': 'Chấm công bất thường',
  '遲到': 'Đi muộn',
  '早退': 'Về sớm',
  '曠職': 'Nghỉ không phép',
  '缺勤': 'Vắng mặt',
  '正常': 'Bình thường',
  '上班中': 'Đang làm việc',
  '外出': 'Ra ngoài',
  '補登': 'Bổ sung chấm công',
  '請假': 'Xin nghỉ',
  '加班': 'Tăng ca',
  '出差': 'Công tác',
  '會議': 'Họp',
  '異動': 'Thay đổi',
  '報帳': 'Thanh toán chi phí',

  // ── 班表 ──
  '我的班表': 'Lịch làm việc của tôi',
  '全店班表': 'Lịch làm việc cửa hàng',
  '休息': 'Nghỉ giải lao',
  '例假': 'Ngày nghỉ theo luật',
  '休假': 'Ngày nghỉ',
  '國定假': 'Ngày lễ',
  '一般': 'Thường',
  '兒童節': 'Tết Thiếu nhi',

  // ── 星期 ──
  '一': 'T2', '二': 'T3', '三': 'T4', '四': 'T5',
  '五': 'T6', '六': 'T7', '日': 'CN',

  // ── 申請中（班表格子）──
  '事假·申請中': 'Nghỉ việc riêng · Chờ duyệt',
  '病假·申請中': 'Nghỉ ốm · Chờ duyệt',
  '休假·申請中': 'Ngày nghỉ · Chờ duyệt',
  '加班·申請中': 'Tăng ca · Chờ duyệt',
  '出差·申請中': 'Công tác · Chờ duyệt',

  // ── 薪資項目 ──
  '本薪': 'Lương cơ bản',
  '加班費': 'Tiền tăng ca',
  '全勤獎金': 'Thưởng chuyên cần',
  '伙食津貼': 'Phụ cấp ăn',
  '交通津貼': 'Phụ cấp đi lại',
  '主管加給': 'Phụ cấp quản lý',
  '自訂津貼': 'Phụ cấp khác',
  '津貼': 'Phụ cấp',
  '津貼80%': 'Phụ cấp 80%',
  '獎金': 'Tiền thưởng',
  '特休折現': 'Tiền phép năm chưa nghỉ',
  '加項': 'Khoản cộng',
  '減項': 'Khoản trừ',
  '微調加項': 'Điều chỉnh cộng',
  '微調減項': 'Điều chỉnh trừ',
  '勞保自付': 'Bảo hiểm lao động (NLĐ đóng)',
  '健保自付': 'Bảo hiểm y tế (NLĐ đóng)',
  '勞健保自付': 'Bảo hiểm lao động & y tế (NLĐ đóng)',
  '勞退自提': 'Tự nguyện đóng quỹ hưu trí',
  '補充保費': 'Phí bảo hiểm bổ sung',
  '所得稅': 'Thuế thu nhập',
  '法定扣款': 'Khoản trừ theo luật',
  '由補休時數抵扣': 'Trừ vào giờ nghỉ bù',

  // ── 薪資密碼 ──
  '密碼': 'Mật khẩu',
  '輸入薪資密碼': 'Nhập mật khẩu xem lương',
  '設定薪資密碼': 'Đặt mật khẩu xem lương',
  '再次輸入密碼': 'Nhập lại mật khẩu',
  '解鎖': 'Mở khóa',
  '設定並解鎖': 'Đặt và mở khóa',
  '設定失敗': 'Đặt mật khẩu thất bại',
  '重設失敗，請再試': 'Đặt lại thất bại, vui lòng thử lại',
  '兩次輸入不一致': 'Hai lần nhập không khớp nhau',
  '密碼格式錯誤（4~6 位數字）': 'Sai định dạng (4–6 chữ số)',
  '密碼錯誤，請再試一次': 'Sai mật khẩu, vui lòng thử lại',
  '請輸入 4~6 位數字': 'Vui lòng nhập 4–6 chữ số',
  '薪資為個人機密，請輸入你的 4~6 位密碼解鎖。':
    'Thông tin lương là riêng tư. Nhập mật khẩu 4–6 chữ số để mở khóa.',
  '第一次查看，請設定一組 4~6 位數字密碼，之後每次查薪資都要輸入。':
    'Lần đầu xem — hãy đặt mật khẩu 4–6 chữ số. Mỗi lần xem lương bạn sẽ cần nhập mật khẩu này.',
  '重設後將改用身分證末 4 碼作為密碼，確定嗎？':
    'Sau khi đặt lại, mật khẩu sẽ là 4 số cuối của số CMND/thẻ cư trú. Bạn có chắc không?',
  '已重設！請使用身分證末 4 碼解鎖。':
    'Đã đặt lại! Hãy mở khóa bằng 4 số cuối của số CMND/thẻ cư trú.',
  '員工資料尚未填身分證號，請聯絡管理員':
    'Hồ sơ của bạn chưa có số CMND/thẻ cư trú. Vui lòng liên hệ quản lý.',

  // ── 操作與提示 ──
  '選人員': 'Chọn nhân viên',
  '選擇時間': 'Chọn giờ',
  '請選擇日期': 'Vui lòng chọn ngày',
  '請選擇加班起訖時間': 'Vui lòng chọn giờ bắt đầu và kết thúc tăng ca',
  '請選擇加班門市': 'Vui lòng chọn cửa hàng tăng ca',
  '請填寫退回原因': 'Vui lòng nhập lý do trả lại',
  '送出換班申請': 'Gửi đơn xin đổi ca',
  '確定要撤回這筆加班申請嗎？': 'Bạn có chắc muốn rút đơn tăng ca này không?',
  '撤回失敗:': 'Rút đơn thất bại: ',
  '附件上傳失敗:': 'Tải tệp đính kèm thất bại: ',
  '動作無效': 'Thao tác không hợp lệ',
  '驗證失敗': 'Xác minh thất bại',
  '未知錯誤': 'Lỗi không xác định',
  '未填': 'Chưa điền',
  '沒有權限查看': 'Bạn không có quyền xem',
  '請聯絡管理員': 'Vui lòng liên hệ quản lý',
  '找不到員工資料，請重新綁定 LINE':
    'Không tìm thấy hồ sơ nhân viên. Vui lòng liên kết lại tài khoản LINE.',
  '加班時數計算為 0，請檢查起訖時間':
    'Số giờ tăng ca tính ra bằng 0 — vui lòng kiểm tra giờ bắt đầu và kết thúc',
  '例：那天家裡有事...': 'VD: Hôm đó nhà có việc...',
  '因事必須親自處理': 'Có việc riêng cần tự giải quyết',

  // ── 期間 ──
  '本週': 'Tuần này',
  '過去 7 天': '7 ngày qua',
  '過去 30 天': '30 ngày qua',
  '今日更新': 'Cập nhật hôm nay',
  '今日尚無更新': 'Hôm nay chưa có cập nhật',
  '過去七天無更新': 'Không có cập nhật trong 7 ngày qua',
  '過去 30 天無更新': 'Không có cập nhật trong 30 ngày qua',

  // ── 法規依據 ──
  '勞基法 §16': 'Luật Tiêu chuẩn Lao động §16',
  '勞基法 §38': 'Luật Tiêu chuẩn Lao động §38',
  '勞基法 §43': 'Luật Tiêu chuẩn Lao động §43',
  '勞基法 §50': 'Luật Tiêu chuẩn Lao động §50',
  '勞工請假規則 §2': 'Quy định nghỉ phép §2',
  '勞工請假規則 §3': 'Quy định nghỉ phép §3',
  '勞工請假規則 §4': 'Quy định nghỉ phép §4',
  '勞工請假規則 §7': 'Quy định nghỉ phép §7',
  '性平法 §14': 'Luật Bình đẳng giới trong việc làm §14',
  '性平法 §15': 'Luật Bình đẳng giới trong việc làm §15',
  '性平法 §16': 'Luật Bình đẳng giới trong việc làm §16',
  '性平法 §20': 'Luật Bình đẳng giới trong việc làm §20',
  '天然災害停止上班辦法': 'Quy định ngừng làm việc do thiên tai',

  // ── 假別說明 ──
  '依年資計算，未休完應折算工資':
    'Tính theo thâm niên; số ngày chưa nghỉ sẽ được quy đổi thành tiền',
  '每月1天，女性員工適用': '1 ngày mỗi tháng, áp dụng cho lao động nữ',
  '可以小時為單位，女性適用': 'Có thể xin theo giờ, áp dụng cho lao động nữ',
  '2026起可以小時為單位，不扣全勤':
    'Từ năm 2026 có thể xin theo giờ, không ảnh hưởng thưởng chuyên cần',
  '父母/配偶8天、祖父母/子女6天、兄弟姊妹3天':
    'Cha mẹ/vợ chồng 8 ngày, ông bà/con 6 ngày, anh chị em 3 ngày',
  '登記日前10日起3個月內請畢':
    'Phải nghỉ xong trong 3 tháng, tính từ 10 ngày trước ngày đăng ký kết hôn',
  '配偶分娩前後15日內請畢': 'Phải nghỉ xong trong vòng 15 ngày trước hoặc sau khi vợ sinh',
  '分娩8週，女性適用': 'Sinh con nghỉ 8 tuần, áp dụng cho lao động nữ',
  '分娩': 'Sinh con',
  '妊娠滿3個月以上流產': 'Sảy thai từ 3 tháng trở lên',
  '妊娠2個月以上未滿3個月流產': 'Sảy thai từ 2 đến dưới 3 tháng',
  '妊娠未滿2個月流產': 'Sảy thai dưới 2 tháng',
  '子女滿3歲前，2026可按日申請':
    'Trước khi con đủ 3 tuổi; từ 2026 có thể xin theo ngày',
  '未住院30天/年，2026新制10天內不得不利處分':
    'Không nhập viện: 30 ngày/năm; theo quy định mới 2026, trong 10 ngày không bị xử lý bất lợi',
  '職業災害，工資照給': 'Tai nạn lao động — vẫn được trả đủ lương',
  '選舉、教召、作證等': 'Bầu cử, tập huấn quân sự, làm chứng tại tòa, v.v.',
  '颱風、地震等宣布停止上班': 'Ngừng làm việc do bão, động đất, v.v.',
  '資遣預告期間得請謀職假，每星期不超過2日之工作時間，工資照給':
    'Trong thời gian báo trước sa thải, được nghỉ tìm việc tối đa 2 ngày làm việc mỗi tuần, vẫn hưởng đủ lương',
  '加班申請選補休累積；FIFO 扣最早到期那筆':
    'Tăng ca có thể quy đổi thành giờ nghỉ bù; trừ trước những giờ hết hạn sớm nhất',
}
