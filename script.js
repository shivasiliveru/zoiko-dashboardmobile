  
    document.addEventListener('DOMContentLoaded', function() {
      const openModalBtn = document.getElementById('openModalBtn');
      const closeModalBtn = document.getElementById('closeModalBtn');
      const modal = document.getElementById('popupModal');
      const modalOptions = document.querySelectorAll('.modal-option');

      // Open modal
      openModalBtn.addEventListener('click', openModal);
      openModalBtn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal();
        }
      });

      // Close modal
      closeModalBtn.addEventListener('click', closeModal);
      closeModalBtn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          closeModal();
        }
      });

      // Handle modal options
      modalOptions.forEach(option => {
        option.addEventListener('click', function() {
          // Remove active class from all options
          modalOptions.forEach(opt => opt.classList.remove('active'));
          // Add active class to clicked option
          this.classList.add('active');
          // Here you would typically redirect or perform some action
          console.log('Selected:', this.textContent.trim());
        });
        
        option.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
          }
        });
      });

      // Close modal when clicking outside
      window.addEventListener('click', function(e) {
        if (e.target === modal) {
          closeModal();
        }
      });

      // Close with Escape key
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
          closeModal();
        }
      });

      function openModal() {
        modal.style.display = 'flex';
        setTimeout(() => {
          modal.classList.add('show');
          modal.setAttribute('aria-hidden', 'false');
          openModalBtn.setAttribute('aria-expanded', 'true');
          // Focus first option when modal opens
          modalOptions[0].focus();
        }, 10);
      }

      function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
          modal.style.display = 'none';
          modal.setAttribute('aria-hidden', 'true');
          openModalBtn.setAttribute('aria-expanded', 'false');
          // Return focus to the button that opened the modal
          openModalBtn.focus();
        }, 300);
      }
    });
