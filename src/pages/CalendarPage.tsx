import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ChevronLeft, ChevronRight, ChevronDown, Leaf, BookOpen, FileText, Search, Clock, Users, ArrowLeft, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type EventCategory = 'review' | 'research' | 'paper' | 'talk' | 'availability';

interface CalendarEvent {
  date: string; // YYYY-MM-DD
  title: string;
  category: EventCategory;
  description?: string;
  time?: string;
}

const categoryConfig: Record<EventCategory, { label: string; color: string; icon: typeof BookOpen; bgClass: string }> = {
  review: { label: 'Peer Review', color: 'bg-primary text-primary-foreground', icon: Search, bgClass: 'bg-primary/15 border-primary/30' },
  research: { label: 'Research', color: 'bg-accent text-accent-foreground', icon: BookOpen, bgClass: 'bg-accent/15 border-accent/30' },
  paper: { label: 'Paper', color: 'bg-[hsl(45_80%_45%)] text-foreground', icon: FileText, bgClass: 'bg-[hsl(45_80%_45%)]/15 border-[hsl(45_80%_45%)]/30' },
  talk: { label: 'Talk/Event', color: 'bg-[hsl(280_50%_50%)] text-primary-foreground', icon: Users, bgClass: 'bg-[hsl(280_50%_50%)]/15 border-[hsl(280_50%_50%)]/30' },
  availability: { label: 'Available', color: 'bg-muted text-muted-foreground', icon: Clock, bgClass: 'bg-muted/50 border-muted-foreground/20' },
};

