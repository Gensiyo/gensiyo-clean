// src/pages/community.tsx
import Head from 'next/head';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { useRouter } from 'next/router';
import type { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { formatRelativeTime } from '@/utils/time';

/* ========= Types ========= */
type Tab = 'public' | 'profile';
type Filter = 'all' | 'mirror' | 'learn' | 'connect';

type Post = {
  id: string;
  author: string;
  tag: 'mirror' | 'learn' | 'connect';
  title: string;
  summary: string;
  likes: number;
  comments: number;
  timeMs: number; // ← 用毫秒时间戳
};

/* ========= 主页面 ========= */
export default function CommunityPageWrapper() {
  const { t } = useTranslation(['community', 'common']);
  const [tab, setTab] = useState<Tab>('public');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  // 示例数据（标题/摘要用 i18n，时间用时间戳）
  const posts: Post[] = [
    {
      id: 'p1',
      author: 'Ava',
      tag: 'mirror',
      title: t('sample.post1.title'),
      summary: t('sample.post1.summary'),
      likes: 36,
      comments: 8,
      timeMs: Date.now() - 2 * 60 * 60 * 1000, // 2 小时前
    },
    {
      id: 'p2',
      author: 'Leo',
      tag: 'learn',
      title: t('sample.post2.title'),
      summary: t('sample.post2.summary'),
      likes: 21,
      comments: 4,
      timeMs: Date.now() - 24 * 60 * 60 * 1000, // 昨天
    },
    {
      id: 'p3',
      author: 'Mina',
      tag: 'connect',
      title: t('sample.post3.title'),
      summary: t('sample.post3.summary'),
      likes: 55,
      comments: 13,
      timeMs: Date.now() - 3 * 24 * 60 * 60 * 1000, // 3 天前
    },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchTag = filter === 'all' ? true : p.tag === filter;
      const matchQ = q
        ? p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)
        : true;
      return matchTag && matchQ;
    });
  }, [posts, filter, query]);

  return (
    <>
      <Head>
        <title>{`${t('meta.title')} • ${t('site.title')}`}</title>
        <meta name="description" content={String(t('meta.description'))} />
      </Head>

      <Header />

      <main className="max-w-5xl mx-auto p-6">
        {/* 顶部标题 + Tabs */}
        <section className="py-8 md:py-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {t('hero.title')}
          </h1>
          <p className="mt-2 text-gray-600">{t('hero.subtitle')}</p>

          <div className="mt-6 inline-flex rounded-xl border border-gray-200 p-1">
            <button
              type="button"
              onClick={() => setTab('public')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                tab === 'public' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {t('tabs.public')}
            </button>
            <button
              type="button"
              onClick={() => setTab('profile')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                tab === 'profile' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {t('tabs.profile')}
            </button>
          </div>
        </section>

        {tab === 'public' ? (
          <PublicFeed
            query={query}
            setQuery={setQuery}
            filter={filter}
            setFilter={setFilter}
            posts={filtered}
          />
        ) : (
          <ProfileHome />
        )}
      </main>

      <Footer />
    </>
  );
}

/* ========= 公共社区 ========= */
function PublicFeed({
  query,
  setQuery,
  filter,
  setFilter,
  posts,
}: {
  query: string;
  setQuery: (v: string) => void;
  filter: Filter;
  setFilter: (v: Filter) => void;
  posts: Post[];
}) {
  const { t } = useTranslation(['community', 'common']);
  const announcementItems: string[] = t('announcement.items', { returnObjects: true });

  return (
    <section className="pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        {/* 搜索 + 筛选 */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('actions.searchPlaceholder')}
            className="flex-1 rounded-xl border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as Filter)}
            className="rounded-xl border border-gray-300 px-4 py-2"
          >
            <option value="all">{t('filter.all')}</option>
            <option value="mirror">{t('filter.mirror')}</option>
            <option value="learn">{t('filter.learn')}</option>
            <option value="connect">{t('filter.connect')}</option>
          </select>
          <Link
            href="/community/new"
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 text-center"
          >
            {t('actions.newPost')}
          </Link>
        </div>

        {/* 帖子列表 */}
        <div className="space-y-4">
          {posts.length === 0 ? <EmptyState /> : posts.map((p) => <PostCard key={p.id} post={p} />)}
        </div>
      </div>

      {/* 右侧公告区 */}
      <aside className="space-y-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-sm font-semibold text-gray-900">{t('announcement.title')}</p>
          <ul className="mt-2 text-sm text-gray-700 space-y-1">
            {announcementItems?.map((s, i) => <li key={i}>• {s}</li>)}
          </ul>
        </div>
      </aside>
    </section>
  );
}

/* ========= PostCard ========= */
function PostCard({ post }: { post: Post }) {
  const { t } = useTranslation(['community', 'common']);
  const { locale } = useRouter();

  const tagMap: Record<Post['tag'], { label: string; color: string }> = {
    mirror: { label: 'Gen-Cog Mirror', color: 'bg-blue-100 text-blue-700' },
    learn: { label: 'Gen-Learn', color: 'bg-emerald-100 text-emerald-700' },
    connect: { label: 'Gen-Connect', color: 'bg-purple-100 text-purple-700' },
  };
  const tag = tagMap[post.tag];

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-4 hover:shadow-sm transition">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">by {post.author}</div>
        <span className={`text-xs px-2 py-1 rounded-full ${tag.color}`}>{tag.label}</span>
      </div>
      <h3 className="mt-2 text-lg font-bold text-gray-900">{post.title}</h3>
      <p className="mt-1 text-gray-700">{post.summary}</p>
      <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
        <span>👍 {post.likes}</span>
        <span>💬 {post.comments}</span>
        <span>🕒 {formatRelativeTime(new Date(post.timeMs), locale ?? 'en')}</span>
        <Link href={`/community/${post.id}`} className="ml-auto text-blue-600 hover:underline">
          {t('actions.readMore')}
        </Link>
      </div>
    </article>
  );
}

/* ========= 空状态 ========= */
function EmptyState() {
  const { t } = useTranslation('community');
  return (
    <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
      <p className="text-gray-700">{t('empty')}</p>
    </div>
  );
}

/* ========= 个人主页 ========= */
function ProfileHome() {
  const { t } = useTranslation('community');
  return (
    <section className="pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <aside className="space-y-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600" />
          <h3 className="mt-3 text-lg font-bold text-gray-900">{t('profile.nickname')}</h3>
          <p className="text-sm text-gray-600">{t('profile.subtitle')}</p>
        </div>
      </aside>
      <div className="lg:col-span-2">
        <p className="text-gray-700">{t('profile.emptyFeed')}</p>
      </div>
    </section>
  );
}

/* ========= i18n ========= */
export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'zh', ['common', 'community', 'footer'])),
  },
});

