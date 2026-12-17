import { useEffect, useState, type ReactNode } from "react";
import { Button, Progress, Tooltip } from "animal-island-ui";
import { CompassIcon } from "naive-icons";
import TravelerFigure from "./TravelerFigure";
import {
  resolveFigurePart,
  type FigurePartKey,
  type PackingItem,
  type TripIcon,
} from "../tripData";

const WARDROBE_SCOPE = "wardrobe";

function Glyph({ icon: Icon, size = 20 }: { icon: TripIcon; size?: number }) {
  return <Icon size={size} color="currentColor" />;
}

/** 纯勾号（不带圆环），外圈由按钮自身边框提供 */
function CheckMark({ size = 14 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5 L10 17.5 L19 7" />
    </svg>
  );
}

/** 无圆环的 info 标记（外圈由按钮自身提供） */
function InfoMark({ size = 15 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
    >
      <rect x="10" y="4" width="4" height="4.4" rx="2" fill="currentColor" />
      <path
        d="M12 11 V19"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 场景内通用的「一行」底板，checklist 行与物品介绍共用 */
function RowSurface({
  className = "",
  onClick,
  children,
}: {
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <div className={`checklist-row ${className}`.trim()} onClick={onClick}>
      {children}
    </div>
  );
}

interface ChecklistRowProps {
  item: PackingItem;
  checkedCount: number;
  selected: boolean;
  onSelect: () => void;
  onChangeCount: (count: number) => void;
}

function ChecklistRow({
  item,
  checkedCount,
  selected,
  onSelect,
  onChangeCount,
}: ChecklistRowProps) {
  const isPlural = item.quantity > 1;
  const isChecked = checkedCount >= item.quantity;
  const isLastOne = checkedCount === item.quantity - 1;

  return (
    <li>
      <RowSurface
        className={`checklist-row--clickable${isChecked ? " is-checked" : ""}${
          selected ? " is-selected" : ""
        }`}
        onClick={onSelect}
      >
        <button
          type="button"
          className="checklist-item"
          aria-pressed={selected}
          onClick={(event) => {
            event.stopPropagation();
            onSelect();
          }}
        >
          <span className="checklist-icon">
            <Glyph icon={item.icon} size={20} />
          </span>
          <span className="checklist-name">{item.label}</span>
        </button>

        {isPlural ? (
          <span
            className="checklist-controls"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="checklist-stepper">
              <button
                type="button"
                className="checklist-stepper-btn"
                aria-label={`${item.label}少带一件`}
                disabled={checkedCount <= 0}
                onClick={() => onChangeCount(checkedCount - 1)}
              >
                −
              </button>
              <span
                className="checklist-stepper-value"
                aria-label={`${item.label}已带 ${checkedCount} / ${item.quantity} 件`}
              >
                {checkedCount}/{item.quantity}
              </span>
              <button
                type="button"
                className={`checklist-stepper-btn${isChecked ? " is-complete" : ""}${
                  isLastOne ? " is-ready" : ""
                }`}
                aria-label={
                  isChecked
                    ? `${item.label}已带满`
                    : isLastOne
                      ? `${item.label}带上最后一件`
                      : `${item.label}多带一件`
                }
                disabled={isChecked}
                onClick={() => onChangeCount(checkedCount + 1)}
              >
                {isChecked || isLastOne ? <CheckMark size={12} /> : "+"}
              </button>
            </span>
          </span>
        ) : (
          <button
            type="button"
            className="checklist-check-btn"
            aria-pressed={isChecked}
            aria-label={`${item.label}${isChecked ? "已带" : "未带"}`}
            onClick={(event) => {
              event.stopPropagation();
              onChangeCount(isChecked ? 0 : 1);
            }}
          >
            <CheckMark size={14} />
          </button>
        )}
      </RowSurface>
    </li>
  );
}

/** 背包视图：选中项时在清单上方展示物品详情，其后是沙滩底版 checklist */
function ChecklistPanel({
  label,
  icon,
  description,
  items,
  selectedItemId,
  onSelectItem,
  getCheckedCount,
  onChangeCount,
  onClose,
}: {
  label: string;
  icon: TripIcon;
  description: string;
  items: PackingItem[];
  selectedItemId: string | null;
  onSelectItem: (itemId: string | null) => void;
  getCheckedCount: (item: PackingItem) => number;
  onChangeCount: (item: PackingItem, count: number) => void;
  onClose: () => void;
}) {
  const totalPieces = items.reduce((sum, item) => sum + item.quantity, 0);
  const packedPieces = items.reduce(
    (sum, item) => sum + getCheckedCount(item),
    0,
  );
  const percent =
    totalPieces === 0 ? 0 : Math.round((packedPieces / totalPieces) * 100);
  const selectedItem = items.find((item) => item.id === selectedItemId);

  return (
    <section className="stage-panel">
      <button
        type="button"
        className="stage-panel-close"
        aria-label="关闭清单"
        onClick={onClose}
      >
        ×
      </button>
      {selectedItem && (
        <ItemIntroCard item={selectedItem} onClose={() => onSelectItem(null)} />
      )}

      <div className="backpack-shell">
        <div className="backpack-shell-head">
          <div className="card-heading">
            <span className="heading-icon">
              <Glyph icon={icon} size={18} />
            </span>
            <h3>{label}</h3>
            <Tooltip
              title={description}
              placement="bottom-end"
              trigger="hover"
              variant="island"
            >
              <button
                type="button"
                className="info-tip-btn"
                aria-label={`${label}说明`}
              >
                <InfoMark size={15} />
              </button>
            </Tooltip>
          </div>
          <Progress
            percent={percent}
            tone="green"
            wave
            size="small"
            infoFormat={() => `${packedPieces} / ${totalPieces}`}
            aria-label={`${label}进度`}
          />
        </div>

        <ul className="packing-checklist" aria-label={label}>
          {items.map((item) => (
            <ChecklistRow
              key={item.id}
              item={item}
              checkedCount={getCheckedCount(item)}
              selected={item.id === selectedItemId}
              onSelect={() => onSelectItem(item.id)}
              onChangeCount={(count) => onChangeCount(item, count)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 物品详情卡片：沙滩底版 + 行底板包裹的物品介绍 */
function ItemIntroCard({
  item,
  onClose,
}: {
  item: PackingItem;
  onClose?: () => void;
}) {
  return (
    <div className="item-intro-card">
      <div className="advice-head">
        <div className="item-intro-title-row">
          <h3>{item.label}</h3>
          {onClose && (
            <button
              type="button"
              className="item-intro-close"
              aria-label="关闭物品详情"
              onClick={onClose}
            >
              ×
            </button>
          )}
        </div>
      </div>
      <RowSurface className="item-intro-surface">
        <p className="item-intro">
          {item.intro ?? `出发前再确认一下：${item.label} 是否已经收好。`}
        </p>

        {item.quantity > 1 && (
          <p className="item-quantity">
            建议携带 <strong>x{item.quantity}</strong>
          </p>
        )}
      </RowSurface>
    </div>
  );
}

/** 单个物品视图（分类退化为单物品时） */
function ItemIntroPanel({ item, onClose }: { item: PackingItem; onClose: () => void }) {
  return (
    <section className="stage-panel">
      <button
        type="button"
        className="stage-panel-close"
        aria-label="关闭物品介绍"
        onClick={onClose}
      >
        ×
      </button>
      <ItemIntroCard item={item} />
    </section>
  );
}

function scopeKey(scope: string, itemId: string) {
  return `${scope}:${itemId}`;
}

function goToTripPage() {
  window.location.hash = "/plan";
}

export default function TripPreparation() {
  const [activePart, setActivePart] = useState<FigurePartKey>("luggage");
  const [checkedCounts, setCheckedCounts] = useState<Record<string, number>>(
    {},
  );
  const [detailItemId, setDetailItemId] = useState<string | null>(null);
  const [isMobilePanelOpen, setIsMobilePanelOpen] = useState(false);
  const view = resolveFigurePart(activePart);

  useEffect(() => {
    if (!isMobilePanelOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMobilePanelOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMobilePanelOpen]);

  function getCheckedCount(scope: string, item: PackingItem) {
    return Math.min(
      item.quantity,
      checkedCounts[scopeKey(scope, item.id)] ?? 0,
    );
  }

  function setCheckedCount(scope: string, item: PackingItem, count: number) {
    const safeCount = Math.max(0, Math.min(item.quantity, count));
    setCheckedCounts((prev) => ({
      ...prev,
      [scopeKey(scope, item.id)]: safeCount,
    }));
  }

  function selectPart(part: FigurePartKey) {
    setActivePart(part);
    setDetailItemId(null);
    setIsMobilePanelOpen(true);
  }

  const closeMobilePanel = () => setIsMobilePanelOpen(false);

  return (
    <div className="character-stage">
      <p className="card-sub">
        点角色身上的装备看分类或介绍，点随身背包或行李箱看清单。
      </p>

      <div
        className={`stage-layout${isMobilePanelOpen ? " is-panel-open" : ""}`}
      >
        <button
          type="button"
          className="stage-panel-backdrop"
          aria-label="关闭清单面板"
          onClick={closeMobilePanel}
          tabIndex={isMobilePanelOpen ? 0 : -1}
        />
        <div className="stage-character">
          <TravelerFigure activeKey={activePart} onSelect={selectPart} />
          <Button
            type="primary"
            size="large"
            icon={<CompassIcon size={19} />}
            className="stage-ready-action"
            onClick={goToTripPage}
          >
            我准备好了
          </Button>
        </div>

        {view.kind === "category" && (
          <ChecklistPanel
            label={`${view.category.label}清单`}
            icon={view.category.icon}
            description={view.category.description}
            items={view.category.items}
            selectedItemId={detailItemId}
            onSelectItem={setDetailItemId}
            getCheckedCount={(item) =>
              getCheckedCount(WARDROBE_SCOPE, item)
            }
            onChangeCount={(item, count) =>
              setCheckedCount(WARDROBE_SCOPE, item, count)
            }
            onClose={closeMobilePanel}
          />
        )}

        {view.kind === "item" && (
          <ItemIntroPanel item={view.item} onClose={closeMobilePanel} />
        )}

        {view.kind === "container" && (
          <ChecklistPanel
            label={`${view.container.label}清单`}
            icon={view.container.icon}
            description={view.container.description}
            items={view.container.items}
            selectedItemId={detailItemId}
            onSelectItem={setDetailItemId}
            getCheckedCount={(item) =>
              getCheckedCount(`container:${view.container.key}`, item)
            }
            onChangeCount={(item, count) =>
              setCheckedCount(
                `container:${view.container.key}`,
                item,
                count,
              )
            }
            onClose={closeMobilePanel}
          />
        )}
      </div>
    </div>
  );
}