// ============================================================
// 📅 ADD YOUR EVENTS HERE
// Format: { date: 'YYYY-MM-DD', title: '...', category: 'review' | 'research' | 'paper' | 'talk' | 'availability', description?: '...', time?: '10:00 AM' }
// ============================================================
const events: CalendarEvent[] = [
  // Peer Reviews
  { date: '2026-01-24', title: 'ACM Fremont Tech Talk — Digital Systems', category: 'talk', description: 'Invited speaker at ACM Fremont Chapter', time: '6:00 PM' },
  { date: '2026-03-15', title: 'IEEE YESIST12 Ambassador Duties', category: 'review', description: 'Promote IEEE YESIST12 2026 at regional level' },
  { date: '2026-03-28', title: 'Social Impact BuildFest 2026 — Mentor', category: 'talk', description: 'Volunteering / Technical Mentorship for Social Impact BuildFest 2026', time: '1:30 PM - 6:00 PM' },
  { date: '2026-04-01', title: 'AI Collective Mid-Atlantic — 15 min with Ted', category: 'talk', description: 'The AI Collective Mid-Atlantic region conversation', time: '7:00 AM' },
  { date: '2026-04-15', title: 'AI Collective Silver Spring — Chapter Co-Lead', category: 'talk', description: 'Leading the AI Collective Silver Spring, MD chapter as Co-Lead — organizing local meetups and gatherings for AI builders and researchers across the DMV region', time: 'Ongoing' },
  { date: '2026-04-01', title: 'IEEE STEM Conference — TPC Review', category: 'review', description: 'Technical Program Committee review for IEEE STEM' },
  { date: '2026-04-07', title: 'EDUCAUSE Reviewer Orientation', category: 'review', description: 'Optional orientation session for 2026 EDUCAUSE Annual Conference proposal reviewers (Zoom)', time: '1:00 PM ET' },
  { date: '2026-04-10', title: 'EDUCAUSE Proposal Review — Start', category: 'review', description: 'Review period begins for 2026 EDUCAUSE Annual Conference proposals' },
  { date: '2026-04-10', title: 'Bitcamp 2026 — Mentor', category: 'talk', description: 'Mentor at Bitcamp hackathon, Reckord Armory, University of Maryland, College Park', time: 'Apr 10–12' },
  { date: '2026-04-25', title: 'HackDavis Judging Orientation', category: 'talk', description: 'Online judging orientation meeting — acquaint with judging app and process (Zoom)', time: '11:00 AM PST' },
  { date: '2026-04-29', title: 'EDUCAUSE Proposal Review — Deadline', category: 'review', description: 'Review period closes for 2026 EDUCAUSE Annual Conference proposals' },
  { date: '2026-05-10', title: 'HackDavis 2026 — Judge', category: 'talk', description: 'Judge at HackDavis 2026, University Credit Union Center at UC Davis', time: '10:00 AM' },
  { date: '2026-04-13', title: 'Internet2 CommEX26 — Presenter', category: 'talk', description: 'Presenting "From Manual to Automated: Security and Identity Workflows in Higher Ed" at Internet2 Community Exchange 2026, Chicago', time: 'Apr 13–16' },
  { date: '2026-04-23', title: 'GDG Hudson HVTech — Speaker', category: 'talk', description: 'Invited speaker at GDG Hudson HVTech Virtual Show & Tell — "Building Secure DevSecOps Architectures for AI and LLM Workloads" (Hudson Valley Tech Community Meetup)', time: '6:00 PM – 7:30 PM' },
  
  // Research Work
  { date: '2026-03-20', title: 'AI-Driven Threat Intelligence — Revisions', category: 'research', description: 'Final revisions for IEEE ICAUC paper' },

  // Papers
  { date: '2026-02-01', title: 'IEEE ICAUC Paper — Published', category: 'paper', description: 'Adaptive AI-Driven Threat Intelligence Framework' },
  { date: '2026-03-10', title: 'IEEE GCWCN Paper — Published', category: 'paper', description: 'AI-Driven Secure Bed Allocation Ecosystem' },

  // Availability
  { date: '2026-04-05', title: 'Available for Consultation', category: 'availability', time: '10:00 AM - 4:00 PM' },
  { date: '2026-04-19', title: 'Available for Consultation', category: 'availability', time: '10:00 AM - 4:00 PM' },

  // Upcoming 2026 engagements
  { date: '2026-08-19', title: 'CyberRisk Alliance — The Official Cybersecurity Summit: Portland', category: 'talk', description: 'Featured speaker at The Official Cybersecurity Summit: Portland by CyberRisk Alliance', time: 'In-Person · Portland, OR' },
  { date: '2026-07-29', title: 'Vulnerability 2026 Virtual Summit — Speaker', category: 'talk', description: 'Invited speaker for the Vulnerability 2026 virtual summit by Cyber Risk Alliance', time: 'Virtual' },
  { date: '2026-08-27', title: 'URI Tech Day 2026 — Speaker', category: 'talk', description: '"Confidence-Aware AI in Higher Ed: Practical Design for Trustworthy Campus Systems" — URI Tech Day 2026', time: '10:30–10:55 AM EDT · Virtual / Hybrid' },
  { date: '2026-09-03', title: 'Identity Week America 2026 — Speaker', category: 'talk', description: '"From Manual Chaos to Autonomous Identity: AI-Driven Certificate Lifecycle Management at Scale and the Post-Quantum Deadline Every IAM Team Is Already Behind On" — Identity Week America, Hall D', time: '3:00–3:20 PM · In-Person' },
  { date: '2026-09-15', title: 'USM Professional Development Week 2026 — Presenter', category: 'talk', description: '"From Overwhelmed to Optimized: AI & Digital Tools for Everyday Higher Ed Work" — Workplace Effectiveness and Innovation track', time: '11:00–11:30 AM ET · Virtual' },
  { date: '2026-09-30', title: 'EDUCAUSE Annual Conference 2026 — Breakout Session', category: 'talk', description: 'Presenting "Securing Artificial Intelligence Infrastructure in the Era of Autonomous Systems" at EDUCAUSE Annual Conference 2026', time: '10:45–11:30 AM MT · Colorado Convention Center, Denver, CO' },
{ date: '2026-10-16', title: 'AI and the Liberal Arts Symposium — Conference', category: 'talk', description: 'AI and the Liberal Arts Symposium (Oct 16–17, 2026) hosted by Connecticut College', time: 'Connecticut College, New London, CT' },
  { date: '2026-10-17', title: 'AI and the Liberal Arts Symposium — Speaker', category: 'talk', description: '"The Engineer\u2019s Paradox: Why Building AI Systems Made Me Argue Harder for the Liberal Arts" — AI and the Liberal Arts Symposium', time: '10:20–11:20 AM EDT · Blaustein 208' },
  { date: '2026-10-26', title: 'Internet2 TechEX26 — Presenter', category: 'talk', description: 'Presenting "AI That Supports Research, Not Just Administration" at Internet2 Technology Exchange 2026', time: 'Oct 26–30 · Minneapolis, MN' },
  { date: '2026-10-28', title: 'Internet2 TechEX26 — Poster Social', category: 'talk', description: 'Poster accepted for the 2026 Internet2 Technology Exchange; featured during the Poster Social event at the meeting venue', time: '5:00–6:00 PM · Minneapolis, MN' },
  { date: '2026-11-16', title: 'BrainStorm Poconos 2026 — Speaker', category: 'talk', description: 'Session: "AI-Assisted Certificate and Identity Operations: A Production Case Study" at BrainStorm K-20 Poconos 2026 (Nov 15–17, 2026)', time: '1:15–2:15 PM · Kalahari Resort & Convention Center, Pocono Manor, PA' },
  { date: '2026-09-07', title: 'CAIDP Fall 2026 AI Policy Clinic — Semester Start', category: 'research', description: 'Research Group Member in the Center for AI and Digital Policy Fall 2026 AI Policy Clinic cohort (Sept 7 – Nov 27, 2026).' },
  { date: '2026-11-27', title: 'CAIDP Fall 2026 AI Policy Clinic — Semester End', category: 'research', description: 'Final day of the CAIDP Fall 2026 AI Policy Clinic Research Group semester.' },
  { date: '2026-11-30', title: 'CAIDP AI Policy Certificate — Graduation', category: 'research', description: 'Graduated from the CAIDP Fall 2026 AI Policy Clinic with the AI Policy Certificate (Subgroup 02, one of 28 graduates in Subgroups 01–02).' },
];


