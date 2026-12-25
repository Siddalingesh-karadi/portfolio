// Mobile navigation menu (works without jQuery)
(function () {
  var menuBtn = document.getElementById('menu');
  var nav = document.getElementById('site-nav') || document.querySelector('nav');

  if (!menuBtn || !nav) return;

  function setOpen(isOpen) {
    nav.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  }

  menuBtn.addEventListener('click', function () {
    setOpen(!nav.classList.contains('open'));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      menuBtn.focus();
    }
  });
})();

if (window.jQuery) {
  jQuery(function ($) {
    // Keep footer copyright year current
    $('#year').text(new Date().getFullYear());

    // Back-to-top button visibility and smooth scroll
    function toggleBackToTop() {
      $('#top').toggle(window.scrollY > 300);
    }

    toggleBackToTop();
    $(window).on('scroll', toggleBackToTop);
    $('#top').on('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Reveal sections and cards as they scroll into view
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            $(entry.target).removeClass('wait');
            observer.unobserve(entry.target);
          }
        });
      });

      $('.reveal').addClass('wait').each(function () {
        observer.observe(this);
      });
    }

    // Contact form validation and mailto draft
    var $contactForm = $('#contact');
    var $status = $('#status');
    var emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

    $contactForm.find('input, textarea').on('input', function () {
      $(this).removeAttr('aria-invalid');
    });

    $contactForm.on('submit', function (e) {
      e.preventDefault();
      var form = this;
      var valid = true;

      $(form).find('input, textarea').each(function () {
        var value = $.trim(this.value);
        var isInvalid = !value || (this.type === 'email' && !emailPattern.test(value));
        $(this).attr('aria-invalid', String(isInvalid));
        if (isInvalid) valid = false;
      });

      if (!valid) {
        $status.attr('data-state', 'error').text('Enter your name, a valid email and a message.');
        return;
      }

      var name = $.trim(form.elements['name'].value);
      var email = $.trim(form.elements['email'].value);
      var message = $.trim(form.elements['message'].value);

      $status.attr('data-state', 'ok').text('Opening your email app.');
      // To send directly from the page, replace this mailto step with a $.ajax POST to a Formspree endpoint.
      window.location.href =
        'mailto:siddalingeshkaradi@gmail.com' +
        '?subject=' + encodeURIComponent('Message from ' + name) +
        '&body=' + encodeURIComponent(message + '\n\nReply to: ' + email);
    });
  });
}
