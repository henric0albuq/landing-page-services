import { Fragment, useEffect, useRef, useState } from "react";
import type {
  ChangeEvent as ReactChangeEvent,
  FormEvent as ReactFormEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import {
  ArrowUpRight,
  Check,
  GraduationCap,
  Gauge,
  Globe,
  MessageCircle,
  Monitor,
  Smartphone,
  MousePointerClick,
  Palette,
  ShoppingBag,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const navigation = [
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

const serviceCards: {
  title: string;
  description: string;
  tags: string[];
  Icon: LucideIcon;
}[] = [
  {
    title: "Landing Pages de alta conversão",
    description:
      "Uma página única e direta, feita para levar o visitante a uma ação: pedir orçamento, chamar no WhatsApp, se cadastrar ou comprar.",
    tags: ["Campanhas", "Lançamentos", "Captação de clientes"],
    Icon: MousePointerClick,
  },
  {
    title: "Sites profissionais para o seu negócio",
    description:
      "O cartão de visitas digital da sua empresa. Apresenta quem você é, o que faz e como falar com você, passando confiança desde o primeiro acesso.",
    tags: ["Várias páginas", "Identidade da marca", "Pronto para o Google"],
    Icon: Globe,
  },
  {
    title: "Sites com design moderno",
    description:
      "Animações ligadas ao scroll, transições entre seções e interações que dão vida ao site e fazem sua marca ser lembrada.",
    tags: ["Scroll animado", "Visual premium", "Leve e fluido"],
    Icon: Monitor,
  },
  {
    title: "Lojas e Catálogos Online",
    description:
      "Um espaço organizado para mostrar seus produtos, com fotos, descrições e preços. O cliente escolhe e finaliza o pedido pelo WhatsApp ou na loja.",
    tags: ["Catálogo", "Pedido por WhatsApp", "Fácil de atualizar"],
    Icon: ShoppingBag,
  },
  {
    title: "Manutenção, SEO e Performance",
    description:
      "Cuidamos da velocidade, da segurança e das atualizações do seu site para que ele continue funcionando bem e sendo encontrado.",
    tags: ["Velocidade", "SEO básico", "Suporte"],
    Icon: Gauge,
  },
];

const processStages = [
  {
    title: "Briefing",
    description:
      "Conversamos sobre seu negócio, seu público e o objetivo do site. Entendemos o que você vende e como quer ser visto.",
    participation: "respondendo algumas perguntas e enviando logo, textos e referências que gosta.",
  },
  {
    title: "Design",
    description:
      "Criamos o visual da página com as cores e a identidade da sua marca, antes de escrever uma linha de código.",
    participation: "vendo o layout e pedindo ajustes.",
  },
  {
    title: "Desenvolvimento",
    description:
      "Transformamos o design em site de verdade, com animações, versão para celular e carregamento rápido.",
    participation: "acompanhando o andamento.",
  },
  {
    title: "Revisão",
    description:
      "Você testa o site com calma e aponta o que quer mudar. Fazemos os ajustes combinados até ele ficar do jeito certo.",
    participation: "navegando pelo site e enviando seus comentários.",
  },
  {
    title: "Publicação",
    description:
      "Colocamos o site no ar, configuramos domínio e contatos e explicamos o que for preciso para você acompanhar.",
    participation: "aprovando a versão final.",
  },
];

const detailedServices = [
  {
    title: "Landing Pages profissionais",
    description:
      "Uma página única, direta e focada em levar o visitante a tomar uma ação: pedir orçamento, chamar no WhatsApp, se cadastrar ou comprar. Cada seção é pensada para guiar o olhar até o botão certo.",
    ideal: "campanhas de anúncios, lançamentos, ofertas e captação de clientes.",
    included: [
      "Design exclusivo",
      "Textos e chamadas pensados para conversão",
      "Botão de WhatsApp e formulário",
      "Versão otimizada para celular",
    ],
    Icon: MousePointerClick,
  },
  {
    title: "Sites para empresas e profissionais",
    description:
      "O cartão de visitas digital da sua empresa. Um site com várias páginas que apresenta quem você é, o que faz e como falar com você, passando confiança desde o primeiro acesso.",
    ideal: "empresas, profissionais liberais, clínicas, escritórios e prestadores de serviço.",
    included: [
      "Páginas como Início, Sobre, Serviços e Contato",
      "Identidade visual aplicada ao site",
      "Integração com WhatsApp, e-mail e redes sociais",
      "Estrutura preparada para aparecer no Google",
    ],
    Icon: Globe,
  },
  {
    title: "Sites com Design Moderno",
    description:
      "Para quem quer se destacar de verdade. Animações ligadas ao scroll, transições entre seções e microinterações que criam uma experiência memorável, como nos sites de grandes marcas.",
    ideal: "marcas que querem um visual premium, lançamentos e portfólios.",
    included: [
      "Animações personalizadas",
      "Efeitos de scroll e parallax",
      "Transições suaves entre seções",
      "Otimização para rodar leve em qualquer aparelho",
    ],
    Icon: Monitor,
  },
  {
    title: "Lojas e Catálogos Online",
    description:
      "Um espaço organizado para apresentar seus produtos, com fotos, descrições e preços. O cliente escolhe e finaliza o pedido pelo WhatsApp ou em uma loja completa, conforme a necessidade do negócio.",
    ideal: "lojistas, revendedores e quem vende produtos ou serviços por encomenda.",
    included: [
      "Catálogo com categorias",
      "Página para cada produto",
      "Pedido via WhatsApp ou checkout",
      "Facilidade para atualizar os produtos",
    ],
    Icon: ShoppingBag,
  },
  {
    title: "Manutenção, SEO e Performance",
    description:
      "Um site precisa de cuidado depois de publicado. Cuidamos da velocidade, da segurança, das atualizações e dos ajustes para que ele continue funcionando bem e sendo encontrado.",
    ideal: "quem já tem um site e quer melhorar resultados ou ter suporte contínuo.",
    included: [
      "Melhoria de velocidade de carregamento",
      "Ajustes básicos de SEO",
      "Atualizações de conteúdo",
      "Suporte para dúvidas e correções",
    ],
    Icon: Gauge,
  },
];

const projects = [
  {
    title: "Landing page de captação",
    description: "Uma página estratégica para apresentar sua oferta e transformar visitantes em contatos.",
    features: ["Foco em conversão", "CTA estratégico"],
    image: "/projects/landing-page.svg",
    alt: "Ilustração de uma landing page com chamada para ação e painel de resultados",
  },
  {
    title: "Sites sob medida",
    description: "Um site planejado para refletir sua marca e guiar clientes até o próximo passo.",
    features: ["Design responsivo", "Estrutura personalizada"],
    image: "/projects/site-institucional.svg",
    alt: "Ilustração de um site personalizado com navegação e conteúdo da marca",
  },
  {
    title: "Site com motion design",
    description: "Animações que dão vida à sua marca sem comprometer a velocidade da experiência.",
    features: ["Animação fluida", "Performance"],
    image: "/projects/motion-design.svg",
    alt: "Ilustração tridimensional de formas em movimento em tons de menta",
  },
  {
    title: "Catálogo online",
    description: "Apresente seus produtos com fotos e detalhes e facilite pedidos pelo WhatsApp.",
    features: ["Vitrine digital", "Pedidos no WhatsApp"],
    image: "/projects/catalogo-online.svg",
    alt: "Ilustração de um catálogo online com produtos e navegação",
  },
];

const differentiators = [
  {
    title: "Design sob medida",
    description: "Nada de modelo pronto. Cada site é desenhado com a identidade e o objetivo do seu negócio.",
    Icon: Palette,
  },
  {
    title: "Carregamento rápido",
    description: "Site leve e otimizado, porque quem espera demais vai embora.",
    Icon: Zap,
  },
  {
    title: "Atendimento direto com quem cria",
    description: "Você fala com quem desenha e desenvolve o seu projeto, sem intermediários.",
    Icon: MessageCircle,
  },
];

const frequentlyAskedQuestions = [
  {
    question: "Quanto tempo leva para ficar pronto?",
    answer:
      "Depende do tamanho e da complexidade do projeto. Depois do briefing, combinamos um prazo claro com você antes de começar.",
  },
  {
    question: "O que está incluso no projeto?",
    answer:
      "Design, desenvolvimento, versão para celular, integração com WhatsApp e formulário e configurações básicas de SEO. O detalhamento é combinado na proposta de cada projeto.",
  },
  {
    question: "Preciso ter domínio e hospedagem?",
    answer:
      "Orientamos você na escolha e cuidamos da configuração para o site entrar no ar. Os custos de domínio e hospedagem são explicados na proposta.",
  },
  {
    question: "Posso pedir alterações depois que o site for entregue?",
    answer:
      "Os ajustes combinados na fase de revisão estão incluídos. Mudanças depois da publicação podem ser contratadas como manutenção.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "As condições são definidas na proposta, de acordo com o projeto. Fale com a gente pelo WhatsApp para receber um orçamento.",
  },
];

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  return reducedMotion;
}

function useIsMobileViewport() {
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia("(max-width: 767px)").matches,
  );

  useEffect(() => {
    const viewport = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => setIsMobile(viewport.matches);
    viewport.addEventListener("change", updateViewport);
    return () => viewport.removeEventListener("change", updateViewport);
  }, []);

  return isMobile;
}

function PageScrollProgress() {
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 0,
      end: "max",
      onUpdate: (self) => gsap.set(progress, { scaleX: self.progress }),
    });
    let active = true;
    const refresh = () => ScrollTrigger.refresh();
    const refreshFonts = () => {
      if (active) refresh();
    };

    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    void document.fonts?.ready.then(refreshFonts);

    return () => {
      active = false;
      trigger.kill();
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <div className="page-scroll-progress" aria-hidden="true">
      <span ref={progressRef} />
    </div>
  );
}

