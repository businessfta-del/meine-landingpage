/**
 * Industrial Precision Design - Objektfunk-Wartung Landingpage
 * Design Philosophy: Technical credibility through asymmetric layouts, diagonal cuts, and precise typography
 * Color Palette: Magenta/Red (#C8384A) primary, Navy (#1e3a5f) secondary, clean whites
 */

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Radio, 
  Shield, 
  CheckCircle2, 
  Clock, 
  FileCheck, 
  Wrench,
  Phone,
  Mail,
  MapPin
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Vielen Dank für Ihre Anfrage! Wir melden uns in Kürze bei Ihnen.");
    setFormData({ name: "", company: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-primary">BESCom</div>
              <div className="hidden sm:block text-sm text-muted-foreground">Smart connectivity</div>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#leistungen" className="text-sm font-medium hover:text-primary transition-colors">Leistungen</a>
              <a href="#vorteile" className="text-sm font-medium hover:text-primary transition-colors">Vorteile</a>
              <a href="#kontakt" className="text-sm font-medium hover:text-primary transition-colors">Kontakt</a>
            </nav>
            <a href="#kontakt">
              <Button className="bg-primary hover:bg-primary/90">
                <Phone className="w-4 h-4 mr-2" />
                Jetzt anfragen
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section with Diagonal Cut */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/images/hero-background.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/75"></div>
        </div>

        {/* Diagonal Bottom Cut */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-background" style={{
          clipPath: 'polygon(0 100%, 100% 100%, 100% 40%, 0 100%)'
        }}></div>

        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Ihre Objektfunkanlage fällt aus – und Sie wissen es nicht bis zum Notfall
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Jeden Tag verlassen sich Ihre Einsatzkräfte auf eine Objektfunkanlage, die möglicherweise nicht funktioniert. Ohne regelmäßige Wartung nach DIN 14024 riskieren Sie Kommunikationsausfälle, haftungsrechtliche Konsequenzen und im schlimmsten Fall Menschenleben. Unsere professionelle Wartung garantiert die lückenlose Einsatzbereitschaft Ihrer BOS-Gebäudefunkanlage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#kontakt">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                  Jetzt Wartung anfragen
                </Button>
              </a>
              <a href="#leistungen">
                <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20 text-lg px-8">
                  Mehr erfahren
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Agitation Section - Hormozi Method */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Ohne Wartung: Wenn Ihre Objektfunkanlage versagt
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Eine Objektfunkanlage ist ein sicherheitskritisches System. Im Ernstfall hängt von ihrer einwandfreien Funktion das Leben von Menschen ab. Doch viele Betreiber entdecken Probleme erst, wenn die Anlage bereits ausgefallen ist. Die Folgen sind verhängnisvoll. <strong>Wenn Ihr aktueller Wartungsdienstleister nicht regelmäßig vor Ort ist oder Sie keine detaillierten Prüfprotokolle erhalten – ist es Zeit für einen Wechsel.</strong>
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Kommunikationsabbruch im Einsatz</h3>
                    <p className="text-muted-foreground">Feuerwehr und Rettungsdienste können sich im Gebäude nicht verständigen. Einsatzkräfte sind isoliert, Koordination ist unmöglich. Im Notfall könnte dies Menschenleben kosten.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Verstoß gegen gesetzliche Auflagen (DIN 14024)</h3>
                    <p className="text-muted-foreground">Als Betreiber haften Sie persönlich für die Funktionsfähigkeit. Behörden, Versicherer und Gerichte verlangen Wartungsnachweise. Ohne diese drohen Geldbußen, Haftungsanspruch und im schlimmsten Fall Strafverfolgung.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Verheerende Folgekosten</h3>
                    <p className="text-muted-foreground">Ein Totalausfall kostet 5-10x mehr als regelmäßige Wartung. Notfall-Reparaturen, Ausfallzeiten, Haftungskosten und Reputationsschäden addieren sich schnell zu sechs- oder siebenstelligen Summen.</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <a href="#kontakt">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Jetzt Wartung anfragen
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/images/service-illustration.png" 
                alt="Objektfunk Wartung Illustration" 
                className="w-full rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Solution Highlight with Diagonal Background */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" style={{
          clipPath: 'polygon(0 8%, 100% 0, 100% 92%, 0 100%)'
        }}></div>
        
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Shield className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Ihre Objektfunkanlage ist immer einsatzbereit – garantiert
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Mit professioneller Wartung nach DIN 14024-2 sichern Sie die lückenlose Kommunikation Ihrer Einsatzkräfte. Sie erfüllen alle gesetzlichen Anforderungen, minimieren Haftungsrisiken, schützen Menschenleben und sparen langfristig Kosten durch Prävention statt Notfall-Reparaturen. BESCom übernimmt die volle Verantwortung für Ihre Anlagensicherheit.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="leistungen" className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Professionelle Objektfunk-Wartung nach DIN 14024-2
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Unsere <strong>Objektfunkanlage Wartung</strong> ist präzise, transparent und vollständig gesetzeskonform. Wir führen alle Prüfungen nach DIN 14024-2 durch und dokumentieren jeden Schritt rechtssicher. Ihre <strong>BOS-Funk Wartung</strong> ist in den besten Händen.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: CheckCircle2,
                title: "Funktionsprüfung",
                description: "Überprüfung aller aktiven und passiven Komponenten, von der Basisstation bis zur Antenne."
              },
              {
                icon: Radio,
                title: "Messtechnische Analyse",
                description: "Kontrolle der Sende- und Empfangsparameter zur Sicherstellung der optimalen Leistung."
              },
              {
                icon: Wrench,
                title: "Komponenten-Check",
                description: "Sichtprüfung und Test von Repeatern, Filtern, Kabeln und Steckverbindungen."
              },
              {
                icon: Shield,
                title: "Störungsanalyse",
                description: "Identifikation und Beseitigung von Interferenzquellen und Funklöchern."
              },
              {
                icon: Clock,
                title: "Alarmierung & USV",
                description: "Prüfung der Alarmierungswege und der unterbrechungsfreien Stromversorgung."
              },
              {
                icon: FileCheck,
                title: "Dokumentation",
                description: "Erstellung eines detaillierten Prüfprotokolls für Ihre Unterlagen und Behörden."
              }
            ].map((service, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6">
                  <service.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="#kontakt">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Jetzt Wartung anfragen
              </Button>
            </a>
          </div>

          {/* Process Steps */}
          <div className="bg-muted/30 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center text-foreground">
              Unser Vorgehen – Ihr Vorteil
            </h3>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Terminabstimmung", desc: "Proaktive Kontaktaufnahme zur jährlichen Wartungsplanung" },
                { step: "02", title: "Durchführung vor Ort", desc: "Wartung im laufenden Betrieb ohne Störungen" },
                { step: "03", title: "Prüfung & Messung", desc: "Erfassung und Bewertung aller Systemparameter" },
                { step: "04", title: "Dokumentation", desc: "Rechtssicheres Protokoll über den Anlagenzustand" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-5xl font-bold text-primary/20 mb-4">{item.step}</div>
                  <h4 className="font-bold text-lg mb-2 text-foreground">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="vorteile" className="py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Warum BESCom für Ihre Objektfunk-Instandhaltung?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Über 30 Jahre Erfahrung in professioneller Funktechnik und Objektfunk Service. Wir sind Spezialist für Objektfunk Wartung und Digitalfunk Instandhaltung nach höchsten Standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Vollständige Rechtskonformität (DIN 14024-2)",
                description: "Wir erfüllen alle Anforderungen der DIN 14024-2, BDBOS und lokalen Brandschutzbehoerden. Ihre Objektfunkanlage Wartung ist rechtssicher dokumentiert."
              },
              {
                title: "Garantierte Einsatzbereitschaft",
                description: "Wir gewährleisten die lückenlose Erreichbarkeit Ihrer Einsatzkräfte im gesamten Objekt. Ihre BOS-Gebaeudefunkanlage funktioniert immer."
              },
              {
                title: "Kostenersparnis durch Prävention",
                description: "Durch regelmäßige Objektfunk Instandhaltung erkennen wir Probleme früh. Das spart bis zu 70% Kosten gegenüber Notfall-Reparaturen."
              },
              {
                title: "Schnelle Reaktionszeiten im Notfall",
                description: "Unsere Techniker sind bundesweit verfügbar. Im Störungsfall stellen wir die Funktionsfähigkeit Ihrer Objektfunktechnik schnell wieder her."
              }
            ].map((benefit, index) => (
              <div key={index} className="flex gap-4 p-6 rounded-xl bg-card border-2 border-border hover:border-primary transition-all duration-300">
                <div className="w-2 bg-primary rounded-full flex-shrink-0"></div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="#kontakt">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Jetzt Wartung anfragen
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Trust Section with Background */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/images/trust-background.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-secondary/90"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Vertrauen Sie auf unsere Expertise
            </h2>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-primary mb-2">30+</div>
                <div className="text-lg">Jahre Erfahrung</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-primary mb-2">DIN 14024-2</div>
                <div className="text-lg">Zertifizierte Fachfirma</div>
              </div>
            </div>
            <div className="space-y-4 text-left mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-lg">Herstellerunabhängiger Service für maximale Flexibilität</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-lg">Betreute Branchen: Kritische Infrastrukturen, Industrie, Logistik, Gesundheitswesen</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-lg">Langjährige Erfahrung in Planung, Errichtung und Wartung von BOS-Anlagen</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://bescom.de/dienstleistungen/beratung-analyse/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                  Beratung und Analyse
                </Button>
              </a>
              <a href="https://bescom.de/dienstleistungen/planung-projektierung/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                  Planung und Projektierung
                </Button>
              </a>
              <a href="https://bescom.de/technologien-2/objektfunk/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                  Objektfunk Technologie
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Section */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Professionelle Wartung von Objektfunkanlagen nach DIN 14024
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Die <strong>Instandhaltung einer Objektfunkanlage</strong> ist eine verantwortungsvolle Aufgabe. Als Spezialist für <strong>Objektfunk-Wartung</strong>, <strong>BOS-Funk Service</strong> und <strong>Digitalfunk Instandhaltung</strong> bieten wir Ihnen einen umfassenden <strong>Objektfunkservice</strong>. Unsere Dienstleistungen umfassen die regelmäßige Prüfung und Wartung Ihrer <strong>Objektfunktechnik</strong> nach DIN 14024-2, um die Einhaltung aller Normen zu gewährleisten. Ob es um die jährliche Prüfung Ihrer <strong>BOS-Gebäudefunkanlage</strong>, den <strong>Objektfunk Service</strong> oder den <strong>Digitalfunk</strong> geht – wir sind Ihr kompetenter Ansprechpartner. Verlassen Sie sich auf unsere Expertise in der <strong>Objektfunk Instandhaltung</strong> und sichern Sie die Kommunikation Ihrer Einsatzkräfte.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://bescom.de/dienstleistungen/wartung-reparatur/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Wartung und Reparatur
                </Button>
              </a>
              <a href="https://bescom.de/technologien-2/objektfunk/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Mehr zu Objektfunk
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* References Section with Marquee Slider */}
      <section className="py-20 md:py-28 bg-muted/30 overflow-hidden">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Vertrauen von führenden Unternehmen
            </h2>
            <p className="text-lg text-muted-foreground">
              BESCom betreut Objektfunkanlagen bei renommierten Unternehmen und Institutionen
            </p>
          </div>

          {/* Marquee Container */}
          <div className="relative w-full overflow-hidden">
            <style>{`
              @keyframes marquee {
                0% {
                  transform: translateX(0);
                }
                100% {
                  transform: translateX(-50%);
                }
              }
              
              .marquee-container {
                display: flex;
                animation: marquee 60s linear infinite;
                gap: 2rem;
              }
              
              .marquee-container:hover {
                animation-play-state: paused;
              }
              
              .marquee-item {
                flex-shrink: 0;
                width: 200px;
                height: 80px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 0.5rem;
                padding: 1rem;
                transition: all 0.3s ease;
              }
              
              .marquee-item:hover {
                border-color: #c8384a;
                box-shadow: 0 4px 12px rgba(200, 56, 74, 0.1);
                transform: translateY(-2px);
              }
              
              .marquee-item img {
                max-height: 60px;
                max-width: 180px;
                object-fit: contain;
              }
            `}</style>
            
            <div className="marquee-container">
              {[
                { src: '/images/logos/01-motel-one.png', alt: 'Motel One', url: 'https://www.motel-one.com' },
                { src: '/images/logos/02-volkswagen.jpg', alt: 'Volkswagen', url: 'https://www.volkswagen.de' },
                { src: '/images/logos/03-lufthansa-technik.png', alt: 'Lufthansa Technik', url: 'https://www.lufthansa-technik.com' },
                { src: '/images/logos/04-hpa.png', alt: 'HPA', url: 'https://www.hafen-hamburg.de' },
                { src: '/images/logos/05-apleona.png', alt: 'Apleona', url: 'https://www.apleona.com' },
                { src: '/images/logos/06-nexperia.png', alt: 'Nexperia', url: 'https://www.nexperia.com' },
                { src: '/images/logos/07-blohm-voss.png', alt: 'Blohm + Voss', url: 'https://www.blohmvoss.de' },
                { src: '/images/logos/08-hhla.jpg', alt: 'HHLA', url: 'https://www.hhla.de' },
                { src: '/images/logos/09-carlsberg.jpg', alt: 'Carlsberg', url: 'https://www.carlsberg.de' },
                { src: '/images/logos/10-rwe-innogy.png', alt: 'RWE Innogy', url: 'https://www.rwe.com' },
                { src: '/images/logos/11-rewe.png', alt: 'REWE', url: 'https://www.rewe.de' },
                { src: '/images/logos/12-hochtief.png', alt: 'HOCHTIEF', url: 'https://www.hochtief.de' },
                { src: '/images/logos/13-porr.png', alt: 'PORR', url: 'https://www.porr.de' },
                { src: '/images/logos/14-sprinkenhof.jpg', alt: 'Sprinkenhof', url: 'https://www.sprinkenhof.de' },
                { src: '/images/logos/15-electra.jpg', alt: 'Electra', url: 'https://www.electra-me.de' },
                { src: '/images/logos/16-strabag.png', alt: 'STRABAG', url: 'https://www.strabag.de' },
                { src: '/images/logos/17-drees-sommer.jpg', alt: 'Drees & Sommer', url: 'https://www.dreso.com' },
                { src: '/images/logos/18-goldbeck.png', alt: 'Goldbeck', url: 'https://www.goldbeck.de' },
                { src: '/images/logos/19-hamburg-stadtentwasserung.jpg', alt: 'Hamburg Stadtentwässerung', url: 'https://www.hamburg.de' },
                { src: '/images/logos/20-iabg.jpg', alt: 'IABG', url: 'https://www.iabg.de' },
                { src: '/images/logos/21-remondis.jpg', alt: 'Remondis', url: 'https://www.remondis.de' },
                { src: '/images/logos/22-pembroke.png', alt: 'Pembroke', url: 'https://www.pembrokerealestate.com' }
              ].map((logo, index) => (
                <a key={index} href={logo.url} target="_blank" rel="noopener noreferrer" className="marquee-item hover:scale-105" title={`Besuchen Sie ${logo.alt}`}>
                  <img 
                    src={logo.src} 
                    alt={logo.alt}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </a>
              ))}
              {/* Duplicate for seamless loop */}
              {[
                { src: '/images/logos/01-motel-one.png', alt: 'Motel One', url: 'https://www.motel-one.com' },
                { src: '/images/logos/02-volkswagen.jpg', alt: 'Volkswagen', url: 'https://www.volkswagen.de' },
                { src: '/images/logos/03-lufthansa-technik.png', alt: 'Lufthansa Technik', url: 'https://www.lufthansa-technik.com' },
                { src: '/images/logos/04-hpa.png', alt: 'HPA', url: 'https://www.hafen-hamburg.de' },
                { src: '/images/logos/05-apleona.png', alt: 'Apleona', url: 'https://www.apleona.com' },
                { src: '/images/logos/06-nexperia.png', alt: 'Nexperia', url: 'https://www.nexperia.com' },
                { src: '/images/logos/07-blohm-voss.png', alt: 'Blohm + Voss', url: 'https://www.blohmvoss.de' },
                { src: '/images/logos/08-hhla.jpg', alt: 'HHLA', url: 'https://www.hhla.de' },
                { src: '/images/logos/09-carlsberg.jpg', alt: 'Carlsberg', url: 'https://www.carlsberg.de' },
                { src: '/images/logos/10-rwe-innogy.png', alt: 'RWE Innogy', url: 'https://www.rwe.com' },
                { src: '/images/logos/11-rewe.png', alt: 'REWE', url: 'https://www.rewe.de' },
                { src: '/images/logos/12-hochtief.png', alt: 'HOCHTIEF', url: 'https://www.hochtief.de' },
                { src: '/images/logos/13-porr.png', alt: 'PORR', url: 'https://www.porr.de' },
                { src: '/images/logos/14-sprinkenhof.jpg', alt: 'Sprinkenhof', url: 'https://www.sprinkenhof.de' },
                { src: '/images/logos/15-electra.jpg', alt: 'Electra', url: 'https://www.electra-me.de' },
                { src: '/images/logos/16-strabag.png', alt: 'STRABAG', url: 'https://www.strabag.de' },
                { src: '/images/logos/17-drees-sommer.jpg', alt: 'Drees & Sommer', url: 'https://www.dreso.com' },
                { src: '/images/logos/18-goldbeck.png', alt: 'Goldbeck', url: 'https://www.goldbeck.de' },
                { src: '/images/logos/19-hamburg-stadtentwasserung.jpg', alt: 'Hamburg Stadtentwässerung', url: 'https://www.hamburg.de' },
                { src: '/images/logos/20-iabg.jpg', alt: 'IABG', url: 'https://www.iabg.de' },
                { src: '/images/logos/21-remondis.jpg', alt: 'Remondis', url: 'https://www.remondis.de' },
                { src: '/images/logos/22-pembroke.png', alt: 'Pembroke', url: 'https://www.pembrokerealestate.com' }
              ].map((logo, index) => (
                <a key={`dup-${index}`} href={logo.url} target="_blank" rel="noopener noreferrer" className="marquee-item hover:scale-105" title={`Besuchen Sie ${logo.alt}`}>
                  <img 
                    src={logo.src} 
                    alt={logo.alt}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA & Contact Section */}
      <section id="kontakt" className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Sichern Sie jetzt die Einsatzbereitschaft Ihrer Objektfunkanlage!
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Fordern Sie noch heute Ihr unverbindliches Angebot für die <strong>Wartung Ihrer Objektfunkanlage</strong> an. Eine schnelle Anfrage sichert Ihnen nicht nur die Einhaltung gesetzlicher Fristen nach DIN 14024, sondern auch die Gewissheit, im Ernstfall optimal vorbereitet zu sein. Lassen Sie sich von unserem <strong>Objektfunk Service</strong> überzeugen – kostenlos und unverbindlich.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">Name *</label>
                    <Input 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Ihr Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">Unternehmen *</label>
                    <Input 
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      placeholder="Ihr Unternehmen"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">E-Mail *</label>
                    <Input 
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="ihre@email.de"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">Telefon *</label>
                    <Input 
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+49 123 456789"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Ihre Nachricht</label>
                  <Textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Beschreiben Sie Ihr Anliegen..."
                    rows={5}
                  />
                </div>
                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                  Jetzt Angebot anfordern
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:pl-8">
              <Card className="border-2">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-foreground">Kontaktinformationen</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground mb-1">Telefon</div>
                        <a href="tel:+494021119111" className="text-muted-foreground hover:text-primary transition-colors">
                          +49 40 21119111
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground mb-1">E-Mail</div>
                        <a href="mailto:BESCom@BESCom.de" className="text-muted-foreground hover:text-primary transition-colors">
                          BESCom@BESCom.de
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground mb-1">Adresse</div>
                        <div className="text-muted-foreground">
                          BESCom Elektronik GmbH<br />
                          Hamburg, Deutschland
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-border">
                    <h4 className="font-bold mb-4 text-foreground">Schnelle Reaktionszeiten</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Unser erfahrenes Techniker-Team steht Ihnen bundesweit zur Verfügung. Bei Störungen oder Notfällen erreichen Sie uns jederzeit.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold text-primary mb-4">BESCom</div>
              <p className="text-white/80 text-sm">
                Ihr Systemanbieter für professionellen Betriebsfunk und Objektfunk-Wartung.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-primary transition-colors">Wartung & Instandhaltung</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Planung & Installation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Beratung & Analyse</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Unternehmen</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-primary transition-colors">Über uns</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Karriere</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">News</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Rechtliches</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-primary transition-colors">Impressum</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Datenschutz</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">AGB</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60">
            © {new Date().getFullYear()} BESCom Elektronik GmbH. Alle Rechte vorbehalten.
          </div>
        </div>
      </footer>
    </div>
  );
}
