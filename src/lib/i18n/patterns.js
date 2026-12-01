// ────────────────────────────────────────────────────────────
// 樣式比對層（中 → en / vi）
//
// 字典只能處理「整句固定」的字。畫面上還有一類是程式用樣板字串拼出來的，
// 例如 `${r.hours} 小時`、`GPS 精度 ${n}m（門檻 ${m}m）`，數值每次都不同，
// 無法當字典 key。這裡用正則抓住固定骨架、把變動部分當佔位符還原。
//
// 格式：[正則, 英文樣板, 越南文樣板]，樣板中的 $1 $2… 對應捕獲群組。
// 捕獲到的內容會先回查字典（例如「特休」「業績」），查到就換成譯文，
// 查不到就原樣保留（日期、數字、店名、人名本來就不該翻）。
//
// 順序有意義 —— 由specific到general，第一個命中就採用。
// ────────────────────────────────────────────────────────────

export default [
  // ── 打卡 / 定位 ──
  [/^GPS 精度 (.+?)m（門檻 (.+?)m）$/,
    'GPS accuracy $1 m (threshold $2 m)',
    'Độ chính xác GPS $1 m (ngưỡng $2 m)'],
  [/^GPS 精確度不足（(.+?)m），定位結果僅供參考$/,
    'GPS accuracy too low ($1 m) — location is for reference only',
    'Độ chính xác GPS không đủ ($1 m) — vị trí chỉ để tham khảo'],
  [/^位置已記錄（距門市 (.+?)）$/,
    'Location recorded ($1 from store)',
    'Đã ghi vị trí (cách cửa hàng $1)'],
  [/^\(需在 (.+?)m 以內，超出 (.+?)m\)$/,
    '(must be within $1 m — $2 m over)',
    '(phải trong $1 m — vượt $2 m)'],
  [/^（約 (.+?)m）$/, '(approx. $1 m)', '(khoảng $1 m)'],
  [/^⚠️ 載入門市失敗：(.*)$/,
    '⚠️ Failed to load stores: $1',
    '⚠️ Tải cửa hàng thất bại: $1'],

  // ── 請假 / 加班 的額度檢核訊息 ──
  [/^特休時數不足：本期可用 (.+?) 小時，已用 (.+?) 小時，本次申請 (.+?) 小時$/,
    'Not enough annual leave: $1 h available this period, $2 h already used, $3 h requested',
    'Không đủ phép năm: kỳ này còn $1 giờ, đã dùng $2 giờ, lần này xin $3 giờ'],
  [/^特休餘額不足：本期剩 (.+?) 小時，待審核 (.+?) 小時，可再申請 (.+?) 小時，本次要 (.+?) 小時$/,
    'Not enough annual leave: $1 h left this period, $2 h pending approval, $3 h still requestable, $4 h requested',
    'Không đủ phép năm: kỳ này còn $1 giờ, $2 giờ đang chờ duyệt, còn xin được $3 giờ, lần này cần $4 giờ'],
  [/^補休餘額不足：剩 (.+?) 小時，本次要請 (.+?) 小時$/,
    'Not enough compensatory leave: $1 h left, $2 h requested',
    'Không đủ nghỉ bù: còn $1 giờ, lần này xin $2 giờ'],
  [/^日期與已申請的「(.+?)」（(.+?)）重疊，請修改日期$/,
    'These dates overlap an existing "$1" request ($2). Please change the dates',
    'Ngày bị trùng với đơn "$1" đã xin ($2), vui lòng đổi ngày'],
  [/^確定要撤回這筆(.+?)申請嗎？$/,
    'Withdraw this $1 request?',
    'Thu hồi đơn $1 này?'],
  [/^(.+?) (.+?)~(.+?) 已有加班（時段重疊）$/,
    'Overtime already filed for $1 $2–$3 (time overlap)',
    'Đã có tăng ca cho $1 $2–$3 (trùng giờ)'],
  [/^本月加班已達上限（46 小時）。當月已 (.+?) 小時，本次 (.+?) 小時，合計 (.+)$/,
    'Monthly overtime cap reached (46 h). $1 h so far this month, $2 h now, $3 in total',
    'Đã đạt giới hạn tăng ca tháng (46 giờ). Tháng này đã $1 giờ, lần này $2 giờ, tổng $3'],
  [/^✅ 換班申請已送出，等 (.+?) 回覆$/,
    '✅ Shift-swap request sent — waiting for $1 to reply',
    '✅ Đã gửi đơn đổi ca — đang chờ $1 trả lời'],
  [/^刪除 (.+?) (.+?) 的提早下班登記？$/,
    'Delete the early-finish registration for $1 on $2?',
    'Xoá đăng ký về sớm của $1 ngày $2?'],
  [/^確定接 (.+?) (.+?) 這班？\s*（送出後立即生效，會更新你的班表）$/,
    'Take the $2 shift on $1? (Effective immediately — your schedule will be updated)',
    'Nhận ca $2 ngày $1? (Có hiệu lực ngay — lịch làm của bạn sẽ được cập nhật)'],

  // ── 數量 / 單位（先比複合，再比單純）──
  [/^([\d.,]+) 天（(.+)）$/, '$1 d ($2)', '$1 ngày ($2)'],
  [/^休息 ([\d.,]+) 分鐘$/, 'Break $1 min', 'Nghỉ $1 phút'],
  [/^額外 ([\d.,]+) 天$/, '$1 extra days', 'Thêm $1 ngày'],
  [/^額外 ([\d.,]+) 小時$/, '$1 extra hours', 'Thêm $1 giờ'],
  [/^\(([\d.,]+)天\)$/, '($1 d)', '($1 ngày)'],
  [/^([\d.,]+)\s*小時$/, '$1 h', '$1 giờ'],
  [/^([\d.,]+)\s*天$/, '$1 d', '$1 ngày'],
  [/^([\d.,]+)\s*分鐘$/, '$1 min', '$1 phút'],
  [/^剩 (.+)$/, '$1 left', 'Còn $1'],

  // ── 期間 ──
  [/^(\d+) 週前$/, '$1 wk ago', '$1 tuần trước'],
  [/^(\d+) 週後$/, 'in $1 wk', '$1 tuần sau'],
  [/^(\d+) 年 (\d+) 月$/, '$1-$2', 'Tháng $2/$1'],
  [/^· (.+?) 生效$/, '· effective $1', '· hiệu lực từ $1'],
  [/^(.+?) · 生效 (.+)$/, '$1 · effective $2', '$1 · hiệu lực từ $2'],
  [/^離職 · 預計 (.+)$/,
    'Resignation · expected $1', 'Nghỉ việc · dự kiến $1'],

  // ── 薪資 / 福利 ──
  [/^投保級距 (.+)$/, 'Insured grade $1', 'Mức đóng bảo hiểm $1'],
  [/^統一編號 (.+)$/, 'Tax ID $1', 'Mã số thuế $1'],
  [/^固定 NT\$ (.+?) \/ 月$/, 'Fixed NT$ $1 / mo', 'Cố định NT$ $1 / tháng'],
  [/^固定 NT\$ (.+?) \/ 年$/, 'Fixed NT$ $1 / yr', 'Cố định NT$ $1 / năm'],
  [/^固定 NT\$ (.+)$/, 'Fixed NT$ $1', 'Cố định NT$ $1'],
  [/^達 (.+?) → NT\$ (.+)$/, 'Reach $1 → NT$ $2', 'Đạt $1 → NT$ $2'],
  [/^(.+?)的 ([\d.]+)%（上限 NT\$ (.+?)）$/,
    '$2% of $1 (cap NT$ $3)', '$2% của $1 (tối đa NT$ $3)'],
  [/^(.+?)的 ([\d.]+)%$/, '$2% of $1', '$2% của $1'],

  // ── 附件 / 失敗 ──
  [/^附件上傳失敗: (.*)$/,
    'Attachment upload failed: $1', 'Tải tệp lên thất bại: $1'],
  [/^附件 (\d+)$/, 'Attachment $1', 'Tệp $1'],
  [/^失敗：(.*)$/, 'Failed: $1', 'Thất bại: $1'],
]
