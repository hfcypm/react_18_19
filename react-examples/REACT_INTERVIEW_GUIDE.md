# React 面试全攻略 -- 从基础到进阶

---

## 目录

1. [基础篇](#1-基础篇)
   - JSX 的本质
   - 函数组件 vs 类组件
   - Props 与 State
   - 事件处理与合成事件
   - 条件渲染与列表渲染
   - 受控组件与非受控组件
2. [核心篇](#2-核心篇)
   - 虚拟 DOM 与 Diff 算法
   - Hooks 全家桶
   - useEffect 与生命周期
   - useRef 与 useMemo/useCallback
   - Context API
   - 高阶组件与 Render Props
3. [进阶篇](#3-进阶篇)
   - Fiber 架构
   - 性能优化
   - 状态管理方案
   - 错误边界
   - Portals
   - 代码分割与懒加载
4. [React 19 新特性](#4-react-19-新特性)
   - use() Hook
   - useActionState / useFormStatus
   - useOptimistic
   - Server Components
   - Actions
5. [实战编码篇](#5-实战编码篇)
   - 实现一个倒计时组件
   - 实现一个防抖搜索
   - 实现一个虚拟列表
   - 实现一个可拖拽列表
   - 实现一个全局状态管理
6. [场景设计篇](#6-场景设计篇)
   - 权限控制系统
   - 主题切换
   - 国际化方案
   - 大表单设计

---

## 1. 基础篇

### Q1: JSX 是什么？它和 HTML 有什么区别？

**JSX** 是 JavaScript 的语法扩展，看起来像 HTML，但本质上是 `React.createElement()` 的语法糖。

```jsx
// JSX 写法
const element = <h1 className="title">Hello</h1>;

// 编译后等效于
const element = React.createElement('h1', { className: 'title' }, 'Hello');
```

**JSX 与 HTML 的关键区别：**

| 区别 | JSX | HTML |
|------|-----|------|
| 类名属性 | `className` | `class` |
| for 属性 | `htmlFor` | `for` |
| 内联样式 | `style={{ color: 'red' }}` (对象) | `style="color: red"` (字符串) |
| 表达式 | `{}` 中可嵌入 JS 表达式 | 不支持 |
| 属性名 | camelCase (`onClick`, `tabIndex`) | kebab-case (`onclick`, `tabindex`) |
| 自闭合标签 | 必须闭合 `<img />` | 可选 |

**JSX 的三个规则：**
1. 必须有单一根元素（或使用 `<></>` Fragment 包裹）
2. 所有标签必须闭合
3. JS 表达式写在 `{}` 中，`{}` 内不能写 if/for 等语句

---

### Q2: 函数组件和类组件的区别？为什么现在推荐函数组件？

| 维度 | 函数组件 | 类组件 |
|------|---------|--------|
| 写法 | 纯函数，接收 props 返回 JSX | 继承 `React.Component`，需要 `render()` |
| 状态管理 | Hooks (`useState`, `useReducer`) | `this.state` + `this.setState` |
| 生命周期 | `useEffect` 统一处理 | 拆分多个方法 (`componentDidMount` 等) |
| this 绑定 | 无 this，无困扰 | 需要 `.bind(this)` 或箭头函数 |
| 逻辑复用 | 自定义 Hooks | HOC / Render Props (嵌套地狱) |
| 打包体积 | 更小 | 更大（包含类代码） |
| 性能 | 无实例化开销 | 需要 new 实例 |

**为什么推荐函数组件：**
- Hooks 让逻辑复用变得简单直观
- 代码更简洁，可读性更高
- 无 this 困扰
- 更利于 Tree-shaking
- React 团队未来功能都基于 Hooks 开发

```jsx
// 类组件
class Counter extends React.Component {
  state = { count: 0 };
  increment = () => this.setState({ count: this.state.count + 1 });
  render() {
    return <button onClick={this.increment}>{this.state.count}</button>;
  }
}

// 函数组件
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
```

---

### Q3: Props 和 State 的区别？

| | Props | State |
|---|-------|-------|
| **可变性** | 只读，不可修改 | 可修改 |
| **归属** | 父组件传入 | 组件自身管理 |
| **触发更新** | 父组件重新渲染时更新 | `setState` 或 `dispatch` 触发更新 |
| **用途** | 组件间数据传递 | 组件内部数据管理 |
| **类比** | 函数的参数 | 函数内的局部变量 |

```jsx
function Child({ name, onGreet }) {
  // props: 从父组件接收
  const [localCount, setLocalCount] = useState(0);
  // state: 组件自己管理

  return (
    <div>
      <p>{name}</p>
      <button onClick={() => setLocalCount(c => c + 1)}>
        本地计数: {localCount}
      </button>
      <button onClick={() => onGreet(name)}>问候</button>
    </div>
  );
}
```

---

### Q4: React 的合成事件是什么？和原生事件有何不同？

React 自己封装了一套事件系统，称为**合成事件（SyntheticEvent）**。

```jsx
function Button() {
  const handleClick = (e) => {
    // e 是 React 的 SyntheticEvent，不是原生 Event
    e.preventDefault();       // 与原生一致
    e.stopPropagation();      // 与原生一致
    console.log(e.nativeEvent); // 可通过 nativeEvent 获取原生事件
  };
  return <button onClick={handleClick}>点击</button>;
}
```

**核心差异：**

| 维度 | React 合成事件 | 原生事件 |
|------|---------------|---------|
| 绑定方式 | JSX 属性 `onClick` | `addEventListener` |
| 事件委托 | 注册在 root 节点，统一代理 | 直接绑定在 DOM 元素上 |
| 事件对象 | `SyntheticEvent`（包装器） | 原生 `Event` 对象 |
| 跨浏览器 | React 抹平了浏览器差异 | 需自行处理兼容 |
| 事件池（React 17 前） | 事件对象会被回收复用 | 无此概念 |

**React 17 后事件委托挂载点从 `document` 变为 `root` 节点**，这使得 React 事件不会冒泡到 `document`，便于微前端场景。

---

### Q5: 条件渲染有哪几种方式？

```jsx
// 1. 三元表达式
function Greeting({ isLoggedIn }) {
  return isLoggedIn ? <UserPanel /> : <GuestPanel />;
}

// 2. && 短路运算符
function Notification({ message }) {
  return message && <div className="alert">{message}</div>;
}
// 注意：message 为 0 时会渲染 "0"，应确保左侧为 boolean
function Safe({ count }) {
  return count > 0 && <div>{count} 条消息</div>;
}

// 3. if-else 提前返回
function AccessControl({ role }) {
  if (role === 'admin') return <AdminDashboard />;
  if (role === 'editor') return <EditorPanel />;
  return null;
}

// 4. 变量赋值
function Status({ status }) {
  let content;
  switch (status) {
    case 'loading': content = <Spinner />; break;
    case 'error':   content = <ErrorMsg />; break;
    default:        content = <Data />;
  }
  return <div>{content}</div>;
}

// 5. 枚举映射
const STATUS_MAP = {
  loading: <Spinner />,
  error: <ErrorMsg />,
  success: <Data />,
};
function Status2({ status }) {
  return <div>{STATUS_MAP[status]}</div>;
}
```

---

### Q6: 列表渲染中 key 的作用？为什么不能用 index 做 key？

**key 的作用：** React 用 key 来标识列表中的每个元素，在 Diff 过程中判断元素是新增、删除还是移动，避免不必要的 DOM 操作。

```jsx
// 正确：使用唯一 ID
{users.map(user => <UserItem key={user.id} user={user} />)}
```

**为什么不能用 index？**
- 当列表增删或重排序时，同一位置的 index 不变，React 会错误地复用元素
- 导致状态错乱、动画异常或多余的 DOM 操作

```jsx
// 场景：删除第一项后，key 从 [0,1,2] 变成 [0,1]
// React 认为 key=0 的元素还在（实际是原来的第二项），只是 props 变了
// 导致 input 输入内容错位、不必要的重渲染
```

---

### Q7: 受控组件 vs 非受控组件？

```jsx
// 受控组件：React state 驱动表单值
function ControlledForm() {
  const [name, setName] = useState('');

  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
  );
}
// React 是唯一数据源，"single source of truth"

// 非受控组件：DOM 自己管理状态
function UncontrolledForm() {
  const inputRef = useRef(null);

  const handleSubmit = () => {
    console.log(inputRef.current.value); // 直接从 DOM 读取
  };

  return <input ref={inputRef} defaultValue="初始值" />;
}
```

| | 受控组件 | 非受控组件 |
|---|---------|-----------|
| 数据源 | React state | DOM 节点 |
| 实时校验 | 容易 | 困难 |
| 表单联动 | 自然支持 | 需手动处理 |
| 代码量 | 较多 | 较少 |
| 适用场景 | 复杂表单 | 简单表单 / 文件上传 |

---

### Q8: 如何理解"数据流是单向的"？

React 的数据流是**自上而下**的：父组件通过 props 将数据传给子组件，子组件不能直接修改 props，只能通过调用父组件传入的回调函数来通知父组件。

```
父组件 state ──props──> 子组件 A
                └──props──> 子组件 B

子组件改变数据 → 调用父组件传入的回调 → 父组件 setState → 重新 render ──> 子组件重新渲染
```

这种单向流动让数据变化可追踪、可预测，便于调试和维护。

---

## 2. 核心篇

### Q9: 什么是虚拟 DOM？它是如何工作的？

**虚拟 DOM（Virtual DOM）** 是真实 DOM 的 JavaScript 对象表示。React 通过操作虚拟 DOM 来减少真实 DOM 的操作次数，从而提升性能。

```javascript
// 真实 DOM 对应的虚拟 DOM 结构
const vNode = {
  type: 'div',
  props: { id: 'app', className: 'container' },
  children: [
    { type: 'h1', props: {}, children: ['Hello'] },
    { type: 'p', props: {}, children: ['World'] },
  ],
};
```

**工作流程（React 16 前 Stack Reconciler）：**

1. **初始化**：首次渲染时，React 根据 JSX 创建一棵虚拟 DOM 树，生成真实 DOM 插入页面
2. **更新**：状态变化后，React 创建一棵新的虚拟 DOM 树
3. **Diff**：对比新旧两棵虚拟 DOM 树，找出差异
4. **Patch**：仅将差异部分更新到真实 DOM

**React 16+ Fiber Reconciler 可中断渲染，把大的渲染任务拆分成多个小任务。**

---

### Q10: React 的 Diff 算法原理？

React 的 Diff 算法基于三个假设，将 O(n³) 复杂度优化到 O(n)：

**1. Tree Diff（层级比较）**
- 只对同层级节点进行比较，跨层级移动操作不会复用
- 不同层级的节点直接删除重建

**2. Component Diff（组件比较）**
- 同类型组件：继续比较子树
- 不同类型组件：直接删除旧组件及其子树，创建新组件

**3. Element Diff（元素比较）**
- 同一层级的一组子节点，通过 key 来匹配
- 无 key 时按顺序一一对比，有 key 时按 key 精确匹配

```jsx
// 旧列表
<ul>
  <li key="a">A</li>
  <li key="b">B</li>
  <li key="c">C</li>
</ul>

// 新列表（在头部插入 D）
<ul>
  <li key="d">D</li>
  <li key="a">A</li>
  <li key="b">B</li>
  <li key="c">C</li>
</ul>

// 有 key：只新增 D，移动 A/B/C 位置
// 无 key：依次对比，每个都不同，全部更新
```

**Diff 策略细节：**
1. 只比较同层级节点
2. 类型不同的节点直接替换（不递归比较子节点）
3. key 用于在列表中标记节点身份，实现最小移动

---

### Q11: useState 的原理？为什么 setState 后不能立即拿到最新值？

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    console.log(count); // 打印的还是旧值 0！
  };
}
```

**原因：React 的批量更新机制**

1. `setState` 是**异步**的（在事件处理函数和生命周期中是异步的）
2. React 会将多次 `setState` 调用合并成一次更新以提升性能
3. 在函数组件中，每次渲染都有自己独立的闭包，`count` 的值在本次渲染中不变

**获取最新值的方式：**

```jsx
// 方式一：使用函数式更新
setCount(prev => prev + 1);

// 方式二：useEffect 监听变化
useEffect(() => {
  console.log('count 更新为:', count);
}, [count]);

// 方式三：useRef 保存最新值
const countRef = useRef(count);
countRef.current = count;
```

**为什么函数式更新可以避免闭包陷阱？**
React 在执行函数式更新时，会将当前的 state 值作为参数传入，而不是使用闭包中的旧值。

---

### Q12: useEffect 的完整使用指南

`useEffect` 用于处理副作用：数据请求、订阅、DOM 操作、定时器等。

```jsx
useEffect(() => {
  // 副作用逻辑

  return () => {
    // 清理函数（组件卸载 / 依赖变化前执行）
  };
}, [deps]); // 依赖数组
```

**三种依赖形式：**

| 依赖数组 | 执行时机 |
|----------|---------|
| 无第二个参数 | 每次 render 后都执行 |
| `[]` (空数组) | 仅首次 render 后执行一次 |
| `[a, b]` | 首次 render 后 + a 或 b 变化时执行 |

```jsx
// 示例：数据请求
useEffect(() => {
  let cancelled = false; // 竞态处理

  async function fetchData() {
    const res = await fetch(`/api/user/${userId}`);
    if (!cancelled) setUser(await res.json());
  }
  fetchData();

  return () => { cancelled = true; };
}, [userId]);

// 示例：订阅
useEffect(() => {
  const subscription = eventEmitter.subscribe(handler);
  return () => subscription.unsubscribe();
}, []);
```

**常见陷阱：**
1. 忘记添加依赖 → 闭包陷阱，回调中用的是旧值
2. 将对象/数组作为依赖 → 每次都创建新引用，导致无限循环
3. 没有清理定时器/订阅 → 内存泄漏

---

### Q13: useEffect 和 useLayoutEffect 的区别？

| | useEffect | useLayoutEffect |
|---|----------|----------------|
| 执行时机 | 浏览器绘制**之后**异步执行 | 浏览器绘制**之前**同步执行 |
| 阻塞渲染 | 不阻塞 | 会阻塞 |
| 使用场景 | 数据请求、订阅、日志 | 读取 DOM 布局、同步更新样式 |
| SEO / SSR | 兼容性好 | SSR 会报 warning |

```jsx
// useLayoutEffect: 避免闪烁
function Tooltip({ x, y }) {
  const ref = useRef(null);
  const [adjustedY, setAdjustedY] = useState(y);

  useLayoutEffect(() => {
    // DOM 更新后、浏览器绘制前计算位置
    const { height } = ref.current.getBoundingClientRect();
    if (y + height > window.innerHeight) {
      setAdjustedY(window.innerHeight - height);
    }
  }, [y]);

  return <div ref={ref} style={{ top: adjustedY, left: x }}>提示</div>;
}
```

---

### Q14: useRef 的三种用途

```jsx
// 1. 访问 DOM 元素
function FocusInput() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>聚焦</button>
    </>
  );
}

// 2. 保存可变值（不触发重渲染）
function Timer() {
  const timerRef = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  return <div>{count}</div>;
}

// 3. 获取上一轮的 props / state
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current; // 返回的是上一次的值
}
```

**useRef vs useState:**
- `useState`：更新触发重渲染
- `useRef`：更新不触发重渲染，适合存不需要渲染的数据

---

### Q15: useMemo 和 useCallback 的区别与使用场景

```jsx
// useMemo: 缓存计算结果（值）
const sortedList = useMemo(() => {
  return items.sort((a, b) => a.name.localeCompare(b.name));
}, [items]);

// useCallback: 缓存函数引用
const handleClick = useCallback((id) => {
  setSelected(id);
}, []); // 空依赖时函数引用永远不变
```

| | useMemo | useCallback |
|---|---------|-------------|
| 缓存内容 | 函数的返回值 | 函数本身 |
| 本质上 | `useCallback(fn, deps)` ≡ `useMemo(() => fn, deps)` |
| 使用场景 | 昂贵计算、引用类型依赖 | 传递给子组件的回调（配合 React.memo） |

```jsx
// 典型场景：结合 React.memo 避免子组件不必要的重渲染
const ExpensiveChild = React.memo(function Child({ onClick }) {
  console.log('Child rendered');
  return <button onClick={onClick}>点击</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  // 错误：每次渲染都创建新函数，Child 的 memo 失效
  // const handleClick = () => setCount(c => c + 1);

  // 正确：函数引用稳定，Child 不重渲染
  const handleClick = useCallback(() => setCount(c => c + 1), []);

  return (
    <>
      <span>{count}</span>
      <ExpensiveChild onClick={handleClick} />
    </>
  );
}
```

**不要滥用 useMemo / useCallback：**
- 当计算本身很廉价时，缓存的开销可能大于收益
- 当子组件没有被 `React.memo` 包裹时，`useCallback` 无意义
- 先写代码，遇到性能瓶颈时再用 profiler 定位优化

---

### Q16: Context API 的原理与使用

Context 提供了一种**跨组件层级传递数据**的方式，无需逐层传递 props。

```jsx
// 创建 Context
const ThemeContext = React.createContext('light');

// 提供者
function App() {
  const [theme, setTheme] = useState('light');
  const value = useMemo(() => ({
    theme,
    toggle: () => setTheme(t => t === 'light' ? 'dark' : 'light'),
  }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      <Page />
    </ThemeContext.Provider>
  );
}

// 消费者（方式一：useContext）
function ThemedButton() {
  const { theme, toggle } = useContext(ThemeContext);
  return (
    <button
      className={`btn-${theme}`}
      onClick={toggle}
    >
      当前主题: {theme}
    </button>
  );
}

// 消费者（方式二：Consumer 组件）
function ThemedButton2() {
  return (
    <ThemeContext.Consumer>
      {({ theme, toggle }) => (
        <button className={`btn-${theme}`} onClick={toggle}>
          当前主题: {theme}
        </button>
      )}
    </ThemeContext.Consumer>
  );
}
```

**Context 的缺点与注意事项：**

1. **所有消费 Context 的组件，在 Provider value 变化时都会重新渲染**
2. 不适合高频变化的数据（如每秒更新的时间戳），会导致大量重渲染
3. 使用 `useMemo` 包裹 value，避免每次 Provider 渲染都创建新对象

```jsx
// 经典拆分 Context 的优化方式
const ThemeStateContext = createContext('light');     // 值变化不频繁
const ThemeDispatchContext = createContext(null);     // 函数引用稳定

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const toggle = useCallback(() => setTheme(t => t === 'light' ? 'dark' : 'light'), []);
  return (
    <ThemeStateContext.Provider value={theme}>
      <ThemeDispatchContext.Provider value={toggle}>
        {children}
      </ThemeDispatchContext.Provider>
    </ThemeStateContext.Provider>
  );
}
// 只有关心 theme 值的组件才会在切换时重渲染
```

---

### Q17: 高阶组件（HOC）和 Render Props？

**高阶组件 (Higher-Order Component)**：一个函数，接收一个组件，返回一个新组件。

```jsx
// HOC: 给组件注入 loading 状态
function withLoading(WrappedComponent) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) return <Spinner />;
    return <WrappedComponent {...props} />;
  };
}

