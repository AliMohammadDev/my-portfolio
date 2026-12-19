'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUp, Code, Database, Download, ExternalLink, LayoutDashboard,
  Mail, MapPin, Menu, Moon, Phone, Server, ShoppingBag, Sun, X,
} from 'lucide-react';
import { experience, personalData, projects, services, skills, type Skill } from '../data';
import { format, LocalizedText, useLanguage } from '../lang';
import type { Translation } from '../lang/en';
import ContactForm from './ContactForm';
import { useTheme } from '../useTheme';

const navLinks = [
  { id: 'home', href: '#home' },
  { id: 'about', href: '#about' },
  { id: 'skills', href: '#skills' },
  { id: 'projects', href: '#projects' },
  { id: 'services', href: '#services' },
  { id: 'contact', href: '#contact' },
] as const;

function Navbar({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) {
  const { locale, t, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButton.current?.focus();
      }
    };
    const onOutsideClick = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const onResize = () => { if (desktop.matches) setIsOpen(false); };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onOutsideClick);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onOutsideClick);
      desktop.removeEventListener('change', onResize);
    };
  }, [isOpen]);

  return (
    <nav ref={nav} aria-label={t.nav.label} className={`site-nav ${scrolled || isOpen ? 'site-nav-solid' : ''}`}>
      <div className="page-container nav-content">
        <a href="#home" className="wordmark" dir="ltr" lang="en" aria-label={format(t.nav.homeLabel, { name: t.personal.name })} onClick={() => setIsOpen(false)}>
          Ali<span className="text-accent">.</span><span className="wordmark-suffix">dev</span>
        </a>
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => <a key={link.href} href={link.href} className="nav-link">{t.nav[link.id]}</a>)}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="language-toggle" onClick={() => setLocale(locale === 'en' ? 'ar' : 'en')}
            lang={locale === 'en' ? 'ar' : 'en'} dir={locale === 'en' ? 'rtl' : 'ltr'}
            aria-label={t.nav.switchLanguage} title={t.nav.switchLanguage}>
            {t.nav.languageName}
          </button>
          <button type="button" onClick={toggleTheme} className="icon-button theme-toggle"
            aria-label={isDark ? t.nav.lightMode : t.nav.darkMode} title={isDark ? t.nav.lightMode : t.nav.darkMode}>
            {isDark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
          <button ref={menuButton} type="button" className="icon-button md:hidden" onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu} aria-expanded={isOpen} aria-controls="mobile-navigation">
            {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div id="mobile-navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="mobile-navigation md:hidden">
            <div className="page-container grid grid-cols-2 gap-2 py-4">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="nav-link" onClick={() => setIsOpen(false)}>{t.nav[link.id]}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function SectionHeading({ children, subtitle }: { children: ReactNode; subtitle: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{subtitle}</p>
      <h2>{children}</h2>
    </div>
  );
}

function SkillCard({ id, level, index }: Skill & { index: number }) {
  const { t } = useLanguage();
  const name = t.skills.names[id];
  const reduceMotion = useReducedMotion();
  return (
    <div className="skill-row">
      <div className="flex items-center justify-between gap-4 mb-3">
        <bdi className="font-semibold">{name}</bdi>
        <bdi dir="ltr" className="text-muted text-sm font-mono">{level}%</bdi>
      </div>
      <div className="skill-track" role="meter" aria-label={format(t.skills.proficiency, { name })} aria-valuenow={level} aria-valuemin={0} aria-valuemax={100}>
        <motion.div className="skill-fill" initial={{ width: 0 }} whileInView={{ width: `${level}%` }}
          viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : index * 0.04 }} />
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const { t } = useLanguage();
  const copy = t.projects.items[project.id];
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <motion.article layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }} className="project-card surface group">
      <div className="project-image">
        {imageFailed ? (
          <div className="project-image-fallback"><Code size={42} aria-hidden="true" /><span>{copy.title}</span></div>
        ) : (
          <img src={project.image} alt={format(t.projects.preview, { title: copy.title })} style={{ objectPosition: project.imagePosition }} loading="lazy" decoding="async" onError={() => setImageFailed(true)} />
        )}
        <span className="project-category">{t.projects.categories[project.category]}</span>
      </div>
      <div className="project-content">
        <h3><bdi>{copy.title}</bdi></h3>
        <p className="text-muted project-description">{copy.description}</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => <bdi dir="ltr" key={tech} className="tech-tag">{tech}</bdi>)}
        </div>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={format(t.projects.visit, { title: copy.title })}>
            {t.projects.viewWebsite} <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

const serviceIcons = { Server, Code, LayoutDashboard, ShoppingBag };
const categories = (['all', 'saas', 'ecommerce', 'backend', 'wordpress', 'fullstack'] as const)
  .filter((category) => category === 'all' || projects.some((project) => project.category === category));

