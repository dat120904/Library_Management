<template>
<div class="pagea">
    <!-- Sidebar Menu -->
    <div class="sidebar" :class="{ 'is-open': isSidebarOpen }">
      <h2>MENU</h2>
      <p @click="BOOK_LOAN_REGISTRATION_FORM"><i class="fas fa-book"></i> {{ t.staffNavRequests }}</p>
      <p @click="SEARCH_FOR_BOOK_BORROWER_INFORMATION"><i class="fas fa-search"></i> {{ t.staffNavSearch }}</p>
      <p @click="REGISTER_WHEN_COMING_TO_BORROW_BOOKS_IN_PERSON"><i class="fas fa-user-plus"></i> {{ t.staffNavDirectBorrow }}</p>
      <p @click="UPDATEBOOKS"><i class="fas fa-plus"></i> {{ t.staffNavUpdateStock }}</p>
      <p @click="RETURNBOOKS"><i class="fas fa-plus"></i> {{ t.staffNavApproveReturn }}</p>
    </div>

    <div class="container">
      <div class="top-actions">
        <button type="button" class="btn btn-sidebar-toggle" @click="isSidebarOpen = !isSidebarOpen">
          <i class="fas fa-bars"></i> Menu
        </button>
        <button class="btn btn-back" @click="goBack">{{ t.btnLogout }}</button>
      </div>
      <div class="header">
        <h1 style="font-family: K2D">DANH SÁCH YÊU CẦU DUYỆT TRẢ</h1>
      </div>

    <div class="table-responsive">
    <table class="table table-bordered">
      <thead>
        <tr>
          <th>Mã Sách</th>
          <th>Tên Sách</th>
          <th>Tác Giả</th>
          <th>Giá</th>
          <th>Trạng Thái</th>
          <th>Hành Động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="book in returnRequestedBooks" :key="book.id">
          <td>{{ book.id }}</td>
          <td>{{ book.title || "Đang tải..." }}</td>
          <td>{{ book.author || "Đang tải..." }}</td>
          <td>{{ book.price ? `${book.price} VNĐ` : "Đang tải..." }}</td>
          <td>
            <span class="badge bg-warning">Yêu Cầu Trả</span>
          </td>
          <td>
            <button class="btn btn-success btn-sm" @click="approveReturn(book.id)">
              Duyệt Trả
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    </div>

    <div v-if="message" class="alert alert-success text-center mt-3">
      {{ message }}
    </div>
  </div>
    
  </div>
</template>

