import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

interface Comment {
  id: string;
  author: string;
  content: string;
}

interface Post {
  id: string;
  title: string;
  content: string;
  tags: string[];
}

export default function PostDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      setLoading(true);
      // TODO: 根据 id 调用后端 API 获取帖子数据和评论列表
      // 下面示例中使用了模拟数据，实际项目中请替换为真实请求：
      const fetchedPost: Post = {
        id: id as string,
        title: '示例标题',
        content: '这里是帖子正文。',
        tags: ['示例', '经验分享']
      };
      const fetchedComments: Comment[] = [
        { id: 'c1', author: '用户A', content: '很有帮助！' },
        { id: 'c2', author: '用户B', content: '受教了，谢谢！' }
      ];

      setPost(fetchedPost);
      setComments(fetchedComments);
      setLoading(false);
    };

    fetchData();
  }, [id]);

  if (loading) {
    return <section style={{ padding: '2rem' }}>加载中...</section>;
  }

  if (!post) {
    return <section style={{ padding: '2rem' }}>未找到帖子。</section>;
  }

  return (
    <section style={{ padding: '2rem' }}>
      <h1>{post.title}</h1>
      <article style={{ marginTop: '1rem' }}>{post.content}</article>
      <p style={{ marginTop: '0.5rem', color: '#888' }}>
        标签：{post.tags.join(', ')}
      </p>

      <section style={{ marginTop: '2rem' }}>
        <h2>评论</h2>
        {comments.length === 0 ? (
          <p>还没有评论，欢迎发表你的观点！</p>
        ) : (
          <ul>
            {comments.map((comment) => (
              <li key={comment.id} style={{ marginBottom: '0.5rem' }}>
                <strong>{comment.author}：</strong>{comment.content}
              </li>
            ))}
          </ul>
        )}
        {/* 可在这里添加评论表单，提交后更新评论列表 */}
      </section>
    </section>
  );
}

