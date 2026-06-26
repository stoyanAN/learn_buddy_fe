import {Activity, FileText, HelpCircle, LayoutDashboard, LogOut, PenLine, Search, Settings, User} from "lucide-react";
import {DASHBOARD_NAVIGATION_PATHS} from "@/pages/dashboard/paths.ts";
import {useAuthStore} from "@/modules/auth/store/auth.store.ts";
import {NavLink} from "react-router";
import {useLogout} from "@/modules/auth/hooks/useLogout.ts";
import logo from "@/assets/logo.svg";

const MENU = [
    {
        label: 'Menu',
        items: [
            {icon: LayoutDashboard, label: 'Dashboard', path: DASHBOARD_NAVIGATION_PATHS.ROOT, badge: null},
            {icon: FileText, label: 'My Files', path: DASHBOARD_NAVIGATION_PATHS.LIBRARY, badge: 7},
            {icon: Search, label: 'Study sessions', path: DASHBOARD_NAVIGATION_PATHS.SESSIONS, badge: null},
            {icon: HelpCircle, label: 'Questions', path: DASHBOARD_NAVIGATION_PATHS.QUESTIONS, badge: 24},
        ]
    },
    {
        label: 'Insights',
        items: [
            {icon: Activity, label: 'Analytics', path: DASHBOARD_NAVIGATION_PATHS.ANALYTICS, badge: null},
            {icon: PenLine, label: 'Notes', path: DASHBOARD_NAVIGATION_PATHS.NOTES, badge: null},
        ]
    },
    {
        label: 'Account',
        items: [
            {icon: User, label: 'Profile', path: DASHBOARD_NAVIGATION_PATHS.PROFILE, badge: null},
            {icon: Settings, label: 'Settings', path: DASHBOARD_NAVIGATION_PATHS.SETTINGS, badge: null},
        ]
    },
]

export function Sidebar() {
    const user = useAuthStore(state => state.user)
    const logoutUser = useLogout();

    const initials = user?.firstName[0] + '.' + user?.lastName[0] + '.';

    return (
        <aside className="flex flex-col bg-surface border-r border-border/20 w-[220px] min-h-screen py-5">

            {/* Logo */}
            <div className="flex items-center gap-2.5 px-5 pb-6 font-mono text-sm text-accent-glow tracking-widest">
                <img width={25} height={25} src={logo} alt="Learn Buddy logo"/>
                Learn Buddy
            </div>

            {/* Nav sections */}
            <div className="flex flex-col gap-6 flex-1 overflow-y-auto">
                {MENU.map(section => (
                    <div key={section.label} className="px-3">

                        {/* Section label */}
                        <p className="text-[10px] font-medium tracking-[.1em] uppercase text-muted px-2 mb-1.5">
                            {section.label}
                        </p>

                        {/* Nav items */}
                        {section.items.map(({icon: Icon, label, path, badge}) => (
                            <NavLink
                                key={path}
                                to={path}
                                className={({isActive}) =>
                                    `flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] mb-0.5 transition-all duration-150 ${
                                        isActive
                                            ? 'bg-accent/15 text-accent-glow'
                                            : 'text-secondary hover:bg-accent/10 hover:text-primary'
                                    }`
                                }
                            >
                                <Icon className="w-[15px] h-[15px] shrink-0" strokeWidth={1.8}/>
                                {label}
                                {badge && (
                                    <span
                                        className="ml-auto bg-accent/25 text-accent-glow text-[10px] font-medium px-1.5 py-0.5 rounded-full">
                    {badge}
                  </span>
                                )}
                            </NavLink>
                        ))}

                    </div>
                ))}
            </div>

            {/* User section */}
            <div className="mt-auto mx-3 pt-4 border-t border-border/20 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                    <div
                        className="w-8 h-8 rounded-full bg-accent-dim flex items-center justify-center text-[12px] font-medium text-accent-glow shrink-0">
                        {initials}
                    </div>
                    <div>
                        <p className="text-[13px] font-medium text-primary leading-none mb-0.5">{user?.firstName}</p>
                        <p className="text-[11px] text-muted">Pro plan</p>
                    </div>
                </div>
                <button
                    onClick={() => logoutUser.mutate()}
                    className="text-muted hover:text-primary transition-colors"
                    title="Sign out"
                >
                    <LogOut className="w-4 h-4" strokeWidth={1.8}/>
                </button>
            </div>

        </aside>
    )
}