// 使用
const UserListWithLoading = withLoading(UserList);
<UserListWithLoading isLoading={loading} users={users} />
```

**Render Props**：通过一个 prop 传递渲染逻辑。

```jsx
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e) => setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  return render(position);
}

// 使用
<MouseTracker render={({ x, y }) => <p>鼠标位置: ({x}, {y})</p>} />
```

**对比：**

| 方案 | 优点 | 缺点 |
|------|-----|------|
| HOC | 逻辑复用、可组合 | props 命名冲突、嵌套地狱、ref 丢失 |
| Render Props | 灵活、无命名冲突 | 嵌套回调、代码冗长 |
| 自定义 Hooks | 简洁、无嵌套、无组件层级 | React 16.8+ |

**现在推荐用自定义 Hooks 替代这两种模式。**

---

### Q18: useReducer 的使用场景与原理

当 state 逻辑复杂（多个子值、依赖前一个 state）或下一个 state 依赖前一个 state 时，`useReducer` 比 `useState` 更合适。

```jsx
// 定义 reducer 函数
function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now(), text: action.payload, done: false }];
    case 'TOGGLE':
      return state.map(todo =>
        todo.id === action.payload ? { ...todo, done: !todo.done } : todo
      );
    case 'REMOVE':
      return state.filter(todo => todo.id !== action.payload);
    default:
      return state;
  }
}

