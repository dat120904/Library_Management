import { reactive } from 'vue';

const savedTheme = localStorage.getItem('app_theme') === 'dark' ? 'dark' : 'light';
const savedLang = localStorage.getItem('app_lang') === 'en' ? 'en' : 'vi';

const applyThemeToDom = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  document.body.classList.toggle('dark-mode', theme === 'dark');
};

const applyLangToDom = (lang) => {
  document.documentElement.setAttribute('lang', lang);
};

applyThemeToDom(savedTheme);
applyLangToDom(savedLang);

export const preferences = reactive({
  theme: savedTheme,
  lang: savedLang
});

export function toggleTheme() {
  preferences.theme = preferences.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('app_theme', preferences.theme);
  applyThemeToDom(preferences.theme);
}

export function setLang(lang) {
  preferences.lang = lang === 'en' ? 'en' : 'vi';
  localStorage.setItem('app_lang', preferences.lang);
  applyLangToDom(preferences.lang);
}

export function toggleLang() {
  setLang(preferences.lang === 'vi' ? 'en' : 'vi');
}

export const messages = {
  vi: {
    brand: 'ngân hàng sách',
    navHome: 'Trang chủ',
    navRules: 'Nội quy hệ thống',
    navAbout: 'Giới thiệu',
    navNews: 'Tin tức',
    navContact: 'Liên hệ',
    themeLight: 'Sáng',
    themeDark: 'Tối',
    rulesTitle: 'NỘI QUY HỆ THỐNG',
    rulesList: [
      'Độc giả phải đăng nhập tài khoản để thực hiện mượn sách.',
      'Nhân viên có quyền kiểm tra, duyệt hoặc từ chối các đơn đăng ký mượn.',
      'Quản trị viên có toàn quyền quản lý nhân sự, độc giả và danh mục sách.',
      'Mỗi độc giả được mượn tối đa 3 quyển sách trong cùng một thời điểm.',
      'Độc giả phải hoàn trả sách đúng thời hạn quy định để tránh phí phạt.'
    ],
    btnGotIt: 'Đã Hiểu',
    contactTitle: 'THÔNG TIN LIÊN HỆ',
    contactAddressLabel: 'Địa chỉ:',
    contactAddress: 'Khu II, Đường 3/2, P. Xuân Khánh, Q. Ninh Kiều, TP. Cần Thơ',
    contactHotlineLabel: 'Hotline hỗ trợ:',
    contactEmailLabel: 'Email:',
    contactHoursLabel: 'Giờ làm việc:',
    contactHours: 'Thứ 2 – Thứ 7 (07:30 – 17:00)',
    contactDeptLabel: 'Bộ phận hỗ trợ:',
    contactDept: 'Phòng Quản lý Thư viện & Mượn trả sách',
    btnClose: 'Đóng',
    welcomeTitle: 'CHÀO MỪNG BẠN ĐẾN VỚI HỆ THỐNG',
    welcomeSubtitle: 'Vui lòng chọn vai trò để đăng nhập và sử dụng các chức năng',
    loginReader: 'Đăng Nhập Độc Giả',
    loginStaff: 'Đăng Nhập Nhân Viên',
    loginAdmin: 'Đăng Nhập Quản Trị',
    loginFooterCopy: '© 2025 Hệ Thống Mượn Sách Trực Tuyến',
    footerRights: '© 2025 Hệ Thống Quản Lý Thư Viện. Bảo lưu mọi quyền.',
    btnBack: 'Trở lại',
    btnLogout: 'Đăng Xuất',
    menuTitle: 'MENU',
    readerNavInfo: 'Thông Tin',
    readerNavReturn: 'Trả sách',
    readerNavLibrary: 'Thư viện Online',
    staffNavRequests: 'ĐƠN ĐĂNG KÝ MƯỢN SÁCH',
    staffNavSearch: 'TÌM KIẾM THÔNG TIN NGƯỜI MƯỢN SÁCH',
    staffNavDirectBorrow: 'ĐĂNG KÝ KHI ĐẾN MƯỢN SÁCH TRỰC TIẾP',
    staffNavUpdateStock: 'CẬP NHẬT SỐ LƯỢNG SÁCH',
    staffNavApproveReturn: 'DUYỆT TRẢ SÁCH',
    adminNavBooks: 'QUẢN LÝ SÁCH',
    adminNavPublishers: 'QUẢN LÝ NHÀ XUẤT BẢN',
    adminNavReaders: 'QUẢN LÝ ĐỘC GIẢ',
    adminNavStaff: 'QUẢN LÝ NHÂN VIÊN'
  },
  en: {
    brand: 'book bank',
    navHome: 'Home',
    navRules: 'System Rules',
    navAbout: 'About',
    navNews: 'News',
    navContact: 'Contact',
    themeLight: 'Light',
    themeDark: 'Dark',
    rulesTitle: 'SYSTEM RULES',
    rulesList: [
      'Readers must sign in to their account before borrowing books.',
      'Staff members have the authority to review, approve, or reject borrow requests.',
      'Administrators have full control over staff, readers, and the book catalog.',
      'Each reader may borrow up to 3 books at the same time.',
      'Readers must return books on time to avoid late fees.'
    ],
    btnGotIt: 'Got It',
    contactTitle: 'CONTACT INFORMATION',
    contactAddressLabel: 'Address:',
    contactAddress: 'Campus II, 3/2 Street, Xuan Khanh Ward, Ninh Kieu Dist., Can Tho City',
    contactHotlineLabel: 'Support Hotline:',
    contactEmailLabel: 'Email:',
    contactHoursLabel: 'Working Hours:',
    contactHours: 'Mon – Sat (07:30 – 17:00)',
    contactDeptLabel: 'Support Department:',
    contactDept: 'Library & Book Circulation Management Office',
    btnClose: 'Close',
    welcomeTitle: 'WELCOME TO THE SYSTEM',
    welcomeSubtitle: 'Please select your role to sign in and access system features',
    loginReader: 'Reader Login',
    loginStaff: 'Staff Login',
    loginAdmin: 'Admin Login',
    loginFooterCopy: '© 2025 Online Library Borrowing System',
    footerRights: '© 2025 Library Management System. All Rights Reserved.',
    btnBack: 'Back',
    btnLogout: 'Logout',
    menuTitle: 'MENU',
    readerNavInfo: 'Information',
    readerNavReturn: 'Return Books',
    readerNavLibrary: 'Online Library',
    staffNavRequests: 'BORROW REQUESTS',
    staffNavSearch: 'SEARCH BORROWER INFO',
    staffNavDirectBorrow: 'IN-PERSON BORROW REGISTRATION',
    staffNavUpdateStock: 'UPDATE BOOK STOCK',
    staffNavApproveReturn: 'APPROVE BOOK RETURNS',
    adminNavBooks: 'MANAGE BOOKS',
    adminNavPublishers: 'MANAGE PUBLISHERS',
    adminNavReaders: 'MANAGE READERS',
    adminNavStaff: 'MANAGE STAFF'
  }
};
