// src/pages/community/new.tsx
import { useState } from 'react';
import { useRouter } from 'next/router';
import type { GetStaticProps } from 'next';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

type Tag = 'mirror' | 'learn' | 'connect';

export default function NewPostPage() {
  const { t } = useTranslation(['communityNew', 'community']);
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [tag, setTag] = useState<Tag>('mirror');
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);

    // 简单校验
    if (!title.trim() || !summary.trim()) {
      setErr(t('communityNew:errors.required'));
      return;
    }

    try {
      setSubmitting(true);

      // TODO: 在这里接入你的后端 API
      // 例如：
      // await fetch('/api/posts', { method: 'POST', body: JSON.stringify({ title, summary, tag }) });

      // 演示：假装发布成功，跳回 /community
      router.push('/community');
    } catch (e) {
      setErr(t('communityNew:errors.generic'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header />

      <main className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
          {t('communityNew:title')}
        </h1>
        <p className="mt-2 text-gray-600">{t('communityNew:subtitle')}</p>

        <form onSubmit={onSubmit} className="mt-6 space-y-5">
          {/* 标题 */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              {t('communityNew:fields.title.label')}
            </label>
            <input
              id="title"
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('communityNew:fields.title.placeholder') || ''}
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* 摘要 */}
          <div>
            <label htmlFor="summary" className="block text-sm font-medium text-gray-700">
              {t('communityNew:fields.summary.label')}
            </label>
            <textarea
              id="summary"
              name="summary"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder={t('communityNew:fields.summary.placeholder') || ''}
              rows={5}
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              {t('communityNew:fields.summary.hint')}
            </p>
          </div>

          {/* 主题 */}
          <div>
            <label htmlFor="tag" className="block text-sm font-medium text-gray-700">
              {t('communityNew:fields.tag.label')}
            </label>
            <select
              id="tag"
              name="tag"
              value={tag}
              onChange={(e) => setTag(e.target.value as Tag)}
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2"
            >
              <option value="mirror">{t('community:filter.mirror')}</option>
              <option value="learn">{t('community:filter.learn')}</option>
              <option value="connect">{t('community:filter.connect')}</option>
            </select>
          </div>

          {/* 错误信息 */}
          {err && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
              {err}
            </div>
          )}

          {/* 按钮 */}
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className={`px-5 py-2 rounded-xl text-white font-semibold ${
                submitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {submitting ? t('communityNew:actions.submitting') : t('communityNew:actions.submit')}
            </button>

            <Link
              href="/community"
              className="px-5 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              {t('communityNew:actions.cancel')}
            </Link>
          </div>
        </form>
      </main>

      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'zh', [
      'common',
      'community',     // 用于下拉的 Mirror/Learn/Connect
      'communityNew',  // 本页面文案
      'footer',
    ])),
  },
});

