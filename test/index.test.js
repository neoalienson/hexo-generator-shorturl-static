const crypto = require('crypto');

describe('hexo-generator-shorturl-static', () => {
  let generator;
  
  beforeEach(() => {
    global.hexo = {
      config: {},
      extend: {
        generator: {
          register: jest.fn((name, fn) => {
            generator = fn;
          })
        }
      }
    };
    
    // Load the generator
    require('../index.js');
  });
  
  test('should generate correct hash mappings', () => {
    const locals = {
      pages: [
        { path: 'about/index.html' },
        { path: 'contact/index.html' }
      ],
      posts: [
        { path: '2023/01/01/hello-world/index.html' }
      ]
    };
    
    const result = generator.call(global.hexo, locals);
    
    expect(result.path).toBe('l/index.html');
    expect(result.data).toContain('urlMap');
    
    // Check hash generation
    const aboutHash = crypto.createHash('md5').update('about/index.html').digest('hex').substring(0, 8);
    expect(result.data).toContain(`"${aboutHash}": "/about/index.html"`);
  });
  
  test('should exclude l/index.html from mapping', () => {
    const locals = {
      pages: [{ path: 'l/index.html' }],
      posts: []
    };
    
    const result = generator.call(global.hexo, locals);
    expect(result.data).not.toContain('l/index.html');
  });
  
  test('should redirect to 404 page when configured', () => {
    global.hexo.config = { shorturl_static: { not_found_page: '/404.html' } };
    
    const locals = { pages: [], posts: [] };
    const result = generator.call(global.hexo, locals);
    
    expect(result.data).toContain("window.location.href = '/404.html'");
  });
});