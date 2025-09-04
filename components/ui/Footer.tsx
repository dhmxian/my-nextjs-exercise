

import Link from "next/link";
const Footer = () => {
  return (
    <footer className="w-full bg-pink-100 text-pink-600 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-2">Về chúng tôi</h3>
          <p className="text-sm">Chào mừng bạn đến với dh shop! Chúng tôi cung cấp các sản phẩm chất lượng với dịch vụ tận tâm.</p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Liên kết nhanh</h3>
          <ul className="space-y-1 text-sm">
            <li><Link href="/" className="hover:text-pink-400 transition-colors">Trang chủ</Link></li>
            <li><Link href="/blog" className="hover:text-pink-400 transition-colors">Blog</Link></li>
            <li><Link href="/products" className="hover:text-pink-400 transition-colors">Sản phẩm</Link></li>
            <li><Link href="/customer/profile" className="hover:text-pink-400 transition-colors">Tài khoản</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Liên hệ</h3>
          <ul className="text-sm space-y-1">
            <li>Email: <a href="mailto:info@dhshop.com" className="hover:text-pink-400 transition-colors">info@dhshop.com</a></li>
            <li>Hotline: <a href="tel:0123456789" className="hover:text-pink-400 transition-colors">0123 456 789</a></li>
            <li>Địa chỉ: 123 Đường Đào Duy Từ, TP. Đà Nẵng</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-pink-400 py-2 border-t border-pink-200">© {new Date().getFullYear()} dh shop. All rights reserved.</div>
    </footer>
  );
};

export default Footer;