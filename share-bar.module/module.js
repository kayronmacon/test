function copyPageUrl(event) {
    event.preventDefault();
    const url = window.location.href;
    const copyNotification = document.getElementById('p-copy-notification');
    
    navigator.clipboard.writeText(url).then(() => {
      // Add show class to notification
      copyNotification.classList.add('show');
      
      const link = event.target.closest('.m-share-bar__copy-link');
      const originalTitle = link.title;
      console.log(originalTitle);
      link.title = "Copied!";
      
      // Reset title and hide notification after 2 seconds
      setTimeout(() => {
        link.title = originalTitle;
        copyNotification.classList.remove('show');
      }, 2000);
    });
  }
  
  // Make sure this runs when the DOM is ready
  document.addEventListener('DOMContentLoaded', function() {
    // Find all copy buttons/links (update the selector to match your elements)
    const copyButtons = document.querySelectorAll('.m-share-bar__copy-link');
    
    // Add click event listeners to each button
    copyButtons.forEach(button => {
      button.addEventListener('click', copyPageUrl);
    });
  });