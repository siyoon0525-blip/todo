import {
  CalendarDays,
  CheckSquare,
  CloudSun,
  FileText,
  Home,
  ListChecks,
  MapPin,
  Menu,
  NotebookPen,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react';

type Tab = 'home' | 'schedule' | 'notes';
type ModalType = 'choose' | 'schedule' | 'todo' | 'memo' | null;
type IconType = typeof Home;

type ScheduleItem = {
  id: string;
  title: string;
  date: string;
  time: string;
  note: string;
};

type TodoItem = {
  id: string;
  title: string;
  date: string;
  done: boolean;
  note: string;
};

type MemoItem = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
};

type PlannerData = {
  schedules: ScheduleItem[];
  todos: TodoItem[];
  memos: MemoItem[];
};

const storageKey = 'serene-planner-data-v1';
const todayKey = toDateKey(new Date());

const seedData: PlannerData = {
  schedules: [
    {
      id: 'schedule-1',
      title: '디자인 리뷰',
      date: todayKey,
      time: '10:30',
      note: '캘린더와 홈 흐름 점검',
    },
  ],
  todos: [
    {
      id: 'todo-1',
      title: '메모 카드 정리',
      date: todayKey,
      done: false,
      note: 'Recent Memos에 바로 반영되는지 확인',
    },
  ],
  memos: [
    {
      id: 'memo-1',
      title: 'Personal Retreat Ideas',
      body: 'Forest bathing, digital detox weekend, tea ceremony...',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'memo-2',
      title: 'Sanctuary Design Specs',
      body: 'Color palette: Sage, Slate, Warm Gray. Radius: 8px.',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
  ],
};

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [data, setData] = useStoredData();
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedMemo, setSelectedMemo] = useState<MemoItem | null>(null);

  const recentMemos = useMemo(
    () => [...data.memos].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3),
    [data.memos],
  );

  const selectedSchedules = data.schedules.filter((item) => item.date === selectedDate);
  const selectedTodos = data.todos.filter((item) => item.date === selectedDate);

  const addSchedule = (payload: Omit<ScheduleItem, 'id'>) => {
    setData((current) => ({
      ...current,
      schedules: [{ ...payload, id: makeId('schedule') }, ...current.schedules],
    }));
    setModalType(null);
  };

  const addTodo = (payload: Omit<TodoItem, 'id' | 'done'>) => {
    setData((current) => ({
      ...current,
      todos: [{ ...payload, id: makeId('todo'), done: false }, ...current.todos],
    }));
    setModalType(null);
  };

  const addMemo = (payload: Pick<MemoItem, 'title' | 'body'>) => {
    setData((current) => ({
      ...current,
      memos: [{ ...payload, id: makeId('memo'), createdAt: new Date().toISOString() }, ...current.memos],
    }));
    setModalType(null);
  };

  const updateMemo = (id: string, payload: Pick<MemoItem, 'title' | 'body'>) => {
    setData((current) => ({
      ...current,
      memos: current.memos.map((memo) =>
        memo.id === id ? { ...memo, ...payload, createdAt: new Date().toISOString() } : memo,
      ),
    }));
    setSelectedMemo(null);
  };

  const deleteMemo = (id: string) => {
    setData((current) => ({ ...current, memos: current.memos.filter((memo) => memo.id !== id) }));
    setSelectedMemo(null);
  };

  const toggleTodo = (id: string) => {
    setData((current) => ({
      ...current,
      todos: current.todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)),
    }));
  };

  return (
    <div className="min-h-screen bg-surface text-charcoal">
      <main className="mx-auto flex min-h-screen w-full max-w-[560px] flex-col px-4 pb-24 pt-5 sm:px-6">
        {activeTab === 'home' && (
          <HomeView
            recentMemos={recentMemos}
            schedules={data.schedules}
            todos={data.todos}
            onOpenMemo={setSelectedMemo}
            onJump={setActiveTab}
            onToggleTodo={toggleTodo}
          />
        )}
        {activeTab === 'schedule' && (
          <ScheduleView
            schedules={data.schedules}
            todos={data.todos}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            selectedSchedules={selectedSchedules}
            selectedTodos={selectedTodos}
            onToggleTodo={toggleTodo}
          />
        )}
        {activeTab === 'notes' && <NotesView memos={data.memos} onOpenMemo={setSelectedMemo} />}
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} onAdd={() => setModalType('choose')} />

      {modalType === 'choose' && <ChooseModal onClose={() => setModalType(null)} onPick={setModalType} />}
      {modalType === 'schedule' && (
        <EntryModal mode="schedule" onClose={() => setModalType(null)} onAddSchedule={addSchedule} />
      )}
      {modalType === 'todo' && <EntryModal mode="todo" onClose={() => setModalType(null)} onAddTodo={addTodo} />}
      {modalType === 'memo' && <EntryModal mode="memo" onClose={() => setModalType(null)} onAddMemo={addMemo} />}
      {selectedMemo && (
        <MemoDetail memo={selectedMemo} onClose={() => setSelectedMemo(null)} onDelete={deleteMemo} onSave={updateMemo} />
      )}
    </div>
  );
}

