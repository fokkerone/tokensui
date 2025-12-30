import { useCallback, useRef, useState } from 'react';
import Logo from '@/assets/svg/logo';
import { Container } from '@/registry/default/components/container/container';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useScrollDirection } from '@/hooks/use-scroll-direction';
import { CommandMenu } from '@/components/command-menu';
import styles from './header.module.css';
import { FullscreenMegaMenu } from './megamenu';
import { ThemeToggleButton, useThemeTransition } from './theme-toggle';

const navItems = [
  { label: 'Components', href: '/ui', hasMegaMenu: true },
  { label: 'Blocks', href: '/blocks' },
  { label: 'Docs', href: '/docs' },
  { label: 'Examples', href: '/examples' },
];

export function Header() {
  const { isVisible } = useScrollDirection();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const { setTheme, theme } = useTheme();
  const { startTransition } = useThemeTransition();

  const handleThemeToggle = useCallback(() => {
    const newMode = theme === 'dark' ? 'light' : 'dark';

    startTransition(() => {
      setTheme(newMode);
    });
  }, [theme, setTheme, startTransition]);

  const handleNavHover = (index: number, hasMegaMenu?: boolean) => {
    setHoveredIndex(index);
    if (hasMegaMenu) {
      setMegaMenuOpen(true);
    } else {
      setMegaMenuOpen(false);
    }
  };

  const handleNavLeave = () => {
    // Highlight and mega menu stay visible until another item is hovered
  };

  const closeMegaMenu = () => {
    setMegaMenuOpen(false);
  };

  return (
    <div className={`${styles.root}`}>
      <motion.header
        className="fixed top-0 left-0 right-0 z-200"
        initial={{ y: 0 }}
        animate={{ y: megaMenuOpen || isVisible ? 0 : -100 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      >
        <Container className="">
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <motion.a href="/" className="relative z-10" whileHover={{ scale: 1.25 }} transition={{ duration: 0.5 }}>
              <Logo className={` ${megaMenuOpen ? 'fill-primary' : 'text-background/80 hover:text-background'}`} />
            </motion.a>
            {/* Desktop Navigation with Icons */}
            <nav
              ref={navRef}
              className={`group/mainnav hidden lg:flex items-center rounded-full pl-1 pr-6 py-1 transition-colors duration-300 ${
                megaMenuOpen ? 'bg-transparent' : 'bg-foreground'
              }`}
              onMouseLeave={handleNavLeave}
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className={`relative px-7 py-3 font-body text-sm font-medium tracking-wide transition-colors 
                    `}
                  onMouseEnter={() => handleNavHover(index, item.hasMegaMenu)}
                  onClick={(e) => {
                    if (item.hasMegaMenu) {
                      e.preventDefault();
                      setMegaMenuOpen(!megaMenuOpen);
                    }
                  }}
                >
                  {/* Single Animated Highlight */}
                  {hoveredIndex === index && (
                    <motion.span
                      layoutId="nav-highlight"
                      className={`absolute inset-0 rounded-full bg-background/20 ${
                        megaMenuOpen ? 'bg-primary' : 'text-shadow-pink-400/80 hover:text-background'
                      }`}
                      transition={{
                        type: 'spring',
                        stiffness: 120,
                        damping: 20,
                        mass: 1.2,
                      }}
                    />
                  )}

                  <span
                    className={`relative z-10 
                        ${megaMenuOpen ? 'dark:text-primary' : 'text-background/80 hover:text-background'} 
                        ${megaMenuOpen && hoveredIndex === index ? 'dark:text-(--mainnav-bg)!' : 'text-background/80 hover:text-background'}`}
                  >
                    {item.label}
                  </span>
                </motion.a>
              ))}

              {/* Divider */}
              <div className="w-px h-6 mx-8 bg-background/20" />

              {/* Icons inside nav bar */}
              {/* <motion.button
                className={`p-2.5 transition-colors text-background/70 hover:text-background 
                        ${megaMenuOpen ? 'text-indigo-400' : 'text-background/80 hover:text-background'} 
                `}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Suche"
              > 
                <Search className="w-5 h-5" />
              </motion.button>

              */}
              <motion.button
                className={`p-2.5 transition-colors text-background/70 hover:text-background 
                        ${megaMenuOpen ? 'text-primary hover:text-primary/70' : 'text-background/80 hover:text-background'} 
                `}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Konto"
              >
                <User className="w-5 h-5" />
              </motion.button>

              <CommandMenu
                className={`p-2.5 transition-colors text-background/70 hover:text-background 
                        ${megaMenuOpen ? 'text-indigo-400' : 'text-background/80 hover:text-background'} 
                `}
              />
              <ThemeToggleButton
                theme={theme as 'light' | 'dark'}
                onClick={handleThemeToggle}
                variant="polygon"
                start="center"
              />
              <motion.button
                className="p-2.5 relative transition-colors text-background/70 hover:text-background"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Warenkorb"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[10px] font-medium rounded-full flex items-center justify-center bg-background text-foreground">
                  2
                </span>
              </motion.button>
            </nav>
            {/* Mobile Icons & Menu Toggle */}
            <div className="flex lg:hidden items-center gap-2 bg-foreground rounded-full px-2 py-1">
              <motion.button
                className="p-2 text-background/70 hover:text-background transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Suche"
              >
                <Search className="w-5 h-5" />
              </motion.button>
              <motion.button
                className="p-2 text-background/70 hover:text-background transition-colors relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Warenkorb"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-background text-foreground text-[10px] font-medium rounded-full flex items-center justify-center">
                  2
                </span>
              </motion.button>
              <motion.button
                className="p-2 text-background/70 hover:text-background transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Menü"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>
        </Container>
      </motion.header>

      {/* Fullscreen Mega Menu */}
      <AnimatePresence>{megaMenuOpen && <FullscreenMegaMenu onClose={closeMegaMenu} />}</AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-foreground/20 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 w-full max-w-sm h-full bg-background shadow-mega z-50 lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            >
              <div className="pt-28 px-8">
                <nav className="space-y-2">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      className="block py-4 font-display text-3xl text-foreground border-b border-border/30"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for content */}
      <div className="h-24" />
    </div>
  );
}
