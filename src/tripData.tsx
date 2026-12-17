import type { ComponentType, ReactNode } from "react";
import fireworksPhoto from "./assets/photos/fireworks.webp";
import oysterHotpotPhoto from "./assets/photos/oyster-hotpot.webp";
import whaleSharkPhoto from "./assets/photos/whale-shark.webp";
import {
  AmusementParkIcon,
  AquariumIcon,
  BackpackIcon,
  BandageIcon,
  BedIcon,
  BootIcon,
  CalendarXIcon,
  ClapperboardIcon,
  ClockIcon,
  CloudRainIcon,
  CoffeeCupIcon,
  CompassIcon,
  DressIcon,
  FishIcon,
  FirstAidIcon,
  HangerIcon,
  HatIcon,
  HomeIcon,
  HotpotIcon,
  IdCardIcon,
  KeyIcon,
  LayersIcon,
  LogoutIcon,
  MusicIcon,
  PartyIcon,
  PenguinIcon,
  PillIcon,
  PlayIcon,
  PowerBankIcon,
  QueueIcon,
  RefreshIcon,
  RestaurantIcon,
  ScarfIcon,
  ShirtIcon,
  ShoppingBagIcon,
  SnowflakeIcon,
  SockIcon,
  SparklesIcon,
  SuitcaseIcon,
  TaxiIcon,
  ThermosIcon,
  TicketIcon,
  TissueBoxIcon,
  TrainIcon,
  UmbrellaIcon,
  UsbIcon,
  UsersIcon,
  WalletIcon,
  WhaleIcon,
  WindIcon,
  ZooIcon,
} from "naive-icons";
export type TripIcon = ComponentType<{
  size?: number | string | null;
  color?: string;
  className?: string;
  strokeWidth?: number | string;
}>;

export type DayId = "d1" | "d2" | "d3";

export interface TripEvent {
  time: string;
  title: string;
  detail: ReactNode;
  icon: TripIcon;
  groupId?: string;
  options?: TripChoiceOption[];
  defaultOption?: string;
  action?: {
    label: string;
    href: string;
  };
}

export interface TripChoiceOption {
  key: string;
  label: string;
  detail: string;
}

export interface TripEventGroup {
  id: string;
  title: string;
  summary: string;
  startTime: string;
  endTime: string;
  icon: TripIcon;
  tone: "transport" | "stay" | "meal" | "attraction" | "rest" | "choice";
}

export interface DayNote {
  tone: "rain" | "warm" | "green";
  icon: TripIcon;
  label: string;
  text: ReactNode;
}

export interface TripDay {
  id: DayId;
  shortLabel: string;
  tabLabel: string;
  date: string;
  weekday: string;
  title: string;
  weather: string;
  overview: string;
  events: TripEvent[];
  eventGroups?: TripEventGroup[];
  notes: DayNote[];
}

