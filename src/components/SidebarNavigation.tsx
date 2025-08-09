import React, { useState } from "react";
import {
  SparklesIcon,
  ColumnsIcon,
  SearchCircleIcon,
  PlayCircleIcon,
  PhotoIcon,
  CompassIcon,
  CalendarDaysIcon,
  TrendingUpIcon,
  ListChecksIcon,
  GlobeAltIcon,
  MenuIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "./IconComponents";
import { AIIcon, CollapseIcon, ExpandIcon } from "./ProfessionalIcons";

type ActiveTab =
  | "generator"
  | "canvas"
  | "channelAnalysis"
  | "history"
  | "search"
  | "strategy"
  | "calendar"
  | "trends"
  | "youtubeStats"
  | "thumbnailMaker"
  | "studioHub"
  | "creativity";

interface SidebarNavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  user: any;
  onSignInRequired?: () => void;
  onExpandedChange?: (expanded: boolean) => void;
  tabStates?: Record<ActiveTab, {
    inputs?: any;
    outputs?: any;
    loading?: boolean;
    error?: string | null;
    lastUpdated?: Date;
  }>;
}

interface NavigationItem {
  id: ActiveTab;
  label: string;
  icon: React.ReactNode;
  requiresAuth: boolean;
  group: "create" | "intelligence" | "planning";
}

