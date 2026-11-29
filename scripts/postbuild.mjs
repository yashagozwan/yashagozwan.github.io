import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')
const indexHtmlPath = path.join(distDir, 'index.html')

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.')
  process.exit(1)
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8')

function createPageHtml({ title, description, canonicalUrl, ogTitle, ogDescription, ogImage }) {
  let html = baseHtml

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)

  html = html.replace(
    /<meta name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${description}" />`
  )

  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  )

  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  )
  html = html.replace(
    /<meta property="twitter:url" content="[^"]*"\s*\/>/,
    `<meta property="twitter:url" content="${canonicalUrl}" />`
  )

  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${ogTitle || title}" />`
  )
  html = html.replace(
    /<meta property="twitter:title" content="[^"]*"\s*\/>/,
    `<meta property="twitter:title" content="${ogTitle || title}" />`
  )

  html = html.replace(
    /<meta property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${ogDescription || description}" />`
  )
  html = html.replace(
    /<meta property="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="twitter:description" content="${ogDescription || description}" />`
  )

  if (ogImage) {
    html = html.replace(
      /<meta property="og:image" content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${ogImage}" />`
    )
    html = html.replace(
      /<meta property="twitter:image" content="[^"]*"\s*\/>/,
      `<meta property="twitter:image" content="${ogImage}" />`
    )
  }

  return html
}

