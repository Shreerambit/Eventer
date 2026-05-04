import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "./utils/cn";

type RsvpStatus = "attending" | "maybe" | "declined" | "pending";
type ActiveTab = "home" | "events" | "create" | "chat" | "profile";
type HubSection = "details" | "chat" | "media" | "people" | "timeline";
type MediaType = "Photo" | "Video";

type Profile = {
  name: string;
  phone: string;
  bio: string;
  photo: string;
};

type Person = {
  id: string;
  name: string;
  role: string;
  status: RsvpStatus;
  avatar: string;
};

type ChatMessage = {
  id: string;
  sender: string;
  message: string;
  time: string;
  pinned?: boolean;
  reaction?: string;
};

type MediaItem = {
  id: string;
  title: string;
  type: MediaType;
  group: string;
  highlighted?: boolean;
  src?: string;
  accent: string;
  downloads: number;
};

type TimelineItem = {
  time: string;
  title: string;
  note: string;
};

type EventItem = {
  id: string;
  title: string;
  host: string;
  date: string;
  time: string;
  location: string;
  rsvpDeadline: string;
  description: string;
  capacity?: number;
  downloadsAllowed: boolean;
  banner: string;
  inviteNote: string;
  notification: string;
  people: Person[];
  messages: ChatMessage[];
  media: MediaItem[];
  timeline: TimelineItem[];
};

type IconName =
  | "home"
  | "calendar"
  | "plus"
  | "chat"
  | "user"
  | "map"
  | "clock"
  | "bell"
  | "shield"
  | "camera"
  | "send"
  | "moon"
  | "sun"
  | "mic"
  | "pin"
  | "download"
  | "users"
  | "lock";

const initialProfile: Profile = {
  name: "Maya Chen",
  phone: "+1 415 555 0198",
  bio: "Weekend host, product lead, and collector of crisp plans.",
  photo: "MC",
};

const initialEvents: EventItem[] = [
  {
    id: "ev-1",
    title: "Mira & Ayan Sangeet",
    host: "Mira Kapoor",
    date: "Sat, 24 Aug",
    time: "7:30 PM",
    location: "The Glasshouse, Pier 3, San Francisco",
    rsvpDeadline: "18 Aug, 6:00 PM",
    description:
      "An intimate evening of music, family performances, and dinner. Dress code is festive formal. Valet opens at 7:00 PM.",
    capacity: 90,
    downloadsAllowed: true,
    banner: "from-rose-300 via-fuchsia-400 to-indigo-500",
    inviteNote: "Structured invitation received. RSVP deadline is in 2 days.",
    notification: "Leave by 6:55 PM to arrive before the welcome performance.",
    people: [
      { id: "me", name: "Maya Chen", role: "Guest", status: "pending", avatar: "MC" },
      { id: "host", name: "Mira Kapoor", role: "Host", status: "attending", avatar: "MK" },
      { id: "p2", name: "Ayan Rao", role: "Co-host", status: "attending", avatar: "AR" },
      { id: "p3", name: "Leah Brooks", role: "Guest", status: "attending", avatar: "LB" },
      { id: "p4", name: "Dev Shah", role: "Guest", status: "maybe", avatar: "DS" },
      { id: "p5", name: "Nora Park", role: "Guest", status: "declined", avatar: "NP" },
      { id: "p6", name: "Owen Lee", role: "Guest", status: "pending", avatar: "OL" },
    ],
    messages: [
      {
        id: "m1",
        sender: "Mira",
        message: "Pinned: entrance is through the north lobby. Security has the guest list.",
        time: "9:12 AM",
        pinned: true,
      },
      {
        id: "m2",
        sender: "Leah",
        message: "I can help coordinate the group photo after dinner.",
        time: "9:31 AM",
        reaction: "4 likes",
      },
      {
        id: "m3",
        sender: "Ayan",
        message: "Voice note shared: parking details in 22 seconds.",
        time: "10:05 AM",
      },
    ],
    media: [
      {
        id: "media-1",
        title: "Stage lighting preview",
        type: "Photo",
        group: "Host highlights",
        highlighted: true,
        accent: "from-amber-200 to-rose-400",
        downloads: 12,
      },
      {
        id: "media-2",
        title: "Menu walkthrough",
        type: "Video",
        group: "Today",
        accent: "from-indigo-300 to-cyan-400",
        downloads: 3,
      },
      {
        id: "media-3",
        title: "Decor test shot",
        type: "Photo",
        group: "Today",
        accent: "from-fuchsia-300 to-violet-500",
        downloads: 8,
      },
    ],
    timeline: [
      { time: "7:00 PM", title: "Arrival", note: "Valet and welcome drinks" },
      { time: "7:45 PM", title: "Performances", note: "Family dances and speeches" },
      { time: "9:15 PM", title: "Dinner", note: "Seated meal in the main hall" },
    ],
  },
  {
    id: "ev-2",
    title: "Studio Launch Night",
    host: "Northline Studio",
    date: "Thu, 5 Sep",
    time: "6:00 PM",
    location: "Northline Studio, 88 Mercer Street",
    rsvpDeadline: "31 Aug, 12:00 PM",
    description:
      "A focused launch night for founders, designers, and partners. Product walkthroughs begin on time at 6:30 PM.",
    capacity: 120,
    downloadsAllowed: false,
    banner: "from-slate-700 via-zinc-800 to-black",
    inviteNote: "Invitation accepted. Host restricted media downloads.",
    notification: "New media uploaded to Studio Launch Night.",
    people: [
      { id: "me", name: "Maya Chen", role: "Guest", status: "attending", avatar: "MC" },
      { id: "host", name: "Northline", role: "Host", status: "attending", avatar: "NS" },
      { id: "p7", name: "Jules Fox", role: "Guest", status: "attending", avatar: "JF" },
      { id: "p8", name: "Sam Patel", role: "Guest", status: "maybe", avatar: "SP" },
      { id: "p9", name: "Priya Das", role: "Guest", status: "pending", avatar: "PD" },
    ],
    messages: [
      {
        id: "m4",
        sender: "Northline",
        message: "Pinned: bring a physical ID for building access.",
        time: "8:40 AM",
        pinned: true,
      },
      {
        id: "m5",
        sender: "Jules",
        message: "Sharing the speaker list in the media tab now.",
        time: "9:02 AM",
      },
    ],
    media: [
      {
        id: "media-4",
        title: "Speaker list",
        type: "Photo",
        group: "Host highlights",
        highlighted: true,
        accent: "from-lime-200 to-emerald-500",
        downloads: 0,
      },
    ],
    timeline: [
      { time: "6:00 PM", title: "Doors", note: "Check in and welcome drink" },
      { time: "6:30 PM", title: "Walkthrough", note: "Studio reveal and demo" },
      { time: "7:45 PM", title: "Open floor", note: "Networking and media capture" },
    ],
  },
];

