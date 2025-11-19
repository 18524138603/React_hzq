import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const NavLinks = () => (
    <>
      <Link
        to="/"
        onClick={closeMobileMenu}
        className="text-gray-700 hover:text-pink-500 transition-colors"
      >
        首页
      </Link>
      <Link
        to="/projects"
        onClick={closeMobileMenu}
        className="text-gray-700 hover:text-pink-500 transition-colors"
      >
        项目
      </Link>
      <Link
        to="/blog"
        onClick={closeMobileMenu}
        className="text-gray-700 hover:text-pink-500 transition-colors"
      >
        博客
      </Link>
      <Link
        to="/contact"
        onClick={closeMobileMenu}
        className="text-gray-700 hover:text-pink-500 transition-colors"
      >
        联系
      </Link>
      {isAuthenticated && (
        <Link
          to="/admin"
          onClick={closeMobileMenu}
          className="text-gray-700 hover:text-pink-500 transition-colors"
        >
          管理后台
        </Link>
      )}
    </>
  );

  const AuthButtons = () =>
    isAuthenticated ? (
      <div className="flex items-center gap-4">
        <span className="text-gray-700 whitespace-nowrap">
          欢迎, {user?.username}
        </span>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors"
        >
          登出
        </button>
      </div>
    ) : (
      <div className="flex items-center gap-4">
        <Link
          to="/login"
          onClick={closeMobileMenu}
          className="px-4 py-2 text-pink-500 border border-pink-300 rounded hover:bg-pink-50 transition-colors"
        >
          登录
        </Link>
        <Link
          to="/register"
          onClick={closeMobileMenu}
          className="px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors"
        >
          注册
        </Link>
      </div>
    );

  return (
    <header className="bg-white shadow-sm">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-bold text-pink-500"
            onClick={closeMobileMenu}
          >
            Portfolio
          </Link>

          {/* 桌面导航 */}
          <div className="hidden md:flex items-center gap-6">
            <NavLinks />
            <AuthButtons />
          </div>

          {/* 移动端汉堡按钮 */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-pink-500 hover:bg-pink-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-pink-400"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label="打开主菜单"
          >
            <span className="sr-only">打开主菜单</span>
            <svg
              className={`h-6 w-6 ${isMobileMenuOpen ? 'hidden' : 'block'}`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
            <svg
              className={`h-6 w-6 ${isMobileMenuOpen ? 'block' : 'hidden'}`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* 移动端抽屉菜单 */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 border-t border-gray-100 pt-4 space-y-4">
            <div className="flex flex-col gap-3">
              <NavLinks />
            </div>
            <div className="mt-4">
              <AuthButtons />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

