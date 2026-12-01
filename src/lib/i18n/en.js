// 中 → 英對照（自然鍵）。key = 元件中 t() 內的中文字串。
// 範圍：低權限員工實際會用的頁面（打卡 / 班表 / 請假 / 加班 / 薪資 / 出勤 / 申請進度）。
// 查不到的 key 會原樣回傳中文，可逐批補。
export default {
  // ── 假別 ──
  '特休': 'Annual Leave',
  '事假': 'Personal Leave',
  '病假': 'Sick Leave',
  '婚假': 'Marriage Leave',
  '喪假': 'Bereavement Leave',
  '產假': 'Maternity Leave',
  '陪產假': 'Paternity Leave',
  '產檢假': 'Prenatal Check-up Leave',
  '生理假': 'Menstrual Leave',
  '家庭照顧假': 'Family Care Leave',
  '公假': 'Official Leave',
  '公傷假': 'Occupational Injury Leave',
  '公傷病假': 'Occupational Injury Leave',
  '育嬰假': 'Parental Leave',
  '謀職假': 'Job-seeking Leave',
  '無薪假': 'Unpaid Leave',
  '半薪假': 'Half-pay Leave',
  '天災假': 'Natural Disaster Leave',
  '天災': 'Natural Disaster',
  '補休': 'Compensatory Leave',
  '留停': 'Leave of Absence',
  '哺乳時間': 'Breastfeeding Time',

  // ── 假別簡稱（班表格子用）──
  '事': 'Pers.',
  '病': 'Sick',
  '產': 'Mat.',
  '休': 'Off',
  '無': 'None',

  // ── 薪資性質 ──
  '有薪': 'Paid',
  '無薪': 'Unpaid',
  '半薪': 'Half Pay',

  // ── 狀態 ──
  '待審核': 'Pending Review',
  '待簽核': 'Pending Approval',
  '已核准': 'Approved',
  '已通過': 'Approved',
  '已退回': 'Returned',
  '已駁回': 'Rejected',
  '已拒絕': 'Rejected',
  '已取消': 'Cancelled',
  '已完成': 'Completed',
  '已核銷': 'Settled',
  '尚未到': 'Not Started',
  '處理中…': 'Processing…',
  '送出中...': 'Submitting...',
  '已有人簽核': 'Already approved by someone',
  '此任務已被審過或不存在': 'This item has been reviewed or no longer exists',

  // ── 出勤 ──
  '上班打卡': 'Clock In',
  '下班打卡': 'Clock Out',
  '未打卡': 'Not Clocked',
  '缺卡': 'Missing Punch',
  '缺上班卡': 'Missing Clock-in',
  '缺下班卡': 'Missing Clock-out',
  '打卡異常': 'Attendance Exception',
  '遲到': 'Late',
  '早退': 'Early Leave',
  '曠職': 'Absence',
  '缺勤': 'Absent',
  '正常': 'Normal',
  '上班中': 'On Duty',
  '外出': 'Out',
  '補登': 'Make-up Entry',
  '請假': 'Leave',
  '加班': 'Overtime',
  '出差': 'Business Trip',
  '會議': 'Meeting',
  '異動': 'Change',
  '報帳': 'Expense Claim',

  // ── 班表 ──
  '我的班表': 'My Schedule',
  '全店班表': 'Store Schedule',
  '休息': 'Break',
  '例假': 'Statutory Day Off',
  '休假': 'Day Off',
  '國定假': 'Public Holiday',
  '一般': 'Regular',
  '兒童節': "Children's Day",

  // ── 星期 ──
  '一': 'Mon', '二': 'Tue', '三': 'Wed', '四': 'Thu',
  '五': 'Fri', '六': 'Sat', '日': 'Sun',

  // ── 申請中（班表格子）──
  '事假·申請中': 'Personal Leave · Pending',
  '病假·申請中': 'Sick Leave · Pending',
  '休假·申請中': 'Day Off · Pending',
  '加班·申請中': 'Overtime · Pending',
  '出差·申請中': 'Business Trip · Pending',

  // ── 薪資項目 ──
  '本薪': 'Base Salary',
  '加班費': 'Overtime Pay',
  '全勤獎金': 'Attendance Bonus',
  '伙食津貼': 'Meal Allowance',
  '交通津貼': 'Transport Allowance',
  '主管加給': 'Supervisor Allowance',
  '自訂津貼': 'Custom Allowance',
  '津貼': 'Allowance',
  '津貼80%': 'Allowance 80%',
  '獎金': 'Bonus',
  '特休折現': 'Annual Leave Payout',
  '加項': 'Additions',
  '減項': 'Deductions',
  '微調加項': 'Adjustment (Add)',
  '微調減項': 'Adjustment (Deduct)',
  '勞保自付': 'Labor Insurance (Employee)',
  '健保自付': 'Health Insurance (Employee)',
  '勞健保自付': 'Labor & Health Insurance (Employee)',
  '勞退自提': 'Voluntary Pension Contribution',
  '補充保費': 'Supplementary Premium',
  '所得稅': 'Income Tax',
  '法定扣款': 'Statutory Deduction',
  '由補休時數抵扣': 'Offset by compensatory hours',

  // ── 薪資密碼 ──
  '密碼': 'Password',
  '輸入薪資密碼': 'Enter Payroll Password',
  '設定薪資密碼': 'Set Payroll Password',
  '再次輸入密碼': 'Re-enter Password',
  '解鎖': 'Unlock',
  '設定並解鎖': 'Set and Unlock',
  '設定失敗': 'Setup failed',
  '重設失敗，請再試': 'Reset failed, please try again',
  '兩次輸入不一致': 'The two entries do not match',
  '密碼格式錯誤（4~6 位數字）': 'Invalid format (4–6 digits)',
  '密碼錯誤，請再試一次': 'Incorrect password, please try again',
  '請輸入 4~6 位數字': 'Please enter 4–6 digits',
  '薪資為個人機密，請輸入你的 4~6 位密碼解鎖。':
    'Payroll information is confidential. Enter your 4–6 digit password to unlock.',
  '第一次查看，請設定一組 4~6 位數字密碼，之後每次查薪資都要輸入。':
    'First time viewing — set a 4–6 digit password. You will need it each time you view payroll.',
  '重設後將改用身分證末 4 碼作為密碼，確定嗎？':
    'After reset, the last 4 digits of your ID number will be used as the password. Continue?',
  '已重設！請使用身分證末 4 碼解鎖。':
    'Reset complete. Unlock with the last 4 digits of your ID number.',
  '員工資料尚未填身分證號，請聯絡管理員':
    'Your ID number is not on file. Please contact the administrator.',

  // ── 操作與提示 ──
  '選人員': 'Select Employee',
  '選擇時間': 'Select Time',
  '請選擇日期': 'Please select a date',
  '請選擇加班起訖時間': 'Please select overtime start and end times',
  '請選擇加班門市': 'Please select the overtime store',
  '請填寫退回原因': 'Please provide a reason for returning',
  '送出換班申請': 'Submit Shift Swap Request',
  '確定要撤回這筆加班申請嗎？': 'Withdraw this overtime request?',
  '撤回失敗:': 'Withdrawal failed: ',
  '附件上傳失敗:': 'Attachment upload failed: ',
  '動作無效': 'Invalid action',
  '驗證失敗': 'Verification failed',
  '未知錯誤': 'Unknown error',
  '未填': 'Not filled',
  '沒有權限查看': 'You do not have permission to view this',
  '請聯絡管理員': 'Please contact the administrator',
  '找不到員工資料，請重新綁定 LINE':
    'Employee record not found. Please link your LINE account again.',
  '加班時數計算為 0，請檢查起訖時間':
    'Overtime hours calculated as 0 — please check the start and end times',
  '例：那天家裡有事...': 'e.g. Family matter that day...',
  '因事必須親自處理': 'Personal matter requiring my attendance',

  // ── 期間 ──
  '本週': 'This Week',
  '過去 7 天': 'Last 7 Days',
  '過去 30 天': 'Last 30 Days',
  '今日更新': "Today's Updates",
  '今日尚無更新': 'No updates today',
  '過去七天無更新': 'No updates in the last 7 days',
  '過去 30 天無更新': 'No updates in the last 30 days',

  // ── 法規依據 ──
  '勞基法 §16': 'Labor Standards Act §16',
  '勞基法 §38': 'Labor Standards Act §38',
  '勞基法 §43': 'Labor Standards Act §43',
  '勞基法 §50': 'Labor Standards Act §50',
  '勞工請假規則 §2': 'Leave Regulations §2',
  '勞工請假規則 §3': 'Leave Regulations §3',
  '勞工請假規則 §4': 'Leave Regulations §4',
  '勞工請假規則 §7': 'Leave Regulations §7',
  '性平法 §14': 'Gender Equality in Employment Act §14',
  '性平法 §15': 'Gender Equality in Employment Act §15',
  '性平法 §16': 'Gender Equality in Employment Act §16',
  '性平法 §20': 'Gender Equality in Employment Act §20',
  '天然災害停止上班辦法': 'Natural Disaster Work Suspension Regulations',

  // ── 假別說明 ──
  '依年資計算，未休完應折算工資':
    'Calculated by length of service; unused days are paid out',
  '每月1天，女性員工適用': '1 day per month, for female employees',
  '可以小時為單位，女性適用': 'May be taken by the hour, for female employees',
  '2026起可以小時為單位，不扣全勤':
    'From 2026 may be taken by the hour without affecting the attendance bonus',
  '父母/配偶8天、祖父母/子女6天、兄弟姊妹3天':
    'Parent/spouse 8 days, grandparent/child 6 days, sibling 3 days',
  '登記日前10日起3個月內請畢':
    'To be taken within 3 months, starting 10 days before the registration date',
  '配偶分娩前後15日內請畢': 'To be taken within 15 days before or after the birth',
  '分娩8週，女性適用': '8 weeks for childbirth, for female employees',
  '分娩': 'Childbirth',
  '妊娠滿3個月以上流產': 'Miscarriage at 3 months or more of pregnancy',
  '妊娠2個月以上未滿3個月流產': 'Miscarriage between 2 and 3 months of pregnancy',
  '妊娠未滿2個月流產': 'Miscarriage under 2 months of pregnancy',
  '子女滿3歲前，2026可按日申請':
    'Before the child turns 3; from 2026 may be applied for by the day',
  '未住院30天/年，2026新制10天內不得不利處分':
    'Non-hospitalized: 30 days/year; under the 2026 rules, no adverse action within 10 days',
  '職業災害，工資照給': 'Occupational injury — wages paid in full',
  '選舉、教召、作證等': 'Elections, military call-up, court testimony, etc.',
  '颱風、地震等宣布停止上班': 'Work suspended due to typhoon, earthquake, etc.',
  '資遣預告期間得請謀職假，每星期不超過2日之工作時間，工資照給':
    'During the termination notice period, job-seeking leave may be taken for up to 2 working days per week with full pay',
  '加班申請選補休累積；FIFO 扣最早到期那筆':
    'Overtime may be banked as compensatory leave; earliest-expiring hours are used first',
}
