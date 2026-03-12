import {
  RentalProperty,
  TeamMember,
  Turnover,
  TurnoverTask,
  ChecklistTemplate,
  TaskChecklistItem,
} from "@/types";

// ── Helpers ──────────────────────────────────────────────────

function daysFromNow(n: number): string {
  return new Date(Date.now() + n * 86400000).toISOString().split("T")[0];
}

function icalDate(daysFromNow: number): string {
  return new Date(Date.now() + daysFromNow * 86400000)
    .toISOString()
    .split("T")[0]
    .replace(/-/g, "");
}

const now = new Date().toISOString();
const today = daysFromNow(0);
const tomorrow = daysFromNow(1);
const dayAfter = daysFromNow(2);
const nextWeek = daysFromNow(7);

// ── Properties ───────────────────────────────────────────────

export const SAMPLE_PROPERTIES: RentalProperty[] = [
  {
    id: "prop-1",
    user_id: "demo-host-1",
    name: "Gulf Shore Condo #204",
    address: "4001 Gulf Shore Blvd N",
    city: "Naples",
    state: "FL",
    zip: "34103",
    neighborhood: "Vanderbilt Beach",
    beds: 2,
    baths: 2,
    nightly_rate: 375,
    property_type: "condo",
    pool_type: "community",
    lock_type: "smart_lock",
    hoa_rules: "No check-ins after 10pm. Pool hours 8am-10pm. Quiet hours after 11pm.",
    special_notes: "Unit faces Gulf. Parking spot #204.",
    ical_url: "https://www.airbnb.com/calendar/ical/demo-gulf-shore.ics",
    active: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: "prop-2",
    user_id: "demo-host-1",
    name: "Naples Park Bungalow",
    address: "587 99th Ave N",
    city: "Naples",
    state: "FL",
    zip: "34108",
    neighborhood: "Naples Park",
    beds: 3,
    baths: 2,
    nightly_rate: 280,
    property_type: "house",
    pool_type: "private",
    lock_type: "lockbox",
    hoa_rules: null,
    special_notes: "Pool cage needs monthly inspection. Lockbox code: last 4 of guest phone.",
    ical_url: "https://www.vrbo.com/calendar/ical/demo-naples-park.ics",
    active: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: "prop-3",
    user_id: "demo-host-1",
    name: "Marco Island Villa",
    address: "1241 Winterberry Dr",
    city: "Marco Island",
    state: "FL",
    zip: "34145",
    neighborhood: "Marco Island",
    beds: 4,
    baths: 3.5,
    nightly_rate: 520,
    property_type: "villa",
    pool_type: "private",
    lock_type: "smart_lock",
    hoa_rules: "Max 8 guests. No events/parties. Garbage pickup Tue & Fri.",
    special_notes: "Boat dock available. Pool heater instructions in kitchen drawer.",
    ical_url: null,
    active: true,
    created_at: now,
    updated_at: now,
  },
];

// ── Team Members ─────────────────────────────────────────────

export const SAMPLE_TEAM_MEMBERS: TeamMember[] = [
  {
    id: "team-1",
    user_id: "demo-host-1",
    name: "Maria Santos",
    phone: "(239) 555-0147",
    email: "maria@cleanteam.com",
    role: "cleaner",
    notes: "Reliable. Handles beachfront condos. Bilingual.",
    active: true,
    created_at: now,
  },
  {
    id: "team-2",
    user_id: "demo-host-1",
    name: "Tom Richards",
    phone: "(239) 555-0293",
    email: null,
    role: "pool_tech",
    notes: "Licensed CPO. Does salt and chlorine systems.",
    active: true,
    created_at: now,
  },
  {
    id: "team-3",
    user_id: "demo-host-1",
    name: "Jake Miller",
    phone: "(239) 555-0381",
    email: "jake@handynaples.com",
    role: "handyman",
    notes: "AC, plumbing, general repairs. $75/hr.",
    active: true,
    created_at: now,
  },
  {
    id: "team-4",
    user_id: "demo-host-1",
    name: "Ana Lopez",
    phone: "(239) 555-0422",
    email: "ana@cleanteam.com",
    role: "cleaner",
    notes: "Works with Maria. Specializes in deep cleans.",
    active: true,
    created_at: now,
  },
];

