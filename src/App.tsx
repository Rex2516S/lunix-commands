import { useState, useMemo } from 'react';
import { Search, Terminal, X, Code, Info, BookOpen, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { commands, categories, Command } from './data/commands';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedCommand, setSelectedCommand] = useState<Command | null>(null);

  const filteredCommands = useMemo(() => {
    return commands.filter((cmd) => {
      const matchesSearch = cmd.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            cmd.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === '全部' || cmd.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <Terminal className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white tracking-tight">Linux 指令</h1>
                <p className="text-xs text-neutral-400">快速参考指南</p>
              </div>
            </div>
            
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-neutral-500" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-neutral-800 rounded-lg leading-5 bg-neutral-900 text-neutral-300 placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-colors"
                placeholder="搜索指令或描述..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Categories */}
        <div className="flex overflow-x-auto pb-4 mb-6 gap-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-emerald-500 text-white'
                  : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200 border border-neutral-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Command Grid */}
        {filteredCommands.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCommands.map((cmd) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={cmd.id}
                onClick={() => setSelectedCommand(cmd)}
                className="group cursor-pointer bg-neutral-900 border border-neutral-800 rounded-xl p-5 hover:border-emerald-500/50 hover:bg-neutral-800/50 transition-all duration-200 flex flex-col h-full"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-mono font-bold text-emerald-400">{cmd.name}</h3>
                  <span className="text-xs font-medium px-2 py-1 bg-neutral-800 rounded-md text-neutral-400">
                    {cmd.category}
                  </span>
                </div>
                <p className="text-sm text-neutral-400 flex-grow line-clamp-2">{cmd.description}</p>
                <div className="mt-4 flex items-center text-xs text-emerald-500/70 group-hover:text-emerald-400 font-medium transition-colors">
                  查看详情 <ChevronRight className="w-3 h-3 ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Terminal className="w-12 h-12 text-neutral-700 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-neutral-300">未找到指令</h3>
            <p className="text-neutral-500 mt-1">请尝试调整搜索词或分类过滤。</p>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCommand && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCommand(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: '100%', scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: '100%', scale: 0.9 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 w-full md:w-[600px] max-h-[90vh] bg-neutral-900 md:rounded-2xl border-t md:border border-neutral-800 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-neutral-800 bg-neutral-900/50">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-emerald-500/10 rounded-md">
                    <Terminal className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h2 className="text-xl font-mono font-bold text-white">{selectedCommand.name}</h2>
                </div>
                <button
                  onClick={() => setSelectedCommand(null)}
                  className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto custom-scrollbar">
                <div className="mb-6">
                  <p className="text-neutral-300 text-base leading-relaxed">{selectedCommand.description}</p>
                </div>

                <div className="mb-6">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-neutral-200 mb-3 uppercase tracking-wider">
                    <Code className="w-4 h-4 text-emerald-500" /> 语法
                  </h4>
                  <div className="bg-black/50 border border-neutral-800 rounded-lg p-3 font-mono text-sm text-emerald-300 overflow-x-auto">
                    {selectedCommand.syntax}
                  </div>
                </div>

                {selectedCommand.options.length > 0 && (
                  <div className="mb-6">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-neutral-200 mb-3 uppercase tracking-wider">
                      <Info className="w-4 h-4 text-emerald-500" /> 常用选项
                    </h4>
                    <div className="space-y-2">
                      {selectedCommand.options.map((opt, idx) => (
                        <div key={idx} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 p-2 rounded-md hover:bg-neutral-800/50">
                          <code className="text-emerald-400 font-mono text-sm whitespace-nowrap bg-emerald-500/10 px-1.5 py-0.5 rounded">
                            {opt.flag}
                          </code>
                          <span className="text-sm text-neutral-400">{opt.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedCommand.examples.length > 0 && (
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-neutral-200 mb-3 uppercase tracking-wider">
                      <BookOpen className="w-4 h-4 text-emerald-500" /> 示例
                    </h4>
                    <div className="space-y-4">
                      {selectedCommand.examples.map((ex, idx) => (
                        <div key={idx} className="bg-neutral-950 border border-neutral-800 rounded-lg overflow-hidden">
                          <div className="bg-neutral-900 px-3 py-2 border-b border-neutral-800">
                            <p className="text-xs text-neutral-400">{ex.description}</p>
                          </div>
                          <div className="p-3 font-mono text-sm text-emerald-300 overflow-x-auto">
                            $ {ex.code}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