const statusLabel: Record<RsvpStatus, string> = {
  attending: "Attending",
  maybe: "Maybe",
  declined: "Not attending",
  pending: "Awaiting RSVP",
};

const statusTone: Record<RsvpStatus, string> = {
  attending: "bg-emerald-500 text-white",
  maybe: "bg-amber-400 text-zinc-950",
  declined: "bg-rose-500 text-white",
  pending: "bg-[var(--muted-panel)] text-[var(--muted)]",
};

const hubSections: { id: HubSection; label: string }[] = [
  { id: "details", label: "Details" },
  { id: "chat", label: "Chat" },
  { id: "media", label: "Media" },
  { id: "people", label: "People" },
  { id: "timeline", label: "Timeline" },
];

const navItems: { id: ActiveTab; label: string; icon: IconName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "events", label: "Events", icon: "calendar" },
  { id: "create", label: "Create", icon: "plus" },
  { id: "chat", label: "Chat", icon: "chat" },
  { id: "profile", label: "Profile", icon: "user" },
];

function Icon({ name, className }: { name: IconName; className?: string }) {
  const common = {
    className: cn("h-5 w-5", className),
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const paths: Record<IconName, ReactNode> = {
    home: <svg {...common}><path d="m3 10.5 9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M9 20v-6h6v6" /></svg>,
    calendar: <svg {...common}><path d="M7 3v4" /><path d="M17 3v4" /><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18" /></svg>,
    plus: <svg {...common}><path d="M12 5v14" /><path d="M5 12h14" /></svg>,
    chat: <svg {...common}><path d="M4 5.5A3.5 3.5 0 0 1 7.5 2h9A3.5 3.5 0 0 1 20 5.5v6A3.5 3.5 0 0 1 16.5 15H9l-5 4v-13.5Z" /></svg>,
    user: <svg {...common}><path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="8" r="4" /></svg>,
    map: <svg {...common}><path d="M9 18 3 21V6l6-3 6 3 6-3v15l-6 3-6-3Z" /><path d="M9 3v15" /><path d="M15 6v15" /></svg>,
    clock: <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
    bell: <svg {...common}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></svg>,
    shield: <svg {...common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-5" /></svg>,
    camera: <svg {...common}><path d="M4 8h4l2-3h4l2 3h4v11H4V8Z" /><circle cx="12" cy="13.5" r="3.5" /></svg>,
    send: <svg {...common}><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" /></svg>,
    moon: <svg {...common}><path d="M21 13A8 8 0 1 1 11 3a6 6 0 0 0 10 10Z" /></svg>,
    sun: <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>,
    mic: <svg {...common}><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0" /><path d="M12 17v5" /></svg>,
    pin: <svg {...common}><path d="m14 4 6 6-4 1-4 4-3-3 4-4 1-4Z" /><path d="m9 15-5 5" /></svg>,
    download: <svg {...common}><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></svg>,
    users: <svg {...common}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    lock: <svg {...common}><rect x="4" y="10" width="16" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>,
  };

  return paths[name];
}

function getAnalytics(event: EventItem) {
  return {
    invited: event.people.length,
    attending: event.people.filter((person) => person.status === "attending").length,
    maybe: event.people.filter((person) => person.status === "maybe").length,
    declined: event.people.filter((person) => person.status === "declined").length,
  };
}

function AppButton({ children, onClick, type = "button", variant = "primary", className }: { children: ReactNode; onClick?: () => void; type?: "button" | "submit"; variant?: "primary" | "secondary" | "ghost"; className?: string }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "rounded-2xl px-4 py-3 text-sm font-semibold transition duration-200 active:scale-[0.98]",
        variant === "primary" && "bg-[var(--text)] text-[var(--panel)] shadow-lg shadow-black/10",
        variant === "secondary" && "bg-[var(--muted-panel)] text-[var(--text)]",
        variant === "ghost" && "text-[var(--muted)] hover:bg-[var(--muted-panel)]",
        className,
      )}
    >
      {children}
    </button>
  );
}

function Metric({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-2xl bg-[var(--muted-panel)] p-3">
      <div className="text-xl font-semibold tracking-tight text-[var(--text)]">{value}</div>
      <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--muted)]">{label}</div>
    </div>
  );
}

function Avatar({ label, className }: { label: string; className?: string }) {
  return <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--text)] text-xs font-bold text-[var(--panel)]", className)}>{label}</div>;
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">{label}</span>
      {children}
    </label>
  );
}

function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn("w-full rounded-2xl border border-[var(--line)] bg-[var(--input)] px-4 py-3 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--text)]", props.className)} />;
}

function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn("min-h-28 w-full resize-none rounded-2xl border border-[var(--line)] bg-[var(--input)] px-4 py-3 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--text)]", props.className)} />;
}