export default function Portfolio() {
  const { t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<keyof Translation['projects']['categories']>('all');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const filteredProjects = projects.filter((project) => activeTab === 'all' || project.category === activeTab);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <meta name="theme-color" content={isDark ? '#0b1220' : '#f8fafc'} />
      <a href="#main-content" className="skip-link">{t.common.skip}</a>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main id="main-content" tabIndex={-1}>
        <header id="home" className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="page-container relative">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="hero-content">
              <span className="availability"><span aria-hidden="true" />{t.hero.available}</span>
              <p className="hero-intro">{format(t.hero.intro, { name: t.personal.name })}</p>
              <h1>{t.hero.titleStart}{' '}<span className="gradient-text">{t.hero.titleHighlight}</span>{t.hero.titleEnd && <> {t.hero.titleEnd}</>}</h1>
              <p className="hero-description">{t.hero.description}</p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                <a href="#projects" className="button button-primary">{t.hero.viewProjects}</a>
                <a href="#contact" className="button button-secondary">{t.hero.talk} <Mail size={18} aria-hidden="true" /></a>
              </div>
              <div className="hero-details">
                <span><MapPin size={15} aria-hidden="true" />{t.personal.location}</span>
                <span><LocalizedText text={t.hero.experience} values={{ count: <bdi dir="ltr">{personalData.experienceYears}+</bdi> }} /></span>
                <span><LocalizedText text={t.hero.projects} values={{ count: <bdi dir="ltr">{personalData.projectsCount}+</bdi> }} /></span>
              </div>
            </motion.div>
          </div>
        </header>

        <section id="about" className="section-padding">
          <div className="page-container grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-start">
            <div className="about-visual">
              <div className="portrait-frame">
                <img src="https://res.cloudinary.com/dzvrf9xe3/image/upload/v1778487073/photo_2026-05-11_11-10-49_jkzdmf.jpg"
                  alt={t.about.imageAlt} loading="lazy" decoding="async" />
              </div>
              <div className="portrait-caption surface">
                <span className="icon-tile"><Database size={23} aria-hidden="true" /></span>
                <div><p className="font-bold">{t.about.caption}</p><p className="text-muted text-sm mt-1">{t.about.captionDetail}</p></div>
              </div>
            </div>
            <div>
              <SectionHeading subtitle={t.about.eyebrow}>{t.about.title}</SectionHeading>
              <p className="text-muted leading-relaxed mb-8">{format(t.personal.bio, { years: personalData.experienceYears, projects: personalData.projectsCount })}</p>
              <div className="about-facts grid grid-cols-2 gap-3 sm:gap-4 mb-10">
                {[
                  { icon: MapPin, label: t.about.location, value: t.personal.location },
                  { icon: Code, label: t.about.education, value: t.about.degree },
                  { icon: LayoutDashboard, label: t.about.experience, value: <LocalizedText text={t.about.years} values={{ count: <bdi dir="ltr">{personalData.experienceYears}+</bdi> }} /> },
                  { icon: Sun, label: t.about.availability, value: t.about.available },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="fact-card surface">
                    <Icon size={20} className="text-accent mb-4" aria-hidden="true" />
                    <p className="text-muted text-sm mb-1">{label}</p><p className="font-semibold">{value}</p>
                  </div>
                ))}
              </div>
              <h3 className="eyebrow mb-6">{t.about.journey}</h3>
              <div className="experience-list">
                {experience.map((item) => {
                  const copy = t.experience[item.id];
                  return (
                  <article key={item.id} className="experience-item">
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                      <h4 className="font-bold text-lg"><a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent"><bdi>{copy.company}</bdi><ExternalLink size={14} aria-hidden="true" /></a></h4>
                      <span className="experience-period"><bdi>{copy.period}</bdi></span>
                    </div>
                    <p className="text-accent font-semibold text-sm mb-2">{copy.role}</p>
                    <p className="text-muted text-sm leading-relaxed">{copy.description}</p>
                  </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-padding section-tinted">
          <div className="page-container">
            <SectionHeading subtitle={t.skills.eyebrow}>{t.skills.title}</SectionHeading>
            <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">
              {[
                { title: t.skills.backend, icon: Server, list: skills.backend },
                { title: t.skills.frontend, icon: Code, list: skills.frontend },
              ].map(({ title, icon: Icon, list }) => (
                <div key={title} className="skill-panel surface">
                  <h3 className="flex items-center gap-3 text-xl font-bold mb-8"><span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>{title}</h3>
                  {list.map((skill, index) => <SkillCard key={skill.id} {...skill} index={index} />)}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section-padding">
          <div className="page-container">
            <SectionHeading subtitle={t.projects.eyebrow}>{t.projects.title}</SectionHeading>
            <div className="project-filters" role="group" aria-label={t.projects.filterLabel}>
              {categories.map((category) => (
                <button key={category} type="button" aria-pressed={activeTab === category} onClick={() => setActiveTab(category)}
                  className={`filter-button ${activeTab === category ? 'filter-active' : ''}`}>{t.projects.categories[category]}</button>
              ))}
            </div>
            <p className="sr-only" role="status" aria-live="polite">{format(t.projects.shown, { count: filteredProjects.length })}</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section id="services" className="section-padding section-tinted">
          <div className="page-container">
            <SectionHeading subtitle={t.services.eyebrow}>{t.services.title}</SectionHeading>
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {services.map((service) => {
                const Icon = serviceIcons[service.icon];
                const copy = t.services.items[service.id];
                return (
                  <article key={service.id} className="service-card surface">
                    <span className="icon-tile mb-7"><Icon size={24} aria-hidden="true" /></span>
                    <h3 className="font-bold text-xl mb-3">{copy.title}</h3>
                    <p className="text-muted leading-relaxed mb-6">{copy.description}</p>
                    <a href="#contact" className="project-link mt-auto" aria-label={format(t.services.discussLabel, { title: copy.title })}>{t.services.discuss}</a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-padding pb-0">
          <div className="page-container">
            <div className="resume-card">
              <div><SectionHeading subtitle={t.resume.eyebrow}>{t.resume.title}</SectionHeading>
                <p className="text-muted leading-relaxed max-w-xl">{t.resume.description}</p>
              </div>
              <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/cv.pdf`} download="Ali-Mohammad-CV.pdf" className="button button-primary shrink-0"><Download size={19} aria-hidden="true" />{t.resume.download}</a>
            </div>
          </div>
        </section>

        <section id="contact" className="section-padding">
          <div className="page-container grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
            <div>
              <SectionHeading subtitle={t.contact.eyebrow}>{t.contact.title}</SectionHeading>
              <p className="text-muted leading-relaxed mb-9 max-w-md">{t.contact.description}</p>
              <div className="space-y-5">
                <a href={`mailto:${personalData.email}`} className="contact-link">
                  <span className="icon-tile shrink-0"><Mail size={21} aria-hidden="true" /></span>
                  <span className="min-w-0"><span className="text-muted text-sm block mb-1">{t.contact.email}</span><bdi dir="ltr" className="font-semibold break-all">{personalData.email}</bdi></span>
                </a>
                <a href={`tel:${personalData.phone}`} className="contact-link">
                  <span className="icon-tile shrink-0"><Phone size={21} aria-hidden="true" /></span>
                  <span><span className="text-muted text-sm block mb-1">{t.contact.phone}</span><bdi dir="ltr" className="font-semibold">{personalData.phone}</bdi></span>
                </a>
              </div>
            </div>
            <div className="contact-panel surface">
              <h3 className="text-xl sm:text-2xl font-bold mb-7">{t.contact.formTitle}</h3>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-container flex flex-col sm:flex-row justify-between items-center gap-5">
          <p className="text-muted text-sm text-center">{format(t.footer.copyright, { year: new Date().getFullYear(), name: t.personal.name })}</p>
          <div className="flex gap-6 text-sm font-medium"><a href="#home">{t.nav.home}</a><a href="#projects">{t.nav.projects}</a><a href="#contact">{t.nav.contact}</a></div>
        </div>
      </footer>

      <a href={`https://wa.me/${personalData.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="whatsapp-button"
        aria-label={t.common.whatsapp} title={t.common.whatsappTitle}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="27" height="27">
          <path d="M20.52 3.48A11.91 11.91 0 0 0 12.06 0C5.52 0 .18 5.34.18 11.88c0 2.1.54 4.14 1.62 5.94L0 24l6.36-1.68a11.8 11.8 0 0 0 5.7 1.44h.06c6.54 0 11.88-5.34 11.88-11.88 0-3.18-1.26-6.18-3.48-8.4Zm-8.46 18.3h-.06a9.9 9.9 0 0 1-5.04-1.38l-.36-.18-3.78 1.02 1.02-3.66-.24-.36a9.8 9.8 0 0 1-1.5-5.22c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.1 1.02 6.96 2.88a9.8 9.8 0 0 1 2.88 6.96c0 5.46-4.44 9.9-9.9 9.9Zm5.46-7.38c-.3-.18-1.8-.9-2.1-1.02-.3-.12-.48-.18-.72.18-.18.3-.72 1.02-.9 1.2-.18.18-.3.24-.6.06-.3-.18-1.26-.48-2.4-1.56-.9-.78-1.5-1.74-1.68-2.04-.18-.3 0-.42.12-.6.12-.12.3-.3.42-.48.12-.18.18-.3.3-.48.12-.18.06-.36 0-.54-.06-.18-.72-1.74-.96-2.34-.24-.6-.54-.54-.72-.54h-.6c-.18 0-.48.06-.72.3-.24.24-.96.96-.96 2.34s.96 2.7 1.08 2.88c.12.18 1.92 2.94 4.68 4.14.66.3 1.2.48 1.62.6.66.18 1.26.18 1.74.12.54-.06 1.8-.72 2.04-1.44.24-.72.24-1.32.18-1.44-.06-.12-.24-.18-.54-.36Z" />
        </svg>
      </a>
      {showScrollTop && <button type="button" className="scroll-top icon-button" aria-label={t.common.backToTop} title={t.common.backToTop}
        onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })}><ArrowUp size={20} /></button>}
    </MotionConfig>
  );
}
