"use client";

import Link from "next/link";
import { Container } from "@/registry/default/components/container/container";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { sitemapConfig } from "@/config/sitemap";
import { useNavigation } from "./nav/navigation-context";

interface FullscreenMegaMenuProps {
  onClose?: () => void;
}

const radixComponents =
  sitemapConfig.docsNav.find(
    (section) => section.title === "Components",
  )?.items || [];

const quickLinks = [
  { label: "All Components", href: "/ui" },
  { label: "Blocks", href: "/blocks" },
  { label: "Documentation", href: "/docs" },
  { label: "MCP Agentic AI", href: "/docs" },
  { label: "Changelog", href: "/docs/changelog" },
];

export function FullscreenMegaMenu({ onClose }: FullscreenMegaMenuProps) {
  const { closeMegaMenu } = useNavigation();
  const handleClose = onClose ?? closeMegaMenu;

  return (
    <motion.div
      className={`fixed inset-0 z-40 bg-(--mainnav-bg) overflow-auto`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <MegaMenuContent onNavigate={handleClose} />
    </motion.div>
  );
}

export function MegaMenuContent({ onNavigate }: { onNavigate?: () => void }) {
  const handleClose = onNavigate;

  return (
      <Container className="pt-24 pb-24">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-white/60">
            Base UI
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-white mt-4">
            All Components
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
              {radixComponents.map((component, index) => (
                <motion.div
                  key={component.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.02, duration: 0.3 }}
                >
                  <Link
                    href={component.href || "#"}
                    className="group flex  items-baseline gap-2 py-[0.5vh] text-white/80 hover:text-white transition-colors"
                    onClick={handleClose}
                  >
                    <span className="font-body text-md group-hover:underline decoration-1 underline-offset-4">
                      {component.title}
                    </span>
                    {component.new && (
                      <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium bg-green-500/20 text-green-400 rounded">
                        NEW
                      </span>
                    )}
                    {component.update && (
                      <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium bg-blue-500/20 text-blue-400 rounded">
                        UPDATE
                      </span>
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <motion.div
            className="lg:col-span-3 lg:border-l lg:border-white/20 lg:pl-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h4 className="font-body text-xs font-medium uppercase tracking-[0.2em] text-white/60 mb-8">
              Quicklinks
            </h4>
            <nav className="space-y-1">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="group flex items-center justify-between py-4 border-b border-white/20 text-white hover:text-white/70 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + index * 0.05, duration: 0.4 }}
                  whileHover={{ x: 8 }}
                >
                  <span className="font-display text-xl">{link.label}</span>
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
            </nav>

            {/* CTA */}
            <motion.div
              className="mt-12 p-6 bg-white/10 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <p className="font-body text-sm text-white/60 mb-4">
                Nicht sicher, was zu Ihnen passt?
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-3 font-body text-base font-medium text-white group"
              >
                <span className="group-hover:underline">
                  Kostenlose Beratung
                </span>
                <motion.span
                  className="text-xl"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </Container>
  );
}
