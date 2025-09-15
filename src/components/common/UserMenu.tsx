// src/components/common/UserMenu.tsx
import { useState, useRef, useEffect } from "react";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import Link from "next/link";

interface User {
  name?: string;
  email?: string;
  avatar?: string;
  role?: 'user' | 'admin' | 'pro' | 'enterprise';
  plan?: 'free' | 'pro' | 'enterprise';
}

interface UserMenuProps {
  isLoggedIn: boolean;
  user?: User;
  onSignOut?: () => void;
  showNotifications?: boolean;
  className?: string;
}

interface MenuItem {
  key: string;
  label: string;
  href?: string;
  icon: React.ReactNode;
  action?: () => void;
  badge?: string | number;
  divider?: boolean;
  role?: string[];
}

export default function UserMenu({ 
  isLoggedIn, 
  user,
  onSignOut,
  showNotifications = true,
  className = ""
}: UserMenuProps) {
  const { t } = useTranslation("common");
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [notifications] = useState(3); // 模拟通知数量
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 点击外部关闭下拉菜单
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // 菜单项配置
  const menuItems: MenuItem[] = [
    {
      key: 'dashboard',
      label: t('nav.dashboard', '仪表板'),
      href: '/dashboard',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h2a2 2 0 012 2v2H8V5z" />
        </svg>
      )
    },
    {
      key: 'profile',
      label: t('nav.profile', '个人资料'),
      href: '/profile',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
    {
      key: 'reports',
      label: t('nav.reports', '我的报告'),
      href: '/reports',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      key: 'billing',
      label: t('nav.billing', '账单管理'),
      href: '/billing',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
      role: ['pro', 'enterprise']
    },
    {
      key: 'admin',
      label: t('nav.admin', '管理面板'),
      href: '/admin',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      role: ['admin']
    },
    {
      key: 'divider1',
      label: '',
      divider: true,
      icon: null
    },
    {
      key: 'settings',
      label: t('nav.settings', '设置'),
      href: '/settings',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      key: 'help',
      label: t('nav.help', '帮助支持'),
      href: '/help',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      key: 'divider2',
      label: '',
      divider: true,
      icon: null
    },
    {
      key: 'signout',
      label: t('auth.sign_out', '退出登录'),
      action: () => {
        setIsDropdownOpen(false);
        onSignOut?.();
      },
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      )
    }
  ];

  // 过滤菜单项根据用户角色
  const filteredMenuItems = menuItems.filter(item => {
    if (item.role && user?.role) {
      return item.role.includes(user.role);
    }
    return true;
  });

  const getPlanBadgeColor = (plan?: string) => {
    switch (plan) {
      case 'pro':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      case 'enterprise':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getInitials = (name?: string, email?: string) => {
    if (name) {
      return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
    if (email) {
      return email.slice(0, 2).toUpperCase();
    }
    return 'U';
  };

  // 未登录状态
  if (!isLoggedIn) {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <Link
          href="/auth/signin"
          className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
        >
          {t("auth.sign_in", "登录")}
        </Link>
        <Link
          href="/auth/signup"
          className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          {t("auth.sign_up", "注册")}
        </Link>
      </div>
    );
  }

  // 已登录状态
  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div className="flex items-center gap-3">
        {/* 通知图标 */}
        {showNotifications && (
          <button className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {notifications > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {notifications > 99 ? '99+' : notifications}
              </span>
            )}
          </button>
        )}

        {/* 用户头像按钮 */}
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
        >
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name || user.email || "User"}
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-medium text-sm">
                {getInitials(user?.name, user?.email)}
              </span>
            </div>
          )}
          
          <div className="hidden sm:block text-left">
            <div className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-32">
              {user?.name || user?.email?.split('@')[0] || "User"}
            </div>
            {user?.plan && (
              <div className={`text-xs px-1.5 py-0.5 rounded-full inline-block ${getPlanBadgeColor(user.plan)}`}>
                {user.plan.charAt(0).toUpperCase() + user.plan.slice(1)}
              </div>
            )}
          </div>

          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* 下拉菜单 */}
      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 py-2 z-50">
          {/* 用户信息头部 */}
          <div className="px-4 py-3 border-b border-gray-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name || user.email || "User"}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-medium">
                    {getInitials(user?.name, user?.email)}
                  </span>
                </div>
              )}
              
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {user?.name || "User"}
                </div>
                {user?.email && (
                  <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {user.email}
                  </div>
                )}
                {user?.plan && (
                  <div className={`text-xs px-2 py-0.5 rounded-full inline-block mt-1 ${getPlanBadgeColor(user.plan)}`}>
                    {user.plan.charAt(0).toUpperCase() + user.plan.slice(1)} Plan
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 菜单项 */}
          <div className="py-2">
            {filteredMenuItems.map((item) => {
              if (item.divider) {
                return (
                  <div key={item.key} className="my-2 border-t border-gray-200 dark:border-slate-600" />
                );
              }

              if (item.action) {
                return (
                  <button
                    key={item.key}
                    onClick={item.action}
                    className={`
                      w-full flex items-center gap-3 px-4 py-2 text-left text-sm
                      hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors
                      ${item.key === 'signout' 
                        ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20' 
                        : 'text-gray-700 dark:text-gray-300'
                      }
                    `}
                  >
                    {item.icon}
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-1 text-xs bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              }

              return (
                <Link
                  key={item.key}
                  href={item.href!}
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                >
                  {item.icon}
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* 底部快捷操作 */}
          <div className="px-4 py-3 border-t border-gray-200 dark:border-slate-700">
            <div className="flex gap-2">
              <Link
                href="/profile"
                onClick={() => setIsDropdownOpen(false)}
                className="flex-1 text-center bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
              >
                {t('nav.edit_profile', '编辑资料')}
              </Link>
              {user?.plan === 'free' && (
                <Link
                  href="/pricing"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex-1 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-colors"
                >
                  {t('nav.upgrade', '升级')}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


