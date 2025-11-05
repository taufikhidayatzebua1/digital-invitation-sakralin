import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-background py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-playfair font-bold mb-4">Sakralin</h3>
            <p className="text-background/70 max-w-md">
              Platform undangan pernikahan digital premium dengan efek parallax sinematik untuk momen sakral Anda.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Produk</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#" className="hover:text-secondary transition-colors">Template</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Fitur</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Harga</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#" className="hover:text-secondary transition-colors">Tentang Kami</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Kontak</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Blog</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">
            © 2025 Sakralin. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-background/60 text-sm">
            <span>Dibuat dengan</span>
            <Heart className="w-4 h-4 text-secondary fill-secondary" />
            <span>untuk momen spesial Anda</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