function SectionTitle({ label, title, action }: { label?: string; title: string; action?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        {label ? <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{label}</p> : null}
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text)]">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function Onboarding({ onComplete, darkMode, setDarkMode }: { onComplete: (profile: Profile) => void; darkMode: boolean; setDarkMode: (value: boolean) => void }) {
  const [step, setStep] = useState<"phone" | "otp" | "profile">("phone");
  const [phone, setPhone] = useState(initialProfile.phone);
  const [otp, setOtp] = useState("");
  const [profile, setProfile] = useState<Profile>(initialProfile);

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[var(--panel)]">
      <div className="relative flex min-h-72 flex-col justify-between overflow-hidden p-6 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.38),transparent_28%),linear-gradient(135deg,#111827,#4f46e5_48%,#f43f5e)]" />
        <div className="absolute -right-20 top-8 h-44 w-44 rounded-full bg-white/20 blur-2xl float-soft" />
        <div className="relative flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.28em] text-white/70">Eventra</div>
            <h1 className="mt-3 max-w-xs text-4xl font-semibold leading-none tracking-tight">Events first. Chat second.</h1>
          </div>
          <button type="button" onClick={() => setDarkMode(!darkMode)} className="rounded-full bg-white/15 p-3 text-white backdrop-blur transition active:scale-95" aria-label="Toggle theme">
            <Icon name={darkMode ? "sun" : "moon"} />
          </button>
        </div>
        <p className="relative max-w-sm text-sm leading-6 text-white/80">Mobile OTP, device binding, structured invitations, RSVP clarity, event hubs, media albums, and chat only inside events.</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {step === "phone" ? (
          <div className="space-y-6 rise-in">
            <SectionTitle label="Secure login" title="Register with your mobile number" />
            <Field label="Mobile number"><TextInput value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" /></Field>
            <div className="rounded-3xl bg-[var(--muted-panel)] p-4 text-sm leading-6 text-[var(--muted)]">No password is created. Eventra sends a one-time passcode and binds this account to the current device.</div>
            <AppButton className="w-full" onClick={() => { setProfile((current) => ({ ...current, phone })); setStep("otp"); }}>Send OTP</AppButton>
          </div>
        ) : null}

        {step === "otp" ? (
          <div className="space-y-6 rise-in">
            <SectionTitle label="OTP verification" title="Enter the code sent to your phone" />
            <Field label="6 digit code"><TextInput value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" placeholder="246810" /></Field>
            <div className="grid grid-cols-2 gap-3">
              <AppButton variant="secondary" onClick={() => setOtp("246810")}>Use demo code</AppButton>
              <AppButton onClick={() => otp.length >= 4 && setStep("profile")}>Verify device</AppButton>
            </div>
            <button type="button" className="text-sm font-semibold text-[var(--muted)]" onClick={() => setStep("phone")}>Change number</button>
          </div>
        ) : null}

        {step === "profile" ? (
          <div className="space-y-6 rise-in">
            <SectionTitle label="Profile" title="Create your event identity" />
            <div className="flex items-center gap-4">
              <Avatar label={profile.photo} className="h-16 w-16 text-base" />
              <div className="flex-1"><Field label="Photo initials"><TextInput value={profile.photo} onChange={(event) => setProfile({ ...profile, photo: event.target.value.slice(0, 2).toUpperCase() })} /></Field></div>
            </div>
            <Field label="Name"><TextInput value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} /></Field>
            <Field label="Optional bio"><TextArea value={profile.bio} onChange={(event) => setProfile({ ...profile, bio: event.target.value })} /></Field>
            <AppButton className="w-full" onClick={() => onComplete(profile)}>Enter Eventra</AppButton>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function AppHeader({ profile, darkMode, setDarkMode }: { profile: Profile; darkMode: boolean; setDarkMode: (value: boolean) => void }) {
  return (
    <header className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--panel)]/90 px-5 py-4 backdrop-blur-xl">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Eventra</div>
        <div className="mt-1 text-lg font-semibold tracking-tight text-[var(--text)]">Hi, {profile.name.split(" ")[0]}</div>
      </div>
      <div className="flex items-center gap-2">
        <button className="relative rounded-full bg-[var(--muted-panel)] p-3 text-[var(--text)]" type="button" aria-label="Notifications"><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 pulse-dot" /><Icon name="bell" /></button>
        <button className="rounded-full bg-[var(--muted-panel)] p-3 text-[var(--text)] transition active:scale-95" type="button" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme"><Icon name={darkMode ? "sun" : "moon"} /></button>
      </div>
    </header>
  );
}

function BottomNav({ activeTab, setActiveTab }: { activeTab: ActiveTab; setActiveTab: (tab: ActiveTab) => void }) {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-20 border-t border-[var(--line)] bg-[var(--panel)]/92 px-3 py-3 backdrop-blur-xl">
      <div className="grid grid-cols-5 gap-1">
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button key={item.id} type="button" onClick={() => setActiveTab(item.id)} className={cn("flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-semibold transition duration-200 active:scale-95", active ? "bg-[var(--text)] text-[var(--panel)]" : "text-[var(--muted)] hover:bg-[var(--muted-panel)]")}>
              <Icon name={item.icon} className="h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function RSVPButtons({ event, onRsvp }: { event: EventItem; onRsvp: (eventId: string, status: RsvpStatus) => void }) {
  const me = event.people.find((person) => person.id === "me");
  const options: { status: RsvpStatus; label: string }[] = [
    { status: "attending", label: "I will attend" },
    { status: "maybe", label: "Maybe" },
    { status: "declined", label: "Not attending" },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {options.map((option) => {
        const active = me?.status === option.status;
        return <button type="button" key={option.status} onClick={() => onRsvp(event.id, option.status)} className={cn("min-h-16 rounded-2xl px-2 py-3 text-xs font-bold transition active:scale-[0.98]", active ? statusTone[option.status] : "bg-[var(--muted-panel)] text-[var(--text)]")}>{option.label}</button>;
      })}
    </div>
  );
}

