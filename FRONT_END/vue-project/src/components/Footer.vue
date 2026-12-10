<template>
  <footer class="footer">
    <div class="footer-content">
      <p>{{ t.footerRights }}</p>
    </div>
  </footer>
</template>

<script>
import { preferences, messages } from '@/config/preferences';

export default {
  name: "FooterComponent",
  data() {
    return {
      preferences
    };
  },
  computed: {
    t() {
      return messages[this.preferences.lang];
    }
  }
};
</script>

<style scoped>
.footer {
  background-color: #f8f9fa;
  padding: 15px 16px;
  text-align: center;
  border-top: 2px solid #007bff;
  width: 100%;
}

.footer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.footer-content p {
  margin: 0;
  color: #6c757d;
  font-size: 14px;
}
</style>