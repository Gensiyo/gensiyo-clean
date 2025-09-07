// src/components/HeroBilingual.tsx
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { useState } from 'react';

type Mode = 'auto' | 'dual' | 'zh' | 'en' | 'de';

export default function HeroBilingual() {
  const { t, i18n } = useTranslation(['common', 'home']);
  const lang = (i18n.language || 'zh') as 'zh' | 'en' | 'de';

  // 显示模式：auto(跟随语言) / dual(中英对照) / zh / en / de
  const [mode, setMode] = useState<Mode>('auto');

  const effectiveLang = mode === 'auto' ? lang : mode;
  const showZH = mode === 'dual' ? true : effectiveLang === 'zh';
  const showEN = mode === 'dual' ? true : effectiveLang === 'en';
  const showDE = mode === 'dual' ? true : effectiveLang === 'de';

  return (
    <section className="pt-10 md:pt-16">
      {/* 顶部 Logo + 模式切换 */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Image
            src="/assets/logos/gensiyo-logo-mit-text.jpg"
            alt="Gensiyo"
            width={180}
            height={54}
            priority
            className="h-10 w-auto object-contain"
          />
          <span className="sr-only">{t('site.title')}</span>
        </div>

        {/* 显示模式切换（不影响全站语言，仅影响此 Hero 呈现） */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600">Display:</span>
          <select
            className="rounded-lg border border-gray-300 px-2 py-1"
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
          >
            <option value="auto">Auto (follow locale)</option>
            <option value="dual">Dual (中英对照)</option>
            <option value="zh">中文</option>
            <option value="en">English</option>
            <option value="de">Deutsch</option>
          </select>
        </div>
      </div>

      {/* 主体区：左文字 / 右插图 */}
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {/* 左：标题 + 宣言 + CTA */}
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900">
            {t('home:hero.title', 'Gen-Cog Mirror™')}
          </h1>

          {/* 双语/多语宣言 */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 中文 */}
            <div className={showZH ? '' : 'hidden'}>
              <p className="text-lg text-gray-800">{t('site.tagline')}</p>
              <div className="mt-4 space-y-3 text-gray-800 leading-relaxed">
                <p>{t('home:manifest.zh.1')}</p>
                <p>{t('home:manifest.zh.2')}</p>
              </div>
            </div>

            {/* English */}
            <div className={showEN ? '' : 'hidden'}>
              <p className="text-lg text-gray-800">
                {t('home:tagline.en', 'Amplify your mind. Create your future.')}
              </p>
              <div className="mt-4 space-y-3 text-gray-800 leading-relaxed">
                <p>{t('home:manifest.en.1')}</p>
                <p>{t('home:manifest.en.2')}</p>
              </div>
            </div>

            {/* Deutsch */}
            <div className={showDE ? '' : 'hidden'}>
              <p className="text-lg text-gray-800">
                {t('home:tagline.de', 'Verstärke deinen Geist. Gestalte deine Zukunft.')}
              </p>
              <div className="mt-4 space-y-3 text-gray-800 leading-relaxed">
                <p>{t('home:manifest.de.1')}</p>
                <p>{t('home:manifest.de.2')}</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/products/mirror/alpha"
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700"
            >
              {t('home:cta.primary', '开始探索 / Start Exploring')}
            </Link>
            <Link
              href="/products/mirror"
              className="inline-flex items-center justify-center rounded-xl border border-gray-300 px-6 py-3 text-gray-800 font-semibold hover:bg-gray-50"
            >
              {t('home:cta.secondary', '了解 Mirror')}
            </Link>
          </div>
        </div>

        {/* 右：视觉插图 */}
        <div className="relative">
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <Image
              src="/assets/sections/hero-section.jpg"
              alt="Hero"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