// ── Turnovers ────────────────────────────────────────────────

export const SAMPLE_TURNOVERS: Turnover[] = [
  {
    id: "turnover-1",
    user_id: "demo-host-1",
    property_id: "prop-1",
    checkout_date: today,
    checkin_date: tomorrow,
    guest_name_out: "Johnson Family",
    guest_name_in: "Sarah Chen",
    status: "in_progress",
    notes: "Late checkout approved - 1pm",
    created_at: now,
    updated_at: now,
    property: SAMPLE_PROPERTIES[0],
  },
  {
    id: "turnover-2",
    user_id: "demo-host-1",
    property_id: "prop-2",
    checkout_date: tomorrow,
    checkin_date: dayAfter,
    guest_name_out: "Mike Davis",
    guest_name_in: "The Petersons",
    status: "upcoming",
    notes: null,
    created_at: now,
    updated_at: now,
    property: SAMPLE_PROPERTIES[1],
  },
  {
    id: "turnover-3",
    user_id: "demo-host-1",
    property_id: "prop-3",
    checkout_date: nextWeek,
    checkin_date: null,
    guest_name_out: "Williams Party",
    guest_name_in: null,
    status: "upcoming",
    notes: "Large group - expect extra cleaning time",
    created_at: now,
    updated_at: now,
    property: SAMPLE_PROPERTIES[2],
  },
];

// ── Tasks ────────────────────────────────────────────────────

