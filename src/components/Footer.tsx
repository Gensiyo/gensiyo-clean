// src/components/Footer.tsx
import Link from 'next/link';
import { useTranslation } from 'next-i18next';

type NavItem = { labelKey: string; href: string };
type NavSection = { titleKey: string; items: NavItem[] };

export default function Footer() {
  const { t } = useTranslation('footer');

  // 统一配置各区块链接（只在这里改 href 即可）
  const sections: Record<string, NavSection> = {
    contact: {
      titleKey: 'contact.title',
      items: [
        { labelKey: 'contact.api', href: '/docs' },
      ],
    },
    products: {
      titleKey: 'products.title',
      items: [
        { labelKey: 'products.alpha', href: '/products/mirror/alpha' },
        { labelKey: 'products.beta', href: '/products/mirror/beta' },
        { labelKey: 'products.pro', href: '/products/mirror/pro' },
        { labelKey: 'products.enterprise', href: '/products/mirror/enterprise' },
      ],
    },
    connect: {
      titleKey: 'connect.title',
      items: [
        { labelKey: 'connect.community', href: '/community' },
        { labelKey: 'connect.market', href: '/market' },
        { labelKey: 'connect.mylab', href: '/mylab' },
        { labelKey: 'connect.profile', href: '/profile' },
      ],
    },
    account: {
      titleKey: 'account.title',
      items: [
        { labelKey: 'account.profile', href: '/account' },
        { labelKey: 'account.billing', href: '/billing' },
      ],
    },
    legal: {
      titleKey: 'legal.title',
      items: [
        { labelKey: 'legal.privacy', href: '/privacy' },
        { labelKey: 'legal.terms', href: '/terms' },
        { labelKey: 'legal.license', href: '/license' },
      ],
    },
  };

  // 顶部快速导航（可按需调整顺序/路由）
  const quickNav: NavItem[] = [
    { labelKey: 'products.title', href: '/products' },
    { labelKey: 'connect.community', href: '/community' },
    { labelKey: 'account.title', href: '/account' },
    { labelKey: 'legal.title', href: '/privacy' },
  ];

  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-16 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 顶部：快速导航 */}
        <nav
          aria-label={t('quickNav')}
          className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-300 mb-10"
        >
          {quickNav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>

        {/* 四/五列区块 */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {Object.entries(sections).map(([key, section]) => (
            <section key={key} aria-labelledby={`footer-${key}`}>
              <h3 id={`footer-${key}`} className="text-white font-bold text-lg mb-4">
                {t(section.titleKey)}
              </h3>
              <ul className="space-y-2 text-sm">
                {section.items.map((it) => (
                  <li key={it.href}>
                    <Link href={it.href} className="hover:text-white">
                      {t(it.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* 版权 */}
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          © {year} Gensiyo. {t('allRights')}
        </div>
      </div>
    </footer>
  );
}

