document.addEventListener('DOMContentLoaded', function() {
    var c1Dropdowns = document.querySelectorAll('.m-connect-1__item');
    c1Dropdowns.forEach(function(dropdown) {
      var anchor = dropdown.querySelector('.m-connect-1__anchor');
      anchor.addEventListener('click', function(e) {
        e.preventDefault(); 
        var c1DropdownContent = dropdown.querySelector('.m-connect-1__dropdown-content');
        if (c1DropdownContent.style.display === 'block') {
          c1DropdownContent.style.display = 'none';
        } else {
          closeAllDropdowns();
          c1DropdownContent.style.display = 'block';
        }
      });
    });
    function closeAllDropdowns() {
      c1Dropdowns.forEach(function(dropdown) {
        var c1DropdownContent = dropdown.querySelector('.m-connect-1__dropdown-content');
        c1DropdownContent.style.display = 'none';
      });
    }
    document.addEventListener('click', function(e) {
      var clickedInsideDropdown = false;
      c1Dropdowns.forEach(function(dropdown) {
        if (dropdown.contains(e.target)) {
          clickedInsideDropdown = true;
        }
      });
      if (!clickedInsideDropdown) {
        closeAllDropdowns();
      }
    });
  });