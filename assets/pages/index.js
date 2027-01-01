/* Page logic for index.html */
(function () {
  const C = window.STORE_CONFIG;

  document.addEventListener("alpine:init", () => {
    Alpine.data("home", () => ({
      shopTab: "best",
      recent: [],
      init() { this.recent = KK.recent().slice(0, 6); },

      /* 02 · categories (5 product-type groups) */
      get categories() {
        const lead = {
          mailer_boxes: "MB-M",
          mailer_bags: "PM-M",
          folding_cartons: "FC-COS",
          accessories: "AC-FILL",
          bundles: "SP-ECO"
        };
        return (window.PRODUCT_GROUPS || []).filter((g) => g.id !== "popular").map((g) => {
          const items = (g.skus || []).map(KK.product).filter(Boolean);
          return {
            id: g.id,
            label: g.label,
            sku: lead[g.id] || (items[0] && items[0].sku) || "MB-M",
            pic: KK.productPic(KK.product(lead[g.id]) || items[0], null),
            items: items.slice(0, 3).map((p) => p.title),
            from: items.length ? Math.min(...items.map(KK.fromSen)) : 105
          };
        });
      },
      slide(id, d) { const r = document.getElementById(id); if (r) r.scrollBy({ left: d * Math.min(r.clientWidth * 0.8, 600), behavior: "smooth" }); },

      /* 04 · shop grid */
      get shopList() {
        if (this.shopTab === "new") return CATALOG.slice().sort((a, b) => (b.added_on || "").localeCompare(a.added_on || "")).slice(0, 8);
        return ["MB-M", "MB-M-W", "PM-M", "FC-COS", "SP-ECO", "BD-LAUNCH", "AC-TAPE", "AC-FILL"].map(KK.product).filter(Boolean);
      },

      /* Size matcher calculator */
      sz: { l: "", w: "", h: "", soft: false },
      presets: window.SIZE_PRESETS || [],
      applyPreset(pr) { this.sz = { l: pr.l, w: pr.w, h: pr.h, soft: !!pr.soft }; },
      get sizeMatch() { return KK.matchSize(this.sz.l, this.sz.w, this.sz.h, this.sz.soft); },

      /* 03 · true facts only */
      get facts() {
        return [
          { n: String(Math.min(...CATALOG.filter((p) => p.category === "mailer_box").map((p) => p.moq))), label: "Box &amp; bag<br>minimum" },
          { n: String(CATALOG.length), label: "Core &amp; add-on<br>online SKUs" },
          { n: String(CATALOG.filter((p) => p.category === "mailer_box").length), label: "Mailer box<br>SKUs (5 sizes)" },
          { n: String(C.turnaround.express.printedDays), label: "Day express<br>(+20%)" }
        ];
      },

      compare: [
        ["Minimum order", "500–1,000 pcs", "From 50 pcs (Folding cartons: 100)"],
        ["Unit & setup cost", "High eco markups + RM 800–2,000 die plates", "Plain stock from RM 0.45/bag & RM 0.82/box · RM 0 die plates"],
        ["Courier volumetric fees", "Oversized stock cartons inflate L×W×H÷5000", "Right-sized XS–XL boxes & flat rain-safe apparel bags"],
        ["Corrugated Mailer Boxes", "Plain bulk bundles or costly plates", "5 standard brown kraft sizes + optional logo print"],
        ["Apparel Mailer Bags", "Thin plastic poly mailers or leaky paper", "160–200 gsm thickened kraft + eco rain-safe barrier"],
        ["Brand Inner Cartons", "1,000+ MOQ with plastic film", "350 gsm FSC cartons with CMYK + aqueous varnish"],
        ["Packing Add-Ons", "Separate Shopee suppliers & OPP tape", "1-click Paper Tape, Filler Paper, Stickers & Cards"]
      ],

      faq: [
        ["What are your main packaging lines?", "Corrugated Mailer Boxes (brown & white kraft, XS–XL), Water-Resistant Paper Mailer Bags (S–L), FSC Paperboard Folding Cartons (CMYK inner boxes for beauty, supplements & food), Packing Essentials (kraft tape, honeycomb wrap, thermal labels, stickers & cards), plus Sample Packs and Seller Bundles."],
        ["Are your paper mailer bags waterproof for rainy transit?", "Yes. PM-S, PM-M and PM-L use thickened 160–200 gsm kraft/recycled paper finished with an eco plant-wax or aqueous water-resistant barrier coating so they resist rain splashes without plastic poly film."],
        ["Can I order samples before committing to 50 or 100 pcs?", "Yes — grab the Starter Material & Size Sample Pack (SP-ECO) for RM 19 to test board thickness, mailer sizes, rain-safe bags, paper tape, and card stock before placing your main order."],
        ["Do Corrugated Mailer Boxes require printing?", "No — plain kraft stock ships fastest in 2 working days at our lowest price. You can switch to Logo Template or Add Logo Print in the 3D Studio anytime."],
        ["Why do FSC Folding Cartons have a 100-pc minimum & custom print?", "Our FSC Folding Cartons (FC-COS, FC-SUP, FC-FOD) are 350 gsm smooth retail inner boxes printed full-color CMYK with water-based protective varnish included."],
        ["How do I pay & approve artwork?", "Pay via FPX online banking, Visa/Mastercard, GrabPay, or DuitNow transfer. Every custom-printed order receives a final digital proof on WhatsApp for written approval before production begins."]
      ]
    }));

    /* 03 · live 3D studio on the home page */
    Alpine.data("homeStudio", () => ({
      sku: "MB-M", logo: "beauty", live: false,
      skus: [
        { sku: "MB-M", label: "Mailer box M" },
        { sku: "MB-L", label: "Heavy B-Flute L" },
        { sku: "PM-M", label: "Water-resistant bag" },
        { sku: "FC-COS", label: "FSC cosmetic carton" },
        { sku: "AC-TAPE", label: "Paper packing tape" },
        { sku: "AC-CARD", label: "Thank-you card" }
      ],
      get p() { return KK.product(this.sku); },
      get state() {
        return { product: this.p, mode: "upload", ink: "dark", logoSrc: DEMO_LOGOS[this.logo].src, fileName: "", scale: 70, posX: 0, posY: 0, tpl: "center", brand: "", handle: "", tagline: "" };
      },
      init() {
        const push = () => {
          if (!window.KK3D || !window.KK3D.supported) return;
          const el = document.getElementById("viewer3d");
          if (el && window.KK3D.mount(el)) { window.KK3D.setSpin(true); window.KK3D.update(this.state); this.live = true; }
        };
        const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); push(); window.addEventListener("kk3d:ready", push); } }, { rootMargin: "300px" });
        io.observe(this.$el);
        this.$watch("state", () => { if (this.live) window.KK3D.update(this.state); });
      }
    }));
  });
})();
