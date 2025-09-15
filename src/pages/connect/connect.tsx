/* Connect Section - 重新设计 */
<section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl">
  <div className="text-center mb-12">
    <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
      Connect
    </h2>
    <h3 className="text-2xl text-gray-700 mb-4">Gen-Connect™</h3>
    <p className="text-xl text-gray-600 mb-2">认知协作网络 · Cognitive Collaboration Network</p>
    <p className="text-lg text-gray-500 max-w-3xl mx-auto">
      从个人洞察到集体智慧，构建去中心化的认知经济生态
    </p>
  </div>

  {/* 核心价值主张 */}
  <div className="text-center mb-12">
    <div className="inline-flex items-center gap-4 bg-white/70 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-sm">
      <div className="text-center">
        <div className="text-2xl font-bold text-purple-600">个人镜像</div>
        <div className="text-sm text-gray-600">Mirror</div>
      </div>
      <div className="text-3xl text-gray-400">→</div>
      <div className="text-center">
        <div className="text-2xl font-bold text-blue-600">学习成长</div>
        <div className="text-sm text-gray-600">Learn</div>
      </div>
      <div className="text-3xl text-gray-400">→</div>
      <div className="text-center">
        <div className="text-2xl font-bold text-green-600">协作网络</div>
        <div className="text-sm text-gray-600">Connect</div>
      </div>
    </div>
  </div>

  {/* 重新设计的三大模块 */}
  <div className="grid lg:grid-cols-3 gap-8 mb-12">
    
    {/* 社区空间 - 升级版 */}
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
      <div className="mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h4 className="text-xl font-bold mb-2">认知社区</h4>
        <p className="text-gray-600 text-sm leading-relaxed">
          分享测评洞察、学习路径与协作模版，在开放讨论中获得认知共鸣与突破
        </p>
      </div>
      
      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <span>Mirror 结果分享与解读</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          <span>个性化学习路径交流</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>认知成长同伴匹配</span>
        </div>
      </div>
      
      <Link 
        href="/community" 
        className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
      >
        <span>加入社区</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </div>

    {/* 知识市场 - 全新概念 */}
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
      <div className="mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h4 className="text-xl font-bold mb-2">认知市场</h4>
        <p className="text-gray-600 text-sm leading-relaxed">
          认知资产交易平台：购买、出售和定制化认知训练模版、决策框架与思维工具
        </p>
      </div>
      
      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>认知训练模版库</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
          <span>决策框架与工具包</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <span>定制化认知解决方案</span>
        </div>
      </div>
      
      <Link 
        href="/marketplace" 
        className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
      >
        <span>探索市场</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </div>

    {/* 认知实验室 - 升级概念 */}
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
      <div className="mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h4 className="text-xl font-bold mb-2">认知实验室</h4>
        <p className="text-gray-600 text-sm leading-relaxed">
          个人与团队的私有认知空间，进行思维实验、A/B测试认知策略，构建专属知识图谱
        </p>
      </div>
      
      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
          <span>私有认知实验空间</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <span>团队协作认知对齐</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          <span>个性化知识图谱构建</span>
        </div>
      </div>
      
      <Link 
        href="/mylab" 
        className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
      >
        <span>启动实验室</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </div>
  </div>

  {/* 认知经济愿景 */}
  <div className="text-center bg-white/50 backdrop-blur-sm rounded-2xl p-8">
    <h4 className="text-2xl font-bold mb-4 text-gray-800">构建认知经济生态</h4>
    <p className="text-gray-600 max-w-4xl mx-auto leading-relaxed">
      从个人认知洞察到集体智慧网络，Gen-Connect 让每个人的认知价值得以量化、交换与放大。
      在这里，思维模式成为数字资产，认知能力转化为协作优势，创新突破通过网络效应指数级扩散。
    </p>
    
    <div className="mt-8 flex justify-center">
      <div className="inline-flex items-center gap-6 text-sm text-gray-500">
        <span>个人认知资产化</span>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        <span>集体智慧网络化</span>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        <span>创新价值指数化</span>
      </div>
    </div>
  </div>
</section>

