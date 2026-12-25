import type { Icon } from "@phosphor-icons/react";
import {
  BankIcon,
  BuildingsIcon,
  CheckCircleIcon,
  CloudArrowUpIcon,
  CodeIcon,
  DevicesIcon,
  FactoryIcon,
  FlaskIcon,
  GraduationCapIcon,
  HeartbeatIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SparkleIcon,
  StorefrontIcon,
  UsersThreeIcon,
  WrenchIcon,
} from "@phosphor-icons/react/ssr";

// Icons from Phosphor (https://phosphoricons.com, MIT). To change one, pick a new icon on the
// site and swap its import here. The names are what `icon` uses in src/lib/site.ts.
const icons = {
  bespoke: CodeIcon,
  application: DevicesIcon,
  security: ShieldCheckIcon,
  innovation: FlaskIcon,
  ai: SparkleIcon,
  ecommerce: StorefrontIcon,
  devops: CloudArrowUpIcon,
  team: UsersThreeIcon,
  support: WrenchIcon,
  healthcare: HeartbeatIcon,
  finance: BankIcon,
  retail: ShoppingBagIcon,
  education: GraduationCapIcon,
  industrial: FactoryIcon,
  property: BuildingsIcon,
  rocket: RocketLaunchIcon,
  check: CheckCircleIcon,
} satisfies Record<string, Icon>;

export type IconName = keyof typeof icons;

export default function ServiceIcon({
  name,
  className = "h-11 w-11 rounded-xl bg-blue/10 text-blue",
  size = 24,
}: {
  name: IconName;
  className?: string;
  size?: number;
}) {
  const Glyph = icons[name];
  return (
    <span className={`grid shrink-0 place-items-center ${className}`} aria-hidden="true">
      <Glyph size={size} weight="duotone" />
    </span>
  );
}
