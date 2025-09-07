// src/components/StageNavBilingual.tsx
import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'next-i18next';

type Mode = 'auto' | 'dual' | 'zh' | 'en' | 'de';

export default function StageNavBilingual() {
  const { t, i18n } = useTranslation(['home']);
  const lang = (i18n.language || 'zh') as 'zh' | 'en' | 'de';

  const [mode, setMode] = useState<Mode>('auto');
  const effectiveLang = mode === 'auto' ? lang : mode;
  const showZH = mode === 'dual' ? true : effectiveLang === 'zh';
  const showEN = mode === 'dual' ? true : effectiveLang === 'en';
  const showDE = mode === 'dual' ? true : effectiveLang === 'de';

  return (
    <nav aria-label="Gen-Cog Mirror stages" className="mt-14">
      {/* 标题 + 显示模式 */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className={`text-sm font-semibold tracking-wide text-black/60 ${showEN || showDE ? 'hidden md:block' : ''}`}>
            {t('home:stages.title.zh', '四阶段协助解决路径')}
          </h2>
          <h2 className={`text-sm font-semibold tracking-wide text-black/60 ${showZH ? 'hidden md:block' : ''}`}>
            {t('home:stages.title.en', 'Four-Stage Solution Path')}
          </h2>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600">Display:</span>
          <select
            className="rounded-lg border border-gray-300 px-2 py-1"
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
          >
            <option value="auto">Auto</option>
            <option value="dual">Dual (中英对照)</option>
            <option value="zh">中文</option>
            <option value="en">English</option>
            <option value="de">Deutsch</option>
          </select>
        </div>
      </div>

      {/* 阶段卡片 */}
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Alpha */}
        <li className="group rounded-xl border border-black/10 bg-white/60 backdrop-blur p-5 transition hover:shadow-sm">
          <Link href="/products/mirror/alpha" className="block focus:outline-none">
            <div className="flex items-center gap-2">
              <span className="text-xl">🅰️</span>
              <span className={`text-base font-semibold ${showEN || showDE ? 'hidden md:block' : ''}`}>
                {t('home:stages.alpha.title.zh', 'Alpha · 认知觉察')}
              </span>
              <span className={`text-base font-semibold ${showZH ? 'hidden md:block' : ''}`}>
                {t('home:stages.alpha.title.en', 'Alpha · Awareness')}
              </span>
            </div>
            <p className={`mt-2 text-sm text-black/70 ${showEN || showDE ? 'hidden md:block' : ''}`}>
              {t('home:stages.alpha.desc.zh', '画像与偏差提示，帮助你从“本能反应”进入“主动觉察”。')}
            </p>
            <p className={`mt-2 text-sm text-black/70 ${showZH ? 'hidden md:block' : ''}`}>
              {t('home:stages.alpha.desc.en', 'Profiles & bias cues—shift from instinct to awareness.')}
            </p>
          </Link>
        </li>

        {/* Beta */}
        <li className="group rounded-xl border border-black/10 bg-white/60 backdrop-blur p-5 transition hover:shadow-sm">
          <Link href="/products/mirror/beta" className="block focus:outline-none">
            <div className="flex items-center gap-2">
              <span className="text-xl">🅱️</span>
              <span className={`text-base font-semibold ${showEN || showDE ? 'hidden md:block' : ''}`}>
                {t('home:stages.beta.title.zh', 'Beta · 元认知训练')}
              </span>
              <span className={`text-base font-semibold ${showZH ? 'hidden md:block' : ''}`}>
                {t('home:stages.beta.title.en', 'Beta · Metacognition')}
              </span>
            </div>
            <p className={`mt-2 text-sm text-black/70 ${showEN || showDE ? 'hidden md:block' : ''}`}>
              {t('home:stages.beta.desc.zh', '日常训练与反馈仪表板，优化思维方式与自我调控。')}
            </p>
            <p className={`mt-2 text-sm text-black/70 ${showZH ? 'hidden md:block' : ''}`}>
              {t('home:stages.beta.desc.en', 'Daily drills & feedback to refine thinking and self-regulation.')}
            </p>
          </Link>
        </li>

        {/* Connect */}
        <li className="group rounded-xl border border-black/10 bg-white/60 backdrop-blur p-5 transition hover:shadow-sm">
          <Link href="/products/mirror/connect" className="block focus:outline-none">
            <div className="flex items-center gap-2">
              <span className="text-xl">🤝</span>
              <span className={`text-base font-semibold ${showEN || showDE ? 'hidden md:block' : ''}`}>
                {t('home:stages.connect.title.zh', 'Connect · 社群协作')}
              </span>
              <span className={`text-base font-semibold ${showZH ? 'hidden md:block' : ''}`}>
                {t('home:stages.connect.title.en', 'Connect · Collaboration')}
              </span>
            </div>
            <p className={`mt-2 text-sm text-black/70 ${showEN || showDE ? 'hidden md:block' : ''}`}>
              {t('home:stages.connect.desc.zh', '认知秘籍与匿名互评，汇聚多元视角形成集体智慧。')}
            </p>
            <p className={`mt-2 text-sm text-black/70 ${showZH ? 'hidden md:block' : ''}`}>
              {t('home:stages.connect.desc.en', 'Playbooks & peer review to build collective intelligence.')}
            </p>
          </Link>
        </li>

        {/* Enterprise */}
        <li className="group rounded-xl border border-black/10 bg-white/60 backdrop-blur p-5 transition hover:shadow-sm">
          <Link href="/products/mirror/enterprise" className="block focus:outline-none">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏢</span>
              <span className={`text-base font-semibold ${showEN || showDE ? 'hidden md:block' : ''}`}>
                {t('home:stages.enterprise.title.zh', 'Enterprise · 战略与决策')}
              </span>
              <span className={`text-base font-semibold ${showZH ? 'hidden md:block' : ''}`}>
                {t('home:stages.enterprise.title.en', 'Enterprise · Strategy')}
              </span>
            </div>
            <p className={`mt-2 text-sm text-black/70 ${showEN || showDE ? 'hidden md:block' : ''}`}>
              {t('home:stages.enterprise.desc.zh', '团队画像与战略沙盘，提升组织的战略敏感性与适应力。')}
            </p>
            <p className={`mt-2 text-sm text-black/70 ${showZH ? 'hidden md:block' : ''}`}>
              {t('home:stages.enterprise.desc.en', 'Team profiles & war-gaming to sharpen strategic agility.')}
            </p>
          </Link>
        </li>
      </ol>

      {/* 底部提示（可选） */}
      <p className={`mt-4 text-xs text-black/50 ${showEN || showDE ? 'hidden md:block' : ''}`}>
        {t('home:stages.footer.zh', '从对时代痛点的恐惧与盲点，走向解决痛点并引领时代的战略与行动。')}
      </p>
      <p className={`mt-4 text-xs text-black/50 ${showZH ? 'hidden md:block' : ''}`}>
        {t('home:stages.footer.en', 'From fear and blind spots to solving pain points—and ultimately shaping the era with strategy and action.')}
      </p>
    </nav>
  );
}
