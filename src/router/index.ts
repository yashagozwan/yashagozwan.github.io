import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import BioView from '@/views/BioView.vue'
import HobbiesView from '@/views/HobbiesView.vue'
import IdeasView from '@/views/IdeasView.vue'
import NihongoView from '@/views/NihongoView.vue'
import LoginView from '@/views/admin/LoginView.vue'
import IdeasCmsView from '@/views/admin/IdeasCmsView.vue'
import MotherQuotesView from '@/views/MotherQuotesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      alias: ['/index.html'],
      component: HomeView,
      meta: {
        title: 'Yasha Gozwan Shuhada | Mobile Engineer',
        description:
          'Portfolio of Yasha Gozwan Shuhada, a Mobile Engineer specializing in Flutter & native iOS/Android development with over 4 years of experience in fintech and enterprise solutions.',
      },
    },
    {
      path: '/bio',
      name: 'bio',
      alias: ['/bio.html', '/bio/'],
      component: BioView,
      meta: {
        title: 'Yasha Gozwan Shuhada | Bio & Profile',
        description:
          'Biography and career highlights of Yasha Gozwan Shuhada, Flutter Mobile Engineer specializing in Clean Architecture and mobile delivery.',
      },
    },
    {
      path: '/hobbies',
      name: 'hobbies',
      alias: ['/hobbies.html', '/hobbies/'],
      component: HobbiesView,
      meta: {
        title: 'Hobbies | Yasha Gozwan Shuhada',
        description:
          'Explore the personal hobbies, philosophy readings, gym activities, and mobile development explorations of Yasha Gozwan Shuhada.',
      },
    },
    {
      path: '/ideas',
      name: 'ideas',
      alias: ['/ideas.html', '/ideas/'],
      component: IdeasView,
      meta: {
        title: 'Ideas & Reflections — Yasha Gozwan Shuhada',
        description:
          'Books, ideas, and personal reflections explored outside of software engineering by Yasha Gozwan Shuhada.',
      },
    },
    {
      path: '/nihongo',
      name: 'nihongo',
      alias: ['/nihongo.html', '/nihongo/', '/japanese', '/belajar-jepang'],
      component: NihongoView,
      meta: {
        title: 'JYash — Platform Belajar Bahasa Jepang Interaktif (Minna no Nihongo N5) | Yasha Gozwan Shuhada',
        description:
          'Platform interaktif belajar bahasa Jepang mandiri: 176 huruf Hiragana & Katakana dengan animasi coretan stroke (Kakijun), Fondasi Kanji On/Kun, kurikulum Minna no Nihongo Bab 1–5 lengkap, simulator dialog, dan audio native.',
      },
    },
    {
      path: '/mother-quotes',
      name: 'mother-quotes',
      alias: ['/mother-quotes.html', '/mother-quotes/'],
      component: MotherQuotesView,
      meta: {
        title: 'The Last Wealth — Mother Quotes | Yasha Gozwan Shuhada',
        description:
          'Ketika segala yang dapat dimiliki telah hilang, jangan biarkan apa yang membuat kita menjadi manusia ikut menghilang. Sebuah refleksi abadi tentang kebajikan dan kasih ibu.',
      },
    },
    {
      path: '/tips',
      name: 'tips',
      alias: ['/tips.html', '/tips/'],
      component: () => import('@/views/tips/TipsIndexView.vue'),
      meta: {
        title: 'Tips & Engineering Guides | Yasha Gozwan Shuhada',
        description:
          'Kumpulan panduan teknis, prinsip arsitektur perangkat lunak, dan wawasan rekayasa software oleh Yasha Gozwan Shuhada.',
      },
    },
    {
      path: '/tips/solid-principles',
      name: 'tips-solid-principles',
      alias: ['/tips/solid-principles.html', '/tips/solid-principles/'],
      component: () => import('@/views/tips/SolidPrinciplesView.vue'),
      meta: {
        title: 'Panduan Dasar SOLID Principles dalam Dart | Yasha Gozwan Shuhada',
        description:
          'Panduan komprehensif 5 prinsip desain perangkat lunak SOLID (SRP, OCP, LSP, ISP, DIP) dengan implementasi kode Dart, diagram Mermaid, dan rujukan buku Robert C. Martin.',
      },
    },
    {
      path: '/tips/injectable-guide',
      name: 'tips-injectable-guide',
      alias: [
        '/tips/injectable-guide.html',
        '/tips/injectable-guide/',
        '/tips/injectable',
        '/tips/injectable.html',
      ],
      component: () => import('@/views/tips/InjectableGuideView.vue'),
      meta: {
        title: 'Mastering Injectable in Dart & Flutter | Yasha Gozwan Shuhada',
        description:
          'Practical guide to implementing Dependency Injection and Inversion of Control in Dart & Flutter using injectable and get_it: Theory, Practice, Code Generation, and Architectural Explanations.',
      },
    },
    {
      path: '/tips/design-patterns',
      name: 'tips-design-patterns',
      alias: [
        '/tips/design-patterns.html',
        '/tips/design-patterns/',
        '/tips/design-patterns-guide',
        '/tips/design-patterns-guide.html',
      ],
      component: () => import('@/views/tips/DesignPatternsView.vue'),
      meta: {
        title: 'Design Patterns in Modern Software Architecture | Yasha Gozwan Shuhada',
        description:
          'Comprehensive guide to software design patterns based on Refactoring.Guru and GoF: Factory, Builder, Adapter, Decorator, Facade, Strategy, Observer, and Command in Dart & Flutter.',
      },
    },
    {
      path: '/tips/stream-guide',
      name: 'tips-stream-guide',
      alias: [
        '/tips/stream-guide.html',
        '/tips/stream-guide/',
        '/tips/stream',
        '/tips/stream.html',
        '/tips/streams',
        '/tips/streams.html',
      ],
      component: () => import('@/views/tips/StreamGuideView.vue'),
      meta: {
        title: 'Mastering Streams in Dart & Flutter | Yasha Gozwan Shuhada',
        description:
          'Foundational and production-grade guide to asynchronous streams in Dart and Flutter: async*, yield, StreamController, broadcast multicasting, StreamBuilder, and rigorous memory lifecycle management.',
      },
    },
    {
      path: '/admin/login',
      name: 'admin-login',
      alias: ['/admin/login.html'],
      component: LoginView,
      meta: {
        title: 'Sign In — Ideas CMS | Yasha Gozwan Shuhada',
      },
    },
    {
      path: '/admin/ideas',
      name: 'admin-ideas',
      alias: ['/admin/ideas.html'],
      component: IdeasCmsView,
      meta: {
        title: 'Manage Reflections — Ideas CMS',
      },
    },
    {
      path: '/admin/feedback',
      name: 'admin-feedback',
      alias: ['/admin/feedback.html', '/admin/feedbacks', '/admin/jyash'],
      component: () => import('@/views/admin/NihongoFeedbackCmsView.vue'),
      meta: {
        title: 'Learner Feedback — JYash Admin Dashboard',
      },
    },
    {
      path: '/admin',
      redirect: '/admin/login',
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

router.afterEach((to) => {
  if (typeof document !== 'undefined') {
    // Purge any stray error containers injected by external libraries
    document.querySelectorAll('[id^="dsvg-"], [id^="dmermaid"]').forEach((stray) => stray.remove())

    const title = (to.meta.title as string) || 'Yasha Gozwan Shuhada | Mobile Engineer'
    document.title = title

    const descEl = document.querySelector('meta[name="description"]')
    if (descEl && to.meta.description) {
      descEl.setAttribute('content', to.meta.description as string)
    }
  }
})

export default router
