"use client";

import {
  Laptop,
  Smartphone,
  Tablet,
  Printer,
  ScanLine,
  Monitor,
  ShieldCheck,
  TrendingDown,
  Headphones,
  Repeat,
  ArrowRight,
  Instagram,
  ScanBarcode,
  Tags,
  Users,
  PenTool,
  Tv,
  LayoutPanelTop,
  Target,
  DollarSign,
  Clock,
  Gauge,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import whyMocImage from "../../public/images/why-moc-green.jpg";
import { SiteNav } from "@/components/SiteNav";
import { smoothScrollTo as manualSmoothScrollTo } from "@/lib/smooth-scroll";

const equipamentos = [
  { icon: Smartphone, nome: "Smartphones", desc: "Celulares corporativos Android" },
  { icon: Laptop, nome: "Notebooks", desc: "Ultrabooks Windows" },
  { icon: Printer, nome: "Impressoras", desc: "Laser e jato de tinta" },
  { icon: Tablet, nome: "Tablets", desc: "Para força de vendas e PDV" },
  { icon: ScanBarcode, nome: "Coletores de Dados", desc: "Para logística e estoque" },
  { icon: Tags, nome: "Impressoras Térmicas", desc: "Etiquetas e códigos de barras" },
  { icon: ScanLine, nome: "Scanners Corporativos", desc: "Digitalização em lote" },
  { icon: Monitor, nome: "Desktops", desc: "Configurações Windows customizadas" },
  { icon: Users, nome: "Salas de Reuniões Interativas", desc: "Ambientes colaborativos completos" },
  { icon: PenTool, nome: "Lousas Digitais", desc: "Apresentações interativas" },
  { icon: Tv, nome: "Telas Interativas", desc: "Displays touch para times" },
  { icon: LayoutPanelTop, nome: "Totens Interativos", desc: "Autoatendimento e exposição" },
];

const beneficios = [
  { icon: Target, titulo: "Mais controle", desc: "Visibilidade total e gestão de ponta a ponta." },
  { icon: DollarSign, titulo: "Menos custos", desc: "Redução de custos operacionais e otimização de recursos." },
  { icon: Clock, titulo: "SLA", desc: "Garantia de tempo de serviço com suporte técnico rápido." },
  { icon: Gauge, titulo: "Produtividade", desc: "Agilidade e eficiência para otimizar processos e acelerar resultados." },
];

function smoothScrollTo(href: string) {
  const id = href.slice(1);
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    manualSmoothScrollTo(top);
    window.history.pushState(null, "", href);
  }
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={name}
        className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
      />
    </div>
  );
}