function Brand() {
  return (
    <a className="brand inline-flex items-center" href="#inicio" aria-label="TRIA+ Soluções Digitais, início">
      <img className="brand-logo" src="/logo.png" alt="TRIA+ Soluções Digitais" />
    </a>
  );
}

function MagneticLink({
  children,
  href,
  secondary = false,
  onClick,
}: {
  children: ReactNode;
  href: string;
  secondary?: boolean;
  onClick?: () => void;
}) {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = linkRef.current;
    if (!link || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const move = (event: PointerEvent) => {
      const bounds = link.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;
      gsap.to(link, { x: x * 0.35, y: y * 0.35, duration: 0.35, ease: "power3.out" });
    };
    const reset = () => gsap.to(link, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)" });

    link.addEventListener("pointermove", move);
    link.addEventListener("pointerleave", reset);
    return () => {
      link.removeEventListener("pointermove", move);
      link.removeEventListener("pointerleave", reset);
      gsap.killTweensOf(link);
    };
  }, []);

  return (
    <a
      ref={linkRef}
      href={href}
      onClick={onClick}
      className={`magnetic-link inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold ${
        secondary ? "button-secondary" : "button-primary"
      }`}
    >
      {children}
      {!secondary && <span aria-hidden="true">↗</span>}
    </a>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || menuOpen ? "site-header-scrolled" : ""
      }`}
    >
      <div className="mx-auto flex h-19 max-w-360 items-center justify-between px-5 sm:px-8 lg:px-14">
        <Brand />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.href} className="nav-link" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="whatsapp-link hidden min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-xs font-semibold text-white transition-colors hover:border-mint/60 hover:text-mint lg:inline-flex"
          href="https://wa.me/5561996038347"
          target="_blank"
          rel="noreferrer"
        >
          <span className="whatsapp-dot" aria-hidden="true" />
          Falar no WhatsApp
        </a>

        <button
          className={`menu-toggle relative z-10 flex size-11 flex-col items-center justify-center gap-1.25 rounded-full border border-white/15 md:hidden ${
            menuOpen ? "is-open" : ""
          }`}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-navigation md:hidden ${menuOpen ? "mobile-navigation-open" : ""}`}
        aria-label="Navegação mobile"
        aria-hidden={!menuOpen}
      >
        {navigation.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            tabIndex={menuOpen ? 0 : -1}
            style={{ transitionDelay: menuOpen ? `${index * 45}ms` : "0ms" }}
            onClick={closeMenu}
          >
            <span className="text-xs text-white/35">0{index + 1}</span>
            {item.label}
            <span aria-hidden="true" className="ml-auto text-mint">↗</span>
          </a>
        ))}
        <a
          className="mobile-whatsapp"
          href="https://wa.me/5561996038347"
          target="_blank"
          rel="noreferrer"
          tabIndex={menuOpen ? 0 : -1}
        >
          Falar no WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}

function HeroGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !context) return;

    const draw = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = hero.getBoundingClientRect();
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);

      const spacing = 42;
      for (let x = spacing; x < width; x += spacing) {
        for (let y = spacing; y < height; y += spacing) {
          context.beginPath();
          context.arc(x, y, 0.8, 0, Math.PI * 2);
          context.fillStyle = "rgba(63, 224, 184, 0.19)";
          context.fill();
        }
      }
    };

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  const moveGrid = (event: ReactPointerEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !canvasRef.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    gsap.to(canvasRef.current, {
      x: x * -12,
      y: y * -12,
      duration: 0.8,
      ease: "power3.out",
      overwrite: true,
    });
  };

  return (
    <>
      <canvas ref={canvasRef} className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="hero-mouse-zone absolute inset-0"
        aria-hidden="true"
        onPointerMove={moveGrid}
      />
    </>
  );
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const heading = headingRef.current;
    if (!hero || !heading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
      timeline.fromTo(
        ".hero-title-line",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.15, stagger: 0.12 },
      );
      timeline.fromTo(
        ".hero-description, .hero-actions",
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.13, ease: "power3.out" },
        "-=0.45",
      );
      timeline.fromTo(
        ".hero-eyebrow, .hero-scroll",
        { opacity: 0 },
        { opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out" },
        "-=0.5",
      );
    }, hero);

    return () => context.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="hero-section relative flex min-h-svh items-center overflow-hidden"
    >
      <HeroGrid />
      <div className="relative z-10 mx-auto w-full max-w-360 px-5 pb-24 pt-32 sm:px-8 sm:pb-28 lg:px-14">
        <div className="max-w-235">
          <p className="hero-eyebrow mb-7 inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/50">
            <span className="eyebrow-line" aria-hidden="true" />
            Presença digital feita para crescer
          </p>
          <h1
            ref={headingRef}
            className="font-display text-[clamp(2.35rem,9vw,3.8rem)] font-bold leading-[0.99] tracking-[-0.075em] sm:text-[clamp(3.35rem,9vw,7.7rem)]"
          >
            {["Sites que", "prendem atenção", "e geram clientes."].map((line) => (
              <span className="hero-title-mask" key={line}>
                <span className="hero-title-line">{line}</span>
              </span>
            ))}
          </h1>
          <p className="hero-description mt-7 max-w-140 text-base leading-7 text-white/55 sm:mt-8 sm:text-lg sm:leading-8">
            A TRIA cria sites e landing pages sob medida: rápidos, bonitos e pensados para transformar visitantes em clientes.
          </p>
          <div className="hero-actions mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
            <MagneticLink href="#contato">Quero meu site</MagneticLink>
            <MagneticLink href="#servicos" secondary>
              Conhecer os serviços <span aria-hidden="true">↓</span>
            </MagneticLink>
          </div>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.6rem] font-medium uppercase tracking-[0.19em] text-white/40">
        <span>Role para explorar</span>
        <span className="scroll-indicator" aria-hidden="true">
          <span />
        </span>
      </div>
      <span className="hero-index absolute bottom-11 right-8 z-10 hidden text-xs tracking-[0.18em] text-white/30 lg:block">
        01 <span className="text-mint/60">/</span> 08
      </span>
    </section>
  );
}

function TunnelSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileViewport();
  const staticLayout = reducedMotion || isMobile;

  useEffect(() => {
    const section = sectionRef.current;
    const background = backgroundRef.current;
    const progress = progressRef.current;
    if (!section || !background || !progress || staticLayout) return;

    const cards = gsap.utils.toArray<HTMLElement>(".tunnel-card", section);
    const context = gsap.context(() => {
      if (cards[0]) {
        gsap.fromTo(
          cards[0],
          { z: -900, scale: 0.5, opacity: 0, y: -120 },
          {
            z: -120,
            scale: 0.78,
            opacity: 0.58,
            y: -120,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top top",
              scrub: 1,
            },
          },
        );
      }

      const cardDuration = 1;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=500%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => gsap.set(progress, { scaleY: self.progress }),
        },
      });

      timeline.to(background, { scale: 1.1, duration: cardDuration * cards.length, ease: "none" }, 0);

      cards.forEach((card, index) => {
        const start = index * cardDuration;
        if (index > 0) {
          timeline.fromTo(
            card,
            { z: -900, scale: 0.5, opacity: 0 },
            { z: -120, scale: 0.78, opacity: 0.58, duration: 0.25, ease: "none" },
            start,
          );
        }
        timeline.to(
          card,
          {
            z: 0,
            scale: 1,
            opacity: 1,
            ...(index === 0 ? { y: 0 } : {}),
            duration: 0.25,
            ease: "none",
          },
          start + (index === 0 ? 0 : 0.25),
        );
        timeline.to(
          card,
          { z: 0, scale: 1, opacity: 1, duration: 0.2, ease: "none" },
          start + 0.5,
        );
        timeline.to(
          card,
          {
            z: 580,
            scale: 1.45,
            opacity: 0,
            duration: 0.3,
            ease: "none",
          },
          start + 0.7,
        );
      });
    }, section);

    return () => context.revert();
  }, [staticLayout]);

  return (
    <section
      id="tunel"
      ref={sectionRef}
      className={`tunnel-section relative isolate overflow-hidden ${staticLayout ? "tunnel-section-static" : ""}`}
      aria-labelledby="tunnel-title"
    >
      <div className="tunnel-background" ref={backgroundRef} aria-hidden="true">
        <div className="tunnel-grid" />
        <div className="tunnel-rings" />
        <span className="tunnel-vanishing-point" />
      </div>

      <div className="tunnel-heading">
        <span className="section-eyebrow">Soluções digitais</span>
        <h2 id="tunnel-title" className="font-display">
          O que a TRIA cria <span>para você</span>
        </h2>
      </div>

      <div className="tunnel-stage">
        {serviceCards.map(({ title, description, tags, Icon }, index) => (
          <article className="tunnel-card" key={title} aria-label={`${title}, serviço ${index + 1} de 5`}>
            <div className="tunnel-card-top">
              <span className="tunnel-card-icon">
                <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="tunnel-card-index">0{index + 1} <span>/ 05</span></span>
            </div>
            <div className="tunnel-card-copy">
              <h3 className="font-display">{title}</h3>
              <p>{description}</p>
            </div>
            <ul className="tunnel-card-tags" aria-label="Características">
              {tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <div className="tunnel-progress" aria-hidden="true">
        <span className="tunnel-progress-fill" ref={progressRef} />
      </div>
      <span className="tunnel-hint" aria-hidden="true">Continue rolando <span>↓</span></span>
    </section>
  );
}

function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const timeline = timelineRef.current;
    const line = lineRef.current;
    const section = sectionRef.current;
    if (!timeline || !line || !section) return;

    const steps = gsap.utils.toArray<HTMLElement>(".process-step", timeline);
    const firstStep = steps[0];
    const lastStep = steps[steps.length - 1];
    const firstNode = firstStep?.querySelector<HTMLElement>(".process-node");
    const lastNode = lastStep?.querySelector<HTMLElement>(".process-node");
    const svg = line.ownerSVGElement;
    if (!firstStep || !lastStep || !firstNode || !lastNode || !svg) return;

    const lineProgress = { value: 0 };
    let lineLength = 0;
    const applyLineProgress = () => {
      line.style.strokeDashoffset = `${lineLength * (1 - lineProgress.value)}`;
    };
    const updateLineGeometry = () => {
      const timelineBounds = timeline.getBoundingClientRect();
      const firstBounds = firstNode.getBoundingClientRect();
      const lastBounds = lastNode.getBoundingClientRect();
      const startY = firstBounds.top + firstBounds.height / 2 - timelineBounds.top;
      const endY = lastBounds.top + lastBounds.height / 2 - timelineBounds.top;

      svg.setAttribute("viewBox", `0 0 2 ${timeline.scrollHeight}`);
      line.setAttribute("d", `M 1 ${startY} V ${endY}`);
      lineLength = line.getTotalLength();
      line.style.strokeDasharray = `${lineLength}`;
      applyLineProgress();
    };

    updateLineGeometry();
    const resizeObserver = new ResizeObserver(() => {
      updateLineGeometry();
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(timeline);

    const context = gsap.context(() => {
      gsap.to(lineProgress, {
        value: 1,
        ease: "none",
        onUpdate: applyLineProgress,
        scrollTrigger: {
          trigger: firstNode,
          start: "center 72%",
          endTrigger: lastNode,
          end: "center 72%",
          scrub: 1,
          onRefresh: (self) => {
            lineProgress.value = self.progress;
            applyLineProgress();
          },
        },
      });

      if (reducedMotion) return;

      timeline.querySelectorAll<HTMLElement>(".process-step").forEach((step) => {
        const node = step.querySelector<HTMLElement>(".process-node");
        const reveal = step.querySelector<HTMLElement>(".process-reveal");
        if (!node || !reveal) return;

        gsap.fromTo(
          node,
          { scale: 0.72, opacity: 0.35 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: node,
              start: "center 72%",
              end: "center 48%",
              scrub: 1,
              onEnter: () => node.classList.add("is-active"),
              onEnterBack: () => node.classList.add("is-active"),
              onLeave: () => node.classList.add("is-active"),
              onLeaveBack: () => node.classList.remove("is-active"),
              onRefresh: (self) => node.classList.toggle("is-active", self.progress > 0),
            },
          },
        );
        gsap.fromTo(
          reveal,
          { y: 22, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: step,
              start: "top 72%",
              end: "top 48%",
              scrub: 1,
            },
          },
        );
      });
    }, section);

    return () => {
      resizeObserver.disconnect();
      context.revert();
      section.querySelectorAll(".process-node.is-active").forEach((node) => {
        node.classList.remove("is-active");
      });
    };
  }, [reducedMotion]);

  return (
    <section
      id="processo"
      ref={sectionRef}
      className={`process-section ${reducedMotion ? "process-section-static" : ""}`}
      aria-labelledby="process-title"
    >
      <div className="process-heading">
        <span className="section-eyebrow">Do primeiro papo ao site no ar</span>
        <h2 id="process-title" className="font-display">Como funciona o trabalho</h2>
        <p>Cada etapa é combinada com você, e o prazo do projeto é definido junto no briefing.</p>
      </div>

      <ol className="process-timeline" ref={timelineRef}>
        <li className="process-line-container" aria-hidden="true">
          <svg className="process-line" viewBox="0 0 2 1000" preserveAspectRatio="none">
            <path ref={lineRef} d="M 1 0 V 1000" />
          </svg>
        </li>
        {processStages.map(({ title, description, participation }, index) => (
          <li className="process-step" key={title}>
            <span className="process-node" aria-hidden="true"><span /></span>
            <div className="process-card">
              <div className="process-copy-mask">
                <div className="process-reveal">
                  <span className="process-index">ETAPA 0{index + 1}</span>
                  <h3 className="font-display">{title}</h3>
                  <p className="process-description">{description}</p>
                  <p className="process-participation">
                    <strong>Você participa:</strong> {participation}
                  </p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="sobre" className="about-section" aria-labelledby="about-title">
      <div className="about-inner">
        <figure className="about-photo-frame">
          <img
            className="about-photo"
            src="/henrico-machado.png"
            alt="Henrico Machado, fundador da TRIA+ Soluções Digitais"
            loading="eager"
            decoding="async"
          />
          <figcaption className="about-photo-caption">Henrico Machado · Fundador da TRIA+</figcaption>
        </figure>

        <div className="about-copy">
          <span className="section-eyebrow">Quem está por trás da TRIA+</span>
          <h2 id="about-title" className="font-display">Prazer, eu sou o Henrico</h2>
          <p>
            Olá! Sou Henrico Machado, formado em Análise e Desenvolvimento de Sistemas (ADS) e fundador da TRIA+ Soluções Digitais. Crio sites e landing pages modernos, rápidos e interativos, pensados para prender a atenção do visitante e transformá-lo em cliente.
          </p>
          <p>
            Cada projeto é feito sob medida: do design ao código, com foco no seu objetivo, seja gerar contatos, vender mais ou fortalecer sua marca na internet.
          </p>

          <ul className="about-highlights" aria-label="Destaques">
            <li><GraduationCap size={19} aria-hidden="true" /><span>Formado em ADS</span></li>
            <li><Smartphone size={19} aria-hidden="true" /><span>Sites 100% responsivos</span></li>
            <li><MessageCircle size={19} aria-hidden="true" /><span>Atendimento direto comigo</span></li>
          </ul>

          <p className="about-invitation"><strong>Vamos tirar sua ideia do papel?</strong></p>
          <MagneticLink href={whatsappContactUrl}>Fale comigo no WhatsApp</MagneticLink>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileViewport();
  const staticMotion = reducedMotion || isMobile;

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const marquee = marqueeRef.current;
    if (!section || !title || !marquee || staticMotion) return;
    const carousel = section.querySelector<HTMLElement>(".service-details");
    const cards = gsap.utils.toArray<HTMLElement>(".service-detail-row", section);
    if (!carousel || cards.length < 2) return;

    const context = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".service-heading-word", title);
      gsap.fromTo(
        words,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: title,
            start: "top 82%",
            end: "bottom 48%",
            scrub: 1,
          },
        },
      );

      const marqueeTween = gsap.to(marquee, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
      marqueeTween.pause();
      const skewTo = gsap.quickTo(marquee, "skewX", {
        duration: 0.35,
        ease: "power3.out",
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (self.isActive) marqueeTween.resume();
          else marqueeTween.pause();
        },
        onUpdate: (self) => {
          const skew = gsap.utils.clamp(-6, 6, -self.getVelocity() / 800);
          skewTo(skew);
        },
        onLeave: () => skewTo(0),
        onLeaveBack: () => skewTo(0),
      });

      gsap.set(cards, {
        autoAlpha: 0,
        x: 100,
        z: -120,
        scale: 0.88,
        rotateY: -55,
        transformOrigin: "center center",
      });
      gsap.set(cards[0], { autoAlpha: 1, x: 0, z: 0, scale: 1, rotateY: 0 });

      const cardDuration = 1;
      const transitionDuration = 0.45;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: carousel,
          start: "top top",
          end: () => `+=${window.innerHeight * (cards.length - 1)}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.slice(1).forEach((card, index) => {
        const previousCard = cards[index];
        const start = index * cardDuration;

        timeline.to(
          previousCard,
          {
            autoAlpha: 0,
            x: -100,
            z: -120,
            scale: 0.88,
            rotateY: 55,
            duration: transitionDuration,
            ease: "none",
          },
          start,
        );
        timeline.fromTo(
          card,
          { autoAlpha: 0, x: 100, z: -120, scale: 0.88, rotateY: -55 },
          {
            autoAlpha: 1,
            x: 0,
            z: 0,
            scale: 1,
            rotateY: 0,
            duration: transitionDuration,
            ease: "none",
          },
          start,
        );
      });

      timeline.to(
        cards[cards.length - 1],
        { x: 0, z: 0, scale: 1, rotateY: 0, duration: cardDuration - transitionDuration },
        (cards.length - 1) * cardDuration - (cardDuration - transitionDuration),
      );
    }, section);

    return () => context.revert();
  }, [staticMotion]);

  const marqueeText = "Landing Pages • Sites • Motion Design • Performance • SEO";

  return (
    <section
      id="servicos"
      ref={sectionRef}
      className={`services-section ${staticMotion ? "services-section-static" : ""}`}
      aria-labelledby="services-title"
    >
      <header className="services-heading">
        <span className="section-eyebrow">Feito para o seu momento</span>
        <h2 id="services-title" ref={titleRef} className="font-display service-title">
          {"O que a TRIA cria para o seu negócio".split(" ").map((word, index, words) => (
            <Fragment key={`${word}-${index}`}>
              <span className="service-heading-word">{word}</span>
              {index < words.length - 1 ? " " : null}
            </Fragment>
          ))}
        </h2>
        <p>Cada projeto é feito sob medida: design, código e estratégia pensados para o seu objetivo.</p>
      </header>

      <div className={`services-marquee ${reducedMotion ? "services-marquee-static" : ""}`} aria-label={marqueeText}>
        <div className="services-marquee-track" ref={marqueeRef} aria-hidden="true">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <div className={`service-details ${staticMotion ? "service-details-static" : "service-carousel"}`}>
        {detailedServices.map(({ title, description, ideal, included, Icon }, index) => (
          <article className="service-detail-row" key={title}>
            <div className="service-detail-copy">
              <span className="service-detail-index">0{index + 1} <span>/ 05</span></span>
              <h3 className="font-display">{title}</h3>
              <p className="service-detail-description">{description}</p>
              <p className="service-ideal"><strong>Ideal para:</strong> {ideal}</p>
              <h4>O que está incluso</h4>
              <ul className="service-included-list">
                {included.map((item) => (
                  <li key={item}><Check size={16} strokeWidth={2} aria-hidden="true" />{item}</li>
                ))}
              </ul>
            </div>
            <div className={`service-detail-art service-art-${index + 1}`} aria-hidden="true">
              <span className="service-art-orbit service-art-orbit-outer" />
              <span className="service-art-orbit service-art-orbit-inner" />
              <span className="service-art-number">0{index + 1}</span>
              <div className="service-art-icon"><Icon size={54} strokeWidth={1.1} /></div>
              <span className="service-art-caption">TRIA+ / EXPERIÊNCIA DIGITAL</span>
            </div>
          </article>
        ))}
      </div>

      <div className="services-cta">
        <MagneticLink href="#contato">Quero um orçamento</MagneticLink>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  reducedMotion,
}: {
  project: (typeof projects)[number];
  index: number;
  reducedMotion: boolean;
}) {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => () => {
    if (cursorRef.current) gsap.killTweensOf(cursorRef.current);
  }, []);

  const moveCursor = (event: ReactPointerEvent<HTMLElement>) => {
    const cursor = cursorRef.current;
    if (!cursor || reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const pointerX = (event.clientX - bounds.left) / bounds.width;
    const pointerY = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--card-rotate-x", `${((0.5 - pointerY) * 8).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--card-rotate-y", `${((pointerX - 0.5) * 12).toFixed(2)}deg`);
    gsap.to(cursor, {
      x: event.clientX - bounds.left - 34,
      y: event.clientY - bounds.top - 34,
      opacity: 1,
      duration: 0.25,
      ease: "power3.out",
      overwrite: true,
    });
  };

  const hideCursor = (event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--card-rotate-x", "0deg");
    event.currentTarget.style.setProperty("--card-rotate-y", "0deg");
    if (cursorRef.current) gsap.to(cursorRef.current, { opacity: 0, duration: 0.2, ease: "power3.out" });
  };

  return (
    <article
      className="project-card"
      onPointerEnter={moveCursor}
      onPointerMove={moveCursor}
      onPointerLeave={hideCursor}
      aria-label={`${project.title}: ${project.description}`}
    >
      <div className="project-card-visual">
        <div className="project-card-parallax">
          <img
            className="project-card-image"
            src={project.image}
            alt={project.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="project-card-shade" />
      </div>
      <div className="project-card-copy">
        <span className="project-card-kicker">Solução digital</span>
        <h3 className="font-display">{project.title}</h3>
        <p className="project-card-description">{project.description}</p>
        <ul className="project-card-features">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </div>
      <span className="project-card-number">0{index + 1} <span>/ 04</span></span>
      <span ref={cursorRef} className="project-cursor" aria-hidden="true">Ver</span>
    </article>
  );
}

function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileViewport();
  const staticLayout = reducedMotion || isMobile;

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track || staticLayout) return;

    const context = gsap.context(() => {
      const distance = () => Math.max(track.scrollWidth - viewport.clientWidth, 1);
      const horizontalTween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".project-card-parallax", track).forEach((parallaxElement) => {
        const card = parallaxElement.closest<HTMLElement>(".project-card");
        if (!card) return;
        const parallax = window.matchMedia("(max-width: 767px)").matches ? 4 : 9;
        gsap.fromTo(
          parallaxElement,
          { xPercent: -parallax },
          {
            xPercent: parallax,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });
    }, section);

    return () => context.revert();
  }, [staticLayout]);

  return (
    <section
      id="projetos"
      ref={sectionRef}
      className={`projects-section ${staticLayout ? "projects-section-static" : ""}`}
      aria-labelledby="projects-title"
    >
      <header className="projects-heading">
        <span className="section-eyebrow">O próximo pode ser o seu</span>
        <h2 id="projects-title" className="font-display">Projetos</h2>
        <p>Conheça algumas soluções digitais que podemos criar para a sua marca.</p>
      </header>
      <div className="projects-track-viewport" ref={viewportRef}>
        <div className="projects-track" ref={trackRef}>
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} reducedMotion={reducedMotion} />
          ))}
        </div>
      </div>
      <span className="projects-scroll-hint" aria-hidden="true">Role para explorar <span>→</span></span>
    </section>
  );
}

function DifferentialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ".differential-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 72%", once: true },
        },
      );
    }, section);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section
      id="diferenciais"
      ref={sectionRef}
      className={`differentials-section ${reducedMotion ? "differentials-section-static" : ""}`}
      aria-labelledby="differentials-title"
    >
      <div className="differentials-inner">
        <header className="differentials-heading">
          <span className="section-eyebrow">O que faz diferença</span>
          <h2 id="differentials-title" className="font-display">Por que escolher a TRIA</h2>
        </header>
        <div className="differentials-grid">
          {differentiators.map(({ title, description, Icon }, index) => (
            <article className="differential-card" key={title}>
              <span className="differential-icon"><Icon size={23} strokeWidth={1.5} aria-hidden="true" /></span>
              <span className="differential-index">0{index + 1}</span>
              <h3 className="font-display">{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({
  question,
  answer,
  index,
  isOpen,
  reducedMotion,
  onToggle,
}: {
  question: string;
  answer: string;
  index: number;
  isOpen: boolean;
  reducedMotion: boolean;
  onToggle: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerId = `faq-trigger-${index}`;
  const panelId = `faq-panel-${index}`;

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    gsap.killTweensOf(panel);
    if (reducedMotion) {
      gsap.set(panel, { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 });
      return;
    }

    const tween = isOpen
      ? gsap.fromTo(
          panel,
          { height: 0, opacity: 0 },
          {
            height: "auto",
            opacity: 1,
            duration: 0.45,
            ease: "power3.out",
            onComplete: () => gsap.set(panel, { height: "auto" }),
          },
        )
      : gsap.to(panel, { height: 0, opacity: 0, duration: 0.35, ease: "power3.out" });

    return () => {
      tween.kill();
    };
  }, [isOpen, reducedMotion]);

  return (
    <article className={`faq-item ${isOpen ? "faq-item-open" : ""}`}>
      <h3>
        <button
          id={triggerId}
          type="button"
          className="faq-trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="faq-number">0{index + 1}</span>
          <span>{question}</span>
          <span className="faq-chevron" aria-hidden="true" />
        </button>
      </h3>
      <div
        id={panelId}
        ref={panelRef}
        className="faq-panel"
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!isOpen}
      >
        <p>{answer}</p>
      </div>
    </article>
  );
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="faq-inner">
        <header className="faq-heading">
          <span className="section-eyebrow">Tudo bem explicado</span>
          <h2 id="faq-title" className="font-display">Perguntas frequentes</h2>
        </header>
        <div className="faq-list">
          {frequentlyAskedQuestions.map(({ question, answer }, index) => (
            <FaqItem
              key={question}
              question={question}
              answer={answer}
              index={index}
              isOpen={openIndex === index}
              reducedMotion={reducedMotion}
              onToggle={() => setOpenIndex((current) => current === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const whatsappContactUrl =
  "https://wa.me/5561996038347?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20TRIA%20e%20quero%20um%20or%C3%A7amento.";

type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  project: string;
  business: string;
  budget: string;
};

function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [formSent, setFormSent] = useState(false);
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    project: "",
    business: "",
    budget: "",
  });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    if (!section || !panel || reducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        panel,
        { clipPath: "inset(12% 6% round 48px)" },
        {
          clipPath: "inset(0)",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            end: "top 28%",
            scrub: 1,
          },
        },
      );
    }, section);

    return () => context.revert();
  }, [reducedMotion]);

  const updateField = (field: keyof ContactFormValues) =>
    (event: ReactChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = event.currentTarget.value;
      setFormValues((current) => ({ ...current, [field]: value }));
      setFormSent(false);
    };

  const formatBudget = (value: string) => {
    const amount = Number(value);
    return value && Number.isFinite(amount)
      ? new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
          maximumFractionDigits: 2,
        }).format(amount)
      : "";
  };

  const previewValue = (value: string, fallback: string) => value.trim() || fallback;

  const submitToWhatsApp = (event: ReactFormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const message = [
      "Olá! Vim pelo site da TRIA e quero conversar sobre um projeto.",
      `Nome: ${String(fields.get("name"))}`,
      `E-mail: ${String(fields.get("email"))}`,
      `WhatsApp: ${String(fields.get("phone"))}`,
      `Tipo de projeto: ${String(fields.get("project"))}`,
      `Negócio: ${String(fields.get("business"))}`,
      `Investimento previsto: ${formatBudget(String(fields.get("budget")))}`,
    ].join("\n");
    const url = `https://wa.me/5561996038347?text=${encodeURIComponent(message)}`;
    setFormSent(true);

    const whatsappWindow = window.open(url, "_blank");
    if (whatsappWindow) whatsappWindow.opener = null;
    else window.location.assign(url);
  };

  return (
    <section
      id="contato"
      ref={sectionRef}
      className={`contact-section ${reducedMotion ? "contact-section-static" : ""}`}
      aria-labelledby="contact-title"
    >
      <div className="contact-panel" ref={panelRef}>
        <form
          id="contact-briefing-form"
          className="contact-form contact-form-card"
          onSubmit={submitToWhatsApp}
          aria-describedby="contact-form-status"
        >
          <div className="contact-form-heading">
            <span className="section-eyebrow">Vamos conversar?</span>
            <h2 id="contact-title" className="font-display">Vamos tirar seu projeto do papel?</h2>
            <p>Preencha o briefing e confira ao lado a mensagem que chegará ao WhatsApp.</p>
          </div>

          <div className="contact-fields-grid">
            <label>
              Nome
              <input
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Seu nome"
                value={formValues.name}
                onChange={updateField("name")}
                required
              />
            </label>
            <label>
              E-mail
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="voce@empresa.com"
                value={formValues.email}
                onChange={updateField("email")}
                required
              />
            </label>
            <label>
              WhatsApp
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="(61) 99999-9999"
                pattern="[0-9()+ -]{10,20}"
                title="Informe um telefone com DDD."
                value={formValues.phone}
                onChange={updateField("phone")}
                required
              />
            </label>
            <label>
              Tipo de projeto
              <select
                name="project"
                value={formValues.project}
                onChange={updateField("project")}
                required
              >
                <option value="" disabled>Selecione uma opção</option>
                <option value="Landing page">Landing page</option>
                <option value="Site sob medida">Site sob medida</option>
              </select>
            </label>
            <label>
              Seu negócio
              <input
                name="business"
                type="text"
                autoComplete="organization"
                placeholder="Empresa ou atividade"
                value={formValues.business}
                onChange={updateField("business")}
                required
              />
            </label>
            <label>
              Quanto pretende investir?
              <span className="contact-money-field">
                <span aria-hidden="true">R$</span>
                <input
                  name="budget"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  placeholder="5000"
                  value={formValues.budget}
                  onChange={updateField("budget")}
                  required
                />
              </span>
            </label>
          </div>

          <p className="contact-form-status" id="contact-form-status" role="status" aria-live="polite">
            {formSent
              ? "Mensagem pronta no WhatsApp. Revise e confirme o envio por lá."
              : "A prévia é atualizada enquanto você preenche. Seus dados só seguem ao WhatsApp quando você confirmar o envio."}
          </p>
        </form>

        <aside className="contact-preview" aria-labelledby="contact-preview-title">
          <div className="contact-preview-heading">
            <span className="section-eyebrow">Prévia da conversa</span>
            <h3 id="contact-preview-title" className="font-display">Assim sua mensagem vai chegar</h3>
          </div>

          <div className="contact-phone-stage">
            <div className="contact-phone">
              <div className="contact-phone-screen">
                <div className="phone-status-bar" aria-hidden="true">
                  <span>9:41</span>
                  <span className="phone-status-icons"><i /><i /><i /></span>
                </div>
                <div className="phone-dynamic-island" aria-hidden="true" />
                <div className="phone-chat-header">
                  <span className="phone-back-arrow" aria-hidden="true">‹</span>
                  <span className="phone-brand-avatar" aria-hidden="true"><MessageCircle size={19} /></span>
                  <span className="phone-brand-meta">
                    <strong>TRIA Soluções Digitais</strong>
                    <small>online</small>
                  </span>
                  <span className="phone-header-dots" aria-hidden="true">•••</span>
                </div>

                <div className="phone-chat-body">
                  <span className="phone-chat-date">HOJE</span>
                  <div className="phone-message-bubble">
                    <p>Olá! Vim pelo site da TRIA e quero conversar sobre um projeto:</p>
                    <dl className="phone-message-details">
                      <dt>Nome</dt>
                      <dd className={formValues.name ? "" : "phone-preview-placeholder"}>
                        {previewValue(formValues.name, "Seu nome")}
                      </dd>
                      <dt>E-mail</dt>
                      <dd className={formValues.email ? "" : "phone-preview-placeholder"}>
                        {previewValue(formValues.email, "seu e-mail")}
                      </dd>
                      <dt>WhatsApp</dt>
                      <dd className={formValues.phone ? "" : "phone-preview-placeholder"}>
                        {previewValue(formValues.phone, "seu número")}
                      </dd>
                      <dt>Projeto</dt>
                      <dd className={formValues.project ? "" : "phone-preview-placeholder"}>
                        {previewValue(formValues.project, "tipo de projeto")}
                      </dd>
                      <dt>Negócio</dt>
                      <dd className={formValues.business ? "" : "phone-preview-placeholder"}>
                        {previewValue(formValues.business, "sua empresa")}
                      </dd>
                      <dt>Investimento</dt>
                      <dd className={formValues.budget ? "" : "phone-preview-placeholder"}>
                        {formatBudget(formValues.budget) || "valor em R$"}
                      </dd>
                    </dl>
                    <span className="phone-message-time">agora <span aria-label="mensagem enviada">✓✓</span></span>
                  </div>
                </div>

                <div className="phone-message-composer" aria-hidden="true">
                  <span>Mensagem</span>
                  <span className="phone-composer-icon">+</span>
                </div>
                <button className="phone-send-button" type="submit" form="contact-briefing-form">
                  Enviar mensagem <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <p className="phone-send-note">Você revisa e confirma o envio no WhatsApp.</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function FloatingWhatsApp() {
  const isMobile = useIsMobileViewport();
  const [tunnelVisible, setTunnelVisible] = useState(false);

  useEffect(() => {
    if (!isMobile) {
      setTunnelVisible(false);
      return;
    }

    const tunnel = document.querySelector("#tunel");
    if (!tunnel) return;

    const observer = new IntersectionObserver(([entry]) => {
      setTunnelVisible(entry.isIntersecting);
    });
    observer.observe(tunnel);
    return () => observer.disconnect();
  }, [isMobile]);

  return (
    <a
      className={`floating-whatsapp ${isMobile && tunnelVisible ? "floating-whatsapp-hidden" : ""}`}
      href={whatsappContactUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Fale com a TRIA pelo WhatsApp"
      aria-hidden={isMobile && tunnelVisible}
      tabIndex={isMobile && tunnelVisible ? -1 : undefined}
    >
      <MessageCircle size={23} strokeWidth={1.7} aria-hidden="true" />
      <span className="floating-whatsapp-pulse" aria-hidden="true" />
    </a>
  );
}

function RemainingSections() {
  return (
    <>
      <TunnelSection />
      <ServicesSection />
      <ProcessSection />
      <AboutSection />
      <ProjectsSection />
      <DifferentialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileViewport();

  useEffect(() => {
    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(refreshFrame);
  }, [isMobile, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || isMobile) return;

    const lenis = new Lenis({ autoRaf: false, smoothWheel: true, lerp: 0.12 });
    const updateScrollTrigger = () => ScrollTrigger.update();
    const syncLenis = (time: number) => lenis.raf(time * 1000);

    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", updateScrollTrigger);
    gsap.ticker.add(syncLenis);

    return () => {
      gsap.ticker.remove(syncLenis);
      lenis.destroy();
    };
  }, [isMobile, reducedMotion]);

  return (
    <>
      <PageScrollProgress />
      <Header />
      <main>
        <Hero />
        <RemainingSections />
      </main>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Ideias digitais, com propósito e resultado.</p>
          </div>
          <nav className="footer-navigation" aria-label="Links do rodapé">
            {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="footer-contacts">
            <a href="https://wa.me/5561996038347" target="_blank" rel="noreferrer">(61) 99603-8347</a>
            <a href="mailto:geral@triasolucoesdigitais.com">geral@triasolucoesdigitais.com</a>
            <a href="https://instagram.com/triasolucoesdigitais" target="_blank" rel="noreferrer">@triasolucoesdigitais</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 TRIA Soluções Digitais</span>
          <a href="#inicio">Voltar ao topo <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
