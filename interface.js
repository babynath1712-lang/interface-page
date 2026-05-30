/* ============================================
   NEXORA DASHBOARD INTERFACE — JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Sidebar Toggle ---
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileClose = document.getElementById('mobile-close');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('mobile-overlay');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openSidebar);
  if (mobileClose) mobileClose.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);


  // --- Interactive Nav Items ---
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item:not(.logout-btn)');
  
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault(); // Prevent jump for demo
      // Remove active from all
      navItems.forEach(nav => nav.classList.remove('active'));
      // Add to clicked
      item.classList.add('active');
      
      // Auto-close on mobile when a link is clicked
      if (window.innerWidth <= 768) {
        closeSidebar();
      }
    });
  });


  // --- Parallax Orbs (subtle effect based on mouse movement) ---
  const orbs = document.querySelectorAll('.orb');
  const mainContent = document.querySelector('.dash-main');

  if (mainContent && orbs.length > 0) {
    mainContent.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      
      orbs.forEach((orb, i) => {
        const speed = (i + 1) * 8;
        orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    }, { passive: true });
  }

  
  // --- Simple Search Focus Shortcut (⌘K) ---
  document.addEventListener('keydown', (e) => {
    // Check for Cmd/Ctrl + K
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      const searchInput = document.querySelector('.search-wrap input');
      if (searchInput) searchInput.focus();
    }
  });

  // --- Toast Notification System ---
  function showToast(message, type = 'success') {
    let toast = document.getElementById('dash-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'dash-toast';
      Object.assign(toast.style, {
        position: 'fixed', bottom: '30px', right: '30px', zIndex: '9999',
        display: 'flex', alignItems: 'center', gap: '10px',
        padding: '12px 20px', background: 'rgba(17,17,24,0.95)',
        backdropFilter: 'blur(10px)', border: '1px solid rgba(129,140,248,0.3)',
        borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        color: '#f0f0f5', fontSize: '0.85rem', fontWeight: '500',
        transform: 'translateY(100px)', opacity: '0',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
      });
      document.body.appendChild(toast);
    }
    
    // Set icon based on type
    const icons = {
      success: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" color="#34d399"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 4L12 14.01l-3-3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" color="#818cf8"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 16v-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="8" r="1" fill="currentColor"/></svg>'
    };

    toast.innerHTML = `${icons[type] || icons.info} <span>${message}</span>`;
    
    // Animate in
    setTimeout(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    }, 10);

    // Auto animate out
    clearTimeout(toast.hideTimeout);
    toast.hideTimeout = setTimeout(() => {
      toast.style.transform = 'translateY(100px)';
      toast.style.opacity = '0';
    }, 3000);
  }

  // --- Button Functionality ---
  
  // User Profile Dropdown Toggle
  const userProfile = document.querySelector('.user-profile');
  if (userProfile) {
    userProfile.addEventListener('click', () => {
      showToast('User profile menu toggled.', 'info');
    });
  }

  // Search Input (Simulate search on enter)
  const searchInput = document.querySelector('.search-wrap input');
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && searchInput.value.trim() !== '') {
        showToast(`Searching for "${searchInput.value}"...`, 'info');
        searchInput.value = ''; // clear after search
        searchInput.blur();
      }
    });
  }

  // Export Button
  const exportBtn = document.querySelector('.table-widget .btn-outline');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      showToast('Exporting data to CSV...', 'success');
    });
  }

  // --- Chart Dropdown Animation Trigger ---
  const chartSelect = document.querySelector('.dash-select');
  const chartLine = document.querySelector('.chart-line');
  const chartArea = document.querySelector('.chart-area');
  const chartPoints = document.querySelectorAll('.data-point');

  if (chartSelect && chartLine && chartArea) {
    chartSelect.addEventListener('change', () => {
      // Simulate fetching new data by resetting animations
      
      // Reset animations
      chartLine.style.animation = 'none';
      chartArea.style.animation = 'none';
      chartPoints.forEach(p => p.style.animation = 'none');
      
      // Force reflow
      void chartLine.offsetWidth;
      
      // Re-apply animations
      chartLine.style.animation = 'drawChart 1.5s ease-out forwards';
      chartArea.style.animation = 'fadeChart 1s ease-out 0.5s forwards';
      chartPoints.forEach((p, index) => {
        p.style.animation = `popPoint 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.3 + (index * 0.2)}s forwards`;
      });

      showToast(`Chart updated for: ${chartSelect.value}`, 'success');
    });
  }

});