export function HomeContent() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <SiteNav />

      {/* Gooey SVG filter for liquid background */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="liquid-bg" aria-hidden>
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse at center, color-mix(in oklab, var(--color-brand-dark) 55%, transparent) 0%, var(--color-brand-dark) 75%)",
          }}
        />
        <div className="relative px-6 lg:px-12 pt-20 lg:pt-28 pb-28 lg:pb-36 max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary" />
            </span>
            Infraestrutura de TI sob demanda
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] mb-6 tracking-tight">
            Sua empresa equipada com a{" "}
            <span className="text-brand-primary">melhor tecnologia.</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            Soluções completas de outsourcing de ativos de TI. Reduza custos operacionais e foque no
            crescimento do seu negócio com notebooks, desktops, tablets, celulares, impressoras e scanners.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#contato"
              onClick={(e) => { e.preventDefault(); smoothScrollTo("#contato"); }}
              className="btn-glow text-brand-dark px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2 transition-all"
            >
              Solicitar orçamento <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#equipamentos"
              onClick={(e) => { e.preventDefault(); smoothScrollTo("#equipamentos"); }}
              className="btn-glow text-brand-dark px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2 transition-all"
            >
              Conhecer catálogo <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contato"
              onClick={(e) => { e.preventDefault(); smoothScrollTo("#contato"); }}
              className="liquid-glass text-white px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2"
            >
              Falar com especialista
            </a>
          </div>
        </div>
      </section>

      {/* Equipment catalog */}
      <section id="equipamentos" className="bg-muted/40 py-24 px-6 lg:px-12 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary mb-3">
              Catálogo de ativos
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4 tracking-tight">
              Hardware como Serviço (HaaS)
            </h2>
            <p className="text-muted-foreground text-lg">
              Equipamentos de última geração para todas as necessidades da sua operação — com
              manutenção, suporte e substituição inclusos.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
            {equipamentos.map(({ icon: Icon, nome, desc }) => (
              <div
                key={nome}
                className="group bg-card p-6 rounded-2xl border border-border hover:border-brand-primary/40 transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 bg-brand-primary/10 rounded-lg mb-5 grid place-items-center group-hover:bg-brand-primary transition-colors">
                  <Icon className="w-5 h-5 text-brand-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-bold text-base mb-1.5">{nome}</h3>
                <p className="text-muted-foreground text-sm leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 lg:px-12 bg-brand-dark">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary mb-3">
              Gestão completa de impressão e ativos de TI
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Soluções inteligentes que conectam{" "}
              <span className="text-brand-primary">tecnologia, pessoas e resultados.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {beneficios.map(({ icon: Icon, titulo, desc }) => (
              <div
                key={titulo}
                className="lime-card border border-white/15 rounded-2xl p-6 bg-white/[0.02]"
              >
                <div className="lime-card-icon w-11 h-11 rounded-full border border-brand-primary/60 grid place-items-center mb-5 transition-colors">
                  <Icon className="w-5 h-5 text-brand-primary transition-colors" strokeWidth={2} />
                </div>
                <h3 className="lime-card-title font-display font-bold text-white text-lg mb-2 transition-colors">
                  {titulo}
                </h3>
                <p className="lime-card-desc text-white/60 text-sm leading-relaxed transition-colors">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions by category */}
      <section id="solucoes" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-14 max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary mb-3">
            Soluções por área
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight">
            Do escritório ao chão de fábrica.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {[
            {
              titulo: "Mobilidade",
              desc: "Notebooks, desktops, tablets e celulares para todas as equipes.",
              itens: ["Notebooks Windows", "Desktops Windows", "Tablets Android", "Celulares Android"],
              tint: "bg-brand-primary/10 text-brand-primary",
            },
            {
              titulo: "Impressão & Digitalização",
              desc: "Parque completo de impressão e digitalização para alta demanda.",
              itens: ["Impressoras laser", "Impressoras jato de tinta", "Scanners corporativos"],
              tint: "bg-brand-accent/10 text-brand-accent",
            },
          ].map((cat) => (
            <div
              key={cat.titulo}
              className="bg-card p-7 rounded-2xl border border-border hover:shadow-xl transition-shadow"
            >
              <div
                className={`text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded inline-block mb-5 ${cat.tint}`}
              >
                {cat.titulo}
              </div>
              <p className="text-foreground font-medium mb-5 leading-relaxed">{cat.desc}</p>
              <ul className="text-xs font-semibold text-muted-foreground space-y-2 uppercase tracking-wide">
                {cat.itens.map((i) => (
                  <li key={i}>• {i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Why MOC */}
      <section id="vantagens" className="py-16 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="bg-brand-dark rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row">
          <div className="p-10 lg:p-16 lg:w-1/2 flex flex-col justify-center">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary mb-4">
              Por que a MOC
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-8 leading-tight tracking-tight">
              Outsourcing que transforma CAPEX em OPEX.
            </h2>
            <div className="space-y-7">
              {[
                {
                  icon: Repeat,
                  titulo: "Atualização tecnológica",
                  desc: "Substituição programada para sua equipe sempre operar com o melhor hardware.",
                  cor: "bg-brand-primary",
                },
                {
                  icon: Headphones,
                  titulo: "Suporte e manutenção inclusos",
                  desc: "Equipe técnica dedicada com atendimento ágil em caso de falha.",
                  cor: "bg-brand-accent",
                },
                {
                  icon: TrendingDown,
                  titulo: "Vantagens fiscais",
                  desc: "Aluguel de TI é OPEX, dedutível no IR para empresas em Lucro Real.",
                  cor: "bg-chart-2",
                },
                {
                  icon: ShieldCheck,
                  titulo: "Escalabilidade garantida",
                  desc: "Aumente ou reduza seu parque conforme a demanda do seu projeto.",
                  cor: "bg-chart-4",
                },
              ].map(({ icon: Icon, titulo, desc, cor }) => (
                <div key={titulo} className="flex gap-4">
                  <div className={`flex-shrink-0 w-9 h-9 rounded-lg ${cor} grid place-items-center`}>
                    <Icon className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h4 className="text-white font-display font-bold mb-1">{titulo}</h4>
                    <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 min-h-[320px] lg:min-h-[560px] relative">
            <Image
              src={whyMocImage}
              alt="Tecnologia corporativa com iluminação verde"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/30 via-brand-dark/50 to-brand-dark/80" />
          </div>
        </div>
      </section>

      {/* Sobre nós */}
      <section id="sobre" className="py-24 px-6 lg:px-12 bg-muted/40 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary mb-3">
            Sobre nós
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight mb-6">
            Quase 5 décadas de soluções em comunicação e tecnologia.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
            Desde 1978, a MOC se dedica a oferecer soluções de tecnologia e comunicação de alto
            desempenho para empresas de todos os portes e segmentos.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Nosso compromisso é entregar eficiência, segurança e inovação para que você possa focar
            no que realmente importa:{" "}
            <span className="text-foreground font-semibold">o crescimento do seu negócio</span>.
          </p>
        </div>
      </section>

      {/* Location */}
      <section id="localizacao" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary mb-3">
            Nosso endereço
          </div>
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight mb-4">
            Estrutura física para receber você.
          </h2>
          <p className="text-muted-foreground text-lg">
            Visite nossa sede em Maringá e conheça de perto a operação da MOC Tecnologia.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl overflow-hidden border border-border bg-brand-dark group">
            <img
              src="/images/faixada-moc.png"
              alt="Fachada da sede da MOC Tecnologia em Maringá"
              loading="lazy"
              width={1480}
              height={1080}
              className="w-full h-full object-contain grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="flex flex-col">
            <div className="rounded-3xl overflow-hidden border border-border flex-1 min-h-[320px]">
              <iframe
                title="Localização MOC Tecnologia"
                src="https://www.google.com/maps?q=Avenida+Guaiap%C3%B3+1976+Jardim+Novo+Oasis+Maring%C3%A1+PR+87047-000&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[320px] border-0"
              />
            </div>
            <div className="mt-6 p-6 rounded-2xl border border-border bg-card flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-brand-primary/10 grid place-items-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-brand-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-base mb-1">MOC Tecnologia</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Avenida Guaiapó, 1976 — Jardim Novo Oásis
                  <br />
                  Maringá/PR — CEP 87047-000
                </p>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Avenida+Guaiap%C3%B3+1976+Jardim+Novo+Oasis+Maring%C3%A1+PR+87047-000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-brand-primary hover:underline"
                >
                  Como chegar <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contato" className="py-24 px-6 lg:px-12 bg-muted/40 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary mb-3">
              Fale conosco
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight mb-4">
              Solicite uma proposta personalizada.
            </h2>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Obrigado! Entraremos em contato em breve.");
            }}
            className="bg-card border border-border rounded-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <Field label="Nome completo" name="nome" />
            <Field label="E-mail corporativo" name="email" type="email" />
            <Field label="Empresa" name="empresa" />
            <Field label="Telefone" name="telefone" type="tel" />
            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Equipamentos de interesse
              </label>
              <textarea
                name="mensagem"
                rows={4}
                className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all resize-none"
                placeholder="Conte-nos quais ativos você precisa locar e a quantidade aproximada."
              />
            </div>
            <button
              type="submit"
              className="btn-glow md:col-span-2 text-brand-dark py-4 rounded-xl font-bold inline-flex items-center justify-center gap-2"
            >
              Enviar solicitação <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border pt-16 pb-10 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <img
                src="/images/moc-logo.png"
                alt="MOC Corporativo"
                className="w-9 h-9 object-contain"
              />
              <span className="font-display font-bold text-xl tracking-tight">
                MOC <span className="text-brand-primary">Corporativo</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Outsourcing de ativos de TI para empresas brasileiras. Hardware as a Service com
              suporte, manutenção e atualização inclusos.
            </p>
          </div>
          <div>
            <h5 className="font-bold mb-5 uppercase text-xs tracking-widest text-muted-foreground">
              Equipamentos
            </h5>
            <ul className="space-y-3 text-sm font-medium text-foreground">
              <li>
                <a href="#equipamentos" className="hover:text-brand-primary">
                  Notebooks & Desktops
                </a>
              </li>
              <li>
                <a href="#equipamentos" className="hover:text-brand-primary">
                  Tablets & Celulares
                </a>
              </li>
              <li>
                <a href="#equipamentos" className="hover:text-brand-primary">
                  Impressoras & Scanners
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-5 uppercase text-xs tracking-widest text-muted-foreground">
              Contato
            </h5>
            <ul className="space-y-3 text-sm font-medium text-foreground">
              <li className="flex flex-col">
                <span className="text-muted-foreground text-xs">Comercial</span>
                <span>luiz.mendonca@moctecnologia.com.br</span>
              </li>
              <li className="flex flex-col">
                <span className="text-muted-foreground text-xs">Telefone</span>
                <span>+55 44 3032-8480</span>
              </li>
              <li className="flex flex-col">
                <span className="text-muted-foreground text-xs">Instagram</span>
                <a
                  href="https://instagram.com/moctecnologia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-brand-primary transition-colors"
                >
                  <Instagram className="w-4 h-4" /> @moctecnologia
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
          <div>© {new Date().getFullYear()} MOC Corporativo. Todos os direitos reservados.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-primary transition-colors">
              Privacidade
            </a>
            <a href="#" className="hover:text-brand-primary transition-colors">
              Termos
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