export const SAMPLE_TURNOVER_TASKS: TurnoverTask[] = [
  // Turnover 1 - today, in progress
  { id: "task-1", user_id: "demo-host-1", turnover_id: "turnover-1", property_id: "prop-1", task_type: "clean", title: "Deep Clean", assigned_to: "team-1", status: "done", sort_order: 1, due_date: today, due_time: null, completed_at: now, notes: "All done. Left extra towels.", created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[0], team_member: SAMPLE_TEAM_MEMBERS[0], turnover: SAMPLE_TURNOVERS[0] },
  { id: "task-2", user_id: "demo-host-1", turnover_id: "turnover-1", property_id: "prop-1", task_type: "inspect", title: "Quality Inspection", assigned_to: null, status: "in_progress", sort_order: 2, due_date: today, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[0], turnover: SAMPLE_TURNOVERS[0] },
  { id: "task-3", user_id: "demo-host-1", turnover_id: "turnover-1", property_id: "prop-1", task_type: "restock", title: "Supply Restock", assigned_to: "team-4", status: "pending", sort_order: 4, due_date: today, due_time: null, completed_at: null, notes: "Need more K-cups and dish soap", created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[0], team_member: SAMPLE_TEAM_MEMBERS[3], turnover: SAMPLE_TURNOVERS[0] },
  { id: "task-4", user_id: "demo-host-1", turnover_id: "turnover-1", property_id: "prop-1", task_type: "prep", title: "Guest Prep", assigned_to: null, status: "pending", sort_order: 5, due_date: today, due_time: null, completed_at: null, notes: "Set AC to 74. Update smart lock code.", created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[0], turnover: SAMPLE_TURNOVERS[0] },
  // Turnover 2 - tomorrow
  { id: "task-5", user_id: "demo-host-1", turnover_id: "turnover-2", property_id: "prop-2", task_type: "clean", title: "Deep Clean", assigned_to: "team-1", status: "pending", sort_order: 1, due_date: tomorrow, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[1], team_member: SAMPLE_TEAM_MEMBERS[0], turnover: SAMPLE_TURNOVERS[1] },
  { id: "task-6", user_id: "demo-host-1", turnover_id: "turnover-2", property_id: "prop-2", task_type: "inspect", title: "Quality Inspection", assigned_to: null, status: "pending", sort_order: 2, due_date: tomorrow, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[1], turnover: SAMPLE_TURNOVERS[1] },
  { id: "task-7", user_id: "demo-host-1", turnover_id: "turnover-2", property_id: "prop-2", task_type: "pool", title: "Pool Service", assigned_to: "team-2", status: "pending", sort_order: 3, due_date: tomorrow, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[1], team_member: SAMPLE_TEAM_MEMBERS[1], turnover: SAMPLE_TURNOVERS[1] },
  { id: "task-8", user_id: "demo-host-1", turnover_id: "turnover-2", property_id: "prop-2", task_type: "restock", title: "Supply Restock", assigned_to: "team-4", status: "pending", sort_order: 4, due_date: tomorrow, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[1], team_member: SAMPLE_TEAM_MEMBERS[3], turnover: SAMPLE_TURNOVERS[1] },
  { id: "task-9", user_id: "demo-host-1", turnover_id: "turnover-2", property_id: "prop-2", task_type: "prep", title: "Guest Prep", assigned_to: null, status: "pending", sort_order: 5, due_date: tomorrow, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[1], turnover: SAMPLE_TURNOVERS[1] },
  // Turnover 3 - next week
  { id: "task-10", user_id: "demo-host-1", turnover_id: "turnover-3", property_id: "prop-3", task_type: "clean", title: "Deep Clean", assigned_to: null, status: "pending", sort_order: 1, due_date: nextWeek, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[2], turnover: SAMPLE_TURNOVERS[2] },
  { id: "task-11", user_id: "demo-host-1", turnover_id: "turnover-3", property_id: "prop-3", task_type: "inspect", title: "Quality Inspection", assigned_to: null, status: "pending", sort_order: 2, due_date: nextWeek, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[2], turnover: SAMPLE_TURNOVERS[2] },
  { id: "task-12", user_id: "demo-host-1", turnover_id: "turnover-3", property_id: "prop-3", task_type: "pool", title: "Pool Service", assigned_to: "team-2", status: "pending", sort_order: 3, due_date: nextWeek, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[2], team_member: SAMPLE_TEAM_MEMBERS[1], turnover: SAMPLE_TURNOVERS[2] },
  { id: "task-13", user_id: "demo-host-1", turnover_id: "turnover-3", property_id: "prop-3", task_type: "restock", title: "Supply Restock", assigned_to: null, status: "pending", sort_order: 4, due_date: nextWeek, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[2], turnover: SAMPLE_TURNOVERS[2] },
  { id: "task-14", user_id: "demo-host-1", turnover_id: "turnover-3", property_id: "prop-3", task_type: "prep", title: "Guest Prep", assigned_to: null, status: "pending", sort_order: 5, due_date: nextWeek, due_time: null, completed_at: null, notes: null, created_at: now, updated_at: now, property: SAMPLE_PROPERTIES[2], turnover: SAMPLE_TURNOVERS[2] },
];

// ── Checklist Templates ──────────────────────────────────────

