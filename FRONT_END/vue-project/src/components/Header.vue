<template>
  <header class="navbar">
    <div class="navbar-top">
      <div class="logo" @click="navigateTo('/')" style="cursor: pointer;">
        <img src="@/assets/logo.png" alt="Logo" />
        <span class="brand">{{ t.brand }}</span>
      </div>

      <button
        class="menu-toggle"
        type="button"
        @click="isMenuOpen = !isMenuOpen"
        :aria-expanded="isMenuOpen"
        aria-label="Mở menu điều hướng"
      >
        <i :class="isMenuOpen ? 'fas fa-times' : 'fas fa-bars'"></i>
      </button>
    </div>

    <div class="navbar-collapse-custom" :class="{ 'is-open': isMenuOpen }">
      <nav class="nav-links">
        <a href="#" @click.prevent="navigateTo('/')">{{ t.navHome }}</a>
        <a
          href="#"
          class="nav-rules-btn"
          :class="{ 'is-active': showRulesModal }"
          @click.prevent="openRulesModal"
        >
          <i class="fas fa-book-open"></i> {{ t.navRules }}
        </a>
        <a href="#" @click.prevent="isMenuOpen = false">{{ t.navAbout }}</a>
        <a href="#" @click.prevent="isMenuOpen = false">{{ t.navNews }}</a>
        <a
          href="#"
          class="nav-contact-btn"
          :class="{ 'is-active': showContactModal }"
          @click.prevent="openContactModal"
        >
          {{ t.navContact }}
        </a>
      </nav>

      <div class="auth-cart">
        <button
          type="button"
          class="pref-btn theme-btn"
          @click="toggleTheme"
          :title="isDark ? t.themeLight : t.themeDark"
        >
          <i :class="isDark ? 'fas fa-sun' : 'fas fa-moon'"></i>
          <span>{{ isDark ? t.themeLight : t.themeDark }}</span>
        </button>

        <div class="lang-switch" role="group" aria-label="Language switch">
          <button
            type="button"
            class="lang-btn"
            :class="{ active: preferences.lang === 'vi' }"
            @click="setLang('vi')"
          >
            VI
          </button>
          <button
            type="button"
            class="lang-btn"
            :class="{ active: preferences.lang === 'en' }"
            @click="setLang('en')"
          >
            EN
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Popup Nội Quy Hệ Thống -->
    <transition name="fade">
      <div v-if="showRulesModal" class="modal-overlay" @click.self="showRulesModal = false">
        <div class="modal-card">
          <div class="modal-header">
            <h3><i class="fas fa-scroll"></i> {{ t.rulesTitle }}</h3>
            <button class="btn-close-modal" @click="showRulesModal = false">&times;</button>
          </div>
          <div class="modal-body">
            <ul class="rules-list">
              <li v-for="(rule, index) in t.rulesList" :key="index">
                <div class="rule-icon"><i class="fas fa-check-circle"></i></div>
                <div class="rule-text"><strong>{{ index + 1 }}.</strong> {{ rule }}</div>
              </li>
            </ul>
          </div>
          <div class="modal-footer">
            <button class="btn-confirm" @click="showRulesModal = false">{{ t.btnGotIt }}</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Modal Popup Liên Hệ -->
    <transition name="fade">
      <div v-if="showContactModal" class="modal-overlay" @click.self="showContactModal = false">
        <div class="modal-card">
          <div class="modal-header">
            <h3><i class="fas fa-address-book"></i> {{ t.contactTitle }}</h3>
            <button class="btn-close-modal" @click="showContactModal = false">&times;</button>
          </div>
          <div class="modal-body">
            <ul class="rules-list">
              <li>
                <div class="rule-icon"><i class="fas fa-map-marker-alt"></i></div>
                <div class="rule-text"><strong>{{ t.contactAddressLabel }}</strong> {{ t.contactAddress }}</div>
              </li>
              <li>
                <div class="rule-icon"><i class="fas fa-phone-alt"></i></div>
                <div class="rule-text"><strong>{{ t.contactHotlineLabel }}</strong> (0292) 3831 530 - 0901 234 567</div>
              </li>
              <li>
                <div class="rule-icon"><i class="fas fa-envelope"></i></div>
                <div class="rule-text"><strong>{{ t.contactEmailLabel }}</strong> hotro@nganhangsach.vn</div>
              </li>
              <li>
                <div class="rule-icon"><i class="fas fa-clock"></i></div>
                <div class="rule-text"><strong>{{ t.contactHoursLabel }}</strong> {{ t.contactHours }}</div>
              </li>
              <li>
                <div class="rule-icon"><i class="fas fa-headset"></i></div>
                <div class="rule-text"><strong>{{ t.contactDeptLabel }}</strong> {{ t.contactDept }}</div>
              </li>
            </ul>
          </div>
          <div class="modal-footer">
            <button class="btn-confirm" @click="showContactModal = false">{{ t.btnClose }}</button>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script>
import { preferences, messages, toggleTheme, setLang } from '@/config/preferences';

