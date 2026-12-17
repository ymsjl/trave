import { useEffect, useState } from 'react';
import type { ComponentType, MouseEvent } from 'react';
import { Button, Footer } from 'animal-island-ui';
import { ArrowRightIcon, ChevronLeftIcon, LeafIcon } from 'naive-icons';
import HomePage from './components/HomePage';
import TripSection from './components/TripSection';
import TransportSection from './components/TransportSection';
import PlanBSection from './components/PlanBSection';

type RoutePath = '/' | '/plan' | '/traffic' | '/planb';
type SubRoute = Exclude<RoutePath, '/'>;

const ROUTE_PATHS: RoutePath[] = ['/', '/plan', '/traffic', '/planb'];

const NAV_ITEMS: Array<{ path: RoutePath; label: string }> = [
  { path: '/', label: '目录' },
  { path: '/plan', label: '行程' },
  { path: '/traffic', label: '交通' },
  { path: '/planb', label: '备用' },
];

const PAGE_TITLES: Record<RoutePath, string> = {
  '/': '去海边，慢慢玩三天 · 珠海长隆小旅行',
  '/plan': '三天行程 · 珠海长隆小旅行',
  '/traffic': '交通与住宿 · 珠海长隆小旅行',
  '/planb': 'Plan B 备用锦囊 · 珠海长隆小旅行',
};

const PAGE_COMPONENTS: Record<SubRoute, ComponentType> = {
  '/plan': TripSection,
  '/traffic': TransportSection,
  '/planb': PlanBSection,
};

const NEXT_PAGES: Record<SubRoute, { href: string; prefix: string; label: string }> = {
  '/plan': { href: '#/traffic', prefix: '下一站', label: '交通与住宿' },
  '/traffic': { href: '#/planb', prefix: '下一站', label: 'Plan B 备用锦囊' },
  '/planb': { href: '#/', prefix: '读完啦', label: '回到目录' },
};

function readRoute(): RoutePath {
  const path = window.location.hash.replace(/^#/, '').split('?')[0];
  return ROUTE_PATHS.includes(path as RoutePath) ? (path as RoutePath) : '/';
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(readRoute);

  useEffect(() => {
    const syncRoute = () => setRoute(readRoute());
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [route]);

  const navigate = (path: RoutePath) => {
    if (route === path) {
      window.scrollTo({ top: 0, left: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      return;
    }
    window.location.hash = path;
  };

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (route === '/') {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  };

  const skipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const main = document.getElementById('page-content');
    main?.focus({ preventScroll: true });
    main?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  const SubPage = route === '/' ? null : PAGE_COMPONENTS[route];
  const nextPage = route === '/' ? null : NEXT_PAGES[route];

  return (
    <div className="app">
      <a className="skip-link" href="#page-content" onClick={skipToContent}>
        跳到正文
      </a>

      <header className="topbar">
        <div className="topbar-in">
          <a
            className="brand"
            href="#/"
            aria-label="回到首页目录"
            onClick={handleBrandClick}
          >
            <span className="brand-mark">
              <LeafIcon size={20} color="currentColor" />
            </span>
            <span className="brand-copy">
              <strong>去海边慢慢玩</strong>
              <small>珠海长隆 · 12.18—12.20</small>
            </span>
          </a>

          <nav className="nav" aria-label="页面导航">
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.path}
                type={route === item.path ? 'primary' : 'text'}
                size="small"
                onClick={() => navigate(item.path)}
                aria-current={route === item.path ? 'page' : undefined}
              >
                {item.label}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <main id="page-content" tabIndex={-1}>
        {SubPage && nextPage ? (
          <div className="page-main">
            <a className="back-link" href="#/">
              <ChevronLeftIcon size={16} color="currentColor" />
              <span>返回目录</span>
            </a>

            <SubPage />

            <div className="page-next">
              <a className="page-next-link" href={nextPage.href}>
                <span className="page-next-prefix">{nextPage.prefix}</span>
                <strong>{nextPage.label}</strong>
                <ArrowRightIcon size={16} color="currentColor" />
              </a>
            </div>
          </div>
        ) : (
          <HomePage />
        )}
      </main>

      <div className="page-footer">
        <div className="footer-in">
          <div className="footer-brand">
            <LeafIcon size={18} color="currentColor" />
            <span>行策 · 珠海长隆 3 日</span>
          </div>
          <p>
            三天两晚 · 惠州 / 韶关 / 深圳三城汇合 ｜ 信息截至 2026-12-15，实时票价与余票以官方下单页为准。
          </p>
          <p>
            来源：长隆旅游官网、12306 车次库、携程 / 大众点评 / 去哪儿公开页 ｜
            需在出发前复核的项目已在文中标注。
          </p>
          <div className="footer-bar">
            <Footer year={2026} text="慢慢游 · 珠海长隆三日小旅行" />
          </div>
        </div>
      </div>
    </div>
  );
}
