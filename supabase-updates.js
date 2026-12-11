// Deaf Association of Midsayap — live updates from Supabase
// ---------------------------------------------------------------------------
// The public site keeps its 6 original updates hard-coded in index.html
// (they carry embedded videos and photo galleries that live only in the
// page). This script adds ONLY the updates officers publish afterwards in
// the officer admin: it fetches the published rows from Supabase and
// renders each one that is not already on the page, newest first, into
// the #live-updates container.
//
// Safety notes:
// - Read-only: only the public `anon` (publishable) key is used, and RLS
//   only ever returns status='published' rows to anonymous callers.
//   Drafts never appear here. No login, no writes.
// - If Supabase is unreachable the container simply stays empty and the
//   hard-coded updates are untouched — the page never breaks.
// - Officer-entered text is HTML-escaped before it is inserted, so a
//   body can never inject markup into the page.
// ---------------------------------------------------------------------------
(function () {
  'use strict';

  var SUPABASE_URL = 'https://bbrsdcpqyoiskpjuusub.supabase.co';
  var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJicnNkY3BxeW9pc2twanV1c3ViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MDUzNjAsImV4cCI6MjExMjQ4MTM2MH0.BgBfOQ9aQn2DBHXx9FjoamuD56XI_jeWsbMwcuQr71k';

  // Titles of the 6 updates already hard-coded in index.html. Anything
  // with one of these titles is skipped so it is never shown twice.
  var KNOWN_TITLES = [
    'Anniversary & Christmas Party',
    'New FSL: Midsayap — Wearing a Hat on Head',
    'Celebrating the International Day of Persons with Disabilities',
    'Sinugba Festival 2026 — Pista sa Banwa',
    'Civic Parade — Opening Salvo',
    'Deaf Awareness Week — Beyond Silence'
  ];

  function norm(s) {
    return (s || '').trim().toLowerCase();
  }
  function isKnown(title) {
    var t = norm(title);
    for (var i = 0; i < KNOWN_TITLES.length; i++) {
      if (norm(KNOWN_TITLES[i]) === t) return true;
    }
    return false;
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(u) {
    var raw = u.event_date || (u.created_at || '').slice(0, 10);
    if (!raw) return '';
    var parts = raw.split('-');
    if (parts.length !== 3) return raw;
    var months = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];
    var m = parseInt(parts[1], 10);
    if (!m || m < 1 || m > 12) return raw;
    return months[m - 1] + ' ' + parseInt(parts[2], 10) + ', ' + parts[0];
  }

  function bodyHtml(body) {
    var paras = String(body || '').split(/\n\s*\n/);
    var out = '';
    for (var i = 0; i < paras.length; i++) {
      var p = paras[i].trim();
      if (p) out += '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>';
    }
    return out;
  }

  function updateCardHtml(u, photos) {
    var eyebrow = formatDate(u);
    if (u.venue) eyebrow += (eyebrow ? ' · ' : '') + u.venue;
    var typeLabel = u.type === 'event' ? 'Event'
      : u.type === 'announcement' ? 'Announcement' : 'News';
    var html = '<section class="section live-update" aria-label="' + esc(u.title) + '">';
    html += '<div class="wrap">';
    if (eyebrow) html += '<p class="eyebrow center">' + esc(eyebrow) + '</p>';
    html += '<h2 class="center">' + esc(u.title) + '</h2>';
    html += '<p class="section-intro center">' + esc(typeLabel) + ' — posted by an officer of the Deaf Association of Midsayap.</p>';
    if (u.cover_photo_url) {
      html += '<p class="center"><img class="live-cover" src="' + esc(u.cover_photo_url) + '" alt="" loading="lazy"></p>';
    }
    html += '<div class="live-body">' + bodyHtml(u.body) + '</div>';
    if (photos && photos.length) {
      html += '<div class="live-photos">';
      for (var i = 0; i < photos.length; i++) {
        html += '<img src="' + esc(photos[i].public_url) + '" alt="' +
          esc(photos[i].caption || ('Photo ' + (i + 1) + ' from ' + u.title)) +
          '" loading="lazy">';
      }
      html += '</div>';
    }
    html += '</div></section>';
    return html;
  }

  function load() {
    var container = document.getElementById('live-updates');
    if (!container || !SUPABASE_ANON_KEY) return;
    if (typeof fetch === 'undefined') return;
    var headers = { apikey: SUPABASE_ANON_KEY };
    var updatesUrl = SUPABASE_URL +
      '/rest/v1/updates?status=eq.published&order=event_date.desc.nullslast,created_at.desc' +
      '&select=id,title,type,event_date,venue,body,cover_photo_url,created_at';
    fetch(updatesUrl, { headers: headers })
      .then(function (r) { if (!r.ok) throw new Error('updates ' + r.status); return r.json(); })
      .then(function (updates) {
        var fresh = [];
        for (var i = 0; i < updates.length; i++) {
          if (!isKnown(updates[i].title)) fresh.push(updates[i]);
        }
        if (!fresh.length) return;
        var ids = fresh.map(function (u) { return u.id; }).join(',');
        return fetch(SUPABASE_URL + '/rest/v1/update_photos?update_id=in.(' + ids + ')' +
          '&order=sort_order&select=update_id,public_url,caption', { headers: headers })
          .then(function (r) { if (!r.ok) throw new Error('photos ' + r.status); return r.json(); })
          .then(function (photos) {
            var byUpdate = {};
            for (var j = 0; j < photos.length; j++) {
              (byUpdate[photos[j].update_id] = byUpdate[photos[j].update_id] || []).push(photos[j]);
            }
            var html = '';
            for (var k = 0; k < fresh.length; k++) {
              html += updateCardHtml(fresh[k], byUpdate[fresh[k].id] || []);
            }
            container.innerHTML = html;
          });
      })
      .catch(function () { /* stay silent: hard-coded updates remain */ });
  }

  // Test hook (harmless in the browser): lets a check run the pure
  // helpers without a DOM or network.
  window.DAM_LIVE_UPDATES = {
    isKnown: isKnown, esc: esc, formatDate: formatDate,
    bodyHtml: bodyHtml, updateCardHtml: updateCardHtml
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load);
  } else {
    load();
  }
})();