function TodoApp() {
  const [todos, dispatch] = useReducer(todoReducer, []);

  return (
    <div>
      <button onClick={() => dispatch({ type: 'ADD', payload: '新任务' })}>
        添加
      </button>
      {todos.map(todo => (
        <div key={todo.id}>
          <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
          <button onClick={() => dispatch({ type: 'TOGGLE', payload: todo.id })}>
            切换
          </button>
          <button onClick={() => dispatch({ type: 'REMOVE', payload: todo.id })}>
            删除
          </button>
        </div>
      ))}
    </div>
  );
}
```

**useReducer vs useState：**
- 简单状态 → `useState`
- 复杂状态逻辑、多操作类型 → `useReducer`
- 状态逻辑需要测试 → `useReducer`（reducer 是纯函数，易测试）
- 需要性能和稳定引用 → `useReducer` 返回的 `dispatch` 引用稳定，不会变化

---

## 3. 进阶篇

### Q19: React Fiber 架构是什么？

Fiber 是 React 16 引入的**新的协调引擎（Reconciler）**，旨在解决 Stack Reconciler 的同步递归不可中断问题。

**旧架构（Stack Reconciler）的问题：**
- 使用递归遍历虚拟 DOM 树，整个过程不可中断
- 当组件树很大时，JS 执行时间过长，阻塞 UI 渲染
- 用户操作得不到响应（卡顿）

**Fiber 的解决方案：**

1. **可中断的异步渲染**：将渲染任务拆分成多个小工作单元（Fiber Node）
2. **任务优先级**：用户交互优先级高于数据更新
3. **双缓存（Double Buffering）**：current 树和 workInProgress 树交替工作

```javascript
// Fiber 节点结构（简化）
const fiber = {
  type: 'div',          // 组件类型
  key: null,
  stateNode: domNode,   // 对应的 DOM 节点
  child: null,          // 第一个子节点
  sibling: null,        // 下一个兄弟节点
  return: null,         // 父节点
  alternate: null,      // 指向另一棵树的对应节点
  effectTag: 'UPDATE',  // 副作用标记
};
```

**工作流程：**

```
Render 阶段（可中断）          Commit 阶段（不可中断）
┌─────────────────────┐    ┌──────────────────────┐
│ beginWork  → 遍历    │    │ 执行 DOM 操作         │
│ completeWork → 回溯  │ -> │ 调用生命周期/Effects   │
│ 生成 effectList      │    │ 更新 ref              │
└─────────────────────┘    └──────────────────────┘
```

---

### Q20: React.memo、useMemo、useCallback 的深入对比

```jsx
// React.memo: 组件级别的缓存
// 只有 props 变化时才重新渲染
const MyComponent = React.memo(function MyComponent({ name, age }) {
  return <div>{name}: {age}</div>;
}, (prevProps, nextProps) => {
  // 自定义比较函数：返回 true 表示不渲染
  return prevProps.name === nextProps.name;
});

// useMemo: 值级别的缓存
const computed = useMemo(() => expensiveOperation(data), [data]);

// useCallback: 函数引用的缓存
const handler = useCallback(() => doSomething(id), [id]);
```

**它们是在不同层面解决重渲染问题：**

```
React.memo (组件层) → 阻止整个组件重渲染
    └── 内部 useMemo (值层) → 避免昂贵计算重复执行
    └── 内部 useCallback (函数引用层) → 配合 React.memo 避免子组件重渲染
```

---

### Q21: 如何实现一个通用的自定义 Hook？

```jsx
// 自定义 Hook: 数据请求
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch(url)
      .then(res => res.json())
      .then(data => { if (!cancelled) setData(data); })
      .catch(err => { if (!cancelled) setError(err); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
}

// 自定义 Hook: 防抖
function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// 自定义 Hook: 窗口尺寸
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handler = () => setSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return size;
}
```

**自定义 Hook 规则：**
1. 必须以 `use` 开头
2. 可以调用其他 Hook
3. 返回数据而非 JSX
4. 只在 React 函数组件或自定义 Hook 中调用

---

### Q22: 错误边界（Error Boundary）

错误边界是 React 组件，可以捕获子组件树中渲染期间的 JS 错误、记录错误并展示备用 UI。

```jsx
// 错误边界必须是类组件（目前只有类组件的 getDerivedStateFromError /
// componentDidCatch 能捕获错误）
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('错误边界捕获到错误:', error, errorInfo);
    // 上报错误到日志服务
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>出错了</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false })}>
            重试
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// 使用
function App() {
  return (
    <ErrorBoundary>
      <RiskyComponent />
    </ErrorBoundary>
  );
}
```

**注意：** 错误边界不能捕获：
- 事件处理函数中的错误（用 try/catch）
- 异步代码中的错误（setTimeout/Promise）
- 服务端渲染中的错误
- 错误边界自身的错误

---

### Q23: Portals 是什么？使用场景？

Portal 可以将子组件渲染到父组件 DOM 层级之外的 DOM 节点中。

```jsx
import { createPortal } from 'react-dom';

function Modal({ children, onClose }) {
  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body
    // 渲染到 body 下，而非父组件的 DOM 树中
  );
}
```

**使用场景：**
- Modal / Dialog（脱离父组件的 overflow:hidden / z-index 限制）
- Tooltip / Dropdown
- 全局通知 Toast
- 在特定 DOM 容器中渲染（如微前端插入点）

**Portal 的事件冒泡：**
Portal 中的事件**仍会按 React 组件树冒泡**，而不是按 DOM 树冒泡。这是为了保证 React 应用的行为一致性。

---

### Q24: 代码分割与 React.lazy / Suspense

```jsx
import { lazy, Suspense } from 'react';

// 动态导入组件
const Chart = lazy(() => import('./Chart'));
const Calendar = lazy(() => import('./Calendar'));

function Dashboard() {
  const [tab, setTab] = useState('chart');

  return (
    <div>
      <button onClick={() => setTab('chart')}>图表</button>
      <button onClick={() => setTab('calendar')}>日历</button>

      <Suspense fallback={<div>加载中...</div>}>
        {tab === 'chart' ? <Chart /> : <Calendar />}
      </Suspense>
    </div>
  );
}
```

**高级用法：与路由结合**

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

---

### Q25: 状态管理的进化路径

```
useState → useReducer → Context + useReducer → 第三方库 (Zustand/Jotai/Redux)
    简单状态     多操作状态         跨组件共享              全局状态管理
```

**各方案对比：**

| 方案 | 适用场景 | 优点 | 缺点 |
|------|---------|------|------|
| `useState` | 组件内部简单状态 | 直接、简单 | 不能跨组件共享 |
| `useReducer` | 复杂状态逻辑 | 可预测、可测试 | 仍在单组件内 |
| Context + useReducer | 跨层级中等规模状态 | 无额外依赖 | 频繁更新性能差 |
| Zustand | 中小型全局状态 | 极简 API、高性能 | 大型项目约定少 |
| Jotai | 原子化状态 | 按需渲染 | 生态较新 |
| Redux Toolkit | 大型应用 | 完善的工具链和生态 | 模板代码较多 |

**Zustand 示例（当前流行趋势）：**

```jsx
import { create } from 'zustand';

const useStore = create((set) => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 })),
  decrement: () => set(state => ({ count: state.count - 1 })),
}));

function Counter() {
  const { count, increment } = useStore();
  return <button onClick={increment}>{count}</button>;
}
```

---

## 4. React 19 新特性

### Q26: use() Hook 是什么？解决了什么问题？

`use()` 是 React 19 的新 Hook，可以在**条件语句和循环中**读取 Promise 或 Context 的值。

```jsx
// 传统方式：必须放在顶层，不能在条件中使用
function OldProfile({ userId }) {
  const theme = useContext(ThemeContext); // 必须在顶层
  return <div className={theme}>...</div>;
}

// React 19 use()
function NewProfile({ userId }) {
  if (userId) {
    const theme = use(ThemeContext); // 可以在条件中
    return <div className={theme}>...</div>;
  }
  return null;
}
```

**核心差异：**

| | `useContext` | `use()` |
|---|-------------|---------|
| 调用位置 | 必须在组件顶层 | 可以在条件、循环中 |
| 读取 Promise | 不支持 | 支持（Suspense 集成） |
| 依赖关系 | Hook 规则约束 | 无 Hook 规则约束 |

```jsx
// use() 读取 Promise（自动集成 Suspense）
async function fetchUser(id) {
  const res = await fetch(`/api/user/${id}`);
  return res.json();
}

function UserProfile({ userId }) {
  const user = use(fetchUser(userId));
  // use() 会等到 Promise resolve 后继续渲染
  // 等待期间显示最近的 <Suspense> fallback
  return <div>{user.name}</div>;
}
```

---

### Q27: useActionState 和 useFormStatus

**useActionState：** 处理表单提交的状态、pending 状态和错误。

```jsx
import { useActionState } from 'react';

async function submitForm(prevState, formData) {
  const name = formData.get('name');
  if (!name) return { error: '姓名不能为空' };
  await saveToServer(name);
  return { success: true, message: '保存成功' };
}

function MyForm() {
  const [state, formAction, isPending] = useActionState(submitForm, null);

  return (
    <form action={formAction}>
      <input name="name" placeholder="姓名" />
      <button type="submit" disabled={isPending}>
        {isPending ? '提交中...' : '提交'}
      </button>
      {state?.error && <p className="error">{state.error}</p>}
      {state?.success && <p className="success">{state.message}</p>}
    </form>
  );
}
```

**useFormStatus：** 在子组件中读取父级 `<form>` 的提交状态。

```jsx
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending, data, method, action } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? '提交中...' : '提交'}
    </button>
  );
}

function Form() {
  return (
    <form action={submitAction}>
      <input name="email" />
      <SubmitButton />
      {/* SubmitButton 通过 useFormStatus 感知表单提交状态 */}
    </form>
  );
}
```

---

### Q28: useOptimistic 乐观更新

`useOptimistic` 允许在服务器响应前就更新 UI，服务器确认后自动回退或保留。

```jsx
import { useOptimistic } from 'react';

function TodoList({ initialTodos }) {
  const [todos, setTodos] = useState(initialTodos);

  // optimisticTodos: 乐观更新后的列表
  // addOptimistic: 添加乐观项的函数
  const [optimisticTodos, addOptimistic] = useOptimistic(
    todos,
    (state, newTodo) => [...state, { ...newTodo, sending: true }]
  );

  async function handleAdd(formData) {
    const text = formData.get('text');
    // 1. 立即更新 UI
    addOptimistic({ id: 'temp-' + Date.now(), text, done: false });

    // 2. 发送请求
    const savedTodo = await saveTodo(text);

    // 3. 用服务器返回的真实数据更新
    setTodos(prev => [...prev, savedTodo]);
  }

  return (
    <form action={handleAdd}>
      <input name="text" />
      <button>添加</button>
      <ul>
        {optimisticTodos.map(todo => (
          <li key={todo.id}>
            {todo.text} {todo.sending && '(发送中...)'}
          </li>
        ))}
      </ul>
    </form>
  );
}
```

**工作流程：**
1. `addOptimistic()` 立即修改 UI
2. 服务器请求发出
3. 请求成功后用真实数据更新 state，乐观数据被替换
4. 请求失败后乐观数据回退，UI 恢复原状

---

### Q29: React Server Components (RSC) 概述

Server Components 是一种新型组件，**只在服务端运行**，不会发送 JS 代码到客户端。

```jsx
// Server Component（.server.jsx 或 async 函数组件）
// 可以直接访问数据库、文件系统
async function NoteList() {
  const notes = await db.notes.findAll();
  return (
    <ul>
      {notes.map(note => <NoteItem key={note.id} note={note} />)}
    </ul>
  );
}

// Client Component（.client.jsx 或文件顶部 'use client'）
'use client';
function LikeButton() {
  const [liked, setLiked] = useState(false);
  return <button onClick={() => setLiked(!liked)}>{liked ? 'Liked' : 'Like'}</button>;
}
```

**Server Components 的好处：**
- 零客户端 JS 体积
- 直接访问后端资源（数据库、文件系统）
- 自动代码分割
- 减少客户端-服务端的数据瀑布

**客户端仍渲染 Client Components，服务端负责 Server Components。两者可以在同一组件树中混合使用。**

---

## 5. 实战编码篇

### Q30: 实现一个倒计时组件

```jsx
function Countdown({ targetTime }) {
  const calcRemaining = () => {
    const diff = new Date(targetTime).getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [time, setTime] = useState(calcRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calcRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetTime]);

  return (
    <div className="flex gap-4 text-center">
      {Object.entries(time).map(([label, value]) => (
        <div key={label}>
          <div className="text-2xl font-bold">{String(value).padStart(2, '0')}</div>
          <div className="text-sm text-gray-500">{label}</div>
        </div>
      ))}
    </div>
  );
}
```

---

### Q31: 实现一个防抖搜索

```jsx
function SearchBox() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // 自定义防抖 Hook
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetch(`/api/search?q=${debouncedQuery}`)
      .then(res => res.json())
      .then(data => { if (!cancelled) setResults(data); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [debouncedQuery]);

  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="搜索..."
      />
      {loading && <span>搜索中...</span>}
      <ul>
        {results.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

### Q32: 实现一个虚拟列表（高性能长列表）

```jsx
function VirtualList({ items, itemHeight = 50, containerHeight = 600 }) {
  const [scrollTop, setScrollTop] = useState(0);

  const totalHeight = items.length * itemHeight;
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.min(
    items.length - 1,
    Math.floor((scrollTop + containerHeight) / itemHeight)
  );
  const visibleCount = endIndex - startIndex + 1;
  const offsetY = startIndex * itemHeight;

  // 多渲染一些节点用于平滑滚动
  const overscan = 3;
  const displayStart = Math.max(0, startIndex - overscan);
  const displayEnd = Math.min(items.length - 1, endIndex + overscan);
  const displayItems = items.slice(displayStart, displayEnd + 1);
  const displayOffsetY = displayStart * itemHeight;

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  return (
    <div
      style={{ height: containerHeight, overflow: 'auto' }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        <div style={{ position: 'absolute', top: displayOffsetY, width: '100%' }}>
          {displayItems.map((item, i) => (
            <div
              key={displayStart + i}
              style={{ height: itemHeight, lineHeight: `${itemHeight}px` }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 使用
// <VirtualList items={Array.from({ length: 100000 }, (_, i) => `Item ${i}`)} />
```

---

### Q33: 实现一个可拖拽排序列表

```jsx
function DraggableList({ items: initialItems, onReorder }) {
  const [items, setItems] = useState(initialItems);
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  const handleDragStart = (index) => {
    dragItem.current = index;
  };

  const handleDragEnter = (index) => {
    dragOverItem.current = index;
  };

  const handleDragEnd = () => {
    const newItems = [...items];
    const [draggedItem] = newItems.splice(dragItem.current, 1);
    newItems.splice(dragOverItem.current, 0, draggedItem);
    setItems(newItems);
    onReorder?.(newItems);
    dragItem.current = null;
    dragOverItem.current = null;
  };

  return (
    <ul>
      {items.map((item, index) => (
        <li
          key={item.id}
          draggable
          onDragStart={() => handleDragStart(index)}
          onDragEnter={() => handleDragEnter(index)}
          onDragEnd={handleDragEnd}
          onDragOver={(e) => e.preventDefault()}
          className={`p-2 border cursor-move ${
            dragItem.current === index ? 'opacity-50' : ''
          }`}
        >
          {item.text}
        </li>
      ))}
    </ul>
  );
}
```

---

### Q34: 自己实现一个简易的全局状态管理

```jsx
// store.js - 核心实现
function createStore(initialState) {
  let state = initialState;
  const listeners = new Set();

  const getState = () => state;

  const setState = (partial) => {
    const nextState = typeof partial === 'function' ? partial(state) : partial;
    if (nextState !== state) {
      state = { ...state, ...nextState };
      listeners.forEach(listener => listener(state));
    }
  };

  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  return { getState, setState, subscribe };
}

// useStore - React Hook 绑定
function useStore(store, selector = state => state) {
  const selectedRef = useRef(selector(store.getState()));
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  useEffect(() => {
    return store.subscribe((newState) => {
      const nextSelected = selector(newState);
      if (!Object.is(selectedRef.current, nextSelected)) {
        selectedRef.current = nextSelected;
        forceUpdate();
      }
    });
  }, [store, selector]);

  return selectedRef.current;
}

// 使用
const counterStore = createStore({ count: 0 });

function Counter() {
  const count = useStore(counterStore, s => s.count);
  return (
    <button onClick={() => counterStore.setState(s => ({ count: s.count + 1 }))}>
      {count}
    </button>
  );
}
```

---

## 6. 场景设计篇

### Q35: 如何设计一个前端权限控制系统？

```jsx
// 1. 权限配置
const PERMISSIONS = {
  'user:read': '查看用户',
  'user:create': '创建用户',
  'user:edit': '编辑用户',
  'user:delete': '删除用户',
  'report:view': '查看报表',
  'admin:access': '管理后台',
};

// 2. 权限 Context
const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [permissions, setPermissions] = useState(new Set());

  const hasPermission = (perm) => permissions.has(perm);
  const hasAnyPermission = (...perms) => perms.some(p => permissions.has(p));
  const hasAllPermissions = (...perms) => perms.every(p => permissions.has(p));

  const login = async (username, password) => {
    const userData = await api.login(username, password);
    setUser(userData);
    setPermissions(new Set(userData.permissions));
  };

  return (
    <AuthContext.Provider value={{ user, permissions, hasPermission, hasAnyPermission, hasAllPermissions, login }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. 权限守卫组件
function RequirePermission({ permission, fallback = null, children }) {
  const { hasPermission } = useContext(AuthContext);

  if (!hasPermission(permission)) {
    return typeof fallback === 'function' ? fallback() : fallback;
  }
  return children;
}

// 4. 使用示例
function UserManagement() {
  return (
    <div>
      <RequirePermission permission="user:read">
        <UserTable />
      </RequirePermission>
      <RequirePermission permission="user:create">
        <CreateUserButton />
      </RequirePermission>
      <RequirePermission permission="user:delete">
        <DeleteUserButton />
      </RequirePermission>
    </div>
  );
}
```

---

### Q36: 如何设计和实现主题切换（含系统主题检测）？

```jsx
const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // 优先读取 localStorage，其次系统偏好
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  // 监听系统主题变化
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const toggle = useCallback(
    () => setTheme(t => t === 'light' ? 'dark' : 'light'),
    []
  );

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

---

### Q37: 设计一个大表单的架构（100+ 字段）

```jsx
// 策略：字段分组 + 状态隔离 + 脏检查 + 局部验证

// 1. 表单配置（声明式定义字段）
const formConfig = {
  basicInfo: {
    title: '基本信息',
    fields: [
      { name: 'name', label: '姓名', required: true, type: 'text' },
      { name: 'email', label: '邮箱', required: true, type: 'email',
        validate: v => /^[^\s@]+@[^\s@]+$/.test(v) ? null : '邮箱格式错误' },
    ],
  },
  addressInfo: {
    title: '地址信息',
    fields: [
      { name: 'province', label: '省份', type: 'select' },
      { name: 'city', label: '城市', type: 'select' },
      { name: 'detail', label: '详细地址', type: 'textarea' },
    ],
  },
};

// 2. 表单 Section 组件（每个 Section 独立管理自己的状态）
function FormSection({ config, onChange }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});

  const validate = (name, value) => {
    const field = config.fields.find(f => f.name === name);
    if (field?.required && !value) return '此字段必填';
    if (field?.validate) return field.validate(value);
    return null;
  };

  const handleChange = (name, value) => {
    const newValues = { ...values, [name]: value };
    const error = validate(name, value);
    setValues(newValues);
    setErrors(prev => ({ ...prev, [name]: error }));
    onChange?.(newValues);
  };

  return (
    <fieldset>
      <legend>{config.title}</legend>
      {config.fields.map(field => (
        <FormField
          key={field.name}
          {...field}
          value={values[field.name] || ''}
          error={errors[field.name]}
          onChange={v => handleChange(field.name, v)}
        />
      ))}
    </fieldset>
  );
}

