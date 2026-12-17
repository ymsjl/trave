import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Card, Collapse, Drawer, Image, Modal, Select, Tabs, Tag, Title } from 'animal-island-ui';
import {
  ArrowRightIcon,
  CameraIcon,
  ChevronUpIcon,
  ClockIcon,
  CloudIcon,
  MapIcon,
} from 'naive-icons';
import {
  photoStamps,
  tripDays,
  goTrips,
  returnStops,
  type DayId,
  type TripDay,
  type TripEvent,
  type TripIcon,
} from '../tripData';
import { AreaRouteMap, ParkRouteMap } from './illustrations';
import { TicketFace } from './TransportSection';

function Glyph({ icon: Icon, size = 20 }: { icon: TripIcon; size?: number }) {
  return <Icon size={size} color="currentColor" />;
}

type EventTone = 'transport' | 'stay' | 'meal' | 'attraction' | 'rest' | 'choice';

function getEventVisual(title: string): { tone: EventTone; label: string } {
  if (/发车|返程|换乘/.test(title)) return { tone: 'transport', label: '返程 / 返程车次' };
  if (/出发|到珠海站|打车|交通/.test(title)) return { tone: 'transport', label: '交通 / 到站' };
  if (/入住|退房|收拾|回公寓/.test(title)) return { tone: 'stay', label: '入住 / 休整' };
  if (/早餐|午餐|晚餐|火锅|餐厅|饭/.test(title)) return { tone: 'meal', label: '用餐' };
  if (/起床|休息|睡/.test(title)) return { tone: 'rest', label: '休息' };
  if (/二选一|自由挑/.test(title)) return { tone: 'choice', label: '自由选择' };
  return { tone: 'attraction', label: '景点 / 活动' };
}

