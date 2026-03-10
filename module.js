(function() {
  'use strict';

  // Wait for DOM to be ready
  function init() {
    initMobileToggle();
    initDesktopMenu();
    initMobileColumnDropdowns();
  }

  // ========================================
  // MOBILE TOGGLE
  // ========================================
  function initMobileToggle() {
    const toggle = document.querySelector('.mega-menu__mobile-toggle');
    const megaMenu = document.querySelector('.mega-menu');
    
    if (!toggle) return;

    toggle.addEventListener('click', function() {
      const isOpen = document.body.classList.toggle('mega-menu-mobile-open');
      toggle.setAttribute('aria-expanded', isOpen);
    });

    // Close on Escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && document.body.classList.contains('mega-menu-mobile-open')) {
        document.body.classList.remove('mega-menu-mobile-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ========================================
  // DESKTOP MENU
  // ========================================
  function initDesktopMenu() {
    const menuItems = document.querySelectorAll('.mega-menu__item--has-dropdown');
    const dropdowns = document.querySelectorAll('.mega-menu__dropdown');
    const dropdownsContainer = document.querySelector('.mega-menu__dropdowns-container');
    let currentOpenItem = null;
    let currentOpenDropdown = null;
    let closeTimer = null;
    
    // Check if mobile
    const isMobile = () => window.innerWidth < 768;
    
    // Store original parent for dropdowns
    const dropdownOriginalParent = dropdownsContainer;
    
    // Function to move dropdowns based on screen size
    function repositionDropdowns() {
      if (isMobile()) {
        // Move each dropdown under its corresponding menu item
        menuItems.forEach(item => {
          const dropdownId = item.getAttribute('data-dropdown-id');
          const dropdown = document.querySelector(`.mega-menu__dropdown[data-dropdown-id="${dropdownId}"]`);
          if (dropdown && dropdown.parentElement !== item) {
            item.appendChild(dropdown);
          }
        });
      } else {
        // Move dropdowns back to container
        dropdowns.forEach(dropdown => {
          if (dropdown.parentElement !== dropdownOriginalParent) {
            dropdownOriginalParent.appendChild(dropdown);
          }
        });
      }
    }
    
    // Initial positioning
    repositionDropdowns();
    
    // Reposition on resize
    let resizeTimer;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(repositionDropdowns, 150);
    });

    menuItems.forEach(item => {
      const link = item.querySelector('.mega-menu__link');
      const toggle = item.querySelector('.mega-menu__item-toggle');
      const dropdownId = item.getAttribute('data-dropdown-id');
      const dropdown = document.querySelector(`.mega-menu__dropdown[data-dropdown-id="${dropdownId}"]`);

      if (!dropdown) return;

      // Mouse enter menu item (desktop only)
      item.addEventListener('mouseenter', function() {
        if (isMobile()) return;
        
        clearTimeout(closeTimer);
        
        // Close other open dropdowns
        if (currentOpenDropdown && currentOpenDropdown !== dropdown) {
          currentOpenDropdown.classList.remove('active');
        }
        if (currentOpenItem && currentOpenItem !== item) {
          currentOpenItem.classList.remove('mega-menu__item--open');
          const prevToggle = currentOpenItem.querySelector('.mega-menu__item-toggle');
          if (prevToggle) prevToggle.setAttribute('aria-expanded', 'false');
        }

        // Open this dropdown
        dropdown.classList.add('active');
        item.classList.add('mega-menu__item--open');
        if (toggle) toggle.setAttribute('aria-expanded', 'true');
        currentOpenItem = item;
        currentOpenDropdown = dropdown;
      });

      // Mouse leave menu item (desktop only)
      item.addEventListener('mouseleave', function() {
        if (isMobile()) return;
        
        closeTimer = setTimeout(() => {
          dropdown.classList.remove('active');
          item.classList.remove('mega-menu__item--open');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
          if (currentOpenItem === item) {
            currentOpenItem = null;
            currentOpenDropdown = null;
          }
        }, 150);
      });

      // Mouse enter dropdown (desktop only)
      dropdown.addEventListener('mouseenter', function() {
        if (isMobile()) return;
        
        clearTimeout(closeTimer);
        dropdown.classList.add('active');
        item.classList.add('mega-menu__item--open');
        if (toggle) toggle.setAttribute('aria-expanded', 'true');
      });

      // Mouse leave dropdown (desktop only)
      dropdown.addEventListener('mouseleave', function() {
        if (isMobile()) return;
        
        closeTimer = setTimeout(() => {
          dropdown.classList.remove('active');
          item.classList.remove('mega-menu__item--open');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
          if (currentOpenItem === item) {
            currentOpenItem = null;
            currentOpenDropdown = null;
          }
        }, 150);
      });

      // Click toggle button (for mobile and desktop)
      if (toggle) {
        toggle.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          
          const isOpen = item.classList.contains('mega-menu__item--open');
          
          if (isOpen) {
            dropdown.classList.remove('active');
            item.classList.remove('mega-menu__item--open');
            toggle.setAttribute('aria-expanded', 'false');
            currentOpenItem = null;
            currentOpenDropdown = null;
          } else {
            // Close other dropdowns
            if (currentOpenDropdown && currentOpenDropdown !== dropdown) {
              currentOpenDropdown.classList.remove('active');
            }
            if (currentOpenItem && currentOpenItem !== item) {
              currentOpenItem.classList.remove('mega-menu__item--open');
              const prevToggle = currentOpenItem.querySelector('.mega-menu__item-toggle');
              if (prevToggle) prevToggle.setAttribute('aria-expanded', 'false');
            }
            
            dropdown.classList.add('active');
            item.classList.add('mega-menu__item--open');
            toggle.setAttribute('aria-expanded', 'true');
            currentOpenItem = item;
            currentOpenDropdown = dropdown;
          }
        });
      }
    });

    // Close on click outside
    document.addEventListener('click', function(e) {
      const megaMenu = document.querySelector('.mega-menu');
      if (megaMenu && !megaMenu.contains(e.target) && currentOpenDropdown) {
        currentOpenDropdown.classList.remove('active');
        if (currentOpenItem) {
          currentOpenItem.classList.remove('mega-menu__item--open');
          const toggle = currentOpenItem.querySelector('.mega-menu__item-toggle');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
        currentOpenItem = null;
        currentOpenDropdown = null;
      }
    });

    // Close on Escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && currentOpenDropdown) {
        currentOpenDropdown.classList.remove('active');
        if (currentOpenItem) {
          currentOpenItem.classList.remove('mega-menu__item--open');
          const toggle = currentOpenItem.querySelector('.mega-menu__item-toggle');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
        currentOpenItem = null;
        currentOpenDropdown = null;
      }
    });
  }

  // ========================================
  // MOBILE COLUMN DROPDOWNS
  // ========================================
  function initMobileColumnDropdowns() {
    const isMobile = () => window.innerWidth < 768;
    const columnExpandButtons = document.querySelectorAll('.mega-menu__column-expand');

    columnExpandButtons.forEach(button => {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();

        // Only work on mobile
        if (!isMobile()) return;

        const column = button.closest('.mega-menu__column');
        if (!column) return;

        const isExpanded = column.classList.contains('mega-menu__column--expanded');
        const sublist = column.querySelector('.mega-menu__sublist');

        if (isExpanded) {
          // Collapse
          column.classList.remove('mega-menu__column--expanded');
          button.setAttribute('aria-expanded', 'false');
          if (sublist) {
            sublist.style.maxHeight = '0px';
          }
        } else {
          // Collapse all other columns in this dropdown first
          const parentDropdown = column.closest('.mega-menu__dropdown');
          if (parentDropdown) {
            const allColumns = parentDropdown.querySelectorAll('.mega-menu__column--expanded');
            allColumns.forEach(col => {
              col.classList.remove('mega-menu__column--expanded');
              const colButton = col.querySelector('.mega-menu__column-expand');
              const colSublist = col.querySelector('.mega-menu__sublist');
              if (colButton) colButton.setAttribute('aria-expanded', 'false');
              if (colSublist) colSublist.style.maxHeight = '0px';
            });
          }

          // Expand
          column.classList.add('mega-menu__column--expanded');
          button.setAttribute('aria-expanded', 'true');
          if (sublist) {
            sublist.style.maxHeight = sublist.scrollHeight + 'px';
          }
        }
      });
    });

    // Handle resize to reset states
    let resizeTimer;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!isMobile()) {
          // Reset all expanded states on desktop
          document.querySelectorAll('.mega-menu__column--expanded').forEach(col => {
            col.classList.remove('mega-menu__column--expanded');
            const button = col.querySelector('.mega-menu__column-expand');
            const sublist = col.querySelector('.mega-menu__sublist');
            if (button) button.setAttribute('aria-expanded', 'false');
            if (sublist) sublist.style.maxHeight = '';
          });
        }
      }, 150);
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

if (window.innerWidth < 768) {
  document
    .querySelector('.header_container')
    .prepend(document.querySelector('.mega-menu__mobile-toggle'));
}