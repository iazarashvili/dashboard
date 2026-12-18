"use client";

import { useState, useEffect } from "react";
import {
  sessions,
  isSessionActive,
  minutesUntilSession,
  formatCountdown,
  getSessionNyTime,
  type TradingSession,
} from "@/lib/sessions";
import { Globe, MapPin, Zap, Timer, AlertTriangle, Newspaper, TrendingUp } from "lucide-react";
import UnicornModel from "@/components/diagrams/UnicornModel";
import InversionFVGModel from "@/components/diagrams/InversionFVGModel";
import OTEModel from "@/components/diagrams/OTEModel";

interface NewsEvent {
  title: string;
  country: string;
  date: string;
  forecast: string;
  previous: string;
}

export default function Dashboard() {
  const [now, setNow] = useState(() => new Date());
  const [telegramStatus, setTelegramStatus] = useState<"unknown" | "ok" | "error">("unknown");
  const [newsEvents, setNewsEvents] = useState<NewsEvent[]>([]);
  const [activeTab, setActiveTab] = useState<"sessions" | "news" | "trading">("sessions");
  const [tradingSection, setTradingSection] = useState<"killzones" | "entry-models">("killzones");
  const [entryModel, setEntryModel] = useState<"mentorship" | "unicorn" | "ifvg" | "ote">("mentorship");

  // Update clock every second
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Fetch high-impact news
  useEffect(() => {
    const fetchNews = () => {
      fetch("/api/news")
        .then((r) => r.json())
        .then((d) => setNewsEvents(d.events ?? []))
        .catch(() => {});
    };
    fetchNews();
    const id = setInterval(fetchNews, 5 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  // Check telegram config on mount
  useEffect(() => {
    fetch("/api/telegram/notify")
      .then((r) => r.json())
      .then((d) => setTelegramStatus(d.configured ? "ok" : "error"))
      .catch(() => setTelegramStatus("error"));
  }, []);

  const utcHour = now.getUTCHours();
  const utcMinute = now.getUTCMinutes();

  // Georgian time (UTC+4)
  const geoTime = new Date(now.getTime() + 4 * 60 * 60 * 1000);
  const geoStr = geoTime.toISOString().slice(11, 19);

  // NY time (DST-aware)
  const nyStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "America/New_York",
  });

  // UTC time
  const utcStr = now.toISOString().slice(11, 19);

  // Notifications are handled server-side via /api/cron/sessions

  const activeSessions = sessions.filter((s) => isSessionActive(s, utcHour));
  const upcomingSessions = sessions
    .filter((s) => !isSessionActive(s, utcHour))
    .sort(
      (a, b) =>
        minutesUntilSession(a, utcHour, utcMinute) -
        minutesUntilSession(b, utcHour, utcMinute)
    );

  return (
    <div className="flex flex-col h-screen" style={{ background: "#0a0f1a" }}>
      {/* Header */}
      <header className="border-b border-white/[0.08] px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h1 className="text-[16px] sm:text-[22px] font-bold tracking-[1px] sm:tracking-[2px]">
              <span className="text-[#f1f5f9]">TRADING </span>
              <span className="text-[#f59e0b]">SESSIONS</span>
            </h1>
            <p className="text-[10px] sm:text-[11px] text-[#64748b] tracking-[0.5px] mt-0.5">
              Forex & Index Session Monitor
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5">
              <div
                className={`w-2 h-2 rounded-full ${
                  telegramStatus === "ok"
                    ? "bg-[#10b981] shadow-[0_0_8px_#10b981]"
                    : telegramStatus === "error"
                    ? "bg-[#ef4444]"
                    : "bg-[#374151]"
                }`}
              />
              <span className="text-[10px] sm:text-[11px] text-[#94a3b8] uppercase tracking-[0.5px] hidden sm:inline">
                TG {telegramStatus === "ok" ? "Connected" : telegramStatus === "error" ? "Not Set" : "..."}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Time Bar */}
      <div className="border-b border-white/[0.08] px-4 sm:px-6 py-2.5 sm:py-3 flex flex-wrap items-center gap-3 sm:gap-8 bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#ef4444]" />
          <span className="text-[10px] sm:text-[11px] text-[#64748b] uppercase">GEO</span>
          <span className="text-[13px] sm:text-[15px] font-bold text-[#f1f5f9] font-mono">{geoStr}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Globe className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#60a5fa]" />
          <span className="text-[10px] sm:text-[11px] text-[#64748b] uppercase">UTC</span>
          <span className="text-[13px] sm:text-[15px] font-bold text-[#94a3b8] font-mono">{utcStr}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Globe className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#f59e0b]" />
          <span className="text-[10px] sm:text-[11px] text-[#64748b] uppercase">NY</span>
          <span className="text-[13px] sm:text-[15px] font-bold text-[#94a3b8] font-mono">{nyStr}</span>
        </div>
        <div className="flex items-center gap-1.5 sm:ml-auto">
          <Zap
            className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
              activeSessions.length > 0 ? "text-[#10b981]" : "text-[#374151]"
            }`}
          />
          <span className="text-[10px] sm:text-[11px] text-[#94a3b8] uppercase">
            {activeSessions.length} Active
          </span>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="border-b border-white/[0.08] px-4 sm:px-6 flex items-center gap-1 bg-white/[0.02]">
        <button
          onClick={() => setActiveTab("sessions")}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.5px] border-b-2 transition-colors ${
            activeTab === "sessions"
              ? "border-[#f59e0b] text-[#f1f5f9]"
              : "border-transparent text-[#64748b] hover:text-[#94a3b8]"
          }`}
        >
          <Zap className="h-3.5 w-3.5" />
          Sessions
          {activeSessions.length > 0 && (
            <span className={`text-[9px] px-1.5 py-px rounded-full ${
              activeTab === "sessions" ? "bg-[#10b981]/20 text-[#10b981]" : "bg-white/[0.08] text-[#94a3b8]"
            }`}>
              {activeSessions.length} live
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab("news")}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.5px] border-b-2 transition-colors ${
            activeTab === "news"
              ? "border-[#ef4444] text-[#f1f5f9]"
              : "border-transparent text-[#64748b] hover:text-[#94a3b8]"
          }`}
        >
          <Newspaper className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Forex Factory</span>
          <span className="sm:hidden">News</span>
          {newsEvents.length > 0 && (
            <span className={`text-[9px] px-1.5 py-px rounded-full ${
              activeTab === "news" ? "bg-[#ef4444]/20 text-[#ef4444]" : "bg-white/[0.08] text-[#94a3b8]"
            }`}>
              {newsEvents.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab("trading")}
          className={`flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.5px] border-b-2 transition-colors ${
            activeTab === "trading"
              ? "border-[#10b981] text-[#f1f5f9]"
              : "border-transparent text-[#64748b] hover:text-[#94a3b8]"
          }`}
        >
          <TrendingUp className="h-3.5 w-3.5" />
          Trading
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        {/* Sessions Tab */}
        {activeTab === "sessions" && (
          <>
            {/* Active Sessions */}
            {activeSessions.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="w-2 h-2 rounded-full bg-[#10b981]"
                    style={{ animation: "pulse-dot 1.2s infinite" }}
                  />
                  <h2 className="text-[13px] font-bold text-[#10b981] uppercase tracking-[1px]">
                    Active Now
                  </h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                  {activeSessions.map((session) => (
                    <SessionCard key={session.id} session={session} active utcHour={utcHour} utcMinute={utcMinute} />
                  ))}
                </div>
              </div>
            )}

            {/* Upcoming Sessions */}
            {upcomingSessions.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Timer className="h-3.5 w-3.5 text-[#64748b]" />
                  <h2 className="text-[13px] font-bold text-[#64748b] uppercase tracking-[1px]">
                    Upcoming
                  </h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                  {upcomingSessions.map((session) => (
                    <SessionCard key={session.id} session={session} active={false} utcHour={utcHour} utcMinute={utcMinute} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Forex Factory Tab */}
        {activeTab === "news" && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-3.5 w-3.5 text-[#ef4444]" />
              <h2 className="text-[13px] font-bold text-[#ef4444] uppercase tracking-[1px]">
                High Impact News This Week
              </h2>
              <span className="text-[10px] bg-[#ef4444]/20 text-[#ef4444] px-2 py-0.5 rounded font-bold">
                {newsEvents.length}
              </span>
            </div>
            {newsEvents.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
                {newsEvents.map((event, i) => (
                  <NewsCard key={`${event.title}-${event.date}-${i}`} event={event} now={now} />
                ))}
              </div>
            ) : (
              <p className="text-[#64748b] text-[13px]">No high-impact news this week.</p>
            )}
          </div>
        )}

        {/* Trading Tab */}
        {activeTab === "trading" && (
          <div className="flex gap-4 sm:gap-6">
            {/* Sidebar Menu */}
            <nav className="shrink-0 w-44 sm:w-52 border-r border-white/[0.08] pr-4 sm:pr-6">
              <ul className="space-y-1">
                <li>
                  <button
                    onClick={() => setTradingSection("killzones")}
                    className={`w-full text-left px-3 py-2 rounded-md text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.5px] transition-colors ${
                      tradingSection === "killzones"
                        ? "bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30"
                        : "text-[#64748b] hover:text-[#94a3b8] hover:bg-white/[0.04]"
                    }`}
                  >
                    ICT Killzones & Macros
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setTradingSection("entry-models")}
                    className={`w-full text-left px-3 py-2 rounded-md text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.5px] transition-colors ${
                      tradingSection === "entry-models"
                        ? "bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30"
                        : "text-[#64748b] hover:text-[#94a3b8] hover:bg-white/[0.04]"
                    }`}
                  >
                    Entry Models
                  </button>
                  {tradingSection === "entry-models" && (
                    <ul className="mt-1 ml-3 space-y-0.5 border-l border-white/[0.08] pl-3">
                      {([
                        { key: "mentorship" as const, label: "ICT 2022 Mentorship" },
                        { key: "unicorn" as const, label: "ICT Unicorn Model" },
                        { key: "ifvg" as const, label: "Inversion FVG Model" },
                        { key: "ote" as const, label: "Optimal Trade Entry" },
                      ]).map((item) => (
                        <li key={item.key}>
                          <button
                            onClick={() => setEntryModel(item.key)}
                            className={`w-full text-left px-2 py-1.5 rounded text-[10px] sm:text-[11px] font-medium transition-colors ${
                              entryModel === item.key
                                ? "text-[#f59e0b] bg-[#f59e0b]/10"
                                : "text-[#64748b] hover:text-[#94a3b8] hover:bg-white/[0.04]"
                            }`}
                          >
                            {item.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              </ul>
            </nav>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {tradingSection === "killzones" && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-3.5 w-3.5 text-[#10b981]" />
                    <h2 className="text-[13px] font-bold text-[#10b981] uppercase tracking-[1px]">
                      ICT Killzones & Macros
                    </h2>
                  </div>
                  <div style={{ maxWidth: "800px" }} className="mx-auto rounded-lg border border-white/[0.08] bg-white/[0.02] p-2.5 sm:p-3">
                    <img
                      src="/ict-killzones-macros.png"
                      alt="ICT Killzones & Macros — London, NY AM, NY Lunch+PM macros, Indices and Forex session times"
                      className="w-full rounded-md"
                    />
                    <p className="text-[11px] text-[#94a3b8] mt-2 leading-relaxed">
                      ICT Killzones და Macros დროები — London, New York AM, New York Lunch+PM მაკროები, ინდექსებისა და Forex-ის სესიების განრიგი EST (New York) და Tbilisi დროით.
                    </p>
                  </div>
                </div>
              )}

              {tradingSection === "entry-models" && entryModel === "mentorship" && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-3.5 w-3.5 text-[#10b981]" />
                    <h2 className="text-[13px] font-bold text-[#10b981] uppercase tracking-[1px]">
                      ICT 2022 Mentorship Model
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {[
                      { src: "/ict-2022-mentorship-1.png", title: "LQ Sweep → MSS → FVG", desc: "ლიკვიდობის sweep, Market Structure Shift და Fair Value Gap-ზე შესვლა. სქემატური მოდელი." },
                      { src: "/ict-2022-mentorship-2.png", title: "Range → FVG Entry (NY Midnight / London Open)", desc: "რეინჯის ფორმირება, LQ Sweep, MSS და FVG-ზე Trade Entry. NY Midnight და London Open დროის კონტექსტში." },
                      { src: "/ict-2022-mentorship-3.png", title: "OTE on Return to PD Array", desc: "Optimal Trade Entry — Fibonacci 0.618-0.786 ზონაში შესვლა PD Array-ზე დაბრუნებისას." },
                      { src: "/ict-2022-mentorship-4.png", title: "FVG Entry on PD Array (NY Open)", desc: "რეინჯის sweep → MSS → FVG-ზე შესვლა PD Array-ზე დაბრუნებისას. NY Open კონტექსტში." },
                      { src: "/ict-2022-mentorship-5.png", title: "Real Chart Example — Return to FVG", desc: "რეალური ჩარტის მაგალითი (candlestick). LQ Sweep, MSS და Trade Entry on Return to FVG." },
                    ].map((item) => (
                      <div key={item.src} className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-2.5 sm:p-3">
                        <h3 className="text-[12px] font-bold text-[#f1f5f9] mb-2 uppercase tracking-[0.5px]">{item.title}</h3>
                        <img src={item.src} alt={item.title} className="w-full rounded-md" />
                        <p className="text-[11px] text-[#94a3b8] mt-2 leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tradingSection === "entry-models" && entryModel === "unicorn" && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-3.5 w-3.5 text-[#10b981]" />
                    <h2 className="text-[13px] font-bold text-[#10b981] uppercase tracking-[1px]">
                      ICT Unicorn Model
                    </h2>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-2.5 sm:p-3">
                    <UnicornModel />
                    <p className="text-[11px] text-[#94a3b8] mt-2 leading-relaxed">
                      Unicorn Model — Breaker Block-ისა და FVG-ის overlap ზონა. SSL Sweep → MSS → Breaker+FVG overlap-ზე entry. ყველაზე მაღალი ალბათობის სეტაპი.
                    </p>
                  </div>
                </div>
              )}

              {tradingSection === "entry-models" && entryModel === "ifvg" && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-3.5 w-3.5 text-[#10b981]" />
                    <h2 className="text-[13px] font-bold text-[#10b981] uppercase tracking-[1px]">
                      Inversion FVG Model
                    </h2>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-2.5 sm:p-3">
                    <InversionFVGModel />
                    <p className="text-[11px] text-[#94a3b8] mt-2 leading-relaxed">
                      Inversion FVG — Bearish FVG რომელიც price-მა გაარღვია, იცვლის როლს და ხდება Support. Pullback-ზე entry IFVG ზონაში.
                    </p>
                  </div>
                </div>
              )}

              {tradingSection === "entry-models" && entryModel === "ote" && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-3.5 w-3.5 text-[#10b981]" />
                    <h2 className="text-[13px] font-bold text-[#10b981] uppercase tracking-[1px]">
                      Optimal Trade Entry
                    </h2>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-2.5 sm:p-3">
                    <OTEModel />
                    <p className="text-[11px] text-[#94a3b8] mt-2 leading-relaxed">
                      OTE — Fibonacci 0.618–0.786 retracement ზონაში შესვლა displacement-ის შემდეგ. ოპტიმალური entry PD Array-სთან კომბინაციაში.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 15px var(--glow-color); }
          50% { box-shadow: 0 0 30px var(--glow-color), 0 0 60px var(--glow-color); }
        }
      `}</style>
    </div>
  );
}