function getTransportTicket(event: TripEvent, dayId: string) {
  if (dayId === 'd1' && event.time === '13:27') {
    const trip = goTrips[0];
    return (
      <TicketFace
        from={trip.from}
        depart={trip.depart}
        to={trip.to}
        arrive={trip.arrive}
        duration={trip.duration}
        train={trip.train}
        departDate={trip.departDate}
      />
    );
  }

  if (dayId === 'd1' && event.time === '16:31') {
    return (
      <div className="transport-ticket-popup-transfer">
        <TicketFace
          from="惠州北"
          depart="13:36"
          to="深圳北"
          arrive="14:11"
          duration="35 分"
          train="D7355"
          departDate="12/18 周五"
          compact
        />
        <div className="ticket-transfer-divider" role="note" aria-label="同站换乘 28 分钟">
          <span>同站换乘 28 分钟</span>
        </div>
        <TicketFace
          from="深圳北"
          depart="14:39"
          to="珠海站"
          arrive="16:31"
          duration="1 小时 52 分"
          train="G6338"
          departDate="12/18 周五"
          compact
        />
      </div>
    );
  }

  if (dayId === 'd1' && event.time === '20:14') {
    const trip = goTrips[2];
    return (
      <TicketFace
        from={trip.from}
        depart={trip.depart}
        to={trip.to}
        arrive={trip.arrive}
        duration={trip.duration}
        train={trip.train}
        departDate={trip.departDate}
      />
    );
  }

  if (dayId === 'd2' && event.time === '09:35') {
    return (
      <TicketFace
        from="公寓"
        depart="09:35"
        to="海洋王国"
        arrive="09:45"
        duration="10 分钟"
        train="打车"
        departDate="12/19 周六"
      />
    );
  }

  if (dayId === 'd2' && event.time === '20:30') {
    return (
      <TicketFace
        from="海洋王国"
        depart="20:30"
        to="公寓"
        arrive="20:40"
        duration="10 分钟"
        train="打车"
        departDate="12/19 周六"
      />
    );
  }

  if (dayId === 'd3' && event.time === '13:30') {
    return (
      <TicketFace
        from="公寓"
        depart="13:30"
        to="珠海站"
        arrive="13:55"
        duration="25 分钟"
        train="打车"
        departDate="12/20 周日"
      />
    );
  }

  if (dayId === 'd3' && event.time === '15:39') {
    return (
      <div className="transport-ticket-popup-return">
        <TicketFace
          from="珠海"
          depart="15:39"
          to="韶关"
          arrive="17:30"
          duration="1 小时 51 分"
          train="G6108"
          departDate="12/20 周日"
          className="ticket-face-return"
        />
        <ol className="return-stops">
          {returnStops.map((stop) => (
            <li key={stop.station} className={stop.highlight ? 'is-key' : undefined}>
              <div className="return-station">
                <span className="return-dot" aria-hidden />
                <strong>{stop.station}</strong>
              </div>
              <div className="return-time">
                <span>到 {stop.arrive}</span>
                <span>开 <strong>{stop.depart}</strong></span>
              </div>
              <span className="return-who">{stop.who}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return null;
}

function EventDetail({ event }: { event: TripEvent }) {
  const [selected, setSelected] = useState(
    event.defaultOption ?? event.options?.[0]?.key ?? '',
  );

  if (!event.options?.length) {
    return <p>{event.detail}</p>;
  }

  const selectedOption = event.options.find((option) => option.key === selected) ?? event.options[0];
  const choiceId = `event-choice-${event.time}-${event.title}`;

  return (
    <div className="event-choice">
      <label className="event-choice-label" id={choiceId}>
        选择一项
      </label>
      <Select
        className="event-choice-select"
        aria-label={`${event.title}选项`}
        aria-labelledby={choiceId}
        value={selected}
        onChange={setSelected}
        options={event.options.map((option) => ({ key: option.key, label: option.label }))}
        variant="default"
      />
      <p className="event-choice-detail">
        <strong>{selectedOption.label}</strong>：{selectedOption.detail}
      </p>
    </div>
  );
}

function EventCapsuleChain({ events }: { events: TripEvent[] }) {
  const chainRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const chain = chainRef.current;
    if (!chain) return;

    const updateRowEnds = () => {
      const capsules = Array.from(chain.querySelectorAll<HTMLElement>('.timeline-group-capsule'));
      capsules.forEach((capsule, index) => {
        const next = capsules[index + 1];
        const isRowEnd = !next
          ? true
          : next.getBoundingClientRect().top > capsule.getBoundingClientRect().top + 2;
        capsule.classList.toggle('timeline-group-capsule-row-end', isRowEnd);
      });
    };
    updateRowEnds();
    const frame = window.requestAnimationFrame(updateRowEnds);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateRowEnds);
    if (observer) observer.observe(chain);
    window.addEventListener('resize', updateRowEnds);
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('resize', updateRowEnds);
    };
  }, [events]);
  return (
    <div className="timeline-group-capsules" ref={chainRef} aria-label="本组连续事件标题">
      {events.map((event, index) => (
        <span className="timeline-group-capsule" key={`${event.time}-${event.title}-${index}`}>
          {event.title}
        </span>
      ))}
    </div>
  );
}
function TimelineEventRow({
  event,
  dayId,
  index,
  groupControl,
  onToggleGroup,
  controlsId,
  onOpenTicket,
}: {
  event: TripEvent;
  dayId: string;
  index: number;
  groupControl?: 'start' | 'end';
  onToggleGroup?: () => void;
  controlsId?: string;
  onOpenTicket?: (event: TripEvent, trigger: HTMLButtonElement) => void;
}) {
  const visual = getEventVisual(event.title);

  return (
    <li
      className={`timeline-row timeline-row-${visual.tone}`}
      key={`${dayId}-${event.time}-${index}`}
    >
      <div className="timeline-time">
        <ClockIcon size={14} color="currentColor" />
        <time>{event.time}</time>
      </div>
      {groupControl ? (
        <button
          type="button"
          className={`timeline-axis-arrow timeline-group-edge-arrow timeline-group-edge-arrow-${groupControl}`}
          aria-expanded="true"
          aria-controls={controlsId}
          aria-label={groupControl === 'start' ? '收起连续事件，回到首个事件上方箭头' : '收起连续事件，回到末个事件下方箭头'}
          onClick={onToggleGroup}
        >
          <ChevronUpIcon size={13} color="currentColor" />
        </button>
      ) : (
        <span
          className={`timeline-dot timeline-dot-${visual.tone}`}
          aria-hidden="true"
        />
      )}
      <div className={`timeline-content timeline-content-${visual.tone}${event.action ? ' timeline-content-action' : ''}`}>
        <div className="timeline-content-main">
          <div className="timeline-title">
            <span className={`timeline-category timeline-category-${visual.tone}`}>
              {visual.label}
            </span>
            <h4>{event.title}</h4>
          </div>
          {!event.action && <EventDetail event={event} />}
        </div>
        {event.action && (
          <button
            type="button"
            className="timeline-action-link"
            aria-label={event.action.label}
            onClick={(choiceEvent) => onOpenTicket?.(event, choiceEvent.currentTarget)}
          >
            <ArrowRightIcon size={18} color="currentColor" />
          </button>
        )}
      </div>
    </li>
  );
}

function GroupEventsList({
  group,
  groupEvents,
  dayId,
  controlsId,
  onToggleGroup,
  onOpenTicket,
}: {
  group: import('../tripData').TripEventGroup;
  groupEvents: TripEvent[];
  dayId: string;
  controlsId: string;
  onToggleGroup: () => void;
  onOpenTicket: (event: TripEvent, trigger: HTMLButtonElement) => void;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const updateLineEdges = () => {
      const startArrow = list.querySelector<HTMLElement>('.timeline-group-edge-arrow-start');
      const endArrow = list.querySelector<HTMLElement>('.timeline-group-edge-arrow-end');
      if (!startArrow || !endArrow) return;

      const listRect = list.getBoundingClientRect();
      const startRect = startArrow.getBoundingClientRect();
      const endRect = endArrow.getBoundingClientRect();
      list.style.setProperty('--timeline-group-line-top', `${Math.max(0, startRect.bottom - listRect.top)}px`);
      list.style.setProperty('--timeline-group-line-bottom', `${Math.max(0, listRect.bottom - endRect.top)}px`);
    };

    updateLineEdges();
    const frame = window.requestAnimationFrame(updateLineEdges);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateLineEdges);
    if (observer) {
      observer.observe(list);
      list.querySelectorAll('.timeline-row').forEach((row) => observer.observe(row));
    }
    window.addEventListener('resize', updateLineEdges);

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('resize', updateLineEdges);
    };
  }, [groupEvents]);

  return (
    <ol
      ref={listRef}
      id={controlsId}
      className="timeline-group-events"
      aria-label={`${group.title}内部事件`}
    >
      {groupEvents.map((item, groupIndex) => (
        <TimelineEventRow
          key={`${dayId}-${group.id}-${item.time}-${groupIndex}`}
          event={item}
          dayId={dayId}
          index={groupIndex}
          groupControl={groupIndex === 0 ? 'start' : groupIndex === groupEvents.length - 1 ? 'end' : undefined}
          onToggleGroup={onToggleGroup}
          controlsId={controlsId}
          onOpenTicket={onOpenTicket}
        />
      ))}
    </ol>
  );
}

