<template>
  <div>
    <header class="bg-primary text-white text-center py-4">
      <h1 style="font-family: K2D;">TỦ SÁCH ONLINE</h1>
    </header>

    <!-- Thanh điều hướng -->
    <nav class="nav-container">
      <div class="nav-item" @click="goToInfo">{{ t.readerNavInfo }}</div>
      <div class="nav-item" @click="returnbook">{{ t.readerNavReturn }}</div>
      <div class="nav-item" @click="Onlie">{{ t.readerNavLibrary }}</div>
    </nav>

    <div class="d-flex justify-content-start px-4 pt-3">
      <button class="btn btn-back" @click="goBack">{{ t.btnBack }}</button>
    </div>

    <section class="container my-4">
      <!-- Thanh tìm kiếm sách -->
      <div class="library-search-wrapper mb-4">
        <div class="library-search-bar">
          <i class="fas fa-search search-icon"></i>
          <input
            type="text"
            v-model.trim="searchQuery"
            placeholder="Tìm kiếm theo tên sách, tác giả, mã sách hoặc NXB..."
            aria-label="Tìm kiếm sách"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="btn-clear-search"
            @click="searchQuery = ''"
            aria-label="Xóa từ khóa"
          >
            &times;
          </button>
        </div>
      </div>

      <div v-if="filteredBooks.length === 0" class="alert alert-warning text-center">
        Không tìm thấy sách phù hợp với từ khóa "{{ searchQuery }}".
      </div>

      <div v-else class="row g-4">
        <div v-for="book in paginatedBooks" :key="book.MASACH" class="col-12 col-md-6 col-lg-4">
          <div class="card book-card">
            <div class="card-body d-flex">
              <!-- Hình ảnh sách -->
              <div class="book-cover-wrapper">
                <img :src="book.LINKANH" alt="Bìa sách" style="width: 100px; height: auto; border-radius: 4px;" />
              </div>

              <!-- Thông tin sách -->
              <div style="flex: 1;">
                <h5 style="color: black;" class="card-title">{{ book.TENSACH }}</h5>
                <p class="text-muted"><strong>Tác giả:</strong> {{ book.TACGIA }}</p>
                <p class="text-muted"><strong>Giá:</strong> {{ book.DONGIA }} VNĐ</p>
                <p class="text-muted"><strong>NXB:</strong> {{ book.NHAXUATBAN }}</p>

                <!-- ✅ Số lượng + checkbox nằm cùng dòng -->
                <div class="d-flex align-items-center justify-content-between mt-2">
                  <p :class="{ 'book-quantity-zero': book.SOQUYEN == 0 }" class="mb-0">
                    {{ book.SOQUYEN == 0 ? 'Hết hàng' : `Số lượng: ${book.SOQUYEN}` }}
                  </p>
                  <input type="checkbox" class="form-check-input ms-2" :disabled="book.SOQUYEN == 0"
                    :class="{ 'checkbox-warning': book.SOQUYEN == 0 }" :value="book.MASACH" v-model="selectedBooks" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div class="d-flex justify-content-center flex-wrap gap-2 mt-4">
        <button v-for="page in totalPages" :key="page" class="btn btn-outline-primary mx-1" @click="setPage(page)">
          {{ page }}
        </button>
      </div>
    </section>

    <section class="container my-5">
      <h2 class="text-center mb-4">Đăng Ký Mượn Sách</h2>
      <div class="d-flex justify-content-center">
        <form @submit.prevent="borrowBooks" class="borrow-form">
          <button type="submit" class="btn btn-primary w-100">Mượn Sách</button>
        </form>
      </div>
      <div class="alert alert-info text-center" role="alert">
        Lưu ý: Bạn chỉ có thể mượn tối đa 1 quyển cho mỗi loại sách.
      </div>
      <div class="mt-3 text-center">{{ borrowMessage }}</div>
    </section>

  </div>
</template>

