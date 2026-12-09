<template>
  <div class="page">
    <!-- Nút trở lại -->
    <button class="btn btn-back" @click="goBack">Trở lại Trang Chủ</button>

    <div class="container d-flex justify-content-center align-items-center">
      <div class="card" style="width: 100%; max-width: 400px;">
        <div class="card-body">
          <h3 class="card-title text-center mb-4">ĐĂNG NHẬP NHÂN VIÊN</h3>
          <form id="loginForm" @submit.prevent="handleLogin">
            <div class="mb-3">
              <label for="hoTen" class="form-label">Họ và tên:</label>
              <input type="text" id="hoTen" v-model="hoTen" name="HOLOT" class="form-control" required>
            </div>
            
            <div class="mb-3">
              <label for="password" class="form-label">Mật khẩu:</label>
              <input type="password" id="password" v-model="password" name="PASSWORD" class="form-control" required>
            </div>
            
            <button type="submit" class="btn btn-primary w-100">Đăng nhập</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import API_BASE_URL from '@/config/api';
export default {
  data() {
    return {
      hoTen: '',
      password: ''
    };
  },
  methods: {
    async handleLogin() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/staff/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            HoTenNV: this.hoTen,
            Password: this.password
          })
        });

        const data = await response.json();
        
        if (response.ok) {
          // Lưu họ tên và mật khẩu vào localStorage
          localStorage.setItem('HoTenNV', this.hoTen);
          localStorage.setItem('PasswordNV', this.password);

          alert('Đăng nhập thành công');
          this.$router.push('/DanhSachDonDangKyMuon');
        } else {
          alert('Lỗi đăng nhập: ' + data.message);
        }
      } catch (err) {
        console.error('Lỗi kết nối:', err);
        alert('Không thể kết nối đến server');
      }
    },
    goBack() {
      // Đợi một chút rồi mới chuyển trang để đảm bảo localStorage đã bị xóa
      setTimeout(() => {
        this.$router.push('/');
      }, 100); // Đợi 100ms trước khi chuyển hướng
    }
  }
};
</script>

<style scoped>
.page {
      background: url('https://reviewedu.net/wp-content/uploads/2021/08/dai-hoc-can-tho-ctu1-1.jpg') 
                no-repeat center center fixed;
      background-size: cover;
      min-height: calc(100vh - 130px);
      padding: 72px 16px 32px;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      font-family: "K2D" ;
    }
    .card {
    background: rgba(255, 255, 255, 0.741); 
    backdrop-filter: blur(10px); /* Hiệu ứng mờ kính */
    border-radius: 15px; /* Bo tròn góc */
    box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.3); /* Hiệu ứng đổ bóng */
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    margin: 0 auto;
    }

  .card:hover {
    transform: translateY(-5px); /* Hiệu ứng nổi lên khi di chuột */
    box-shadow: 0px 15px 40px rgba(0, 0, 0, 0.4);
  }


    h3.card-title {
      color: #00458f;
    }

    .btn-primary {
      background-color: #007bff;
      border-color: #007bff;
    }

    .btn-primary:hover {
      background-color: #0056b3;
      border-color: #004085;
    }

    /* Nút trở lại ở góc trên phải */
    .btn-back {
      position: absolute;
      top: 16px;
      right: 16px;
      background-color: #007bff;
      border-color: #007bff;
      color: #ffffff;
    }

    @media (max-width: 575.98px) {
      .page {
        padding: 68px 12px 24px;
      }

      .btn-back {
        top: 12px;
        right: 12px;
        font-size: 14px;
        padding: 6px 12px;
      }

      .form-control {
        font-size: 16px;
        padding: 10px;
      }
    }

    .btn-back:hover {
      background-color: #0056b3;
      border-color: #0056b3;
    }
    .mb-3{
      font-size: 18px;
      color: black;
    }
      .form-control {
      font-size: 18px; /* Tăng kích thước chữ */
      padding: 12px; /* Tăng padding */
      border: 2px solid #007bff; /* Viền xanh */
      border-radius: 10px; /* Bo tròn góc */
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2); /* Hiệu ứng bóng đổ */
      transition: all 0.3s ease-in-out; /* Hiệu ứng mượt mà */
    }

    .form-control:focus {
      border-color: #0056b3; /* Đổi màu viền khi nhập */
      box-shadow: 0 4px 15px rgba(0, 91, 187, 0.5); /* Hiệu ứng nổi bật */
      outline: none; /* Loại bỏ viền mặc định */
    }
</style>