function StructuredInvite({ event, onRsvp, openEvent }: { event: EventItem; onRsvp: (eventId: string, status: RsvpStatus) => void; openEvent: () => void }) {
  const me = event.people.find((person) => person.id === "me");
  return (
    <section className="space-y-4 rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] p-4 shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
      <div className={cn("h-32 rounded-[1.5rem] bg-gradient-to-br", event.banner)}><div className="flex h-full flex-col justify-end rounded-[1.5rem] bg-gradient-to-t from-black/65 to-transparent p-4 text-white"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">New invitation</p><h3 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">{event.title}</h3></div></div>
      <div className="grid gap-3 text-sm text-[var(--muted)]">
        <div className="flex items-start gap-3"><Icon name="user" className="mt-0.5 text-[var(--text)]" /><span>Hosted by <strong className="font-semibold text-[var(--text)]">{event.host}</strong></span></div>
        <div className="flex items-start gap-3"><Icon name="clock" className="mt-0.5 text-[var(--text)]" /><span>{event.date} at {event.time}. RSVP by {event.rsvpDeadline}</span></div>
        <div className="flex items-start gap-3"><Icon name="map" className="mt-0.5 text-[var(--text)]" /><span>{event.location}</span></div>
      </div>
      <p className="text-sm leading-6 text-[var(--muted)]">{event.description}</p>
      <div className="flex items-center justify-between rounded-2xl bg-[var(--muted-panel)] p-3"><span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Your status</span><span className={cn("rounded-full px-3 py-1 text-xs font-bold", statusTone[me?.status ?? "pending"])}>{statusLabel[me?.status ?? "pending"]}</span></div>
      <RSVPButtons event={event} onRsvp={onRsvp} />
      <AppButton variant="secondary" className="w-full" onClick={openEvent}>Open event hub</AppButton>
    </section>
  );
}