const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

function formatDate(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

const CalendarPage = () => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<EventCategory | 'all'>('all');
  const [hiddenEvents, setHiddenEvents] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('calendar-hidden-events');
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch { return new Set(); }
  });

  const removeEvent = (eventKey: string) => {
    setHiddenEvents(prev => {
      const next = new Set(prev).add(eventKey);
      localStorage.setItem('calendar-hidden-events', JSON.stringify([...next]));
      return next;
    });
  };

  const getEventKey = (ev: CalendarEvent, idx: number) => `${ev.date}-${ev.title}-${idx}`;

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
    setSelectedDate(null);
  };

  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
    setSelectedDate(null);
  };

  const visibleEvents = events.filter((e, i) => !hiddenEvents.has(getEventKey(e, i)));

  const getEventsForDate = (dateStr: string) =>
    visibleEvents.filter(e => e.date === dateStr && (filterCategory === 'all' || e.category === filterCategory));

  const selectedEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  const todayStr = formatDate(today.getFullYear(), today.getMonth(), today.getDate());

  // All events for the current viewed month
  const monthEvents = visibleEvents
    .filter(e => {
      const [y, m] = e.date.split('-').map(Number);
      return y === currentYear && m - 1 === currentMonth && (filterCategory === 'all' || e.category === filterCategory);
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  // Upcoming events from today onward (show all)
  const upcomingEvents = visibleEvents
    .filter(e => e.date >= todayStr && (filterCategory === 'all' || e.category === filterCategory))
    .sort((a, b) => a.date.localeCompare(b.date));


  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Activity Calendar | Chaitanya Gunupudi</title>
        <meta name="description" content="Activity calendar of Chaitanya Gunupudi — talks, peer reviews, papers, research milestones, and speaking engagements across cloud engineering and AI research." />
        <link rel="canonical" href="https://chaitanyagunupudi.github.io/calendar" />
        <meta property="og:title" content="Activity Calendar | Chaitanya Gunupudi" />
        <meta property="og:description" content="Talks, peer reviews, papers, and research milestones from Chaitanya Gunupudi." />
        <meta property="og:url" content="https://chaitanyagunupudi.github.io/calendar" />
        <meta name="twitter:title" content="Activity Calendar | Chaitanya Gunupudi" />
        <meta name="twitter:description" content="Talks, peer reviews, papers, and research milestones from Chaitanya Gunupudi." />
      </Helmet>
      {/* Header */}
      <header className="bg-background/95 backdrop-blur-md border-b border-border shadow-warm sticky top-0 z-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 icon-organic rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-2xl font-bold">
              <span className="gradient-text">CG</span>
            </span>
          </Link>
          <Link to="/">
            <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-primary">
              <ArrowLeft className="w-4 h-4" /> Back to Portfolio
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-6xl">
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">
            <span className="gradient-text">My Calendar</span>
          </h1>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Reviews, research milestones, papers, and availability — all in one place.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          <Badge
            className={`cursor-pointer transition-all ${filterCategory === 'all' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-primary/20'}`}
            onClick={() => setFilterCategory('all')}
          >
            All
          </Badge>
          {Object.entries(categoryConfig).map(([key, cfg]) => (
            <Badge
              key={key}
              className={`cursor-pointer transition-all ${filterCategory === key ? cfg.color : 'bg-secondary text-secondary-foreground hover:bg-primary/20'}`}
              onClick={() => setFilterCategory(key as EventCategory)}
            >
              <cfg.icon className="w-3 h-3 mr-1" />
              {cfg.label}
            </Badge>
          ))}
        </div>

        {/* Events This Month — Quick View */}
        <div className="card-organic p-5 rounded-2xl mb-8">
          <h2 className="font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            Events in {MONTHS[currentMonth]}
          </h2>
          {monthEvents.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {monthEvents.map((ev, idx) => {
                const cfg = categoryConfig[ev.category];
                const Icon = cfg.icon;
                const dayNum = parseInt(ev.date.split('-')[2]);
                const isPast = ev.date < todayStr;
                const originalIdx = events.findIndex(e => e.date === ev.date && e.title === ev.title);
                const eventKey = getEventKey(ev, originalIdx);
                return (
                  <div
                    key={idx}
                    className={`relative flex items-center gap-2.5 px-4 py-2.5 pr-3 rounded-xl border ${cfg.bgClass} hover:shadow-md transition-all duration-200 text-left ${isPast ? 'opacity-60' : ''}`}
                  >
                    <button
                      onClick={() => setSelectedDate(ev.date)}
                      className="flex items-center gap-2.5 text-left"
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.color}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground leading-tight">{ev.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {MONTHS[currentMonth]} {dayNum}{ev.time ? ` · ${ev.time}` : ''}{isPast ? ' · Past' : ''}
                        </p>
                      </div>
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); removeEvent(eventKey); }}
                      className="ml-2 w-6 h-6 rounded-full bg-destructive/15 text-destructive hover:bg-destructive hover:text-destructive-foreground flex items-center justify-center flex-shrink-0 transition-colors duration-200"
                      title="Remove event"
                      aria-label={`Remove event: ${ev.title}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No events scheduled for {MONTHS[currentMonth]} {currentYear}.</p>
          )}
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          {/* Calendar Grid */}
          <div className="card-organic p-6 rounded-2xl">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <Button variant="ghost" size="icon" onClick={prevMonth} className="hover:bg-primary/10" aria-label="Previous month">
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <div className="relative">
                <select
                  aria-label="Select month"
                  value={currentMonth}
                  onChange={(e) => { setCurrentMonth(Number(e.target.value)); setSelectedDate(null); }}
                  className="appearance-none bg-transparent font-display text-2xl font-bold text-foreground text-center pr-8 pl-3 py-1 rounded-lg hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
                >
                  {MONTHS.map((m, i) => (
                    <option key={m} value={i}>{m} {currentYear}</option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-muted-foreground absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              <Button variant="ghost" size="icon" onClick={nextMonth} className="hover:bg-primary/10" aria-label="Next month">
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 mb-2">
              {DAYS.map(d => (
                <div key={d} className="text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider py-2">
                  {d}
                </div>
              ))}
            </div>

            {/* Date Cells */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dateStr = formatDate(currentYear, currentMonth, day);
                const dayEvents = getEventsForDate(dateStr);
                const isToday = dateStr === todayStr;
                const isSelected = dateStr === selectedDate;

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(dateStr === selectedDate ? null : dateStr)}
                    className={`aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all duration-200 text-sm font-medium
                      ${isSelected ? 'bg-primary text-primary-foreground shadow-lg scale-105' : ''}
                      ${isToday && !isSelected ? 'ring-2 ring-primary/50 bg-primary/10 text-primary' : ''}
                      ${!isSelected && !isToday ? 'hover:bg-secondary text-foreground' : ''}
                    `}
                  >
                    {day}
                    {dayEvents.length > 0 && (
                      <div className="flex gap-0.5 mt-0.5">
                        {dayEvents.slice(0, 3).map((ev, idx) => (
                          <span
                            key={idx}
                            className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-primary-foreground' : categoryConfig[ev.category].color.split(' ')[0]}`}
                          />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sidebar: Selected Date Details */}
          <div className="space-y-6">
            {/* Selected Date Details */}
            <div className="card-organic p-6 rounded-2xl h-fit lg:sticky lg:top-28">

              <h3 className="font-display text-xl font-bold mb-4 text-foreground">
                {selectedDate
                  ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
                  : 'Select a date'}
              </h3>

              {!selectedDate && (
                <p className="text-muted-foreground text-sm">Click on a date to see scheduled activities.</p>
              )}

              {selectedDate && selectedEvents.length === 0 && (
                <p className="text-muted-foreground text-sm">No events scheduled for this day.</p>
              )}

              <div className="space-y-3 mt-2">
                {selectedEvents.map((ev, idx) => {
                  const cfg = categoryConfig[ev.category];
                  const Icon = cfg.icon;
                  return (
                    <div key={idx} className={`p-4 rounded-xl border ${cfg.bgClass} transition-all duration-200`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-foreground leading-tight">{ev.title}</p>
                          {ev.time && <p className="text-xs text-muted-foreground mt-1">{ev.time}</p>}
                          {ev.description && <p className="text-xs text-muted-foreground mt-1">{ev.description}</p>}
                          <Badge className={`mt-2 text-[10px] ${cfg.color}`}>{cfg.label}</Badge>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-8 pt-4 border-t border-border">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Legend</p>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(categoryConfig).map(([, cfg]) => (
                    <div key={cfg.label} className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${cfg.color.split(' ')[0]}`} />
                      <span className="text-xs text-muted-foreground">{cfg.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Upcoming Events — full width, responsive multi-column so nothing gets cut off */}
        <div className="card-organic p-6 rounded-2xl mt-8">
          <h3 className="font-display text-xl font-bold mb-4 text-foreground flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Upcoming
            <span className="text-sm font-normal text-muted-foreground">({upcomingEvents.length})</span>
          </h3>

          {upcomingEvents.length === 0 ? (
            <p className="text-muted-foreground text-sm">No upcoming events scheduled.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {upcomingEvents.map((ev, idx) => {
                const cfg = categoryConfig[ev.category];
                const Icon = cfg.icon;
                const [y, m, d] = ev.date.split('-').map(Number);
                return (
                  <button
                    key={idx}
                    onClick={() => { setCurrentMonth(m - 1); setCurrentYear(y); setSelectedDate(ev.date); }}
                    className={`w-full text-left p-3 rounded-xl border ${cfg.bgClass} hover:shadow-md transition-all duration-200`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-foreground leading-tight">{ev.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {MONTHS[m - 1]} {d}, {y}{ev.time ? ` · ${ev.time}` : ''}
                        </p>
                        <Badge className={`mt-2 text-[10px] ${cfg.color}`}>{cfg.label}</Badge>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CalendarPage;
