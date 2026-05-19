import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { cookies } from 'next/headers'
import fs from 'fs/promises'
import path from 'path'
import matter from 'gray-matter'
import { marked } from 'marked'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

type Props = {
  params: Promise<{ slug?: string[] }>
}

function getMarkdownPath(slug: string[] | undefined, lang: string) {
  const contentDir = path.join(process.cwd(), 'src/content/learn')
  
  if (!slug || slug.length === 0) {
    return path.join(contentDir, `index.${lang}.md`)
  }
  
  const slugPath = slug.join('/')
  const indexPath = path.join(contentDir, slugPath, `index.${lang}.md`)
  const directPath = path.join(contentDir, `${slugPath}.${lang}.md`)
  
  return { indexPath, directPath }
}

async function getMarkdownContent(slug: string[] | undefined, lang: string) {
  const paths = getMarkdownPath(slug, lang)
  
  // 调试日志
  console.log('🔍 Attempting to load:', {
    slug: slug ? slug.join('/') : 'index',
    lang,
    paths: typeof paths === 'string' ? paths : paths
  })
  
  let filePath: string
  
  if (typeof paths === 'string') {
    filePath = paths
    console.log('📄 Using single path:', filePath)
  } else {
    try {
      await fs.access(paths.indexPath)
      filePath = paths.indexPath
      console.log('✅ Found index file:', filePath)
    } catch (e) {
      console.log('❌ Index not found, trying direct...')
      try {
        await fs.access(paths.directPath)
        filePath = paths.directPath
        console.log('✅ Found direct file:', filePath)
      } catch (e2) {
        console.log('❌ Direct file not found either!')
        console.log('❌ Error:', e2)
        return null
      }
    }
  }
  
  try {
    const fileContents = await fs.readFile(filePath, 'utf8')
    const { data, content } = matter(fileContents)
    const contentHtml = marked(content)
    
    console.log('✅ Successfully loaded and parsed:', filePath)
    
    return {
      frontmatter: data,
      content: contentHtml
    }
  } catch (error) {
    console.error('❌ Error reading markdown:', error)
    return null
  }
}

function LoadingSpinner() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="text-6xl text-blue-400">⟳</div>
    </div>
  )
}

async function LearnContent({ params }: Props) {
  const cookieStore = await cookies(); const langVal = cookieStore.get('lang')?.value; const lang = (langVal === 'en' || langVal === 'de' || langVal === 'zh') ? langVal : 'zh'
  const { slug } = await params
  // Static routes handled by their own page.tsx — don't intercept
  const STATIC_PREFIXES = [
    'cognitive-hygiene',
    'biases',
    'become-yours',
  'becoming-yourself',
    'become-yours',
  'becoming-yourself',
    'decision-making-basics',
    'foundations',
    'biases',
    'biases',
    'decision-making-basics',
    'cognitive-economy',
    'become-yours',
  'becoming-yourself',
    'become-yours',
  'becoming-yourself',
    'foundations',
  ]
  const slugArr = await params
  const firstSegment = (slugArr.slug?.[0] ?? '')
  const secondSegment = (slugArr.slug?.[1] ?? '')
  if (STATIC_PREFIXES.includes(firstSegment)) {
    notFound()
  }

  
  const data = await getMarkdownContent(slug, lang)
  
  if (!data) {
    notFound()
  }
  
  const { frontmatter, content } = data
  
  return (
    <div className="relative">
      {slug && slug.length > 0 && (
        <div className="container mx-auto px-4 pt-8">
          <Link 
            href="/learn"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Learn
          </Link>
        </div>
      )}

      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {frontmatter.emoji && (
              <div className="text-6xl mb-8">{frontmatter.emoji}</div>
            )}
            <h1 className="text-4xl md:text-5xl font-light">
              {frontmatter.title || 'Learn'}
            </h1>
            {frontmatter.subtitle && (
              <p className="text-xl opacity-80">{frontmatter.subtitle}</p>
            )}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <article className="max-w-4xl mx-auto prose prose-invert prose-lg prose-blue">
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </article>
        </div>
      </section>
    </div>
  )
}

export default async function LearnPage(props: Props) {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <LearnContent {...props} />
    </Suspense>
  )
}

export async function generateMetadata({ params }: Props) {
  const lang = "en"
  const { slug } = await params
  // Static routes handled by their own page.tsx — don't intercept
  const STATIC_PREFIXES = [
    'cognitive-hygiene',
    'biases',
    'become-yours',
  'becoming-yourself',
    'become-yours',
  'becoming-yourself',
    'decision-making-basics',
    'foundations',
    'biases',
    'biases',
    'decision-making-basics',
    'cognitive-economy',
    'become-yours',
  'becoming-yourself',
    'become-yours',
  'becoming-yourself',
    'foundations',
  ]
  const slugArr = await params
  const firstSegment = (slugArr.slug?.[0] ?? '')
  const secondSegment = (slugArr.slug?.[1] ?? '')
  if (STATIC_PREFIXES.includes(firstSegment)) {
    notFound()
  }

  
  const data = await getMarkdownContent(slug, lang)
  
  if (!data) {
    return {
      title: 'Learn - GENSIYO'
    }
  }
  
  return {
    title: `${data.frontmatter.title || 'Learn'} - GENSIYO`,
    description: data.frontmatter.description || data.frontmatter.subtitle
  }
}

