import type { ReactNode } from 'react';
import { Card, Collapse, Divider, Tag, Title } from 'animal-island-ui';
import {
  HomeIcon,
  TaxiIcon,
  TrainIcon,
} from 'naive-icons';
import {
  goTrips,
  returnStops,
  stayFacts,
  taxiRoutes,
  type GoTrip,
  type ReturnStop,
} from '../tripData';

export function TicketFace({
  from,
  depart,
  to,
  arrive,
  duration,
  train,
  departDate,
  compact = false,
  className,
  children,
}: {
  from: string;
  depart: string;
  to: string;
  arrive: string;
  duration: string;
  train?: string;
  departDate?: string;
  compact?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`ticket-face${compact ? ' ticket-face-compact' : ''}${className ? ` ${className}` : ''}`}>
      {(train || departDate) && (
        <div className="ticket-face-head">
          {train && (
          <Tag color="app-yellow" variant="soft" size="medium">
            {train}
          </Tag>
          )}
          {departDate && (
            <time className="ticket-face-date" dateTime={departDate}>
              {departDate}
            </time>
          )}
        </div>
      )}
      <div className="ticket-route">
        <div className="ticket-station">
          <span className="ticket-label">{from}</span>
          <strong>{depart}</strong>
        </div>
        <div className="ticket-rail" aria-label={`耗时 ${duration}`}>
          <span className="ticket-rail-line" />
          <span className="ticket-rail-duration">
            {duration}
          </span>
          <span className="ticket-rail-line" />
        </div>
        <div className="ticket-station ticket-station-right">
          <span className="ticket-label">{to}</span>
          <strong>{arrive}</strong>
        </div>
      </div>
      {children}
    </div>
  );
}

function TransferTicket({ trip }: { trip: GoTrip }) {
  return (
    <Card className="ticket-card ticket-transfer-card">
      <div className="ticket-top">
        <div className="ticket-person">
          <span className={`ticket-initial ticket-initial-${trip.color}`} aria-hidden>
            {trip.initial}
          </span>
          <div>
            <span className="ticket-city">{trip.city}</span>
            <span className="ticket-role">去程 · 12/18 周五</span>
          </div>
        </div>
      </div>

      <div className="ticket-transfer-stack">
        {trip.legs?.[0] && (
          <TicketFace
            from={trip.legs[0].from}
            depart={trip.legs[0].depart}
            to={trip.legs[0].to}
            arrive={trip.legs[0].arrive}
            duration={trip.legs[0].duration}
            train={trip.legs[0].train}
            departDate={trip.legs[0].departDate}
            compact
          />
        )}
        <div className="ticket-transfer-divider" role="note" aria-label="同站换乘 28 分钟">
          <span>同站换乘 28 分钟</span>
        </div>
        {trip.legs?.[1] && (
          <TicketFace
            from={trip.legs[1].from}
            depart={trip.legs[1].depart}
            to={trip.legs[1].to}
            arrive={trip.legs[1].arrive}
            duration={trip.legs[1].duration}
            train={trip.legs[1].train}
            departDate={trip.legs[1].departDate}
            compact
          />
        )}
      </div>

    </Card>
  );
}

function GoTicket({ trip }: { trip: GoTrip }) {
  if (trip.legs?.length) return <TransferTicket trip={trip} />;

  return (
    <Card className="ticket-card">
      <div className="ticket-top">
        <div className="ticket-person">
          <span className={`ticket-initial ticket-initial-${trip.color}`} aria-hidden>
            {trip.initial}
          </span>
          <div>
            <span className="ticket-city">{trip.city}</span>
            <span className="ticket-role">去程 · 12/18 周五</span>
          </div>
        </div>
      </div>

      <TicketFace
        from={trip.from}
        depart={trip.depart}
        to={trip.to}
        arrive={trip.arrive}
        duration={trip.duration}
        train={trip.train}
        departDate={trip.departDate}
      />

    </Card>
  );
}

function ReturnRow({ stop }: { stop: ReturnStop }) {
  return (
    <li className={stop.highlight ? 'is-key' : undefined}>
      <div className="return-station">
        <span className="return-dot" aria-hidden />
        <strong>{stop.station}</strong>
      </div>
      <div className="return-time">
        <span>到 {stop.arrive}</span>
        <span>
          开 <strong>{stop.depart}</strong>
        </span>
      </div>
      <span className="return-who">{stop.who}</span>
    </li>
  );
}

