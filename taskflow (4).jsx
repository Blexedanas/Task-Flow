import { useState, useEffect } from "react";

const INITIAL_DATA = {
  projects: [
    { id: 1, name: "Platform Redesign", color: "#E8FF47", progress: 68, team: ["AK", "JL", "MR"], due: "Mar 15" },
    { id: 2, name: "API Migration", color: "#47C8FF", progress: 34, team: ["TW", "AK"], due: "Apr 2" },
    { id: 3, name: "Mobile Launch", color: "#FF6B47", progress: 89, team: ["JL", "SR", "MR", "TW"], due: "Mar 8" },
  ],
  columns: ["Backlog", "In Progress", "Review", "Done"],
  tasks: [
    { id: 1, title: "User authentication flow", col: "Done", project: 1, priority: "high", assignee: "AK", comments: 4 },
    { id: 2, title: "Dashboard analytics widgets", col: "Review", project: 1, priority: "medium", assignee: "JL", comments: 2 },
    { id: 3, title: "Migrate REST endpoints to GraphQL", col: "In Progress", project: 2, priority: "high", assignee: "TW", comments: 7 },
    { id: 4, title: "Set up CI/CD pipeline", col: "In Progress", project: 2, priority: "medium", assignee: "AK", comments: 1 },
    { id: 5, title: "Push notification system", col: "Backlog", project: 3, priority: "low", assignee: "SR", comments: 0 },
    { id: 6, title: "App store submission assets", col: "In Progress", project: 3, priority: "high", assignee: "MR", comments: 3 },
    { id: 7, title: "Beta testing recruitment", col: "Review", project: 3, priority: "medium", assignee: "JL", comments: 5 },
    { id: 8, title: "Performance profiling", col: "Backlog", project: 1, priority: "low", assignee: "MR", comments: 0 },
    { id: 9, title: "Localization support", col: "Backlog", project: 3, priority: "medium", assignee: "SR", comments: 2 },
    { id: 10, title: "Database schema audit", col: "Done", project: 2, priority: "high", assignee: "TW", comments: 6 },
  ]
};

const AVATARS = {
  AK: { bg: "#E8FF47", text: "#111" },
  JL: { bg: "#47C8FF", text: "#111" },
  MR: { bg: "#FF6B47", text: "#fff" },
  TW: { bg: "#B47FFF", text: "#fff" },
  SR: { bg: "#47FFB4", text: "#111" },
};

const priorityDot = { high: "#FF6B47", medium: "#E8FF47", low: "#47C8FF" };
const colColors = { "Done": "#47FFB4", "In Progress": "#E8FF47", "Review": "#FF6B47", "Backlog": "#555" };

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return isMobile;
}

function Avatar({ name, size = 28 }) {
  const s = AVATARS[name] || { bg: "#555", text: "#fff" };
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: s.bg, color: s.text,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.38, fontWeight: 700, fontFamily: "'DM Mono', monospace",
      flexShrink: 0, border: "1.5px solid #222"
    }}>{name}</div>
  );
}

function ProgressBar({ value, color }) {
  return (
    <div style={{ height: 3, background: "#222", borderRadius: 2, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: 2, transition: "width 0.8s cubic-bezier(0.23,1,0.32,1)" }} />
    </div>
  );
}

function Drawer({ open, onClose, children }) {
  return (
    <>
      {open && <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 150, backdropFilter: "blur(4px)" }} />}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "#111", borderTop: "1px solid #222",
        borderRadius: "16px 16px 0 0", zIndex: 160,
        transform: open ? "translateY(0)" : "translateY(100%)",
        transition: "transform 0.3s cubic-bezier(0.32,0.72,0,1)",
        maxHeight: "85vh", display: "flex", flexDirection: "column"
      }}>
        <div style={{ padding: "10px 0 0", display: "flex", justifyContent: "center", flexShrink: 0 }}>
          <div style={{ width: 36, height: 4, background: "#2A2A2A", borderRadius: 2 }} />
        </div>
        <div style={{ overflow: "auto", flex: 1, padding: "12px 20px 40px" }}>{children}</div>
      </div>
    </>
  );
}

