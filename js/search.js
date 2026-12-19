document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('site-search-form');
  var input = document.getElementById('search-query-input');
  var statusEl = document.getElementById('search-status');
  var resultsEl = document.getElementById('search-results');
  var items = window.__SEARCH_INDEX__ || [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function performSearch(rawQuery) {
    if (!statusEl || !resultsEl) return;
    var query = rawQuery.trim().toLowerCase();
    if (!query) {
      statusEl.textContent = '请输入关键词开始搜索。';
      resultsEl.innerHTML = '';
      return;
    }

    var terms = query.split(/\s+/).filter(Boolean);
    var matched = items.filter(function (item) {
      var haystack = (item.type + ' ' + item.title + ' ' + item.summary + ' ' + item.tags.join(' ')).toLowerCase();
      return terms.every(function (t) {
        return haystack.indexOf(t) !== -1;
      });
    });

    statusEl.textContent = '关键词「' + rawQuery.trim() + '」共找到 ' + matched.length + ' 条结果。';
    if (matched.length === 0) {
      resultsEl.innerHTML =
        '<div class="prose-card" style="grid-column: 1 / -1;"><p style="margin:0;">未找到匹配内容，建议尝试更简短的关键词，或浏览 <a href="../brands/index.html">机场品牌</a> 与 <a href="../blog/index.html">博客文章</a>。</p></div>';
      return;
    }

    resultsEl.innerHTML = matched
      .map(function (item) {
        var href = '../' + item.url;
        return (
          '<article class="card">' +
          '<div class="card-body">' +
          '<div class="card-meta">' +
          '<span class="badge">' + escapeHtml(item.type) + '</span>' +
          '<span>更新：' + escapeHtml(item.updatedAt) + '</span>' +
          '</div>' +
          '<h2 class="card-title"><a href="' + escapeHtml(href) + '">' + escapeHtml(item.title) + '</a></h2>' +
          '<p class="card-summary">' + escapeHtml(item.summary) + '</p>' +
          '<div class="card-footer">' +
          '<a href="' + escapeHtml(href) + '" style="font-weight: 600;">查看详情 →</a>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  var params = new URLSearchParams(window.location.search);
  var initialQuery = params.get('q') || '';
  if (input && initialQuery) {
    input.value = initialQuery;
    performSearch(initialQuery);
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input ? input.value : '';
      if (window.history && window.history.replaceState) {
        var nextUrl = q.trim() ? 'index.html?q=' + encodeURIComponent(q.trim()) : 'index.html';
        window.history.replaceState(null, '', nextUrl);
      }
      performSearch(q);
    });
  }
});