export const SAMPLE_CHECKLIST_TEMPLATES: ChecklistTemplate[] = [
  {
    id: "tmpl-1",
    user_id: "demo-host-1",
    property_id: null,
    task_type: "clean",
    title: "Standard Deep Clean",
    sort_order: 0,
    created_at: now,
    items: [
      { id: "ti-1", template_id: "tmpl-1", label: "Strip all beds and remake with fresh linens", sort_order: 0, photo_required: false },
      { id: "ti-2", template_id: "tmpl-1", label: "Clean all bathrooms (toilets, showers, sinks, mirrors)", sort_order: 1, photo_required: true },
      { id: "ti-3", template_id: "tmpl-1", label: "Vacuum all floors and mop tile/hardwood", sort_order: 2, photo_required: false },
      { id: "ti-4", template_id: "tmpl-1", label: "Wipe all kitchen surfaces and appliances", sort_order: 3, photo_required: true },
      { id: "ti-5", template_id: "tmpl-1", label: "Empty all trash cans and replace liners", sort_order: 4, photo_required: false },
      { id: "ti-6", template_id: "tmpl-1", label: "Clean sliding glass doors and windows", sort_order: 5, photo_required: false },
      { id: "ti-7", template_id: "tmpl-1", label: "Wipe patio/lanai furniture", sort_order: 6, photo_required: true },
    ],
  },
  {
    id: "tmpl-2",
    user_id: "demo-host-1",
    property_id: null,
    task_type: "inspect",
    title: "Quality Check",
    sort_order: 0,
    created_at: now,
    items: [
      { id: "ti-8", template_id: "tmpl-2", label: "Check all lights and replace burned bulbs", sort_order: 0, photo_required: false },
      { id: "ti-9", template_id: "tmpl-2", label: "Test smoke detectors and CO alarms", sort_order: 1, photo_required: false },
      { id: "ti-10", template_id: "tmpl-2", label: "Check AC filter and thermostat setting", sort_order: 2, photo_required: true },
      { id: "ti-11", template_id: "tmpl-2", label: "Inspect for any damage or maintenance needs", sort_order: 3, photo_required: true },
      { id: "ti-12", template_id: "tmpl-2", label: "Verify fire extinguisher accessible and in date", sort_order: 4, photo_required: false },
    ],
  },
  {
    id: "tmpl-3",
    user_id: "demo-host-1",
    property_id: null,
    task_type: "pool",
    title: "Pool Service Check",
    sort_order: 0,
    created_at: now,
    items: [
      { id: "ti-13", template_id: "tmpl-3", label: "Test water chemistry (pH, chlorine, alkalinity)", sort_order: 0, photo_required: true },
      { id: "ti-14", template_id: "tmpl-3", label: "Skim surface and vacuum pool floor", sort_order: 1, photo_required: false },
      { id: "ti-15", template_id: "tmpl-3", label: "Clean skimmer baskets and pump basket", sort_order: 2, photo_required: false },
      { id: "ti-16", template_id: "tmpl-3", label: "Check pool equipment and heater", sort_order: 3, photo_required: false },
      { id: "ti-17", template_id: "tmpl-3", label: "Adjust chemicals as needed", sort_order: 4, photo_required: true },
    ],
  },
];

// ── Demo iCal Feeds ──────────────────────────────────────────

export const DEMO_ICAL_FEEDS: Record<string, string> = {
  "prop-1": `BEGIN:VCALENDAR
PRODID:-//Airbnb Inc//Hosting Calendar 1.0//EN
VERSION:2.0
BEGIN:VEVENT
DTSTART;VALUE=DATE:${icalDate(3)}
DTEND;VALUE=DATE:${icalDate(7)}
SUMMARY:Reserved - Emily Watson
UID:demo-booking-1@airbnb.com
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:${icalDate(8)}
DTEND;VALUE=DATE:${icalDate(12)}
SUMMARY:Reserved - Marcus Johnson
UID:demo-booking-2@airbnb.com
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:${icalDate(15)}
DTEND;VALUE=DATE:${icalDate(20)}
SUMMARY:Reserved - The Rodriguez Family
UID:demo-booking-3@airbnb.com
END:VEVENT
END:VCALENDAR`,
  "prop-2": `BEGIN:VCALENDAR
PRODID:-//Vrbo//Hosting Calendar 1.0//EN
VERSION:2.0
BEGIN:VEVENT
DTSTART;VALUE=DATE:${icalDate(5)}
DTEND;VALUE=DATE:${icalDate(10)}
SUMMARY:Booked - Sarah Kim
UID:demo-booking-4@vrbo.com
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:${icalDate(11)}
DTEND;VALUE=DATE:${icalDate(14)}
SUMMARY:Booked - David Chen
UID:demo-booking-5@vrbo.com
END:VEVENT
END:VCALENDAR`,
};

