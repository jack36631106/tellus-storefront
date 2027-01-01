/* Page logic for index.html */
(function () {
  const C = window.STORE_CONFIG;

  document.addEventListener("alpine:init", () => {
    Alpine.data("home", () => ({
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

      /* 04 · shop grid (one representative card per product kind, clean name only) */
      get shopList() {
        const minCat = (cat) => Math.min(...CATALOG.filter((p) => p.category === cat).map(KK.fromSen));
        const rows = [
          { sku: "MB-M", name: "Corrugated Mailer Box", href: "products.html#mb-m", moq: 50, fromSen: minCat("mailer_box") },
          { sku: "PM-M", name: "Water-Resistant Kraft Mailer Bag", href: "products.html#pm-m", moq: 50, fromSen: minCat("mailer_bag") },
          { sku: "FC-COS", name: "FSC Folding Carton", href: "products.html#fc-cos", moq: 100, fromSen: minCat("folding_carton") },
          { sku: "AC-TAPE", name: "Kraft Paper Packing Tape", href: "products.html#ac-tape" },
          { sku: "AC-FILL", name: "Kraft Cushioning Filler Paper", href: "products.html#ac-fill" },
          { sku: "AC-STKR", name: "Eco Kraft Seal Stickers", href: "products.html#ac-stkr" },
          { sku: "AC-CARD", name: "FSC Recycled Thank-You Cards", href: "products.html#ac-card" },
          { sku: "SP-ECO", name: "Starter Sample Pack", href: "products.html#sp-eco" }
        ];
        return rows.map((r) => {
          const p = KK.product(r.sku);
          return p ? { ...r, p, moq: r.moq || p.moq, fromSen: r.fromSen || KK.fromSen(p) } : null;
        }).filter(Boolean);
      },

      /* 03 · true facts only */
      get facts() {
        return [
          { n: String(Math.min(...CATALOG.filter((p) => p.category === "mailer_box").map((p) => p.moq))), label: "Box &amp; bag<br>minimum" },
          { n: String(CATALOG.length), label: "Core &amp; add-on<br>online SKUs" },
          { n: String(CATALOG.filter((p) => p.category === "mailer_box").length), label: "Mailer box<br>SKUs (5 sizes)" },
          { n: String(C.turnaround.express.printedDays), label: "Day express<br>(+20%)" }
        ];
      }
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