function DayPanel({ day }: { day: TripDay }) {
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(() => new Set());
  const [ticketEvent, setTicketEvent] = useState<TripEvent | null>(null);
  const ticketTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia('(max-width: 760px)').matches,
  );

  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)');
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const openTicket = (event: TripEvent, trigger: HTMLButtonElement) => {
    ticketTriggerRef.current = trigger;
    setTicketEvent(event);
  };

  const closeTicket = () => {
    setTicketEvent(null);
    window.requestAnimationFrame(() => ticketTriggerRef.current?.focus());
  };

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((current) => {
      const next = new Set(current);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  };

  return (
    <article className="day-panel" aria-label={`${day.date} ${day.weekday}行程`}>
      <div className="day-panel-head">
        <div>
          <span className="day-panel-date">{day.date} · {day.weekday}</span>
          <h3>{day.title}</h3>
          <p className="day-panel-weather">
            <CloudIcon size={16} color="currentColor" />
            <span>{day.weather}</span>
          </p>
        </div>
        <Tag color="app-teal" variant="soft" size="medium">
          {day.shortLabel}
        </Tag>
      </div>

      <ol className="timeline">
        {day.events.map((event, index) => {
          if (!event.groupId) {
            return (
              <TimelineEventRow
                key={`${day.id}-${event.time}-${index}`}
                event={event}
                dayId={day.id}
                index={index}
                onOpenTicket={openTicket}
              />
            );
          }

          const group = day.eventGroups?.find((item) => item.id === event.groupId);
          if (!group) {
            return (
              <TimelineEventRow
                key={`${day.id}-${event.time}-${index}`}
                event={event}
                dayId={day.id}
                index={index}
                onOpenTicket={openTicket}
              />
            );
          }

          const isFirstInGroup = day.events.findIndex((item) => item.groupId === group.id) === index;
          if (!isFirstInGroup) return null;

          const expanded = expandedGroups.has(group.id);
          const groupEvents = day.events.filter((item) => item.groupId === group.id);
          const controlsId = `${day.id}-${group.id}-events`;

          return (
            <li
              className={`timeline-row timeline-row-group timeline-row-${group.tone}${expanded ? ' is-expanded' : ' is-collapsed'}`}
              key={group.id}
            >
              <div className="timeline-time timeline-group-time">
                <ClockIcon size={14} color="currentColor" />
                <time className="timeline-group-start">{group.startTime}</time>
                <time className="timeline-group-range">{group.endTime}</time>
              </div>
              {!expanded && (
                <span className="timeline-axis-controller">
                  <button
                    type="button"
                    className="timeline-axis-arrow timeline-axis-arrow-top"
                    aria-expanded="false"
                    aria-controls={controlsId}
                    aria-label={`展开连续事件：${group.title}`}
                    onClick={() => toggleGroup(group.id)}
                  >
                  <ChevronUpIcon size={13} color="currentColor" />
                  </button>
                  <span className="timeline-axis-dash" />
                  <button
                    type="button"
                    className="timeline-axis-arrow timeline-axis-arrow-bottom"
                    aria-expanded="false"
                    aria-controls={controlsId}
                    aria-label={`展开连续事件：${group.title}`}
                    onClick={() => toggleGroup(group.id)}
                  >
                    <ChevronUpIcon size={13} color="currentColor" />
                  </button>
                </span>
              )}
              {!expanded && (
                <button
                  type="button"
                  className={`timeline-content timeline-group-summary timeline-content-${group.tone}`}
                  aria-expanded="false"
                  aria-controls={controlsId}
                  onClick={() => toggleGroup(group.id)}
                >
                  {groupEvents.length > 1 && (
                    <>
                      <span className="timeline-stack-edge timeline-stack-edge-back" aria-hidden="true" />
                      <span className="timeline-stack-edge timeline-stack-edge-middle" aria-hidden="true" />
                    </>
                  )}
                  <span className={`timeline-group-capsule-chain timeline-group-capsule-chain-${group.tone}`}>
                    <span className="timeline-group-capsule-count">
                      连续事件 · {groupEvents.length} 项
                    </span>
                    <EventCapsuleChain events={groupEvents} />
                  </span>
                </button>
              )}

              {expanded && (
                <GroupEventsList
                  group={group}
                  groupEvents={groupEvents}
                  dayId={day.id}
                  controlsId={controlsId}
                  onToggleGroup={() => toggleGroup(group.id)}
                  onOpenTicket={openTicket}
                />
              )}
            </li>
          );
        })}
      </ol>

      <Collapse
        className="day-notes-collapse"
        question={`这一天的备用小纸条（${day.notes.length} 条）`}
        answer={
          <div className="day-notes">
            {day.notes.map((note) => (
              <div className={`trip-note trip-note-${note.tone}`} key={note.label}>
                <span className="trip-note-icon">
                  <Glyph icon={note.icon} size={19} />
                </span>
                <p>
                  <strong>{note.label}</strong>：{note.text}
                </p>
              </div>
            ))}
          </div>
        }
      />

      {ticketEvent && (() => {
        const ticketContent = getTransportTicket(ticketEvent, day.id);
        const title = `${ticketEvent.time} · ${ticketEvent.title}`;
        const closeContent = (
          <button type="button" className="transport-ticket-popup-close" aria-label="关闭交通票详情" onClick={closeTicket}>
            关闭
          </button>
        );

        return isMobile ? (
          <Drawer
            open
            placement="bottom"
            height="82dvh"
            title={title}
            footer={null}
            maskClosable
            onClose={closeTicket}
            className="transport-ticket-drawer"
          >
            <div className="transport-ticket-popup">
              {closeContent}
              {ticketContent}
            </div>
          </Drawer>
        ) : (
          <Modal
            open
            title={title}
            width={720}
            footer={null}
            maskClosable
            onClose={closeTicket}
            className="transport-ticket-modal"
          >
            <div className="transport-ticket-popup">
              {closeContent}
              {ticketContent}
            </div>
          </Modal>
        );
      })()}
    </article>
  );
}