export default {
  name: 'AppHeader',
  data() {
    return {
      preferences,
      showRulesModal: false,
      showContactModal: false,
      isMenuOpen: false
    };
  },
  computed: {
    t() {
      return messages[this.preferences.lang];
    },
    isDark() {
      return this.preferences.theme === 'dark';
    }
  },
  methods: {
    toggleTheme,
    setLang,
    navigateTo(path) {
      this.isMenuOpen = false;
      this.$router.push(path);
    },
    openRulesModal() {
      this.isMenuOpen = false;
      this.showRulesModal = true;
    },
    openContactModal() {
      this.isMenuOpen = false;
      this.showContactModal = true;
    }
  }
}
</script>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 2rem;
  background-color: #ffffff;
  border-bottom: 1px solid #eaeaea;
  flex-wrap: wrap;
  gap: 1rem;
  font-family: 'K2D', sans-serif;
  position: relative;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.navbar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.menu-toggle {
  display: none;
  background: #f0f7ff;
  border: 1px solid #b8daff;
  color: #0066cc;
  font-size: 1.25rem;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
}

.navbar-collapse-custom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  gap: 1rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo img {
  width: 55px;
  height: 55px;
  object-fit: contain;
}

.brand {
  font-weight: 700;
  font-size: 1.4rem;
  color: #1e3a8a;
}

.brand .red {
  color: #ef4444;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-links a {
  text-decoration: none;
  color: #374151;
  font-weight: 600;
  font-size: 16px;
  transition: all 0.2s ease;
  padding: 6px 12px;
  border-radius: 8px;
}

.auth-cart {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pref-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border-radius: 24px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #1e293b;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pref-btn:hover {
  background: #e2e8f0;
}

.lang-switch {
  display: inline-flex;
  border: 1px solid #cbd5e1;
  border-radius: 24px;
  overflow: hidden;
  background: #f8fafc;
}

.lang-btn {
  border: none;
  background: transparent;
  padding: 9px 15px;
  font-size: 14px;
  font-weight: 700;
  color: #475569;
  cursor: pointer;
  transition: all 0.2s ease;
}

.lang-btn.active {
  background: #0066cc;
  color: #ffffff;
}

.nav-links a:hover {
  color: #007bff;
  background-color: #f0f7ff;
}

.nav-rules-btn {
  color: #374151;
  background-color: transparent;
  border: 1px solid transparent;
}

.nav-rules-btn:hover,
.nav-rules-btn.is-active {
  background-color: #0066cc !important;
  color: #ffffff !important;
  border-color: #0066cc;
}

/* Modal Styling */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 99999;
}

.modal-card {
  background: rgba(255, 255, 255, 0.95);
  width: 92%;
  max-width: 540px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.8);
  overflow: hidden;
  animation: popIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: linear-gradient(135deg, #0066cc, #00458f);
  color: #fff;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-close-modal {
  background: transparent;
  border: none;
  color: #fff;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  opacity: 0.85;
  transition: transform 0.2s, opacity 0.2s;
}

.btn-close-modal:hover {
  opacity: 1;
  transform: scale(1.15);
}

.modal-body {
  padding: 24px;
  overflow-y: auto;
}

.rules-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.rules-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: #f8fafc;
  padding: 12px 16px;
  border-radius: 12px;
  border-left: 4px solid #007bff;
  font-size: 15px;
  color: #334155;
  line-height: 1.5;
}

.rule-icon {
  color: #007bff;
  font-size: 18px;
  margin-top: 2px;
}

.rule-text strong {
  color: #0f172a;
}

.modal-footer {
  padding: 16px 24px 24px;
  display: flex;
  justify-content: center;
}

.btn-confirm {
  background: linear-gradient(135deg, #007bff, #0056b3);
  color: #fff;
  border: none;
  padding: 10px 32px;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
  transition: all 0.2s ease;
}

.btn-confirm:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(0, 123, 255, 0.4);
}

/* Animations */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@keyframes popIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(15px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@media (max-width: 991.98px) {
  .navbar {
    padding: 0.75rem 1.25rem;
  }

  .navbar-top {
    width: 100%;
  }

  .menu-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .navbar-collapse-custom {
    display: none;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    padding-top: 0.75rem;
    border-top: 1px solid #f1f5f9;
  }

  .navbar-collapse-custom.is-open {
    display: flex;
  }

  .nav-links {
    flex-direction: column;
    align-items: stretch;
    gap: 0.5rem;
  }

  .nav-links a {
    display: block;
    text-align: left;
  }

  .auth-cart {
    padding-top: 0.5rem;
    justify-content: flex-start;
  }
}

@media (max-width: 575.98px) {
  .navbar {
    padding: 0.65rem 1rem;
  }

  .logo img {
    width: 42px;
    height: 42px;
  }

  .brand {
    font-size: 1.2rem;
  }

  .modal-header {
    padding: 16px 18px;
  }

  .modal-header h3 {
    font-size: 1.05rem;
  }

  .modal-body {
    padding: 16px;
  }

  .rules-list li {
    padding: 10px 12px;
    font-size: 14px;
  }
}
</style>
