import { useState } from 'react';
import { useRouter } from 'next/router';

export default function AuthPage() {
  const router = useRouter();
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: 调用登录 API
    router.push('/community');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: 调用注册 API
    router.push('/login');
  };

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      background: 'linear-gradient(to bottom right, #e8f3fb 0%, #edf3fa 100%)'
    }}>
      {/* 左侧宣传区域 */}
      <section style={{
        flex: 1,
        padding: '4rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        color: '#0a2540'
      }}>
        <h1 style={{ fontSize: '2.5rem', lineHeight: 1.2, marginBottom: '2rem' }}>
          In here,<br />minds collide,<br />create the future.
        </h1>
        <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
          Start by understanding yourself
        </p>
        <button style={{
          display: 'inline-block',
          padding: '0.8rem 1.5rem',
          backgroundColor: '#3b82f6',
          color: '#fff',
          border: 'none',
          borderRadius: '0.5rem',
          fontSize: '1rem',
          cursor: 'pointer'
        }}>
          Gen‑cog Mirror<span style={{ fontSize: '0.75rem', verticalAlign: 'super' }}>TM</span>
        </button>
      </section>

      {/* 右侧表单区域 */}
      <section style={{
        flex: 1,
        padding: '4rem 2rem',
        backgroundColor: '#fff',
        borderTopLeftRadius: '1rem',
        borderBottomLeftRadius: '1rem',
        boxShadow: '-4px 0 16px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          Log in / Register
        </h2>

        {/* 登录表单 */}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <input
            type="email"
            placeholder="Email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            style={{
              padding: '0.8rem',
              borderRadius: '0.5rem',
              border: '1px solid #cbd5e1'
            }}
            required
          />
          <div style={{ position: 'relative' }}>
            <input
              type="password"
              placeholder="Password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem',
                borderRadius: '0.5rem',
                border: '1px solid #cbd5e1'
              }}
              required
            />
            <a href="#" style={{ position: 'absolute', top: '50%', right: '0.75rem', fontSize: '0.85rem', color: '#3b82f6', transform: 'translateY(-50%)' }}>
              Forgot password?
            </a>
          </div>
          <button type="submit" style={{
            padding: '0.8rem',
            backgroundColor: '#3b82f6',
            color: '#fff',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            cursor: 'pointer'
          }}>
            Log in
          </button>
        </form>

        <div style={{ textAlign: 'center', margin: '1.5rem 0', color: '#6b7280' }}>
          or
        </div>

        {/* 第三方登录按钮（仅样式示例） */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
          <button style={{
            flex: 1,
            padding: '0.75rem',
            border: '1px solid #e2e8f0',
            borderRadius: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            cursor: 'pointer'
          }}>
            {/* 可以放入第三方图标，例如 Google logo */}
            <span style={{ color: '#ea4335' }}>G</span> Google
          </button>
          <button style={{
            flex: 1,
            padding: '0.75rem',
            border: '1px solid #e2e8f0',
            borderRadius: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            cursor: 'pointer'
          }}>
            <span style={{ color: '#1da1f2' }}>T</span> Twitter
          </button>
        </div>

        {/* 注册表单 */}
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <input
            type="email"
            placeholder="Email"
            value={regEmail}
            onChange={(e) => setRegEmail(e.target.value)}
            style={{
              padding: '0.8rem',
              borderRadius: '0.5rem',
              border: '1px solid #cbd5e1'
            }}
            required
          />
          <input
            type="text"
            placeholder="Username"
            value={regUsername}
            onChange={(e) => setRegUsername(e.target.value)}
            style={{
              padding: '0.8rem',
              borderRadius: '0.5rem',
              border: '1px solid #cbd5e1'
            }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={regPassword}
            onChange={(e) => setRegPassword(e.target.value)}
            style={{
              padding: '0.8rem',
              borderRadius: '0.5rem',
              border: '1px solid #cbd5e1'
            }}
            required
          />
          <button type="submit" style={{
            padding: '0.8rem',
            backgroundColor: '#3b82f6',
            color: '#fff',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            cursor: 'pointer'
          }}>
            Sign up
          </button>
        </form>

        <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '1rem' }}>
          By signing up, you agree to the <a href="#" style={{ color: '#3b82f6' }}>terms of service</a>.
        </p>
      </section>
    </section>
  );
}

