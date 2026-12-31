"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconLayoutDashboard,
  IconListCheck,
  IconCalendar,
  IconTarget,
  IconChartBar,
  IconSparkles,
  IconSettings,
  IconLayoutSidebar,
  IconPlant2,
} from "@tabler/icons-react";
import { userMock } from "@/features/onboarding/mock";
import { cn } from "@/lib/utils/cn";

const groups = [
  [
    ["/dashboard", "Dashboard", IconLayoutDashboard],
    ["/habits", "Mis hábitos", IconListCheck],
    ["/calendar", "Calendario", IconCalendar],
  ],
  [
    ["/goals", "Objetivos", IconTarget],
    ["/stats", "Estadísticas", IconChartBar],
    ["/insights", "Insights", IconSparkles],
  ],
] as const;

export function Sidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const path = usePathname();
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh flex-col shrink-0 border-r border-[#eaeaf2] bg-white px-4 py-7 md:flex overflow-auto",
        collapsed ? "w-20" : "w-[216px] xl:w-[242px]",
      )}
    >
      <div
        className={cn(
          "flex items-center px-1 justify-between",
          collapsed && "flex-col gap-5",
        )}
      >
        <Link
          href="/dashboard"
          aria-label="Flowhabit"
          className="flex items-center gap-2 text-[1.4rem] font-bold tracking-[-.05em]"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-white">
            <IconPlant2 size={24} />
          </span>
          {!collapsed && "Flowhabit"}
        </Link>
        <button
          onClick={onToggle}
          aria-label={collapsed ? "Expandir menú" : "Contraer menú"}
          className="text-muted hover:text-primary p-1"
        >
          <IconLayoutSidebar size={19} />
        </button>
      </div>
      <nav aria-label="Principal" className="mt-10 flex-1">
        {groups.map((links, i) => (
          <div key={i} className="mb-8 space-y-1">
            {!collapsed && (
              <p className="px-4 pb-2 text-xs font-semibold uppercase tracking-widest text-[#7b7c94]">
                {i ? "Progreso" : "Menú"}
              </p>
            )}
            {links.map(([href, label, Icon]) => {
              const active = path === href || path.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  title={label}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl py-3 px-4 text-[.96rem] font-medium",
                    collapsed && "justify-center px-0",
                    active
                      ? "bg-[#eeebff] text-[#5845d8] font-semibold"
                      : "text-[#626379] hover:bg-surface-hover",
                  )}
                >
                  <Icon size={21} stroke={1.8} />
                  {!collapsed && label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <Link
        href="/settings"
        title="Ajustes"
        className={cn(
          "flex items-center gap-3 p-3 text-[#626379] font-medium hover:text-primary",
          collapsed && "justify-center",
        )}
      >
        <IconSettings size={21} />
        {!collapsed && "Ajustes"}
      </Link>
      <Link
        href="/settings"
        aria-label="Perfil"
        className={cn(
          "flex items-center gap-3 mt-4 border-t border-[#eeeef5] pt-5 px-2",
          collapsed && "px-0 justify-center",
        )}
      >
        <span className="rounded-full bg-[#e7e1ff] text-[#5845d8] text-sm font-bold size-10 grid place-items-center">
          {userMock.avatarInitials}
        </span>
        {!collapsed && (
          <div className="text-sm">
            <b>
              {userMock.firstName} {userMock.lastName}
            </b>
            <p className="text-muted">Mi perfil</p>
          </div>
        )}
      </Link>
    </aside>
  );
}