// ── Mutable copies for demo CRUD ─────────────────────────────

let _properties = [...SAMPLE_PROPERTIES];
let _teamMembers = [...SAMPLE_TEAM_MEMBERS];
let _turnovers = [...SAMPLE_TURNOVERS];
let _tasks = [...SAMPLE_TURNOVER_TASKS];
const _templates = SAMPLE_CHECKLIST_TEMPLATES.map((t) => ({ ...t, items: [...(t.items ?? [])] }));
const _taskChecklistItems: TaskChecklistItem[] = [];

// Initialize task checklist items from templates for existing tasks
(function initChecklists() {
  let id = 100;
  for (const task of _tasks) {
    const template = _templates.find(
      (t) => t.task_type === task.task_type && !t.property_id
    );
    if (!template?.items) continue;
    for (const item of template.items) {
      const isDone = task.status === "done";
      _taskChecklistItems.push({
        id: `tci-${++id}`,
        task_id: task.id,
        label: item.label,
        sort_order: item.sort_order,
        photo_required: item.photo_required,
        checked: isDone,
        checked_at: isDone ? now : null,
      });
    }
  }
})();

// ── Demo data accessors (mutable for CRUD) ───────────────────

export const demoTurnoverData = {
  // Properties
  getProperties: () => [..._properties].sort((a, b) => a.name.localeCompare(b.name)),
  getProperty: (id: string) => _properties.find((p) => p.id === id) ?? null,
  insertProperty: (record: Omit<RentalProperty, "id" | "created_at" | "updated_at" | "active">) => {
    const p: RentalProperty = { ...record, id: `prop-${Date.now()}`, active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    _properties.push(p);
    return p;
  },
  updateProperty: (id: string, updates: Partial<RentalProperty>) => {
    const i = _properties.findIndex((p) => p.id === id);
    if (i >= 0) _properties[i] = { ..._properties[i], ...updates, updated_at: new Date().toISOString() };
    return _properties[i] ?? null;
  },
  deleteProperty: (id: string) => {
    _properties = _properties.filter((p) => p.id !== id);
    _turnovers = _turnovers.filter((t) => t.property_id !== id);
    _tasks = _tasks.filter((t) => t.property_id !== id);
  },

  // Team
  getTeamMembers: () => [..._teamMembers].sort((a, b) => a.name.localeCompare(b.name)),
  getActiveTeamMembers: () => _teamMembers.filter((m) => m.active).sort((a, b) => a.name.localeCompare(b.name)),
  insertTeamMember: (record: Omit<TeamMember, "id" | "created_at" | "active">) => {
    const m: TeamMember = { ...record, id: `team-${Date.now()}`, active: true, created_at: new Date().toISOString() };
    _teamMembers.push(m);
    return m;
  },
  updateTeamMember: (id: string, updates: Partial<TeamMember>) => {
    const i = _teamMembers.findIndex((m) => m.id === id);
    if (i >= 0) _teamMembers[i] = { ..._teamMembers[i], ...updates };
    return _teamMembers[i] ?? null;
  },
  deleteTeamMember: (id: string) => {
    _teamMembers = _teamMembers.filter((m) => m.id !== id);
    _tasks.forEach((t) => { if (t.assigned_to === id) t.assigned_to = null; });
  },

  // Turnovers
  getTurnovers: () => {
    return [..._turnovers]
      .map((t) => ({ ...t, property: _properties.find((p) => p.id === t.property_id) }))
      .sort((a, b) => a.checkout_date.localeCompare(b.checkout_date));
  },
  getTurnover: (id: string) => {
    const t = _turnovers.find((t) => t.id === id);
    if (!t) return null;
    return { ...t, property: _properties.find((p) => p.id === t.property_id) };
  },
  insertTurnover: (record: Omit<Turnover, "id" | "created_at" | "updated_at" | "property">) => {
    const t: Turnover = { ...record, id: `turnover-${Date.now()}`, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    _turnovers.push(t);
    // Auto-generate tasks
    const prop = _properties.find((p) => p.id === record.property_id);
    const taskTypes: { type: TurnoverTask["task_type"]; title: string; order: number }[] = [
      { type: "clean", title: "Deep Clean", order: 1 },
      { type: "inspect", title: "Quality Inspection", order: 2 },
      ...(prop && prop.pool_type !== "none" ? [{ type: "pool" as const, title: "Pool Service", order: 3 }] : []),
      { type: "restock", title: "Supply Restock", order: 4 },
      { type: "prep", title: "Guest Prep", order: 5 },
    ];
    for (const tt of taskTypes) {
      _tasks.push({
        id: `task-${Date.now()}-${tt.order}`,
        user_id: record.user_id,
        turnover_id: t.id,
        property_id: record.property_id,
        task_type: tt.type,
        title: tt.title,
        assigned_to: null,
        status: "pending",
        sort_order: tt.order,
        due_date: record.checkout_date,
        due_time: null,
        completed_at: null,
        notes: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        property: prop,
        turnover: t,
      });
    }
    return { ...t, property: prop };
  },
  deleteTurnover: (id: string) => {
    _turnovers = _turnovers.filter((t) => t.id !== id);
    _tasks = _tasks.filter((t) => t.turnover_id !== id);
  },

  // Tasks
  getTasks: () => {
    return [..._tasks]
      .map((t) => ({
        ...t,
        property: _properties.find((p) => p.id === t.property_id),
        team_member: _teamMembers.find((m) => m.id === t.assigned_to),
        turnover: _turnovers.find((tv) => tv.id === t.turnover_id),
      }))
      .sort((a, b) => (a.due_date ?? "z").localeCompare(b.due_date ?? "z") || a.sort_order - b.sort_order);
  },
  updateTask: (id: string, updates: Partial<TurnoverTask>) => {
    const i = _tasks.findIndex((t) => t.id === id);
    if (i >= 0) {
      _tasks[i] = { ..._tasks[i], ...updates, updated_at: new Date().toISOString() };
      // Auto-update turnover status
      const task = _tasks[i];
      const siblings = _tasks.filter((t) => t.turnover_id === task.turnover_id);
      const doneCount = siblings.filter((t) => t.status === "done" || t.status === "skipped").length;
      const issueCount = siblings.filter((t) => t.status === "issue").length;
      const turnover = _turnovers.find((t) => t.id === task.turnover_id);
      if (turnover) {
        if (issueCount > 0) turnover.status = "issue";
        else if (doneCount === siblings.length) turnover.status = "completed";
        else if (doneCount > 0) turnover.status = "in_progress";
      }
    }
    return _tasks[i] ?? null;
  },

  // Task Checklist Items
  getTaskChecklistItems: (taskId: string) =>
    _taskChecklistItems.filter((i) => i.task_id === taskId).sort((a, b) => a.sort_order - b.sort_order),
  updateChecklistItem: (id: string, updates: Partial<TaskChecklistItem>) => {
    const i = _taskChecklistItems.findIndex((ci) => ci.id === id);
    if (i >= 0) _taskChecklistItems[i] = { ..._taskChecklistItems[i], ...updates };
    return _taskChecklistItems[i] ?? null;
  },

  // Templates
  getTemplates: () =>
    _templates.map((t) => ({
      ...t,
      property: _properties.find((p) => p.id === t.property_id),
    })),

  // iCal
  getDemoIcal: (propertyId: string) => DEMO_ICAL_FEEDS[propertyId] ?? null,
};
