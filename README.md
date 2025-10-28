# hexo-generator-shorturl-static

Hexo generator that creates short URL redirects using MD5 hashes.

## Installation

```bash
npm install hexo-generator-shorturl-static
```

## Usage

The generator automatically creates `/l/index.html` with hash-to-URL mappings for all pages and posts.

Short URLs work like: `yoursite.com/l/#abc12345`

### Configuration

Optionally configure in `_config.yml`:

```yaml
shorturl_static:
  enable: true              # Enable/disable generator (default: true)
  not_found_page: /404.html # Optional 404 redirect page
```

To disable the generator:

```yaml
shorturl_static:
  enable: false
```

## How it works

1. Generates 8-character MD5 hashes from page URLs
2. Creates a redirect page at `/l/index.html`
3. JavaScript redirects hash fragments to full URLs
4. Works as a complete static page without server-side support
5. **Requires JavaScript** to function - redirects will not work if JavaScript is disabled

## Testing

```bash
npm test
```