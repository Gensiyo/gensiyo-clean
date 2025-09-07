import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 联系我们 */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">联系我们</h3>
            <ul className="space-y-2 text-sm">
              <li>support@gensiyo.com</li>
              <li>
                <Link href="/docs">API 文档</Link>
              </li>
            </ul>
          </div>

          {/* 产品 */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">产品</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products/alpha">Alpha 版本</Link></li>
              <li><Link href="/products/beta">Beta 版本</Link></li>
              <li><Link href="/creator">Creator 计划</Link></li>
            </ul>
          </div>

          {/* 社区 */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">社区</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/forum">用户论坛</Link></li>
              <li><Link href="/developers">开发者社区</Link></li>
              <li><Link href="/roadmap">路线图</Link></li>
            </ul>
          </div>

          {/* 法律 */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">法律</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy">隐私政策</Link></li>
              <li><Link href="/terms">服务条款</Link></li>
              <li><Link href="/license">许可协议</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          © 2024 Gensiyo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