export const tripDays: TripDay[] = [
  {
    id: "d1",
    shortLabel: "雨夜生蚝",
    tabLabel: "12.18 周五",
    date: "12.18",
    weekday: "周五",
    title: "各自抵达，雨夜生蚝局",
    weather: "中雨 22/13℃ · 不排任何景点",
    overview:
      "L 15:19、T 16:31、S 20:14 到珠海站，打车入住小满公寓；晚饭在公寓对面中央汇吃生蚝火锅。",
    eventGroups: [
      {
        id: "d1-evening-rest",
        title: "晚餐后回房休息",
        summary: "中央汇吃热乎，回公寓休息收尾。",
        startTime: "20:50",
        endTime: "22:00",
        icon: HotpotIcon,
        tone: "meal",
      },
    ],
    events: [
      {
        time: "13:27",
        title: "L 从韶关出发",
        detail: "G6107 · 13:27 韶关开 → 15:19 珠海站",
        icon: TrainIcon,
        action: { label: "查看交通与住宿", href: "#/traffic" },
      },
      {
        time: "15:50",
        title: "L 入住小满公寓",
        detail:
          "珠海站打车约 25 分钟（¥40）；14:00 后才可入住，先联系房东要密码",
        icon: HomeIcon,
      },
      {
        time: "16:31",
        title: "T 到珠海站 → 17:00 前入住",
        detail:
          "D7355 惠州北 13:36 开 → 深圳北 14:11，同站换 G6338（14:39 开，换乘 28 分钟）→ 16:31 珠海；下车同样打车 25 分钟",
        icon: TrainIcon,
        action: { label: "查看交通与住宿", href: "#/traffic" },
      },
      {
        time: "20:14",
        title: "S 到珠海站 → 20:45 到公寓",
        detail: "G1024 深圳北 18:18 开 → 珠海 20:14；最晚到，路上注意保暖",
        icon: TrainIcon,
        action: { label: "查看交通与住宿", href: "#/traffic" },
      },
      {
        time: "20:50",
        title: "晚餐 · 公寓对面中央汇",
        detail: "晚餐餐厅二选一；选择后显示对应价格与说明。",
        icon: HotpotIcon,
        groupId: "d1-evening-rest",
        options: [
          {
            key: "ao-daxian",
            label: "蚝大仙",
            detail: "现开横琴蚝火锅，人均约 ¥115（主推）",
          },
          {
            key: "zhe-bafang",
            label: "啫八方啫啫煲",
            detail: "换口味选择，人均约 ¥82",
          },
          {
            key: "yue-dabo",
            label: "粤大伯生蚝火锅",
            detail: "换口味选择，现开横琴蚝庄可按需选择",
          },
        ],
        defaultOption: "ao-daxian",
      },
      {
        time: "22:00",
        title: "回房休息",
        detail: "今晚只做一件事：人到齐、吃饱、睡好。",
        icon: BedIcon,
        groupId: "d1-evening-rest",
      },
    ],
    notes: [
      {
        tone: "rain",
        icon: UmbrellaIcon,
        label: "下雨备选",
        text: "本来就在室内吃饭；雨太大就直接点外卖到公寓，别硬出门。",
      },
      {
        tone: "warm",
        icon: QueueIcon,
        label: "排队备选",
        text: "蚝大仙等位超过 20 分钟 → 楼下啫八方 / 粤大伯；再不行打车 5 分钟去娜姐金奖蚝庄。",
      },
    ],
  },
  {
    id: "d2",
    shortLabel: "海洋王国",
    tabLabel: "12.19 周六",
    date: "12.19",
    weekday: "周六",
    title: "海洋王国一整天，烟花收尾",
    weather: "小雨转多云 22→9℃ · 北风 4–5 级",
    overview:
      "10:00 开园直冲鲸鲨馆，室内馆与演出穿插；19:15 夜巡游，20:00 烟花秀。",
    eventGroups: [
      {
        id: "d2-park-loop",
        title: "园区连续体验",
        summary: "从鲸鲨馆一路串到海象山，馆内和演出连着看。",
        startTime: "10:00",
        endTime: "17:30",
        icon: WhaleIcon,
        tone: "attraction",
      },
      {
        id: "d2-fireworks-close",
        title: "湖边晚餐与烟花收尾",
        summary: "园内晚餐、占位巡游、烟花秀后回公寓。",
        startTime: "18:00",
        endTime: "20:30",
        icon: SparklesIcon,
        tone: "attraction",
      },
    ],
    events: [
      {
        time: "08:40",
        title: "起床 · 公寓周边早餐",
        detail: "中央汇或楼下早餐铺，人均 ¥15；今天开始降温，出门就穿够。",
        icon: CoffeeCupIcon,
      },
      {
        time: "09:35",
        title: "打车去海洋王国",
        detail: "3.8km / 10 分钟 / ¥18；9:40 到闸口排队，10:00 开园第一波进。",
        icon: TaxiIcon,
        action: { label: "查看交通与住宿", href: "#/traffic" },
      },
      {
        time: "10:00",
        title: "① 鲸鲨馆（海洋奇观）",
        detail: "开园直冲，人最少、光线最好；室内不怕雨 · 建议 40 分钟。",
        icon: WhaleIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "10:40",
        title: "② 海豚湾 · 海豚剧场",
        detail: "看当天场次（入园先拍节目板）；室内有顶棚。",
        icon: FishIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "11:30",
        title: "③ 雨林飞翔",
        detail: "鹦鹉过山车 / 雨林升降塔，按胆量上；下雨停运就跳过。",
        icon: AmusementParkIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "12:30",
        title: "午餐 · 园内",
        detail:
          "英雄家庭餐厅 / 鲸鲨馆旁餐厅，人均约 ¥100；坐下歇脚、烘干衣服。",
        icon: RestaurantIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "13:30",
        title: "④ 5D 城堡影院（缤纷世界）",
        detail: "室内、有暖气，正好躲过下午降温那阵。",
        icon: ClapperboardIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "14:20",
        title: "⑤ 白鲸馆 · 白鲸剧场",
        detail: "室内；白鲸合影别开闪光灯。",
        icon: AquariumIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "15:00",
        title: "嘿哈狂欢大巡游",
        detail: "主干道，提前 10 分钟站前排。",
        icon: MusicIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "16:00",
        title: "水上飞人大汇演",
        detail: "横琴海；风大时可能缩水，看现场公告。",
        icon: PlayIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "16:20",
        title: "⑥ 极地探险",
        detail: "企鹅馆 / 北极熊馆（全室内，越冷越舒服）。",
        icon: PenguinIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "17:00",
        title: "嘿哈猛犸大巡游",
        detail: "看完再进馆，别错过。",
        icon: PartyIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "17:30",
        title: "⑦ 海象山 · 海狮剧场",
        detail: "最后一场看完，往湖边慢慢走。",
        icon: ZooIcon,
        groupId: "d2-park-loop",
      },
      {
        time: "18:00",
        title: "晚餐 · 园内",
        detail: "出园票作废、不能二次入园，晚餐就在园里解决（人均约 ¥90）。",
        icon: RestaurantIcon,
        groupId: "d2-fireworks-close",
      },
      {
        time: "19:00",
        title: "湖边占位",
        detail: "最佳位置提前 30–45 分钟就满，围着围巾等烟花。",
        icon: ClockIcon,
        groupId: "d2-fireworks-close",
      },
      {
        time: "19:15",
        title: "海洋幻彩夜巡游",
        detail: "横琴海一圈，别低头看手机。",
        icon: SparklesIcon,
        groupId: "d2-fireworks-close",
      },
      {
        time: "20:00",
        title: "蔚蓝奇迹烟花秀",
        detail: "压轴；拍完照等人流散一点再走。",
        icon: SparklesIcon,
        groupId: "d2-fireworks-close",
      },
      {
        time: "20:30",
        title: "打车回公寓",
        detail: "10 分钟 / ¥18；回去先喝热水。",
        icon: TaxiIcon,
        groupId: "d2-fireworks-close",
        action: { label: "查看交通与住宿", href: "#/traffic" },
      },
    ],
    notes: [
      {
        tone: "rain",
        icon: UmbrellaIcon,
        label: "下雨 / 停运备选",
        text: "室外设备与巡游临时取消 → 四馆循环：鲸鲨馆 → 白鲸馆 → 极地探险 → 5D 影院，加海豚 / 海狮剧场，照样满一天。",
      },
      {
        tone: "warm",
        icon: UsersIcon,
        label: "人流备选",
        text: "10:30 后鲸鲨馆限流 → 先去 5D 影院 / 海豚剧场，11:30 再折回鲸鲨馆；午餐推迟到 13:00 后避峰。",
      },
      {
        tone: "green",
        icon: TicketIcon,
        label: "票务",
        text: (
          <>
            已购 12/19 周六单日成人票；一人一证一票，
            <strong>刷身份证入园</strong>
            ；园内谢绝自带食品饮料（婴儿食品、本人适量饮用水除外）。
          </>
        ),
      },
    ],
  },
  {
    id: "d3",
    shortLabel: "慢慢返程",
    tabLabel: "12.20 周日",
    date: "12.20",
    weekday: "周日",
    title: "睡到自然醒，二选一，统一返程",
    weather: "多云 15/8℃ · 北风 3–4 级",
    overview:
      "上午 A 励骏庞都广场 / B 芒洲湿地公园自由选；12:00 退房，15:39 统一坐 G6108。",
    eventGroups: [
      {
        id: "d3-morning-wrap",
        title: "早餐到退房的上午流程",
        summary: "吃早餐、自由选择上午去处，再收拾退房。",
        startTime: "08:30",
        endTime: "12:00",
        icon: CoffeeCupIcon,
        tone: "choice",
      },
      {
        id: "d3-return-flow",
        title: "午餐到返程",
        summary: "中央汇午餐、打车进站、统一坐 G6108。",
        startTime: "12:00",
        endTime: "15:39",
        icon: TrainIcon,
        tone: "transport",
      },
    ],
    events: [
      {
        time: "08:30",
        title: "起床 · 早餐",
        detail: "公寓周边，人均 ¥15；行李先收好。",
        icon: CoffeeCupIcon,
        groupId: "d3-morning-wrap",
      },
      {
        time: "09:40",
        title: "上午二选一（自由挑）",
        detail: "上午地点二选一；选择后显示对应路线与说明。",
        icon: CompassIcon,
        groupId: "d3-morning-wrap",
        options: [
          {
            key: "lijun-pangdu",
            label: "A · 励骏庞都广场",
            detail:
              "1.9km / 打车 5 分钟 / ¥10｜葡式建筑群拍照、咖啡、商场取暖，室内不挨冻（推荐）",
          },
          {
            key: "mangzhou",
            label: "B · 芒洲湿地公园",
            detail:
              "约7.5km / 打车15分钟 / ¥30｜免费、8:30–17:30、跨湖栈道观鸟；海边风大，8℃要穿最厚",
          },
        ],
        defaultOption: "lijun-pangdu",
      },
      {
        time: "11:30",
        title: "回公寓收拾",
        detail: "离店前检查充电器、证件、雨衣。",
        icon: SuitcaseIcon,
        groupId: "d3-morning-wrap",
      },
      {
        time: "12:00",
        title: "退房",
        detail: "12:00 前退房；行李可先寄存公寓前台 / 房东处，或直接带走。",
        icon: LogoutIcon,
        groupId: "d3-morning-wrap",
      },
      {
        time: "12:00",
        title: "午餐 · 中央汇",
        detail: "煲仔饭 / 茶餐厅 / 生蚝火锅，人均约 ¥80；吃完 13:20 前结束。",
        icon: RestaurantIcon,
        groupId: "d3-return-flow",
      },
      {
        time: "13:30",
        title: "打车去珠海站",
        detail: "约 10km / 25 分钟 / ¥40；14:00 前到站，从容进站。",
        icon: TaxiIcon,
        groupId: "d3-return-flow",
        action: { label: "查看交通与住宿", href: "#/traffic" },
      },
      {
        time: "15:39",
        title: "G6108 发车",
        detail: "16:36 广州南 → L 17:30 韶关；T、S 站内换乘 16:39 后车次。",
        icon: TrainIcon,
        groupId: "d3-return-flow",
        action: { label: "查看交通与住宿", href: "#/traffic" },
      },
    ],
    notes: [
      {
        tone: "rain",
        icon: WindIcon,
        label: "天冷 / 风大",
        text: "直接选 A（全室内）；芒洲湿地留给下一次晴天。",
      },
      {
        tone: "warm",
        icon: ClockIcon,
        label: "返程预案",
        text: "G6108 晚点或换乘紧张 → 12306 线上改签后续车次（当天其他广州南 / 深圳北方向车次较多）。",
      },
    ],
  },
];

