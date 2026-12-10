<template>
  <div id="app">
    <Header />

    <main>
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<script>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Header,
    Footer
  }
}
</script>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
  width: 100%;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

#app > main {
  flex: 1 0 auto;
  width: 100%;
}

.table-responsive .btn {
  white-space: nowrap;
}

/* Dark Mode Global Theme */
body.dark-mode {
  background-color: #0f172a;
  color: #e2e8f0;
}

body.dark-mode .navbar {
  background-color: #1e293b !important;
  border-bottom-color: #334155 !important;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35) !important;
}

body.dark-mode .navbar .brand {
  color: #60a5fa !important;
}

body.dark-mode .navbar .nav-links a {
  color: #e2e8f0 !important;
}

body.dark-mode .navbar .nav-links a:hover,
body.dark-mode .navbar .nav-links a.is-active {
  background-color: #334155 !important;
  color: #93c5fd !important;
}

body.dark-mode .navbar .menu-toggle {
  background-color: #334155 !important;
  border-color: #475569 !important;
  color: #93c5fd !important;
}

body.dark-mode .navbar .pref-btn,
body.dark-mode .navbar .lang-switch {
  background-color: #0f172a !important;
  border-color: #475569 !important;
  color: #e2e8f0 !important;
}

body.dark-mode .navbar .lang-btn {
  color: #cbd5e1 !important;
}

body.dark-mode .navbar .lang-btn.active {
  background-color: #2563eb !important;
  color: #ffffff !important;
}

body.dark-mode .page,
body.dark-mode .pagecontent,
body.dark-mode .login-container {
  background: linear-gradient(135deg, #0f172a, #1e293b) !important;
}

body.dark-mode .nav-container {
  background-color: #1e293b !important;
  border-bottom: 1px solid #334155 !important;
}

body.dark-mode .nav-item {
  background-color: #0f172a !important;
  color: #e2e8f0 !important;
  border: 1px solid #334155 !important;
}

body.dark-mode .nav-item:hover {
  background-color: #2563eb !important;
  color: #ffffff !important;
}

body.dark-mode .sidebar p {
  background-color: #0f172a !important;
  color: #e2e8f0 !important;
  border-color: #334155 !important;
}

body.dark-mode .sidebar p:hover {
  background-color: #2563eb !important;
  color: #ffffff !important;
}

body.dark-mode .btn-sidebar-toggle {
  background-color: #1e293b !important;
  color: #93c5fd !important;
  border-color: #475569 !important;
}

body.dark-mode .card,
body.dark-mode .modal-card,
body.dark-mode .content,
body.dark-mode .sidebar {
  background-color: #1e293b !important;
  color: #e2e8f0 !important;
  border-color: #334155 !important;
}

body.dark-mode .card-title,
body.dark-mode h1,
body.dark-mode h2,
body.dark-mode h3,
body.dark-mode h4,
body.dark-mode h5,
body.dark-mode label,
body.dark-mode .rule-text {
  color: #f1f5f9 !important;
}

body.dark-mode .text-muted {
  color: #94a3b8 !important;
}

body.dark-mode .rules-list li {
  background-color: #0f172a !important;
  border-color: #334155 !important;
}

body.dark-mode .form-control,
body.dark-mode .form-select,
body.dark-mode input,
body.dark-mode select,
body.dark-mode textarea {
  background-color: #0f172a !important;
  color: #f1f5f9 !important;
  border-color: #475569 !important;
}

body.dark-mode .table {
  color: #e2e8f0 !important;
  --bs-table-bg: #1e293b;
  --bs-table-striped-bg: #0f172a;
  --bs-table-hover-bg: #334155;
  border-color: #334155 !important;
}

body.dark-mode .footer {
  background-color: #1e293b !important;
  border-top-color: #2563eb !important;
}

body.dark-mode .footer p {
  color: #94a3b8 !important;
}
</style>
