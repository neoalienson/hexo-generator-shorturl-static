const crypto = require('crypto');

describe('hexo-generator-short-url', () => {
  let generator;
  
  beforeEach(() => {
    global.hexo = {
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
    
    const result = generator(locals);
    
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
    
    const result = generator(locals);
    expect(result.data).not.toContain('l/index.html');
  });
});