function HomeView({
  recentMemos,
  schedules,
  todos,
  onOpenMemo,
  onJump,
  onToggleTodo,
}: {
  recentMemos: MemoItem[];
  schedules: ScheduleItem[];
  todos: TodoItem[];
  onOpenMemo: (memo: MemoItem) => void;
  onJump: (tab: Tab) => void;
  onToggleTodo: (id: string) => void;
}) {
  const todaySchedules = schedules.filter((item) => item.date === todayKey);
  const todayTodos = todos.filter((item) => item.date === todayKey);

  return (
    <section className="space-y-7">
      <Header title="Home" action={<SearchIcon />} />
      <WeatherCard />

      <section>
        <SectionTitle title="Recent Memos" action="전체 보기" onClick={() => onJump('notes')} />
        <div className="mt-3 space-y-3">
          {recentMemos.map((memo) => (
            <button key={memo.id} className="memo-card text-left" onClick={() => onOpenMemo(memo)}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-surface-high">
                {formatMemoDate(memo.createdAt)}
              </p>
              <h3 className="mt-4 text-base font-semibold">{memo.title}</h3>
              <p className="mt-2 line-clamp-1 text-xs text-muted">{memo.body}</p>
            </button>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="Today's Flow" action={`${todaySchedules.length + todayTodos.length} items`} />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <SummaryCard icon={CalendarDays} label="일정" value={`${todaySchedules.length}개`} tone="sage" />
          <SummaryCard icon={ListChecks} label="할 일" value={`${todayTodos.length}개`} tone="slate" />
        </div>
        <div className="mt-4 space-y-2">
          {todaySchedules.map((item) => (
            <div key={item.id} className="flex items-center gap-3 rounded-lg bg-paper p-3 shadow-soft">
              <span className="solid-dot" />
              <div>
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-xs text-muted">{item.time || '시간 미정'}</p>
              </div>
            </div>
          ))}
          {todayTodos.map((todo) => (
            <button
              key={todo.id}
              className="flex w-full items-center gap-3 rounded-lg bg-paper p-3 text-left shadow-soft"
              onClick={() => onToggleTodo(todo.id)}
            >
              <span className={todo.done ? 'checkbox checkbox-done' : 'checkbox'} />
              <p className={todo.done ? 'text-sm font-semibold text-muted line-through' : 'text-sm font-semibold'}>{todo.title}</p>
            </button>
          ))}
          {todaySchedules.length + todayTodos.length === 0 && (
            <p className="py-8 text-center text-sm text-muted">차분한 하루입니다. 새로운 흐름을 추가해 보세요.</p>
          )}
        </div>
      </section>
    </section>
  );
}

function ScheduleView({
  schedules,
  todos,
  selectedDate,
  setSelectedDate,
  selectedSchedules,
  selectedTodos,
  onToggleTodo,
}: {
  schedules: ScheduleItem[];
  todos: TodoItem[];
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  selectedSchedules: ScheduleItem[];
  selectedTodos: TodoItem[];
  onToggleTodo: (id: string) => void;
}) {
  const visibleDate = new Date(`${selectedDate}T00:00:00`);
  const calendarDays = useMemo(() => buildCalendar(visibleDate), [selectedDate]);

  const moveMonth = (amount: number) => {
    const next = new Date(visibleDate);
    next.setMonth(next.getMonth() + amount);
    setSelectedDate(toDateKey(next));
  };

  return (
    <section className="space-y-7">
      <Header title="Calendar" action={<SearchIcon />} />
      <div className="rounded-[32px] bg-paper p-5 shadow-ambient">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {visibleDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>
          <div className="flex gap-1">
            <IconButton label="이전 달" onClick={() => moveMonth(-1)}>
              ‹
            </IconButton>
            <IconButton label="다음 달" onClick={() => moveMonth(1)}>
              ›
            </IconButton>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-7 text-center text-[10px] font-semibold uppercase text-surface-high">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-7 gap-2">
          {calendarDays.map((day) => (
            <CalendarCell
              key={day.key}
              day={day}
              schedules={schedules.filter((item) => item.date === day.date)}
              todos={todos.filter((item) => item.date === day.date)}
              selectedDate={selectedDate}
              onSelect={setSelectedDate}
            />
          ))}
        </div>
      </div>

      <section>
        <SectionTitle title="Today's Flow" action={`${selectedSchedules.length + selectedTodos.length} items`} />
        <div className="mt-3 space-y-3">
          {selectedSchedules.map((item) => (
            <div key={item.id} className="rounded-lg bg-sage px-4 py-3 text-white shadow-soft">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-1 text-xs text-white/75">
                {item.time || '시간 미정'} · {item.note || '일정'}
              </p>
            </div>
          ))}
          {selectedTodos.map((item) => (
            <button
              key={item.id}
              className="flex w-full items-center gap-3 rounded-lg border border-dashed border-slate bg-skysoft px-4 py-3 text-left"
              onClick={() => onToggleTodo(item.id)}
            >
              <span className={item.done ? 'checkbox checkbox-done' : 'checkbox'} />
              <span className={item.done ? 'text-sm font-semibold text-muted line-through' : 'text-sm font-semibold'}>
                {item.title}
              </span>
            </button>
          ))}
          {selectedSchedules.length + selectedTodos.length === 0 && (
            <p className="py-10 text-center text-sm text-muted">선택한 날짜에 기록된 일정이나 할 일이 없습니다.</p>
          )}
        </div>
      </section>
    </section>
  );
}

type CalendarDay = {
  key: string;
  label: number;
  date: string;
  inMonth: boolean;
};

function CalendarCell({
  day,
  schedules,
  todos,
  selectedDate,
  onSelect,
}: {
  day: CalendarDay;
  schedules: ScheduleItem[];
  todos: TodoItem[];
  selectedDate: string;
  onSelect: (date: string) => void;
}) {
  if (!day.inMonth) return <div className="min-h-[58px]" />;

  return (
    <button
      onClick={() => onSelect(day.date)}
      className={`min-h-[58px] rounded-lg p-1 text-left transition ${
        selectedDate === day.date ? 'bg-sage-soft ring-1 ring-sage' : 'hover:bg-surface-low'
      }`}
    >
      <span className="block text-center text-xs font-semibold">{day.label}</span>
      <div className="mt-1 space-y-1">
        {schedules.slice(0, 1).map((item) => (
          <p key={item.id} className="calendar-solid">
            {item.title}
          </p>
        ))}
        {todos.slice(0, 1).map((item) => (
          <p key={item.id} className="calendar-dashed">
            <span className="mini-check" />
            {item.title}
          </p>
        ))}
      </div>
    </button>
  );
}

function NotesView({ memos, onOpenMemo }: { memos: MemoItem[]; onOpenMemo: (memo: MemoItem) => void }) {
  const sorted = [...memos].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <section className="space-y-6">
      <Header title="Notes" action={<SearchIcon />} />
      <div className="space-y-4">
        {sorted.map((memo) => (
          <button key={memo.id} className="memo-card text-left" onClick={() => onOpenMemo(memo)}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-surface-high">
              {formatMemoDate(memo.createdAt)}
            </p>
            <h3 className="mt-4 text-base font-semibold">{memo.title}</h3>
            <p className="mt-2 line-clamp-1 text-xs text-muted">{memo.body}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

type WeatherState = {
  location: string;
  temperature: string;
  description: string;
  humidity: string;
  wind: string;
  feelsLike: string;
};

function WeatherCard() {
  const weather = useWeather();

  return (
    <section className="rounded-2xl bg-gradient-to-br from-sage to-slate p-5 text-white shadow-ambient">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1 text-xs text-white/75">
            <MapPin size={13} />
            <span>{weather.location}</span>
          </div>
          <p className="mt-3 text-5xl font-semibold leading-none">{weather.temperature}</p>
          <p className="mt-2 text-sm text-white/80">{weather.description}</p>
        </div>
        <CloudSun size={42} strokeWidth={1.5} />
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
        <WeatherMetric label="습도" value={weather.humidity} />
        <WeatherMetric label="바람" value={weather.wind} />
        <WeatherMetric label="체감" value={weather.feelsLike} />
      </div>
    </section>
  );
}

function WeatherMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/12 px-2 py-3 backdrop-blur">
      <p className="text-white/65">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}

function BottomNav({
  activeTab,
  setActiveTab,
  onAdd,
}: {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  onAdd: () => void;
}) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto grid h-[72px] max-w-[560px] grid-cols-5 items-center px-3">
        <NavButton icon={Home} label="Home" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
        <NavButton
          icon={CalendarDays}
          label="Schedule"
          active={activeTab === 'schedule'}
          onClick={() => setActiveTab('schedule')}
        />
        <button
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sage text-white shadow-soft"
          onClick={onAdd}
          aria-label="통합 입력"
        >
          <Plus size={28} />
        </button>
        <NavButton icon={FileText} label="Notes" active={activeTab === 'notes'} onClick={() => setActiveTab('notes')} />
        <NavButton icon={Menu} label="More" active={false} onClick={() => setActiveTab('home')} />
      </div>
    </nav>
  );
}

function NavButton({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: IconType;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button className={`nav-button ${active ? 'text-sage' : 'text-muted'}`} onClick={onClick}>
      <Icon size={18} strokeWidth={1.8} />
      <span>{label}</span>
    </button>
  );
}

function ChooseModal({ onClose, onPick }: { onClose: () => void; onPick: (type: ModalType) => void }) {
  return (
    <ModalShell onClose={onClose}>
      <h2 className="text-lg font-semibold">새 항목 추가</h2>
      <div className="mt-4 space-y-3">
        <PickerButton icon={CalendarDays} label="일정 추가" onClick={() => onPick('schedule')} />
        <PickerButton icon={CheckSquare} label="할 일 추가" onClick={() => onPick('todo')} />
        <PickerButton icon={NotebookPen} label="메모 추가" onClick={() => onPick('memo')} />
      </div>
    </ModalShell>
  );
}

function EntryModal({
  mode,
  onClose,
  onAddSchedule,
  onAddTodo,
  onAddMemo,
}: {
  mode: 'schedule' | 'todo' | 'memo';
  onClose: () => void;
  onAddSchedule?: (item: Omit<ScheduleItem, 'id'>) => void;
  onAddTodo?: (item: Omit<TodoItem, 'id' | 'done'>) => void;
  onAddMemo?: (item: Pick<MemoItem, 'title' | 'body'>) => void;
}) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(todayKey);
  const [time, setTime] = useState('');
  const [body, setBody] = useState('');
  const isMemo = mode === 'memo';
  const canSubmit = title.trim().length > 0 && (isMemo || date.length > 0);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    if (mode === 'schedule') onAddSchedule?.({ title: title.trim(), date, time, note: body.trim() });
    if (mode === 'todo') onAddTodo?.({ title: title.trim(), date, note: body.trim() });
    if (mode === 'memo') onAddMemo?.({ title: title.trim(), body: body.trim() || '내용 없음' });
  };

  return (
    <ModalShell onClose={onClose}>
      <h2 className="text-lg font-semibold">{mode === 'schedule' ? '일정 추가' : mode === 'todo' ? '할 일 추가' : '메모 추가'}</h2>
      <form className="mt-4 space-y-3" onSubmit={submit}>
        <label className="field-label">
          제목
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="제목을 입력하세요" />
        </label>
        {!isMemo && (
          <label className="field-label">
            연, 월, 일
            <input required type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
        )}
        {mode === 'schedule' && (
          <label className="field-label">
            시간
            <input type="time" value={time} onChange={(event) => setTime(event.target.value)} />
          </label>
        )}
        <label className="field-label">
          {isMemo ? '내용' : '메모'}
          <textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="짧게 기록해두세요" />
        </label>
        <button disabled={!canSubmit} className="primary-button">
          저장
        </button>
      </form>
    </ModalShell>
  );
}

function MemoDetail({
  memo,
  onClose,
  onDelete,
  onSave,
}: {
  memo: MemoItem;
  onClose: () => void;
  onDelete: (id: string) => void;
  onSave: (id: string, payload: Pick<MemoItem, 'title' | 'body'>) => void;
}) {
  const [title, setTitle] = useState(memo.title);
  const [body, setBody] = useState(memo.body);

  return (
    <ModalShell onClose={onClose}>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">메모 상세</h2>
        <button className="rounded-lg p-2 text-muted hover:bg-surface-low" onClick={() => onDelete(memo.id)} aria-label="메모 삭제">
          <Trash2 size={18} />
        </button>
      </div>
      <div className="mt-4 space-y-3">
        <label className="field-label">
          제목
          <input value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label className="field-label">
          내용
          <textarea value={body} onChange={(event) => setBody(event.target.value)} />
        </label>
        <button className="primary-button" onClick={() => onSave(memo.id, { title, body })}>
          수정 저장
        </button>
      </div>
    </ModalShell>
  );
}

function ModalShell({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-charcoal/25 px-4 pb-4">
      <div className="w-full max-w-[480px] rounded-2xl bg-paper p-5 shadow-ambient">
        <div className="flex justify-end">
          <button className="rounded-lg p-2 text-muted hover:bg-surface-low" onClick={onClose} aria-label="닫기">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function PickerButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: IconType;
  label: string;
  onClick: () => void;
}) {
  return (
    <button className="flex w-full items-center gap-3 rounded-lg bg-surface-low p-4 text-left font-semibold" onClick={onClick}>
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-sage">
        <Icon size={20} />
      </span>
      {label}
    </button>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: IconType;
  label: string;
  value: string;
  tone: 'sage' | 'slate';
}) {
  return (
    <div className={`rounded-lg p-4 shadow-soft ${tone === 'sage' ? 'bg-sage-soft' : 'bg-skysoft'}`}>
      <Icon size={20} className={tone === 'sage' ? 'text-sage' : 'text-slate'} />
      <p className="mt-4 text-xs text-muted">{label}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}

function Header({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-xl font-semibold">{title}</h1>
      {action}
    </header>
  );
}

function SectionTitle({
  title,
  action,
  onClick,
}: {
  title: string;
  action?: string;
  onClick?: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold">{title}</h2>
      {action && (
        <button onClick={onClick} className="rounded-full bg-sage-soft px-3 py-1 text-[11px] font-semibold uppercase text-sage">
          {action}
        </button>
      )}
    </div>
  );
}

function SearchIcon() {
  return <Search size={19} className="text-sage" />;
}

function IconButton({ children, label, onClick }: { children: ReactNode; label: string; onClick: () => void }) {
  return (
    <button aria-label={label} onClick={onClick} className="h-8 w-8 rounded-full text-xl text-muted hover:bg-surface-low">
      {children}
    </button>
  );
}

function useStoredData() {
  const [data, setData] = useState<PlannerData>(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      return stored ? JSON.parse(stored) : seedData;
    } catch {
      return seedData;
    }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(data));
  }, [data]);

  return [data, setData] as const;
}

function useWeather() {
  const [weather, setWeather] = useState<WeatherState>({
    location: '현재 위치',
    temperature: '22°',
    description: '대체로 맑음 · OpenWeather API 키 연결 대기',
    humidity: '48%',
    wind: '2m/s',
    feelsLike: '23°',
  });

  useEffect(() => {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY as string | undefined;
    if (!apiKey || !navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        const params = new URLSearchParams({
          lat: String(coords.latitude),
          lon: String(coords.longitude),
          appid: apiKey,
          units: 'metric',
          lang: 'kr',
        });
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?${params}`);
        if (!response.ok) return;
        const result = await response.json();
        setWeather({
          location: result.name || '현재 위치',
          temperature: `${Math.round(result.main.temp)}°`,
          description: result.weather?.[0]?.description || '날씨 정보',
          humidity: `${result.main.humidity}%`,
          wind: `${Math.round(result.wind.speed)}m/s`,
          feelsLike: `${Math.round(result.main.feels_like)}°`,
        });
      } catch {
        // The fallback keeps the dashboard useful if location or API access fails.
      }
    });
  }, []);

  return weather;
}

function buildCalendar(date: Date): CalendarDay[] {
  const year = date.getFullYear();
  const month = date.getMonth();
  const first = new Date(year, month, 1);
  const start = new Date(first);
  start.setDate(first.getDate() - first.getDay());

  return Array.from({ length: 42 }, (_, index) => {
    const current = new Date(start);
    current.setDate(start.getDate() + index);
    return {
      key: `${current.getFullYear()}-${current.getMonth()}-${current.getDate()}`,
      label: current.getDate(),
      date: toDateKey(current),
      inMonth: current.getMonth() === month,
    };
  });
}

function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatMemoDate(value: string) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}

function makeId(prefix: string) {
  if ('randomUUID' in crypto) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default App;
