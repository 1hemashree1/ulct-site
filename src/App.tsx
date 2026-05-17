/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Scale, 
  Users, 
  FileText, 
  Mail, 
  ChevronRight, 
  Menu, 
  X,
  Building,
  CheckCircle2,
  ArrowRight,
  Gavel,
  Check,
  Award
} from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

type Page = 'home' | 'about' | 'law' | 'trust' | 'success' | 'claim';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
};

export default function App() {
  const [currPage, setCurrPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    claimType: 'UCC1',
    details: ''
  });

  const navigate = (page: Page) => {
    setCurrPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    try {
      await addDoc(collection(db, 'submissions'), {
        ...formData,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setFormStatus('success');
      setFormData({ fullName: '', email: '', phone: '', address: '', claimType: 'UCC1', details: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setFormStatus('error');
    }
  };

  // --- Components for Sections ---

  const Navigation = () => (
    <nav className="fixed top-0 w-full z-50 bg-paper/90 backdrop-blur-sm border-b border-ink/5">
      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('home')}>
          <Building className="w-8 h-8 text-accent" />
          <div className="flex flex-col">
            <span className="text-xl font-serif font-bold tracking-tight uppercase leading-none">ULCT</span>
            <span className="text-[8px] uppercase tracking-[0.3em] text-accent mt-1">Universal Law Community Trust</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          {(['home', 'about', 'law', 'trust', 'success'] as Page[]).map((p) => (
            <button 
              key={p} 
              onClick={() => navigate(p)}
              className={`nav-link ${currPage === p ? 'active' : ''}`}
            >
              {p === 'success' ? 'Success System' : p}
            </button>
          ))}
          <button 
            onClick={() => navigate('claim')}
            className="px-8 py-3 bg-ink text-paper rounded-full text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-accent transition-all hover:scale-105 active:scale-95"
          >
            Claim Sovereignty
          </button>
        </div>

        <button className="lg:hidden text-ink" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );

  const HomeView = () => (
    <motion.div {...fadeInUp} className="pt-48 pb-20">
      <div className="classic-centered">
        <span className="section-label">In Truth We Trust</span>
        <h1 className="text-6xl md:text-8xl mb-8 leading-[1]">
          Reclaiming the <br />
          <span className="italic-serif text-accent underline decoration-accent/20 underline-offset-8">Divine Trust</span>
        </h1>
        <p className="text-xl text-ink/50 max-w-2xl mx-auto mb-16 leading-relaxed font-light">
          We stand beyond the veil of legal fiction. The Universal Law Community Trust is a vessel for the protection of inherent rights, asset preservation, and communal sovereignty.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-24 max-w-4xl mx-auto">
          <div className="legal-card group cursor-pointer" onClick={() => navigate('law')}>
            <Scale className="w-10 h-10 text-accent mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl mb-4">Universal Law</h3>
            <p className="text-ink/40 text-sm leading-relaxed mb-6 italic-serif">
              "That which is natural is supreme. That which is fictional lacks jurisdiction over the living."
            </p>
            <div className="flex items-center gap-2 text-accent text-[10px] font-bold uppercase tracking-widest">
              Explore Jurisprudence <ArrowRight className="w-3 h-3" />
            </div>
          </div>
          <div className="legal-card group cursor-pointer" onClick={() => navigate('trust')}>
            <Shield className="w-10 h-10 text-accent mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl mb-4">Trust Formation</h3>
            <p className="text-ink/40 text-sm leading-relaxed mb-6 italic-serif">
              Secure family assets from lien, levy, and corporate alienation through private trust structures.
            </p>
            <div className="flex items-center gap-2 text-accent text-[10px] font-bold uppercase tracking-widest">
              Secure Assets <ArrowRight className="w-3 h-3" />
            </div>
          </div>
        </div>

        <div className="border-t border-ink/5 pt-20">
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/30 mb-12">Core Tenets</h4>
          <div className="flex flex-wrap justify-center gap-12 text-ink/60">
            {['Do No Harm', 'Honor All Contracts', 'Absolute Sovereignty', 'Natural Rights'].map((t) => (
              <div key={t} className="flex items-center gap-3">
                <Check className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium tracking-wide">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );

  const AboutView = () => (
    <motion.div {...fadeInUp} className="pt-48 pb-20">
      <div className="classic-centered">
        <span className="section-label">Our Origin</span>
        <h2 className="text-5xl mb-12">Born from Necessity</h2>
        <div className="max-w-3xl mx-auto text-left space-y-12 text-lg text-ink/70 leading-loose">
          <p className="italic-serif text-2xl text-ink underline decoration-accent/10 underline-offset-4">
            "The system is a corporation, and as a corporation, it can only deal with other corporations—not living men and women."
          </p>
          <p>
            The Universal Law Community Trust was established to bridge the gap between the corporate world of legal fictions and the natural world of living people. We recognize that most modern interactions are based on "presumed" contracts and hidden jurisdictions.
          </p>
          <div className="grid md:grid-cols-3 gap-8 py-12">
            {[
              { label: 'UCC1 Filing', val: 'Protection' },
              { label: 'KC Claim', val: 'Registration' },
              { label: 'Asset Protection', val: 'Immunity' }
            ].map(stat => (
              <div key={stat.label} className="text-center p-6 border border-accent/10 rounded-2xl">
                <div className="text-accent text-lg font-serif mb-1">{stat.val}</div>
                <div className="text-[10px] uppercase tracking-widest text-ink/40">{stat.label}</div>
              </div>
            ))}
          </div>
          <p>
            Our community provides the educational and structural support needed to navigate these systems with honor. We do not "buy debt" in the corporate sense; we help souls reclaim the equitable interest in that which was always theirs.
          </p>
        </div>
      </div>
    </motion.div>
  );

  const LawView = () => (
    <motion.div {...fadeInUp} className="pt-48 pb-20 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="sticky top-48">
            <span className="section-label">Jurisprudence</span>
            <h2 className="text-5xl mb-8 leading-tight">The Hierarchy of <br /><span className="italic-serif text-accent">Authority</span></h2>
            <p className="text-ink/60 leading-relaxed mb-8">
              Universal Law is not "Common Law" or "Code." It is the fundamental reality that energy cannot be created or destroyed, only transferred—and only with the express consent of the owner.
            </p>
            <div className="space-y-4">
              {[
                "The Law of One",
                "The Law of Consent",
                "The Law of Equitable Interest",
                "The Law of Notice"
              ].map(law => (
                <div key={law} className="flex items-center gap-4 p-4 bg-white/50 border border-ink/5 rounded-lg group hover:border-accent/40 transition-all">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Gavel className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium tracking-wide">{law}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-12 pt-12">
            <div className="legal-card">
              <h3 className="text-2xl mb-4 italic-serif">Legal Fiction vs Fact</h3>
              <p className="text-ink/60 text-sm leading-relaxed">
                A "Person" is a mask. A "Citizen" is a member of a corporation. A "Taxpayer" is a contributor to a debt facility. We show you how to move from these definitions back to the status of a living man or woman.
              </p>
            </div>
            <div className="legal-card">
              <h3 className="text-2xl mb-4 italic-serif">MOW & BBAM</h3>
              <p className="text-ink/60 text-sm leading-relaxed">
                Our methodology (MOW - Mastery of Wealth, BBAM - Building Better Assets & Management) focuses on reclaiming the fiduciary control over your own name and estate. This is achieved through specific notices and trust registrations.
              </p>
            </div>
            <div className="legal-card">
              <h3 className="text-2xl mb-4 italic-serif">How Debt "Works"</h3>
              <p className="text-ink/60 text-sm leading-relaxed">
                Most debt is created by your signature. You are the source of the credit. We teach you how to remain the creditor rather than becoming the debtor in these transactions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const SuccessView = () => (
    <motion.div {...fadeInUp} className="pt-48 pb-20">
      <div className="classic-centered">
        <span className="section-label">The Blueprint</span>
        <h2 className="text-5xl mb-8">Success System that Never Fails</h2>
        <p className="text-ink/50 max-w-2xl mx-auto mb-20 italic-serif text-xl">
          "Universal law does not permit failure when applied with absolute precision and honor."
        </p>

        <div className="grid md:grid-cols-3 gap-1 px-4 border border-ink/5 rounded-3xl overflow-hidden bg-ink/5">
          {[
            { step: '01', title: 'Notice', desc: 'Providing constructive notice to all agents and principals of your standing.' },
            { step: '02', title: 'Registration', desc: 'Establishing the UCC1 financing statement to secure the interest in your name.' },
            { step: '03', title: 'Trust', desc: 'Moving assets from the private name into the private trust for total protection.' }
          ].map((item, i) => (
            <div key={i} className="bg-paper p-12 flex flex-col items-center group hover:bg-accent/5 transition-all">
              <div className="text-4xl font-serif text-accent/20 mb-8 font-black group-hover:text-accent/40 transition-all">{item.step}</div>
              <h3 className="text-2xl mb-4">{item.title}</h3>
              <p className="text-sm text-ink/50 leading-relaxed italic-serif">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-ink text-paper rounded-[4rem] relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Award className="w-64 h-64" />
          </div>
          <h3 className="text-3xl mb-6 font-serif">Success Case: Apporhito MOW</h3>
          <p className="text-paper/60 leading-relaxed max-w-2xl text-lg mb-8 italic-serif">
            The Apporhito project demonstrated that through the Mastery of Wealth system, individuals relocated over $2M in private assets into secure trusts within 90 days.
          </p>
          <button 
            onClick={() => navigate('claim')}
            className="px-10 py-4 bg-accent text-paper rounded-full text-xs font-bold uppercase tracking-widest hover:bg-paper hover:text-ink transition-all inline-flex items-center gap-3"
          >
            Apply for Registration <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );

  const ClaimView = () => (
    <motion.div {...fadeInUp} className="pt-48 pb-20">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-16">
          <span className="section-label">Certification</span>
          <h2 className="text-5xl mb-4">KC Claim Form</h2>
          <p className="text-ink/40 italic-serif text-xl">Register your standing with the Community Trust</p>
        </div>

        <div className="legal-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 -mr-16 -mt-16 rounded-full"></div>
          
          {formStatus === 'success' ? (
            <div className="py-24 text-center">
              <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-6" />
              <h3 className="text-3xl mb-4 font-serif">Submission Accepted</h3>
              <p className="text-ink/60 mb-8">Your registration has been received under Universal Law protection.</p>
              <button 
                onClick={() => setFormStatus('idle')}
                className="text-accent underline underline-offset-4 text-xs font-bold uppercase tracking-widest"
              >
                Submit another claim
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Full Name (Living Name)</label>
                  <input 
                    required
                    type="text" 
                    className="w-full border-b border-ink/10 py-3 focus:border-accent outline-none bg-transparent transition-all font-serif italic text-lg"
                    placeholder="First Middle Last"
                    value={formData.fullName}
                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Email Protocol</label>
                  <input 
                    required
                    type="email" 
                    className="w-full border-b border-ink/10 py-3 focus:border-accent outline-none bg-transparent transition-all"
                    placeholder="trust@secure.law"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Communication Line (Phone)</label>
                  <input 
                    type="text" 
                    className="w-full border-b border-ink/10 py-3 focus:border-accent outline-none bg-transparent transition-all"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Jurisdiction (Postal/Address)</label>
                  <input 
                    type="text" 
                    className="w-full border-b border-ink/10 py-3 focus:border-accent outline-none bg-transparent transition-all"
                    placeholder="General Delivery or Post Office"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Type of Claim / Notice</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['UCC1', 'KC Claim', 'Trust', 'Debt Rec'].map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({...formData, claimType: type === 'Debt Rec' ? 'Other' : type})}
                      className={`py-3 px-4 rounded-lg text-[10px] uppercase font-bold tracking-widest border transition-all ${formData.claimType === type ? 'bg-accent border-accent text-paper' : 'border-ink/10 hover:border-accent/40'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Statement of Facts / Claim Details</label>
                <textarea 
                  className="w-full border border-ink/10 p-6 rounded-xl focus:border-accent outline-none bg-ink/[0.01] transition-all min-h-[200px] italic-serif text-lg"
                  placeholder="State the facts clearly..."
                  value={formData.details}
                  onChange={e => setFormData({...formData, details: e.target.value})}
                ></textarea>
              </div>

              <div className="pt-8 border-t border-ink/5">
                <button 
                  disabled={formStatus === 'submitting'}
                  className="w-full py-6 bg-accent text-paper rounded-full font-bold uppercase tracking-[0.3em] text-xs hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-accent/20"
                >
                  {formStatus === 'submitting' ? 'Awaiting Verification...' : 'Execute Submission'}
                </button>
                <p className="text-center text-[10px] text-ink/30 mt-6 uppercase tracking-[0.2em]">
                  By submitting, you certify standing as a beneficiary.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen relative">
      <Navigation />

      <main className="min-h-[80vh]">
        <AnimatePresence mode="wait">
          {currPage === 'home' && <HomeView key="home" />}
          {currPage === 'about' && <AboutView key="about" />}
          {currPage === 'law' && <LawView key="law" />}
          {currPage === 'trust' && <SuccessView key="trust" />}
          {currPage === 'success' && <SuccessView key="success" />}
          {currPage === 'claim' && <ClaimView key="claim" />}
        </AnimatePresence>
      </main>

      <footer className="bg-ink text-paper py-24 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-20">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-8">
              <Building className="w-8 h-8 text-accent" />
              <span className="text-2xl font-serif font-bold uppercase tracking-tight">ULCT</span>
            </div>
            <p className="text-paper/40 italic-serif text-lg leading-relaxed mb-12">
              Standing for the reclamation of divine source and the protection of the living soul from corporate fictions.
            </p>
            <div className="flex gap-6">
              <Mail className="w-5 h-5 text-accent cursor-pointer hover:scale-110 transition-transform" />
              <Shield className="w-5 h-5 text-accent cursor-pointer hover:scale-110 transition-transform" />
              <Scale className="w-5 h-5 text-accent cursor-pointer hover:scale-110 transition-transform" />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-16">
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent">Protocols</h4>
              <ul className="space-y-4 text-xs font-medium text-paper/60 uppercase tracking-widest">
                <li className="hover:text-accent cursor-pointer" onClick={() => navigate('law')}>Universal Law</li>
                <li className="hover:text-accent cursor-pointer" onClick={() => navigate('trust')}>Trust Structure</li>
                <li className="hover:text-accent cursor-pointer">Notice Process</li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent">Resources</h4>
              <ul className="space-y-4 text-xs font-medium text-paper/60 uppercase tracking-widest">
                <li className="hover:text-accent cursor-pointer">UCC1 Guides</li>
                <li className="hover:text-accent cursor-pointer">Document Archive</li>
                <li className="hover:text-accent cursor-pointer">KC Registration</li>
              </ul>
            </div>
            <div className="space-y-6 hidden lg:block">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent">Standing</h4>
              <p className="text-[10px] text-paper/30 italic uppercase tracking-[0.2em] leading-relaxed">
                All rights reserved. <br /> Non-negotiable. <br /> Private Jurisdiction.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-paper/5 text-center">
          <p className="text-[8px] uppercase tracking-[0.5em] text-paper/20">
            © {new Date().getFullYear()} UNIVERSAL LAW COMMUNITY TRUST. NO CORPORATE JURISDICTION ASSUMED.
          </p>
        </div>
      </footer>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-paper flex flex-col items-center justify-center gap-12"
          >
            <button className="absolute top-6 right-8 text-ink" onClick={() => setIsMenuOpen(false)}>
              <X className="w-10 h-10" />
            </button>
            {(['home', 'about', 'law', 'trust', 'success', 'claim'] as Page[]).map((p, i) => (
              <button 
                key={i} 
                onClick={() => navigate(p)}
                className="text-4xl font-serif hover:text-accent transition-colors capitalize"
              >
                {p === 'success' ? 'Success System' : p}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

