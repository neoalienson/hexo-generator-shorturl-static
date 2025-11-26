const crypto = require('crypto');

hexo.extend.generator.register('short-url', function(locals) {
  const config = this.config.shorturl_static || {};
  
  // Check if generator is disabled
  if (config.enable === false) {
    return;
  }
  
  const notFoundPage = config.not_found_page || null;
  const urlMap = {};
  
  // Generate hash mappings for all pages
  locals.pages.forEach(page => {
    if (page.path && page.path !== 'l/index.html') {
      const hash = crypto.createHash('md5').update(page.path).digest('hex').substring(0, 8);
      urlMap[hash] = '/' + page.path;
    }
  });
  
  // Generate hash mappings for all posts
  locals.posts.forEach(post => {
    if (post.path) {
      const hash = crypto.createHash('md5').update(post.path).digest('hex').substring(0, 8);
      urlMap[hash] = '/' + post.path;
    }
  });
  
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Short URL Redirector</title>
  <link rel="canonical" href="/l/">
</head>
<body>
  <div id="message">
    <h1>JavaScript Required</h1>
    <p>This short URL redirect requires JavaScript to function. Please enable JavaScript in your browser and reload the page.</p>
  </div>
  <script>
    const urlMap = ${JSON.stringify(urlMap, null, 2)};
    const hash = window.location.hash.substring(1);
    
    if (hash && urlMap[hash]) {
      window.location.href = urlMap[hash];
    } else {
      ${notFoundPage ? `window.location.href = '${notFoundPage}';` : `document.getElementById('message').innerHTML = '<h1>Short URL Not Found</h1><p>The requested short URL does not exist.</p>';`}
    }
  </script>
</body>
</html>`;
  
  return {
    path: 'l/index.html',
    data: html
  };
});