export default function TransportSection() {
  return (
    <section className="section" aria-labelledby="traffic-heading">
      <div className="section-head">
        <h1 id="traffic-heading" className="heading-wrap">
          <Title size="large" color="app-orange" variant="ribbon">
          怎么去怎么回
          </Title>
        </h1>
        <p className="section-lead">
          三座城汇合，高铁 + 打车最省心。去程按自己的时间到珠海站，返程统一坐 G6108，14:00 前到站最稳。
        </p>
      </div>

      <div className="travel-block">
        <div className="sub-head">
          <h3 className="sub-title">
            <span className="sub-icon">
              <TrainIcon size={22} color="currentColor" />
            </span>
            三人去程 · 12/18 周五
          </h3>
          <span className="sub-note">按到达时间排好啦</span>
        </div>
        <div className="ticket-grid">
          {goTrips.map((trip) => (
            <GoTicket key={trip.city} trip={trip} />
          ))}
        </div>
        <p className="inline-tip">
          <TaxiIcon size={18} color="currentColor" />
          <span>
            到站后<strong>统一打车去公寓</strong>：约 25 分钟、¥40 左右。
          </span>
        </p>
      </div>

      <Card className="return-card">
        <div className="return-head">
          <div className="card-heading">
            <span className="heading-icon">
              <TrainIcon size={22} color="currentColor" />
            </span>
            <div>
              <h3>统一返程 · G6108</h3>
              <p>12/20 周日 · 广州南只停 3 分钟</p>
            </div>
          </div>
          <Tag color="app-orange" variant="soft">
            全体 15:39 发车
          </Tag>
        </div>

        <TicketFace
          from="珠海"
          depart="15:39"
          to="韶关"
          arrive="17:30"
          duration="1 小时 51 分"
          train="G6108"
          departDate="12/20 周日"
          className="ticket-face-return"
        >
          <ol className="return-stops">
            {returnStops.map((stop) => (
              <ReturnRow key={stop.station} stop={stop} />
            ))}
          </ol>
        </TicketFace>

        <Divider type="dashed-brown" />
        <Collapse
          className="compact-collapse"
          question="换乘小提醒 · 广州南只停 3 分钟"
          answer={
            <div className="return-note">
              <p>
                T、S 需换乘 <strong>16:39 之后</strong>
                的车（出站换乘预留 ≥20 分钟）。S 往深圳北约 30 分钟；T 往惠州北 / 惠阳的班次请在 12306
                当日确认，出发前再复核一次。<strong>14:00 前到珠海站最稳。</strong>
              </p>
            </div>
          }
        />
      </Card>

      <div className="transport-grid">
        <Card className="taxi-card">
          <div className="card-heading">
            <span className="heading-icon">
              <TaxiIcon size={22} color="currentColor" />
            </span>
            <h3>市内交通 · 全靠打车最省心</h3>
          </div>

          <ul className="taxi-list">
            {taxiRoutes.map((route) => (
              <li className="taxi-row" key={route.route}>
                <span className="taxi-route">{route.route}</span>
                <span className="taxi-distance">{route.distance}</span>
                <Tag
                  size="small"
                  variant="soft"
                  color={route.mode === '打车' ? 'app-yellow' : 'app-blue'}
                  className="taxi-mode"
                >
                  {route.mode}
                </Tag>
                <span className="taxi-time">
                  <strong>{route.time}</strong> · {route.fare}
                </span>
              </li>
            ))}
          </ul>

          <Divider type="dashed-brown" />
          <Collapse
            className="compact-collapse"
            question="备选路线 · 为什么选高铁"
            answer={
              <div className="taxi-notes">
                <p>
                  备选：珠机城际 <strong>珠海站 → 珠海长隆站</strong>
                  约 12 分钟、¥11，站内人行走廊直通海洋王国；但带行李时仍推荐直接打车到公寓门口。
                </p>
                <p>
                  <strong>为什么选高铁：</strong>
                  三城都能直达或一次同站换乘，最稳；自驾到珠海约 2.5–4
                  小时（惠州 / 深圳较近、韶关较远），还要找车位；大巴班次少、耗时久；飞珠海金湾机场后仍需约 45
                  分钟车程，不划算。
                </p>
              </div>
            }
          />
        </Card>

        <Card className="stay-card">
          <div className="stay-intro">
            <span className="stay-icon">
              <HomeIcon size={28} color="currentColor" />
            </span>
            <div>
              <span className="stay-kicker">住两晚的地方</span>
              <h3>小满公寓 · 入住要点</h3>
              <p>彩虹路 2 号，小区对面就是中央汇，吃饭很方便。</p>
            </div>
          </div>

          <dl className="stay-facts">
            {stayFacts.map((fact) => (
              <div className="stay-fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </section>
  );
}