function TaskCard({ task, isMobile, onSelect, dragging, onDragStart, onDragEnd }) {
  const proj = INITIAL_DATA.projects.find(p => p.id === task.project);
  return (
    <div
      draggable={!isMobile}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={() => onSelect(task)}
      style={{
        background: dragging ? "#1A1A1A" : "#141414",
        border: "1px solid #1E1E1E", borderRadius: 6, padding: "10px 12px",
        cursor: isMobile ? "pointer" : "grab", opacity: dragging ? 0.4 : 1,
        borderTop: `2px solid ${proj?.color || "#333"}`,
        WebkitTapHighlightColor: "transparent"
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 6, marginBottom: 8 }}>
        <span style={{ fontSize: 12, lineHeight: 1.4, color: "#CCC", flex: 1 }}>{task.title}</span>
        <div style={{ width: 7, height: 7, borderRadius: "50%", flexShrink: 0, background: priorityDot[task.priority], marginTop: 4 }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {proj && <span style={{ fontSize: 9, color: proj.color, letterSpacing: "0.05em", opacity: 0.8 }}>{proj.name.split(" ")[0].toUpperCase()}</span>}
          {task.comments > 0 && <span style={{ fontSize: 9, color: "#444" }}>⌘{task.comments}</span>}
        </div>
        <Avatar name={task.assignee} size={20} />
      </div>
    </div>
  );
}

export default function TaskFlow() {
  const isMobile = useIsMobile();
  const [activeProject, setActiveProject] = useState(null);
  const [view, setView] = useState("board");
  const [tasks, setTasks] = useState(INITIAL_DATA.tasks);
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [time, setTime] = useState(new Date());
  const [newTask, setNewTask] = useState({ col: null, title: "" });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeCol, setActiveCol] = useState("In Progress");

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const filteredTasks = tasks.filter(t => activeProject === null || t.project === activeProject);
  const colTasks = (col) => filteredTasks.filter(t => t.col === col);
  const handleDrop = (col) => {
    if (dragging !== null) setTasks(prev => prev.map(t => t.id === dragging ? { ...t, col } : t));
    setDragging(null); setDragOver(null);
  };
  const activeProj = INITIAL_DATA.projects.find(p => p.id === activeProject);
  const addTask = () => {
    if (!newTask.title.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), title: newTask.title, col: newTask.col, project: activeProject || 1, priority: "medium", assignee: "AK", comments: 0 }]);
    setNewTask({ col: null, title: "" });
  };
  const totalByCol = INITIAL_DATA.columns.map(c => ({ name: c, count: tasks.filter(t => t.col === c).length }));

  const TaskDetailContent = ({ task }) => {
    const proj = INITIAL_DATA.projects.find(p => p.id === task.project);
    return (
      <>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontSize: 10, color: proj?.color, letterSpacing: "0.08em", fontWeight: 700 }}>{proj?.name?.toUpperCase()}</span>
          {!isMobile && <button onClick={() => setSelectedTask(null)} style={{ background: "none", border: "none", color: "#555", cursor: "pointer", fontSize: 16, fontFamily: "inherit" }}>✕</button>}
        </div>
        <div style={{ height: 2, background: proj?.color, marginBottom: 16, borderRadius: 1 }} />
        <h2 style={{ margin: "0 0 16px", fontSize: isMobile ? 16 : 18, color: "#fff", fontWeight: 600, lineHeight: 1.3 }}>{task.title}</h2>
        <div style={{ display: "flex", gap: 20, marginBottom: 20, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 10, color: "#444", marginBottom: 6, letterSpacing: "0.06em" }}>ASSIGNEE</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Avatar name={task.assignee} size={24} /><span style={{ fontSize: 12, color: "#CCC" }}>{task.assignee}</span></div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: "#444", marginBottom: 6, letterSpacing: "0.06em" }}>PRIORITY</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 8, height: 8, borderRadius: "50%", background: priorityDot[task.priority] }} /><span style={{ fontSize: 12, color: "#CCC", textTransform: "capitalize" }}>{task.priority}</span></div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: "#444", marginBottom: 6, letterSpacing: "0.06em" }}>STATUS</div>
            <span style={{ fontSize: 12, color: "#CCC" }}>{task.col}</span>
          </div>
        </div>
        <div style={{ background: "#0E0E0E", borderRadius: 6, padding: 12, marginBottom: 16 }}>
          <div style={{ fontSize: 10, color: "#444", marginBottom: 8, letterSpacing: "0.06em" }}>DESCRIPTION</div>
          <p style={{ margin: 0, fontSize: 12, color: "#555", lineHeight: 1.6 }}>No description provided. Tap to add context, links, or acceptance criteria.</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {INITIAL_DATA.columns.map(col => (
            <button key={col} onClick={() => {
              setTasks(prev => prev.map(t => t.id === task.id ? { ...t, col } : t));
              setSelectedTask(p => ({ ...p, col }));
            }} style={{
              padding: "8px 14px", borderRadius: 4, minHeight: 38,
              background: task.col === col ? "#E8FF47" : "#1A1A1A",
              color: task.col === col ? "#111" : "#555",
              border: "1px solid #222", fontSize: 10, cursor: "pointer",
              fontFamily: "inherit", fontWeight: 700, letterSpacing: "0.05em"
            }}>{col}</button>
          ))}
        </div>
      </>
    );
  };

  // ── MOBILE ─────────────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <div style={{ minHeight: "100vh", background: "#0A0A0A", color: "#E8E8E8", fontFamily: "'DM Mono','Courier New',monospace" }}>
        {/* Mobile header */}
        <header style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 16px", height: 52, borderBottom: "1px solid #1A1A1A",
          background: "rgba(10,10,10,0.97)", backdropFilter: "blur(12px)",
          position: "sticky", top: 0, zIndex: 100
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button onClick={() => setSidebarOpen(true)} style={{ background: "none", border: "none", color: "#555", cursor: "pointer", fontSize: 20, padding: "4px 6px", lineHeight: 1, fontFamily: "inherit" }}>☰</button>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 18, height: 18, background: "#E8FF47", clipPath: "polygon(50% 0%,100% 38%,82% 100%,18% 100%,0% 38%)" }} />
              <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>TASKFLOW</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex" }}>
              {Object.keys(AVATARS).slice(0, 3).map(a => <div key={a} style={{ marginLeft: -6 }}><Avatar name={a} size={24} /></div>)}
            </div>
            <button style={{ padding: "6px 12px", borderRadius: 4, background: "#E8FF47", color: "#111", border: "none", fontSize: 10, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", minHeight: 32 }}>+ NEW</button>
          </div>
        </header>

        {/* View tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid #1A1A1A", background: "#0A0A0A", position: "sticky", top: 52, zIndex: 90 }}>
          {["board", "analytics"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{
              flex: 1, padding: "12px 0", background: "transparent", border: "none",
              borderBottom: view === v ? "2px solid #E8FF47" : "2px solid transparent",
              color: view === v ? "#E8FF47" : "#555",
              fontSize: 11, fontWeight: 700, cursor: "pointer", letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "inherit"
            }}>{v}</button>
          ))}
        </div>

        {view === "board" ? (
          <div style={{ padding: "12px 16px 80px" }}>
            {/* Active project badge */}
            {activeProj && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: activeProj.color }} />
                <span style={{ fontSize: 12, color: "#CCC" }}>{activeProj.name}</span>
                <span style={{ fontSize: 11, color: activeProj.color, marginLeft: "auto" }}>{activeProj.progress}%</span>
              </div>
            )}

            {/* Column pills - scrollable */}
            <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 12, scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
              {INITIAL_DATA.columns.map(col => {
                const count = colTasks(col).length;
                const active = activeCol === col;
                return (
                  <button key={col} onClick={() => setActiveCol(col)} style={{
                    display: "flex", alignItems: "center", gap: 6,
                    padding: "7px 14px", borderRadius: 20, border: "none",
                    background: active ? colColors[col] : "#141414",
                    color: active ? "#111" : "#666",
                    fontSize: 11, fontWeight: 700, cursor: "pointer",
                    whiteSpace: "nowrap", fontFamily: "inherit", flexShrink: 0, minHeight: 36
                  }}>
                    {col}
                    <span style={{ background: active ? "rgba(0,0,0,0.18)" : "#222", color: active ? "#111" : "#666", borderRadius: 10, fontSize: 10, padding: "1px 6px" }}>{count}</span>
                  </button>
                );
              })}
            </div>

            {/* Tasks */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {colTasks(activeCol).length === 0 && (
                <div style={{ textAlign: "center", padding: "48px 20px", color: "#2A2A2A", fontSize: 12 }}>No tasks in {activeCol}</div>
              )}
              {colTasks(activeCol).map(task => (
                <TaskCard key={task.id} task={task} isMobile={true} onSelect={setSelectedTask} dragging={dragging === task.id} onDragStart={() => {}} onDragEnd={() => {}} />
              ))}
              {newTask.col === activeCol ? (
                <div style={{ display: "flex", gap: 8 }}>
                  <input autoFocus value={newTask.title} onChange={e => setNewTask(p => ({ ...p, title: e.target.value }))}
                    onKeyDown={e => { if (e.key === "Enter") addTask(); if (e.key === "Escape") setNewTask({ col: null, title: "" }); }}
                    placeholder="Task title..."
                    style={{ flex: 1, background: "#1A1A1A", border: "1px solid #333", borderRadius: 6, padding: "10px 12px", color: "#CCC", fontSize: 14, fontFamily: "inherit", outline: "none", minHeight: 46 }}
                  />
                  <button onClick={addTask} style={{ padding: "10px 16px", background: "#E8FF47", border: "none", borderRadius: 6, color: "#111", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", minHeight: 46 }}>+</button>
                </div>
              ) : (
                <button onClick={() => setNewTask({ col: activeCol, title: "" })} style={{ width: "100%", padding: "14px", background: "transparent", border: "1px dashed #1E1E1E", borderRadius: 6, color: "#2A2A2A", fontSize: 12, cursor: "pointer", fontFamily: "inherit", minHeight: 46 }}>
                  + Add task
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Mobile analytics */
          <div style={{ padding: "16px 16px 80px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[
                { label: "Total", value: tasks.length, accent: "#E8FF47" },
                { label: "Active", value: tasks.filter(t => t.col === "In Progress").length, accent: "#47C8FF" },
                { label: "Done", value: tasks.filter(t => t.col === "Done").length, accent: "#47FFB4" },
                { label: "Overdue", value: 2, accent: "#FF6B47" },
              ].map(s => (
                <div key={s.label} style={{ background: "#0E0E0E", border: "1px solid #1E1E1E", borderRadius: 8, padding: 16, borderTop: `2px solid ${s.accent}` }}>
                  <div style={{ fontSize: 30, fontWeight: 700, color: s.accent, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: "#555", marginTop: 4, letterSpacing: "0.05em" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#0E0E0E", border: "1px solid #1E1E1E", borderRadius: 8, padding: 16, marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16, fontWeight: 700 }}>Project Progress</div>
              {INITIAL_DATA.projects.map(p => (
                <div key={p.id} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: "#CCC" }}>{p.name}</span>
                    <span style={{ fontSize: 12, color: p.color, fontWeight: 700 }}>{p.progress}%</span>
                  </div>
                  <div style={{ height: 6, background: "#1A1A1A", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${p.progress}%`, background: p.color, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: "#0E0E0E", border: "1px solid #1E1E1E", borderRadius: 8, padding: 16, marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14, fontWeight: 700 }}>Tasks by Status</div>
              {totalByCol.map(c => (
                <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 11, color: "#555", width: 78, flexShrink: 0 }}>{c.name}</span>
                  <div style={{ flex: 1, height: 26, background: "#141414", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(c.count / tasks.length) * 100}%`, background: colColors[c.name], display: "flex", alignItems: "center", paddingLeft: 8 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: "#111" }}>{c.count}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: "#0E0E0E", border: "1px solid #1E1E1E", borderRadius: 8, padding: 16 }}>
              <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14, fontWeight: 700 }}>Team Load</div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {Object.keys(AVATARS).map(name => {
                  const count = tasks.filter(t => t.assignee === name && t.col !== "Done").length;
                  return (
                    <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <Avatar name={name} size={40} />
                      <div style={{ fontSize: 10, color: "#444" }}>{count} tasks</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Projects sidebar drawer */}
        <Drawer open={sidebarOpen} onClose={() => setSidebarOpen(false)}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>Projects</span>
            <button onClick={() => setSidebarOpen(false)} style={{ background: "none", border: "none", color: "#555", cursor: "pointer", fontSize: 18, padding: 4 }}>✕</button>
          </div>
          <button onClick={() => { setActiveProject(null); setSidebarOpen(false); }} style={{
            display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "14px 0",
            background: "transparent", border: "none", borderBottom: "1px solid #1A1A1A",
            color: activeProject === null ? "#fff" : "#666", cursor: "pointer", fontFamily: "inherit", fontSize: 13, textAlign: "left", minHeight: 48
          }}>
            <span style={{ fontSize: 16 }}>◈</span> All Projects
          </button>
          {INITIAL_DATA.projects.map(p => (
            <button key={p.id} onClick={() => { setActiveProject(p.id); setSidebarOpen(false); }} style={{
              display: "flex", flexDirection: "column", gap: 8, width: "100%", padding: "14px 0 14px",
              background: "transparent", border: "none", borderBottom: "1px solid #1A1A1A",
              color: activeProject === p.id ? "#fff" : "#666", cursor: "pointer", fontFamily: "inherit", textAlign: "left",
              borderLeft: activeProject === p.id ? `3px solid ${p.color}` : "3px solid transparent",
              paddingLeft: activeProject === p.id ? 12 : 0
            }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</span>
                <span style={{ fontSize: 12, color: p.color }}>{p.progress}%</span>
              </div>
              <ProgressBar value={p.progress} color={p.color} />
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {p.team.map(m => <Avatar key={m} name={m} size={20} />)}
                <span style={{ fontSize: 10, color: "#444", marginLeft: 4 }}>Due {p.due}</span>
              </div>
            </button>
          ))}
          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 10, color: "#444", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 12 }}>RECENT ACTIVITY</div>
            {[{ text: "MR pushed 3 commits", time: "2m ago" }, { text: "JL completed review", time: "14m ago" }, { text: "TW opened PR #42", time: "1h ago" }].map((a, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: "#555" }}>{a.text}</span>
                <span style={{ fontSize: 11, color: "#333", flexShrink: 0, marginLeft: 8 }}>{a.time}</span>
              </div>
            ))}
          </div>
        </Drawer>

        {/* Task detail drawer */}
        <Drawer open={!!selectedTask} onClose={() => setSelectedTask(null)}>
          {selectedTask && <TaskDetailContent task={selectedTask} />}
        </Drawer>

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500;600;700&display=swap');
          * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
          ::-webkit-scrollbar { display: none; }
        `}</style>
      </div>
    );
  }

  // ── DESKTOP ────────────────────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: "100vh", background: "#0A0A0A", color: "#E8E8E8",
      fontFamily: "'DM Mono','Courier New',monospace", display: "flex", flexDirection: "column",
      backgroundImage: "radial-gradient(ellipse at 20% 0%,#1a1a0a 0%,transparent 50%),radial-gradient(ellipse at 80% 100%,#0a0f1a 0%,transparent 50%)"
    }}>
      <header style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 28px", height: 56, borderBottom: "1px solid #1E1E1E",
        background: "rgba(10,10,10,0.9)", backdropFilter: "blur(12px)",
        position: "sticky", top: 0, zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 26, height: 26, background: "#E8FF47", clipPath: "polygon(50% 0%,100% 38%,82% 100%,18% 100%,0% 38%)", flexShrink: 0 }} />
            <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>TASKFLOW</span>
          </div>
          <div style={{ width: 1, height: 24, background: "#1E1E1E" }} />
          <div style={{ display: "flex", gap: 4 }}>
            {["board", "analytics"].map(v => (
              <button key={v} onClick={() => setView(v)} style={{
                padding: "4px 12px", borderRadius: 4, border: "none",
                background: view === v ? "#E8FF47" : "transparent",
                color: view === v ? "#111" : "#666", fontSize: 11, fontWeight: 700, cursor: "pointer",
                letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "inherit"
              }}>{v}</button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 11, color: "#444" }}>{time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>
          <div style={{ display: "flex" }}>{Object.keys(AVATARS).slice(0, 4).map(a => <div key={a} style={{ marginLeft: -6 }}><Avatar name={a} size={28} /></div>)}</div>
          <button style={{ padding: "6px 14px", borderRadius: 4, background: "#E8FF47", color: "#111", border: "none", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>+ NEW</button>
        </div>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <aside style={{ width: 220, borderRight: "1px solid #1E1E1E", padding: "20px 0", display: "flex", flexDirection: "column", background: "#0A0A0A", flexShrink: 0 }}>
          <div style={{ padding: "0 16px 12px", fontSize: 10, color: "#444", letterSpacing: "0.1em", fontWeight: 700 }}>PROJECTS</div>
          <button onClick={() => setActiveProject(null)} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 16px",
            background: activeProject === null ? "#151515" : "transparent", border: "none",
            color: activeProject === null ? "#fff" : "#666", cursor: "pointer", textAlign: "left", fontFamily: "inherit", fontSize: 12,
            borderLeft: activeProject === null ? "2px solid #E8FF47" : "2px solid transparent"
          }}><span style={{ fontSize: 14 }}>◈</span> All Projects</button>
          {INITIAL_DATA.projects.map(p => (
            <button key={p.id} onClick={() => setActiveProject(p.id)} style={{
              display: "flex", flexDirection: "column", gap: 6, padding: "10px 16px",
              background: activeProject === p.id ? "#151515" : "transparent", border: "none",
              color: activeProject === p.id ? "#fff" : "#666", cursor: "pointer", textAlign: "left", fontFamily: "inherit",
              borderLeft: activeProject === p.id ? `2px solid ${p.color}` : "2px solid transparent"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{p.name}</span>
                <span style={{ fontSize: 10, color: p.color }}>{p.progress}%</span>
              </div>
              <ProgressBar value={p.progress} color={p.color} />
            </button>
          ))}
          <div style={{ marginTop: "auto", padding: "16px 16px 0", borderTop: "1px solid #151515" }}>
            <div style={{ fontSize: 10, color: "#444", letterSpacing: "0.1em", marginBottom: 10, fontWeight: 700 }}>ACTIVITY</div>
            {[{ text: "MR pushed 3 commits", time: "2m" }, { text: "JL completed review", time: "14m" }, { text: "TW opened PR #42", time: "1h" }].map((a, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 10, color: "#555", lineHeight: 1.4 }}>{a.text}</span>
                <span style={{ fontSize: 10, color: "#333", flexShrink: 0, marginLeft: 6 }}>{a.time}</span>
              </div>
            ))}
          </div>
        </aside>

        <main style={{ flex: 1, overflow: "auto", padding: 24 }}>
          {view === "board" ? (
            <>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
                <div>
                  <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em", color: "#fff" }}>{activeProj ? activeProj.name : "All Projects"}</h1>
                  <p style={{ margin: "4px 0 0", fontSize: 11, color: "#444" }}>{filteredTasks.length} tasks · {filteredTasks.filter(t => t.col === "Done").length} completed</p>
                </div>
                {activeProj && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 11, color: "#555" }}>Due {activeProj.due}</span>
                    <div style={{ display: "flex" }}>{activeProj.team.map(m => <div key={m} style={{ marginLeft: -6 }}><Avatar name={m} size={26} /></div>)}</div>
                  </div>
                )}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, minWidth: 700 }}>
                {INITIAL_DATA.columns.map(col => (
                  <div key={col} onDragOver={e => { e.preventDefault(); setDragOver(col); }} onDrop={() => handleDrop(col)} onDragLeave={() => setDragOver(null)}
                    style={{ background: dragOver === col ? "#151515" : "#0E0E0E", borderRadius: 8, padding: 12, border: dragOver === col ? "1px solid #333" : "1px solid #161616", minHeight: 400 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: colColors[col] }} />
                        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "#888", textTransform: "uppercase" }}>{col}</span>
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 700, background: "#1A1A1A", color: "#555", padding: "2px 7px", borderRadius: 10 }}>{colTasks(col).length}</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {colTasks(col).map(task => (
                        <TaskCard key={task.id} task={task} isMobile={false} onSelect={setSelectedTask} dragging={dragging === task.id} onDragStart={() => setDragging(task.id)} onDragEnd={() => { setDragging(null); setDragOver(null); }} />
                      ))}
                      {newTask.col === col ? (
                        <div style={{ display: "flex", gap: 6 }}>
                          <input autoFocus value={newTask.title} onChange={e => setNewTask(p => ({ ...p, title: e.target.value }))}
                            onKeyDown={e => { if (e.key === "Enter") addTask(); if (e.key === "Escape") setNewTask({ col: null, title: "" }); }}
                            placeholder="Task title..."
                            style={{ flex: 1, background: "#1A1A1A", border: "1px solid #333", borderRadius: 4, padding: "6px 8px", color: "#CCC", fontSize: 11, fontFamily: "inherit", outline: "none" }}
                          />
                          <button onClick={addTask} style={{ padding: "6px 10px", background: "#E8FF47", border: "none", borderRadius: 4, color: "#111", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>+</button>
                        </div>
                      ) : (
                        <button onClick={() => setNewTask({ col, title: "" })} style={{ width: "100%", padding: "8px", background: "transparent", border: "1px dashed #1E1E1E", borderRadius: 6, color: "#333", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>+ Add task</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div>
              <h1 style={{ margin: "0 0 24px", fontSize: 22, fontWeight: 700, color: "#fff", letterSpacing: "-0.03em" }}>Analytics</h1>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
                {[{ label: "Total Tasks", value: tasks.length, accent: "#E8FF47" }, { label: "In Progress", value: tasks.filter(t => t.col === "In Progress").length, accent: "#47C8FF" }, { label: "Completed", value: tasks.filter(t => t.col === "Done").length, accent: "#47FFB4" }, { label: "Overdue", value: 2, accent: "#FF6B47" }].map(s => (
                  <div key={s.label} style={{ background: "#0E0E0E", border: "1px solid #1E1E1E", borderRadius: 8, padding: 20, borderTop: `2px solid ${s.accent}` }}>
                    <div style={{ fontSize: 32, fontWeight: 700, color: s.accent, lineHeight: 1 }}>{s.value}</div>
                    <div style={{ fontSize: 11, color: "#555", marginTop: 6, letterSpacing: "0.05em" }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ background: "#0E0E0E", border: "1px solid #1E1E1E", borderRadius: 8, padding: 20 }}>
                  <h3 style={{ margin: "0 0 20px", fontSize: 12, color: "#666", letterSpacing: "0.08em", textTransform: "uppercase" }}>Project Progress</h3>
                  {INITIAL_DATA.projects.map(p => (
                    <div key={p.id} style={{ marginBottom: 18 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                        <span style={{ fontSize: 12, color: "#CCC" }}>{p.name}</span>
                        <span style={{ fontSize: 12, color: p.color, fontWeight: 700 }}>{p.progress}%</span>
                      </div>
                      <div style={{ height: 6, background: "#1A1A1A", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${p.progress}%`, background: p.color, borderRadius: 3 }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#0E0E0E", border: "1px solid #1E1E1E", borderRadius: 8, padding: 20 }}>
                  <h3 style={{ margin: "0 0 20px", fontSize: 12, color: "#666", letterSpacing: "0.08em", textTransform: "uppercase" }}>Tasks by Status</h3>
                  {totalByCol.map(c => (
                    <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                      <span style={{ fontSize: 11, color: "#555", width: 90, flexShrink: 0 }}>{c.name}</span>
                      <div style={{ flex: 1, height: 22, background: "#141414", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${(c.count / tasks.length) * 100}%`, background: colColors[c.name], display: "flex", alignItems: "center", paddingLeft: 8 }}>
                          <span style={{ fontSize: 10, fontWeight: 700, color: "#111" }}>{c.count}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <h3 style={{ margin: "24px 0 16px", fontSize: 12, color: "#666", letterSpacing: "0.08em", textTransform: "uppercase" }}>Team Load</h3>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {Object.keys(AVATARS).map(name => {
                      const count = tasks.filter(t => t.assignee === name && t.col !== "Done").length;
                      return (
                        <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                          <Avatar name={name} size={36} />
                          <div style={{ fontSize: 10, color: "#555" }}>{count} tasks</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Desktop task detail modal */}
      {selectedTask && (
        <div onClick={() => setSelectedTask(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, backdropFilter: "blur(4px)" }}>
          <div onClick={e => e.stopPropagation()} style={{ width: 480, background: "#111", border: "1px solid #222", borderRadius: 10, overflow: "hidden", padding: 24 }}>
            <TaskDetailContent task={selectedTask} />
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #0A0A0A; }
        ::-webkit-scrollbar-thumb { background: #222; border-radius: 2px; }
      `}</style>
    </div>
  );
}
