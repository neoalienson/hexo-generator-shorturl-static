# hexo-generator-short-url

Hexo generator that creates short URL redirects using MD5 hashes.

## Installation

```bash
npm install hexo-generator-short-url
```

## Usage

The generator automatically creates `/l/index.html` with hash-to-URL mappings for all pages and posts.

Short URLs work like: `yoursite.com/l/#abc12345`

## How it works

1. Generates 8-character MD5 hashes from page URLs
2. Creates a redirect page at `/l/index.html`
3. JavaScript redirects hash fragments to full URLs

## Testing

```bash
npm test
```