import { Collapse, Divider, Tag, Title } from 'animal-island-ui';
import type { TagColor } from 'animal-island-ui';
import { PinIcon } from 'naive-icons';
import {
  planBItems,
  type PlanBItem,
  type TripIcon,
} from '../tripData';

const STEP_COLORS: Record<PlanBItem['steps'][number]['label'], TagColor> = {
  信号: 'app-yellow',
  立刻: 'app-orange',
  备选: 'app-blue',
  求助: 'app-green',
};

function Glyph({ icon: Icon, size = 20 }: { icon: TripIcon; size?: number }) {
  return <Icon size={size} color="currentColor" />;
}

function PlanBAnswer({ item }: { item: PlanBItem }) {
  return (
    <div className="plan-steps">
      {item.steps.map((step) => (
        <div className="plan-step" key={step.label}>
          <Tag size="small" variant="soft" color={STEP_COLORS[step.label]}>
            {step.label}
          </Tag>
          <p>{step.text}</p>
        </div>
      ))}
    </div>
  );
}

export default function PlanBSection() {
  return (
    <section className="section" aria-labelledby="planb-heading">
      <div className="section-head">
        <h1 id="planb-heading" className="heading-wrap">
          <Title size="large" color="app-yellow" variant="ribbon">
            遇到状况了？
          </Title>
        </h1>
        <p className="section-lead">
          遇到下雨、停运、晚点和其他小状况时，先按「信号 → 立刻 → 备选 → 求助」处理。
        </p>
      </div>

      <div className="planb-shell">
        <div className="planb-list">
          {planBItems.map((item, index) => (
            <Collapse
              key={item.id}
              defaultExpanded={index === 0}
              question={
                <span className="planb-question">
                  <span className="planb-question-icon">
                    <Glyph icon={item.icon} size={19} />
                  </span>
                  <span>{item.title}</span>
                </span>
              }
              answer={<PlanBAnswer item={item} />}
            />
          ))}
        </div>

        <Divider type="dashed-brown" />
        <p className="planb-memo">
          <PinIcon size={18} color="currentColor" />
          <span>
            随身记住：公寓 横琴镇彩虹路 2 号 · 长隆客服 400-883-0083 · 急救 120 · 集合点 海洋王国正门检票口。
          </span>
        </p>
      </div>

      <p className="fineprint">
        以上处置建议仅作行前参考；现场请以园区公告、铁路 12306 和工作人员指引为准。
      </p>
    </section>
  );
}
