/*
  Mock data for the University Workspace demo. Fictional: "Đại học Thiên Hà" does not exist.
  One global: window.DEMO. Every screen reads from here; do not hardcode totals in HTML,
  compute them with the helpers at the bottom (fundSummary, eventFinance, ...).
  Dates are ISO strings ('2026-12-07' or '2026-12-07T08:30'); format with DEMO.fmtDate.
  Money is integer VND; format with DEMO.fmtMoney.
*/
(function () {
  'use strict';

  var TODAY = '2026-12-07';

  // ---------------- Roles (demo bar "Xem với vai trò") ----------------
  // id is used in data-roles="..." attributes. userId = the person you "are" in that role.
  var roles = [
    { id: 'orgowner', label: 'Org Owner', labelVi: 'Chủ tổ chức', userId: 'p01' },
    { id: 'admin', label: 'Workspace Admin', labelVi: 'Quản trị workspace', userId: 'p02' },
    { id: 'coordinator', label: 'Coordinator', labelVi: 'Điều phối', userId: 'p03' },
    { id: 'advisor', label: 'Unit Advisor', labelVi: 'Cố vấn đơn vị', userId: 'p05' },
    { id: 'requester', label: 'Requester', labelVi: 'Người gửi yêu cầu', userId: 'p08' },
    { id: 'eventowner', label: 'Event Owner', labelVi: 'Phụ trách Event', userId: 'p07' },
    { id: 'member', label: 'Event Member', labelVi: 'Thành viên Event', userId: 'p09' },
    { id: 'finance', label: 'Finance Officer', labelVi: 'Cán bộ tài chính', userId: 'p10' },
    { id: 'facilities', label: 'Facilities', labelVi: 'Quản lý cơ sở', userId: 'p11' },
    { id: 'approver', label: 'Approver (rủi ro)', labelVi: 'Người duyệt rủi ro', userId: 'p12' }   // extra: lets the demo decide the Risk gate
  ];

  // Capabilities -> roles that hold them (workspace level). Use DEMO.can('money.view').
  var caps = {
    'money.view': ['orgowner', 'admin', 'finance'],           // fund, all budgets (S07 uses its own rule, see requestBudgetVisible)
    'request.create': ['requester', 'eventowner', 'coordinator'],
    'request.viewAll': ['orgowner', 'admin', 'coordinator', 'finance'],
    'gate.coord': ['coordinator', 'admin'],
    'event.grant': ['coordinator', 'admin'],
    'event.createException': ['admin', 'orgowner'],
    'unit.manage': ['admin'],
    'unit.viewAll': ['orgowner', 'admin', 'coordinator', 'finance', 'facilities'],
    'fund.view': ['orgowner', 'admin', 'finance'],
    'fund.adjust': ['admin', 'finance'],
    'expense.manage': ['finance'],
    'members.manage': ['admin', 'orgowner'],
    'settings.edit': ['admin', 'orgowner'],
    'audit.view': ['orgowner', 'admin', 'finance', 'coordinator'],
    'plan.view': ['orgowner', 'admin'],
    'venue.manage': ['facilities', 'admin'],
    'booking.confirm': ['facilities'],
    'vendor.manage': ['coordinator', 'facilities', 'finance'],
    'template.manage': ['admin'],
    'reports.view': ['orgowner', 'admin', 'coordinator', 'finance'],
    'knowledge.manage': ['admin']
  };

  // ---------------- Status maps: one vocabulary for every screen ----------------
  // tone -> CSS class "badge--{tone}" (see app.css). Use DEMO.badge(kind, key) to render.
  var status = {
    request: {
      draft: { label: 'Nháp', tone: 'neutral' },
      submitted: { label: 'Đã gửi', tone: 'info' },
      in_review: { label: 'Đang duyệt', tone: 'pending' },
      approved: { label: 'Đã duyệt', tone: 'success' },
      rejected: { label: 'Từ chối', tone: 'danger' },
      cancelled: { label: 'Đã rút', tone: 'muted' },
      converted: { label: 'Đã cấp Event', tone: 'accent' }
    },
    gate: {
      pending: { label: 'Chờ duyệt', tone: 'pending' },
      approved: { label: 'Đã duyệt', tone: 'success' },
      rejected: { label: 'Từ chối', tone: 'danger' },
      stale: { label: 'Hết hiệu lực', tone: 'stale' },
      blocked: { label: 'Thiếu người duyệt', tone: 'warning' },
      waiting: { label: 'Chưa tới lượt', tone: 'neutral' },
      closed: { label: 'Dừng, không cần duyệt', tone: 'muted' }   // request rejected/cancelled before this gate decided
    },
    phase: {
      planning: { label: 'Lập kế hoạch', tone: 'info' },
      ready: { label: 'Sẵn sàng', tone: 'success' },
      live: { label: 'Đang diễn ra', tone: 'live' },
      post_event: { label: 'Sau sự kiện', tone: 'pending' },
      closed_operational: { label: 'Đã đóng vận hành', tone: 'accent' },
      closed_financial: { label: 'Đã đóng tài chính', tone: 'muted' }
    },
    expense: {
      draft: { label: 'Nháp', tone: 'neutral' },
      recorded: { label: 'Đã ghi', tone: 'success' },
      void: { label: 'Đã hủy (void)', tone: 'stale' }
    },
    task: {
      todo: { label: 'Cần làm', tone: 'neutral' },
      doing: { label: 'Đang làm', tone: 'info' },
      done: { label: 'Hoàn thành', tone: 'success' }
    },
    unit: {
      active: { label: 'Đang hoạt động', tone: 'success' },
      inactive: { label: 'Ngừng hoạt động', tone: 'muted' }
    },
    invite: {
      pending: { label: 'Chờ chấp nhận', tone: 'pending' },
      accepted: { label: 'Đã tham gia', tone: 'success' },
      expired: { label: 'Hết hạn', tone: 'muted' },
      revoked: { label: 'Đã thu hồi', tone: 'danger' }
    },
    landing: {
      draft: { label: 'Nháp', tone: 'neutral' },
      pending: { label: 'Chờ duyệt', tone: 'pending' },
      approved: { label: 'Đã duyệt, chưa publish', tone: 'info' },
      published: { label: 'Đã publish', tone: 'success' },
      superseded: { label: 'Đã thay bằng bản sau', tone: 'stale' },
      rejected: { label: 'Bị trả lại', tone: 'danger' }
    },
    booking: {
      draft: { label: 'Nháp', tone: 'neutral' },
      confirmed: { label: 'Đã xác nhận', tone: 'success' },
      rejected: { label: 'Từ chối', tone: 'danger' },
      cancelled: { label: 'Đã hủy', tone: 'muted' }
    },
    purchase: {
      draft: { label: 'Nháp', tone: 'neutral' },
      submitted: { label: 'Đã gửi', tone: 'info' },
      approved: { label: 'Đã duyệt', tone: 'success' },
      rejected: { label: 'Từ chối', tone: 'danger' },
      cancelled: { label: 'Đã hủy', tone: 'muted' }
    },
    activeFlag: {
      active: { label: 'Đang dùng', tone: 'success' },
      inactive: { label: 'Ngừng', tone: 'muted' }
    },
    league: {
      not_started: { label: 'Chưa bắt đầu', tone: 'neutral' },
      ongoing: { label: 'Đang diễn ra', tone: 'live' },
      finished: { label: 'Đã kết thúc', tone: 'success' },
      cancelled: { label: 'Đã hủy', tone: 'muted' }
    },
    knowledge: {
      pending: { label: 'Đang xử lý', tone: 'pending' },
      ready: { label: 'Sẵn sàng', tone: 'success' },
      error: { label: 'Lỗi', tone: 'danger' }
    },
    share: {
      active: { label: 'Đang hiệu lực', tone: 'success' },
      expired: { label: 'Hết hạn', tone: 'muted' },
      revoked: { label: 'Đã thu hồi', tone: 'danger' }
    },
    workspace: {
      active: { label: 'Active', tone: 'success' },
      suspended: { label: 'Suspended', tone: 'danger' }
    },
    plan: {
      active: { label: 'Còn hạn', tone: 'success' },
      expired: { label: 'Hết hạn', tone: 'danger' }
    },
    payment: {
      paid: { label: 'Thành công', tone: 'success' },
      pending: { label: 'Đang chờ', tone: 'pending' },
      failed: { label: 'Thất bại', tone: 'danger' }
    },
    closing: {
      not_started: { label: 'Chưa gửi', tone: 'neutral' },
      submitted: { label: 'Chờ Coordinator xác nhận', tone: 'pending' },
      returned: { label: 'Bị trả lại', tone: 'danger' },
      confirmed: { label: 'Đã xác nhận', tone: 'success' }
    }
  };

  var labels = {
    unitType: { khoa: 'Khoa', clb: 'Câu lạc bộ', doan: 'Đoàn', ban: 'Ban', khac: 'Khác' },
    gate: { unit: 'Đơn vị', coord: 'Điều phối', fund: 'Quỹ', facility: 'Cơ sở', risk: 'Rủi ro' },
    gateApprover: { unit: 'Unit Advisor', coord: 'Coordinator hoặc Workspace Admin', fund: 'Finance Officer', facility: 'Facilities', risk: 'Approver được gán' },
    audience: { internal: 'Sinh viên nội bộ', external_guests: 'Có khách ngoài trường', public: 'Mở công chúng' },
    fundSource: { fund: 'Quỹ trường', self: 'Tự túc' },
    venueType: { internal: 'Nội bộ', external: 'Ngoài trường', none: 'Chưa cần' },
    venueKind: { room: 'Phòng', hall: 'Hội trường', court: 'Sân', other: 'Khác' },
    eventRole: { owner: 'Owner', member: 'Member' },
    permLevel: { manage: 'Quản lý', view: 'Xem', none: 'Không quyền' },
    eventModules: { members: 'Members', tasks: 'Tasks', milestones: 'Milestones', files: 'Files', schedule: 'Schedule', finance_view: 'Finance xem', finance_manage: 'Finance quản lý', landing: 'Landing', league: 'League' }
  };

  // ---------------- Workspace, plan ----------------
  var org = { id: 'org-01', name: 'Đại học Thiên Hà', shortName: 'ĐH Thiên Hà' };
  var workspace = {
    id: 'ws-01', name: 'Sự kiện sinh viên', orgId: 'org-01', status: 'active',
    academicYear: '2026–2027', currency: 'VND', createdAt: '2026-08-15',
    policy: {
      selfApproval: false,               // default: self-approval forbidden
      riskGate: true,
      riskConditions: ['overnight', 'external_guests', 'public'],
      riskApproverId: 'p12',
      exceptionEvent: true,              // Admin "Tạo ngoại lệ" on S10
      lowAvailableWarningPct: 10         // S31 "mốc cảnh báo"
    }
  };
  var otherWorkspaces = [{ id: 'ws-02', name: 'Hội thảo khoa học', orgId: 'org-01', status: 'active' }];
  var academicYears = [
    { id: 'ay-2025', label: '2025–2026', status: 'locked' },
    { id: 'ay-2026', label: '2026–2027', status: 'open' }
  ];
  var plan = {
    name: 'Planz Enterprise Campus', status: 'active', startedAt: '2026-09-01', expiresAt: '2027-08-31',
    eventQuota: 30, autoRenew: false,
    payments: [
      { id: 'PAY-2026-0091', at: '2026-08-20T10:12', status: 'paid', entitlement: '30 Event, 12 tháng' },
      { id: 'PAY-2026-0088', at: '2026-08-19T16:40', status: 'failed', entitlement: 'Không cấp' }
    ]
  };

  // ---------------- People (14). Every BRD §4 actor is covered. ----------------
  var people = [
    { id: 'p01', name: 'Nguyễn Minh Khôi', email: 'khoi.nm@dhthienha.edu.vn', title: 'Phó hiệu trưởng', wsRoles: ['orgowner'], unitIds: [], tone: 1, invite: 'accepted' },
    { id: 'p02', name: 'Trần Thu Hà', email: 'ha.tt@dhthienha.edu.vn', title: 'Phòng Công tác sinh viên', wsRoles: ['admin'], unitIds: [], tone: 2, invite: 'accepted' },
    { id: 'p03', name: 'Lê Quang Vinh', email: 'vinh.lq@dhthienha.edu.vn', title: 'Cán bộ điều phối sự kiện', wsRoles: ['coordinator'], unitIds: [], tone: 3, invite: 'accepted' },
    { id: 'p04', name: 'Phạm Ngọc Anh', email: 'anh.pn@dhthienha.edu.vn', title: 'Cán bộ điều phối sự kiện', wsRoles: ['coordinator'], unitIds: [], tone: 4, invite: 'accepted' },
    { id: 'p05', name: 'Đỗ Thị Mai', email: 'mai.dt@dhthienha.edu.vn', title: 'Giảng viên, cố vấn', wsRoles: ['advisor'], unitIds: ['u01', 'u02', 'u05', 'u08'], tone: 5, invite: 'accepted' },
    { id: 'p06', name: 'Hoàng Văn Nam', email: 'nam.hv@dhthienha.edu.vn', title: 'Bí thư Đoàn trường', wsRoles: ['advisor'], unitIds: ['u03', 'u04', 'u07'], tone: 6, invite: 'accepted' },
    { id: 'p07', name: 'Vũ Hải Yến', email: 'yen.vh@sv.dhthienha.edu.vn', title: 'Sinh viên K23, Truyền thông', wsRoles: ['requester'], unitIds: ['u05', 'u07', 'u03'], tone: 1, invite: 'accepted' },
    { id: 'p08', name: 'Bùi Đức Long', email: 'long.bd@sv.dhthienha.edu.vn', title: 'Sinh viên K22, CNTT', wsRoles: ['requester'], unitIds: ['u01', 'u02'], tone: 2, invite: 'accepted' },
    { id: 'p09', name: 'Ngô Phương Linh', email: 'linh.np@sv.dhthienha.edu.vn', title: 'Sinh viên K24, Kinh tế', wsRoles: ['member'], unitIds: ['u06'], tone: 3, invite: 'accepted' },
    { id: 'p10', name: 'Đặng Thanh Tùng', email: 'tung.dt@dhthienha.edu.vn', title: 'Phòng Kế hoạch tài chính', wsRoles: ['finance'], unitIds: [], tone: 4, invite: 'accepted' },
    { id: 'p11', name: 'Lý Thị Hồng', email: 'hong.lt@dhthienha.edu.vn', title: 'Phòng Quản trị cơ sở', wsRoles: ['facilities'], unitIds: [], tone: 5, invite: 'accepted' },
    { id: 'p12', name: 'Trịnh Gia Bảo', email: 'bao.tg@dhthienha.edu.vn', title: 'Phòng Thanh tra, an toàn', wsRoles: ['approver'], unitIds: [], tone: 6, invite: 'accepted' },
    { id: 'p13', name: 'Mai Anh Thư', email: 'thu.ma@sv.dhthienha.edu.vn', title: 'Sinh viên K23, CLB Bóng rổ', wsRoles: ['requester'], unitIds: ['u04'], tone: 1, invite: 'accepted', note: 'League Manager trong Event Hội thao' },
    { id: 'p14', name: 'Phan Hoài An', email: 'an.phan@doitac-vidu.vn', title: 'Khách, đại diện nhà tài trợ', wsRoles: ['guest'], unitIds: [], tone: 2, invite: 'pending', external: true }
  ];
  var pendingInvites = [
    { email: 'quang.tv@dhthienha.edu.vn', role: 'coordinator', unitId: null, status: 'pending', sentAt: '2026-12-03', by: 'p02' },
    { email: 'minh.hd@sv.dhthienha.edu.vn', role: 'requester', unitId: 'u04', status: 'expired', sentAt: '2026-10-20', by: 'p02' },
    { email: 'cu.nv@dhthienha.edu.vn', role: 'advisor', unitId: 'u06', status: 'revoked', sentAt: '2026-09-28', by: 'p02' }
  ];

  // ---------------- Units (8). u06 has no Advisor, u08 is Inactive. ----------------
  var units = [
    { id: 'u01', name: 'Khoa Công nghệ thông tin', type: 'khoa', status: 'active', advisorId: 'p05', requesterIds: ['p08'], description: 'Hội thảo, cuộc thi học thuật và ngày hội việc làm ngành CNTT.', advisorHistory: [{ at: '2026-08-20', from: null, to: 'p05', by: 'p02' }] },
    { id: 'u02', name: 'Khoa Kinh tế', type: 'khoa', status: 'active', advisorId: 'p05', requesterIds: ['p08'], description: 'Tọa đàm khởi nghiệp, kinh tế xanh.', advisorHistory: [{ at: '2026-08-20', from: null, to: 'p06', by: 'p02' }, { at: '2026-10-02', from: 'p06', to: 'p05', by: 'p02' }] },
    { id: 'u03', name: 'Đoàn trường', type: 'doan', status: 'active', advisorId: 'p06', requesterIds: ['p07'], description: 'Hoạt động tình nguyện, phong trào và chào tân sinh viên.', advisorHistory: [{ at: '2026-08-20', from: null, to: 'p06', by: 'p02' }] },
    { id: 'u04', name: 'CLB Bóng rổ', type: 'clb', status: 'active', advisorId: 'p06', requesterIds: ['p13'], description: 'Giải đấu và giao lưu bóng rổ.', advisorHistory: [{ at: '2026-08-22', from: null, to: 'p06', by: 'p02' }] },
    { id: 'u05', name: 'CLB Truyền thông', type: 'clb', status: 'active', advisorId: 'p05', requesterIds: ['p07'], description: 'Sản xuất nội dung, tọa đàm truyền thông.', advisorHistory: [{ at: '2026-08-22', from: null, to: 'p05', by: 'p02' }] },
    { id: 'u06', name: 'CLB Tình nguyện Xanh', type: 'clb', status: 'active', advisorId: null, requesterIds: ['p09'], description: 'Dọn rác, trồng cây, gây quỹ thiện nguyện.', advisorHistory: [{ at: '2026-08-22', from: null, to: 'p06', by: 'p02' }, { at: '2026-11-30', from: 'p06', to: null, by: 'p02' }] },
    { id: 'u07', name: 'Ban Văn nghệ', type: 'ban', status: 'active', advisorId: 'p06', requesterIds: ['p07'], description: 'Đêm nhạc, chương trình nghệ thuật.', advisorHistory: [{ at: '2026-08-22', from: null, to: 'p06', by: 'p02' }] },
    { id: 'u08', name: 'CLB Nhiếp ảnh', type: 'clb', status: 'inactive', advisorId: 'p05', requesterIds: [], description: 'Tạm ngừng từ 01/11/2026 do chưa có ban chủ nhiệm mới.', advisorHistory: [{ at: '2026-08-22', from: null, to: 'p05', by: 'p02' }] }
  ];

  // ---------------- Event requests (15) ----------------
  // gates: key unit|coord|fund|facility|risk. state: pending|approved|rejected|stale|blocked|waiting.
  // Each decision stores the version it was made on; a stale row stays in history.
  function g(key, assigneeId, state, extra) {
    var o = { key: key, assigneeId: assigneeId, state: state };
    for (var k in extra || {}) o[k] = extra[k];
    return o;
  }
  var requests = [
    { id: 'rq-01', code: 'YC-2026-004', name: 'Tuần lễ chào tân sinh viên', unitId: 'u03', requesterId: 'p07', advisorId: 'p06',
      purpose: 'Đón tân sinh viên K26: tham quan trường, giới thiệu câu lạc bộ, đêm chào mừng.', audience: 'internal', start: '2026-09-05', end: '2026-09-09', headcount: 2400,
      fundSource: 'fund', budget: 150000000, venueType: 'internal', venueName: 'Sân trung tâm', overnight: false, note: '',
      status: 'converted', version: 1, createdAt: '2026-08-21', submittedAt: '2026-08-22T09:00', eventId: 'ev-06',
      versions: [{ v: 1, at: '2026-08-22T09:00', by: 'p07', summary: 'Gửi lần đầu' }],
      gates: [g('unit', 'p06', 'approved', { v: 1, at: '2026-08-22T14:00', by: 'p06' }), g('coord', 'p03', 'approved', { v: 1, at: '2026-08-23T09:10', by: 'p03' }), g('fund', 'p10', 'approved', { v: 1, at: '2026-08-24T10:00', by: 'p10' }), g('facility', 'p11', 'approved', { v: 1, at: '2026-08-24T15:20', by: 'p11' })] },
    { id: 'rq-02', code: 'YC-2026-007', name: 'Workshop nhiếp ảnh đường phố', unitId: 'u08', requesterId: 'p08', advisorId: 'p05',
      purpose: 'Buổi thực hành chụp ảnh đường phố cho thành viên CLB.', audience: 'internal', start: '2026-10-10', end: '2026-10-10', headcount: 40,
      fundSource: 'self', budget: 0, venueType: 'external', venueName: 'Phố đi bộ trung tâm', overnight: false, note: 'Thành viên tự túc chi phí.',
      status: 'converted', version: 1, createdAt: '2026-09-15', submittedAt: '2026-09-16T08:00', eventId: 'ev-07',
      versions: [{ v: 1, at: '2026-09-16T08:00', by: 'p08', summary: 'Gửi lần đầu' }],
      gates: [g('unit', 'p05', 'approved', { v: 1, at: '2026-09-16T11:00', by: 'p05' }), g('coord', 'p04', 'approved', { v: 1, at: '2026-09-17T09:00', by: 'p04' })] },
    { id: 'rq-03', code: 'YC-2026-009', name: 'Hội thảo Khởi nghiệp xanh', unitId: 'u02', requesterId: 'p08', advisorId: 'p05',
      purpose: 'Tọa đàm với nhà sáng lập các dự án kinh tế tuần hoàn.', audience: 'external_guests', start: '2026-11-15', end: '2026-11-15', headcount: 220,
      fundSource: 'fund', budget: 30000000, venueType: 'internal', venueName: 'Hội trường A', overnight: false, note: '',
      status: 'converted', version: 1, createdAt: '2026-10-01', submittedAt: '2026-10-02T10:00', eventId: 'ev-05',
      versions: [{ v: 1, at: '2026-10-02T10:00', by: 'p08', summary: 'Gửi lần đầu' }],
      gates: [g('unit', 'p05', 'approved', { v: 1, at: '2026-10-02T15:00', by: 'p05' }), g('coord', 'p03', 'approved', { v: 1, at: '2026-10-03T09:00', by: 'p03' }), g('fund', 'p10', 'approved', { v: 1, at: '2026-10-04T09:30', by: 'p10' }), g('facility', 'p11', 'approved', { v: 1, at: '2026-10-04T11:00', by: 'p11' }), g('risk', 'p12', 'approved', { v: 1, at: '2026-10-05T08:40', by: 'p12' })] },
    { id: 'rq-04', code: 'YC-2026-012', name: 'Chiến dịch Mùa đông ấm', unitId: 'u03', requesterId: 'p07', advisorId: 'p06',
      purpose: 'Quyên góp và trao áo ấm cho học sinh vùng cao; hai ngày di chuyển, nghỉ đêm tại điểm trường.', audience: 'internal', start: '2026-11-22', end: '2026-11-23', headcount: 60,
      fundSource: 'fund', budget: 60000000, venueType: 'external', venueName: 'Điểm trường Bản Mây', overnight: true, note: 'Có xe đưa đón của trường.',
      status: 'converted', version: 2, createdAt: '2026-10-08', submittedAt: '2026-10-09T08:30', eventId: 'ev-04',
      versions: [{ v: 1, at: '2026-10-09T08:30', by: 'p07', summary: 'Gửi lần đầu' }, { v: 2, at: '2026-10-12T19:05', by: 'p07', summary: 'Sĩ số 45 → 60; ngân sách 48.000.000 ₫ → 60.000.000 ₫' }],
      gates: [g('unit', 'p06', 'stale', { v: 1, at: '2026-10-09T13:00', by: 'p06' }), g('unit', 'p06', 'approved', { v: 2, at: '2026-10-13T08:00', by: 'p06' }), g('coord', 'p03', 'approved', { v: 2, at: '2026-10-13T10:00', by: 'p03' }), g('fund', 'p10', 'approved', { v: 2, at: '2026-10-14T09:00', by: 'p10' }), g('risk', 'p12', 'approved', { v: 2, at: '2026-10-14T16:00', by: 'p12' })] },
    { id: 'rq-05', code: 'YC-2026-015', name: 'Ngày hội việc làm CNTT 2026', unitId: 'u01', requesterId: 'p08', advisorId: 'p05',
      purpose: 'Kết nối sinh viên năm cuối với 30 doanh nghiệp công nghệ; gian hàng tuyển dụng và phỏng vấn nhanh.', audience: 'external_guests', start: '2026-12-07', end: '2026-12-08', headcount: 1500,
      fundSource: 'fund', budget: 100000000, venueType: 'internal', venueName: 'Nhà thi đấu đa năng', overnight: false, note: '',
      status: 'converted', version: 1, createdAt: '2026-10-10', submittedAt: '2026-10-11T09:00', eventId: 'ev-02',
      versions: [{ v: 1, at: '2026-10-11T09:00', by: 'p08', summary: 'Gửi lần đầu' }],
      gates: [g('unit', 'p05', 'approved', { v: 1, at: '2026-10-11T14:00', by: 'p05' }), g('coord', 'p03', 'approved', { v: 1, at: '2026-10-12T09:00', by: 'p03' }), g('fund', 'p10', 'approved', { v: 1, at: '2026-10-13T10:00', by: 'p10' }), g('facility', 'p11', 'approved', { v: 1, at: '2026-10-13T15:00', by: 'p11' }), g('risk', 'p12', 'approved', { v: 1, at: '2026-10-14T09:00', by: 'p12' })] },
    { id: 'rq-06', code: 'YC-2026-018', name: 'Đêm nhạc Gió mùa đông', unitId: 'u07', requesterId: 'p07', advisorId: 'p06',
      purpose: 'Đêm nhạc acoustic gây quỹ học bổng, biểu diễn của Ban Văn nghệ và khách mời.', audience: 'public', start: '2026-12-18', end: '2026-12-18', headcount: 800,
      fundSource: 'fund', budget: 45000000, venueType: 'internal', venueName: 'Sân trung tâm', overnight: false, note: '',
      status: 'converted', version: 2, createdAt: '2026-10-20', submittedAt: '2026-10-21T10:00', eventId: 'ev-01',
      versions: [{ v: 1, at: '2026-10-21T10:00', by: 'p07', summary: 'Gửi lần đầu' }, { v: 2, at: '2026-10-25T21:10', by: 'p07', summary: 'Ngân sách 52.000.000 ₫ → 45.000.000 ₫' }],
      gates: [g('unit', 'p06', 'approved', { v: 2, at: '2026-10-26T08:00', by: 'p06' }), g('coord', 'p04', 'approved', { v: 2, at: '2026-10-26T10:00', by: 'p04' }), g('fund', 'p10', 'stale', { v: 1, at: '2026-10-23T09:00', by: 'p10' }), g('fund', 'p10', 'approved', { v: 2, at: '2026-10-27T09:00', by: 'p10' }), g('facility', 'p11', 'approved', { v: 2, at: '2026-10-27T14:00', by: 'p11' }), g('risk', 'p12', 'approved', { v: 2, at: '2026-10-28T08:30', by: 'p12' })] },
    { id: 'rq-07', code: 'YC-2026-021', name: 'Hội thao sinh viên mở rộng', unitId: 'u04', requesterId: 'p13', advisorId: 'p06',
      purpose: 'Giải bóng rổ và cầu lông liên khoa, có đội khách từ hai trường bạn.', audience: 'external_guests', start: '2027-01-10', end: '2027-01-12', headcount: 600,
      fundSource: 'fund', budget: 80000000, venueType: 'internal', venueName: 'Nhà thi đấu đa năng', overnight: false, note: 'Cần tủ thuốc y tế.',
      status: 'converted', version: 1, createdAt: '2026-11-02', submittedAt: '2026-11-03T08:00', eventId: 'ev-03',
      versions: [{ v: 1, at: '2026-11-03T08:00', by: 'p13', summary: 'Gửi lần đầu' }],
      gates: [g('unit', 'p06', 'approved', { v: 1, at: '2026-11-03T13:00', by: 'p06' }), g('coord', 'p03', 'approved', { v: 1, at: '2026-11-04T09:00', by: 'p03' }), g('fund', 'p10', 'approved', { v: 1, at: '2026-11-05T09:00', by: 'p10' }), g('facility', 'p11', 'approved', { v: 1, at: '2026-11-05T14:00', by: 'p11' }), g('risk', 'p12', 'approved', { v: 1, at: '2026-11-06T10:00', by: 'p12' })] },
    { id: 'rq-08', code: 'YC-2026-026', name: 'Cuộc thi Lập trình Thiên Hà Code', unitId: 'u01', requesterId: 'p08', advisorId: 'p05',
      purpose: 'Cuộc thi lập trình theo đội, vòng loại trực tuyến và chung kết tại trường.', audience: 'internal', start: '2027-03-15', end: '2027-03-15', headcount: 300,
      fundSource: 'fund', budget: 50000000, venueType: 'internal', venueName: 'Phòng hội thảo B204', overnight: false, note: '',
      status: 'converted', version: 1, createdAt: '2026-11-20', submittedAt: '2026-11-21T09:00', eventId: 'ev-08',
      versions: [{ v: 1, at: '2026-11-21T09:00', by: 'p08', summary: 'Gửi lần đầu' }],
      gates: [g('unit', 'p05', 'approved', { v: 1, at: '2026-11-21T14:00', by: 'p05' }), g('coord', 'p03', 'approved', { v: 1, at: '2026-11-24T09:00', by: 'p03' }), g('fund', 'p10', 'approved', { v: 1, at: '2026-11-25T09:00', by: 'p10' }), g('facility', 'p11', 'approved', { v: 1, at: '2026-11-25T15:00', by: 'p11' })] },
    // --- Approved, waiting for "Cấp Event" (S09 grant demo) ---
    { id: 'rq-09', code: 'YC-2026-029', name: 'Lễ hội ẩm thực quốc tế', unitId: 'u05', requesterId: 'p07', advisorId: 'p05',
      purpose: 'Gian hàng ẩm thực của sinh viên quốc tế và các CLB, bán vé ăn gây quỹ cho CLB Tình nguyện Xanh.', audience: 'public', start: '2027-01-16', end: '2027-01-16', headcount: 1200,
      fundSource: 'fund', budget: 40000000, venueType: 'internal', venueName: 'Sân trung tâm', overnight: false, note: 'Cần điện 3 pha cho khu bếp.',
      status: 'approved', version: 2, createdAt: '2026-11-18', submittedAt: '2026-11-19T09:00', eventId: null,
      versions: [{ v: 1, at: '2026-11-19T09:00', by: 'p07', summary: 'Gửi lần đầu' }, { v: 2, at: '2026-11-24T20:15', by: 'p07', summary: 'Ngày 09/01/2027 → 16/01/2027' }],
      gates: [g('unit', 'p05', 'stale', { v: 1, at: '2026-11-19T15:00', by: 'p05' }), g('unit', 'p05', 'approved', { v: 2, at: '2026-11-25T08:10', by: 'p05' }), g('coord', 'p03', 'approved', { v: 2, at: '2026-11-26T09:00', by: 'p03' }), g('fund', 'p10', 'approved', { v: 2, at: '2026-11-27T10:00', by: 'p10' }), g('facility', 'p11', 'approved', { v: 2, at: '2026-11-27T14:30', by: 'p11' }), g('risk', 'p12', 'approved', { v: 2, at: '2026-11-30T09:00', by: 'p12' })] },
    // --- In review: S09 default record (stale gate + pending gates) ---
    { id: 'rq-10', code: 'YC-2026-031', name: 'Cắm trại kỹ năng cuối kỳ', unitId: 'u03', requesterId: 'p07', advisorId: 'p06',
      purpose: 'Trại kỹ năng hai ngày một đêm cho ban cán sự Đoàn: sơ cứu, dựng trại, làm việc nhóm.', audience: 'internal', start: '2027-01-23', end: '2027-01-24', headcount: 120,
      fundSource: 'fund', budget: 36000000, venueType: 'internal', venueName: 'Sân bóng rổ ngoài trời', overnight: true, note: 'Lều trại thuê ngoài, bảo vệ trực đêm.',
      status: 'in_review', version: 3, createdAt: '2026-11-25', submittedAt: '2026-11-26T08:00', eventId: null,
      versions: [{ v: 1, at: '2026-11-26T08:00', by: 'p07', summary: 'Gửi lần đầu' }, { v: 2, at: '2026-11-29T21:00', by: 'p07', summary: 'Sĩ số 90 → 120' }, { v: 3, at: '2026-12-04T19:30', by: 'p07', summary: 'Ngày 16–17/01/2027 → 23–24/01/2027; ngân sách 30.000.000 ₫ → 36.000.000 ₫' }],
      gates: [g('unit', 'p06', 'stale', { v: 2, at: '2026-11-30T08:00', by: 'p06' }), g('unit', 'p06', 'approved', { v: 3, at: '2026-12-05T08:00', by: 'p06' }), g('coord', 'p03', 'stale', { v: 2, at: '2026-12-01T09:00', by: 'p03' }), g('coord', 'p03', 'pending', { v: 3 }), g('fund', 'p10', 'pending', { v: 3 }), g('facility', 'p11', 'approved', { v: 3, at: '2026-12-05T10:00', by: 'p11' }), g('risk', 'p12', 'pending', { v: 3 })] },
    { id: 'rq-11', code: 'YC-2026-033', name: 'Tọa đàm Truyền thông số', unitId: 'u05', requesterId: 'p07', advisorId: 'p05',
      purpose: 'Tọa đàm với nhà báo và người làm nội dung về đạo đức truyền thông số.', audience: 'external_guests', start: '2027-02-20', end: '2027-02-20', headcount: 180,
      fundSource: 'fund', budget: 15000000, venueType: 'internal', venueName: 'Hội trường A', overnight: false, note: '',
      status: 'submitted', version: 1, createdAt: '2026-12-03', submittedAt: '2026-12-04T10:00', eventId: null,
      versions: [{ v: 1, at: '2026-12-04T10:00', by: 'p07', summary: 'Gửi lần đầu' }],
      gates: [g('unit', 'p05', 'pending', { v: 1 }), g('coord', 'p03', 'pending', { v: 1 }), g('fund', 'p10', 'pending', { v: 1 }), g('facility', 'p11', 'pending', { v: 1 }), g('risk', 'p12', 'pending', { v: 1 })] },
    { id: 'rq-12', code: 'YC-2026-034', name: 'Giao lưu bóng rổ với trường bạn', unitId: 'u04', requesterId: 'p13', advisorId: 'p06',
      purpose: 'Trận giao hữu và buổi tập chung với đội bóng rổ trường bạn.', audience: 'external_guests', start: '2027-02-27', end: '2027-02-27', headcount: 150,
      fundSource: 'self', budget: 0, venueType: 'internal', venueName: 'Sân bóng rổ ngoài trời', overnight: false, note: 'Hai đội tự túc nước uống.',
      status: 'submitted', version: 1, createdAt: '2026-12-05', submittedAt: '2026-12-05T16:00', eventId: null,
      versions: [{ v: 1, at: '2026-12-05T16:00', by: 'p13', summary: 'Gửi lần đầu' }],
      gates: [g('unit', 'p06', 'pending', { v: 1 }), g('coord', 'p03', 'pending', { v: 1 }), g('facility', 'p11', 'pending', { v: 1 }), g('risk', 'p12', 'pending', { v: 1 })] },
    { id: 'rq-13', code: 'YC-2026-035', name: 'Talkshow AI và nghề nghiệp', unitId: 'u01', requesterId: 'p08', advisorId: 'p05',
      purpose: 'Chia sẻ của cựu sinh viên về nghề nghiệp trong thời AI.', audience: 'internal', start: '2027-03-05', end: '2027-03-05', headcount: 200,
      fundSource: 'fund', budget: 12000000, venueType: 'internal', venueName: 'Hội trường A', overnight: false, note: 'Chưa chốt diễn giả.',
      status: 'draft', version: 0, createdAt: '2026-12-06', submittedAt: null, eventId: null, versions: [], gates: [] },
    { id: 'rq-14', code: 'YC-2026-027', name: 'Hội chợ đồ cũ gây quỹ', unitId: 'u05', requesterId: 'p07', advisorId: 'p05',
      purpose: 'Bán đồ cũ quyên góp, có trò chơi bốc thăm trúng thưởng thu phí.', audience: 'public', start: '2026-12-12', end: '2026-12-12', headcount: 500,
      fundSource: 'fund', budget: 20000000, venueType: 'internal', venueName: 'Sân trung tâm', overnight: false, note: '',
      status: 'rejected', version: 1, createdAt: '2026-11-15', submittedAt: '2026-11-16T09:00', eventId: null,
      versions: [{ v: 1, at: '2026-11-16T09:00', by: 'p07', summary: 'Gửi lần đầu' }],
      gates: [g('unit', 'p05', 'approved', { v: 1, at: '2026-11-16T14:00', by: 'p05' }), g('coord', 'p04', 'rejected', { v: 1, at: '2026-11-17T09:30', by: 'p04', reason: 'Bốc thăm trúng thưởng có thu phí là hình thức cá cược, không được duyệt theo quy định workspace. Bỏ phần này và gửi yêu cầu mới.' }), g('fund', 'p10', 'pending', { v: 1 }), g('facility', 'p11', 'pending', { v: 1 }), g('risk', 'p12', 'pending', { v: 1 })] },
    { id: 'rq-15', code: 'YC-2026-024', name: 'Đêm chiếu phim ngoài trời', unitId: 'u07', requesterId: 'p07', advisorId: 'p06',
      purpose: 'Chiếu phim ngắn của sinh viên tại sân trung tâm.', audience: 'internal', start: '2026-11-28', end: '2026-11-28', headcount: 300,
      fundSource: 'fund', budget: 8000000, venueType: 'internal', venueName: 'Sân trung tâm', overnight: false, note: '',
      status: 'cancelled', version: 1, createdAt: '2026-11-05', submittedAt: '2026-11-06T09:00', eventId: null, cancelledReason: 'Trùng lịch thi giữa kỳ, Ban Văn nghệ rút yêu cầu.',
      versions: [{ v: 1, at: '2026-11-06T09:00', by: 'p07', summary: 'Gửi lần đầu' }],
      gates: [g('unit', 'p06', 'approved', { v: 1, at: '2026-11-06T13:00', by: 'p06' }), g('coord', 'p03', 'pending', { v: 1 }), g('fund', 'p10', 'pending', { v: 1 }), g('facility', 'p11', 'pending', { v: 1 })] }
  ];

  // ---------------- Events (8, one per converted request) ----------------
  // allocation = hạn mức đã cấp. A closed_financial Event releases its unspent part (see fundSummary).
  var events = [
    { id: 'ev-01', code: 'EV-2026-011', name: 'Đêm nhạc Gió mùa đông', unitId: 'u07', requestId: 'rq-06', ownerId: 'p07', phase: 'ready', start: '2026-12-18T18:30', end: '2026-12-18T22:00', venue: 'Sân trung tâm', headcount: 800, fundSource: 'fund', allocation: 45000000, createdAt: '2026-10-28', templateId: 'tpl-01', modules: { league: false } },
    { id: 'ev-02', code: 'EV-2026-009', name: 'Ngày hội việc làm CNTT 2026', unitId: 'u01', requestId: 'rq-05', ownerId: 'p08', phase: 'live', start: '2026-12-07T08:00', end: '2026-12-08T17:00', venue: 'Nhà thi đấu đa năng', headcount: 1500, fundSource: 'fund', allocation: 120000000, createdAt: '2026-10-14', templateId: 'tpl-01', modules: { league: false } },
    { id: 'ev-03', code: 'EV-2026-012', name: 'Hội thao sinh viên mở rộng', unitId: 'u04', requestId: 'rq-07', ownerId: 'p13', phase: 'planning', start: '2027-01-10T07:30', end: '2027-01-12T17:00', venue: 'Nhà thi đấu đa năng', headcount: 600, fundSource: 'fund', allocation: 80000000, createdAt: '2026-11-06', templateId: null, modules: { league: true }, leagueQuota: { total: 3, used: 2 } },
    { id: 'ev-04', code: 'EV-2026-008', name: 'Chiến dịch Mùa đông ấm', unitId: 'u03', requestId: 'rq-04', ownerId: 'p07', phase: 'post_event', start: '2026-11-22T05:30', end: '2026-11-23T19:00', venue: 'Điểm trường Bản Mây', headcount: 60, fundSource: 'fund', allocation: 60000000, createdAt: '2026-10-14', templateId: null, modules: { league: false } },
    { id: 'ev-05', code: 'EV-2026-006', name: 'Hội thảo Khởi nghiệp xanh', unitId: 'u02', requestId: 'rq-03', ownerId: 'p08', phase: 'closed_operational', start: '2026-11-15T08:00', end: '2026-11-15T11:30', venue: 'Hội trường A', headcount: 220, fundSource: 'fund', allocation: 30000000, createdAt: '2026-10-05', templateId: 'tpl-02', modules: { league: false },
      closing: { status: 'confirmed', actualHeadcount: 236, submittedBy: 'p08', submittedAt: '2026-11-17T10:00', confirmedBy: 'p03', confirmedAt: '2026-11-18T09:00', note: 'Đủ diễn giả, quay lại video cho thư viện.' } },
    { id: 'ev-06', code: 'EV-2026-002', name: 'Tuần lễ chào tân sinh viên', unitId: 'u03', requestId: 'rq-01', ownerId: 'p07', phase: 'closed_financial', start: '2026-09-05T07:00', end: '2026-09-09T21:00', venue: 'Sân trung tâm', headcount: 2400, fundSource: 'fund', allocation: 150000000, createdAt: '2026-08-24', templateId: 'tpl-01', modules: { league: false },
      closing: { status: 'confirmed', actualHeadcount: 2310, submittedBy: 'p07', submittedAt: '2026-09-12T10:00', confirmedBy: 'p03', confirmedAt: '2026-09-13T09:00', note: '', financialClosedBy: 'p10', financialClosedAt: '2026-09-30T16:00' } },
    { id: 'ev-07', code: 'EV-2026-004', name: 'Workshop nhiếp ảnh đường phố', unitId: 'u08', requestId: 'rq-02', ownerId: 'p08', phase: 'closed_financial', start: '2026-10-10T07:00', end: '2026-10-10T11:00', venue: 'Phố đi bộ trung tâm', headcount: 40, fundSource: 'self', allocation: 0, createdAt: '2026-09-17', templateId: null, modules: { league: false },
      closing: { status: 'confirmed', actualHeadcount: null, submittedBy: 'p08', submittedAt: '2026-10-11T10:00', confirmedBy: 'p04', confirmedAt: '2026-10-12T09:00', note: 'Chưa điểm danh, không có số thực tế.', financialClosedBy: 'p10', financialClosedAt: '2026-10-15T10:00' } },
    { id: 'ev-08', code: 'EV-2026-013', name: 'Cuộc thi Lập trình Thiên Hà Code', unitId: 'u01', requestId: 'rq-08', ownerId: 'p08', phase: 'planning', start: '2027-03-15T08:00', end: '2027-03-15T17:00', venue: 'Phòng hội thảo B204', headcount: 300, fundSource: 'fund', allocation: 50000000, createdAt: '2026-11-25', templateId: 'tpl-02', modules: { league: false } }
  ];

  // Event members + module permissions (S17). perms values: true/false, landing & league: manage|view|none.
  function perms(p) { return p; }
  var OWNER_PERMS = perms({ members: true, tasks: true, milestones: true, files: true, schedule: true, finance_view: true, finance_manage: false, landing: 'manage', league: 'manage' });
  var MEMBER_PERMS = perms({ members: false, tasks: true, milestones: true, files: true, schedule: true, finance_view: false, finance_manage: false, landing: 'none', league: 'view' });
  var eventMembers = [
    { eventId: 'ev-01', personId: 'p07', role: 'owner', perms: OWNER_PERMS, invite: 'accepted' },
    { eventId: 'ev-01', personId: 'p09', role: 'member', perms: MEMBER_PERMS, invite: 'accepted' },
    { eventId: 'ev-01', personId: 'p13', role: 'member', perms: perms({ members: false, tasks: true, milestones: false, files: true, schedule: true, finance_view: false, finance_manage: false, landing: 'view', league: 'none' }), invite: 'pending' },
    { eventId: 'ev-02', personId: 'p08', role: 'owner', perms: OWNER_PERMS, invite: 'accepted' },
    { eventId: 'ev-02', personId: 'p09', role: 'member', perms: MEMBER_PERMS, invite: 'accepted' },
    { eventId: 'ev-03', personId: 'p13', role: 'owner', perms: OWNER_PERMS, invite: 'accepted' },
    { eventId: 'ev-03', personId: 'p09', role: 'member', perms: perms({ members: false, tasks: true, milestones: true, files: true, schedule: true, finance_view: false, finance_manage: false, landing: 'none', league: 'manage' }), invite: 'accepted' },
    { eventId: 'ev-04', personId: 'p07', role: 'owner', perms: OWNER_PERMS, invite: 'accepted' },
    { eventId: 'ev-04', personId: 'p09', role: 'member', perms: MEMBER_PERMS, invite: 'accepted' },
    { eventId: 'ev-05', personId: 'p08', role: 'owner', perms: OWNER_PERMS, invite: 'accepted' },
    { eventId: 'ev-06', personId: 'p07', role: 'owner', perms: OWNER_PERMS, invite: 'accepted' },
    { eventId: 'ev-07', personId: 'p08', role: 'owner', perms: OWNER_PERMS, invite: 'accepted' },
    { eventId: 'ev-08', personId: 'p08', role: 'owner', perms: OWNER_PERMS, invite: 'accepted' },
    { eventId: 'ev-08', personId: 'p07', role: 'member', perms: MEMBER_PERMS, invite: 'revoked' }
  ];

  // ---------------- Milestones, tasks ----------------
  var milestones = [
    { id: 'ms-01', eventId: 'ev-01', name: 'Chốt line-up nghệ sĩ', due: '2026-12-05' },
    { id: 'ms-02', eventId: 'ev-01', name: 'Tổng duyệt sân khấu', due: '2026-12-17' },
    { id: 'ms-03', eventId: 'ev-02', name: 'Chốt danh sách doanh nghiệp', due: '2026-11-25' },
    { id: 'ms-04', eventId: 'ev-02', name: 'Dựng gian hàng', due: '2026-12-06' },
    { id: 'ms-05', eventId: 'ev-03', name: 'Mở đăng ký đội', due: '2026-12-15' },
    { id: 'ms-06', eventId: 'ev-03', name: 'Bốc thăm chia bảng', due: '2027-01-03' },
    { id: 'ms-07', eventId: 'ev-04', name: 'Báo cáo quyên góp', due: '2026-12-10' },
    { id: 'ms-08', eventId: 'ev-08', name: 'Mở vòng loại trực tuyến', due: '2027-02-01' },
    { id: 'ms-09', eventId: 'ev-08', name: 'Chọn đề chung kết', due: null }
  ];
  var tasks = [
    { id: 't-01', eventId: 'ev-01', name: 'Ký hợp đồng âm thanh ánh sáng', assigneeId: 'p07', due: '2026-12-08', status: 'doing', milestoneId: 'ms-02', required: true },
    { id: 't-02', eventId: 'ev-01', name: 'Thiết kế poster và banner', assigneeId: 'p09', due: '2026-12-06', status: 'doing', milestoneId: 'ms-01', required: false },
    { id: 't-03', eventId: 'ev-01', name: 'Gửi kế hoạch an ninh cho bảo vệ', assigneeId: 'p07', due: '2026-12-11', status: 'todo', milestoneId: 'ms-02', required: true },
    { id: 't-04', eventId: 'ev-01', name: 'Lập danh sách tình nguyện viên', assigneeId: 'p09', due: '2026-12-10', status: 'todo', milestoneId: null, required: false },
    { id: 't-05', eventId: 'ev-01', name: 'Chốt line-up nghệ sĩ', assigneeId: 'p07', due: '2026-12-05', status: 'done', milestoneId: 'ms-01', required: true },
    { id: 't-06', eventId: 'ev-02', name: 'Điều phối check-in doanh nghiệp', assigneeId: 'p08', due: '2026-12-07', status: 'doing', milestoneId: 'ms-04', required: true },
    { id: 't-07', eventId: 'ev-02', name: 'Chuẩn bị quà tặng doanh nghiệp', assigneeId: 'p09', due: '2026-12-07', status: 'todo', milestoneId: 'ms-04', required: false },
    { id: 't-08', eventId: 'ev-02', name: 'Tổng hợp phản hồi sinh viên', assigneeId: 'p08', due: '2026-12-12', status: 'todo', milestoneId: null, required: true },
    { id: 't-09', eventId: 'ev-02', name: 'Dựng sơ đồ gian hàng', assigneeId: 'p09', due: '2026-12-04', status: 'done', milestoneId: 'ms-04', required: true },
    { id: 't-10', eventId: 'ev-03', name: 'Mở form đăng ký đội', assigneeId: 'p13', due: '2026-12-15', status: 'todo', milestoneId: 'ms-05', required: true },
    { id: 't-11', eventId: 'ev-03', name: 'Liên hệ trọng tài', assigneeId: 'p09', due: '2026-12-20', status: 'todo', milestoneId: null, required: false },
    { id: 't-12', eventId: 'ev-04', name: 'Nộp ảnh và báo cáo quyên góp', assigneeId: 'p07', due: '2026-12-10', status: 'doing', milestoneId: 'ms-07', required: true },
    { id: 't-13', eventId: 'ev-04', name: 'Gửi thư cảm ơn nhà hảo tâm', assigneeId: 'p09', due: '2026-12-05', status: 'todo', milestoneId: 'ms-07', required: false },
    { id: 't-14', eventId: 'ev-04', name: 'Hoàn trả xe và dụng cụ', assigneeId: 'p07', due: '2026-11-25', status: 'done', milestoneId: null, required: true },
    { id: 't-15', eventId: 'ev-08', name: 'Soạn thể lệ cuộc thi', assigneeId: 'p08', due: '2026-12-09', status: 'doing', milestoneId: 'ms-08', required: true },
    { id: 't-16', eventId: 'ev-08', name: 'Mời ban giám khảo', assigneeId: 'p08', due: '2026-12-20', status: 'todo', milestoneId: 'ms-09', required: true },
    { id: 't-17', eventId: 'ev-08', name: 'Đặt hosting cho vòng loại', assigneeId: null, due: '2027-01-10', status: 'todo', milestoneId: 'ms-08', required: false },
    { id: 't-18', eventId: 'ev-05', name: 'Gửi video cho thư viện', assigneeId: 'p08', due: '2026-11-25', status: 'done', milestoneId: null, required: true }
  ];

  // ---------------- Fund, allocation changes, expenses ----------------
  var fund = {
    id: 'fund-2026', academicYear: '2026–2027', currency: 'VND', status: 'open',
    // Bảng cấp quỹ (S20). granted = sum of amount.
    adjustments: [
      { id: 'fa-01', at: '2026-09-01T09:00', amount: 700000000, reason: 'Cấp quỹ sự kiện năm học 2026–2027 theo quyết định của Ban giám hiệu', by: 'p02' },
      { id: 'fa-02', at: '2026-11-20T14:00', amount: 200000000, reason: 'Bổ sung từ quỹ hoạt động phong trào học kỳ 1', by: 'p10' },
      { id: 'fa-03', at: '2026-11-28T10:30', amount: -50000000, reason: 'Điều chuyển sang quỹ học bổng khẩn cấp', by: 'p10' }
    ],
    // Event limit changes after grant (S14/S20, FR-26). Event.allocation already holds the current value.
    allocationChanges: [
      { id: 'ac-01', eventId: 'ev-02', at: '2026-12-01T09:00', from: 100000000, to: 120000000, reason: 'Thêm 20 gian hàng doanh nghiệp đăng ký muộn', by: 'p10' }
    ]
  };
  var expenses = [
    { id: 'ex-01', eventId: 'ev-01', category: 'Âm thanh, ánh sáng (đặt cọc)', amount: 12000000, status: 'recorded', by: 'p10', at: '2026-11-30T10:00', vendorId: 'vd-01', purchaseId: 'pr-01' },
    { id: 'ex-02', eventId: 'ev-01', category: 'In poster, banner', amount: 3500000, status: 'recorded', by: 'p10', at: '2026-12-02T15:00', vendorId: 'vd-02' },
    { id: 'ex-03', eventId: 'ev-01', category: 'Trang trí sân khấu', amount: 4000000, status: 'draft', by: 'p10', at: '2026-12-06T09:00' },
    { id: 'ex-04', eventId: 'ev-02', category: 'Thuê khung gian hàng', amount: 35000000, status: 'recorded', by: 'p10', at: '2026-11-28T10:00', vendorId: 'vd-05' },
    { id: 'ex-05', eventId: 'ev-02', category: 'Tiệc nhẹ cho doanh nghiệp', amount: 18000000, status: 'recorded', by: 'p10', at: '2026-12-03T11:00', vendorId: 'vd-03' },
    { id: 'ex-06', eventId: 'ev-02', category: 'In ấn tài liệu', amount: 6200000, status: 'recorded', by: 'p10', at: '2026-12-04T16:00', vendorId: 'vd-02' },
    { id: 'ex-07', eventId: 'ev-02', category: 'In ấn tài liệu (nhập trùng)', amount: 2000000, status: 'void', by: 'p10', at: '2026-12-04T16:05', voidReason: 'Nhập trùng dòng ex-06' },
    { id: 'ex-08', eventId: 'ev-02', category: 'Quà tặng doanh nghiệp', amount: 5000000, status: 'draft', by: 'p10', at: '2026-12-06T17:00' },
    { id: 'ex-09', eventId: 'ev-03', category: 'Đặt cọc thuê trọng tài', amount: 8000000, status: 'recorded', by: 'p10', at: '2026-11-20T10:00' },
    { id: 'ex-10', eventId: 'ev-04', category: 'Áo ấm quà tặng', amount: 25000000, status: 'recorded', by: 'p10', at: '2026-11-18T10:00' },
    { id: 'ex-11', eventId: 'ev-04', category: 'Thuê xe di chuyển', amount: 9800000, status: 'recorded', by: 'p10', at: '2026-11-24T09:00', vendorId: 'vd-04' },
    { id: 'ex-12', eventId: 'ev-04', category: 'Ăn trưa tình nguyện viên', amount: 3000000, status: 'draft', by: 'p10', at: '2026-11-25T09:00' },
    { id: 'ex-13', eventId: 'ev-05', category: 'Thù lao diễn giả', amount: 21500000, status: 'recorded', by: 'p10', at: '2026-11-16T10:00' },
    { id: 'ex-14', eventId: 'ev-05', category: 'Nước uống', amount: 1200000, status: 'draft', by: 'p10', at: '2026-11-16T11:00' },
    { id: 'ex-15', eventId: 'ev-06', category: 'Sân khấu, âm thanh đêm chào mừng', amount: 98000000, status: 'recorded', by: 'p10', at: '2026-09-10T10:00', vendorId: 'vd-01' },
    { id: 'ex-16', eventId: 'ev-06', category: 'Áo đồng phục tình nguyện viên', amount: 44500000, status: 'recorded', by: 'p10', at: '2026-09-11T10:00' },
    { id: 'ex-17', eventId: 'ev-06', category: 'Nước uống (hủy)', amount: 1000000, status: 'void', by: 'p10', at: '2026-09-11T11:00', voidReason: 'Nhà tài trợ cung cấp' }
  ];

  // ---------------- Venues, bookings, vendors, purchases (P1) ----------------
  var venues = [
    { id: 'vn-01', name: 'Hội trường A', kind: 'hall', capacity: 500, status: 'active', note: 'Có máy chiếu, 4 micro không dây.' },
    { id: 'vn-02', name: 'Phòng hội thảo B204', kind: 'room', capacity: 80, status: 'active', note: '' },
    { id: 'vn-03', name: 'Sân trung tâm', kind: 'court', capacity: 2000, status: 'active', note: 'Điện 3 pha tại cột C2.' },
    { id: 'vn-04', name: 'Nhà thi đấu đa năng', kind: 'hall', capacity: 1200, status: 'active', note: '' },
    { id: 'vn-05', name: 'Sân bóng rổ ngoài trời', kind: 'court', capacity: 300, status: 'active', note: 'Không có mái che.' },
    { id: 'vn-06', name: 'Phòng 305 nhà C', kind: 'room', capacity: 40, status: 'inactive', note: 'Sửa chữa đến 31/01/2027.' }
  ];
  var bookings = [
    { id: 'bk-01', venueId: 'vn-03', eventId: 'ev-01', start: '2026-12-18T14:00', end: '2026-12-18T23:00', status: 'confirmed', by: 'p11' },
    { id: 'bk-02', venueId: 'vn-04', eventId: 'ev-02', start: '2026-12-07T06:00', end: '2026-12-08T19:00', status: 'confirmed', by: 'p11' },
    { id: 'bk-03', venueId: 'vn-04', eventId: 'ev-03', start: '2027-01-10T06:30', end: '2027-01-12T18:00', status: 'confirmed', by: 'p11' },
    { id: 'bk-04', venueId: 'vn-02', eventId: 'ev-08', start: '2027-03-15T07:00', end: '2027-03-15T18:00', status: 'draft', by: 'p08' },
    { id: 'bk-05', venueId: 'vn-03', eventId: 'ev-01', start: '2026-12-17T18:00', end: '2026-12-17T22:00', status: 'rejected', by: 'p11', reason: 'Trùng lịch tổng duyệt của khoa Kinh tế, đề nghị dời sang 16/12.' }
  ];
  var vendors = [
    { id: 'vd-01', name: 'Âm thanh ánh sáng Ánh Dương', service: 'Âm thanh, ánh sáng, sân khấu', contact: 'Trương Văn Dũng', phone: '0912 000 101', email: 'lienhe@anhduong-vidu.vn', status: 'active' },
    { id: 'vd-02', name: 'In ấn Nhanh Việt', service: 'In ấn', contact: 'Lưu Thị Hạnh', phone: '0912 000 202', email: 'in@nhanhviet-vidu.vn', status: 'active' },
    { id: 'vd-03', name: 'Suất ăn Bếp Xanh', service: 'Ăn uống', contact: 'Kiều Minh Tâm', phone: '0912 000 303', email: 'datmon@bepxanh-vidu.vn', status: 'active' },
    { id: 'vd-04', name: 'Vận chuyển An Phát', service: 'Xe đưa đón', contact: 'Đinh Công Phát', phone: '0912 000 404', email: 'xe@anphat-vidu.vn', status: 'inactive' },
    { id: 'vd-05', name: 'Lều trại Gió Núi', service: 'Lều, khung gian hàng', contact: 'Tạ Quốc Huy', phone: '0912 000 505', email: 'thue@gionui-vidu.vn', status: 'active' }
  ];
  var purchases = [
    { id: 'pr-01', eventId: 'ev-01', item: 'Thuê dàn âm thanh ánh sáng', qty: 1, unit: 'gói', vendorId: 'vd-01', estimate: 24000000, quoteFile: 'bao-gia-anh-duong.pdf', status: 'approved', by: 'p07', at: '2026-11-25T10:00', expenseId: 'ex-01' },
    { id: 'pr-02', eventId: 'ev-01', item: 'Hoa trang trí sân khấu', qty: 20, unit: 'lẵng', vendorId: null, estimate: 4000000, quoteFile: null, status: 'submitted', by: 'p09', at: '2026-12-05T09:00' },
    { id: 'pr-03', eventId: 'ev-03', item: 'Bóng thi đấu', qty: 12, unit: 'quả', vendorId: null, estimate: 7200000, quoteFile: 'bao-gia-bong.pdf', status: 'approved', by: 'p13', at: '2026-11-28T09:00' },
    { id: 'pr-04', eventId: 'ev-04', item: 'Thuê thêm xe 16 chỗ', qty: 1, unit: 'chuyến', vendorId: 'vd-04', estimate: 5000000, quoteFile: null, status: 'rejected', by: 'p07', at: '2026-11-15T09:00', reason: 'Đã có xe trường.' },
    { id: 'pr-05', eventId: 'ev-02', item: 'Băng rôn chỉ dẫn', qty: 10, unit: 'chiếc', vendorId: 'vd-02', estimate: 1500000, quoteFile: null, status: 'draft', by: 'p09', at: '2026-12-06T10:00' }
  ];

  // ---------------- Files, notes, landing, league, templates, AI, shares ----------------
  var files = [
    { id: 'f-01', eventId: 'ev-01', name: 'ke-hoach-dem-nhac.pdf', size: '1,2 MB', by: 'p07', at: '2026-11-02T10:00', internal: true },
    { id: 'f-02', eventId: 'ev-01', name: 'poster-gio-mua-dong.png', size: '3,4 MB', by: 'p09', at: '2026-12-04T15:00', internal: false },
    { id: 'f-03', eventId: 'ev-01', name: 'hop-dong-anh-duong.pdf', size: '620 KB', by: 'p07', at: '2026-11-30T09:00', internal: true },
    { id: 'f-04', eventId: 'ev-02', name: 'so-do-gian-hang.pdf', size: '2,1 MB', by: 'p09', at: '2026-12-04T10:00', internal: false },
    { id: 'f-05', eventId: 'ev-02', name: 'danh-sach-doanh-nghiep.xlsx', size: '84 KB', by: 'p08', at: '2026-11-26T10:00', internal: true }
  ];
  var notes = [
    { id: 'n-01', eventId: 'ev-01', title: 'Ghi chú họp ban tổ chức 01/12', body: 'Chốt thứ tự tiết mục; cần thêm 2 máy phát dự phòng.', by: 'p07', at: '2026-12-01T20:00' },
    { id: 'n-02', eventId: 'ev-01', title: 'Liên hệ nghệ sĩ khách mời', body: 'Đã gửi lịch tổng duyệt, chờ xác nhận.', by: 'p09', at: '2026-12-03T09:00' },
    { id: 'n-03', eventId: 'ev-02', title: 'Bài học từ năm trước', body: 'Khu phỏng vấn nhanh cần vách ngăn.', by: 'p08', at: '2026-11-20T10:00' }
  ];
  var landingVersions = [
    { id: 'lp-01-v1', eventId: 'ev-01', v: 1, title: 'Đêm nhạc Gió mùa đông', status: 'superseded', by: 'p07', at: '2026-11-20T10:00', reviewedBy: 'p03', publishedAt: '2026-11-21T09:00' },
    { id: 'lp-01-v2', eventId: 'ev-01', v: 2, title: 'Đêm nhạc Gió mùa đông 2026', status: 'published', by: 'p07', at: '2026-11-28T10:00', reviewedBy: 'p03', publishedAt: '2026-11-29T09:00' },
    { id: 'lp-01-v3', eventId: 'ev-01', v: 3, title: 'Đêm nhạc Gió mùa đông 2026: line-up chính thức', status: 'pending', by: 'p07', at: '2026-12-06T21:00' }
  ];
  var leagues = [
    { id: 'lg-01', eventId: 'ev-03', name: 'Giải bóng rổ nam liên khoa', sport: 'Bóng rổ', status: 'not_started', teams: 8, createdBy: 'p13' },
    { id: 'lg-02', eventId: 'ev-03', name: 'Giải cầu lông đôi nam nữ', sport: 'Cầu lông', status: 'not_started', teams: 16, createdBy: 'p09' }
  ];
  var templates = [
    { id: 'tpl-01', name: 'Sự kiện ngoài trời quy mô lớn', status: 'active', items: ['Xin phép an ninh', 'Phương án mưa', 'Tủ thuốc y tế', 'Kiểm tra điện'], milestones: ['Chốt kế hoạch', 'Tổng duyệt'], updatedAt: '2026-09-01', by: 'p02' },
    { id: 'tpl-02', name: 'Hội thảo trong hội trường', status: 'active', items: ['Mời diễn giả', 'Đặt hội trường', 'Gửi thư mời'], milestones: ['Chốt diễn giả'], updatedAt: '2026-09-05', by: 'p02' },
    { id: 'tpl-03', name: 'Hoạt động tình nguyện cũ', status: 'inactive', items: ['Mua bảo hiểm'], milestones: [], updatedAt: '2026-08-20', by: 'p02' }
  ];
  var aiProposals = [
    { id: 'ap-01', eventId: 'ev-01', title: 'Kế hoạch đêm nhạc 800 khách', savedBy: 'p07', savedAt: '2026-11-02T22:00', drift: true, driftReason: 'Hạn mức đổi sau lần lưu gần nhất' }
  ];
  var knowledgeDocs = [
    { id: 'kd-01', name: 'Quy trình tổ chức sự kiện ngoài trời.pdf', by: 'p02', status: 'ready', at: '2026-09-10' },
    { id: 'kd-02', name: 'Quy định sử dụng hội trường.docx', by: 'p11', status: 'pending', at: '2026-12-06' },
    { id: 'kd-03', name: 'Mẫu báo cáo quyết toán (bản quét).pdf', by: 'p10', status: 'error', at: '2026-11-30', error: 'Không đọc được nội dung bản quét' }
  ];
  var shares = [
    { id: 'sh-01', eventId: 'ev-01', item: 'landing', itemLabel: 'Landing đã publish (bản 2)', guestEmail: 'an.phan@doitac-vidu.vn', expiresAt: '2026-12-31', status: 'active', comments: true, by: 'p07', at: '2026-12-01' },
    { id: 'sh-02', eventId: 'ev-01', item: 'file', itemLabel: 'poster-gio-mua-dong.png', guestEmail: 'an.phan@doitac-vidu.vn', expiresAt: '2026-12-05', status: 'expired', comments: false, by: 'p07', at: '2026-11-25' },
    { id: 'sh-03', eventId: 'ev-01', item: 'milestones', itemLabel: 'Tiến độ milestone', guestEmail: 'bao.chi@vidu-media.vn', expiresAt: '2026-12-20', status: 'revoked', comments: false, by: 'p07', at: '2026-11-28' }
  ];
  var notifications = [
    { id: 'nt-01', at: '2026-12-07T08:10', text: 'Yêu cầu "Cắm trại kỹ năng cuối kỳ" có phiên bản 3, cần duyệt lại cổng Điều phối.', href: 's09-request-detail.html?id=rq-10', unread: true },
    { id: 'nt-02', at: '2026-12-06T21:00', text: 'Landing "Đêm nhạc Gió mùa đông" bản 3 đang chờ duyệt.', href: 's18-event-landing.html?event=ev-01', unread: true },
    { id: 'nt-03', at: '2026-12-05T16:00', text: 'Yêu cầu "Giao lưu bóng rổ với trường bạn" vừa được gửi.', href: 's09-request-detail.html?id=rq-12', unread: false }
  ];

  // ---------------- Audit (append-only) ----------------
  var audit = [
    { id: 'au-01', at: '2026-12-06T17:00', actorId: 'p10', action: 'expense.create', target: 'ev-02', version: null, detail: 'Tạo expense nháp 5.000.000 ₫', money: true },
    { id: 'au-02', at: '2026-12-05T10:00', actorId: 'p11', action: 'gate.approve', target: 'rq-10', version: 3, detail: 'Duyệt cổng Cơ sở' },
    { id: 'au-03', at: '2026-12-05T08:00', actorId: 'p06', action: 'gate.approve', target: 'rq-10', version: 3, detail: 'Duyệt cổng Đơn vị' },
    { id: 'au-04', at: '2026-12-04T19:30', actorId: 'p07', action: 'request.resubmit', target: 'rq-10', version: 3, detail: 'Gửi phiên bản 3; cổng Đơn vị, Điều phối của bản 2 hết hiệu lực' },
    { id: 'au-05', at: '2026-12-04T16:05', actorId: 'p10', action: 'expense.void', target: 'ev-02', version: null, detail: 'Void 2.000.000 ₫', reason: 'Nhập trùng dòng ex-06', money: true },
    { id: 'au-06', at: '2026-12-01T09:00', actorId: 'p10', action: 'allocation.change', target: 'ev-02', version: null, detail: 'Hạn mức 100.000.000 ₫ → 120.000.000 ₫', reason: 'Thêm 20 gian hàng doanh nghiệp đăng ký muộn', money: true },
    { id: 'au-07', at: '2026-11-30T12:00', actorId: 'p02', action: 'unit.advisor_change', target: 'u06', version: null, detail: 'Gỡ Advisor Hoàng Văn Nam khỏi CLB Tình nguyện Xanh' },
    { id: 'au-08', at: '2026-11-29T09:00', actorId: 'p03', action: 'landing.publish', target: 'ev-01', version: 2, detail: 'Publish landing bản 2' },
    { id: 'au-09', at: '2026-11-28T10:30', actorId: 'p10', action: 'fund.adjust', target: 'fund-2026', version: null, detail: 'Giảm quỹ 50.000.000 ₫', reason: 'Điều chuyển sang quỹ học bổng khẩn cấp', money: true },
    { id: 'au-10', at: '2026-11-25T09:30', actorId: 'p03', action: 'event.grant', target: 'rq-08', version: 1, detail: 'Cấp Event EV-2026-013, hạn mức 50.000.000 ₫', money: true },
    { id: 'au-11', at: '2026-11-20T14:00', actorId: 'p10', action: 'fund.adjust', target: 'fund-2026', version: null, detail: 'Cấp thêm 200.000.000 ₫', reason: 'Bổ sung từ quỹ hoạt động phong trào học kỳ 1', money: true },
    { id: 'au-12', at: '2026-11-18T09:00', actorId: 'p03', action: 'event.close_operational', target: 'ev-05', version: null, detail: 'Xác nhận đóng vận hành' },
    { id: 'au-13', at: '2026-11-17T09:30', actorId: 'p04', action: 'gate.reject', target: 'rq-14', version: 1, detail: 'Từ chối cổng Điều phối', reason: 'Bốc thăm trúng thưởng có thu phí là hình thức cá cược.' },
    { id: 'au-14', at: '2026-11-01T08:00', actorId: 'p02', action: 'unit.deactivate', target: 'u08', version: null, detail: 'Chuyển CLB Nhiếp ảnh sang Inactive' },
    { id: 'au-15', at: '2026-10-02T10:00', actorId: 'p02', action: 'member.revoke', target: 'p-old', version: null, detail: 'Thu hồi quyền của một cộng tác viên; 1 yêu cầu chuyển cho Lê Quang Vinh' }
  ];
  var auditActions = {
    'request.submit': 'Gửi yêu cầu', 'request.resubmit': 'Gửi phiên bản mới', 'request.cancel': 'Rút yêu cầu',
    'gate.approve': 'Duyệt cổng', 'gate.reject': 'Từ chối cổng', 'event.grant': 'Cấp Event',
    'allocation.change': 'Đổi hạn mức', 'fund.adjust': 'Điều chỉnh quỹ', 'expense.create': 'Ghi expense', 'expense.void': 'Void expense',
    'landing.publish': 'Publish landing', 'member.revoke': 'Thu hồi quyền', 'unit.advisor_change': 'Đổi Advisor',
    'unit.deactivate': 'Ngừng đơn vị', 'event.close_operational': 'Đóng vận hành', 'event.close_financial': 'Đóng tài chính'
  };

  // =====================================================================
  // Helpers
  // =====================================================================
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function sum(list, fn) { return list.reduce(function (a, x) { return a + fn(x); }, 0); }

  function fmtMoney(n) {
    if (n === null || n === undefined || isNaN(n)) return '—';
    var s = Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (n < 0 ? '−' : '') + s + ' ₫';
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtDate(iso, opts) {
    if (!iso) return (opts && opts.empty) || 'Chưa có ngày';
    var d = iso.slice(0, 10).split('-');
    var out = d[2] + '/' + d[1] + '/' + d[0];
    if (opts && opts.time && iso.length > 10) out += ' ' + iso.slice(11, 16);
    return out;
  }
  function fmtDateTime(iso) { return fmtDate(iso, { time: true }); }
  function fmtRange(a, b) {
    if (!a) return 'Chưa có ngày';
    if (!b || a.slice(0, 10) === b.slice(0, 10)) return fmtDate(a);
    return fmtDate(a) + ' – ' + fmtDate(b);
  }
  function daysBetween(a, b) { return Math.round((Date.parse(b.slice(0, 10)) - Date.parse(a.slice(0, 10))) / 86400000); }
  function daysFromToday(iso) { return iso ? daysBetween(TODAY, iso) : null; }
  function escapeHtml(s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function badge(kind, key, extraClass) {
    var m = status[kind] && status[kind][key];
    if (!m) return '<span class="badge badge--neutral">' + escapeHtml(key) + '</span>';
    return '<span class="badge badge--' + m.tone + (extraClass ? ' ' + extraClass : '') + '">' + escapeHtml(m.label) + '</span>';
  }
  function initials(name) { var p = name.trim().split(/\s+/); return (p.length > 1 ? p[p.length - 2][0] + p[p.length - 1][0] : p[0].slice(0, 2)).toUpperCase(); }
  function avatar(personId, size) {
    var p = byId(people, personId);
    if (!p) return '<span class="avatar' + (size ? ' avatar--' + size : '') + ' avatar--t1" title="Chưa gán">?</span>';
    return '<span class="avatar avatar--t' + p.tone + (size ? ' avatar--' + size : '') + '" title="' + escapeHtml(p.name) + '">' + initials(p.name) + '</span>';
  }
  function personChip(personId, opts) {
    var p = byId(people, personId);
    if (!p) return '<span class="muted">Chưa gán</span>';
    return '<span class="person">' + avatar(personId, 'sm') + '<span class="person__name">' + escapeHtml(p.name) + '</span>' + (opts && opts.sub ? '<span class="person__sub">' + escapeHtml(opts.sub) + '</span>' : '') + '</span>';
  }

  // ---- Current role / user (role persisted by shell.js in localStorage) ----
  function currentRole() {
    var r = (document.body && document.body.dataset.role) || localStorage.getItem('demo.role') || 'coordinator';
    return byId(roles, r) ? r : 'coordinator';
  }
  function currentUser() { return byId(people, byId(roles, currentRole()).userId); }
  function can(cap, role) { var r = role || currentRole(); return (caps[cap] || []).indexOf(r) !== -1; }

  // ---- Money and fund (PRD FR-19, FR-25, UR-10) ----
  function eventFinance(evOrId) {
    var ev = typeof evOrId === 'string' ? byId(events, evOrId) : evOrId;
    var ex = expenses.filter(function (x) { return x.eventId === ev.id; });
    var recorded = sum(ex.filter(function (x) { return x.status === 'recorded'; }), function (x) { return x.amount; });
    var draft = sum(ex.filter(function (x) { return x.status === 'draft'; }), function (x) { return x.amount; });
    return { budget: ev.allocation, expense: recorded, available: ev.allocation - recorded, draft: draft, draftCount: ex.filter(function (x) { return x.status === 'draft'; }).length };
  }
  // Effective limit: a financially closed Event only keeps what it actually spent; the unspent part returns to the fund.
  function effectiveAllocation(ev) { return ev.phase === 'closed_financial' ? eventFinance(ev).expense : ev.allocation; }
  function fundSummary() {
    var granted = sum(fund.adjustments, function (a) { return a.amount; });
    var fundEvents = events.filter(function (e) { return e.fundSource === 'fund'; });
    var allocated = sum(fundEvents, effectiveAllocation);
    var spent = sum(fundEvents, function (e) { return eventFinance(e).expense; });
    return { granted: granted, allocated: allocated, spent: spent, remaining: granted - allocated };
  }
  function planSummary() {
    var used = events.length;
    return { quota: plan.eventQuota, used: used, remaining: plan.eventQuota - used, expiresInDays: daysFromToday(plan.expiresAt) };
  }

  // ---- Request helpers ----
  var GATE_ORDER = ['unit', 'coord', 'fund', 'facility', 'risk'];
  // Live gates = the newest row per gate key (older stale rows are history).
  function liveGates(rq) {
    var seen = {}, out = [];
    for (var i = rq.gates.length - 1; i >= 0; i--) { var gt = rq.gates[i]; if (!seen[gt.key]) { seen[gt.key] = 1; out.push(gt); } }
    return out.sort(function (a, b) { return GATE_ORDER.indexOf(a.key) - GATE_ORDER.indexOf(b.key); });
  }
  function pendingGates(rq) {
    if (rq.status !== 'submitted' && rq.status !== 'in_review') return [];
    return liveGates(rq).filter(function (gt) { return gt.state === 'pending' || gt.state === 'blocked'; });
  }
  function requiredGateKeys(rq) {
    var keys = ['unit', 'coord'];
    if (rq.fundSource === 'fund' && rq.budget > 0) keys.push('fund');
    if (rq.venueType === 'internal') keys.push('facility');
    if (workspace.policy.riskGate && (rq.overnight || rq.audience !== 'internal')) keys.push('risk');
    return keys;
  }
  // Can this user decide this gate? Coordinator gate: any coordinator or admin. Self-approval forbidden by policy.
  function canDecideGate(rq, gate, role) {
    var r = role || currentRole(), u = byId(people, byId(roles, r).userId);
    if (gate.state !== 'pending') return false;
    if (!workspace.policy.selfApproval && rq.requesterId === u.id) return false;
    if (gate.key === 'coord') return can('gate.coord', r);
    return gate.assigneeId === u.id;
  }
  // S07: Finance Officer and Workspace Admin see every budget; the author sees their own.
  function requestBudgetVisible(rq, role) {
    var r = role || currentRole();
    return r === 'finance' || r === 'admin' || byId(roles, r).userId === rq.requesterId;
  }
  function visibleRequests(role) {
    var r = role || currentRole(), uid = byId(roles, r).userId, u = byId(people, uid);
    return requests.filter(function (rq) {
      if (rq.status === 'draft') return rq.requesterId === uid || r === 'coordinator';
      if (can('request.viewAll', r)) return true;
      if (rq.requesterId === uid) return true;
      if (r === 'advisor') return u.unitIds.indexOf(rq.unitId) !== -1;
      if (r === 'facilities') return liveGates(rq).some(function (gt) { return gt.key === 'facility'; });
      return liveGates(rq).some(function (gt) { return gt.assigneeId === uid; });
    });
  }
  function visibleEvents(role) {
    var r = role || currentRole(), uid = byId(roles, r).userId, u = byId(people, uid);
    return events.filter(function (ev) {
      if (['orgowner', 'admin', 'coordinator', 'finance', 'facilities'].indexOf(r) !== -1) return true;
      if (r === 'advisor') return u.unitIds.indexOf(ev.unitId) !== -1;
      return eventMembers.some(function (m) { return m.eventId === ev.id && m.personId === uid && m.invite === 'accepted'; });
    });
  }
  function eventMember(eventId, personId) {
    for (var i = 0; i < eventMembers.length; i++) { var m = eventMembers[i]; if (m.eventId === eventId && m.personId === personId && m.invite === 'accepted') return m; }
    return null;
  }
  // Money inside one Event: workspace finance roles, or the Event's Finance view/manage permission.
  function canSeeEventMoney(eventId, role) {
    var r = role || currentRole();
    if (can('money.view', r)) return true;
    var m = eventMember(eventId, byId(roles, r).userId);
    return !!(m && (m.perms.finance_view || m.perms.finance_manage));
  }
  function approvalsFor(role) {
    var r = role || currentRole(), out = [];
    requests.forEach(function (rq) { pendingGates(rq).forEach(function (gt) { if (canDecideGate(rq, gt, r)) out.push({ request: rq, gate: gt }); }); });
    return out;
  }

  // ---- Grants made in S09 survive page changes for this browser tab (sessionStorage) ----
  function applyGrant(gr) {
    var rq = byId(requests, gr.requestId);
    if (!rq || rq.eventId) return null;
    var ev = { id: gr.eventId, code: gr.code, name: rq.name, unitId: rq.unitId, requestId: rq.id, ownerId: gr.ownerId, phase: 'planning', start: rq.start + 'T08:00', end: rq.end + 'T17:00', venue: rq.venueName, headcount: rq.headcount, fundSource: rq.fundSource, allocation: gr.allocation, createdAt: gr.at.slice(0, 10), templateId: gr.templateId || null, modules: { league: false } };
    events.push(ev);
    eventMembers.push({ eventId: ev.id, personId: gr.ownerId, role: 'owner', perms: OWNER_PERMS, invite: 'accepted' });
    rq.status = 'converted'; rq.eventId = ev.id;
    audit.unshift({ id: 'au-g-' + ev.id, at: gr.at, actorId: gr.by, action: 'event.grant', target: rq.id, version: rq.version, detail: 'Cấp Event ' + ev.code + ', hạn mức ' + fmtMoney(ev.allocation), money: true });
    return ev;
  }
  function grantEvent(requestId, ownerId, allocation, templateId) {
    var rq = byId(requests, requestId);
    if (rq.eventId) return { event: byId(events, rq.eventId), created: false };   // idempotent: return the existing Event
    var n = events.length + 1;
    var gr = { requestId: requestId, eventId: 'ev-' + pad(n), code: 'EV-2026-0' + (13 + n - 8), ownerId: ownerId, allocation: allocation, templateId: templateId, by: currentUser().id, at: TODAY + 'T' + pad(new Date().getHours()) + ':' + pad(new Date().getMinutes()) };
    var saved = JSON.parse(sessionStorage.getItem('demo.grants') || '[]'); saved.push(gr);
    sessionStorage.setItem('demo.grants', JSON.stringify(saved));
    return { event: applyGrant(gr), created: true };
  }
  // Requests saved or submitted on S08 survive page changes for this tab too (S08 writes 'demo.requests': full request objects).
  try { JSON.parse(sessionStorage.getItem('demo.requests') || '[]').forEach(function (r) { var cur = byId(requests, r.id); if (cur) requests[requests.indexOf(cur)] = r; else requests.push(r); }); } catch (e) { sessionStorage.removeItem('demo.requests'); }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-demo-reset]')) sessionStorage.removeItem('demo.requests'); }, true);
  try { JSON.parse(sessionStorage.getItem('demo.grants') || '[]').forEach(applyGrant); } catch (e) { sessionStorage.removeItem('demo.grants'); }

  window.DEMO = {
    TODAY: TODAY, org: org, workspace: workspace, otherWorkspaces: otherWorkspaces, academicYears: academicYears, plan: plan,
    roles: roles, caps: caps, status: status, labels: labels,
    people: people, pendingInvites: pendingInvites, units: units, requests: requests, events: events, eventMembers: eventMembers,
    milestones: milestones, tasks: tasks, fund: fund, expenses: expenses, venues: venues, bookings: bookings, vendors: vendors,
    purchases: purchases, files: files, notes: notes, landingVersions: landingVersions, leagues: leagues, templates: templates,
    aiProposals: aiProposals, knowledgeDocs: knowledgeDocs, shares: shares, notifications: notifications, audit: audit, auditActions: auditActions,
    // lookups
    byId: byId, person: function (id) { return byId(people, id); }, unit: function (id) { return byId(units, id); },
    request: function (id) { return byId(requests, id); }, event: function (id) { return byId(events, id); },
    // formatting
    fmtMoney: fmtMoney, fmtDate: fmtDate, fmtDateTime: fmtDateTime, fmtRange: fmtRange, daysFromToday: daysFromToday, escapeHtml: escapeHtml,
    badge: badge, avatar: avatar, personChip: personChip, initials: initials,
    // context + rules
    currentRole: currentRole, currentUser: currentUser, can: can,
    eventFinance: eventFinance, effectiveAllocation: effectiveAllocation, fundSummary: fundSummary, planSummary: planSummary,
    liveGates: liveGates, pendingGates: pendingGates, requiredGateKeys: requiredGateKeys, canDecideGate: canDecideGate,
    requestBudgetVisible: requestBudgetVisible, visibleRequests: visibleRequests, visibleEvents: visibleEvents,
    eventMember: eventMember, canSeeEventMoney: canSeeEventMoney, approvalsFor: approvalsFor, grantEvent: grantEvent
  };

  // Self-check: the numbers on every screen must reconcile.
  var fs = fundSummary();
  console.assert(fs.granted === 850000000 && fs.remaining === fs.granted - fs.allocated, 'fund formula', fs);
  events.forEach(function (ev) { console.assert(eventFinance(ev).available >= 0, 'Available < 0 on ' + ev.id); });
  requests.forEach(function (rq) { console.assert(!rq.eventId || byId(events, rq.eventId).requestId === rq.id, 'request/event link ' + rq.id); });
})();