const pages = [
  {
    slug: 'bio',
    title: 'Yasha Gozwan Shuhada | Bio & Profile',
    description:
      'Biography and career highlights of Yasha Gozwan Shuhada, Flutter Mobile Engineer specializing in Clean Architecture and mobile delivery.',
    canonicalUrl: 'https://yashagozwan.github.io/bio',
    ogTitle: 'Yasha Gozwan Shuhada | Bio & Profile',
    ogDescription:
      'Biography and career highlights of Yasha Gozwan Shuhada, Flutter Mobile Engineer specializing in Clean Architecture and mobile delivery.',
    ogImage: 'https://yashagozwan.github.io/images/yasha-bio.png',
  },
  {
    slug: 'hobbies',
    title: 'Hobbies | Yasha Gozwan Shuhada',
    description:
      'Explore the personal hobbies, philosophy readings, gym activities, and mobile development explorations of Yasha Gozwan Shuhada.',
    canonicalUrl: 'https://yashagozwan.github.io/hobbies',
    ogTitle: 'Hobbies & Passions | Yasha Gozwan Shuhada',
    ogDescription:
      "Discover what fuels Yasha's creativity and discipline outside of professional mobile engineering—from reading philosophy and fitness to exploring cutting-edge mobile technologies.",
    ogImage: 'https://yashagozwan.github.io/images/yasha.png',
  },
  {
    slug: 'ideas',
    title: 'Ideas & Reflections — Yasha Gozwan Shuhada',
    description:
      'Books, ideas, and personal reflections explored outside of software engineering by Yasha Gozwan Shuhada.',
    canonicalUrl: 'https://yashagozwan.github.io/ideas',
    ogTitle: 'Ideas & Reflections — Yasha Gozwan Shuhada',
    ogDescription:
      'Books, ideas, and personal reflections explored outside of software engineering.',
    ogImage: 'https://yashagozwan.github.io/images/bagaimana_saya_ingin_menjalani_hidup.png',
  },
  {
    slug: 'nihongo',
    title: 'JYash — Platform Belajar Bahasa Jepang Interaktif (Minna no Nihongo N5) | Yasha Gozwan Shuhada',
    description:
      'Platform interaktif belajar bahasa Jepang mandiri: 176 huruf Hiragana & Katakana dengan animasi coretan stroke (Kakijun), Fondasi Kanji On/Kun, kurikulum Minna no Nihongo Bab 1–5 lengkap, simulator dialog, dan audio native.',
    canonicalUrl: 'https://yashagozwan.github.io/nihongo',
    ogTitle: 'JYash — Platform Belajar Bahasa Jepang Interaktif (Minna no Nihongo N5)',
    ogDescription:
      'Pelajari bahasa Jepang terstruktur: 176 huruf Kana beranimasi, Fondasi Kanji, Minna no Nihongo Bab 1 s/d 5, kuis interaktif, gamifikasi streak, dan simulator kalimat real-time.',
    ogImage: 'https://yashagozwan.github.io/images/yasha-bio.png',
  },
  {
    slug: 'mother-quotes',
    title: 'The Last Wealth — Mother Quotes | Yasha Gozwan Shuhada',
    description:
      'Ketika segala yang dapat dimiliki telah hilang, jangan biarkan apa yang membuat kita menjadi manusia ikut menghilang. Sebuah refleksi abadi tentang kebajikan dan kasih ibu.',
    canonicalUrl: 'https://yashagozwan.github.io/mother-quotes',
    ogTitle: 'The Last Wealth — Sebuah Refleksi Kasih Ibu',
    ogDescription:
      'Ketika segala yang dapat dimiliki telah hilang, jangan biarkan apa yang membuat kita menjadi manusia ikut menghilang. Sebuah refleksi abadi tentang kebajikan dan kasih ibu.',
    ogImage: 'https://yashagozwan.github.io/images/mother-reflection.jpg',
  },
  {
    slug: 'tips',
    title: 'Tips & Engineering Guides | Yasha Gozwan Shuhada',
    description:
      'Curated technical guides, architectural blueprints, and software engineering insights by Yasha Gozwan Shuhada.',
    canonicalUrl: 'https://yashagozwan.github.io/tips',
    ogTitle: 'Tips & Engineering Guides | Yasha Gozwan Shuhada',
    ogDescription:
      'Curated technical guides, architectural blueprints, and software engineering insights by Yasha Gozwan Shuhada.',
    ogImage: 'https://yashagozwan.github.io/images/yasha-bio.png',
  },
  {
    slug: 'tips/solid-principles',
    title: 'SOLID Principles in Dart & Flutter | Yasha Gozwan Shuhada',
    description:
      'Comprehensive guide to the 5 SOLID software design principles (SRP, OCP, LSP, ISP, DIP) with Dart code, Mermaid diagrams, and Robert C. Martin literature citations.',
    canonicalUrl: 'https://yashagozwan.github.io/tips/solid-principles',
    ogTitle: 'SOLID Principles in Dart & Flutter',
    ogDescription:
      'Comprehensive guide to the 5 SOLID software design principles (SRP, OCP, LSP, ISP, DIP) with Dart code, Mermaid diagrams, and Robert C. Martin literature citations.',
    ogImage: 'https://yashagozwan.github.io/images/yasha-bio.png',
  },
  {
    slug: 'tips/injectable-guide',
    title: 'Mastering Injectable in Dart & Flutter | Yasha Gozwan Shuhada',
    description:
      'Practical guide to implementing Dependency Injection and Inversion of Control in Dart & Flutter using injectable and get_it: Theory, Practice, Code Generation, and Architectural Explanations.',
    canonicalUrl: 'https://yashagozwan.github.io/tips/injectable-guide',
    ogTitle: 'Mastering Injectable in Dart & Flutter',
    ogDescription:
      'Practical guide to implementing Dependency Injection and Inversion of Control in Dart & Flutter using injectable and get_it.',
    ogImage: 'https://yashagozwan.github.io/images/yasha-bio.png',
  },
  {
    slug: 'tips/design-patterns',
    title: 'Design Patterns in Modern Software Architecture | Yasha Gozwan Shuhada',
    description:
      'Comprehensive guide to software design patterns based on Refactoring.Guru and GoF: Factory, Builder, Adapter, Decorator, Facade, Strategy, Observer, and Command in Dart & Flutter.',
    canonicalUrl: 'https://yashagozwan.github.io/tips/design-patterns',
    ogTitle: 'Design Patterns in Modern Software Architecture',
    ogDescription:
      'Creational, Structural, and Behavioral design pattern blueprints in Dart & Flutter grounded in SOLID and Clean Architecture.',
    ogImage: 'https://yashagozwan.github.io/images/yasha-bio.png',
  },
  {
    slug: 'tips/stream-guide',
    title: 'Mastering Streams in Dart & Flutter | Yasha Gozwan Shuhada',
    description:
      'Foundational and production-grade guide to asynchronous streams in Dart and Flutter: async*, yield, StreamController, broadcast multicasting, StreamBuilder, and rigorous memory lifecycle management.',
    canonicalUrl: 'https://yashagozwan.github.io/tips/stream-guide',
    ogTitle: 'Mastering Streams in Dart & Flutter',
    ogDescription:
      'Foundational and production-grade guide to asynchronous streams in Dart and Flutter: async*, yield, StreamController, broadcast multicasting, StreamBuilder, and memory management.',
    ogImage: 'https://yashagozwan.github.io/images/yasha-bio.png',
  },
  {
    slug: 'admin/login',
    title: 'Sign In — Ideas CMS | Yasha Gozwan Shuhada',
    description: 'Ideas CMS authentication portal.',
    canonicalUrl: 'https://yashagozwan.github.io/admin/login',
  },
  {
    slug: 'admin/ideas',
    title: 'Manage Reflections — Ideas CMS',
    description: 'Ideas CMS management dashboard.',
    canonicalUrl: 'https://yashagozwan.github.io/admin/ideas',
  },
  {
    slug: 'admin/feedback',
    title: 'Learner Feedback — JYash Admin Dashboard',
    description: 'JYash learner feedback management dashboard.',
    canonicalUrl: 'https://yashagozwan.github.io/admin/feedback',
  },
]

for (const page of pages) {
  const htmlContent = createPageHtml(page)

  const filePath = path.join(distDir, `${page.slug}.html`)
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, htmlContent, 'utf-8')

  // 2. Write clean URL directory index (e.g. dist/bio/index.html) so /bio returns HTTP 200 OK on GitHub Pages
  const subDir = path.join(distDir, page.slug)
  fs.mkdirSync(subDir, { recursive: true })
  fs.writeFileSync(path.join(subDir, 'index.html'), htmlContent, 'utf-8')
}

// 3. Write 404.html SPA fallback for any other route on GitHub Pages
fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf-8')

// 4. Ensure .nojekyll exists in dist/
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf-8')

console.log('✅ Post-build completed: generated static entry points (.html + clean URLs) and 404.html in dist/ for GitHub Pages.')