function SessionCard({
  session,
  active,
  utcHour,
  utcMinute,
}: {
  session: TradingSession;
  active: boolean;
  utcHour: number;
  utcMinute: number;
}) {
  const countdown = minutesUntilSession(session, utcHour, utcMinute);
  const isKillzone = session.id.includes("-kz");

  return (
    <div
      className={`relative rounded-lg border p-4 transition-all ${
        active
          ? "border-white/[0.15] bg-white/[0.05]"
          : "border-white/[0.06] bg-white/[0.02] opacity-60 hover:opacity-80"
      }`}
      style={
        active
          ? ({
              "--glow-color": session.glowColor,
              animation: "glow-pulse 3s ease-in-out infinite",
              boxShadow: `0 0 20px ${session.glowColor}`,
            } as React.CSSProperties)
          : undefined
      }
    >
      {/* Status indicator */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{
              backgroundColor: session.color,
              boxShadow: active ? `0 0 10px ${session.color}` : "none",
              animation: active ? "pulse-dot 1.2s infinite" : "none",
            }}
          />
          <span
            className="text-[13px] font-bold uppercase tracking-[0.5px]"
            style={{ color: active ? session.color : "#94a3b8" }}
          >
            {session.shortName}
          </span>
          {isKillzone && (
            <span
              className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded"
              style={{
                backgroundColor: `${session.color}20`,
                color: session.color,
              }}
            >
              Killzone
            </span>
          )}
        </div>
        <span
          className={`text-[11px] font-bold uppercase tracking-[0.5px] px-2 py-0.5 rounded ${
            active
              ? "bg-[#10b981]/20 text-[#10b981]"
              : "bg-white/[0.05] text-[#64748b]"
          }`}
        >
          {active ? "LIVE" : formatCountdown(countdown)}
        </span>
      </div>

      {/* Session Name */}
      <h3 className="text-[14px] font-semibold text-[#f1f5f9] mb-2">
        {session.name}
      </h3>

      {/* Times */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-[#64748b] uppercase">GEO:</span>
          <span className="text-[11px] sm:text-[12px] font-mono font-semibold text-[#f1f5f9]">
            {session.georgianTime}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-[#64748b] uppercase">NY:</span>
          <span className="text-[11px] sm:text-[12px] font-mono font-semibold text-[#94a3b8]">
            {getSessionNyTime(session)}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-[11px] text-[#94a3b8] leading-relaxed">
        {session.description}
      </p>

      {/* Progress bar for active sessions */}
      {active && <SessionProgress session={session} utcHour={utcHour} utcMinute={utcMinute} />}
    </div>
  );
}

function SessionProgress({
  session,
  utcHour,
  utcMinute,
}: {
  session: TradingSession;
  utcHour: number;
  utcMinute: number;
}) {
  const nowMinutes = utcHour * 60 + utcMinute;
  const startMinutes = session.utcStart * 60;
  let endMinutes = session.utcEnd * 60;

  if (session.utcStart >= session.utcEnd) {
    endMinutes += 24 * 60;
  }

  let current = nowMinutes - startMinutes;
  if (current < 0) current += 24 * 60;

  const total = endMinutes - startMinutes;
  const pct = Math.min(100, Math.max(0, (current / total) * 100));

  const remaining = total - current;
  const remH = Math.floor(remaining / 60);
  const remM = remaining % 60;

  return (
    <div className="mt-3 pt-3 border-t border-white/[0.06]">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] text-[#64748b] uppercase">Progress</span>
        <span className="text-[10px] text-[#64748b]">
          {remH > 0 ? `${remH}h ${remM}m` : `${remM}m`} remaining
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${pct}%`,
            backgroundColor: session.color,
            boxShadow: `0 0 8px ${session.color}`,
          }}
        />
      </div>
    </div>
  );
}

const COUNTRY_FLAGS: Record<string, string> = {
  USD: "\u{1F1FA}\u{1F1F8}",
  EUR: "\u{1F1EA}\u{1F1FA}",
  GBP: "\u{1F1EC}\u{1F1E7}",
  JPY: "\u{1F1EF}\u{1F1F5}",
  AUD: "\u{1F1E6}\u{1F1FA}",
  CAD: "\u{1F1E8}\u{1F1E6}",
  CHF: "\u{1F1E8}\u{1F1ED}",
  NZD: "\u{1F1F3}\u{1F1FF}",
  CNY: "\u{1F1E8}\u{1F1F3}",
};

function NewsCard({ event, now }: { event: NewsEvent; now: Date }) {
  const eventDate = new Date(event.date);
  const isPast = eventDate.getTime() < now.getTime();
  const isToday =
    eventDate.toISOString().slice(0, 10) === now.toISOString().slice(0, 10);
  const isSoon =
    !isPast && eventDate.getTime() - now.getTime() < 60 * 60 * 1000;

  // Georgian time (UTC+4)
  const geoDate = new Date(eventDate.getTime() + 4 * 60 * 60 * 1000);
  const geoTimeStr = geoDate.toISOString().slice(11, 16);

  // NY time
  const nyTimeStr = eventDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/New_York",
  });

  const dayStr = eventDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "America/New_York",
  });

  const flag = COUNTRY_FLAGS[event.country] ?? "";

  return (
    <div
      className={`rounded-lg border p-3 transition-all ${
        isSoon
          ? "border-[#ef4444]/40 bg-[#ef4444]/[0.08] shadow-[0_0_15px_rgba(239,68,68,0.2)]"
          : isPast
          ? "border-white/[0.04] bg-white/[0.01] opacity-40"
          : isToday
          ? "border-[#f59e0b]/30 bg-[#f59e0b]/[0.05]"
          : "border-white/[0.06] bg-white/[0.02]"
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-[14px]">{flag}</span>
          <span className="text-[11px] font-bold text-[#94a3b8] uppercase">
            {event.country}
          </span>
          {isSoon && (
            <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#ef4444]/20 text-[#ef4444] animate-pulse">
              SOON
            </span>
          )}
          {isPast && (
            <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-white/[0.05] text-[#64748b]">
              DONE
            </span>
          )}
        </div>
        <span className="text-[10px] text-[#64748b]">{dayStr}</span>
      </div>

      <h4 className="text-[13px] font-semibold text-[#f1f5f9] mb-2">
        {event.title}
      </h4>

      <div className="flex flex-wrap gap-x-4 gap-y-1 mb-2">
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-[#64748b] uppercase">GEO:</span>
          <span className="text-[11px] sm:text-[12px] font-mono font-semibold text-[#f1f5f9]">
            {geoTimeStr}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-[#64748b] uppercase">NY:</span>
          <span className="text-[11px] sm:text-[12px] font-mono font-semibold text-[#94a3b8]">
            {nyTimeStr}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
        <div>
          <span className="text-[#64748b]">Forecast: </span>
          <span className="text-[#f59e0b] font-semibold">{event.forecast || "—"}</span>
        </div>
        <div>
          <span className="text-[#64748b]">Previous: </span>
          <span className="text-[#94a3b8] font-semibold">{event.previous || "—"}</span>
        </div>
      </div>
    </div>
  );
}