<script>
import { preferences, messages } from '@/config/preferences';
import API_BASE_URL from '@/config/api';
export default {
  data() {
    return {
      preferences,
      books: [],
      selectedBooks: [],
      booksPerPage: 6,
      currentPage: 1,
      borrowMessage: '',
      showMenu: false,
      searchQuery: '',
    };
  },
  watch: {
    searchQuery() {
      this.currentPage = 1;
    }
  },
  computed: {
    t() {
      return messages[this.preferences.lang];
    },
    filteredBooks() {
      const q = this.searchQuery.toLowerCase();
      if (!q) return this.books;
      return this.books.filter((book) => {
        return (
          (book.TENSACH && book.TENSACH.toLowerCase().includes(q)) ||
          (book.TACGIA && book.TACGIA.toLowerCase().includes(q)) ||
          (book.MASACH && book.MASACH.toLowerCase().includes(q)) ||
          (book.NHAXUATBAN && String(book.NHAXUATBAN).toLowerCase().includes(q))
        );
      });
    },
    totalPages() {
      return Math.ceil(this.filteredBooks.length / this.booksPerPage);
    },
    paginatedBooks() {
      const start = (this.currentPage - 1) * this.booksPerPage;
      return this.filteredBooks.slice(start, start + this.booksPerPage);
    }
  },
  methods: {
    async fetchBooks() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/books/`);
        if (!response.ok) throw new Error("Lỗi tải sách!");
        this.books = await response.json();
      } catch (error) {
        console.error('Lỗi khi tải sách:', error);
        this.books = []; // Đảm bảo không bị lỗi khi render
      }
    },
    async borrowBooks() {
  if (!this.selectedBooks.length) {
    alert("Vui lòng chọn ít nhất một cuốn sách.");
    return;
  }

  let HoTenDG = localStorage.getItem("HoTenDG") || "Độc giả không xác định";
  let borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];

  this.selectedBooks.forEach((bookId) => {
    borrowedBooks.push(bookId);  // Chỉ số chẵn: MASACH
    borrowedBooks.push(HoTenDG); // Chỉ số lẻ: HoTenDG
  });

  localStorage.setItem("borrowedBooks", JSON.stringify(borrowedBooks));

  console.log("Dữ liệu lưu trong localStorage:", borrowedBooks);

  try {
    const response = await fetch(`${API_BASE_URL}/api/borrow`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ MASACH: this.selectedBooks })
    });

    const data = await response.json();
    
    if (response.ok) {
      this.borrowMessage = "Đăng ký mượn sách thành công!";
    } else {
      this.borrowMessage = "Lỗi: " + data.message;
    }
  } catch (err) {
    console.error("Lỗi kết nối:", err);
    this.borrowMessage = "Không thể kết nối đến server.";
  }
  
  setTimeout(() => {
    location.reload();
  }, 1000);
},
    setPage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
      }
    },
    goBack() {
      localStorage.removeItem('HoTenDG');
      localStorage.removeItem('PasswordDG');
      setTimeout(() => {
        window.location.href = '/ReaderLogin';
      }, 100);
    },
  
    goToInfo() {
      window.location.href = '/DocGiaXemDanhSachDaMuon'; 
    },

    Onlie(){
          window.location.href = '/ThuVienOnline'; 
        },
    returnbook(){
      window.location.href = '/YeuCauTraSachTuDocGia'; 
    }
  },
  mounted() {
    this.fetchBooks();
  }
};
</script>

<style scoped>
/* Định dạng thanh điều hướng */
.nav-container {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 16px;
  background: #f8f9fa;
  padding: 12px 16px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.borrow-form {
  width: 100%;
  max-width: 220px;
  padding: 12px 0 16px;
}

.btn-back {
  background-color: #ff6347;
  color: #ffffff;
  font-weight: 600;
  border: none;
  padding: 8px 20px;
  border-radius: 50px;
  transition: all 0.2s ease;
}

.nav-item {
  padding: 12px 20px;
  background: linear-gradient(135deg, #ff1820, #ff4511);
  color: white;
  font-weight: bold;
  font-size: 18px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.nav-item:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.3);
}

.btn-back:hover {
  background-color: #ff4500;
  transform: scale(1.1);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
  cursor: pointer;
}

.book-card {
  transition: transform 0.2s ease, background-color 0.3s ease;
}

.book-card:hover {
  transform: scale(1.05);
  background-color: #f0f8ff;
}

.book-quantity-zero {
  color: #d9534f;
  font-weight: bold;
  background-color: #f8d7da;
  border-radius: 5px;
  padding: 4px 8px;
}

.checkbox-warning {
  border: 2px solid #d9534f;
  background-color: #f8d7da;
  transition: background-color 0.3s ease, border 0.3s ease;
}

.checkbox-warning:hover {
  background-color: #f5c6cb;
}

.form-check-input {
  transform: scale(1.5);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.form-check-input:hover {
  transform: scale(1.7);
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
}

.form-check-input:checked {
  background-color: #007bff;
  border-color: #007bff;
}

.messenger-icon {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: #0078FF;
  color: white;
  font-size: 18px;
  font-weight: bold;
  border: none;
  border-radius: 50px;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  box-shadow: 0 0 10px rgba(0, 120, 255, 0.7);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.messenger-icon:hover {
  box-shadow: 0 0 20px rgba(0, 120, 255, 1);
}
.menu-dropdown {
  position: absolute;
  top: 20px;
  left: 20px;
  background: linear-gradient(135deg, #ff9a9e, #fad0c4);
  color: white;
  font-weight: bold;
  font-size: 18px;
  padding: 12px 20px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.menu-dropdown:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.3);
}

.menu-dropdown p {
  margin: 0;
  text-align: center;
  font-family: 'K2D', sans-serif;
  letter-spacing: 1px;
}
.book-card {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease;
  height: 100%;
}

.book-card:hover {
  transform: translateY(-5px);
}

.card-body.d-flex {
  align-items: flex-start;
}

.card-body img {
  width: 100px;
  height: auto;
  border-radius: 8px;
  object-fit: cover;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}

.card-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.text-muted {
  margin-bottom: 0.25rem;
  font-size: 0.95rem;
}

.book-quantity-zero {
  color: red;
  font-weight: bold;
}

.form-check-input {
  transform: scale(1.2);
  margin-top: 0.5rem;
}

.checkbox-warning {
  accent-color: #ccc;
}

.library-search-wrapper {
  display: flex;
  justify-content: center;
}

.library-search-bar {
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 560px;
  border: 2px solid #cbd5e1;
  border-radius: 50px;
  padding: 0.45rem 1rem;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.library-search-bar:focus-within {
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.15);
}

.library-search-bar .search-icon {
  color: #64748b;
  margin-right: 0.6rem;
}

.library-search-bar input {
  border: none;
  outline: none;
  background: transparent;
  width: 100%;
  font-size: 15px;
  min-width: 0;
}

.btn-clear-search {
  border: none;
  background: transparent;
  color: #64748b;
  font-size: 20px;
  line-height: 1;
  padding: 0 4px;
  cursor: pointer;
}

.btn-clear-search:hover {
  color: #dc3545;
}

/* Nút phân trang */
.btn-outline-primary {
  border-radius: 50px;
  padding: 6px 16px;
  font-weight: bold;
}

/* Responsive ảnh & thẻ sách */
.book-cover-wrapper {
  flex: 0 0 100px;
  margin-right: 15px;
}

@media (max-width: 576px) {
  .book-cover-wrapper {
    margin-right: 0;
  }
  .nav-container {
    gap: 8px;
    padding: 10px 8px;
  }

  .nav-item {
    padding: 8px 14px;
    font-size: 14px;
    border-radius: 10px;
  }

  .card-body.d-flex {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .card-body img {
    margin-bottom: 12px;
  }
}
</style>
