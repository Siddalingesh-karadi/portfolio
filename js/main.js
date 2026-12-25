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

  // 2. Animated active underline inside the navigation bar
  if (nav) {
    var indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    nav.insertBefore(indicator, nav.firstChild);

    var navLinks = nav.querySelectorAll('a');
    var activeLink = nav.querySelector('a[aria-current="page"]');
    var indicatorReady = false;

    function moveIndicator(target, animate) {
      if (!target || window.innerWidth <= 768) {
        indicator.style.opacity = '0';
        return;
      }
      var navRect = nav.getBoundingClientRect();
      var linkRect = target.getBoundingClientRect();
      if (!animate) {
        indicator.classList.remove('is-animated');
      } else {
        indicator.classList.add('is-animated');
      }
      indicator.style.width = linkRect.width + 'px';
      indicator.style.transform = 'translate3d(' + (linkRect.left - navRect.left) + 'px, 0, 0)';
      indicator.style.opacity = '1';
      nav.classList.add('has-indicator');
    }

    if (activeLink) {
      window.requestAnimationFrame(function () {
        moveIndicator(activeLink, false);
        window.requestAnimationFrame(function () {
          indicatorReady = true;
          indicator.classList.add('is-animated');
        });
      });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          moveIndicator(activeLink, false);
          indicatorReady = true;
        });
      }
    }

    navLinks.forEach(function (link) {
      link.addEventListener('mouseenter', function () {
        moveIndicator(link, indicatorReady);
      });
      link.addEventListener('focus', function () {
        moveIndicator(link, indicatorReady);
      });
    });

    nav.addEventListener('mouseleave', function () {
      moveIndicator(activeLink, indicatorReady);
    });

    nav.addEventListener('focusout', function (e) {
      if (!nav.contains(e.relatedTarget)) {
        moveIndicator(activeLink, indicatorReady);
      }
    });

    window.addEventListener('resize', function () {
      moveIndicator(activeLink, false);
    });
  }

  // 3. Smooth architectural grid-line highlight following cursor in hero
  var heroWrap = document.querySelector('.hero-wrap');
  if (heroWrap && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;
    var rafId = null;
    var initialized = false;

    function animateGrid() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      heroWrap.style.setProperty('--mx', currentX.toFixed(1) + 'px');
      heroWrap.style.setProperty('--my', currentY.toFixed(1) + 'px');

      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        rafId = window.requestAnimationFrame(animateGrid);
      } else {
        rafId = null;
      }
    }

    heroWrap.addEventListener('pointerenter', function (e) {
      var rect = heroWrap.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (!initialized) {
        currentX = targetX;
        currentY = targetY;
        initialized = true;
      }
      heroWrap.style.setProperty('--grid-opacity', '1');
      if (!rafId) rafId = window.requestAnimationFrame(animateGrid);
    });

    heroWrap.addEventListener('pointermove', function (e) {
      var rect = heroWrap.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      heroWrap.style.setProperty('--grid-opacity', '1');
      if (!rafId) rafId = window.requestAnimationFrame(animateGrid);
    });

    heroWrap.addEventListener('pointerleave', function () {
      heroWrap.style.setProperty('--grid-opacity', '0');
    });
  }

  // 4. Interactive code block typing animation (exact 8-space alignment on line 6)
  var editorOutput = document.getElementById('editor-code');
  var replayBtn = document.getElementById('replay-code');
  var editorCaret = document.getElementById('editor-caret');
  var editorTimer = null;

  var codeTokens = [
    { c: 'tok-kw', t: 'const ' },
    { c: '', t: 'profile ' },
    { c: 'tok-punc', t: '= {\n' },
    { c: 'tok-prop', t: '  name' },
    { c: 'tok-punc', t: ': ' },
    { c: 'tok-str', t: "'Siddalingesh Karadi'" },
    { c: 'tok-punc', t: ',\n' },
    { c: 'tok-prop', t: '  education' },
    { c: 'tok-punc', t: ': ' },
    { c: 'tok-str', t: "'B.E. CSE, 2024–2028'" },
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
    { c: 'tok-punc', t: ',\n        ' },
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
    { c: 'tok-punc', t: ']\n' },
    { c: 'tok-punc', t: '};' }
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

      editorTimer = setTimeout(step, 20);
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

      function syncTopBtn() {
        $('#top').toggleClass('visible', window.scrollY > 300);
      }

      syncTopBtn();
      $(window).on('scroll', syncTopBtn);
      $('#top').on('click', function () {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });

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
            this.style.setProperty('--reveal-delay', Math.min((staggerIndex % 4) * 60, 180) + 'ms');
            $(this).addClass('is-pending');
            observer.observe(this);
            staggerIndex += 1;
          }
        });

        setTimeout(function () {
          $('.reveal.is-pending').removeClass('is-pending');
        }, 2000);
      }

      var $contactForm = $('#contact');
      var $status = $('#status');
      var emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

      function setFieldError($field, message) {
        var errId = $field.attr('aria-describedby');
        var $err = errId ? $('#' + errId) : $();
        if (message) {
          $field.attr('aria-invalid', 'true');
          $err.text(message).prop('hidden', false);
        } else {
          $field.removeAttr('aria-invalid');
          $err.text('').prop('hidden', true);
        }
      }

      function validateField(el) {
        var $field = $(el);
        var value = $.trim(el.value);
        if (el.name === 'name') {
          return value ? '' : 'Enter your name.';
        }
        if (el.name === 'email') {
          if (!value) return 'Enter your email address.';
          return emailPattern.test(value) ? '' : 'Enter a valid email address.';
        }
        if (el.name === 'message') {
          return value ? '' : 'Enter a message.';
        }
        return value ? '' : 'This field is required.';
      }

      if ($contactForm.length) {
        $contactForm.find('input, textarea').on('input', function () {
          if ($(this).attr('aria-invalid') === 'true') {
            setFieldError($(this), validateField(this));
          }
          $status.removeAttr('data-state').empty();
        });

        $contactForm.on('submit', function (e) {
          e.preventDefault();
          var form = this;
          var firstInvalid = null;

          $(form)
            .find('input, textarea')
            .each(function () {
              var msg = validateField(this);
              setFieldError($(this), msg);
              if (msg && !firstInvalid) {
                firstInvalid = this;
              }
            });

          if (firstInvalid) {
            $status.removeAttr('data-state').empty();
            firstInvalid.focus();
            return;
          }

          var name = $.trim(form.elements['name'].value);
          var email = $.trim(form.elements['email'].value);
          var message = $.trim(form.elements['message'].value);
          var mailtoUrl =
            'mailto:siddalingeshkaradi@gmail.com' +
            '?subject=' +
            encodeURIComponent('Message from ' + name) +
            '&body=' +
            encodeURIComponent(message + '\n\nReply to: ' + email);

          var link = document.createElement('a');
          link.href = mailtoUrl;
          link.textContent = 'open the email draft again';

          $status.attr('data-state', 'ok').empty();
          $status.append(
            document.createTextNode('Draft prepared for your email app. If it did not open, ')
          );
          $status.append(link);
          $status.append(document.createTextNode('.'));

          // To send directly from the page, replace this mailto step with a $.ajax POST to a Formspree endpoint.
          window.location.href = mailtoUrl;
        });
      }
    });
  }
})();
