(function () {
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mobile navigation drawer (works without jQuery)
  var menuBtn = document.getElementById('menu');
  var nav = document.getElementById('site-nav');

  function setMenuOpen(isOpen) {
    if (!menuBtn || !nav) return;
    nav.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      setMenuOpen(!nav.classList.contains('open'));
    });

    nav.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A' && window.innerWidth <= 768) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (
        nav.classList.contains('open') &&
        !nav.contains(e.target) &&
        !menuBtn.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // 2. Animated active indicator inside the floating nav bar
  if (nav) {
    var indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    nav.insertBefore(indicator, nav.firstChild);

    var navLinks = nav.querySelectorAll('a');
    var activeLink = nav.querySelector('a[aria-current="page"]');

    function moveIndicator(target) {
      if (!target || window.innerWidth <= 768) {
        indicator.style.opacity = '0';
        return;
      }
      var navRect = nav.getBoundingClientRect();
      var linkRect = target.getBoundingClientRect();
      indicator.style.width = linkRect.width + 'px';
      indicator.style.transform = 'translateX(' + (linkRect.left - navRect.left) + 'px)';
      indicator.style.opacity = '1';
      nav.classList.add('has-indicator');
    }

    if (activeLink) {
      window.requestAnimationFrame(function () {
        moveIndicator(activeLink);
      });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          moveIndicator(activeLink);
        });
      }
    }

    navLinks.forEach(function (link) {
      link.addEventListener('mouseenter', function () {
        moveIndicator(link);
      });
      link.addEventListener('focus', function () {
        moveIndicator(link);
      });
    });

    nav.addEventListener('mouseleave', function () {
      moveIndicator(activeLink);
    });

    nav.addEventListener('focusout', function (e) {
      if (!nav.contains(e.relatedTarget)) {
        moveIndicator(activeLink);
      }
    });

    window.addEventListener('resize', function () {
      moveIndicator(activeLink);
    });
  }

  // 3. Hero cursor-following glow (desktop / fine pointers only)
  var heroWrap = document.querySelector('.hero-wrap');
  if (heroWrap && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    heroWrap.addEventListener('pointermove', function (e) {
      var rect = heroWrap.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      heroWrap.style.setProperty('--mx', x + 'px');
      heroWrap.style.setProperty('--my', y + 'px');
    });
  }

  // 4. Interactive code-editor typing animation (safe fallback: static text stays readable)
  var editorOutput = document.getElementById('editor-code');
  var replayBtn = document.getElementById('replay-code');
  var editorCaret = document.getElementById('editor-caret');
  var editorTimer = null;

  var codeTokens = [
    { c: 'tok-com', t: '// portfolio profile — real facts only\n' },
    { c: 'tok-kw', t: 'const ' },
    { c: '', t: 'developer ' },
    { c: 'tok-punc', t: '= {\n' },
    { c: 'tok-prop', t: '  name' },
    { c: 'tok-punc', t: ': ' },
    { c: 'tok-str', t: "'Siddalingesh Karadi'" },
    { c: 'tok-punc', t: ',\n' },
    { c: 'tok-prop', t: '  degree' },
    { c: 'tok-punc', t: ': ' },
    { c: 'tok-str', t: "'B.E. CSE (CGPA 8.4/10)'" },
    { c: 'tok-punc', t: ',\n' },
    { c: 'tok-prop', t: '  languages' },
    { c: 'tok-punc', t: ': [' },
    { c: 'tok-str', t: "'Java'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'C'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'Python'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'JS'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'SQL'" },
    { c: 'tok-punc', t: '],\n' },
    { c: 'tok-prop', t: '  web' },
    { c: 'tok-punc', t: ': [' },
    { c: 'tok-str', t: "'HTML'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'CSS'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'React'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'Node.js'" },
    { c: 'tok-punc', t: ',\n         ' },
    { c: 'tok-str', t: "'Express.js'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'Tailwind CSS'" },
    { c: 'tok-punc', t: '],\n' },
    { c: 'tok-prop', t: '  databases' },
    { c: 'tok-punc', t: ': [' },
    { c: 'tok-str', t: "'MongoDB'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'MySQL'" },
    { c: 'tok-punc', t: '],\n' },
    { c: 'tok-prop', t: '  tools' },
    { c: 'tok-punc', t: ': [' },
    { c: 'tok-str', t: "'Git'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'GitHub'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'Postman'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'VS Code'" },
    { c: 'tok-punc', t: '],\n' },
    { c: 'tok-prop', t: '  core' },
    { c: 'tok-punc', t: ': [' },
    { c: 'tok-str', t: "'Computer Networks'" },
    { c: 'tok-punc', t: ', ' },
    { c: 'tok-str', t: "'DBMS'" },
    { c: 'tok-punc', t: '],\n' },
    { c: 'tok-prop', t: '  seeking' },
    { c: 'tok-punc', t: ': ' },
    { c: 'tok-str', t: "'Software / Web Internships'" },
    { c: 'tok-punc', t: '\n};' }
  ];

  function renderFullCode() {
    if (!editorOutput) return;
    editorOutput.textContent = '';
    codeTokens.forEach(function (tok) {
      if (!tok.c) {
        editorOutput.appendChild(document.createTextNode(tok.t));
      } else {
        var span = document.createElement('span');
        span.className = tok.c;
        span.textContent = tok.t;
        editorOutput.appendChild(span);
      }
    });
    if (editorCaret) editorCaret.classList.add('done');
  }

  function playTyping() {
    if (!editorOutput) return;
    if (editorTimer) {
      clearTimeout(editorTimer);
      editorTimer = null;
    }

    if (prefersReducedMotion) {
      renderFullCode();
      return;
    }

    editorOutput.textContent = '';
    if (editorCaret) editorCaret.classList.remove('done');

    var tokenIdx = 0;
    var charIdx = 0;
    var currentNode = null;

    function step() {
      if (tokenIdx >= codeTokens.length) {
        if (editorCaret) editorCaret.classList.add('done');
        editorTimer = null;
        return;
      }

      var tok = codeTokens[tokenIdx];
      if (charIdx === 0) {
        if (!tok.c) {
          currentNode = document.createTextNode('');
          editorOutput.appendChild(currentNode);
        } else {
          var span = document.createElement('span');
          span.className = tok.c;
          editorOutput.appendChild(span);
          currentNode = span;
        }
      }

      // Type in small chunks for crisp, fast pacing.
      var chunk = tok.t.slice(charIdx, charIdx + 3);
      if (currentNode.nodeType === 3) {
        currentNode.nodeValue += chunk;
      } else {
        currentNode.textContent += chunk;
      }
      charIdx += chunk.length;

      if (charIdx >= tok.t.length) {
        tokenIdx += 1;
        charIdx = 0;
      }

      editorTimer = setTimeout(step, 24);
    }

    step();
  }

  if (editorOutput) {
    playTyping();
    if (replayBtn) {
      replayBtn.addEventListener('click', playTyping);
    }
  }

  // 5. Print buttons on Resume & Bio-data pages
  var printBtns = document.querySelectorAll('[data-print]');
  printBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.print();
    });
  });

  // 6. jQuery-powered enhancements (year, back-to-top, scroll reveals, contact form)
  if (window.jQuery) {
    jQuery(function ($) {
      $('#year').text(new Date().getFullYear());

      // Back-to-top toggle
      function syncTopBtn() {
        $('#top').toggleClass('visible', window.scrollY > 300);
      }

      syncTopBtn();
      $(window).on('scroll', syncTopBtn);
      $('#top').on('click', function () {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });

      // Staggered scroll reveals (only hides elements strictly below the viewport)
      if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        var $reveals = $('.reveal');
        var viewportBottom = window.innerHeight || document.documentElement.clientHeight;
        var observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                $(entry.target).removeClass('is-pending');
                observer.unobserve(entry.target);
              }
            });
          },
          { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
        );

        var staggerIndex = 0;
        $reveals.each(function () {
          var rect = this.getBoundingClientRect();
          if (rect.top > viewportBottom - 20) {
            this.style.setProperty('--reveal-delay', Math.min((staggerIndex % 4) * 70, 210) + 'ms');
            $(this).addClass('is-pending');
            observer.observe(this);
            staggerIndex += 1;
          }
        });

        // Safety fallback so content can never stay stuck invisible
        setTimeout(function () {
          $('.reveal.is-pending').removeClass('is-pending');
        }, 2200);
      }

      // Contact form validation and mailto draft
      var $contactForm = $('#contact');
      var $status = $('#status');
      var emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

      if ($contactForm.length) {
        $contactForm.find('input, textarea').on('input', function () {
          $(this).removeAttr('aria-invalid');
        });

        $contactForm.on('submit', function (e) {
          e.preventDefault();
          var form = this;
          var valid = true;

          $(form)
            .find('input, textarea')
            .each(function () {
              var value = $.trim(this.value);
              var isInvalid = !value || (this.type === 'email' && !emailPattern.test(value));
              $(this).attr('aria-invalid', String(isInvalid));
              if (isInvalid) valid = false;
            });

          if (!valid) {
            $status
              .attr('data-state', 'error')
              .text('Enter your name, a valid email and a message.');
            return;
          }

          var name = $.trim(form.elements['name'].value);
          var email = $.trim(form.elements['email'].value);
          var message = $.trim(form.elements['message'].value);

          $status.attr('data-state', 'ok').text('Opening your email app.');
          // To send directly from the page, replace this mailto step with a $.ajax POST to a Formspree endpoint.
          window.location.href =
            'mailto:siddalingeshkaradi@gmail.com' +
            '?subject=' +
            encodeURIComponent('Message from ' + name) +
            '&body=' +
            encodeURIComponent(message + '\n\nReply to: ' + email);
        });
      }
    });
  }
})();
