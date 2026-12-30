"""Packs the finished build (out/) as a zip for Hostinger: python scripts/build-hostinger.py
Hostinger ignores Cloudflare's _redirects, _headers and functions/, so this writes an
.htaccess with the same rules and a stand-in for the contact form until SMTP is set up."""
import pathlib, re, zipfile

root = pathlib.Path(__file__).resolve().parent.parent
out = root / "out"
target = root / "hostinger-site.zip"
SKIP = {"_redirects", "_headers"}
SKIP_DIRS = {"concepts"}  # old design drafts

rules = []
for line in (root / "public/_redirects").read_text(encoding="utf8").splitlines():
    p = line.split()
    if len(p) == 3 and not line.startswith("#"):
        rules.append(f"RewriteRule ^{re.escape(p[0].strip('/'))}/?$ {p[1]} [R={p[2]},L]")

htaccess = """Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddDefaultCharset utf-8
AddType image/webp .webp
AddType image/avif .avif
AddType application/manifest+json .webmanifest

RewriteEngine On

# One address: https, no www
RewriteCond %{HTTP_HOST} ^www\\.octansoft\\.com$ [NC]
RewriteRule ^(.*)$ https://octansoft.com/$1 [R=301,L]
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !=https
RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]

# Contact form
RewriteRule ^api/contact/?$ api-contact.php [L]

# Old WordPress addresses
@RULES@
RewriteRule ^sitemap_index\\.xml$ /sitemap.xml [R=301,L]

<FilesMatch "^opengraph-image">
  ForceType image/png
</FilesMatch>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()"
  <FilesMatch "\\.(html|txt|xml)$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
  <FilesMatch "\\.(webp|avif|png|jpe?g|svg|ico|mp4|webm)$">
    Header set Cache-Control "public, max-age=86400, stale-while-revalidate=604800"
  </FilesMatch>
  # Hashed build files never change under the same name
  <FilesMatch "\\.(js|css|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  # Temporary Hostinger addresses stay out of search results
  <If "%{HTTP_HOST} =~ /hostingersite\\.com$/">
    Header always set X-Robots-Tag "noindex, nofollow"
  </If>
</IfModule>
""".replace("@RULES@", "\n".join(rules))

# Until SMTP is connected the form says so plainly; the page adds the email and WhatsApp links.
contact = """<?php
http_response_code(503);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
echo json_encode(['ok' => false, 'error' => 'This form is not switched on yet, so your message was not sent.']);
"""

n = 0
with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(out.rglob("*")):
        rel = f.relative_to(out)
        if f.is_dir() or rel.parts[0] in SKIP_DIRS or rel.name in SKIP:
            continue
        z.write(f, rel.as_posix())
        n += 1
    z.writestr(".htaccess", htaccess)
    z.writestr("api-contact.php", contact)
print(f"{n + 2} files, {len(rules)} redirects, {target.stat().st_size / 1e6:.1f} MB -> {target.name}")
