/* Page logic for about.html */
(function () {
  document.addEventListener("alpine:init", () => {
    Alpine.data("about", () => ({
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
  });
})();
