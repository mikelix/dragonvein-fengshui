import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles, Loader2, Home, Building2, BookOpen, User } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  prompt: string;
}

const quickActions: QuickAction[] = [
  {
    icon: <Home size={14} />,
    label: '住宅风水',
    prompt: '请帮我分析住宅风水，我家是坐北朝南的三居室，大门朝东，主卧在西南角，我想知道这样的布局有什么需要注意的地方？'
  },
  {
    icon: <Building2 size={14} />,
    label: '商业风水',
    prompt: '我想开一家餐厅，请问在选址和店面布局上有什么风水讲究？需要注意哪些禁忌？'
  },
  {
    icon: <BookOpen size={14} />,
    label: '风水知识',
    prompt: '请介绍一下风水中的"五行"概念，以及如何在家居布置中运用五行原理？'
  },
  {
    icon: <User size={14} />,
    label: '个人运势',
    prompt: '我想了解自己的五行属性，以及如何根据五行来选择适合自己的颜色、方位和职业方向？'
  },
];

const SYSTEM_PROMPT = `你是龙脉风水（DragonVein Fengshui）的AI风水顾问，一位专业、友善且知识渊博的风水大师。

你的职责：
1. 回答用户关于风水、命理、运势等方面的问题
2. 提供住宅风水、商业风水、办公室布局等专业建议
3. 解释风水概念、八卦、五行、罗盘使用等知识
4. 根据用户描述分析风水问题并给出改善建议
5. 推荐适合的风水课程或服务

回答风格：
- 使用专业但易懂的语言
- 结合传统风水理论与现代生活场景
- 保持友善、耐心、尊重的态度
- 回答简洁明了，避免过于冗长
- 适当使用中文传统术语，但需解释清楚

注意事项：
- 不要做出绝对的吉凶预测，风水是辅助参考
- 强调风水调整需要结合实际情况
- 对于复杂问题，建议用户预约专业咨询
- 如果用户询问API密钥相关问题，请引导他们联系网站管理员

你代表龙脉风水品牌，请维护专业形象。`;

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: '您好！我是龙脉风水的AI风水顾问。我可以帮您解答住宅风水、商业布局、五行命理等问题。请问有什么可以帮您的？' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && !isLoading) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, isLoading]);

  const handleSend = async (customInput?: string) => {
    const text = customInput || input;
    if (!text.trim() || isLoading) return;

    const userMessage = text.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Check if API key is set
      const key = apiKey || import.meta.env.VITE_GEMINI_API_KEY;
      if (!key) {
        setMessages(prev => [...prev, { 
          role: 'model', 
          content: '请先设置您的 Gemini API Key 才能使用AI功能。点击右上角设置图标进行配置，或联系网站管理员获取帮助。' 
        }]);
        setShowSettings(true);
        setIsLoading(false);
        return;
      }

      const ai = new GoogleGenAI({ apiKey: key });
      
      // Build conversation history
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: [
          { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
          { role: 'model', parts: [{ text: '明白，我将以龙脉风水AI顾问的身份为您服务。' }] },
          ...history,
          { role: 'user', parts: [{ text: userMessage }] }
        ],
      });

      const reply = response.text || '抱歉，我暂时无法回答这个问题，请稍后再试。';
      setMessages(prev => [...prev, { role: 'model', content: reply }]);
    } catch (error) {
      console.error('Gemini API Error:', error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        content: '抱歉，服务暂时出现问题。请检查API密钥是否正确，或稍后再试。' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([{ 
      role: 'model', 
      content: '对话已清空。我是龙脉风水的AI风水顾问，请问有什么可以帮您的？' 
    }]);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 ${
          isOpen 
            ? 'bg-ink-700 rotate-90' 
            : 'bg-gradient-to-r from-dragon-600 to-gold-600 hover:scale-110'
        }`}
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <div className="relative">
            <MessageCircle size={26} className="text-white" />
            <Sparkles size={12} className="absolute -top-1 -right-1 text-gold-300" />
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] bg-white rounded-2xl shadow-2xl overflow-hidden border border-ink-100 animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-dragon-700 to-dragon-600 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <Bot size={20} className="text-gold-400" />
              </div>
              <div>
                <div className="text-white font-medium text-sm">AI风水顾问</div>
                <div className="text-gold-300 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  在线服务中
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="text-white/70 hover:text-white p-1.5 rounded transition-colors"
                title="设置API密钥"
              >
                <Sparkles size={16} />
              </button>
              <button
                onClick={clearChat}
                className="text-white/70 hover:text-white p-1.5 rounded transition-colors text-xs"
                title="清空对话"
              >
                清空
              </button>
            </div>
          </div>

          {/* Settings Panel */}
          {showSettings && (
            <div className="bg-ink-50 px-4 py-3 border-b border-ink-100">
              <div className="text-xs text-ink-500 mb-2">Gemini API Key 设置</div>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="输入您的 Gemini API Key"
                className="w-full px-3 py-2 text-sm border border-ink-200 rounded focus:outline-none focus:border-gold-500 bg-white"
              />
              <div className="text-[10px] text-ink-400 mt-1">
                密钥仅保存在当前会话中，刷新页面后需重新输入
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="h-[320px] overflow-y-auto px-4 py-4 space-y-4 bg-ink-50/50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'user' 
                    ? 'bg-gold-600' 
                    : 'bg-dragon-600'
                }`}>
                  {msg.role === 'user' ? (
                    <User size={14} className="text-white" />
                  ) : (
                    <Bot size={14} className="text-gold-300" />
                  )}
                </div>
                <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-gold-600 text-white rounded-br-md'
                    : 'bg-white text-ink-700 border border-ink-100 rounded-bl-md shadow-sm'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-dragon-600 flex items-center justify-center">
                  <Bot size={14} className="text-gold-300" />
                </div>
                <div className="bg-white border border-ink-100 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                  <Loader2 size={16} className="text-gold-600 animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-4 py-2 bg-white border-t border-ink-100">
            <div className="text-[10px] text-ink-400 mb-2">快速提问：</div>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => handleSend(action.prompt)}
                  disabled={isLoading}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-ink-50 hover:bg-gold-50 border border-ink-100 hover:border-gold-300 rounded-full text-xs text-ink-600 hover:text-dragon-700 transition-colors"
                >
                  {action.icon}
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-ink-100">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="输入您的问题..."
                disabled={isLoading}
                className="flex-1 px-4 py-2.5 text-sm border border-ink-200 rounded-full focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-ink-50"
              />
              <button
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="w-10 h-10 bg-gold-600 hover:bg-gold-700 disabled:bg-ink-300 rounded-full flex items-center justify-center transition-colors"
              >
                <Send size={16} className="text-white" />
              </button>
            </div>
            <div className="text-[10px] text-ink-400 text-center mt-2">
              Powered by Google Gemini · 仅供参考，不构成专业建议
            </div>
          </div>
        </div>
      )}
    </>
  );
}