export const SidebarNavigation: React.FC<SidebarNavigationProps> = ({
  activeTab,
  setActiveTab,
  user,
  onSignInRequired,
  onExpandedChange,
  tabStates,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleToggleExpanded = () => {
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);
    onExpandedChange?.(newExpanded);
  };

  const navigationItems: NavigationItem[] = [
    // CREATE
    {
      id: "studioHub",
      label: "Studio Hub",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
        </svg>
      ),
      requiresAuth: false,
      group: "create",
    },
    {
      id: "generator",
      label: "Generator",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
        </svg>
      ),
      requiresAuth: false,
      group: "create",
    },
    {
      id: "canvas",
      label: "Canvas",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 8.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v8.25A2.25 2.25 0 006 16.5h2.25m8.25-8.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-7.5A2.25 2.25 0 018.25 18v-1.5m8.25-8.25h-6a2.25 2.25 0 00-2.25 2.25v6" />
        </svg>
      ),
      requiresAuth: false,
      group: "create",
    },
    {
      id: "creativity",
      label: "Creativity",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
        </svg>
      ),
      requiresAuth: false,
      group: "create",
    },
    {
      id: "thumbnailMaker",
      label: "Thumbnails",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      ),
      requiresAuth: false,
      group: "create",
    },
    // INTELLIGENCE
    {
      id: "trends",
      label: "Trends",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
        </svg>
      ),
      requiresAuth: false,
      group: "intelligence",
    },
    {
      id: "channelAnalysis",
      label: "YT Analysis",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
        </svg>
      ),
      requiresAuth: false,
      group: "intelligence",
    },
    {
      id: "strategy",
      label: "Strategy",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      requiresAuth: false,
      group: "intelligence",
    },
    // PLANNING
    {
      id: "calendar",
      label: "Calendar",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zM15 15h.008v.008H15V15zm0 2.25h.008v.008H15v-.008zM16.5 15h.008v.008H16.5V15zm0 2.25h.008v.008H16.5v-.008z" />
        </svg>
      ),
      requiresAuth: false,
      group: "planning",
    },
    {
      id: "history",
      label: "History",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      requiresAuth: false,
      group: "planning",
    },
    {
      id: "youtubeStats",
      label: "YT Stats",
      icon: (
        <svg className="w-5 h-5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
        </svg>
      ),
      requiresAuth: false,
      group: "planning",
    },
    // HIDDEN: Web Search tab - See WEB_SEARCH_RESTORATION_GUIDE.md for re-enabling instructions
    // {
    //   id: "search",
    //   label: "Web Search",
    //   icon: (
    //     <img
    //       src="/public/icons/web-search.webp"
    //       alt="Web Search"
    //       className="w-5 h-5 object-contain transition-all duration-200"
    //       style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
    //     />
    //   ),
    //   requiresAuth: false,
    //   group: "planning",
    // },
  ];

  const groupedItems = {
    create: navigationItems.filter((item) => item.group === "create"),
    intelligence: navigationItems.filter((item) => item.group === "intelligence"),
    planning: navigationItems.filter((item) => item.group === "planning"),
  };

  const handleTabClick = (tabId: ActiveTab, requiresAuth: boolean) => {
    if (requiresAuth && !user && onSignInRequired) {
      onSignInRequired();
      return;
    }
    setActiveTab(tabId);

    // Scroll to top when switching tabs
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  };

  const GroupHeader: React.FC<{ title: string }> = ({ title }) => (
    <div className={`px-3 py-2 ${isExpanded ? 'block' : 'hidden'}`}>
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
        {title}
      </h3>
    </div>
  );

  const NavigationGroup: React.FC<{ 
    title: string; 
    items: NavigationItem[];
    showDivider?: boolean;
  }> = ({ title, items, showDivider = true }) => (
    <div className="mb-1">
      <GroupHeader title={title} />
      <div className="space-y-1 px-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabClick(item.id, item.requiresAuth)}
            data-tab={item.id}
            data-tour={`${item.id}-tab`}
            className={`
              w-full 
              flex 
              items-center 
              ${isExpanded ? 'px-3 py-2.5' : 'px-3 py-3 justify-center'} 
              rounded-lg 
              transition-all 
              duration-200 
              group
              relative
              ${
                activeTab === item.id
                  ? "bg-gradient-to-r from-sky-600/20 to-blue-600/20 text-sky-300 shadow-lg border border-sky-500/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }
            `}
            title={!isExpanded ? item.label : undefined}
          >
            {activeTab === item.id && (
              <div className="absolute left-0 w-1 h-8 bg-gradient-to-b from-sky-400 to-blue-500 rounded-r-full" />
            )}
            <div className={`flex-shrink-0 ${activeTab === item.id ? 'text-sky-300' : 'text-slate-400 group-hover:text-slate-200'} transition-colors`}>
              {item.icon}
            </div>
            {isExpanded && (
              <>
                <span className="ml-3 font-medium text-sm truncate">
                  {item.label}
                </span>
                <div className="ml-auto flex items-center space-x-1">
                  {/* Saved state indicator */}
                  {tabStates?.[item.id]?.outputs && (
                    <div
                      className="w-2 h-2 bg-green-400 rounded-full"
                      title={`Saved data from ${tabStates[item.id]?.lastUpdated?.toLocaleTimeString() || 'recent session'}`}
                    />
                  )}
                  {/* Loading indicator */}
                  {tabStates?.[item.id]?.loading && (
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  )}
                  {/* Auth required indicator */}
                  {item.requiresAuth && !user && (
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                  )}
                </div>
              </>
            )}
          </button>
        ))}
      </div>
      {showDivider && <div className="my-4 mx-4 border-t border-slate-700/50" />}
    </div>
  );

  return (
    <>

      {/* Sidebar */}
      <div
        className={`
          ${isExpanded ? 'w-64' : 'w-16'}
          min-h-screen
          bg-slate-900/95
          backdrop-blur-sm
          border-r
          border-slate-700/50
          transition-all
          duration-300
          ease-in-out
          shadow-2xl
          flex-shrink-0
          fixed
          top-0
          left-0
          z-50
          block
        `}
      >
        {/* Header */}
        <div className="p-3 border-b border-slate-700/50">
          {/* Toggle Button - Positioned below fixed header */}
          <div className="flex justify-end mt-24">
            <button
              onClick={handleToggleExpanded}
              className="group flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-700/90 hover:from-slate-700 hover:to-slate-600 text-slate-300 hover:text-white border border-slate-600/40 hover:border-sky-400/50 transition-all duration-300 shadow-xl hover:shadow-2xl backdrop-blur-md hover:scale-105 active:scale-95"
              title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
            >
              <div className="transition-transform duration-200 group-hover:scale-110">
                {isExpanded ? (
                  <CollapseIcon className="h-5 w-5" />
                ) : (
                  <ExpandIcon className="h-5 w-5" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 py-2 overflow-y-auto">
          <NavigationGroup title="CREATE" items={groupedItems.create} />
          <NavigationGroup title="INTELLIGENCE" items={groupedItems.intelligence} />
          <NavigationGroup title="PLANNING" items={groupedItems.planning} showDivider={false} />
        </div>
      </div>
    </>
  );
};

export default SidebarNavigation;
