import { Cloud, Zap, Users, Shield, Download, ArrowRight, Brain, Clock, Globe, Terminal, Cpu, Database, Lock, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100">
      {/* 背景装饰 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800/5 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <header className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl text-center relative z-10">
          {/* 徽章 */}
          <div className="mb-8 flex justify-center">
            <div className="animate-float">
              <div className="rounded-2xl bg-gradient-to-br from-red-600 to-red-800 p-4 shadow-2xl animate-pulse-glow relative overflow-hidden">
                <Brain className="h-12 w-12 text-white relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 to-transparent"></div>
              </div>
            </div>
          </div>

          {/* 标题 */}
          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl mb-4">
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">
              OpenClaw
            </span>
            <span className="text-zinc-100"> Mem</span>
            <span className="animate-blink text-red-500">_</span>
          </h1>

          {/* 副标题 */}
          <p className="mt-6 text-lg sm:text-xl leading-8 text-zinc-400 max-w-2xl mx-auto">
            为 OpenClaw 框架精心筛选的记忆插件
            <br />
            <span className="text-red-400">一键安装，即刻拥有超强记忆能力</span>
          </p>

          {/* CTA 按钮 */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#install"
              className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-red-600/25 hover:shadow-red-600/40 transition-all flex items-center gap-2"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>
              <Download className="h-5 w-5 relative z-10" />
              <span className="relative z-10">一键安装</span>
            </a>
            <a
              href="#features"
              className="group flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/50 px-8 py-4 text-sm font-semibold text-zinc-300 hover:border-red-500/50 hover:text-red-400 transition-all"
            >
              了解更多
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* 代码装饰 */}
          <div className="mt-12 flex justify-center">
            <div className="code-block rounded-lg px-4 py-2 font-mono text-xs text-zinc-500">
              <span className="text-red-400">$</span> openclaw plugin install timem-ai
            </div>
          </div>
        </div>
      </header>

      {/* 推荐插件 Section */}
      <section className="py-24 relative" id="recommended">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-sm font-medium text-red-400 mb-6">
              <Sparkles className="h-4 w-4" />
              默认推荐
            </div>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                TiMEM AI
              </span>
            </h2>

            <p className="mt-4 text-lg text-zinc-400">
              专为国内用户优化的云端记忆解决方案
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <div className="geek-card rounded-3xl p-8 relative overflow-hidden">
              {/* 顶部光效 */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent"></div>

              <div className="flex items-center gap-4 mb-8">
                <div className="rounded-xl bg-gradient-to-br from-red-600 to-red-800 p-3 shadow-lg shadow-red-600/20">
                  <Cloud className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">TiMEM AI</h3>
                  <p className="text-sm text-zinc-500">云端记忆存储与协同</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Globe, title: "国内服务器", desc: "低延迟访问，数据不出境" },
                  { icon: Users, title: "团队协作", desc: "共享记忆空间，无缝协作" },
                  { icon: Lock, title: "数据安全", desc: "端到端加密，隐私保护" },
                  { icon: Clock, title: "历史回溯", desc: "时间线管理，随时回溯" },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-red-500/30 transition-colors">
                    <item.icon className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-zinc-200">{item.title}</p>
                      <p className="text-sm text-zinc-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-800">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-zinc-500 font-mono">
                    <span className="text-red-400">[</span>推荐配置<span className="text-red-400">]</span> 开箱即用
                  </div>
                  <button className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-red-600 to-red-700 px-6 py-2.5 text-sm font-bold text-white hover:shadow-lg hover:shadow-red-600/25 transition-all flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    选择此插件
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 功能特性 Section */}
      <section className="py-24 relative" id="features">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="text-zinc-100">为什么选择 </span>
              <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">OpenClaw Mem</span>
            </h2>
            <p className="mt-4 text-lg text-zinc-400">
              为你的 AI 助手赋予持久记忆能力
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Zap, title: "一键安装", desc: "简单配置，快速集成到 OpenClaw 框架" },
                { icon: Cloud, title: "云端备份", desc: "记忆数据安全存储，多端同步" },
                { icon: Users, title: "协同工作", desc: "团队共享记忆，提升协作效率" },
                { icon: Cpu, title: "智能检索", desc: "基于语义的记忆检索，精准召回" },
                { icon: Shield, title: "隐私保护", desc: "数据加密存储，权限精细控制" },
                { icon: Database, title: "时序管理", desc: "时间线视图，记忆演变一目了然" },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="geek-card rounded-2xl p-6 relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="rounded-xl bg-zinc-900 p-3 w-fit border border-zinc-800 group-hover:border-red-500/30 transition-colors">
                    <feature.icon className="h-6 w-6 text-red-500" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-zinc-200">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-zinc-500">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 安装指南 Section */}
      <section className="py-24 relative" id="install">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">快速开始</span>
            </h2>
            <p className="mt-4 text-lg text-zinc-400">
              三步开启你的记忆增强之旅
            </p>
          </div>

          <div className="mt-16 space-y-6">
            {[
              {
                step: "01",
                title: "安装 OpenClaw",
                code: "npm install -g openclaw",
              },
              {
                step: "02",
                title: "安装 TiMEM 插件",
                code: "openclaw plugin install timem-ai",
              },
              {
                step: "03",
                title: "配置云端同步",
                code: "openclaw mem config --provider timem",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="geek-card rounded-2xl p-6 flex gap-6 items-start"
              >
                <div className="flex-shrink-0">
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-red-800 text-lg font-bold text-white shadow-lg shadow-red-600/20"
                  >
                    {item.step}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-zinc-200 mb-3">
                    {item.title}
                  </h3>
                  <div className="code-block rounded-xl p-4 font-mono text-sm text-zinc-400 overflow-x-auto"
                  >
                    <span className="text-red-400">$</span> {item.code}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-3xl bg-gradient-to-r from-red-600 via-red-700 to-red-800 p-1">
            <div className="rounded-[22px] bg-zinc-950/50 backdrop-blur-sm p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                准备好开始了吗？
              </h3>
              <p className="text-zinc-400 mb-6">
                一键安装，即刻体验持久记忆的力量
              </p>
              <button className="group inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-bold text-red-600 hover:bg-zinc-100 transition-colors shadow-lg"
              >
                <Download className="h-5 w-5 group-hover:animate-bounce" />
                立即安装
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-gradient-to-br from-red-600 to-red-800 p-2">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                OpenClaw <span className="text-red-500">Mem</span>
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-zinc-500">
              <span>© 2026 OpenClaw Mem</span>
              <span className="text-zinc-700">|</span>
              <span>为 OpenClaw 框架提供记忆增强方案</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
