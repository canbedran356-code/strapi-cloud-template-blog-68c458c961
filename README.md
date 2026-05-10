# Berxwedan Nûçe

Berxwedan Nûçe is a Strapi-powered newsroom CMS for Kurdistan, Middle East and world news. It is prepared for a professional publishing workflow with sections, newsroom authors, featured stories, breaking-news flags, SEO settings and seeded editorial content.

## Newsroom Sections

- Kürdistan
- Ortadoğu
- Dünya
- Siyaset
- Toplum
- Ekonomi
- Kültür
- Analiz

## Content Model

The project extends the original Strapi blog template into a newsroom structure:

- `News Article`: title, description, slug, cover, author, section, dateline, language, reading time, featured/breaking flags, source note and rich content blocks.
- `News Section`: name, slug, description and section order.
- `Newsroom Author`: name, email, role, biography and avatar.
- `Global`: site name, description, favicon and default SEO.
- `About`: editorial mission and about-page content.

## Local Development

Install dependencies:

```bash
npm install
```

Start Strapi in development mode:

```bash
npm run develop
```

Seed the newsroom demo content:

```bash
npm run seed:example
```

If the seed command has already run once, clear the database before importing again.

## Deployment

Build the admin panel:

```bash
npm run build
```

Start in production mode:

```bash
npm run start
```

Deploy to Strapi Cloud:

```bash
npm run deploy
```