export type FigurePartKey =
  | "top"
  | "bottom"
  | "shoes"
  | "scarf"
  | "head"
  | "umbrella"
  | "backpack"
  | "luggage";

export type ContainerKey = "backpack" | "luggage";

export type CategoryKey = "rain" | "tops" | "bottoms" | "shoes";

export type PrepPanelKey = FigurePartKey;

export const prepPartLabels: Record<FigurePartKey, string> = {
  top: "上身",
  bottom: "下身",
  shoes: "鞋子",
  scarf: "围巾",
  head: "帽子",
  umbrella: "雨伞",
  backpack: "随身背包",
  luggage: "行李箱",
};

export interface PackingItem {
  id: string;
  label: string;
  icon: TripIcon;
  /** 这一种类需要携带的件数 */
  quantity: number;
  /** 单个物品视图展示的介绍 */
  intro?: string;
}

export interface ItemCategory {
  key: CategoryKey;
  label: string;
  icon: TripIcon;
  description: string;
  /** 网格容量（3 列 × 3 行） */
  capacity: number;
  items: PackingItem[];
}

/** 角色装备分类：分类视图用背包网格展示这些物品 */
export const itemCategories: Record<CategoryKey, ItemCategory> = {
  rain: {
    key: "rain",
    label: "雨具",
    icon: UmbrellaIcon,
    description: "雨天装备统一放在这里，每人一件雨衣是主力。",
    capacity: 9,
    items: [
      {
        id: "umbrella",
        label: "雨伞",
        icon: UmbrellaIcon,
        quantity: 1,
        intro:
          "折叠伞只作备用：收起来放行李箱旁不占手，下雨时再拿出来。排队、看巡游还是雨衣更方便。",
      },
      {
        id: "rain-boots",
        label: "雨鞋",
        icon: BootIcon,
        quantity: 1,
        intro: "防水雨鞋或防水鞋套，遇到积水路面也不怕湿脚。",
      },
      {
        id: "raincoat",
        label: "雨衣",
        icon: CloudRainIcon,
        quantity: 2,
        intro: "每人一件雨衣：排队、看巡游比雨伞方便，是雨天出行的主力。",
      },
    ],
  },
  tops: {
    key: "tops",
    label: "上衣",
    icon: ShirtIcon,
    description: "三层穿法：打底 + 毛衣 / 抓绒 + 防风外套或薄羽绒。",
    capacity: 9,
    items: [
      {
        id: "coat",
        label: "外套",
        icon: HangerIcon,
        quantity: 1,
        intro: "防风外套挡风又挡小雨，12/19 下午起必须加厚。",
      },
      {
        id: "down",
        label: "羽绒",
        icon: SnowflakeIcon,
        quantity: 1,
        intro: "薄羽绒轻便保暖，降温时叠在外套里面刚好。",
      },
      {
        id: "sweater",
        label: "毛衣",
        icon: ShirtIcon,
        quantity: 1,
        intro: "抓绒或毛衣作为中间保暖层，早晚温差大时很有用。",
      },
      {
        id: "base-layer",
        label: "打底衣",
        icon: LayersIcon,
        quantity: 2,
        intro: "速干打底衣贴身穿，出汗后干得快，备一件换洗。",
      },
      {
        id: "underwear",
        label: "内衣",
        icon: SockIcon,
        quantity: 3,
        intro: "贴身内衣按行程天数备足，保持干爽。",
      },
    ],
  },
  bottoms: {
    key: "bottoms",
    label: "下装",
    icon: LayersIcon,
    description: "长裤保暖耐走，按天数备好换洗。",
    capacity: 9,
    items: [
      {
        id: "pants",
        label: "裤子",
        icon: LayersIcon,
        quantity: 2,
        intro: "长裤选保暖耐走的，带一条换洗，弄湿了有得换。",
      },
      {
        id: "skirt",
        label: "裙子",
        icon: DressIcon,
        quantity: 1,
        intro: "长裙配打底裤也能穿，拍照好看但要注意防风。",
      },
      {
        id: "underwear-bottom",
        label: "内裤",
        icon: SockIcon,
        quantity: 3,
        intro: "按三天两晚的行程备足，保持干爽舒适。",
      },
    ],
  },
  shoes: {
    key: "shoes",
    label: "鞋子",
    icon: BootIcon,
    description: "防水防滑，走一天不累。",
    capacity: 9,
    items: [
      {
        id: "shoes",
        label: "鞋子",
        icon: BootIcon,
        quantity: 1,
        intro:
          "防水防滑的鞋，园区暴走、下雨天都稳；鞋底选纹路深的，排队久站也舒服。",
      },
    ],
  },
};