export default function TripSection() {
  const [activeDay, setActiveDay] = useState<DayId>('d1');

  const tabItems = tripDays.map((day) => ({
    key: day.id,
    label: day.tabLabel,
    children: <DayPanel key={day.id} day={day} />,
  }));

  return (
    <section className="section" aria-labelledby="plan-heading">
      <div className="section-head">
        <h1 id="plan-heading" className="heading-wrap">
          <Title size="large" color="app-blue" variant="ribbon">
            三天的小安排
          </Title>
        </h1>
        <p className="section-lead">
          就做三件开心事：人到齐吃顿热乎的、去海洋王国玩一整天、睡醒慢慢回家。全程不折返。
        </p>
      </div>

      <div id="day-detail" className="day-detail">
        <Tabs
          className="day-tabs"
          items={tabItems}
          activeKey={activeDay}
          onChange={(key) => setActiveDay(key as DayId)}
          aria-label="每日行程详情"
        />
      </div>

      <div className="sub-block">
        <div className="sub-head">
          <h3 className="sub-title">
            <span className="sub-icon">
              <MapIcon size={22} color="currentColor" />
            </span>
            两天怎么走
          </h3>
          <Tag color="app-yellow" variant="soft">
            示意图 · 非精确比例
          </Tag>
        </div>

        <div className="maps-grid">
          <Card className="map-card">
            <div className="map-card-head">
              <h4>海洋王国 · 一日动线</h4>
              <span>10:00 开园 / 20:00 烟花</span>
            </div>
            <ParkRouteMap />
            <p className="map-caption">
              进门直走海洋大街 → 先冲 ④ 鲸鲨馆 → 逆时针绕湖海豚湾 → 雨林 → 极地 → 5D
              → 海象山 → 回湖边等烟花。图上标了 3 处厕所（入口检票区、海豚湾旁、极地探险旁），现场以园区指示牌为准。
            </p>
          </Card>

          <Card className="map-card">
            <div className="map-card-head">
              <h4>横琴片区 · 打车距离</h4>
              <span>公寓 3.8km 半径 · 全程打车</span>
            </div>
            <AreaRouteMap />
            <p className="map-caption">
              公寓 → 海洋王国 3.8km / 10 分钟 / ¥18；公寓 → 励骏庞都 1.9km / 5 分钟 / ¥10；公寓 →
              芒洲湿地 7.5km / 15 分钟 / ¥30；公寓 → 珠海站 10km / 25 分钟 / ¥40。周边还有横琴站 1.9km、横琴口岸
              2.1km、珠海长隆站 3.6km。公寓到长隆没有连续人行道，别走路。
            </p>
          </Card>
        </div>
      </div>

      <div className="sub-block">
        <div className="sub-head">
          <h3 className="sub-title">
            <span className="sub-icon">
              <CameraIcon size={22} color="currentColor" />
            </span>
            先偷看一眼
          </h3>
          <span className="sub-note">点邮票可以看大图</span>
        </div>

        <div className="stamp-gallery">
          {photoStamps.map((photo) => (
            <figure className="stamp-item" key={photo.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                variant="stamp"
                stampYear="2026"
                preview
                className="stamp-image"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="fineprint">
          实景图片来自公开游客分享（去哪儿 / 搜狐），仅作行前参考；现场以实际为准。
        </p>
      </div>

      <p className="fineprint">
        以上时间点为建议节奏，可按体力随时删减；演出场次以入园当天园区公告板 / 官方小程序为准，出发前再确认一次。
      </p>
    </section>
  );
}
