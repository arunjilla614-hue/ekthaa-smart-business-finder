import { Heart, MapPin, Globe, ExternalLink, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] mt-16 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-primary-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <MapPin size={14} className="text-white" />
              </div>
              <div>
                <span className="text-sm font-bold text-white">Ekthaa</span>
                <span className="text-sm font-bold gradient-text-static ml-1">Finder</span>
              </div>
            </Link>
            <p className="text-xs text-surface-600 max-w-xs leading-relaxed mb-4">
              Discover local businesses, explore catalogues, and find the best deals near you. Powered by AI for smart recommendations.
            </p>
            <div className="flex items-center gap-2">
              {[Globe, ExternalLink, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.05] flex items-center justify-center hover:bg-primary-500/10 hover:border-primary-500/20 transition-all">
                  <Icon size={14} className="text-surface-600 hover:text-primary-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-surface-400 uppercase tracking-wider mb-3">Company</h4>
            <div className="space-y-2">
              {['About Us', 'Careers', 'Blog', 'Press Kit'].map(link => (
                <a key={link} href="#" className="block text-xs text-surface-600 hover:text-primary-300 transition-colors">{link}</a>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-bold text-surface-400 uppercase tracking-wider mb-3">Support</h4>
            <div className="space-y-2">
              {['Help Centre', 'Privacy Policy', 'Terms of Service', 'Contact Us'].map(link => (
                <a key={link} href="#" className="block text-xs text-surface-600 hover:text-primary-300 transition-colors">{link}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="divider-gradient" />
      </div>
    </footer>
  );
}
