import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Network, Terminal } from 'lucide-react';
import { NodeNetworkCanvas } from './NodeNetworkCanvas';
import { SpotlightCard } from './SpotlightCard';

type TerminalTab = 'terminal' | 'topology';

interface CommandEntry {
  cmd: string;
  lines: { text: string; tone?: 'cyan' | 'violet' | 'muted' | 'white' }[];
}

const COMMAND_OUTPUTS: Record<string, { text: string; tone?: 'cyan' | 'violet' | 'muted' | 'white' }[]> = {
  whoami: [
    { text: 'Gaurav Jaiswal — Senior Software Engineer', tone: 'white' },
    { text: 'Location: Hyderabad, IN  |  Exp: 5+ Years', tone: 'muted' },
    { text: 'Focus: .NET 10 · Cloud-Native (Azure/AWS) · GenAI', tone: 'cyan' },
  ],
  stack: [
    { text: '[BACKEND]  C#, .NET 10, ASP.NET, EF Core, CQRS, DDD', tone: 'cyan' },
    { text: '[GEN_AI]   LLMs, RAG, MCP, AI Agents, Vector DBs', tone: 'violet' },
    { text: '[CLOUD]    Azure (ADF/APIM/Functions) · AWS (Lambda/EKS)', tone: 'cyan' },
    { text: '[DATA]     PostgreSQL, SQL Server, Oracle, PL/SQL', tone: 'muted' },
  ],
  agents: [
    { text: '● mcp-server://supply-chain-tools    [CONNECTED]', tone: 'violet' },
    { text: '● rag-retriever://embeddings-index   [READY]', tone: 'cyan' },
    { text: '● workflow-agent://delivery-triage   [ACTIVE]', tone: 'violet' },
  ],
  status: [
    { text: 'SYSTEM_STATUS: AVAILABLE FOR HIGH-IMPACT ROLES', tone: 'cyan' },
    { text: 'CURRENT: Senior Software Engineer @ ArcelorMittal', tone: 'white' },
    { text: 'PREVIOUS: Accenture · Tata Consultancy Services', tone: 'muted' },
  ],
  help: [
    { text: 'Available commands: whoami, stack, agents, status, clear', tone: 'muted' },
  ],
};

const QUICK_COMMANDS = ['whoami', 'stack', 'agents', 'status'];

const INITIAL_HISTORY: CommandEntry[] = [
  { cmd: 'whoami', lines: COMMAND_OUTPUTS.whoami },
  { cmd: 'agents', lines: COMMAND_OUTPUTS.agents },
];

export function HeroTerminal() {
  const [tab, setTab] = useState<TerminalTab>('terminal');
  const [history, setHistory] = useState<CommandEntry[]>(INITIAL_HISTORY);
  const [input, setInput] = useState('');

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    const output = COMMAND_OUTPUTS[cmd] ?? [
      {
        text: `Command not found: "${cmd}". Try: whoami, stack, agents, status, clear`,
        tone: 'muted' as const,
      },
    ];
    setHistory((prev) => [...prev.slice(-3), { cmd, lines: output }]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const toneClass = (tone?: 'cyan' | 'violet' | 'muted' | 'white') => {
    switch (tone) {
      case 'cyan':
        return 'text-[#00F0FF]';
      case 'violet':
        return 'text-[#A794FF]';
      case 'white':
        return 'text-[#F4F4F6]';
      default:
        return 'text-[#8A8F98]';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {/* Subtle outer glow behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#00F0FF]/12 via-transparent to-[#7B61FF]/18 blur-2xl"
      />

      <SpotlightCard accent="mixed" className="shadow-2xl">
        {/* Card Header Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#080A0F]/80 px-4 py-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00F0FF]/70 shadow-[0_0_8px_rgba(0,240,255,0.65)]" />
            <span className="ml-2 hidden truncate whitespace-nowrap font-mono text-[11px] text-[#8A8F98] sm:inline">
              gj-runtime // ai-node
            </span>
          </div>

          {/* Segmented Tabs */}
          <div className="flex items-center rounded-lg border border-white/[0.08] bg-[#050507]/70 p-0.5">
            {(
              [
                { id: 'terminal', label: 'Terminal', icon: Terminal },
                { id: 'topology', label: 'Topology', icon: Network },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`relative flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    active ? 'text-[#F4F4F6]' : 'text-[#8A8F98] hover:text-[#F4F4F6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-card-tab"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-md border border-[#00F0FF]/30 bg-white/[0.06]"
                    />
                  )}
                  <Icon className="relative z-10 h-3 w-3" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="relative h-[320px] sm:h-[348px]">
          {tab === 'terminal' ? (
            <div className="flex h-full flex-col justify-between p-4 font-mono text-[12px] leading-relaxed">
              {/* History */}
              <div className="space-y-3 overflow-y-auto pr-1">
                {history.length === 0 && (
                  <p className="text-[#8A8F98]">
                    Console cleared. Click a quick command or type <span className="text-[#00F0FF]">help</span>.
                  </p>
                )}
                {history.map((entry, idx) => (
                  <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[#00F0FF]">❯</span>
                      <span className="text-[#F4F4F6]">{entry.cmd}</span>
                    </div>
                    <div className="space-y-0.5 pl-4">
                      {entry.lines.map((line, i) => (
                        <div key={i} className={`${toneClass(line.tone)} text-[11.5px]`}>
                          {line.text}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input + Quick pills */}
              <div className="mt-3 space-y-2.5 border-t border-white/[0.06] pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10.5px] text-[#8A8F98] transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF]"
                    >
                      {cmd}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => runCommand('clear')}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10.5px] text-[#8A8F98] transition-colors hover:border-[#7B61FF]/45 hover:text-[#A794FF]"
                  >
                    clear
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                  <span className="text-[#00F0FF]">❯</span>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a command (help, stack, agents)..."
                    aria-label="Interactive portfolio terminal command input"
                    className="w-full bg-transparent text-[12px] text-[#F4F4F6] placeholder:text-[#8A8F98]/60 focus:outline-none"
                  />
                </form>
              </div>
            </div>
          ) : (
            <div className="relative h-full w-full">
              <NodeNetworkCanvas />
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#050507]/80 px-3 py-1.5 font-mono text-[10.5px] backdrop-blur-md">
                <span className="flex items-center gap-1.5 text-[#F4F4F6]">
                  <Cpu className="h-3 w-3 text-[#7B61FF]" />
                  Distributed Microservices &amp; AI Mesh
                </span>
                <span className="text-[#00F0FF]">LIVE</span>
              </div>
            </div>
          )}
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
