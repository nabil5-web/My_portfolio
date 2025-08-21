 // Animate profile image on load
    document.addEventListener('DOMContentLoaded', function() {
      var profileImg = document.querySelector('.profile-img-wrapper img');
      if (profileImg) {
        profileImg.classList.add('animate__animated', 'animate__bounceIn');
      }
      // Flip card JS for skills
      document.querySelectorAll('.skill-flip-card').forEach(function(card) {
        card.addEventListener('click', function() {
          card.classList.toggle('flipped');
        });
        card.addEventListener('keypress', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            card.classList.toggle('flipped');
          }
        });
        card.setAttribute('tabindex', '0');
      });
    });
    // Navbar color change on scroll
    window.addEventListener('scroll', function() {
      var navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });