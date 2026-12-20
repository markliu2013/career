import {
  Button,
  Card,
  Input,
  Logo,
  Tag,
  THEME_MODES,
  breakpoints,
  cx,
  readToken,
  useTheme
} from '../../design-system/index.js'
import './DesignSystemPage.css'

/* ==========================================================================
   数据：与 docs/视觉定位.md 及 tokens/ 一一对应；色值一律通过 readToken 读取，
   不在页面里写死，修改 Token 后本页立即反映真实状态。
   ========================================================================== */

const SECTIONS = [
  { id: 'colors', no: '01', label: '色彩' },
  { id: 'typography', no: '02', label: '字体与排版' },
  { id: 'spacing', no: '03', label: '间距' },
  { id: 'shape', no: '04', label: '圆角 · 阴影 · 动效' },
  { id: 'layout', no: '05', label: '布局与层级' },
  { id: 'buttons', no: '06', label: '按钮' },
  { id: 'forms', no: '07', label: '表单' },
  { id: 'tags', no: '08', label: '标签' },
  { id: 'cards', no: '09', label: '卡片' },
  { id: 'themes', no: '10', label: '主题' }
]

const RAMPS = [
  { key: 'pine', name: 'Pine', label: '常青 · 品牌主色', steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { key: 'stone', name: 'Stone', label: '暖石 · 纸与墨', steps: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { key: 'brass', name: 'Brass', label: '琥珀铜 · 点缀', steps: [50, 100, 200, 300, 400, 500, 600, 700] }
]

const SEMANTIC_COLORS = [
  ['--color-bg-page', '页面背景'],
  ['--color-bg-container', '容器 / 卡片'],
  ['--color-bg-subtle', '浅分区'],
  ['--color-bg-hover', '悬停底'],
  ['--color-border', '普通边框'],
  ['--color-border-strong', '强边框 / 输入框'],
  ['--color-text-primary', '主要文字'],
  ['--color-text-secondary', '次要文字'],
  ['--color-text-tertiary', '三级文字'],
  ['--color-text-disabled', '占位 / 禁用'],
  ['--color-primary', '品牌主色'],
  ['--color-primary-hover', '主色悬停'],
  ['--color-primary-soft', '主色浅底'],
  ['--color-accent', '点缀色'],
  ['--color-accent-text', '点缀色文字'],
  ['--color-accent-soft', '点缀色浅底']
]

const STATUS_COLORS = [
  { tone: 'success', label: 'Success', token: '--color-success', desc: '保存成功、校验通过、已完成' },
  { tone: 'warning', label: 'Warning', token: '--color-warning', desc: '信息缺失、待补充、需确认' },
  { tone: 'danger', label: 'Danger', token: '--color-danger', desc: '删除、失败、不可撤回操作' },
  { tone: 'info', label: 'Info', token: '--color-info', desc: '提示、说明、AI 引用来源' }
]

const CHART_TOKENS = ['--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5', '--chart-6']

const TYPE_SCALE = [
  { cls: 'text-display-lg', sample: '职业资产账本', note: '品牌大字（大屏）' },
  { cls: 'text-display', sample: '把经历存下来。', note: '品牌大字' },
  { cls: 'text-h1', sample: '页面标题', note: '页面标题' },
  { cls: 'text-h2', sample: '模块标题', note: '模块标题' },
  { cls: 'text-h3', sample: '分组标题', note: '分组标题' },
  { cls: 'text-title', sample: '项目经历', note: '卡片标题 / 强调正文' },
  {
    cls: 'text-body-lg',
    sample: '负责核心业务系统的设计与开发，并推动服务拆分与稳定性治理。',
    note: '阅读型正文 / AI 对话正文'
  },
  { cls: 'text-body', sample: '默认界面正文与控件文字。', note: '默认界面正文、控件' },
  { cls: 'text-small', sample: '辅助说明、表单提示文字。', note: '辅助说明、表单提示' },
  { cls: 'text-caption', sample: '标签、时间、眉题', note: '标签、时间、眉题' }
]

const SPACING_STEPS = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16]

const RADII = [
  { token: '--radius-sm', label: 'sm', note: '标签 / 小控件' },
  { token: '--radius-md', label: 'md', note: '按钮 / 输入框' },
  { token: '--radius-lg', label: 'lg', note: '卡片' },
  { token: '--radius-xl', label: 'xl', note: '大容器' },
  { token: '--radius-2xl', label: '2xl', note: '弹窗' },
  { token: '--radius-full', label: 'full', note: '头像 / 圆形' }
]

const SHADOWS = [
  { token: '--shadow-xs', label: 'xs', note: '卡片默认' },
  { token: '--shadow-sm', label: 'sm', note: '卡片悬停 / 轻浮层' },
  { token: '--shadow-md', label: 'md', note: 'Dropdown / Tooltip' },
  { token: '--shadow-lg', label: 'lg', note: 'Modal' },
  { token: '--shadow-xl', label: 'xl', note: '大型浮层' }
]

const MOTION_ROWS = [
  ['--duration-fast', '按钮悬停、控件状态'],
  ['--duration-normal', '浮层展开、主题切换'],
  ['--duration-slow', '复杂过渡'],
  ['--easing-standard', '标准缓动 cubic-bezier(0.2, 0, 0, 1)'],
  ['--easing-enter', '入场'],
  ['--easing-exit', '退场']
]

const LAYOUT_ROWS = [
  ['--layout-sidebar-width', '侧栏宽度（像档案目录）'],
  ['--layout-sidebar-collapsed-width', '侧栏收起宽度'],
  ['--layout-header-height', '顶栏高度（像页眉）'],
  ['--layout-content-max-width', '内容最大宽度'],
  ['--layout-content-padding', '内容页边距'],
  ['--layout-content-padding-lg', '内容页边距（大屏）'],
  ['--layout-reading-width', '长文阅读列宽']
]

const Z_ROWS = [
  ['--z-base', '基础'],
  ['--z-dropdown', '下拉'],
  ['--z-sticky', '吸顶'],
  ['--z-fixed', '固定'],
  ['--z-overlay', '遮罩'],
  ['--z-modal', '弹窗'],
  ['--z-popover', '气泡'],
  ['--z-tooltip', '提示'],
  ['--z-toast', '轻提示']
]

const BUTTON_VARIANTS = [
  { key: 'primary', label: '主操作' },
  { key: 'secondary', label: '次操作' },
  { key: 'danger', label: '危险操作' },
  { key: 'text', label: '文字按钮' }
]

const TAG_TONES = [
  { key: 'neutral', label: '草稿' },
  { key: 'primary', label: '进行中' },
  { key: 'accent', label: '里程碑' },
  { key: 'success', label: '已完成' },
  { key: 'warning', label: '待补充' },
  { key: 'danger', label: '已失效' },
  { key: 'info', label: '有来源' }
]

const MODE_LABELS = { light: '浅色', dark: '深色', system: '系统' }

const THEME_OPTIONS = [
  { key: 'light', name: '浅色 · 纸与墨', desc: '暖纸底、墨色字、常青主按钮。默认工作场景。' },
  { key: 'dark', name: '深色 · 夜读', desc: '暖炭底、松绿降饱和提亮、琥珀保持温度。' },
  { key: 'system', name: '跟随系统', desc: '读取 prefers-color-scheme，并实时响应系统切换。' }
]

/* ==========================================================================
   页面
   ========================================================================== */

export default function DesignSystemPage() {
  const { mode, resolved, setMode } = useTheme()

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="dsx">
      <header className="dsx-topbar">
        <div className="dsx-topbar__inner">
          <a className="dsx-topbar__brand" href="#/" aria-label="返回 Career 首页">
            <Logo size={26} />
            <span className="dsx-topbar__divider" aria-hidden="true" />
            <span className="text-eyebrow">Design System</span>
          </a>
          <div className="dsx-topbar__actions">
            <span className="text-mono dsx-topbar__version">v1 · 2026.12</span>
            <ThemeSwitch mode={mode} onChange={setMode} />
          </div>
        </div>
      </header>

      <section className="dsx-hero">
        <div className="dsx-hero__main">
          <p className="text-eyebrow">Modern Archive / Calm Ledger</p>
          <h1 className="text-display-lg dsx-hero__title">
            现代档案室，
            <br />
            私人职业账本<span className="dsx-dot">。</span>
          </h1>
          <p className="text-body-lg dsx-hero__lead">
            暖纸底、墨色字、常青绿的主按钮、一颗琥珀色的小节点。本页直接读取 web-pc 的真实 Design Token
            与真实组件，是设计系统的可视化验收台：修改 Token，这里立即反映结果。
          </p>
        </div>

        <Card className="dsx-hero__spec" title="系统档案" subtitle="Design System · v1">
          <dl className="dsx-spec">
            <div className="dsx-spec__row">
              <dt>视觉定位</dt>
              <dd>docs/视觉定位.md</dd>
            </div>
            <div className="dsx-spec__row">
              <dt>Token 层级</dt>
              <dd>Primitive → Semantic → Component</dd>
            </div>
            <div className="dsx-spec__row">
              <dt>主题</dt>
              <dd>Light / Dark / System</dd>
            </div>
            <div className="dsx-spec__row">
              <dt>技术栈</dt>
              <dd>Vite + React 19 + 原生 CSS</dd>
            </div>
            <div className="dsx-spec__row">
              <dt>当前生效</dt>
              <dd>{resolved === 'dark' ? '夜读 Dark' : '纸与墨 Light'}</dd>
            </div>
          </dl>
        </Card>
      </section>

      <div className="dsx-layout">
        <aside className="dsx-index" aria-label="章节索引">
          <p className="text-eyebrow dsx-index__title">Index</p>
          <ul className="dsx-index__list" role="list">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <button type="button" className="dsx-index__item" onClick={() => scrollToSection(section.id)}>
                  <span className="dsx-index__no">{section.no}</span>
                  <span>{section.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="dsx-content">
          <ColorSection />
          <TypographySection />
          <SpacingSection />
          <ShapeSection />
          <LayoutSection />
          <ButtonsSection />
          <FormsSection />
          <TagsSection />
          <CardsSection />
          <ThemeSection mode={mode} resolved={resolved} setMode={setMode} />

          <footer className="dsx-footer">
            <span className="text-caption">web-pc/src/design-system · 权威来源 docs/视觉定位.md</span>
            <a className="text-caption" href="#/">
              返回首页
            </a>
          </footer>
        </div>
      </div>
    </div>
  )
}

/* ==========================================================================
   局部组件
   ========================================================================== */

function ThemeSwitch({ mode, onChange }) {
  return (
    <div className="dsx-switch" role="group" aria-label="主题模式">
      {THEME_MODES.map((item) => (
        <button
          key={item}
          type="button"
          className={cx('dsx-switch__item', mode === item && 'is-active')}
          aria-pressed={mode === item}
          onClick={() => onChange(item)}
        >
          {MODE_LABELS[item]}
        </button>
      ))}
    </div>
  )
}

function Section({ id, no, title, lede, children }) {
  return (
    <section id={id} className="dsx-section">
      <header className="dsx-section__head">
        <span className="dsx-section__no">{no}</span>
        <h2 className="text-h2">{title}</h2>
      </header>
      {lede && <p className="text-body dsx-section__lede">{lede}</p>}
      {children}
    </section>
  )
}

function KVRows({ rows }) {
  return (
    <dl className="dsx-kv">
      {rows.map(([token, note]) => (
        <div className="dsx-kv__row" key={token}>
          <dt>
            <span className="text-mono dsx-kv__name">{token}</span>
            <span className="text-caption dsx-kv__note">{note}</span>
          </dt>
          <dd className="text-mono">{readToken(token)}</dd>
        </div>
      ))}
    </dl>
  )
}

/* ---------- 01 色彩 ---------- */

function ColorSection() {
  return (
    <Section
      id="colors"
      no="01"
      title="色彩"
      lede="配比：中性色 ≈ 70%，品牌松绿 ≈ 20%，琥珀铜 ≤ 5%，语义色 ≤ 5%（仅状态）。三层结构：Primitive 色阶 → Semantic 语义 → Component 组件；组件只引用语义 Token，不直接引用色阶。"
    >
      <div className="dsx-trio">
        <div className="dsx-trio__card dsx-trio__card--pine">
          <span className="dsx-trio__role">Primary · 常青</span>
          <div>
            <p className="dsx-trio__name">Pine 600</p>
            <p className="dsx-trio__hex">{readToken('--pine-600')}</p>
          </div>
        </div>
        <div className="dsx-trio__card dsx-trio__card--stone">
          <span className="dsx-trio__role">Neutral · 暖石</span>
          <div>
            <p className="dsx-trio__name">Stone 50</p>
            <p className="dsx-trio__hex">{readToken('--stone-50')}</p>
          </div>
        </div>
        <div className="dsx-trio__card dsx-trio__card--brass">
          <span className="dsx-trio__role">Accent · 琥珀铜</span>
          <div>
            <p className="dsx-trio__name">Brass 500</p>
            <p className="dsx-trio__hex">{readToken('--brass-500')}</p>
          </div>
        </div>
      </div>

      <h3 className="text-eyebrow dsx-subhead">Primitive · 原始色阶</h3>
      <div className="dsx-ramps">
        {RAMPS.map((ramp) => (
          <div className="dsx-ramp" key={ramp.key}>
            <div className="dsx-ramp__head">
              <span className="dsx-ramp__name">{ramp.name}</span>
              <span className="text-caption dsx-ramp__label">{ramp.label}</span>
            </div>
            <div
              className="dsx-ramp__cells"
              style={{ gridTemplateColumns: `repeat(${ramp.steps.length}, minmax(0, 1fr))` }}
            >
              {ramp.steps.map((step) => {
                const token = `--${ramp.key}-${step}`
                return (
                  <div className="dsx-ramp__cell" key={step}>
                    <div className="dsx-ramp__chip" style={{ background: `var(${token})` }} />
                    <span className="dsx-ramp__step">{step}</span>
                    <span className="dsx-ramp__hex">{readToken(token)}</span>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-eyebrow dsx-subhead">Semantic · 语义色（随主题切换）</h3>
      <ul className="dsx-semantic" role="list">
        {SEMANTIC_COLORS.map(([token, label]) => (
          <li className="dsx-semantic__item" key={token}>
            <span className="dsx-semantic__swatch" style={{ background: `var(${token})` }} />
            <span className="dsx-semantic__meta">
              <span className="dsx-semantic__label">{label}</span>
              <span className="text-mono dsx-semantic__token">{token}</span>
            </span>
            <span className="text-mono dsx-semantic__value">{readToken(token)}</span>
          </li>
        ))}
      </ul>

      <h3 className="text-eyebrow dsx-subhead">Status · 语义状态色（仅用于状态，且必须配图标或文字）</h3>
      <div className="dsx-status">
        {STATUS_COLORS.map((item) => (
          <div className="dsx-status__item" key={item.tone}>
            <Tag tone={item.tone} dot>
              {item.label}
            </Tag>
            <span className="text-small dsx-status__desc">{item.desc}</span>
            <span className="text-mono dsx-status__value">{readToken(item.token)}</span>
          </div>
        ))}
      </div>

      <h3 className="text-eyebrow dsx-subhead">Data Viz · 图表色序（细线、直接标注、无渐变）</h3>
      <div className="dsx-chart">
        {CHART_TOKENS.map((token) => (
          <div className="dsx-chart__item" key={token}>
            <span className="dsx-chart__bar" style={{ background: `var(${token})` }} />
            <span className="text-mono dsx-chart__name">{token.replace('--chart-', '0')}</span>
            <span className="text-mono dsx-chart__hex">{readToken(token)}</span>
          </div>
        ))}
      </div>

      <div className="dsx-ratio">
        <div className="dsx-ratio__bar">
          <span style={{ width: '70%', background: 'var(--stone-200)' }} />
          <span style={{ width: '20%', background: 'var(--pine-600)' }} />
          <span style={{ width: '5%', background: 'var(--brass-500)' }} />
          <span style={{ width: '5%', background: 'var(--color-info)' }} />
        </div>
        <div className="dsx-ratio__legend">
          <span>
            <i style={{ background: 'var(--stone-200)' }} />
            中性色 70%
          </span>
          <span>
            <i style={{ background: 'var(--pine-600)' }} />
            品牌松绿 20%
          </span>
          <span>
            <i style={{ background: 'var(--brass-500)' }} />
            琥珀铜 ≤ 5%
          </span>
          <span>
            <i style={{ background: 'var(--color-info)' }} />
            语义色 ≤ 5%
          </span>
        </div>
      </div>
    </Section>
  )
}

/* ---------- 02 字体与排版 ---------- */

function TypographySection() {
  return (
    <Section
      id="typography"
      no="02"
      title="字体与排版"
      lede="三种字体角色：衬线只用于品牌大字，界面用黑体，日期、数字与编号用等宽。全部使用 Web Safe Fonts（系统预装字体），不加载任何 Web Font；拉丁取 Arial / Helvetica、Georgia、Consolas / Courier New，中文回退到苹方 / 微软雅黑 / 文泉驿。字重只用 400 / 500 / 600，中文不使用斜体。"
    >
      <div className="dsx-fonts">
        <div className="dsx-fonts__card">
          <p className="text-eyebrow">Serif · 展示衬线</p>
          <p className="font-serif dsx-fonts__specimen">职业资产账本</p>
          <p className="text-caption dsx-fonts__stack">Georgia / Times New Roman / Songti SC / SimSun</p>
          <p className="text-small dsx-fonts__use">落地页主标题、登录页品牌字、报告封面、空状态金句；每屏最多一处。</p>
        </div>
        <div className="dsx-fonts__card">
          <p className="text-eyebrow">Sans · 界面黑体</p>
          <p className="dsx-fonts__specimen dsx-fonts__specimen--sans">把经历存下来 Aa 2024</p>
          <p className="text-caption dsx-fonts__stack">Arial / Helvetica / PingFang SC / Microsoft YaHei / WenQuanYi Micro Hei</p>
          <p className="text-small dsx-fonts__use">导航、正文、表单、表格、按钮、标签。</p>
        </div>
        <div className="dsx-fonts__card">
          <p className="text-eyebrow">Mono · 数据等宽</p>
          <p className="text-mono dsx-fonts__specimen dsx-fonts__specimen--mono">2021.03 — 2024.06</p>
          <p className="text-caption dsx-fonts__stack">Consolas / Courier New / Liberation Mono</p>
          <p className="text-small dsx-fonts__use">日期与时间、指标数字、编号、时间轴节点、代码。</p>
        </div>
      </div>

      <div className="dsx-scale">
        {TYPE_SCALE.map((item) => {
          const key = item.cls.replace('text-', '')
          return (
            <div className="dsx-scale__row" key={item.cls}>
              <div className="dsx-scale__sample">
                <p className={item.cls}>{item.sample}</p>
              </div>
              <div className="dsx-scale__meta">
                <span className="text-mono dsx-scale__name">{key}</span>
                <span className="text-mono dsx-scale__value">
                  {readToken(`--font-size-${key}`)} / {readToken(`--line-height-${key}`)}
                </span>
                <span className="text-caption dsx-scale__note">{item.note}</span>
              </div>
            </div>
          )
        })}
      </div>

      <h3 className="text-eyebrow dsx-subhead">Weights · 字重</h3>
      <div className="dsx-weights">
        <p style={{ fontWeight: 'var(--font-weight-regular)' }}>400 Regular · 记录</p>
        <p style={{ fontWeight: 'var(--font-weight-medium)' }}>500 Medium · 操作</p>
        <p style={{ fontWeight: 'var(--font-weight-semibold)' }}>600 Semibold · 标题</p>
      </div>
    </Section>
  )
}

/* ---------- 03 间距 ---------- */

function SpacingSection() {
  return (
    <Section
      id="spacing"
      no="03"
      title="间距"
      lede="4px 基数。间距变量不是要求每个元素都必须使用这些值，而是提供一套统一的选择范围，避免出现 13px、17px、23px 这类没有设计依据的间距。"
    >
      <ul className="dsx-spacing" role="list">
        {SPACING_STEPS.map((step) => {
          const token = `--spacing-${step}`
          return (
            <li className="dsx-spacing__row" key={step}>
              <span className="text-mono dsx-spacing__name">spacing-{step}</span>
              <span className="dsx-spacing__track">
                <span className="dsx-spacing__bar" style={{ width: `var(${token})` }} />
              </span>
              <span className="text-mono dsx-spacing__value">{readToken(token)}</span>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

/* ---------- 04 圆角 · 阴影 · 动效 ---------- */

function ShapeSection() {
  return (
    <Section
      id="shape"
      no="04"
      title="圆角 · 阴影 · 动效"
      lede="适度圆润、拒绝糖果化；阴影用暖墨色而非冷黑，普通卡片以 1px 边框为主；动效短、稳、服务反馈，120–240ms。"
    >
      <h3 className="text-eyebrow dsx-subhead">Radius · 圆角</h3>
      <div className="dsx-radius">
        {RADII.map((item) => (
          <div className="dsx-radius__item" key={item.token}>
            <div className="dsx-radius__box" style={{ borderRadius: `var(${item.token})` }} />
            <span className="text-mono dsx-radius__name">{item.label}</span>
            <span className="text-mono dsx-radius__value">{readToken(item.token)}</span>
            <span className="text-caption dsx-radius__note">{item.note}</span>
          </div>
        ))}
      </div>

      <h3 className="text-eyebrow dsx-subhead">Shadow · 阴影</h3>
      <div className="dsx-shadows">
        {SHADOWS.map((item) => (
          <div className="dsx-shadows__item" key={item.token}>
            <div className="dsx-shadows__box" style={{ boxShadow: `var(${item.token})` }} />
            <span className="text-mono dsx-shadows__name">{item.label}</span>
            <span className="text-caption dsx-shadows__note">{item.note}</span>
          </div>
        ))}
      </div>

      <h3 className="text-eyebrow dsx-subhead">Motion · 动效</h3>
      <KVRows rows={MOTION_ROWS} />
    </Section>
  )
}

/* ---------- 05 布局与层级 ---------- */

function LayoutSection() {
  return (
    <Section
      id="layout"
      no="05"
      title="布局与层级"
      lede="侧栏 240 / 收起 64，顶栏 56，内容最大 1440；详情页用编辑式分栏：主栏放内容与对话，侧栏放来源与事实。断点在 CSS 媒体查询中直接写数值，JS 侧用 breakpoints / mq()。"
    >
      <div className="dsx-columns">
        <div>
          <h3 className="text-eyebrow dsx-subhead">Layout · 布局</h3>
          <KVRows rows={LAYOUT_ROWS} />
        </div>
        <div>
          <h3 className="text-eyebrow dsx-subhead">Z-index · 层级</h3>
          <KVRows rows={Z_ROWS} />
        </div>
      </div>

      <h3 className="text-eyebrow dsx-subhead">Breakpoints · 断点</h3>
      <div className="dsx-chips">
        {Object.entries(breakpoints).map(([key, value]) => (
          <span className="dsx-chip text-mono" key={key}>
            {key} · {value}px
          </span>
        ))}
      </div>
    </Section>
  )
}

/* ---------- 06 按钮 ---------- */

function ButtonsSection() {
  return (
    <Section
      id="buttons"
      no="06"
      title="按钮"
      lede="一屏只允许一个实心主按钮。高度 28 / 36 / 44，圆角 radius-md，字重 500；状态覆盖 default / hover / active / focus-visible / disabled / loading。"
    >
      <div className="dsx-matrix">
        {BUTTON_VARIANTS.map((variant) => (
          <div className="dsx-matrix__row" key={variant.key}>
            <span className="text-mono dsx-matrix__label">{variant.key}</span>
            <div className="dsx-matrix__cells">
              <Button variant={variant.key} size="sm">
                小号
              </Button>
              <Button variant={variant.key} size="md">
                中号按钮
              </Button>
              <Button variant={variant.key} size="lg">
                大号按钮
              </Button>
              <Button variant={variant.key} size="md" disabled>
                禁用
              </Button>
              <Button variant={variant.key} size="md" loading>
                保存中
              </Button>
            </div>
          </div>
        ))}
      </div>
      <p className="text-caption dsx-note">
        悬停、按下与键盘聚焦状态可直接在按钮上体验；按 Tab 键聚焦可查看 focus ring。
      </p>
    </Section>
  )
}

/* ---------- 07 表单 ---------- */

function FormsSection() {
  return (
    <Section
      id="forms"
      no="07"
      title="表单"
      lede="输入框高度 28 / 36 / 44，圆角 radius-md；默认边框用强边框，聚焦时切主色并加 3px 柔光环；错误态同时用边框与文字表达——颜色不能是唯一的信息载体。"
    >
      <div className="dsx-forms">
        <Input label="项目名称" placeholder="例如：职业资产管理系统" hint="用一句话说明这个项目解决什么问题。" />
        <Input label="担任角色" placeholder="例如：后端负责人" />
        <Input label="项目链接" defaultValue="https://example.com" error="链接格式不正确，请以 https:// 开头。" />
        <Input label="归档编号" placeholder="禁用状态" disabled />
      </div>

      <div className="dsx-demo">
        <Card title="新增项目经历" subtitle="演示组件组合，不是真实提交表单">
          <form className="dsx-form" onSubmit={(event) => event.preventDefault()}>
            <Input label="项目名称" placeholder="请输入项目名称" />
            <Input label="时间" placeholder="2022.05 — 2024.06" hint="格式：YYYY.MM — YYYY.MM" />
            <div className="dsx-form__actions">
              <Button type="submit">保存</Button>
              <Button variant="secondary">取消</Button>
              <Button variant="text">稍后再说</Button>
            </div>
          </form>
        </Card>
      </div>
    </Section>
  )
}

/* ---------- 08 标签 ---------- */

function TagsSection() {
  return (
    <Section
      id="tags"
      no="08"
      title="标签"
      lede="圆角 radius-sm，不使用胶囊化圆角；语义色只表达状态，不用于装饰；dot 用于状态点或来源追溯点。"
    >
      <div className="dsx-tags">
        {TAG_TONES.map((tone) => (
          <div className="dsx-tags__row" key={tone.key}>
            <span className="text-mono dsx-tags__label">{tone.key}</span>
            <div className="dsx-tags__cells">
              <Tag tone={tone.key}>{tone.label}</Tag>
              <Tag tone={tone.key} dot>
                {tone.label}
              </Tag>
              <Tag tone={tone.key} size="sm">
                {tone.label}
              </Tag>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ---------- 09 卡片 ---------- */

function CardsSection() {
  return (
    <Section
      id="cards"
      no="09"
      title="卡片"
      lede="边框为主、阴影极轻；卡片标题 16/24 Semibold，副标题用三级文字。卡片只负责容器与层级，不承载业务逻辑。"
    >
      <div className="dsx-cards">
        <Card
          title="项目经历"
          subtitle="2022.05 — 2024.06 · 后端负责人"
          extra={
            <Tag tone="accent" dot>
              里程碑
            </Tag>
          }
          footer={
            <Button variant="text" size="sm">
              查看来源
            </Button>
          }
        >
          <p className="text-body dsx-cards__text">
            负责核心业务系统的设计与开发，推动服务拆分与稳定性治理，接口平均响应从 480ms 降到 120ms。
          </p>
          <div className="dsx-cards__tags">
            <Tag>Java</Tag>
            <Tag>Spring Boot</Tag>
            <Tag>稳定性治理</Tag>
          </div>
        </Card>

        <Card padding="sm">
          <p className="text-eyebrow">Source · 来源追溯</p>
          <p className="text-body dsx-cards__quote">
            「基于你提供的 2024 年绩效复盘整理，可随时修改或撤回。」
          </p>
          <p className="dsx-source">
            <span className="dsx-source__dot" aria-hidden="true" />
            <span className="text-caption">来源：2024 年绩效复盘</span>
            <span className="text-caption">·</span>
            <a className="text-caption" href="#/design-system">
              查看原文
            </a>
          </p>
        </Card>
      </div>
    </Section>
  )
}

/* ---------- 10 主题 ---------- */

function ThemeSection({ mode, resolved, setMode }) {
  return (
    <Section
      id="themes"
      no="10"
      title="主题"
      lede={`组件只引用语义 Token，Light / Dark / System 三模式共用同一套组件。当前模式：${MODE_LABELS[mode]}，实际生效：${
        resolved === 'dark' ? '夜读 Dark' : '纸与墨 Light'
      }。下方两块预览面板用 data-theme 强制指定主题，展示同一组组件在两种主题下的样子。`}
    >
      <div className="dsx-modes">
        {THEME_OPTIONS.map((option) => (
          <button
            key={option.key}
            type="button"
            className={cx('dsx-mode', mode === option.key && 'is-active')}
            aria-pressed={mode === option.key}
            onClick={() => setMode(option.key)}
          >
            <span className="dsx-mode__head">
              <span className="text-title">{option.name}</span>
              {mode === option.key && (
                <Tag tone="primary" size="sm">
                  当前
                </Tag>
              )}
            </span>
            <span className="text-small dsx-mode__desc">{option.desc}</span>
          </button>
        ))}
      </div>

      <div className="dsx-previews">
        <ThemePreview theme="light" title="Light · 纸与墨" />
        <ThemePreview theme="dark" title="Dark · 夜读" />
      </div>
    </Section>
  )
}

function ThemePreview({ theme, title }) {
  return (
    <div className="dsx-preview" data-theme={theme}>
      <div className="dsx-preview__head">
        <span className="text-eyebrow">{title}</span>
        <Tag tone="accent" dot size="sm">
          里程碑
        </Tag>
      </div>
      <Card
        padding="sm"
        title="项目经历"
        subtitle="2022.05 — 2024.06"
        extra={
          <Tag tone="primary" size="sm">
            已归档
          </Tag>
        }
      >
        <p className="text-small dsx-preview__text">负责核心业务系统的设计与开发。</p>
        <div className="dsx-preview__field">
          <Input label="项目名称" size="sm" defaultValue="职业资产管理系统" />
        </div>
        <div className="dsx-preview__actions">
          <Button size="sm">保存</Button>
          <Button size="sm" variant="secondary">
            取消
          </Button>
        </div>
      </Card>
    </div>
  )
}