<script>
import { preferences, messages } from '@/config/preferences';
import API_BASE_URL from '@/config/api';
export default {
  data() {
    return {
      preferences,
      evenIndexBooks: [], // Danh sách trạng thái mượn sách
      returnRequestedBooks: [], // Danh sách sách có trạng thái "return_requested"
      message: "",
      isSidebarOpen: false
    };
  },
  created() {
    this.loadData();
  },
  computed: {
    t() {
      return messages[this.preferences.lang];
    }
  },
  methods: {
    async loadData() {
      // Lấy danh sách trạng thái từ localStorage
      const evenIndexBooksData = localStorage.getItem("evenIndexBooks");
      this.evenIndexBooks = evenIndexBooksData ? JSON.parse(evenIndexBooksData) : [];

      // Lọc ra sách có trạng thái "return_requested"
      const bookIds = [];
      for (let i = 0; i < this.evenIndexBooks.length; i += 2) {
        if (this.evenIndexBooks[i + 1] === "return_requested") {
          bookIds.push(this.evenIndexBooks[i]);
        }
      }

      // Lấy chi tiết sách từ API
      const bookDetailsPromises = bookIds.map(async (bookId) => {
        try {
          const response = await fetch(`${API_BASE_URL}/api/books/book/${bookId}`);
          const bookData = await response.json();

          return {
            id: bookId,
            title: bookData.TENSACH || "Không có thông tin",
            author: bookData.TACGIA || "Không có thông tin",
            price: bookData.DONGIA || 0
          };
        } catch (error) {
          console.error(`Lỗi khi tải thông tin sách ${bookId}:`, error);
          return { id: bookId, title: "Lỗi tải dữ liệu", author: "", price: 0 };
        }
      });

      const allBooks = await Promise.all(bookDetailsPromises);
      this.returnRequestedBooks = allBooks;
    },
    
    goBack() {
      // Đợi một chút rồi mới chuyển trang để đảm bảo localStorage đã bị xóa
      setTimeout(() => {
        this.$router.push('/StaffLogin');
      }, 100); // Đợi 100ms trước khi chuyển hướng
    },
    BOOK_LOAN_REGISTRATION_FORM() {
          window.location.href = '/DanhSachDonDangKyMuon';
        },
        SEARCH_FOR_BOOK_BORROWER_INFORMATION() {
          window.location.href = '/TimThongTinMuonSach';
        },
        REGISTER_WHEN_COMING_TO_BORROW_BOOKS_IN_PERSON() {
          window.location.href = '/DangKyMuonSachTrucTiep';
        },
        UPDATEBOOKS(){
          window.location.href = '/CapNhatSoLuongSach';
        },
        RETURNBOOKS(){
          this.$router.push('/NhanVienDuyetTraSach');
        },

    async approveReturn(bookID) {
      // Tìm index của sách trong danh sách trạng thái
      const index = this.evenIndexBooks.indexOf(bookID);
      if (index !== -1 && this.evenIndexBooks[index + 1] === "return_requested") {
        // Cập nhật trạng thái thành "returned"
        this.evenIndexBooks[index + 1] = "returned";
        localStorage.setItem("evenIndexBooks", JSON.stringify(this.evenIndexBooks));

        // Gọi API cập nhật kho sách (cộng thêm 1)
        try {
          const response = await fetch(`${API_BASE_URL}/api/books/update-stock/${bookID}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ change: 1 }) // Cộng thêm 1 sách vào kho
          });

          if (!response.ok) {
            throw new Error("Lỗi cập nhật kho sách");
          }

          this.message = `Sách "${bookID}" đã được duyệt trả & cập nhật kho!`;
        } catch (error) {
          console.error("Lỗi cập nhật kho sách:", error);
          this.message = "Có lỗi khi cập nhật kho sách!";
        }

        this.loadData(); // Cập nhật danh sách sách
      }
    }
  }
};
</script>

<style scoped>
/* Tổng thể */
.pagea {
  background: linear-gradient(135deg, rgba(0, 102, 204, 0.8), rgba(0, 102, 204, 0.2));
  color: white;
  min-height: calc(100vh - 130px);
  display: flex;
}

/* Sidebar */
.sidebar {
  width: 260px;
  flex-shrink: 0;
  background: #0066cc;
  padding: 20px 10px;
  transition: 0.3s;
}

.sidebar h2 {
  text-align: center;
  font-size: 1.8rem;
  margin-bottom: 30px;
  text-transform: uppercase;
}

.sidebar p {
  padding: 12px;
  font-size: 18px;
  cursor: pointer;
  transition: 0.3s;
  border-radius: 5px;
}

.sidebar p:hover {
  background: #004d99;
  transform: scale(1.05);
}

/* Nội dung */
.container {
  flex: 1;
  min-width: 0;
  padding: 20px;
  max-width: 100%;
}

.top-actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.btn-sidebar-toggle {
  display: none;
  background-color: #0066cc;
  color: #ffffff;
  font-weight: bold;
  border: none;
  padding: 10px 18px;
  border-radius: 50px;
}

.btn-back {
  background-color: #ff6347;
  color: white;
  font-weight: bold;
  border: none;
  padding: 10px 22px;
  border-radius: 50px;
}

.header {
  background-color: rgba(0, 102, 204, 0.9);
  color: white;
  padding: 24px 16px;
  text-align: center;
  border-radius: 10px;
  margin-bottom: 20px;
}

.header h1 {
  margin: 0;
}

h2.text-center {
  margin-bottom: 20px;
}

/* Bảng */
.table {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.table thead {
  background: #0066cc;
  color: white;
}

.table tbody tr:hover {
  background: #f1f9ff;
  cursor: pointer;
}

/* Huy hiệu trạng thái */
.badge.bg-warning {
  background: #ffc107;
  padding: 5px 10px;
  border-radius: 5px;
  color: black;
}

/* Nút bấm */
.btn-sm {
  padding: 5px 10px;
  font-size: 14px;
}

.btn-success {
  background: #28a745;
  border: none;
}

.btn-success:hover {
  background: #218838;
}

@media (max-width: 991.98px) {
  .pagea {
    flex-direction: column;
  }

  .top-actions {
    justify-content: space-between;
  }

  .btn-sidebar-toggle {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .sidebar {
    display: none;
    width: 100%;
  }

  .sidebar.is-open {
    display: block;
  }
}

@media (max-width: 575.98px) {
  .container {
    padding: 12px;
  }

  .header {
    padding: 18px 12px;
  }

  .header h1 {
    font-size: 1.35rem;
  }
}


</style>