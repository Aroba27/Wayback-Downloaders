//On mobile devices the navbar closes on scrolling 
document.addEventListener("scroll", function () {
    var navbarCollapse = document.querySelector(".navbar-collapse");
  
    if (navbarCollapse.classList.contains("show")) {
      var bsCollapse = new bootstrap.Collapse(navbarCollapse, {
        toggle: false
      });
      bsCollapse.hide();
    }
  });
//On scrolling shadow is added to header
const navbar = document.querySelector('.navbar-container');
window.addEventListener('scroll', function () {
    if (window.scrollY > 0) {
      navbar.classList.add('scroll-shadow');
    } else {
      navbar.classList.remove('scroll-shadow');
    }
  } 
);
  // Counter Animation
$(document).ready(function () {
    let hasAnimated = false;
  
    function isElementInViewport(el) {
      const rect = el.getBoundingClientRect();
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
      );
    }
  
    $(window).on('scroll', function () {
      if (!hasAnimated) {
        $('.services-counter').each(function () {
          if (isElementInViewport(this)) {
            $('.countdown-content').each(function () {
              const $this = $(this);
              const countValue = parseInt($this.text(), 10); 
              $this.prop('Counter', 0).animate({
                Counter: countValue
              }, {
                duration: 5000,
                easing: 'swing',
                step: function (now) {
                  $this.text(Math.ceil(now) + '+'); 
                }
              });
            });
            hasAnimated = true; 
          }
        });
      }
    });
  });
  // Scroll Up Button
document.addEventListener('DOMContentLoaded', () => {
  const scrollUpBtn = document.getElementById('scrollup-btn');
  let scrollPosition = 0;

  const scrollToTop = () => {
    scrollPosition = window.scrollY;
    if (scrollPosition > 100) {
      scrollUpBtn.style.opacity = 1;
    } else {
      scrollUpBtn.style.opacity = 0;
    }
  };

  window.addEventListener('scroll', scrollToTop);
  scrollToTop(); 

  scrollUpBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});