/** 直接代表单个物品的部位 */
export const standaloneItems: PackingItem[] = [
  {
    id: "scarf",
    label: "围巾",
    icon: ScarfIcon,
    quantity: 1,
    intro: "抓绒或羊毛围巾更挡风；园区晚上湖边风大，围巾很值。",
  },
  {
    id: "hat",
    label: "帽子",
    icon: HatIcon,
    quantity: 1,
    intro: "毛线帽或渔夫帽都可以，海风大时护住头和耳朵。12/19 下午起降温，帽子和围巾一起带上更稳妥。",
  },
];

export type FigurePartTarget =
  | { kind: "category"; categoryKey: CategoryKey }
  | { kind: "item"; itemId: string }
  | { kind: "container"; containerKey: ContainerKey };

export const figurePartTargets: Record<FigurePartKey, FigurePartTarget> = {
  umbrella: { kind: "category", categoryKey: "rain" },
  top: { kind: "category", categoryKey: "tops" },
  bottom: { kind: "category", categoryKey: "bottoms" },
  shoes: { kind: "category", categoryKey: "shoes" },
  scarf: { kind: "item", itemId: "scarf" },
  head: { kind: "item", itemId: "hat" },
  backpack: { kind: "container", containerKey: "backpack" },
  luggage: { kind: "container", containerKey: "luggage" },
};

