'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useInView, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import {
  Wrench, Zap, Droplets, Cog, BatteryCharging, CircuitBoard,
  Phone, Mail, MapPin, Clock, ChevronRight, ArrowUpRight,
  Menu, X, Facebook, Twitter, Linkedin, Instagram,
  CheckCircle, Award, Users, Target, Eye, Heart,
  Shield, Lightbulb, TrendingUp, Building2, HardHat,
  ArrowRight, Plus, Star, ChevronDown, ExternalLink,
  GraduationCap, Briefcase, Send, FileText, UsersRound,
  Hammer, Gauge, Settings, Plug, Package, ClipboardCheck,
  BookOpen, Compass, Handshake, Globe, Factory, Mountain,
  ZapOff, Truck, BarChart3, Scale, BadgeCheck, ShieldCheck,
  Gem, Rocket, FolderOpen, CalendarDays, DollarSign, Upload,
  Quote, ChevronLeft, MessageCircle
} from 'lucide-react'

// ==================== TYPES ====================
type PageId = 'home' | 'about' | 'services' | 'industries' | 'projects' | 'youth' | 'contact' | 'careers'

interface NavLink {
  id: PageId
  label: string
}

// ==================== CONSTANTS ====================
const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'industries', label: 'Industries' },
  { id: 'projects', label: 'Projects' },
  { id: 'youth', label: 'Youth' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact' },
]

const COMPANY_INFO = {
  name: "Mdzili's Trading Enterprise",
  shortName: 'MTE',
  motto: 'We bring quality to you',
  address: '48E Jupiter Street, Naledi, Vaalpark, Sasolburg, 1947',
  phone: '(016) 971 1616',
  email: 'admin@mdzilitrading.co.za',
  hours: 'Mon-Fri 7:30AM-4:00PM',
}

// ==================== ANIMATION VARIANTS ====================
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
}

// ==================== REUSABLE COMPONENTS ====================
function SectionHeader({ title, subtitle, light = false, center = true }: { title: string; subtitle?: string; light?: boolean; center?: boolean }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={fadeInUp}
      className={`mb-16 ${center ? 'text-center' : ''}`}
    >
      <h2 className={`font-montserrat text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${light ? 'text-white' : 'text-mte-charcoal'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`font-poppins text-lg max-w-3xl ${center ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-mte-charcoal/60'}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-mte-indigo to-mte-blue ${center ? 'mx-auto' : ''}`} />
    </motion.div>
  )
}

function AnimatedCounter({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const stepTime = 20
    const steps = duration / stepTime
    const increment = target / steps
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, stepTime)
    return () => clearInterval(timer)
  }, [isInView, target])

  return (
    <span ref={ref} className="font-montserrat font-bold">
      {prefix}{count}{suffix}
    </span>
  )
}

