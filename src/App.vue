<template>
  <div class="app-shell">
    <header class="topbar">
      <h1>Student Manager</h1>

      <nav class="nav-actions">
        <RouterLink
          to="/students"
          class="nav-btn"
          exact-active-class="active"
        >
          Student List
        </RouterLink>

        <RouterLink
          to="/students/add"
          class="nav-btn"
          exact-active-class="active"
        >
          Add Student
        </RouterLink>
      </nav>
    </header>

    <main class="page-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.topbar h1 {
  margin: 0;
  font-size: 28px;
}

.nav-actions {
  display: flex;
  gap: 12px;
}

.nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;
  border: 1px solid #d0d7de;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
  font-weight: 600;
  color: #000;
  text-decoration: none;
}

.nav-btn.active {
  background: #0d6efd;
  border-color: #0d6efd;
  color: #fff;
}

.page-content {
  border-radius: 12px;
}

@media (max-width: 640px) {
  .app-shell {
    padding: 16px;
  }

  .topbar {
    flex-direction: column;
    align-items: stretch;
  }

  .nav-actions {
    width: 100%;
  }

  .nav-btn {
    flex: 1;
  }
}
</style>