export type PrepPanelView =
  | { kind: "category"; label: string; icon: TripIcon; category: ItemCategory }
  | { kind: "item"; label: string; icon: TripIcon; item: PackingItem }
  | { kind: "container"; label: string; icon: TripIcon; container: PackingContainer };

/** 把角色上的可点击部位解析成面板视图；单物品分类自动退化为物品介绍 */
export function resolveFigurePart(partKey: FigurePartKey): PrepPanelView {
  const target = figurePartTargets[partKey];

  if (target.kind === "container") {
    const container = packingContainers[target.containerKey];
    return { kind: "container", label: container.label, icon: container.icon, container };
  }

  if (target.kind === "item") {
    const item = standaloneItems.find((entry) => entry.id === target.itemId);
    if (!item) throw new Error(`未找到物品：${target.itemId}`);
    return { kind: "item", label: item.label, icon: item.icon, item };
  }

  const category = itemCategories[target.categoryKey];
  if (category.items.length === 1) {
    const [item] = category.items;
    return { kind: "item", label: item.label, icon: item.icon, item };
  }
  return { kind: "category", label: category.label, icon: category.icon, category };
}

export interface PackingContainer {
  key: ContainerKey;
  label: string;
  icon: TripIcon;
  description: string;
  /** 网格容量（3 列 × 3 行） */
  capacity: number;
  items: PackingItem[];
}