// 3. 顶层表单管理器
function MegaForm() {
  const formDataRef = useRef({});
  const [step, setStep] = useState(0);
  const sections = Object.values(formConfig);

  const handleSectionChange = (sectionKey, values) => {
    formDataRef.current[sectionKey] = values;
  };

  const handleSubmit = async () => {
    const allData = Object.assign({}, ...Object.values(formDataRef.current));
    await api.submit(allData);
  };

  return (
    <div>
      {/* 进度指示器 */}
      <ProgressBar current={step} total={sections.length} />

      {/* 当前 Section */}
      <FormSection
        key={step}
        config={sections[step]}
        onChange={(v) => handleSectionChange(step, v)}
      />

      {/* 导航 */}
      <div>
        {step > 0 && <button onClick={() => setStep(s => s - 1)}>上一步</button>}
        {step < sections.length - 1 && <button onClick={() => setStep(s => s + 1)}>下一步</button>}
        {step === sections.length - 1 && <button onClick={handleSubmit}>提交</button>}
      </div>
    </div>
  );
}
```

---

## 快速记忆口诀

1. **组件通信**：父传子用 props，子传父用回调，跨层级用 Context
2. **性能三部曲**：React.memo（组件缓存）+ useMemo（值缓存）+ useCallback（函数缓存）
3. **Hooks 规则**：顶层调用、条件外使用、以 `use` 开头
4. **受控非受控**：value+onChange（受控）、defaultValue+ref（非受控）
5. **副作用清理**：订阅、定时器、请求取消——永远 return 清理函数
6. **key 的忠告**：用唯一 ID，绝不用 index，key 不在子组件读取
7. **Fiber 本质**：可中断的异步渲染，链表结构的虚拟 DOM 树

---

*面试考察点通常从基础知识开始，逐步深入到原理和实战。建议按顺序阅读，对每个概念能用自己的话解释、能写出示例代码，面试就能从容应对。*
