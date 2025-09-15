import { signIn } from "next-auth/react";
import { useRouter } from "next/router";

export default function AuthPage() {
  const router = useRouter();
  const next = (router.query.next as string) || "/";

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border p-6 shadow-sm">
        <h1 className="text-xl font-semibold mb-4">登录 / 注册</h1>
        <p className="text-sm text-gray-600 mb-6">
          使用你的 GitHub 账号快速登录。登录后将跳转回：<span className="font-mono">{next}</span>
        </p>
        <button
          onClick={() => signIn("github", { callbackUrl: next })}
          className="w-full rounded-xl bg-gray-900 text-white py-2.5 hover:bg-gray-800"
        >
          使用 GitHub 登录
        </button>
        <p className="text-xs text-gray-500 mt-4">
          登录即表示同意我们的隐私政策与服务条款。
        </p>
      </div>
    </div>
  );
}