export const packingContainers: Record<ContainerKey, PackingContainer> = {
  backpack: {
    key: "backpack",
    label: prepPartLabels.backpack,
    icon: BackpackIcon,
    description:
      "证件、电子和应急小物随身带；手机提前存好车次、公寓密码和地图截图。",
    capacity: 9,
    items: [
      {
        id: "id-card",
        label: "身份证",
        icon: IdCardIcon,
        quantity: 1,
        intro: "入园必刷，进园区和办理入住都用得上，放在随身包里方便拿取。",
      },
      {
        id: "power-bank",
        label: "充电宝",
        icon: PowerBankIcon,
        quantity: 1,
        intro: "园区里拍照、查地图很耗电，充电宝必带，出发前记得充满。",
      },
      {
        id: "cable",
        label: "数据线",
        icon: UsbIcon,
        quantity: 1,
        intro: "和充电宝配套带好，选适合手机接口的那一根。",
      },
      {
        id: "cash",
        label: "现金",
        icon: WalletIcon,
        quantity: 1,
        intro: "备少量现金，遇到信号不好或小店只收现金时不慌。",
      },
      {
        id: "tissues",
        label: "纸巾湿巾",
        icon: TissueBoxIcon,
        quantity: 1,
        intro: "擦手、擦座位都用得上，湿巾和干纸巾各带一点。",
      },
      {
        id: "medicine",
        label: "感冒药",
        icon: PillIcon,
        quantity: 1,
        intro: "天气转凉、湖边风大，备一点常用感冒药以防万一。",
      },
      {
        id: "stomach-medicine",
        label: "肠胃药",
        icon: PillIcon,
        quantity: 1,
        intro: "换地方吃饭容易肠胃不适，备一点常吃的肠胃药。",
      },
      {
        id: "bandage",
        label: "创可贴",
        icon: BandageIcon,
        quantity: 1,
        intro: "走一天路脚容易磨，创可贴随身带几片更安心。",
      },
    ],
  },
  luggage: {
    key: "luggage",
    label: prepPartLabels.luggage,
    icon: SuitcaseIcon,
    description: "大件衣物和住店用品，统一装进行李箱。",
    capacity: 9,
    items: [
      {
        id: "coat",
        label: "薄羽绒 / 厚外套",
        icon: HangerIcon,
        quantity: 1,
        intro: "12/19 下午起降温，防风外套或薄羽绒一定要带，早晚都用得上。",
      },
      {
        id: "fleece",
        label: "抓绒或毛衣",
        icon: ShirtIcon,
        quantity: 1,
        intro: "作为中间保暖层，叠在外套里面轻便又暖和。",
      },
      {
        id: "pants",
        label: "长裤 + 换洗",
        icon: LayersIcon,
        quantity: 1,
        intro: "长裤选保暖耐走的，再带一条换洗，弄湿了有得换。",
      },
      {
        id: "shoes",
        label: "防水防滑鞋",
        icon: BootIcon,
        quantity: 1,
        intro: "园区暴走、下雨天都稳，鞋底纹路深的更防滑。",
      },
      {
        id: "raincoat",
        label: "雨衣",
        icon: UmbrellaIcon,
        quantity: 1,
        intro: "排队、看巡游时比雨伞方便，雨天出行以雨衣为主。",
      },
      {
        id: "scarf",
        label: "围巾",
        icon: ScarfIcon,
        quantity: 1,
        intro: "园区晚上湖边风大，围巾护住脖子很值。",
      },
      {
        id: "hat",
        label: "帽子",
        icon: HatIcon,
        quantity: 1,
        intro: "毛线帽或渔夫帽都可以，海风大时护住头和耳朵。",
      },
      {
        id: "thermos",
        label: "保温杯",
        icon: ThermosIcon,
        quantity: 1,
        intro: "随时喝口热水，天冷的时候尤其舒服。",
      },
      {
        id: "folding-bag",
        label: "折叠袋",
        icon: ShoppingBagIcon,
        quantity: 1,
        intro: "装湿衣服或临时买的小东西，收起来不占地方。",
      },
    ],
  },
};