function DarkSection({ children, className = '', deeper = false }: { children: React.ReactNode; className?: string; deeper?: boolean }) {
  return (
    <section className={`py-20 lg:py-28 ${deeper ? 'bg-mte-deeper' : 'bg-mte-dark'} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
}

function LightSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`py-20 lg:py-28 bg-white ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
}

function ServiceCard({ icon: Icon, title, description, index }: { icon: React.ElementType; title: string; description: string; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={staggerItem}
      transition={{ delay: index * 0.1 }}
      className="gradient-border card-lift group"
    >
      <div className="relative bg-white rounded-2xl p-6 lg:p-8 h-full z-10">
        <div className="w-14 h-14 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-xl flex items-center justify-center mb-5 group-hover:shadow-lg group-hover:shadow-mte-blue/25 transition-shadow">
          <Icon className="w-7 h-7 text-white" />
        </div>
        <h3 className="font-montserrat text-lg font-bold text-mte-charcoal mb-3">{title}</h3>
        <p className="font-inter text-sm text-mte-charcoal/60 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

function PageHero({ title, subtitle, breadcrumb }: { title: string; subtitle?: string; breadcrumb?: string }) {
  return (
    <section className="relative pt-32 pb-20 bg-mte-deeper overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ backgroundImage: 'url(/hero-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-mte-deeper/80 to-mte-deeper" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumb && (
          <p className="font-inter text-sm text-mte-orange mb-4 tracking-wider uppercase">{breadcrumb}</p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-montserrat text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-poppins text-lg text-white/70 max-w-2xl"
          >
            {subtitle}
          </motion.p>
        )}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="h-1 bg-gradient-to-r from-mte-indigo to-mte-orange rounded-full mt-6"
        />
      </div>
    </section>
  )
}

function CoreServiceCard({ service, idx, onNavigate }: { service: { icon: React.ElementType; title: string; description: string }; idx: number; onNavigate: (page: PageId) => void }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={staggerItem}
      transition={{ delay: idx * 0.1 }}
      className="bg-mte-deeper border border-white/5 rounded-2xl p-6 lg:p-8 hover:border-mte-blue/20 transition-all group card-lift"
    >
      <div className="w-14 h-14 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-xl flex items-center justify-center mb-5 group-hover:shadow-lg group-hover:shadow-mte-blue/25 transition-shadow">
        <service.icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="font-montserrat text-lg font-bold text-white mb-3">{service.title}</h3>
      <p className="font-inter text-sm text-white/50 leading-relaxed">{service.description}</p>
      <button onClick={() => onNavigate('services')} className="flex items-center gap-2 text-mte-orange font-dm-sans text-sm font-semibold mt-4 hover:gap-3 transition-all">
        Learn More <ChevronRight className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

function CTAButton({ children, variant = 'primary', onClick, className = '' }: { children: React.ReactNode; variant?: 'primary' | 'outline' | 'orange'; onClick?: () => void; className?: string }) {
  const base = 'inline-flex items-center gap-2 font-dm-sans font-semibold text-sm lg:text-base px-6 lg:px-8 py-3 lg:py-4 rounded-full transition-all duration-300 cursor-pointer'
  const variants = {
    primary: 'bg-gradient-to-r from-mte-indigo to-mte-blue text-white hover:shadow-lg hover:shadow-mte-indigo/30 hover:scale-105',
    outline: 'border-2 border-white text-white hover:bg-white/10 hover:scale-105',
    orange: 'bg-gradient-to-r from-mte-orange to-amber-500 text-white hover:shadow-lg hover:shadow-mte-orange/30 hover:scale-105',
  }
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}

// ==================== NAVBAR ====================
function Navbar({ currentPage, setCurrentPage }: { currentPage: PageId; setCurrentPage: (p: PageId) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page)
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [setCurrentPage])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-black/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button onClick={() => navigateTo('home')} className="flex items-center gap-3 group">
              <img
                src="/mte-logo.png"
                alt="MTE Logo"
                className={`h-12 w-auto transition-all duration-300 ${scrolled ? 'brightness-0' : 'brightness-0 invert'}`}
                style={{ filter: scrolled ? 'none' : 'brightness(0) invert(1)' }}
              />
              {/* Fallback: Show text if logo fails */}
              <div className="flex flex-col">
                <span className={`font-montserrat text-xs font-bold tracking-wider transition-colors leading-tight ${scrolled ? 'text-mte-charcoal' : 'text-white'}`}>
                  Mdzili&apos;s Trading
                </span>
                <span className={`font-montserrat text-xs font-bold tracking-wider transition-colors leading-tight ${scrolled ? 'text-mte-indigo' : 'text-mte-orange'}`}>
                  Enterprise
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => navigateTo(link.id)}
                  className={`relative px-4 py-2 font-dm-sans text-sm font-medium tracking-wide transition-colors ${
                    scrolled ? 'text-mte-charcoal/70 hover:text-mte-indigo' : 'text-white/80 hover:text-white'
                  } ${currentPage === link.id ? (scrolled ? 'text-mte-indigo' : 'text-white') : ''}`}
                >
                  {link.label}
                  {currentPage === link.id && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-mte-orange rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigateTo('contact')}
                className="hidden lg:inline-flex items-center gap-2 bg-gradient-to-r from-mte-indigo to-mte-blue text-white px-6 py-2.5 rounded-full font-dm-sans text-sm font-semibold hover:shadow-lg hover:shadow-mte-indigo/30 transition-all hover:scale-105"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMobileOpen(true)}
                className={`lg:hidden p-2 transition-colors ${scrolled ? 'text-mte-charcoal' : 'text-white'}`}
              >
                <Menu className="w-7 h-7" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-[85%] max-w-sm bg-mte-deeper z-50 overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-3">
                    <img
                      src="/mte-logo.png"
                      alt="MTE Logo"
                      className="h-12 w-auto brightness-0 invert"
                    />
                    <div className="flex flex-col">
                      <span className="text-white font-montserrat text-xs font-bold tracking-wider leading-tight">Mdzili&apos;s Trading</span>
                      <span className="text-mte-orange font-montserrat text-xs font-bold tracking-wider leading-tight">Enterprise</span>
                    </div>
                  </div>
                  <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-white transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-3">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.button
                      key={link.id}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      onClick={() => navigateTo(link.id)}
                      className={`w-full text-left py-4 px-5 rounded-xl font-montserrat text-lg font-semibold transition-all ${
                        currentPage === link.id
                          ? 'bg-gradient-to-r from-mte-indigo to-mte-blue text-white'
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </div>

                <button
                  onClick={() => navigateTo('contact')}
                  className="w-full mt-6 bg-gradient-to-r from-mte-orange to-amber-500 text-white py-4 rounded-xl font-dm-sans font-semibold text-lg hover:shadow-lg transition-all"
                >
                  Get a Quote
                </button>

                <div className="flex items-center justify-center gap-6 mt-10">
                  {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                    <a key={i} href="#" className="text-white/40 hover:text-mte-orange transition-colors">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

// ==================== FOOTER ====================
function Footer({ setCurrentPage }: { setCurrentPage: (p: PageId) => void }) {
  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [setCurrentPage])

  return (
    <footer className="bg-mte-deeper text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/mte-logo.png"
                alt="MTE Logo"
                className="h-12 w-auto brightness-0 invert"
              />
              <div className="flex flex-col">
                <span className="text-white font-montserrat text-xs font-bold tracking-wider leading-tight">Mdzili&apos;s Trading</span>
                <span className="text-mte-orange font-montserrat text-xs font-bold tracking-wider leading-tight">Enterprise</span>
              </div>
            </div>
            <p className="font-inter text-sm text-white/60 leading-relaxed mb-4">
              Mdzili&apos;s Trading Enterprise is a 100% black-owned BBBEE Level 1 company delivering
              industrial engineering excellence since 2006.
            </p>
            <div className="inline-flex items-center gap-2 bg-mte-indigo/30 rounded-full px-4 py-2">
              <Award className="w-4 h-4 text-mte-orange" />
              <span className="text-sm font-dm-sans text-mte-orange font-semibold">BBBEE Level 1</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-montserrat text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => navigateTo(link.id)}
                    className="font-inter text-sm text-white/60 hover:text-mte-orange transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-montserrat text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {['Mechanical Maintenance', 'Electrical Maintenance', 'Plant Equipment Support', 'Engineering Spares Supply', 'Industrial Support Services', 'Preventative Maintenance'].map((s) => (
                <li key={s}>
                  <button onClick={() => navigateTo('services')} className="font-inter text-sm text-white/60 hover:text-mte-orange transition-colors">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-montserrat text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-mte-orange flex-shrink-0 mt-0.5" />
                <span className="font-inter text-sm text-white/60">{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-mte-orange flex-shrink-0" />
                <span className="font-inter text-sm text-white/60">{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-mte-orange flex-shrink-0" />
                <span className="font-inter text-sm text-white/60">{COMPANY_INFO.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-mte-orange flex-shrink-0" />
                <span className="font-inter text-sm text-white/60">{COMPANY_INFO.hours}</span>
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-6">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/40 hover:bg-mte-indigo hover:text-white transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-sm text-white/40">
            &copy; {new Date().getFullYear()} Mdzili&apos;s Trading Enterprise. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-inter text-sm text-white/40 hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="font-inter text-sm text-white/40 hover:text-white/70 transition-colors">Terms of Service</a>
            <div className="flex items-center gap-2 bg-mte-indigo/20 rounded-full px-3 py-1">
              <Award className="w-3 h-3 text-mte-orange" />
              <span className="text-xs font-dm-sans text-mte-orange font-semibold">BBBEE Level 1</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ==================== HOME PAGE ====================
function HomePage({ setCurrentPage }: { setCurrentPage: (p: PageId) => void }) {
  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [setCurrentPage])

  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const coreServices = [
    { icon: Wrench, title: 'Mechanical Maintenance', description: 'Expert repair, refurbishment, alignment, and vibration analysis for all industrial machinery and equipment.' },
    { icon: Zap, title: 'Electrical Maintenance', description: 'Motor repair, cable installation, panel wiring, and compliance certification for industrial electrical systems.' },
    { icon: Droplets, title: 'Plant Equipment Support', description: 'Pump repair, valve maintenance, pipeline construction, and treatment plant services.' },
    { icon: Package, title: 'Engineering Spares Supply', description: 'Quality supply of pumps, gearboxes, motors, cables, valves, and generators from leading manufacturers.' },
    { icon: ClipboardCheck, title: 'Industrial Support Services', description: 'Project management, site supervision, quality control, and technical advisory for industrial operations.' },
    { icon: Gauge, title: 'Preventative Maintenance', description: 'Scheduled maintenance programs, condition monitoring, and reliability engineering to minimize downtime.' },
  ]

  const whyChoose = [
    { icon: Users, title: 'Expert Team', description: 'Highly skilled engineers, technicians, and artisans with decades of combined experience in industrial maintenance.' },
    { icon: Award, title: 'BBBEE Level 1', description: '100% black-owned with Level 1 BBBEE certification, maximizing procurement score for our partners.' },
    { icon: ShieldCheck, title: 'Safety First', description: 'Zero-compromise safety standards with full compliance to OHS Act and industry regulations.' },
    { icon: Lightbulb, title: 'Innovation-Driven', description: 'Continuously adopting new technologies and methodologies to deliver better outcomes for our clients.' },
  ]

  const industries = [
    { icon: Mountain, name: 'Mining' },
    { icon: Factory, name: 'Manufacturing' },
    { icon: ZapOff, name: 'Energy' },
    { icon: Truck, name: 'Logistics' },
    { icon: Building2, name: 'Infrastructure' },
    { icon: Settings, name: 'Industrial Plants' },
  ]

  const testimonials = [
    { quote: 'MTE has been instrumental in keeping our plant running at peak efficiency. Their response time and technical expertise are unmatched.', name: 'Thabo M.', role: 'Plant Manager, Sasol Operations' },
    { quote: 'The quality of work and professionalism displayed by the MTE team exceeded our expectations. A truly reliable partner.', name: 'Sarah V.', role: 'Operations Director, ArcelorMittal' },
    { quote: 'Working with a BBBEE Level 1 partner that delivers real technical excellence has been transformative for our supply chain.', name: 'David K.', role: 'Procurement Manager, Eskom' },
  ]

  const [activeTestimonial, setActiveTestimonial] = useState(0)

  return (
    <>
      {/* HERO SECTION */}
      <section ref={heroRef} className="relative min-h-screen bg-mte-deeper overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/hero-bg.jpg)' }} />
          <div className="absolute inset-0 bg-gradient-to-r from-mte-deeper via-mte-deeper/85 to-mte-deeper/60" />
        </motion.div>

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(74,144,226,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(74,144,226,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            <div>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <div className="inline-flex items-center gap-2 bg-mte-indigo/30 rounded-full px-4 py-2 mb-6">
                  <Award className="w-4 h-4 text-mte-orange" />
                  <span className="text-sm font-dm-sans text-mte-orange font-semibold">BBBEE Level 1 Certified</span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-montserrat text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight"
              >
                Engineering{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-mte-blue to-mte-orange">
                  Excellence.
                </span>
                <br />
                Industrial{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-mte-orange to-amber-400">
                  Precision.
                </span>
              </motion.h1>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 120 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="h-1 bg-gradient-to-r from-mte-indigo to-mte-orange rounded-full mt-6 mb-6"
              />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="font-inter text-lg text-white/70 leading-relaxed max-w-lg mb-8"
              >
                Mdzili&apos;s Trading Enterprise delivers world-class mechanical maintenance, electrical engineering,
                and industrial support services across South Africa. 18+ years of proven excellence.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="flex flex-wrap gap-4 mb-10"
              >
                <CTAButton variant="primary" onClick={() => navigateTo('contact')}>
                  Request a Quote <ArrowRight className="w-4 h-4" />
                </CTAButton>
                <CTAButton variant="outline" onClick={() => navigateTo('services')}>
                  Explore Services <ChevronRight className="w-4 h-4" />
                </CTAButton>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                {[
                  { icon: Award, label: 'BBBEE Level 1' },
                  { icon: Shield, label: 'CIDB 7GB' },
                  { icon: Clock, label: '18+ Years' },
                ].map((badge) => (
                  <div key={badge.label} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                    <badge.icon className="w-4 h-4 text-mte-orange" />
                    <span className="font-dm-sans text-sm text-white/80 font-medium">{badge.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right - Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-mte-indigo/10 border border-white/10">
                  <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url(/hero-bg.jpg)' }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-mte-deeper/80 via-transparent to-transparent" />
                </div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-6 -left-6 bg-mte-dark/95 backdrop-blur-sm border border-mte-orange/20 rounded-2xl p-4 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-mte-indigo/20 rounded-full flex items-center justify-center">
                      <Award className="w-5 h-5 text-mte-orange" />
                    </div>
                    <div>
                      <p className="text-white font-montserrat text-sm font-semibold">BBBEE Level 1</p>
                      <p className="text-white/50 text-xs font-inter">Verified &amp; Certified</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -top-4 -right-4 bg-mte-dark/95 backdrop-blur-sm border border-mte-blue/20 rounded-2xl p-4 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-mte-blue/20 rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-mte-blue" />
                    </div>
                    <div>
                      <p className="text-white font-montserrat text-sm font-semibold">CIDB 7GB</p>
                      <p className="text-white/50 text-xs font-inter">Professional Grading</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-mte-orange" />
        </motion.div>
      </section>

      {/* COMPANY INTRO - Stats */}
      <LightSection>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: 18, suffix: '+', label: 'Years of Excellence' },
                { value: 100, suffix: '+', label: 'Projects Completed' },
                { value: 50, suffix: '+', label: 'Satisfied Clients' },
                { value: 1, suffix: '', label: 'BBBEE Level', prefix: 'Level ' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: idx * 0.15 }}
                  className="bg-gradient-to-br from-mte-indigo/5 to-mte-blue/5 rounded-2xl p-6 text-center border border-mte-indigo/10"
                >
                  <div className="font-montserrat text-4xl lg:text-5xl font-bold text-mte-indigo mb-2">
                    {stat.prefix ? stat.prefix : ''}<AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="font-inter text-sm text-mte-charcoal/60">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-montserrat text-3xl lg:text-4xl font-bold text-mte-charcoal mb-6">
              A Trusted Name in{' '}
              <span className="text-mte-indigo">Industrial Engineering</span>
            </h2>
            <p className="font-inter text-mte-charcoal/60 leading-relaxed mb-4">
              Mdzili&apos;s Trading Enterprise (MTE) is a 100% black economic empowered company aspiring to be one of the
              leading companies in the mechanical and electrical maintenance of plant equipment and supply of spares.
            </p>
            <p className="font-inter text-mte-charcoal/60 leading-relaxed mb-6">
              With over 18 years of experience, we deliver comprehensive engineering solutions across South Africa&apos;s
              mining, manufacturing, and industrial sectors. Our commitment to quality, safety, and empowerment
              drives everything we do.
            </p>
            <CTAButton variant="primary" onClick={() => navigateTo('about')}>
              Learn More About MTE <ArrowRight className="w-4 h-4" />
            </CTAButton>
          </motion.div>
        </div>
      </LightSection>

      {/* CORE SERVICES */}
      <DarkSection>
        <SectionHeader title="Our Core Services" subtitle="Comprehensive industrial engineering solutions delivered with precision and expertise." light center />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {coreServices.map((service, idx) => (
            <CoreServiceCard key={service.title} service={service} idx={idx} onNavigate={navigateTo} />
          ))}
        </motion.div>
      </DarkSection>

      {/* WHY CHOOSE MTE */}
      <LightSection>
        <SectionHeader title="Why Choose MTE" subtitle="The qualities that set us apart as South Africa's trusted industrial engineering partner." />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {whyChoose.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={staggerItem}
              transition={{ delay: idx * 0.12 }}
              className="text-center p-6 rounded-2xl border border-mte-gray hover:border-mte-indigo/20 transition-all group card-lift"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:shadow-lg group-hover:shadow-mte-indigo/20 transition-shadow">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-montserrat text-lg font-bold text-mte-charcoal mb-3">{item.title}</h3>
              <p className="font-inter text-sm text-mte-charcoal/60 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </LightSection>

      {/* EMPOWERMENT SECTION */}
      <section className="py-20 lg:py-28 bg-mte-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-mte-orange/10 border border-mte-orange/20 rounded-full px-4 py-2 mb-6">
                <Award className="w-4 h-4 text-mte-orange" />
                <span className="font-dm-sans text-sm text-mte-orange font-semibold">Empowerment &amp; Transformation</span>
              </div>
              <h2 className="font-montserrat text-3xl lg:text-4xl font-bold text-white mb-6">
                Committed to{' '}
                <span className="text-mte-orange">Economic Transformation</span>
              </h2>
              <p className="font-inter text-white/60 leading-relaxed mb-6">
                As a 100% black-owned enterprise with BBBEE Level 1 certification, MTE is deeply committed
                to driving meaningful economic transformation in South Africa. We actively sub-contract to
                BBBEE-compliant companies and invest in youth development.
              </p>
              <p className="font-inter text-white/60 leading-relaxed mb-8">
                Our empowerment initiatives include skills development, enterprise development, and
                socio-economic development programs that create lasting impact in our communities.
              </p>
              <CTAButton variant="orange" onClick={() => navigateTo('youth')}>
                Our Youth Programs <ArrowRight className="w-4 h-4" />
              </CTAButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { value: 200, suffix: '+', label: 'Youth Trained', icon: GraduationCap },
                { value: 50, suffix: '+', label: 'Careers Launched', icon: TrendingUp },
                { value: 10, suffix: '+', label: 'Communities Impacted', icon: UsersRound },
                { value: 100, suffix: '%', label: 'Black-Owned', icon: Award },
              ].map((stat, idx) => (
                <div key={stat.label} className="bg-mte-deeper border border-white/5 rounded-2xl p-6 text-center">
                  <stat.icon className="w-8 h-8 text-mte-orange mx-auto mb-3" />
                  <div className="font-montserrat text-3xl font-bold text-white mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="font-inter text-sm text-white/50">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* INDUSTRY EXPERTISE */}
      <LightSection>
        <SectionHeader title="Industry Expertise" subtitle="Delivering excellence across South Africa's key industrial sectors." />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {industries.map((ind, idx) => (
            <motion.div
              key={ind.name}
              variants={staggerItem}
              transition={{ delay: idx * 0.08 }}
              className="flex flex-col items-center p-6 rounded-2xl border border-mte-gray hover:border-mte-indigo/20 transition-all group card-lift cursor-pointer"
              onClick={() => navigateTo('industries')}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-mte-indigo/10 to-mte-blue/10 rounded-xl flex items-center justify-center mb-3 group-hover:bg-gradient-to-br group-hover:from-mte-indigo group-hover:to-mte-blue transition-all">
                <ind.icon className="w-7 h-7 text-mte-indigo group-hover:text-white transition-colors" />
              </div>
              <span className="font-poppins text-sm font-semibold text-mte-charcoal">{ind.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </LightSection>

      {/* TESTIMONIALS */}
      <DarkSection>
        <SectionHeader title="Client Testimonials" subtitle="Hear from the leaders who trust MTE for their critical engineering needs." light center />
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-12 h-12 text-mte-orange/30 mx-auto mb-6" />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-inter text-xl lg:text-2xl text-white/80 leading-relaxed mb-8 italic">
                &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
              </p>
              <div>
                <p className="font-montserrat text-lg font-bold text-white">{testimonials[activeTestimonial].name}</p>
                <p className="font-inter text-sm text-mte-orange">{testimonials[activeTestimonial].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center justify-center gap-3 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-3 h-3 rounded-full transition-all ${activeTestimonial === idx ? 'bg-mte-orange w-8' : 'bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      </DarkSection>

      {/* SAFETY & QUALITY */}
      <LightSection>
        <SectionHeader title="Safety & Quality Standards" subtitle="Our unwavering commitment to safety and quality in every project we deliver." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, label: 'OHS Act Compliance', desc: 'Full compliance with Occupational Health and Safety regulations' },
            { icon: BadgeCheck, label: 'Quality Management', desc: 'Rigorous quality control processes across all operations' },
            { icon: Shield, label: 'Safety Protocols', desc: 'Comprehensive safety procedures for every work environment' },
            { icon: Gem, label: 'ISO Alignment', desc: 'Working towards ISO certification for continuous improvement' },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-4 p-5 rounded-2xl border border-mte-gray hover:border-mte-indigo/20 transition-all"
            >
              <div className="w-12 h-12 bg-mte-indigo/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <item.icon className="w-6 h-6 text-mte-indigo" />
              </div>
              <div>
                <h4 className="font-montserrat text-sm font-bold text-mte-charcoal">{item.label}</h4>
                <p className="font-inter text-xs text-mte-charcoal/50 mt-1">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </LightSection>

      {/* CTA BANNER */}
      <section className="py-20 lg:py-24 bg-gradient-to-r from-mte-indigo via-mte-blue to-mte-indigo relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-montserrat text-3xl lg:text-5xl font-bold text-white mb-6">
              Ready to Partner with MTE?
            </h2>
            <p className="font-inter text-lg text-white/70 max-w-2xl mx-auto mb-8">
              Let us deliver engineering excellence to your next project. Get in touch for a
              comprehensive consultation and quote.
            </p>
            <CTAButton variant="orange" onClick={() => navigateTo('contact')}>
              Get a Quote <ArrowRight className="w-4 h-4" />
            </CTAButton>
          </motion.div>
        </div>
      </section>

      {/* CLIENT LOGOS */}
      <LightSection className="py-16">
        <p className="text-center font-poppins text-sm text-mte-charcoal/40 mb-8 tracking-wider uppercase">Trusted by Industry Leaders</p>
        <div className="flex items-center justify-center gap-8 lg:gap-16 flex-wrap opacity-40">
          {['Sasol', 'Eskom', 'ArcelorMittal', 'Anglo American', 'Exxaro', 'Harmony Gold'].map((name) => (
            <div key={name} className="font-montserrat text-lg font-bold text-mte-charcoal/50">{name}</div>
          ))}
        </div>
      </LightSection>
    </>
  )
}

// ==================== ABOUT PAGE ====================
function AboutPage() {
  const timeline = [
    { year: '2006', title: 'Company Founded', description: 'Mdzili\'s Trading Enterprise was established with a vision to become a leading engineering services provider in South Africa.' },
    { year: '2009', title: 'BBBEE Level 1 Achieved', description: 'Attained BBBEE Level 1 certification, reinforcing our commitment to economic empowerment and transformation.' },
    { year: '2012', title: 'Strategic Partnerships', description: 'Expanded partnerships with major industrial clients including Sasol, Eskom, and ArcelorMittal.' },
    { year: '2015', title: 'CIDB Accreditation', description: 'Achieved CIDB 7GB and 6CE PE grading, demonstrating our technical competence in general building and civil engineering.' },
    { year: '2018', title: 'Youth Programs Launch', description: 'Launched comprehensive youth development and skills training programs to invest in South Africa\'s future engineers.' },
    { year: '2021', title: 'Operations Expansion', description: 'Expanded operations with new office in Sasolburg and increased workforce to meet growing demand.' },
    { year: '2024', title: 'Continued Growth', description: 'Celebrating 18+ years of excellence with over 100 completed projects and 50+ satisfied clients across South Africa.' },
  ]

  const coreValues = [
    { icon: Target, title: 'Service Excellence', desc: 'Responsive and reliable service delivery that exceeds client expectations every time.' },
    { icon: Users, title: 'Expertise', desc: 'A highly skilled and cohesive team of engineers, technicians, and artisans.' },
    { icon: Lightbulb, title: 'Innovation', desc: 'Continuously introducing new products, ideas, and methodologies to improve outcomes.' },
    { icon: Heart, title: 'Passion', desc: 'A dedicated, committed, and passionate team that takes pride in their work.' },
    { icon: Shield, title: 'Ethics', desc: 'Integrity, honesty, and transparency in all our business relationships.' },
    { icon: Star, title: 'Customer Satisfaction', desc: 'Ensuring clients receive the best quality service and value for their investment.' },
  ]

  const leaders = [
    { name: 'Nkosana Mdzingi', role: 'Managing Director', desc: 'Over 20 years of industrial engineering experience, leading MTE\'s strategic vision and growth.' },
    { name: 'Thandiwe Nkosi', role: 'Operations Manager', desc: 'Expert in project management and industrial operations, ensuring seamless project delivery.' },
    { name: 'Sipho Dlamini', role: 'Chief Engineer', desc: 'Specialist in mechanical and electrical engineering with extensive mining sector experience.' },
    { name: 'Palesa Molefe', role: 'HR & Development Lead', desc: 'Driving youth development and skills transfer programs that transform communities.' },
  ]

  return (
    <>
      <PageHero title="About MTE" subtitle="A 100% black-owned BBBEE Level 1 company delivering industrial engineering excellence since 2006." breadcrumb="Home / About Us" />

      {/* Company History Timeline */}
      <LightSection>
        <SectionHeader title="Our Journey" subtitle="From humble beginnings to a trusted name in South African industrial engineering." />
        <div className="relative">
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-mte-indigo via-mte-blue to-mte-orange lg:-translate-x-0.5" />
          <div className="space-y-12">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
                className={`relative flex items-center gap-8 ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                <div className={`flex-1 ${idx % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} pl-12 lg:pl-0`}>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-mte-gray/50 card-lift">
                    <span className="font-montserrat text-2xl font-bold text-mte-indigo">{item.year}</span>
                    <h3 className="font-montserrat text-lg font-bold text-mte-charcoal mt-2">{item.title}</h3>
                    <p className="font-inter text-sm text-mte-charcoal/60 mt-2 leading-relaxed">{item.description}</p>
                  </div>
                </div>
                <div className="absolute left-4 lg:left-1/2 w-4 h-4 bg-mte-orange rounded-full border-4 border-white shadow-lg lg:-translate-x-2" />
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </LightSection>

      {/* Vision & Mission */}
      <DarkSection>
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-mte-deeper border border-mte-blue/10 rounded-2xl p-8 lg:p-10"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-mte-indigo/20 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-mte-blue" />
              </div>
              <h3 className="font-montserrat text-2xl font-bold text-white">Our Vision</h3>
            </div>
            <p className="font-inter text-white/60 leading-relaxed">
              To become a catalyst in the development of our country&apos;s social and economic environment
              through projects that are sustainable, transformative, and aligned with South Africa&apos;s
              national development goals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-mte-deeper border border-mte-orange/10 rounded-2xl p-8 lg:p-10"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-mte-orange/20 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-mte-orange" />
              </div>
              <h3 className="font-montserrat text-2xl font-bold text-white">Our Mission</h3>
            </div>
            <p className="font-inter text-white/60 leading-relaxed">
              To provide quality service to our customers through employment of total quality practices,
              training and capacitating future investment specialists, operating within prescribed ethical
              behavior, exceeding customer expectations through innovation and creativity.
            </p>
          </motion.div>
        </div>
      </DarkSection>

      {/* Core Values */}
      <LightSection>
        <SectionHeader title="Our Core Values" subtitle="The principles that guide everything we do at MTE." />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {coreValues.map((value, idx) => (
            <motion.div
              key={value.title}
              variants={staggerItem}
              transition={{ delay: idx * 0.08 }}
              className="p-6 rounded-2xl border border-mte-gray hover:border-mte-indigo/20 transition-all card-lift text-center"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-xl flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-montserrat text-lg font-bold text-mte-charcoal mb-2">{value.title}</h3>
              <p className="font-inter text-sm text-mte-charcoal/60 leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </LightSection>

      {/* BBBEE Positioning */}
      <section className="py-20 lg:py-28 bg-gradient-to-r from-mte-indigo to-mte-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6">
                <Award className="w-4 h-4 text-mte-orange" />
                <span className="font-dm-sans text-sm text-white font-semibold">BBBEE Level 1 Certified</span>
              </div>
              <h2 className="font-montserrat text-3xl lg:text-4xl font-bold text-white mb-6">
                Empowerment is Not Just a Score — It&apos;s Our Identity
              </h2>
              <p className="font-inter text-white/70 leading-relaxed mb-4">
                As a 100% black-owned enterprise, MTE&apos;s BBBEE Level 1 status is a reflection of our
                core identity, not merely a compliance checkbox. We are deeply committed to meaningful
                economic transformation that creates real opportunities.
              </p>
              <p className="font-inter text-white/70 leading-relaxed mb-6">
                Our empowerment initiatives span procurement from black-owned suppliers, skills development
                for previously disadvantaged individuals, enterprise development support, and meaningful
                socio-economic contributions in the communities we serve.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: '100% Black-Owned', icon: Users },
                  { label: 'Level 1 BBBEE', icon: Award },
                  { label: 'Skills Transfer', icon: GraduationCap },
                ].map((item) => (
                  <div key={item.label} className="bg-white/10 rounded-xl p-4 text-center">
                    <item.icon className="w-6 h-6 text-mte-orange mx-auto mb-2" />
                    <p className="font-inter text-xs text-white/80">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-6"
            >
              {[
                { title: 'Ownership', value: '100%', desc: 'Black ownership with active management control' },
                { title: 'Skills Development', value: 'Top Score', desc: 'Investing in training and development of previously disadvantaged individuals' },
                { title: 'Enterprise Development', value: 'Active', desc: 'Supporting emerging black-owned businesses in engineering' },
                { title: 'Socio-Economic', value: 'Committed', desc: 'Community upliftment through education and infrastructure projects' },
              ].map((item) => (
                <div key={item.title} className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-start gap-4">
                  <div className="w-12 h-12 bg-mte-orange/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="font-montserrat text-sm font-bold text-mte-orange">{item.value}</span>
                  </div>
                  <div>
                    <h4 className="font-montserrat text-sm font-bold text-white">{item.title}</h4>
                    <p className="font-inter text-xs text-white/50 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <LightSection>
        <SectionHeader title="Our Leadership" subtitle="The experienced professionals steering MTE towards excellence." />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {leaders.map((leader, idx) => (
            <motion.div
              key={leader.name}
              variants={staggerItem}
              transition={{ delay: idx * 0.1 }}
              className="text-center p-6 rounded-2xl border border-mte-gray hover:border-mte-indigo/20 transition-all card-lift"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-montserrat text-2xl font-bold text-white">{leader.name.charAt(0)}</span>
              </div>
              <h3 className="font-montserrat text-base font-bold text-mte-charcoal">{leader.name}</h3>
              <p className="font-dm-sans text-sm text-mte-orange font-semibold mt-1">{leader.role}</p>
              <p className="font-inter text-xs text-mte-charcoal/50 mt-3 leading-relaxed">{leader.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </LightSection>

      {/* Company Philosophy */}
      <DarkSection>
        <div className="text-center max-w-3xl mx-auto">
          <Quote className="w-12 h-12 text-mte-orange/30 mx-auto mb-6" />
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-montserrat text-3xl lg:text-4xl font-bold text-white mb-6"
          >
            &ldquo;We bring quality to you&rdquo;
          </motion.blockquote>
          <p className="font-inter text-white/60 leading-relaxed">
            This motto represents our unwavering commitment to delivering quality service, on time and with
            safe delivery. It is not just a slogan — it is the standard by which we measure every project,
            every interaction, and every outcome.
          </p>
        </div>
      </DarkSection>

      {/* Growth Journey */}
      <LightSection>
        <SectionHeader title="Growth Journey" subtitle="Key milestones that mark our path of continuous growth and achievement." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: 2006, label: 'Year Founded', icon: Rocket },
            { value: 100, suffix: '+', label: 'Projects Delivered', icon: FolderOpen },
            { value: 50, suffix: '+', label: 'Clients Served', icon: Users },
            { value: 18, suffix: '+', label: 'Years of Service', icon: CalendarDays },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-mte-indigo/5 to-mte-blue/5 border border-mte-indigo/10"
            >
              <stat.icon className="w-8 h-8 text-mte-indigo mx-auto mb-3" />
              <div className="font-montserrat text-3xl font-bold text-mte-indigo mb-1">
                <AnimatedCounter target={typeof stat.value === 'number' ? stat.value : 0} suffix={stat.suffix || ''} />
              </div>
              <p className="font-inter text-sm text-mte-charcoal/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </LightSection>

      {/* Corporate Responsibility */}
      <DarkSection deeper>
        <SectionHeader title="Corporate Responsibility" subtitle="Making a positive impact beyond our business operations." light />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: GraduationCap, title: 'Youth Development', desc: 'Providing platforms for young people to learn about logistics and engineering through practical experience and career guidance.' },
            { icon: Handshake, title: 'Community Upliftment', desc: 'Investing in community infrastructure, education, and skills development programs that create lasting positive change.' },
            { icon: Scale, title: 'Economic Empowerment', desc: 'Sub-contracting to BBBEE-compliant companies and supporting emerging black-owned businesses in the engineering sector.' },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-mte-dark border border-white/5 rounded-2xl p-8 text-center hover:border-mte-orange/20 transition-all"
            >
              <div className="w-14 h-14 bg-mte-orange/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-mte-orange" />
              </div>
              <h3 className="font-montserrat text-lg font-bold text-white mb-3">{item.title}</h3>
              <p className="font-inter text-sm text-white/50 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </DarkSection>
    </>
  )
}

// ==================== SERVICES PAGE ====================
function ServicesPage() {
  const [activeServiceTab, setActiveServiceTab] = useState(0)

  const services = [
    {
      icon: Wrench, title: 'Mechanical Maintenance',
      description: 'Comprehensive mechanical maintenance services including repair, refurbishment, alignment, and vibration analysis for all industrial machinery and rotating equipment. Our expert technicians ensure your assets operate at peak performance with minimal downtime.',
      benefits: ['Reduced equipment downtime and production losses', 'Extended asset lifespan through expert refurbishment', 'Precision alignment and vibration analysis', 'Emergency breakdown response available 24/7', 'Cost-effective maintenance solutions'],
      capabilities: ['Pump repair and refurbishment (all makes)', 'Gearbox rebuilding and modification', 'Shaft alignment and balancing', 'Vibration monitoring and analysis', 'Bearing replacement and lubrication', 'Conveyor system maintenance'],
      industries: ['Mining', 'Manufacturing', 'Energy', 'Water Treatment'],
      process: ['Site Assessment & Equipment Audit', 'Customized Maintenance Plan', 'Execution & Quality Control', 'Testing & Commissioning', 'Documentation & Handover'],
    },
    {
      icon: Zap, title: 'Electrical Maintenance',
      description: 'Full-spectrum electrical maintenance services from motor repair to cable installation and panel wiring. We deliver safe, compliant, and reliable electrical solutions that keep your operations running smoothly and within regulatory standards.',
      benefits: ['Full regulatory compliance guaranteed', 'Safe and reliable electrical systems', 'Reduced risk of electrical failures', 'Expert motor and drive repair', 'Professional installation standards'],
      capabilities: ['Motor repair and rewinding', 'Cable supply, laying, and termination', 'Panel wiring and switchgear', 'Compliance certification and testing', 'Transformer maintenance', 'Lightning protection systems'],
      industries: ['Mining', 'Manufacturing', 'Energy', 'Infrastructure'],
      process: ['Electrical System Assessment', 'Compliance Gap Analysis', 'Scope Definition & Quotation', 'Execution & Installation', 'Testing & Certification'],
    },
    {
      icon: Droplets, title: 'Plant Equipment Support',
      description: 'Dedicated support for plant equipment including pump repair, valve maintenance, pipeline construction, and treatment plant services. We keep critical infrastructure operating efficiently and reliably.',
      benefits: ['Optimized plant performance', 'Extended equipment lifecycle', 'Reduced unplanned outages', 'Expert treatment plant services', 'Complete pipeline solutions'],
      capabilities: ['Pump repair, supply, and installation', 'Valve maintenance and replacement', 'Pipeline construction and repair', 'Water and waste treatment plant services', 'Tank maintenance and repair', 'Flow meter calibration'],
      industries: ['Water Treatment', 'Mining', 'Manufacturing', 'Industrial Plants'],
      process: ['Plant Equipment Survey', 'Criticality Assessment', 'Maintenance Program Design', 'Scheduled Execution', 'Performance Monitoring'],
    },
    {
      icon: Package, title: 'Engineering Spares Supply',
      description: 'Quality supply of industrial spares including pumps, gearboxes, motors, cables, valves, and generators from leading manufacturers. We source and deliver the right parts at the right time to keep your operations running.',
      benefits: ['Quick sourcing and delivery', 'Quality-guaranteed components', 'Competitive pricing', 'Wide range of brands and specifications', 'Technical specification support'],
      capabilities: ['Pumps (all makes and specifications)', 'Gearboxes and drives', 'Electric motors and generators', 'Electrical cables and accessories', 'Valves and fittings', 'Generator rental, supply, and installation'],
      industries: ['Mining', 'Manufacturing', 'Energy', 'Infrastructure'],
      process: ['Requirements Analysis', 'Supplier Selection & Quotation', 'Order Processing & Quality Check', 'Delivery & Documentation', 'After-Sales Support'],
    },
    {
      icon: ClipboardCheck, title: 'Industrial Support Services',
      description: 'Comprehensive industrial support including project management, site supervision, quality control, and technical advisory. We provide the expertise to ensure your projects are delivered safely, on time, and within budget.',
      benefits: ['Professional project management', 'On-site technical supervision', 'Rigorous quality assurance', 'Risk mitigation and safety compliance', 'Timely project delivery'],
      capabilities: ['Project planning and management', 'Site supervision and coordination', 'Quality control and inspection', 'Technical advisory and consulting', 'Contract management', 'Health and safety management'],
      industries: ['Mining', 'Manufacturing', 'Energy', 'Infrastructure'],
      process: ['Project Scope Definition', 'Resource Planning & Allocation', 'Execution Management', 'Quality & Safety Monitoring', 'Project Close-Out & Review'],
    },
    {
      icon: BookOpen, title: 'Logistics Exposure Training',
      description: 'Youth-focused skills development program providing practical exposure to logistics, engineering, and industrial operations. We equip the next generation with the knowledge and experience needed for successful careers in engineering.',
      benefits: ['Hands-on practical experience', 'Industry-recognized mentorship', 'Career guidance and pathway planning', 'Skills development in real environments', 'Networking with industry professionals'],
      capabilities: ['Workplace exposure programs', 'Career guidance workshops', 'Engineering mentorship', 'Technical skills training', 'Safety induction training', 'CV and interview preparation'],
      industries: ['Cross-Industry', 'Youth Development', 'Education'],
      process: ['Program Enrollment', 'Skills Assessment', 'Mentor Assignment', 'Practical Training & Exposure', 'Certification & Career Placement Support'],
    },
    {
      icon: Compass, title: 'Engineering Consultation',
      description: 'Expert engineering consultation services including feasibility studies, technical audits, and compliance advisory. We provide the strategic insight you need to make informed decisions about your engineering investments.',
      benefits: ['Informed decision-making support', 'Compliance gap identification', 'Risk assessment and mitigation', 'Cost optimization strategies', 'Technical due diligence'],
      capabilities: ['Feasibility studies and analysis', 'Technical audits and assessments', 'Compliance advisory services', 'Engineering design review', 'Failure analysis and investigation', 'Asset condition assessment'],
      industries: ['Mining', 'Manufacturing', 'Energy', 'Infrastructure'],
      process: ['Initial Consultation', 'Data Collection & Analysis', 'Findings & Recommendations', 'Implementation Support', 'Follow-Up Assessment'],
    },
    {
      icon: Gauge, title: 'Preventative Maintenance Solutions',
      description: 'Structured preventative maintenance programs, condition monitoring, and reliability engineering services designed to minimize unplanned downtime and maximize the lifespan of your critical assets.',
      benefits: ['Minimized unplanned downtime', 'Predictable maintenance costs', 'Extended equipment life', 'Improved safety and reliability', 'Data-driven maintenance decisions'],
      capabilities: ['Scheduled maintenance programs', 'Condition monitoring (vibration, thermography, oil analysis)', 'Reliability engineering', 'Predictive maintenance strategies', 'Maintenance optimization', 'Spare parts management'],
      industries: ['Mining', 'Manufacturing', 'Energy', 'Industrial Plants'],
      process: ['Asset Criticality Assessment', 'Maintenance Strategy Development', 'Program Implementation', 'Condition Monitoring Setup', 'Continuous Improvement & Optimization'],
    },
  ]

  return (
    <>
      <PageHero title="Our Services" subtitle="Comprehensive industrial engineering solutions delivered with precision, expertise, and an unwavering commitment to quality." breadcrumb="Home / Services" />

      {/* Service Navigation Tabs */}
      <div className="sticky top-20 z-30 bg-white border-b border-mte-gray shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-4 overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
            {services.map((service, idx) => (
              <button
                key={service.title}
                onClick={() => {
                  setActiveServiceTab(idx)
                  const el = document.getElementById(`service-${idx}`)
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-dm-sans text-sm font-medium whitespace-nowrap transition-all ${
                  activeServiceTab === idx
                    ? 'bg-gradient-to-r from-mte-indigo to-mte-blue text-white shadow-lg shadow-mte-indigo/20'
                    : 'bg-mte-gray/50 text-mte-charcoal/60 hover:bg-mte-gray'
                }`}
              >
                <service.icon className="w-4 h-4" />
                {service.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Service Sections */}
      {services.map((service, idx) => (
        <section
          key={service.title}
          id={`service-${idx}`}
          className={`py-20 lg:py-24 ${idx % 2 === 0 ? 'bg-white' : 'bg-mte-gray/30'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7 }}
              className="grid lg:grid-cols-2 gap-12 items-start"
            >
              {/* Left - Service Info */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-xl flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <span className="font-dm-sans text-sm text-mte-orange font-semibold">Service {String(idx + 1).padStart(2, '0')}</span>
                    <h3 className="font-montserrat text-2xl lg:text-3xl font-bold text-mte-charcoal">{service.title}</h3>
                  </div>
                </div>
                <p className="font-inter text-mte-charcoal/60 leading-relaxed mb-8">{service.description}</p>

                {/* Benefits */}
                <h4 className="font-montserrat text-lg font-bold text-mte-charcoal mb-4">Key Benefits</h4>
                <ul className="space-y-3 mb-8">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-mte-blue flex-shrink-0 mt-0.5" />
                      <span className="font-inter text-sm text-mte-charcoal/70">{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* Industries Served */}
                <div className="flex flex-wrap gap-2">
                  {service.industries.map((ind) => (
                    <span key={ind} className="px-3 py-1 bg-mte-indigo/10 text-mte-indigo rounded-full font-dm-sans text-xs font-semibold">
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right - Capabilities & Process */}
              <div>
                {/* Capabilities */}
                <div className="bg-gradient-to-br from-mte-indigo/5 to-mte-blue/5 rounded-2xl p-6 lg:p-8 mb-6 border border-mte-indigo/10">
                  <h4 className="font-montserrat text-lg font-bold text-mte-charcoal mb-4">Capabilities</h4>
                  <ul className="space-y-2">
                    {service.capabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-mte-orange flex-shrink-0 mt-1" />
                        <span className="font-inter text-sm text-mte-charcoal/70">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Process Steps */}
                <div className="bg-mte-dark rounded-2xl p-6 lg:p-8">
                  <h4 className="font-montserrat text-lg font-bold text-white mb-6">Our Process</h4>
                  <div className="space-y-4">
                    {service.process.map((step, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="font-montserrat text-xs font-bold text-white">{i + 1}</span>
                        </div>
                        <p className="font-inter text-sm text-white/70 pt-1">{step}</p>
                      </div>
                    ))}
                  </div>
                  <CTAButton variant="primary" className="mt-6 w-full justify-center">
                    Request This Service <ArrowRight className="w-4 h-4" />
                  </CTAButton>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}
    </>
  )
}

// ==================== INDUSTRIES PAGE ====================
function IndustriesPage() {
  const industries = [
    { icon: Mountain, name: 'Mining', description: 'Comprehensive maintenance and engineering services for mining operations, from equipment repair to infrastructure development. We understand the demands of the mining environment and deliver solutions that maximize uptime.', services: ['Mechanical Maintenance', 'Electrical Maintenance', 'Equipment Supply', 'Preventative Maintenance'], image: '/project-gears.jpg' },
    { icon: Factory, name: 'Manufacturing', description: 'Keeping production lines running with expert maintenance, rapid breakdown response, and quality spare parts supply. Our manufacturing clients rely on us for consistent, reliable service.', services: ['Mechanical Maintenance', 'Electrical Installation', 'Spares Supply', 'Consultation'], image: '/project-generator.jpg' },
    { icon: Settings, name: 'Industrial Plants', description: 'Full-spectrum support for industrial plant operations including water treatment, pump stations, and processing facilities. We maintain critical infrastructure that keeps plants operational.', services: ['Plant Equipment Support', 'Pipeline Services', 'Treatment Plants', 'Preventative Maintenance'], image: '/project-water.jpg' },
    { icon: ZapOff, name: 'Energy', description: 'Specialized services for the energy sector including generator supply, electrical infrastructure maintenance, and power distribution systems. Supporting South Africa\'s energy needs.', services: ['Generator Supply', 'Electrical Maintenance', 'Cable Installation', 'Compliance'], image: '/project-electrical.jpg' },
    { icon: Truck, name: 'Logistics', description: 'Engineering and maintenance services that support logistics and supply chain operations, ensuring material handling equipment and infrastructure remain operational.', services: ['Mechanical Maintenance', 'Equipment Supply', 'Industrial Support', 'Consultation'], image: '/project-civil.jpg' },
    { icon: Building2, name: 'Infrastructure', description: 'Civil and infrastructure engineering services including road maintenance, pipeline construction, and structural works. CIDB accredited for professional infrastructure delivery.', services: ['Civil Construction', 'Pipeline Installation', 'Road Maintenance', 'Structural Works'], image: '/project-pipes.jpg' },
    { icon: Cog, name: 'Engineering', description: 'Dedicated engineering consultation and support services for engineering firms and contractors. We provide technical expertise, project management, and specialized skills.', services: ['Engineering Consultation', 'Project Management', 'Technical Advisory', 'Quality Control'], image: '/project-gears.jpg' },
  ]

  return (
    <>
      <PageHero title="Industries We Serve" subtitle="Delivering specialized engineering solutions across South Africa's key industrial sectors." breadcrumb="Home / Industries" />

      <LightSection>
        <SectionHeader title="Cross-Industry Expertise" subtitle="Our experience spans multiple industries, giving us unique insight into the challenges and requirements of each sector." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, idx) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group rounded-2xl overflow-hidden border border-mte-gray hover:border-mte-indigo/20 transition-all card-lift"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${ind.image})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-mte-deeper/90 via-mte-deeper/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-lg flex items-center justify-center">
                    <ind.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-montserrat text-xl font-bold text-white">{ind.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="font-inter text-sm text-mte-charcoal/60 leading-relaxed mb-4">{ind.description}</p>
                <h4 className="font-dm-sans text-xs text-mte-charcoal/40 uppercase tracking-wider mb-2">Services Applicable</h4>
                <div className="flex flex-wrap gap-1.5">
                  {ind.services.map((s) => (
                    <span key={s} className="px-2 py-1 bg-mte-indigo/5 text-mte-indigo rounded text-xs font-dm-sans">{s}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </LightSection>

      {/* Cross-Industry Benefits */}
      <DarkSection>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-montserrat text-3xl lg:text-4xl font-bold text-white mb-4">Why Industry Leaders Choose MTE</h2>
          <p className="font-inter text-white/60 leading-relaxed">Our cross-industry experience means we bring best practices and innovative solutions from one sector to another.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: BarChart3, title: 'Proven Track Record', desc: '100+ successful projects across all major industrial sectors in South Africa.' },
            { icon: Clock, title: 'Rapid Response', desc: 'Emergency breakdown response and quick turnaround on critical maintenance needs.' },
            { icon: ShieldCheck, title: 'Safety Compliant', desc: 'Full compliance with industry safety standards and OHS regulations.' },
            { icon: Award, title: 'BBBEE Level 1', desc: 'Maximize your procurement score with our Level 1 BBBEE certification.' },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-mte-deeper border border-white/5 rounded-2xl p-6 text-center hover:border-mte-blue/20 transition-all"
            >
              <item.icon className="w-8 h-8 text-mte-orange mx-auto mb-3" />
              <h3 className="font-montserrat text-base font-bold text-white mb-2">{item.title}</h3>
              <p className="font-inter text-xs text-white/50 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </DarkSection>
    </>
  )
}

// ==================== PROJECTS PAGE ====================
function ProjectsPage() {
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Mechanical', 'Civil', 'Electrical']

  const projects = [
    { title: 'Sasol Waste Water Treatment', category: 'Civil', description: 'Complete mechanical and civil refurbishment of waste water treatment facilities at Sasol Secunda operations.', image: '/project-water.jpg' },
    { title: 'Gearbox Refurbishment Program', category: 'Mechanical', description: 'Major gearbox repair and rebuilding project for mining conveyor systems across multiple sites.', image: '/project-gears.jpg' },
    { title: 'Industrial Electrical Installation', category: 'Electrical', description: 'Full electrical installation including cable laying, panel wiring, and compliance certification for a new manufacturing plant.', image: '/project-electrical.jpg' },
    { title: 'Generator Supply & Installation', category: 'Electrical', description: 'Supply and professional installation of backup generator systems for critical infrastructure.', image: '/project-generator.jpg' },
    { title: 'Pipeline Construction Project', category: 'Civil', description: 'Waste and water pipeline construction for municipal infrastructure development.', image: '/project-pipes.jpg' },
    { title: 'Road & Civil Infrastructure', category: 'Civil', description: 'Road maintenance and civil engineering works with CIDB 6CE PE accreditation.', image: '/project-civil.jpg' },
    { title: 'Pump Station Overhaul', category: 'Mechanical', description: 'Complete pump station overhaul including pump repair, valve replacement, and system optimization.', image: '/project-water.jpg' },
    { title: 'Motor Rewinding & Repair', category: 'Electrical', description: 'Large-scale motor repair and rewinding project for industrial plant operations.', image: '/project-electrical.jpg' },
  ]

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter)

  const cidbGrades = [
    { grade: '7GB', desc: 'General Building', rating: 'R13 Million' },
    { grade: '6CE', desc: 'Civil Engineering', rating: 'R13 Million' },
    { grade: '4ME', desc: 'Mechanical Engineering', rating: 'R6 Million' },
    { grade: '4EP', desc: 'Electrical Engineering', rating: 'R6 Million' },
  ]

  return (
    <>
      <PageHero title="Our Portfolio" subtitle="Showcasing our expertise across mechanical, civil, and electrical engineering disciplines." breadcrumb="Home / Projects" />

      <LightSection>
        {/* Filters */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 rounded-full font-dm-sans text-sm font-semibold transition-all ${
                filter === f
                  ? 'bg-gradient-to-r from-mte-indigo to-mte-blue text-white shadow-lg shadow-mte-indigo/20'
                  : 'bg-mte-gray/50 text-mte-charcoal/60 hover:bg-mte-gray'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
              >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${project.image})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-mte-deeper via-mte-deeper/40 to-transparent" />
                <div className="absolute inset-0 bg-mte-indigo/0 group-hover:bg-mte-indigo/30 transition-colors duration-500" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-mte-orange text-white rounded-full font-dm-sans text-xs font-semibold">
                    {project.category}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-montserrat text-lg font-bold text-white mb-2">{project.title}</h3>
                  <p className="font-inter text-sm text-white/70 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LightSection>

      {/* Case Study Feature */}
      <DarkSection>
        <SectionHeader title="Featured Case Study" subtitle="A closer look at one of our flagship projects." light />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div className="rounded-2xl overflow-hidden aspect-video">
            <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url(/project-water.jpg)' }} />
          </div>
          <div>
            <span className="inline-flex items-center gap-2 bg-mte-orange/10 border border-mte-orange/20 rounded-full px-4 py-1.5 mb-4">
              <span className="font-dm-sans text-xs text-mte-orange font-semibold">Civil &amp; Mechanical Engineering</span>
            </span>
            <h3 className="font-montserrat text-2xl lg:text-3xl font-bold text-white mb-4">
              Sasol Waste Water Treatment Plant Refurbishment
            </h3>
            <p className="font-inter text-white/60 leading-relaxed mb-6">
              A comprehensive refurbishment project that transformed aging infrastructure into a modern,
              efficient treatment facility. Our team delivered both mechanical and civil engineering solutions
              under tight timelines while maintaining full plant operations.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-mte-deeper rounded-xl p-4 text-center">
                <p className="font-montserrat text-2xl font-bold text-mte-orange">12</p>
                <p className="font-inter text-xs text-white/50">Weeks</p>
              </div>
              <div className="bg-mte-deeper rounded-xl p-4 text-center">
                <p className="font-montserrat text-2xl font-bold text-mte-orange">98%</p>
                <p className="font-inter text-xs text-white/50">Uptime</p>
              </div>
              <div className="bg-mte-deeper rounded-xl p-4 text-center">
                <p className="font-montserrat text-2xl font-bold text-mte-orange">0</p>
                <p className="font-inter text-xs text-white/50">Incidents</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                'Complete mechanical overhaul of treatment equipment',
                'Civil structural repairs and reinforcement',
                'Pipeline replacement and new installations',
                'Zero safety incidents throughout the project',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-mte-orange flex-shrink-0 mt-0.5" />
                  <span className="font-inter text-sm text-white/70">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </DarkSection>

      {/* CIDB Accreditations */}
      <LightSection>
        <SectionHeader title="CIDB Accreditations" subtitle="Our Construction Industry Development Board grading reflects our proven capability and financial standing." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cidbGrades.map((grade, idx) => (
            <motion.div
              key={grade.grade}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center p-8 rounded-2xl border border-mte-gray hover:border-mte-indigo/20 transition-all card-lift"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="font-montserrat text-lg font-bold text-white">{grade.grade}</span>
              </div>
              <h3 className="font-montserrat text-lg font-bold text-mte-charcoal mb-1">{grade.desc}</h3>
              <p className="font-inter text-sm text-mte-charcoal/50">Rating: {grade.rating}</p>
            </motion.div>
          ))}
        </div>
      </LightSection>
    </>
  )
}

// ==================== YOUTH DEVELOPMENT PAGE ====================
function YouthPage({ setCurrentPage }: { setCurrentPage: (p: PageId) => void }) {
  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [setCurrentPage])

  const programs = [
    { icon: GraduationCap, title: 'Skills Development', desc: 'Comprehensive technical skills training programs designed to equip young people with practical, industry-relevant capabilities. From basic mechanical skills to advanced engineering techniques, we prepare the next generation for real-world challenges.' },
    { icon: Compass, title: 'Career Guidance', desc: 'Dedicated career guidance for high school learners with a focus on engineering fields. We provide insights into various engineering disciplines, educational pathways, and career opportunities to help young people make informed decisions about their future.' },
    { icon: Users, title: 'Engineering Mentorship', desc: 'One-on-one mentorship pairing with experienced engineers and technicians. Our mentors provide hands-on guidance, share industry knowledge, and help young professionals navigate their early careers in engineering.' },
    { icon: Heart, title: 'Community Development', desc: 'Community-based programs that combine skills development with local infrastructure improvement. These initiatives create lasting impact by empowering communities while providing practical learning opportunities.' },
  ]

  const testimonials = [
    { name: 'Lerato M.', program: 'Engineering Mentorship', quote: 'The mentorship program changed my life. I went from not knowing what career path to follow to securing an apprenticeship at a major mining company. MTE showed me what was possible.' },
    { name: 'Sibusiso N.', program: 'Skills Development', quote: 'The practical training I received was invaluable. Working on real equipment gave me confidence and skills that classroom learning alone could never provide.' },
    { name: 'Nomsa D.', program: 'Career Guidance', quote: 'MTE\'s career guidance program opened my eyes to the world of engineering. I\'m now studying mechanical engineering and it\'s all because of the exposure they gave me.' },
  ]

  return (
    <>
      <PageHero title="Building Tomorrow&apos;s Engineers" subtitle="Investing in South Africa's future through youth development, skills training, and mentorship programs." breadcrumb="Home / Youth Development" />

      {/* Programs */}
      <LightSection>
        <SectionHeader title="Our Programs" subtitle="Structured programs designed to create pathways into engineering for South Africa's youth." />
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, idx) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              className="flex gap-6 p-6 rounded-2xl border border-mte-gray hover:border-mte-indigo/20 transition-all card-lift"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-xl flex items-center justify-center flex-shrink-0">
                <program.icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-montserrat text-xl font-bold text-mte-charcoal mb-3">{program.title}</h3>
                <p className="font-inter text-sm text-mte-charcoal/60 leading-relaxed">{program.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </LightSection>

      {/* Impact Stats */}
      <section className="py-20 lg:py-28 bg-gradient-to-r from-mte-indigo to-mte-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-montserrat text-3xl lg:text-4xl font-bold text-white text-center mb-16">Our Impact</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: 200, suffix: '+', label: 'Youth Trained', icon: GraduationCap },
              { value: 85, suffix: '%', label: 'Placement Rate', icon: Briefcase },
              { value: 10, suffix: '+', label: 'Communities Impacted', icon: UsersRound },
              { value: 50, suffix: '+', label: 'Careers Launched', icon: Rocket },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-10 h-10 text-mte-orange mx-auto mb-3" />
                <div className="font-montserrat text-4xl lg:text-5xl font-bold text-white mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="font-inter text-sm text-white/70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <LightSection>
        <SectionHeader title="Participant Stories" subtitle="Real stories from young people whose lives have been transformed through our programs." />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl border border-mte-gray hover:border-mte-indigo/20 transition-all"
            >
              <Quote className="w-8 h-8 text-mte-indigo/20 mb-4" />
              <p className="font-inter text-sm text-mte-charcoal/70 leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-full flex items-center justify-center">
                  <span className="font-montserrat text-sm font-bold text-white">{t.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-montserrat text-sm font-bold text-mte-charcoal">{t.name}</p>
                  <p className="font-dm-sans text-xs text-mte-orange">{t.program}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </LightSection>

      {/* CTA */}
      <DarkSection>
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-montserrat text-3xl lg:text-4xl font-bold text-white mb-6">
              Partner With Us for Youth Development
            </h2>
            <p className="font-inter text-white/60 leading-relaxed mb-8">
              Whether you&apos;re a corporate looking to invest in skills development, an educational institution seeking
              industry partnerships, or a young person looking for opportunities — we want to hear from you.
            </p>
            <CTAButton variant="orange" onClick={() => navigateTo('contact')}>
              Get in Touch <ArrowRight className="w-4 h-4" />
            </CTAButton>
          </motion.div>
        </div>
      </DarkSection>
    </>
  )
}

// ==================== CONTACT PAGE ====================
function ContactPage() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', service: '', message: ''
  })
  const [rfqData, setRfqData] = useState({
    projectType: '', budget: '', timeline: '', contactName: '', contactEmail: '', contactPhone: ''
  })

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleRfqChange = (field: string, value: string) => {
    setRfqData(prev => ({ ...prev, [field]: value }))
  }

  const serviceOptions = [
    'Mechanical Maintenance', 'Electrical Maintenance', 'Plant Equipment Support',
    'Engineering Spares Supply', 'Industrial Support Services', 'Preventative Maintenance',
    'Engineering Consultation', 'Other'
  ]

  return (
    <>
      <PageHero title="Contact Us" subtitle="Get in touch for a consultation, quote, or to learn more about our services." breadcrumb="Home / Contact" />

      <LightSection>
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-montserrat text-2xl font-bold text-mte-charcoal mb-2">Send Us a Message</h2>
            <p className="font-inter text-sm text-mte-charcoal/50 mb-8">Fill out the form and our team will get back to you within 24 hours.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-dm-sans text-sm font-semibold text-mte-charcoal mb-1.5 block">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleFormChange('name', e.target.value)}
                    className="w-full px-4 py-3 border border-mte-gray rounded-xl font-inter text-sm focus:outline-none focus:border-mte-indigo focus:ring-2 focus:ring-mte-indigo/20 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="font-dm-sans text-sm font-semibold text-mte-charcoal mb-1.5 block">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleFormChange('email', e.target.value)}
                    className="w-full px-4 py-3 border border-mte-gray rounded-xl font-inter text-sm focus:outline-none focus:border-mte-indigo focus:ring-2 focus:ring-mte-indigo/20 transition-all"
                    placeholder="john@company.co.za"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-dm-sans text-sm font-semibold text-mte-charcoal mb-1.5 block">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleFormChange('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-mte-gray rounded-xl font-inter text-sm focus:outline-none focus:border-mte-indigo focus:ring-2 focus:ring-mte-indigo/20 transition-all"
                    placeholder="+27 82 123 4567"
                  />
                </div>
                <div>
                  <label className="font-dm-sans text-sm font-semibold text-mte-charcoal mb-1.5 block">Company</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => handleFormChange('company', e.target.value)}
                    className="w-full px-4 py-3 border border-mte-gray rounded-xl font-inter text-sm focus:outline-none focus:border-mte-indigo focus:ring-2 focus:ring-mte-indigo/20 transition-all"
                    placeholder="Company Name"
                  />
                </div>
              </div>
              <div>
                <label className="font-dm-sans text-sm font-semibold text-mte-charcoal mb-1.5 block">Service Interest</label>
                <select
                  value={formData.service}
                  onChange={(e) => handleFormChange('service', e.target.value)}
                  className="w-full px-4 py-3 border border-mte-gray rounded-xl font-inter text-sm focus:outline-none focus:border-mte-indigo focus:ring-2 focus:ring-mte-indigo/20 transition-all bg-white"
                >
                  <option value="">Select a service...</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-dm-sans text-sm font-semibold text-mte-charcoal mb-1.5 block">Message *</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleFormChange('message', e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 border border-mte-gray rounded-xl font-inter text-sm focus:outline-none focus:border-mte-indigo focus:ring-2 focus:ring-mte-indigo/20 transition-all resize-none"
                  placeholder="Tell us about your project or inquiry..."
                />
              </div>
              <CTAButton variant="primary" className="w-full justify-center">
                <Send className="w-4 h-4" /> Send Message
              </CTAButton>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-montserrat text-2xl font-bold text-mte-charcoal mb-2">Get in Touch</h2>
            <p className="font-inter text-sm text-mte-charcoal/50 mb-8">We&apos;re ready to discuss your next project.</p>

            <div className="space-y-5 mb-8">
              {[
                { icon: MapPin, label: 'Address', value: COMPANY_INFO.address },
                { icon: Phone, label: 'Phone', value: COMPANY_INFO.phone },
                { icon: Mail, label: 'Email', value: COMPANY_INFO.email },
                { icon: Clock, label: 'Business Hours', value: COMPANY_INFO.hours },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-xl bg-mte-gray/30">
                  <div className="w-10 h-10 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-dm-sans text-xs text-mte-charcoal/40 uppercase tracking-wider">{item.label}</p>
                    <p className="font-inter text-sm text-mte-charcoal mt-1">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-mte-gray/30 rounded-2xl flex items-center justify-center border border-mte-gray">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-mte-indigo/30 mx-auto mb-2" />
                <p className="font-inter text-sm text-mte-charcoal/40">48E Jupiter Street, Sasolburg</p>
                <p className="font-inter text-xs text-mte-charcoal/30 mt-1">Interactive map coming soon</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              <p className="font-dm-sans text-sm text-mte-charcoal/50">Follow us:</p>
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-mte-gray/50 rounded-full flex items-center justify-center text-mte-charcoal/40 hover:bg-mte-indigo hover:text-white transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </LightSection>

      {/* RFQ Section */}
      <DarkSection>
        <SectionHeader title="Request a Quick Quote" subtitle="Need a fast estimate? Fill out the details below and we'll get back to you with a quote." light />
        <div className="max-w-3xl mx-auto">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Project Type *</label>
                <select
                  value={rfqData.projectType}
                  onChange={(e) => handleRfqChange('projectType', e.target.value)}
                  className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white"
                >
                  <option value="">Select project type...</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Budget Range</label>
                <select
                  value={rfqData.budget}
                  onChange={(e) => handleRfqChange('budget', e.target.value)}
                  className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white"
                >
                  <option value="">Select budget range...</option>
                  <option value="under-100k">Under R100,000</option>
                  <option value="100k-500k">R100,000 - R500,000</option>
                  <option value="500k-1m">R500,000 - R1,000,000</option>
                  <option value="1m-5m">R1,000,000 - R5,000,000</option>
                  <option value="5m+">R5,000,000+</option>
                </select>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              <div>
                <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Contact Name *</label>
                <input
                  type="text"
                  value={rfqData.contactName}
                  onChange={(e) => handleRfqChange('contactName', e.target.value)}
                  className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white"
                  placeholder="Full name"
                />
              </div>
              <div>
                <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Email *</label>
                <input
                  type="email"
                  value={rfqData.contactEmail}
                  onChange={(e) => handleRfqChange('contactEmail', e.target.value)}
                  className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white"
                  placeholder="email@company.co.za"
                />
              </div>
              <div>
                <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Phone</label>
                <input
                  type="tel"
                  value={rfqData.contactPhone}
                  onChange={(e) => handleRfqChange('contactPhone', e.target.value)}
                  className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white"
                  placeholder="+27 82 123 4567"
                />
              </div>
            </div>
            <div>
              <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Desired Timeline</label>
              <select
                value={rfqData.timeline}
                onChange={(e) => handleRfqChange('timeline', e.target.value)}
                className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white"
              >
                <option value="">Select timeline...</option>
                <option value="asap">ASAP / Emergency</option>
                <option value="1-2weeks">1-2 Weeks</option>
                <option value="1month">1 Month</option>
                <option value="3months">3 Months</option>
                <option value="6months+">6+ Months</option>
              </select>
            </div>
            <CTAButton variant="orange" className="w-full justify-center">
              <FileText className="w-4 h-4" /> Submit Quote Request
            </CTAButton>
          </form>
        </div>
      </DarkSection>

      {/* WhatsApp Floating Button Concept */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/27169711616"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="font-dm-sans text-sm font-semibold">WhatsApp Us</span>
        </a>
      </div>
    </>
  )
}

// ==================== CAREERS PAGE ====================
function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<number | null>(null)

  const jobs = [
    {
      title: 'Engineering Intern',
      type: 'Internship',
      location: 'Sasolburg, Free State',
      desc: 'Join our internship program and gain hands-on experience in industrial engineering. Work alongside experienced engineers on real projects across mining, manufacturing, and energy sectors.',
      requirements: ['Degree/Diploma in Mechanical or Electrical Engineering', 'Strong interest in industrial maintenance', 'Willingness to learn and work in plant environments', 'Valid driver\'s license advantageous'],
    },
    {
      title: 'Mechanical Technician',
      type: 'Full-Time',
      location: 'Sasolburg, Free State',
      desc: 'Experienced mechanical technician needed for maintenance and repair of industrial equipment. You\'ll work on pumps, gearboxes, and rotating equipment across our client sites.',
      requirements: ['N6 / Trade Test in Mechanical Engineering', '3+ years industrial maintenance experience', 'Experience with pumps, gearboxes, and alignment', 'Safety certification (OHSA)'],
    },
    {
      title: 'Electrical Artisan',
      type: 'Full-Time',
      location: 'Sasolburg, Free State',
      desc: 'Skilled electrical artisan required for motor repair, cable installation, and panel wiring projects. Must be able to work independently and as part of a team on industrial sites.',
      requirements: ['Trade Test as Electrician', '4+ years industrial electrical experience', 'Wireman\'s license advantageous', 'Knowledge of SANS codes and standards'],
    },
    {
      title: 'Junior Project Manager',
      type: 'Full-Time',
      location: 'Sasolburg, Free State',
      desc: 'Support project management activities including planning, coordination, and reporting for industrial engineering projects. Ideal candidate has engineering background with project management aspirations.',
      requirements: ['Degree in Engineering or Project Management', '2+ years project coordination experience', 'Strong organizational and communication skills', 'Proficiency in MS Project / similar tools'],
    },
  ]

  return (
    <>
      <PageHero title="Join Our Team" subtitle="Build your career with South Africa's trusted industrial engineering partner." breadcrumb="Home / Careers" />

      {/* Culture Section */}
      <LightSection>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-montserrat text-3xl lg:text-4xl font-bold text-mte-charcoal mb-6">
              Our <span className="text-mte-indigo">Culture</span>
            </h2>
            <p className="font-inter text-mte-charcoal/60 leading-relaxed mb-4">
              At MTE, we foster a culture of excellence, innovation, and mutual respect. We believe that
              every team member contributes to our success and deserves the opportunity to grow professionally.
            </p>
            <p className="font-inter text-mte-charcoal/60 leading-relaxed mb-6">
              Our work environment emphasizes safety, continuous learning, and collaboration. We invest in
              our people through training programs, mentorship, and career development pathways.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Shield, label: 'Safety First Culture' },
                { icon: Lightbulb, label: 'Innovation Encouraged' },
                { icon: Users, label: 'Team Collaboration' },
                { icon: TrendingUp, label: 'Career Growth' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 p-3 rounded-xl bg-mte-indigo/5">
                  <item.icon className="w-5 h-5 text-mte-indigo" />
                  <span className="font-inter text-sm text-mte-charcoal">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden aspect-[4/3]"
          >
            <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url(/hero-bg.jpg)' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-mte-deeper/80 via-mte-deeper/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-montserrat text-2xl font-bold text-white">&ldquo;We bring quality to you&rdquo;</p>
              <p className="font-inter text-sm text-white/60 mt-1">This extends to how we treat our team</p>
            </div>
          </motion.div>
        </div>
      </LightSection>

      {/* Job Opportunities */}
      <DarkSection>
        <SectionHeader title="Current Opportunities" subtitle="Explore open positions and find your next career move with MTE." light />
        <div className="space-y-4 max-w-4xl mx-auto">
          {jobs.map((job, idx) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-mte-deeper border border-white/5 rounded-2xl overflow-hidden hover:border-mte-blue/20 transition-all"
            >
              <button
                onClick={() => setSelectedJob(selectedJob === idx ? null : idx)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-xl flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-montserrat text-lg font-bold text-white">{job.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="px-2 py-0.5 bg-mte-orange/10 text-mte-orange rounded font-dm-sans text-xs font-semibold">{job.type}</span>
                      <span className="font-inter text-xs text-white/40">{job.location}</span>
                    </div>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: selectedJob === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-white/40" />
                </motion.div>
              </button>

              <AnimatePresence>
                {selectedJob === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-white/5 pt-4">
                      <p className="font-inter text-sm text-white/60 leading-relaxed mb-4">{job.desc}</p>
                      <h4 className="font-montserrat text-sm font-bold text-white mb-3">Requirements:</h4>
                      <ul className="space-y-2 mb-4">
                        {job.requirements.map((req, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-mte-orange flex-shrink-0 mt-0.5" />
                            <span className="font-inter text-sm text-white/50">{req}</span>
                          </li>
                        ))}
                      </ul>
                      <CTAButton variant="primary">
                        Apply Now <ArrowRight className="w-4 h-4" />
                      </CTAButton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </DarkSection>

      {/* Apprenticeship & Internship Programs */}
      <LightSection>
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-8 rounded-2xl border border-mte-gray hover:border-mte-indigo/20 transition-all"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-mte-indigo to-mte-blue rounded-xl flex items-center justify-center mb-5">
              <Hammer className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-montserrat text-xl font-bold text-mte-charcoal mb-4">Apprenticeship Programs</h3>
            <p className="font-inter text-sm text-mte-charcoal/60 leading-relaxed mb-4">
              Our apprenticeship programs provide structured, hands-on training for aspiring artisans.
              You&apos;ll work alongside experienced tradespeople, gaining practical skills and industry
              knowledge while earning a stipend.
            </p>
            <ul className="space-y-2">
              {['Mechanical Fitter apprenticeships', 'Electrical apprenticeships', 'Welding and fabrication', 'Structured mentorship and assessment'].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-mte-indigo flex-shrink-0 mt-0.5" />
                  <span className="font-inter text-sm text-mte-charcoal/60">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-8 rounded-2xl border border-mte-gray hover:border-mte-orange/20 transition-all"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-mte-orange to-amber-500 rounded-xl flex items-center justify-center mb-5">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-montserrat text-xl font-bold text-mte-charcoal mb-4">Internship Programs</h3>
            <p className="font-inter text-sm text-mte-charcoal/60 leading-relaxed mb-4">
              Our internship programs offer graduates the opportunity to bridge the gap between academic
              learning and practical application. Gain real-world experience on live engineering projects
              with guided mentorship.
            </p>
            <ul className="space-y-2">
              {['6-12 month structured programs', 'Rotational exposure across departments', 'Professional development workshops', 'Potential for permanent placement'].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-mte-orange flex-shrink-0 mt-0.5" />
                  <span className="font-inter text-sm text-mte-charcoal/60">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </LightSection>

      {/* Application Form */}
      <DarkSection>
        <SectionHeader title="Apply Now" subtitle="Submit your application and take the first step towards a rewarding career at MTE." light />
        <div className="max-w-3xl mx-auto">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Full Name *</label>
                <input type="text" className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white" placeholder="Your full name" />
              </div>
              <div>
                <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Email *</label>
                <input type="email" className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white" placeholder="your@email.co.za" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Phone *</label>
                <input type="tel" className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white" placeholder="+27 82 123 4567" />
              </div>
              <div>
                <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Position Applied For *</label>
                <select className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white">
                  <option value="">Select position...</option>
                  {jobs.map((job) => (
                    <option key={job.title} value={job.title}>{job.title}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Cover Letter</label>
              <textarea rows={4} className="w-full px-4 py-3 border border-white/10 rounded-xl font-inter text-sm focus:outline-none focus:border-mte-blue focus:ring-2 focus:ring-mte-blue/20 transition-all bg-mte-deeper text-white resize-none" placeholder="Tell us why you'd be a great fit..." />
            </div>
            <div>
              <label className="font-dm-sans text-sm font-semibold text-white mb-1.5 block">Upload CV</label>
              <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-mte-blue/30 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-white/20 mx-auto mb-2" />
                <p className="font-inter text-sm text-white/40">Click to upload or drag and drop</p>
                <p className="font-inter text-xs text-white/20 mt-1">PDF, DOC, DOCX (Max 5MB)</p>
              </div>
            </div>
            <CTAButton variant="orange" className="w-full justify-center">
              <Send className="w-4 h-4" /> Submit Application
            </CTAButton>
          </form>
        </div>
      </DarkSection>
    </>
  )
}

// ==================== MAIN APP ====================
export default function MTEWebsite() {
  const [currentPage, setCurrentPage] = useState<PageId>('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage setCurrentPage={setCurrentPage} />
      case 'about': return <AboutPage />
      case 'services': return <ServicesPage />
      case 'industries': return <IndustriesPage />
      case 'projects': return <ProjectsPage />
      case 'youth': return <YouthPage setCurrentPage={setCurrentPage} />
      case 'contact': return <ContactPage />
      case 'careers': return <CareersPage />
      default: return <HomePage setCurrentPage={setCurrentPage} />
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer setCurrentPage={setCurrentPage} />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/27169711616?text=Hello%20MTE%2C%20I%27d%20like%20to%20enquire%20about%20your%20engineering%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
      >
        <span className="hidden lg:flex items-center bg-white rounded-full px-4 py-2 shadow-lg text-sm font-dm-sans text-mte-charcoal font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 whitespace-nowrap">
          Chat with us on WhatsApp
        </span>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 2, type: 'spring', stiffness: 200, damping: 15 }}
          className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/40 hover:scale-110 transition-all duration-300"
        >
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </motion.div>
      </a>
    </div>
  )
}
