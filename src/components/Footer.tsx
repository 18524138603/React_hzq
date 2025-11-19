import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-pink-50 text-gray-800 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-pink-500">Portfolio</h3>
            <p className="text-gray-600">
              展示我的项目和博客作品集
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-700">快速链接</h4>
            <ul className="space-y-2 text-gray-600">
              <li>
                <Link to="/projects" className="hover:text-pink-500 transition-colors">
                  项目
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-pink-500 transition-colors">
                  博客
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-pink-500 transition-colors">
                  联系
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-700">联系方式</h4>
            <p className="text-gray-600">
              Email: example@email.com
            </p>
            <p className="text-gray-600">
              GitHub: github.com/example
            </p>
          </div>
        </div>
        
        <div className="border-t border-pink-200 mt-8 pt-8 text-center text-gray-600">
          <p>&copy; 2024 Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