export interface PlanBItem {
  id: string;
  title: string;
  icon: TripIcon;
  steps: Array<{
    label: "信号" | "立刻" | "备选" | "求助";
    text: string;
  }>;
}

export const planBItems: PlanBItem[] = [
  {
    id: "rain",
    title: "下雨 / 突然降温",
    icon: CloudRainIcon,
    steps: [
      { label: "信号", text: "天色发黑、园区广播" },
      { label: "立刻", text: "进最近室内馆（鲸鲨馆 / 5D / 极地）" },
      { label: "备选", text: "四馆循环；雨衣已备" },
      { label: "求助", text: "园区游客中心" },
    ],
  },
  {
    id: "cancel",
    title: "演出取消 / 项目停运",
    icon: CalendarXIcon,
    steps: [
      { label: "信号", text: "公告板或 App 提示" },
      { label: "立刻", text: "改看当日其他场次" },
      { label: "备选", text: "室内馆 + 20:00 烟花照常" },
      { label: "求助", text: "400-883-0083" },
    ],
  },
  {
    id: "late-train",
    title: "误车 / 列车晚点",
    icon: TrainIcon,
    steps: [
      { label: "信号", text: "12306 通知" },
      { label: "立刻", text: "开车前线上改签一次" },
      { label: "备选", text: "广州南换后续车次；当日多班可选" },
      { label: "求助", text: "12306 客服" },
    ],
  },
  {
    id: "queue",
    title: "餐厅排队爆满",
    icon: QueueIcon,
    steps: [
      { label: "信号", text: "蚝大仙等位 >20 分钟" },
      { label: "立刻", text: "换楼下店" },
      { label: "备选", text: "啫八方 / 粤大伯 / 娜姐金奖蚝庄" },
      { label: "求助", text: "大众点评排队" },
    ],
  },
  {
    id: "sick",
    title: "身体不适 / 着凉",
    icon: FirstAidIcon,
    steps: [
      { label: "信号", text: "发冷、头晕" },
      { label: "立刻", text: "进室内、喝热水、加衣" },
      { label: "备选", text: "园区医务室 / 就近医院，压缩当天行程" },
      { label: "求助", text: "120 / 园区工作人员" },
    ],
  },
  {
    id: "checkin",
    title: "入住受阻 / 房间问题",
    icon: KeyIcon,
    steps: [
      { label: "信号", text: "密码无效、房况不符" },
      { label: "立刻", text: "联系房东（订单页电话）" },
      {
        label: "备选",
        text: "同小区 / 口岸一带酒店（维也纳、巴里岛等，出发前复核）",
      },
      { label: "求助", text: "平台客服" },
    ],
  },
  {
    id: "phone",
    title: "手机没电 / 断网",
    icon: PowerBankIcon,
    steps: [
      { label: "信号", text: "电量 <20%" },
      { label: "立刻", text: "关后台、租充电宝" },
      { label: "备选", text: "记住集合点（园区正门）与公寓地址，离线截图" },
      { label: "求助", text: "游客服务中心" },
    ],
  },
  {
    id: "return",
    title: "返程票紧张 / 滞留",
    icon: RefreshIcon,
    steps: [
      { label: "信号", text: "G6108 异常或换乘赶不上" },
      { label: "立刻", text: "12306 改签" },
      { label: "备选", text: "广州南中转后续车、珠海站其他车次" },
      { label: "求助", text: "12306 / 车站服务台" },
    ],
  },
];

export interface GoTrip {
  initial: string;
  city: string;
  color: string;
  train: string;
  departDate?: string;
  from: string;
  depart: string;
  to: string;
  arrive: string;
  detail: string;
  duration: string;
  legs?: GoTripLeg[];
}

export interface GoTripLeg {
  train: string;
  departDate?: string;
  from: string;
  depart: string;
  to: string;
  arrive: string;
  duration: string;
}