function HomeScreen({ selectedEvent, onRsvp, openEvent }: { selectedEvent: EventItem; onRsvp: (eventId: string, status: RsvpStatus) => void; openEvent: (eventId: string, section?: HubSection) => void }) {
  const analytics = getAnalytics(selectedEvent);
  const smartNotifications = [selectedEvent.inviteNote, selectedEvent.notification, "RSVP reminder: 2 guests have not responded to your latest invite.", "Event starting soon alerts are enabled for accepted events."];

  return (
    <div className="space-y-6 rise-in">
      <SectionTitle label="Today" title="Your events are organized by action" action={<span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white">Live</span>} />
      <StructuredInvite event={selectedEvent} onRsvp={onRsvp} openEvent={() => openEvent(selectedEvent.id)} />
      <section className="space-y-3"><div className="flex items-center justify-between"><h3 className="text-base font-semibold text-[var(--text)]">Host RSVP analytics</h3><button type="button" onClick={() => openEvent(selectedEvent.id, "people")} className="text-sm font-semibold text-[var(--muted)]">View people</button></div><div className="grid grid-cols-4 gap-2"><Metric label="Invited" value={analytics.invited} /><Metric label="Going" value={analytics.attending} /><Metric label="Maybe" value={analytics.maybe} /><Metric label="Declined" value={analytics.declined} /></div></section>
      <section className="space-y-3"><h3 className="text-base font-semibold text-[var(--text)]">Smart notifications</h3><div className="space-y-2">{smartNotifications.map((item) => <div key={item} className="flex items-start gap-3 rounded-2xl bg-[var(--muted-panel)] p-3 text-sm leading-5 text-[var(--muted)]"><Icon name="bell" className="mt-0.5 h-4 w-4 text-[var(--text)]" /><span>{item}</span></div>)}</div></section>
      <section className="rounded-[2rem] bg-[var(--text)] p-5 text-[var(--panel)]"><p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">Why Eventra works</p><h3 className="mt-2 text-xl font-semibold tracking-tight">No more lost invites, unclear plans, no-shows, or scattered albums.</h3><p className="mt-3 text-sm leading-6 opacity-75">Every message, photo, RSVP, and reminder lives inside the event it belongs to.</p></section>
    </div>
  );
}

function EventSelector({ events, selectedEventId, setSelectedEventId }: { events: EventItem[]; selectedEventId: string; setSelectedEventId: (id: string) => void }) {
  return (
    <div className="space-y-2">
      {events.map((event) => {
        const active = event.id === selectedEventId;
        const me = event.people.find((person) => person.id === "me");
        return (
          <button key={event.id} type="button" onClick={() => setSelectedEventId(event.id)} className={cn("flex w-full items-center gap-3 rounded-3xl p-3 text-left transition active:scale-[0.99]", active ? "bg-[var(--text)] text-[var(--panel)]" : "bg-[var(--muted-panel)] text-[var(--text)]")}>
            <div className={cn("h-14 w-14 rounded-2xl bg-gradient-to-br", event.banner)} />
            <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{event.title}</div><div className={cn("mt-1 truncate text-xs", active ? "text-[var(--panel)]/70" : "text-[var(--muted)]")}>{event.date} . {event.location}</div></div>
            <span className={cn("rounded-full px-2 py-1 text-[10px] font-bold", active ? "bg-white/15" : statusTone[me?.status ?? "pending"])}>{statusLabel[me?.status ?? "pending"]}</span>
          </button>
        );
      })}
    </div>
  );
}

function DetailsSection({ event, onRsvp }: { event: EventItem; onRsvp: (eventId: string, status: RsvpStatus) => void }) {
  return (
    <div className="space-y-4 rise-in">
      <div className="grid grid-cols-2 gap-3"><div className="rounded-2xl bg-[var(--muted-panel)] p-4"><Icon name="clock" className="text-[var(--text)]" /><div className="mt-3 text-sm font-semibold text-[var(--text)]">{event.date}</div><div className="text-sm text-[var(--muted)]">{event.time}</div></div><div className="rounded-2xl bg-[var(--muted-panel)] p-4"><Icon name="users" className="text-[var(--text)]" /><div className="mt-3 text-sm font-semibold text-[var(--text)]">Capacity</div><div className="text-sm text-[var(--muted)]">{event.capacity ? `${getAnalytics(event).attending}/${event.capacity}` : "No limit"}</div></div></div>
      <div className="overflow-hidden rounded-[2rem] border border-[var(--line)]"><div className="relative h-44 bg-[linear-gradient(135deg,var(--map-a),var(--map-b))]"><div className="map-grid absolute inset-0 opacity-40" /><div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500 ring-8 ring-rose-500/20 pulse-dot" /></div><div className="space-y-3 bg-[var(--panel)] p-4"><div className="flex items-start gap-3"><Icon name="map" className="mt-0.5 text-[var(--text)]" /><div><div className="text-sm font-semibold text-[var(--text)]">{event.location}</div><div className="mt-1 text-xs text-[var(--muted)]">Map integration placeholder for Apple Maps, Google Maps, or Mapbox.</div></div></div><AppButton variant="secondary" className="w-full">Open map</AppButton></div></div>
      <div className="space-y-2"><h3 className="text-base font-semibold text-[var(--text)]">Description</h3><p className="text-sm leading-6 text-[var(--muted)]">{event.description}</p></div>
      <div className="space-y-3"><h3 className="text-base font-semibold text-[var(--text)]">One tap RSVP</h3><RSVPButtons event={event} onRsvp={onRsvp} /></div>
    </div>
  );
}

function ChatSection({ event, updateEvent }: { event: EventItem; updateEvent: (event: EventItem) => void }) {
  const [draft, setDraft] = useState("");
  const sendMessage = (message: string) => {
    const trimmed = message.trim();
    if (!trimmed) return;
    updateEvent({ ...event, messages: [...event.messages, { id: `m-${Date.now()}`, sender: "Maya", message: trimmed, time: "Now", reaction: "Tap to react" }] });
    setDraft("");
  };

  return (
    <div className="space-y-4 rise-in">
      <div className="rounded-2xl bg-[var(--muted-panel)] p-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Event-based chat only. No global inbox in Phase 1.</div>
      <div className="space-y-3">{event.messages.map((message) => <div key={message.id} className={cn("rounded-3xl p-4", message.pinned ? "bg-[var(--text)] text-[var(--panel)]" : "bg-[var(--muted-panel)] text-[var(--text)]")}><div className="flex items-center justify-between gap-3"><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] opacity-70">{message.pinned ? <Icon name="pin" className="h-4 w-4" /> : null}{message.sender}</div><span className="text-xs opacity-60">{message.time}</span></div><p className="mt-2 text-sm leading-6">{message.message}</p>{message.reaction ? <div className="mt-3 text-xs font-semibold opacity-70">{message.reaction}</div> : null}</div>)}</div>
      <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] p-3"><div className="flex gap-2"><button type="button" onClick={() => sendMessage("Voice note shared: I will arrive around 7:20 PM.")} className="rounded-2xl bg-[var(--muted-panel)] p-3 text-[var(--text)] transition active:scale-95" aria-label="Send voice note"><Icon name="mic" /></button><button type="button" onClick={() => sendMessage("Image shared to the event thread and media hub.")} className="rounded-2xl bg-[var(--muted-panel)] p-3 text-[var(--text)] transition active:scale-95" aria-label="Share image or video"><Icon name="camera" /></button><input value={draft} onChange={(eventInput) => setDraft(eventInput.target.value)} onKeyDown={(eventInput) => { if (eventInput.key === "Enter") sendMessage(draft); }} placeholder="Message this event" className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]" /><button type="button" onClick={() => sendMessage(draft)} className="rounded-2xl bg-[var(--text)] p-3 text-[var(--panel)] transition active:scale-95" aria-label="Send"><Icon name="send" /></button></div></div>
    </div>
  );
}

function MediaSection({ event, updateEvent }: { event: EventItem; updateEvent: (event: EventItem) => void }) {
  const groupedMedia = event.media.reduce<Record<string, MediaItem[]>>((groups, item) => {
    groups[item.group] = groups[item.group] ? [...groups[item.group], item] : [item];
    return groups;
  }, {});

  const addDemoMedia = (files?: FileList | null) => {
    const fileArray = files ? Array.from(files) : [];
    const newItems: MediaItem[] = (fileArray.length ? fileArray : [undefined]).map((file, index) => {
      const isVideo = file?.type.startsWith("video");
      return { id: `media-${Date.now()}-${index}`, title: file?.name ?? "Guest upload", type: isVideo ? "Video" : "Photo", group: "Today", src: file ? URL.createObjectURL(file) : undefined, accent: index % 2 === 0 ? "from-cyan-300 to-blue-500" : "from-violet-300 to-fuchsia-500", downloads: 0 };
    });
    updateEvent({ ...event, media: [...newItems, ...event.media] });
  };

  const toggleHighlight = (id: string) => {
    updateEvent({ ...event, media: event.media.map((item) => (item.id === id ? { ...item, highlighted: !item.highlighted, group: !item.highlighted ? "Host highlights" : "Today" } : item)) });
  };

  return (
    <div className="space-y-5 rise-in">
      <div className="flex items-center justify-between rounded-3xl bg-[var(--muted-panel)] p-4"><div><div className="text-sm font-semibold text-[var(--text)]">Downloads</div><div className="text-xs text-[var(--muted)]">Host can allow or restrict saves.</div></div><button type="button" onClick={() => updateEvent({ ...event, downloadsAllowed: !event.downloadsAllowed })} className={cn("rounded-full px-4 py-2 text-xs font-bold", event.downloadsAllowed ? "bg-emerald-500 text-white" : "bg-rose-500 text-white")}>{event.downloadsAllowed ? "Allowed" : "Restricted"}</button></div>
      <div className="grid grid-cols-2 gap-3"><label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[var(--text)] px-4 py-3 text-sm font-semibold text-[var(--panel)] transition active:scale-[0.98]"><Icon name="camera" className="h-4 w-4" />Upload<input type="file" accept="image/*,video/*" multiple className="hidden" onChange={(eventInput) => addDemoMedia(eventInput.target.files)} /></label><AppButton variant="secondary" onClick={() => addDemoMedia()}>Add demo media</AppButton></div>
      {Object.entries(groupedMedia).map(([group, items]) => <section key={group} className="space-y-3"><h3 className="text-base font-semibold text-[var(--text)]">{group}</h3><div className="grid grid-cols-2 gap-3">{items.map((item) => <div key={item.id} className="overflow-hidden rounded-[1.5rem] bg-[var(--muted-panel)]"><div className={cn("relative h-32 bg-gradient-to-br", item.accent)}>{item.src && item.type === "Photo" ? <img src={item.src} alt="Uploaded event media" className="h-full w-full object-cover" /> : null}<div className="absolute left-3 top-3 rounded-full bg-black/45 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">{item.type}</div>{item.highlighted ? <div className="absolute bottom-3 left-3 rounded-full bg-white px-2 py-1 text-[10px] font-bold text-zinc-950">Highlighted</div> : null}</div><div className="space-y-3 p-3"><div><div className="truncate text-sm font-semibold text-[var(--text)]">{item.title}</div><div className="mt-1 text-xs text-[var(--muted)]">{item.downloads} downloads</div></div><div className="grid grid-cols-2 gap-2"><button type="button" onClick={() => toggleHighlight(item.id)} className="rounded-xl bg-[var(--panel)] px-2 py-2 text-xs font-semibold text-[var(--text)]">Highlight</button><button type="button" disabled={!event.downloadsAllowed} className={cn("flex items-center justify-center gap-1 rounded-xl px-2 py-2 text-xs font-semibold", event.downloadsAllowed ? "bg-[var(--panel)] text-[var(--text)]" : "bg-[var(--panel)] text-[var(--muted)] opacity-60")}><Icon name="download" className="h-3.5 w-3.5" />Save</button></div></div></div>)}</div></section>)}
    </div>
  );
}

function PeopleSection({ event }: { event: EventItem }) {
  const analytics = getAnalytics(event);
  return (
    <div className="space-y-5 rise-in">
      <div className="grid grid-cols-4 gap-2"><Metric label="Invited" value={analytics.invited} /><Metric label="Going" value={analytics.attending} /><Metric label="Maybe" value={analytics.maybe} /><Metric label="Declined" value={analytics.declined} /></div>
      <div className="space-y-2">{event.people.map((person) => <div key={person.id} className="flex items-center gap-3 rounded-2xl bg-[var(--muted-panel)] p-3"><Avatar label={person.avatar} /><div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold text-[var(--text)]">{person.name}</div><div className="text-xs text-[var(--muted)]">{person.role}</div></div><span className={cn("rounded-full px-3 py-1 text-[11px] font-bold", statusTone[person.status])}>{statusLabel[person.status]}</span></div>)}</div>
    </div>
  );
}

function TimelineSection({ event }: { event: EventItem }) {
  return <div className="space-y-3 rise-in">{event.timeline.map((item, index) => <div key={`${item.time}-${item.title}`} className="flex gap-4 rounded-3xl bg-[var(--muted-panel)] p-4"><div className="flex flex-col items-center"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--text)] text-xs font-bold text-[var(--panel)]">{index + 1}</div>{index < event.timeline.length - 1 ? <div className="mt-2 h-full w-px bg-[var(--line)]" /> : null}</div><div className="pb-2"><div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{item.time}</div><div className="mt-1 text-base font-semibold text-[var(--text)]">{item.title}</div><div className="mt-1 text-sm leading-6 text-[var(--muted)]">{item.note}</div></div></div>)}</div>;
}

function EventHub({ event, events, selectedEventId, setSelectedEventId, hubSection, setHubSection, onRsvp, updateEvent }: { event: EventItem; events: EventItem[]; selectedEventId: string; setSelectedEventId: (id: string) => void; hubSection: HubSection; setHubSection: (section: HubSection) => void; onRsvp: (eventId: string, status: RsvpStatus) => void; updateEvent: (event: EventItem) => void }) {
  const me = event.people.find((person) => person.id === "me");

  return (
    <div className="space-y-6 rise-in">
      <SectionTitle label="Event hub" title="One dashboard per event" />
      <EventSelector events={events} selectedEventId={selectedEventId} setSelectedEventId={setSelectedEventId} />
      <section className="space-y-4 rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] p-4 shadow-[0_20px_80px_rgba(15,23,42,0.08)]"><div className={cn("h-36 rounded-[1.5rem] bg-gradient-to-br", event.banner)}><div className="flex h-full flex-col justify-end rounded-[1.5rem] bg-gradient-to-t from-black/70 to-transparent p-4 text-white"><div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Hosted by {event.host}</div><h2 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">{event.title}</h2></div></div><div className="flex items-center justify-between gap-3"><div className="text-sm text-[var(--muted)]">{event.date} at {event.time}</div><span className={cn("rounded-full px-3 py-1 text-xs font-bold", statusTone[me?.status ?? "pending"])}>{statusLabel[me?.status ?? "pending"]}</span></div><div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">{hubSections.map((section) => <button type="button" key={section.id} onClick={() => setHubSection(section.id)} className={cn("shrink-0 rounded-full px-4 py-2 text-xs font-bold transition active:scale-95", hubSection === section.id ? "bg-[var(--text)] text-[var(--panel)]" : "bg-[var(--muted-panel)] text-[var(--muted)]")}>{section.label}</button>)}</div></section>
      {hubSection === "details" ? <DetailsSection event={event} onRsvp={onRsvp} /> : null}
      {hubSection === "chat" ? <ChatSection event={event} updateEvent={updateEvent} /> : null}
      {hubSection === "media" ? <MediaSection event={event} updateEvent={updateEvent} /> : null}
      {hubSection === "people" ? <PeopleSection event={event} /> : null}
      {hubSection === "timeline" ? <TimelineSection event={event} /> : null}
    </div>
  );
}

function CreateScreen({ onCreate, profile }: { onCreate: (event: EventItem) => void; profile: Profile }) {
  const [form, setForm] = useState({ title: "Dinner at The Annex", host: profile.name, date: "Fri, 13 Sep", time: "8:00 PM", location: "The Annex, 220 Valencia Street", rsvpDeadline: "10 Sep, 5:00 PM", capacity: "24", description: "A small dinner with a fixed menu. Please RSVP early so the kitchen has the final count.", invitees: "Alex Morgan, Nina Shah, Leo Kim" });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <form className="space-y-6 rise-in" onSubmit={(eventInput) => {
      eventInput.preventDefault();
      const invitees = form.invitees.split(",").map((name) => name.trim()).filter(Boolean);
      const newEvent: EventItem = { id: `ev-${Date.now()}`, title: form.title, host: form.host, date: form.date, time: form.time, location: form.location, rsvpDeadline: form.rsvpDeadline, description: form.description, capacity: Number(form.capacity) || undefined, downloadsAllowed: true, banner: "from-cyan-300 via-blue-500 to-indigo-700", inviteNote: "New structured invitations sent with RSVP tracking.", notification: "RSVP reminders will be sent before the deadline.", people: [{ id: "me", name: profile.name, role: "Host", status: "attending", avatar: profile.photo }, ...invitees.map((name, index) => ({ id: `guest-${Date.now()}-${index}`, name, role: "Guest", status: "pending" as RsvpStatus, avatar: name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase() }))], messages: [{ id: `m-${Date.now()}`, sender: profile.name.split(" ")[0], message: "Pinned: RSVP here so the final headcount stays accurate.", time: "Now", pinned: true }], media: [], timeline: [{ time: form.time, title: "Event starts", note: "Guests arrive at the primary location." }] };
      onCreate(newEvent);
    }}>
      <SectionTitle label="Create" title="Build a structured invitation" />
      <div className="space-y-4 rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] p-4"><Field label="Event title"><TextInput value={form.title} onChange={(event) => update("title", event.target.value)} /></Field><Field label="Host name"><TextInput value={form.host} onChange={(event) => update("host", event.target.value)} /></Field><div className="grid grid-cols-2 gap-3"><Field label="Date"><TextInput value={form.date} onChange={(event) => update("date", event.target.value)} /></Field><Field label="Time"><TextInput value={form.time} onChange={(event) => update("time", event.target.value)} /></Field></div><Field label="Location with map"><TextInput value={form.location} onChange={(event) => update("location", event.target.value)} /></Field><Field label="Description"><TextArea value={form.description} onChange={(event) => update("description", event.target.value)} /></Field><div className="grid grid-cols-2 gap-3"><Field label="RSVP deadline"><TextInput value={form.rsvpDeadline} onChange={(event) => update("rsvpDeadline", event.target.value)} /></Field><Field label="Max capacity"><TextInput value={form.capacity} onChange={(event) => update("capacity", event.target.value)} inputMode="numeric" /></Field></div><Field label="Invitees"><TextArea value={form.invitees} onChange={(event) => update("invitees", event.target.value)} /></Field></div>
      <AppButton type="submit" className="w-full">Create event and send invites</AppButton>
    </form>
  );
}

function ChatInboxScreen({ events, openEvent }: { events: EventItem[]; openEvent: (eventId: string, section?: HubSection) => void }) {
  return (
    <div className="space-y-6 rise-in">
      <SectionTitle label="Chat" title="Threads live inside events" />
      <div className="rounded-2xl bg-[var(--muted-panel)] p-4 text-sm leading-6 text-[var(--muted)]">Eventra does not start with global chat. Open a thread to keep every decision tied to the invitation, people, media, and schedule.</div>
      <div className="space-y-3">{events.map((event) => { const latest = event.messages[event.messages.length - 1]; return <button key={event.id} type="button" onClick={() => openEvent(event.id, "chat")} className="flex w-full items-start gap-3 rounded-3xl bg-[var(--muted-panel)] p-4 text-left transition active:scale-[0.99]"><div className={cn("h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br", event.banner)} /><div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-3"><h3 className="truncate text-sm font-semibold text-[var(--text)]">{event.title}</h3><span className="text-xs text-[var(--muted)]">{latest?.time ?? "New"}</span></div><p className="mt-1 line-clamp-2 text-sm leading-5 text-[var(--muted)]">{latest?.message ?? "No messages yet."}</p></div></button>; })}</div>
    </div>
  );
}

function SettingsRow({ title, detail, action }: { title: string; detail: string; action?: ReactNode }) {
  return <div className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--muted-panel)] p-4"><div><div className="text-sm font-semibold text-[var(--text)]">{title}</div><div className="mt-1 text-xs leading-5 text-[var(--muted)]">{detail}</div></div>{action}</div>;
}

function ProfileScreen({ profile, setProfile, darkMode, setDarkMode, onLogout }: { profile: Profile; setProfile: (profile: Profile) => void; darkMode: boolean; setDarkMode: (value: boolean) => void; onLogout: () => void }) {
  return (
    <div className="space-y-6 rise-in">
      <SectionTitle label="Profile" title="Identity, privacy, and device" />
      <section className="space-y-4 rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] p-4"><div className="flex items-center gap-4"><Avatar label={profile.photo} className="h-16 w-16 text-base" /><div><h3 className="text-lg font-semibold text-[var(--text)]">{profile.name}</h3><p className="text-sm text-[var(--muted)]">{profile.phone}</p></div></div><Field label="Name"><TextInput value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} /></Field><Field label="Bio"><TextArea value={profile.bio} onChange={(event) => setProfile({ ...profile, bio: event.target.value })} /></Field></section>
      <section className="space-y-3"><h3 className="text-base font-semibold text-[var(--text)]">Privacy controls</h3><SettingsRow title="Who can invite me" detail="Contacts only. Spam invites are rate-limited and reportable." action={<span className="text-xs font-bold text-emerald-500">Contacts</span>} /><SettingsRow title="Attendance visibility" detail="Show my RSVP only to host and invited guests." action={<Icon name="shield" className="text-[var(--text)]" />} /><SettingsRow title="Block and report" detail="Block users, report spam, and limit repeat invitations." action={<span className="text-xs font-bold text-rose-500">Manage</span>} /></section>
      <section className="space-y-3"><h3 className="text-base font-semibold text-[var(--text)]">Notifications</h3><SettingsRow title="RSVP reminders" detail="Deadline nudges for invitations that need action." action={<span className="h-6 w-11 rounded-full bg-emerald-500 p-1"><span className="block h-4 w-4 translate-x-5 rounded-full bg-white" /></span>} /><SettingsRow title="Leave now alerts" detail="Travel-time alerts for accepted events." action={<span className="h-6 w-11 rounded-full bg-emerald-500 p-1"><span className="block h-4 w-4 translate-x-5 rounded-full bg-white" /></span>} /><SettingsRow title="New media uploaded" detail="Notify when an event album receives photos or videos." action={<span className="h-6 w-11 rounded-full bg-emerald-500 p-1"><span className="block h-4 w-4 translate-x-5 rounded-full bg-white" /></span>} /></section>
      <section className="space-y-3"><h3 className="text-base font-semibold text-[var(--text)]">Device and security</h3><SettingsRow title="Device binding" detail="This account is bound to the current verified device." action={<Icon name="lock" className="text-[var(--text)]" />} /><SettingsRow title="Theme" detail="Switch between premium light and dark modes." action={<button type="button" onClick={() => setDarkMode(!darkMode)} className="rounded-full bg-[var(--panel)] p-2 text-[var(--text)]"><Icon name={darkMode ? "sun" : "moon"} /></button>} /><AppButton variant="secondary" className="w-full" onClick={onLogout}>Logout from all devices</AppButton></section>
      <section className="space-y-3 rounded-[2rem] bg-[var(--text)] p-5 text-[var(--panel)]"><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] opacity-70"><Icon name="shield" className="h-4 w-4" />Scalable architecture</div><p className="text-sm leading-6 opacity-80">Frontend: React Native. Backend: Node.js with Express. Database: MongoDB. OTP and push: Firebase. Media storage: AWS S3.</p><p className="text-sm leading-6 opacity-80">Collections: Users, Events, Invitations, Messages, Media. Phase 1 uses HTTPS, OTP, and secure APIs. Phase 2 adds E2EE chat. Phase 3 adds advanced media privacy and disappearing messages.</p></section>
    </div>
  );
}

function DesktopContext() {
  return (
    <aside className="hidden max-w-lg space-y-8 lg:block">
      <div className="space-y-5 text-[var(--text)]"><div className="inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--panel)]/70 px-4 py-2 text-sm font-semibold backdrop-blur"><span className="h-2 w-2 rounded-full bg-emerald-500 pulse-dot" />Premium mobile-first MVP</div><div><p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">Eventra</p><h1 className="mt-4 text-6xl font-semibold leading-[0.95] tracking-tight">Organized communication for real life events.</h1></div><p className="max-w-md text-lg leading-8 text-[var(--muted)]">Invitations are structured objects. RSVP is one tap. Chat, media, people, and timelines stay inside the event hub.</p></div>
      <div className="grid grid-cols-2 gap-3">{[["Missed events", "Smart reminders and leave-now alerts"], ["Confusion", "Dedicated event dashboards"], ["No-shows", "Live RSVP analytics"], ["Media clutter", "Albums grouped by event"]].map(([title, detail]) => <div key={title} className="rounded-3xl border border-[var(--line)] bg-[var(--panel)]/70 p-5 backdrop-blur"><div className="text-sm font-semibold text-[var(--text)]">{title}</div><div className="mt-2 text-sm leading-6 text-[var(--muted)]">{detail}</div></div>)}</div>
    </aside>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [events, setEvents] = useState<EventItem[]>(initialEvents);
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [selectedEventId, setSelectedEventId] = useState(initialEvents[0].id);
  const [hubSection, setHubSection] = useState<HubSection>("details");
  const selectedEvent = useMemo(() => events.find((event) => event.id === selectedEventId) ?? events[0], [events, selectedEventId]);

  const updateEvent = (updatedEvent: EventItem) => setEvents((current) => current.map((event) => (event.id === updatedEvent.id ? updatedEvent : event)));
  const onRsvp = (eventId: string, status: RsvpStatus) => setEvents((current) => current.map((event) => event.id === eventId ? { ...event, people: event.people.map((person) => (person.id === "me" ? { ...person, status } : person)) } : event));
  const openEvent = (eventId: string, section: HubSection = "details") => { setSelectedEventId(eventId); setHubSection(section); setActiveTab("events"); };
  const onCreate = (event: EventItem) => { setEvents((current) => [event, ...current]); setSelectedEventId(event.id); setHubSection("details"); setActiveTab("events"); };

  return (
    <div className={cn(darkMode ? "theme-dark" : "theme-light", "min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]")}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <main className="relative mx-auto grid min-h-screen w-full max-w-6xl items-center gap-8 px-0 lg:grid-cols-[1fr_460px] lg:px-8">
        <DesktopContext />
        <section className="eventra-shell relative mx-auto flex h-[100svh] w-full max-w-[460px] flex-col overflow-hidden bg-[var(--panel)] shadow-2xl shadow-black/20 sm:h-[94vh] sm:max-h-[920px] sm:min-h-[760px] sm:rounded-[2.25rem] sm:border sm:border-[var(--line)]">
          {!authenticated ? <Onboarding onComplete={(newProfile) => { setProfile(newProfile); setAuthenticated(true); }} darkMode={darkMode} setDarkMode={setDarkMode} /> : (
            <div className="relative flex h-full flex-col overflow-hidden"><AppHeader profile={profile} darkMode={darkMode} setDarkMode={setDarkMode} /><div className="flex-1 overflow-y-auto px-5 pb-28 pt-5 no-scrollbar">{activeTab === "home" ? <HomeScreen selectedEvent={selectedEvent} onRsvp={onRsvp} openEvent={openEvent} /> : null}{activeTab === "events" ? <EventHub event={selectedEvent} events={events} selectedEventId={selectedEventId} setSelectedEventId={setSelectedEventId} hubSection={hubSection} setHubSection={setHubSection} onRsvp={onRsvp} updateEvent={updateEvent} /> : null}{activeTab === "create" ? <CreateScreen profile={profile} onCreate={onCreate} /> : null}{activeTab === "chat" ? <ChatInboxScreen events={events} openEvent={openEvent} /> : null}{activeTab === "profile" ? <ProfileScreen profile={profile} setProfile={setProfile} darkMode={darkMode} setDarkMode={setDarkMode} onLogout={() => setAuthenticated(false)} /> : null}</div><BottomNav activeTab={activeTab} setActiveTab={setActiveTab} /></div>
          )}
        </section>
      </main>
    </div>
  );
}