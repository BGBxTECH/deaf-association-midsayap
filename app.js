// Deaf Association of Midsayap — interactive features
(function () {
  'use strict';

  // Logo: set every .logo-img from the single data URI in logo.js
  if (typeof DAM_LOGO !== 'undefined' && DAM_LOGO) {
    document.querySelectorAll('img.logo-img').forEach(function (img) {
      img.src = DAM_LOGO;
    });
  }

  // Deaf Awareness Week poster
  if (typeof DAM_DAW_POSTER !== 'undefined' && DAM_DAW_POSTER) {
    var dawImg = document.getElementById('daw-poster');
    if (dawImg) dawImg.src = DAM_DAW_POSTER;
  }

  // Mobile menu
  var menuBtn = document.getElementById('menu-btn');
  var nav = document.getElementById('main-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Fingerspelling tool
  var handshapes = window.FSL_HANDSHAPES || {};
  function handshapeFor(ch) {
    return handshapes[ch] || null;
  }
  var input = document.getElementById('spell-input');
  var output = document.getElementById('spell-output');
  var spellBtn = document.getElementById('spell-btn');
  var clearBtn = document.getElementById('spell-clear');
  function renderSpelling() {
    if (!input || !output) return;
    var text = (input.value || '').toUpperCase().replace(/[^A-Z ]/g, '');
    if (!text.trim()) {
      output.innerHTML = '<p class="spell-empty">Your fingerspelling will appear here — big, clear letters you can practice with.</p>';
      return;
    }
    output.innerHTML = '';
    text.split('').forEach(function (ch) {
      if (ch === ' ') {
        var sp = document.createElement('span');
        sp.className = 'spell-space';
        sp.setAttribute('aria-hidden', 'true');
        output.appendChild(sp);
      } else {
        var el = document.createElement('span');
        el.className = 'spell-letter';
        el.setAttribute('role', 'img');
        var photo = handshapeFor(ch);
        if (photo) {
          el.classList.add('has-photo');
          var img = document.createElement('img');
          img.src = photo;
          img.alt = '';
          var label = document.createElement('span');
          label.className = 'spell-letter-label';
          label.textContent = ch;
          el.appendChild(img);
          el.appendChild(label);
          el.setAttribute('aria-label', 'Letter ' + ch + ' handshape');
        } else {
          el.textContent = ch;
          el.setAttribute('aria-label', 'Letter ' + ch);
        }
        output.appendChild(el);
      }
    });
  }
  if (spellBtn) spellBtn.addEventListener('click', renderSpelling);
  if (input) input.addEventListener('input', renderSpelling);
  if (input) input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); renderSpelling(); }
  });
  if (clearBtn) clearBtn.addEventListener('click', function () {
    if (input) { input.value = ''; input.focus(); }
    renderSpelling();
  });

  // Alphabet grid
  var grid = document.getElementById('alphabet-grid');
  var big = document.getElementById('letter-big');
  var photoEl = document.getElementById('letter-photo');
  var nameEl = document.getElementById('letter-name');
  var descEl = document.getElementById('letter-desc');
  var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  if (grid) {
    letters.forEach(function (ch) {
      var b = document.createElement('button');
      b.type = 'button';
      var photo = handshapeFor(ch);
      if (photo) {
        b.classList.add('has-photo');
        var img = document.createElement('img');
        img.src = photo;
        img.alt = '';
        img.loading = 'lazy';
        var badge = document.createElement('span');
        badge.className = 'alpha-badge';
        badge.textContent = ch;
        b.appendChild(img);
        b.appendChild(badge);
      } else {
        b.textContent = ch;
      }
      b.setAttribute('role', 'listitem');
      b.setAttribute('aria-label', 'Letter ' + ch);
      b.addEventListener('click', function () {
        grid.querySelectorAll('button').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        if (photoEl && photo) {
          photoEl.src = photo;
          photoEl.alt = 'FSL handshape for the letter ' + ch;
          photoEl.hidden = false;
          if (big) big.hidden = true;
        } else {
          if (photoEl) photoEl.hidden = true;
          if (big) { big.hidden = false; big.textContent = ch; }
        }
        if (nameEl) nameEl.textContent = 'Letter ' + ch;
        if (descEl) {
          if (ch === 'J') descEl.textContent = 'J moves: form the I handshape (little finger up), then draw a small hook in the air, like writing the letter J.';
          else if (ch === 'Z') descEl.textContent = 'Z moves: point your index finger and draw the letter Z in the air — across, diagonal, across.';
          else descEl.textContent = 'Practice the handshape for ' + ch + ' slowly, palm facing the person you are signing to. Clear and steady beats fast — and always fingerspell names the same way each time.';
        }
      });
      grid.appendChild(b);
    });
    // Show letter A's handshape in the viewer on first load, if available
    var firstPhoto = handshapeFor('A');
    if (photoEl && firstPhoto) {
      photoEl.src = firstPhoto;
      photoEl.alt = 'FSL handshape for the letter A';
      photoEl.hidden = false;
      if (big) big.hidden = true;
      var firstBtn = grid.querySelector('button');
      if (firstBtn) firstBtn.classList.add('active');
    }
  }

  // Embedded videos — part files load only when a visitor taps Play
  function b64ToBlob(b64, mime) {
    var byteChars = atob(b64);
    var sliceSize = 65536;
    var parts = [];
    for (var off = 0; off < byteChars.length; off += sliceSize) {
      var slice = byteChars.slice(off, off + sliceSize);
      var nums = new Array(slice.length);
      for (var i = 0; i < slice.length; i++) nums[i] = slice.charCodeAt(i);
      parts.push(new Uint8Array(nums));
    }
    return new Blob(parts, { type: mime });
  }
  function loadVideoParts(prefix, total, next, done, fail) {
    if (next > total) { done(); return; }
    var s = document.createElement('script');
    s.src = prefix + next + '.js';
    s.onload = function () { loadVideoParts(prefix, total, next + 1, done, fail); };
    s.onerror = fail;
    document.body.appendChild(s);
  }
  function wireVideoPlayer(playBtnId, videoId, statusId, prefix, partsVar, total) {
    var playBtn = document.getElementById(playBtnId);
    var video = document.getElementById(videoId);
    var statusEl = document.getElementById(statusId);
    if (!playBtn || !video) return;
    var videoLoaded = false;
    var videoLoading = false;
    playBtn.addEventListener('click', function () {
      if (videoLoaded) { video.play(); return; }
      if (videoLoading) return;
      videoLoading = true;
      if (statusEl) statusEl.textContent = 'Loading video…';
      loadVideoParts(prefix, total, 1, function () {
        try {
          var blob = b64ToBlob(window[partsVar].join(''), 'video/mp4');
          video.src = URL.createObjectURL(blob);
          videoLoaded = true;
          playBtn.hidden = true;
          if (statusEl) statusEl.textContent = '';
          var p = video.play();
          if (p && p.catch) p.catch(function () {
            // The browser can refuse play() once the tap's gesture has
            // expired during the async part-file load — show the Play
            // button again so one more tap starts it straight away.
            playBtn.hidden = false;
          });
        } catch (e) {
          videoLoading = false;
          if (statusEl) statusEl.textContent = 'Sorry, the video could not be loaded. Please try again.';
        }
      }, function () {
        videoLoading = false;
        if (statusEl) statusEl.textContent = 'Sorry, the video could not be loaded. Please check your connection and try again.';
      });
    });
  }
  // Latest update video (FSL Midsayap, 6 part files)
  wireVideoPlayer('update-play', 'update-video', 'update-status', 'fsl-video-part', 'DAM_VIDEO_PARTS', 6);
  // Christmas Party invitation video (3 part files)
  wireVideoPlayer('christmas-play', 'christmas-video', 'christmas-status', 'christmas-video-part', 'DAM_CHRISTMAS_VIDEO_PARTS', 3);

  // Photo galleries — fill photos from their data files + shared lightbox
  var GALLERIES = {};
  if (typeof DAM_PHOTOS_IDPD !== 'undefined') GALLERIES.idpd = DAM_PHOTOS_IDPD;
  if (typeof DAM_PHOTOS_SINUGBA !== 'undefined') GALLERIES.sinugba = DAM_PHOTOS_SINUGBA;
  if (typeof DAM_PHOTOS_CIVIC !== 'undefined') GALLERIES.civic = DAM_PHOTOS_CIVIC;
  var galleryImgs = document.querySelectorAll('img.gallery-photo');
  galleryImgs.forEach(function (img) {
    var photos = GALLERIES[img.getAttribute('data-gallery')];
    var idx = parseInt(img.getAttribute('data-idx'), 10);
    if (photos && photos[idx]) img.src = photos[idx];
  });
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCount = document.getElementById('lightbox-count');
  var currentGallery = null;
  var currentPhoto = 0;
  function showPhoto(galleryKey, idx) {
    var photos = GALLERIES[galleryKey];
    if (!lightbox || !lightboxImg || !photos) return;
    currentGallery = galleryKey;
    currentPhoto = (idx + photos.length) % photos.length;
    lightboxImg.src = photos[currentPhoto];
    var gridImg = document.querySelector('img.gallery-photo[data-gallery="' + galleryKey + '"][data-idx="' + currentPhoto + '"]');
    lightboxImg.alt = (gridImg && gridImg.alt) || ('Photo ' + (currentPhoto + 1));
    if (lightboxCount) lightboxCount.textContent = 'Photo ' + (currentPhoto + 1) + ' of ' + photos.length;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.gallery-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showPhoto(btn.getAttribute('data-gallery'), parseInt(btn.getAttribute('data-idx'), 10));
    });
  });
  var lbClose = document.getElementById('lightbox-close');
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  var lbPrev = document.getElementById('lightbox-prev');
  if (lbPrev) lbPrev.addEventListener('click', function (e) { e.stopPropagation(); showPhoto(currentGallery, currentPhoto - 1); });
  var lbNext = document.getElementById('lightbox-next');
  if (lbNext) lbNext.addEventListener('click', function (e) { e.stopPropagation(); showPhoto(currentGallery, currentPhoto + 1); });
  if (lightbox) lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPhoto(currentGallery, currentPhoto - 1);
    if (e.key === 'ArrowRight') showPhoto(currentGallery, currentPhoto + 1);
  });

  // Officer-post photos (supabase-updates.js) open in the same lightbox.
  window.DAM_openLightbox = function (photos, idx) {
    if (!photos || !photos.length) return;
    GALLERIES.__live = photos;
    showPhoto('__live', idx || 0);
  };

  // Copy-my-message tool (no message is sent from this page)
  var copyBtn = document.getElementById('copy-msg');
  var status = document.getElementById('copy-status');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var name = (document.getElementById('msg-name') || {}).value || '';
    var topic = (document.getElementById('msg-topic') || {}).value || '';
    var text = (document.getElementById('msg-text') || {}).value || '';
    var msg = 'Hello, Deaf Association of Midsayap! My name is ' + (name.trim() || '[your name]') +
      '. I am writing about: ' + topic + '. ' + (text.trim() || '');
    var done = function () {
      if (status) status.textContent = 'Copied! Now paste it into Facebook Messenger to send it to us.';
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).then(done, function () {
        if (status) status.textContent = 'Copy did not work in this browser — please select and copy your message manually.';
      });
    } else if (status) {
      status.textContent = 'Copy is not available in this browser — please select and copy your message manually.';
    }
  });
})();