export const goTrips: GoTrip[] = [
  {
    initial: "L",
    city: "韶关",
    color: "blue",
    train: "G6107",
    departDate: "12/18 周五",
    from: "韶关",
    depart: "13:27",
    to: "珠海站",
    arrive: "15:19",
    detail: "直达，最省心。",
    duration: "1 小时 52 分",
  },
  {
    initial: "T",
    city: "惠州",
    color: "yellow",
    train: "D7355 · 换 G6338",
    departDate: "12/18 周五",
    from: "惠州北",
    depart: "13:36",
    to: "珠海站",
    arrive: "16:31",
    detail: "深圳北 14:11 到，同站换乘 28 分钟；G6338 14:39 开。",
    duration: "2 小时 55 分",
    legs: [
      {
        train: "D7355",
        departDate: "12/18 周五",
        from: "惠州北",
        depart: "13:36",
        to: "深圳北",
        arrive: "14:11",
        duration: "35 分",
      },
      {
        train: "G6338",
        departDate: "12/18 周五",
        from: "深圳北",
        depart: "14:39",
        to: "珠海站",
        arrive: "16:31",
        duration: "1 小时 52 分",
      },
    ],
  },
  {
    initial: "S",
    city: "深圳",
    color: "peach",
    train: "G1024",
    departDate: "12/18 周五",
    from: "深圳北",
    depart: "18:18",
    to: "珠海站",
    arrive: "20:14",
    detail: "最晚到，路上注意保暖。",
    duration: "1 小时 56 分",
  },
];

export interface ReturnStop {
  station: string;
  arrive: string;
  depart: string;
  who: string;
  highlight?: boolean;
}

export const returnStops: ReturnStop[] = [
  {
    station: "珠海",
    arrive: "—",
    depart: "15:39",
    who: "全体上车",
    highlight: true,
  },
  { station: "中山", arrive: "16:03", depart: "16:05", who: "—" },
  {
    station: "广州南",
    arrive: "16:36",
    depart: "16:39",
    who: "T、S 下车换乘",
    highlight: true,
  },
  {
    station: "韶关",
    arrive: "17:30",
    depart: "17:32",
    who: "L 直达",
    highlight: true,
  },
];

export interface TaxiRoute {
  route: string;
  distance: string;
  mode: string;
  time: string;
  fare: string;
}

export const taxiRoutes: TaxiRoute[] = [
  {
    route: "珠海站 → 小满公寓",
    distance: "约 10km",
    mode: "打车",
    time: "25 分钟",
    fare: "¥35–45",
  },
  {
    route: "公寓 ↔ 海洋王国",
    distance: "3.8km",
    mode: "打车",
    time: "10 分钟",
    fare: "¥15–20",
  },
  {
    route: "公寓 ↔ 励骏庞都",
    distance: "1.9km",
    mode: "打车",
    time: "5 分钟",
    fare: "¥10",
  },
  {
    route: "公寓 ↔ 芒洲湿地",
    distance: "约 7.5km",
    mode: "打车",
    time: "15 分钟",
    fare: "¥28–35",
  },
  {
    route: "珠海站 ↔ 长隆站",
    distance: "—",
    mode: "珠机城际",
    time: "约 12 分钟",
    fare: "¥11",
  },
];

export interface StayFact {
  label: string;
  value: ReactNode;
}

export const stayFacts: StayFact[] = [
  {
    label: "地址",
    value: "珠海市香洲区横琴镇彩虹路 2 号（横琴新家园）",
  },
  {
    label: "入住 / 退房",
    value: (
      <>
        12/18 <strong>14:00 后</strong>入住（需提前联系房东拿密码）；12/20{" "}
        <strong>12:00 前</strong>退房
      </>
    ),
  },
  {
    label: "吃饭",
    value: (
      <>
        <strong>小区对面就是中央汇美食街</strong>，步行 3 分钟
      </>
    ),
  },
  {
    label: "押金 / 条款",
    value:
      "押金 ¥200、不含早、不可做饭、不可带宠物（携程页面口径，出发前复核）",
  },
  {
    label: "周边",
    value: "横琴站 1.9km、励骏庞都 1.9km、横琴口岸 2.1km、珠海长隆站 3.6km",
  },
];

export const photoStamps: Array<{
  src: string;
  alt: string;
  caption: string;
}> = [
  {
    src: whaleSharkPhoto,
    alt: "长隆海洋王国鲸鲨馆水族箱实景",
    caption: "鲸鲨馆 · 巨型水族箱（D2 第一站）",
  },
  {
    src: fireworksPhoto,
    alt: "横琴海上空烟花秀实景",
    caption: "20:00 烟花秀 · 横琴海",
  },
  {
    src: oysterHotpotPhoto,
    alt: "横琴生蚝火锅",
    caption: "横琴蚝火锅 · D1 晚餐",
  },
];
