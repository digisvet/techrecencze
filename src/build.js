const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { marked } = require('marked');

// Configure marked to use standard features
marked.setOptions({
    headerIds: false,
    mangle: false
});

// Paths
const REVIEWS_DIR = path.join(__dirname, '../content/reviews');
const SROVNANI_DIR = path.join(__dirname, '../content/srovnani');
const PAGES_DIR = path.join(__dirname, '../content/pages');
const PUBLIC_DIR = path.join(__dirname, '../public');

const TEMPLATE_HOME_PATH = path.join(__dirname, 'template_home.html');
const TEMPLATE_DETAIL_PATH = path.join(__dirname, 'template_detail.html');
const TEMPLATE_SROVNANI_PATH = path.join(__dirname, 'template_srovnani.html');
const TEMPLATE_STATIC_PATH = path.join(__dirname, 'template_static.html');
const TEMPLATE_CATEGORY_PATH = path.join(__dirname, 'template_category.html');

// Helper: Ensure directory exists
function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

// Helper: Czech date formatter
function formatCzechDate(dateStr) {
    const months = [
        "ledna", "února", "března", "dubna", "května", "června",
        "července", "srpna", "září", "října", "listopadu", "prosince"
    ];
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return `${d.getDate()}. ${months[d.getMonth()]} ${d.getFullYear()}`;
}

// Helper: Get matching image based on text
function getProductImage(slug, title, category) {
    const text = (slug + " " + title).toLowerCase();
    if (text.includes("xm5") || text.includes("wh-1000")) {
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuDm3gUgyH1I1Xbu98z-qdf1qMxbjZZmICPsXC70BlA9LGdHASI-Oc-yZRq2s982U8Vca324f4maiOgPuZCluWnKslMDCHsmm4b5NooX00vnrBE0fID-IoIdO3F2l6EnfDodgN_arPR-vfs-vbM29lw4sDs2hHONPlsfX8z3aSOT0N0zIzpvBsGZMNu3LG7HtNGCraqY2tWAIEf6jjFjnmBP3Xzb4yfsClKzlj1HOcJ_ARHQoRvLah6AAsxCHUstgDJ2rJAuxtxjCrAg";
    }
    if (text.includes("ultra 2") || text.includes("watch") || text.includes("fenix") || text.includes("oura") || text.includes("prsten") || text.includes("hodinky")) {
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuBPLbNo_K0LCo7qN_ww_7gmroe3vLmRtENfoZ3eVu_4QveSLtgCHjJ9gU_bauWyndml-Zg-47M4Ugwj98VKVn1BqRG7_v3qG38SLA-mggaUF5aBeMW_V6RAlJOMPGPruH71uN-7rAK1Q7FuTEI5iwA-BhNWnm875Uz8sny9TvwouhqAljM5RXauN0lXKZFqfUoDeW6GnJBLKTix9nOnmyRZU15Hte2w2fq5caF_Aog1J7dqgdFxNC2N0LpJpU_H40FrJgQCVbbZhqRd";
    }
    if (text.includes("hue") || text.includes("osvetleni") || text.includes("termostat") || text.includes("netatmo") || text.includes("silvercrest") || text.includes("tapo") || text.includes("zasuvka") || text.includes("lidl") || text.includes("meteostanice") || text.includes("nuki")) {
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuCoRl8osVa268erpFOyRPlugo9BzUUFYoX_Jwss-tzzq6naFeLsJnAs3ZGq2bMpRZyGg-PbJTwmKE_ZqvpPtw03cbxxw-VvPlACwkiCpVZlnKk6UX3S6SMRH2hjXwdOW9DuB3HEp-dUaSSSExlYm4mcGPPNSXswPuh9bte2HtKWncaNkq46KVIoKW5HBe7pMvFSh1CyybKZaISbXw8xqI2eAW1FLgCpHMKbuALe0twKbq5-raoHBBVGCNutwVIDsFsI3MNCYAvGMpCX";
    }
    if (text.includes("dron") || text.includes("mini 4") || text.includes("gopro") || text.includes("hero") || text.includes("stabilizator") || text.includes("rog ally") || text.includes("asus") || text.includes("osmo")) {
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuBQIdw-7jcBIZ3Dn0QzUqtYg0s7SfGsWbJCeDL3NIqBNJnA_UZjtGU-IimlcHNYMypfRNM6KxcQrvsXhjxmrR3TAn7YHiVzxzjbiEsbS1DRs_bd76nKMChUUxfQ9UWTx9hgx_jhS0nS6yPJLzhPkddqQO9q0WO5tcR7UviK2rOYIg2acF9Qdbc5N4Z_IDzj29s-h4YWQLc6dhnXWcfxmXpIimIZOBLlUcYsMnUUY-fg0FteTcqwkwGV3IsGU35x7MAvBswn2ZMCSH1c";
    }
    if (text.includes("soundbar") || text.includes("samsung") || text.includes("reproduktor") || text.includes("willen") || text.includes("charge") || text.includes("jbl") || text.includes("sonos")) {
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuB9SrA7TxmLLh_TU9nUlOP23Eb-Rut7orKmJ6oWbKTv_y9S8H_FgfKcWM8l1D9aZF93PZWYg49SNpS1yXdmpBA05fZV74K5LzaCLrDFgH3XMPevAasMT4nXN9-BqfH6BtgwqIfiRTkKCvL9DfokJuZh0XiF2FE9D28O62sATZZRQ5tZRMltu6mDCbmD8Dq7Ai8U7Z1KsdasFQ_972N-v1j7n2g84D0CGa-E8tZ6iUhXyJf-w88NqO3mq71XbwUlsbAhY6wmUFL6-FK6";
    }
    if (text.includes("bose") || text.includes("qc") || text.includes("quietcomfort")) {
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuA5Gy_N3OtdCYOViSV3oMFGaNZMsLn-cTvhXvXD2iV6rrkfC2ZmzdmSBUnreP-S_7GDlaaMGGFgwbmkE5yVvzvGiR7mA0tD6pJWCzPnnDGZX0o1bH8q93-AWc0crdGcnU0lNw2tWmpvnJR_kvnG4y-ohD1YS2_M4MD8617AYcI6dzQkV6DiZsJybPjETxPZTisLEddfUjNcpXSK-g4jSBHa1AGOTK9HWVWI_ZkSuvD9oz00aocqwJja5Xxy8akUxMsz718tM4TFKWZs";
    }
    if (text.includes("airpods")) {
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuCDtqsibODwUtVOGh7cWJpGL08fosoKmjQk1DZ_G_F52a26oeDfg8RdFQ7_OEEii76tTu4AVzByE7_34Lnyx6ljvXlC52FpjJvwz5fnO-L3nnfgjbXUNbDIkJRH9nHOk6hSbLxIo1chVyWFrWsQylhk3Vr_La7ixEL7qbc1lNf4id3r3_GLaA2i3q-OTyPRklbzWXQoXUFXRQlyQqJ7hd_K57hbX0E5IjslDXcmG7YlhnwwjfNPtzppKb2-5TTmIt111oSaBOTisKql";
    }
    if (text.includes("sennheiser") || text.includes("momentum")) {
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuBTezr2xYeQas_Fzeul0SbYANHfWArlvBpBnP_6E-pTcHjhV31pG6E4Ixi8sYKFV2ogjQGoZaeQMF5rY-PbG38bmCJ4V42BDRDH2hSZM8O01Fsu5iGnYqjwApUEQsLtCSftDBquWzMnsKNUdtd3KWIcLNSzUTYhfIFu15TpMzDRcyjLv6F8IMCzd_jAFReR2dVNHer8H5O7zScNXrC-IRDFOG1kM1O21UuzzDuPmOVqQDkgeke_EAHzska1Gxdckm1nPalkDFr3qSfa";
    }
    
    // Default fallbacks based on category
    if (category === "Audio") {
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuDm3gUgyH1I1Xbu98z-qdf1qMxbjZZmICPsXC70BlA9LGdHASI-Oc-yZRq2s982U8Vca324f4maiOgPuZCluWnKslMDCHsmm4b5NooX00vnrBE0fID-IoIdO3F2l6EnfDodgN_arPR-vfs-vbM29lw4sDs2hHONPlsfX8z3aSOT0N0zIzpvBsGZMNu3LG7HtNGCraqY2tWAIEf6jjFjnmBP3Xzb4yfsClKzlj1HOcJ_ARHQoRvLah6AAsxCHUstgDJ2rJAuxtxjCrAg";
    }
    if (category === "Chytrá Domácnost") {
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuCoRl8osVa268erpFOyRPlugo9BzUUFYoX_Jwss-tzzq6naFeLsJnAs3ZGq2bMpRZyGg-PbJTwmKE_ZqvpPtw03cbxxw-VvPlACwkiCpVZlnKk6UX3S6SMRH2hjXwdOW9DuB3HEp-dUaSSSExlYm4mcGPPNSXswPuh9bte2HtKWncaNkq46KVIoKW5HBe7pMvFSh1CyybKZaISbXw8xqI2eAW1FLgCpHMKbuALe0twKbq5-raoHBBVGCNutwVIDsFsI3MNCYAvGMpCX";
    }
    return "https://lh3.googleusercontent.com/aida-public/AB6AXuBiTWeO1hR7F09SUQdngXXi9HjYmoUwVRrdmZWSbm9k2mTHk-sz2ABdhN9-hdwoEePKcvbyywJpaSabL709Y1sr1vMttUfcJNqqm2uya3o5GLyObgcJBqsI5xRrVIMsnBDRGxE2Ysrhj_WWYdPZ8BRaZQC3hV4PF3hivrljWdXjRd37ayNrJULDtsr_2LoGMVuOaRmsGurlQg9-oBjf6MZG9Zm1PwXd5OULa7dnphDUb9DiOT71XvIY6ryAiJJCNTJLJa1j0zuJfwNO";
}

// Main Build Logic
function build() {
    console.log("Starting SSG compilation...");
    ensureDir(PUBLIC_DIR);
    ensureDir(path.join(PUBLIC_DIR, 'reviews'));
    ensureDir(path.join(PUBLIC_DIR, 'srovnani'));

    // Check templates
    if (!fs.existsSync(TEMPLATE_HOME_PATH) || !fs.existsSync(TEMPLATE_DETAIL_PATH) || !fs.existsSync(TEMPLATE_SROVNANI_PATH) || !fs.existsSync(TEMPLATE_STATIC_PATH) || !fs.existsSync(TEMPLATE_CATEGORY_PATH)) {
        console.error("Error: Templates missing!");
        process.exit(1);
    }

    const templateHome = fs.readFileSync(TEMPLATE_HOME_PATH, 'utf-8');
    const templateDetail = fs.readFileSync(TEMPLATE_DETAIL_PATH, 'utf-8');
    const templateSrovnani = fs.readFileSync(TEMPLATE_SROVNANI_PATH, 'utf-8');
    const templateStatic = fs.readFileSync(TEMPLATE_STATIC_PATH, 'utf-8');
    const templateCategory = fs.readFileSync(TEMPLATE_CATEGORY_PATH, 'utf-8');

    // Ensure content directories exist
    ensureDir(REVIEWS_DIR);
    ensureDir(SROVNANI_DIR);
    ensureDir(PAGES_DIR);

    const redirectMapping = {};

    // ==========================================
    // 1. Process Individual Product Reviews
    // ==========================================
    const reviewFiles = fs.readdirSync(REVIEWS_DIR).filter(file => file.endsWith('.md'));
    const articles = [];

    reviewFiles.forEach(file => {
        const filePath = path.join(REVIEWS_DIR, file);
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        const parsed = matter(fileContent);
        const data = parsed.data;

        const article = {
            title: data.title || "Bez názvu",
            date: data.date ? new Date(data.date).toISOString() : new Date().toISOString(),
            slug: data.slug || path.basename(file, '.md'),
            category: data.category || "Gadgets",
            description: (data.description || "").slice(0, 160),
            rating: parseFloat(data.rating) || 4.5,
            affiliate_link: data.affiliate_link || "https://alza.cz",
            affiliate_button_text: data.affiliate_button_text || "Koupit",
            pros: Array.isArray(data.pros) ? data.pros : [],
            cons: Array.isArray(data.cons) ? data.cons : [],
            contentMarkdown: parsed.content,
            image: getProductImage(data.slug || file, data.title, data.category)
        };

        const wordCount = article.contentMarkdown.split(/\s+/).length;
        article.readTime = Math.max(1, Math.round(wordCount / 200));

        articles.push(article);
        redirectMapping[article.slug] = article.affiliate_link;
    });

    // Sort reviews by date descending
    articles.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Generate review pages
    articles.forEach(article => {
        let contentHtml = marked(article.contentMarkdown);
        let prosHtml = article.pros.map(pro => `
            <li class="flex items-start gap-3">
                <span class="material-symbols-outlined text-green-500 text-sm mt-1">check_circle</span>
                <span class="text-on-surface">${pro}</span>
            </li>
        `).join('\n');

        let consHtml = article.cons.map(con => `
            <li class="flex items-start gap-3">
                <span class="material-symbols-outlined text-error text-sm mt-1">cancel</span>
                <span class="text-on-surface">${con}</span>
            </li>
        `).join('\n');

        const related = articles
            .filter(a => a.slug !== article.slug && a.category === article.category)
            .slice(0, 3);
        
        let relatedHtml = related.map(rel => `
            <a class="group block glass-card p-4 rounded-xl hover:border-primary transition-all" href="/reviews/${rel.slug}/">
                <div class="flex gap-4">
                    <img alt="${rel.title}" class="w-20 h-20 rounded-lg object-cover" src="${rel.image}"/>
                    <div>
                        <span class="text-primary font-label-caps text-[10px]">${rel.rating}/5</span>
                        <h4 class="text-on-surface font-bold text-body-md line-clamp-2 group-hover:text-primary transition-colors">${rel.title}</h4>
                    </div>
                </div>
            </a>
        `).join('\n');

        let pageHtml = templateDetail
            .replace(/{{TITLE}}/g, article.title)
            .replace(/{{DESCRIPTION}}/g, article.description)
            .replace(/{{SLUG}}/g, article.slug)
            .replace(/{{CATEGORY}}/g, article.category.toUpperCase())
            .replace(/{{CATEGORY_LOWER}}/g, article.category)
            .replace(/{{DATE}}/g, formatCzechDate(article.date))
            .replace(/{{READ_TIME}}/g, article.readTime)
            .replace(/{{RATING}}/g, article.rating)
            .replace(/{{IMAGE}}/g, article.image)
            .replace(/{{AFFILIATE_BUTTON_TEXT}}/g, article.affiliate_button_text)
            .replace(/{{PROS}}/g, prosHtml)
            .replace(/{{CONS}}/g, consHtml)
            .replace(/{{CONTENT}}/g, contentHtml)
            .replace(/{{RELATED_ARTICLES}}/g, relatedHtml);

        const articleDir = path.join(PUBLIC_DIR, 'reviews', article.slug);
        ensureDir(articleDir);
        fs.writeFileSync(path.join(articleDir, 'index.html'), pageHtml);
    });

    // ==========================================
    // 2. Process Comparison Guides (Srovnání & Guides)
    // ==========================================
    const srovnaniFiles = fs.readdirSync(SROVNANI_DIR).filter(file => file.endsWith('.md'));
    const guides = [];

    srovnaniFiles.forEach(file => {
        const filePath = path.join(SROVNANI_DIR, file);
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        const parsed = matter(fileContent);
        const data = parsed.data;

        const guide = {
            title: data.title || "Bez názvu",
            slug: data.slug || path.basename(file, '.md'),
            category: data.category || "Gadgets",
            description: data.description || "",
            products: Array.isArray(data.products) ? data.products : [],
            faqs: Array.isArray(data.faqs) ? data.faqs : [],
            contentMarkdown: parsed.content
        };

        guides.push(guide);
    });

    // Generate comparison guide pages
    guides.forEach(guide => {
        // Compile Comparison Table Rows
        let tableRowsHtml = guide.products.map(prod => {
            let rowStyle = "";
            if (prod.badge === "Vítěz testu") {
                rowStyle = "bg-primary-container/10 border-l-4 border-primary";
            } else if (prod.badge === "Nejlepší poměr cena/výkon") {
                rowStyle = "bg-green-500/5 border-l-4 border-green-500";
            } else if (prod.badge) {
                rowStyle = "bg-[#2d3449]/20 border-l-4 border-outline-variant";
            }

            let badgeHtml = prod.badge ? 
                `<span class="inline-block px-3 py-1 rounded bg-[#222a3d] text-[10px] font-label-caps font-bold tracking-wide uppercase border border-outline-variant/30 text-[#dae2fd]">${prod.badge}</span>` : 
                `<span class="text-on-surface-variant font-label-caps text-xs">—</span>`;

            let specsListHtml = prod.specs.map(s => `<div class="text-xs text-on-surface-variant">• ${s}</div>`).join('');
            
            const cleanProdNameSlug = prod.name.toLowerCase().replace(/[^a-z0-9-_]/g, '');
            const actionLink = `/go/${cleanProdNameSlug}`;
            const reviewLink = prod.review_slug ? `/reviews/${prod.review_slug}/` : null;

            // Map product link to redirects
            redirectMapping[cleanProdNameSlug] = prod.affiliate_link;

            return `
            <tr class="${rowStyle} hover:bg-surface-container-high/40 transition-colors">
                <td class="p-4 text-center font-headline-md text-headline-md text-on-surface">${prod.rank}</td>
                <td class="p-4">
                    <span class="font-bold text-on-surface prod-name">${prod.name}</span>
                    ${reviewLink ? `<a href="${reviewLink}" class="block text-xs text-primary hover:underline mt-1">Číst recenzi →</a>` : ''}
                </td>
                <td class="p-4 text-center font-bold text-primary">${prod.rating} / 5</td>
                <td class="p-4">${badgeHtml}</td>
                <td class="p-4 text-center font-code-data text-code-data text-on-surface-variant text-xs">${prod.price_class}</td>
                <td class="p-4 hidden lg:table-cell">${specsListHtml}</td>
                <td class="p-4 text-center">
                    <a href="${actionLink}" target="_blank" rel="noopener sponsored" class="inline-block bg-primary text-on-primary-container px-4 py-2 rounded-lg font-bold font-label-caps text-xs active:scale-95 transition-all shadow-md hover:brightness-110 prod-cta-link">Koupit</a>
                </td>
            </tr>
            `;
        }).join('\n');

        // Compile Detailed Product Summaries
        let summariesHtml = guide.products.map(prod => {
            let badgeLabel = prod.badge ? `<span class="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-xs font-bold font-label-caps uppercase tracking-wider">${prod.badge}</span>` : '';
            
            let prosList = prod.pros.map(pro => `
                <li class="flex items-start gap-2 text-sm text-on-surface">
                    <span class="material-symbols-outlined text-green-500 text-base mt-0.5">check</span>
                    <span>${pro}</span>
                </li>
            `).join('\n');

            let consList = prod.cons.map(con => `
                <li class="flex items-start gap-2 text-sm text-on-surface">
                    <span class="material-symbols-outlined text-error text-base mt-0.5">close</span>
                    <span>${con}</span>
                </li>
            `).join('\n');

            const cleanProdNameSlug = prod.name.toLowerCase().replace(/[^a-z0-9-_]/g, '');
            const actionLink = `/go/${cleanProdNameSlug}`;
            const reviewLink = prod.review_slug ? `/reviews/${prod.review_slug}/` : null;

            return `
            <div class="glass-card rounded-2xl p-6 border border-outline-variant/15 flex flex-col md:flex-row gap-6 hover-glow transition-all">
                <div class="md:w-1/4 flex flex-col items-center justify-center bg-[#0e172e] rounded-xl p-4 border border-outline-variant/10 min-h-[160px]">
                    <span class="text-4xl font-extrabold text-primary mb-2">#${prod.rank}</span>
                    <h3 class="font-headline-md text-headline-md text-on-surface text-center mb-2">${prod.name}</h3>
                    ${badgeLabel}
                </div>
                <div class="md:w-1/2 flex flex-col justify-between">
                    <div>
                        <h4 class="font-label-caps text-label-caps text-on-surface-variant mb-3">KLÍČOVÉ SPECIFIKACE</h4>
                        <ul class="space-y-1.5 mb-4 text-sm text-on-surface-variant font-code-data">
                            ${prod.specs.map(s => `<li>• ${s}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-outline-variant/10 pt-4">
                        <div>
                            <span class="text-[11px] font-bold text-green-400 font-label-caps tracking-wider block mb-2">PRO (+):</span>
                            <ul class="space-y-1.5">${prosList}</ul>
                        </div>
                        <div>
                            <span class="text-[11px] font-bold text-error font-label-caps tracking-wider block mb-2">PROTI (-):</span>
                            <ul class="space-y-1.5">${consList}</ul>
                        </div>
                    </div>
                </div>
                <div class="md:w-1/4 flex flex-col justify-center gap-3 border-t md:border-t-0 md:border-l border-outline-variant/10 pt-6 md:pt-0 md:pl-6">
                    <div class="text-center">
                        <div class="text-xs text-on-surface-variant">Celkové hodnocení</div>
                        <div class="text-3xl font-extrabold text-primary mt-1">${prod.rating} / 5</div>
                    </div>
                    <a href="${actionLink}" target="_blank" rel="noopener sponsored" class="w-full bg-primary text-on-primary-container py-3 rounded-xl font-bold font-label-caps text-center hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-1">
                        Koupit <span class="material-symbols-outlined text-sm">shopping_cart</span>
                    </a>
                    ${reviewLink ? `<a href="${reviewLink}" class="w-full text-center text-xs text-primary hover:underline py-1">Přečíst celou recenzi →</a>` : ''}
                </div>
            </div>
            `;
        }).join('\n');

        // Compile FAQ Accordions & Schema
        let faqSchemaList = [];
        let faqsHtml = guide.faqs.map((faq, idx) => {
            faqSchemaList.push({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.answer
                }
            });

            return `
            <details class="group border-b border-outline-variant/10 pb-4" ${idx === 0 ? 'open' : ''}>
                <summary class="flex justify-between items-center font-bold text-on-surface text-base md:text-lg cursor-pointer outline-none select-none list-none">
                    <span>${faq.question}</span>
                    <span class="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-primary">expand_more</span>
                </summary>
                <p class="mt-3 text-on-surface-variant text-sm md:text-base leading-relaxed pl-2 border-l border-primary/30">
                    ${faq.answer}
                </p>
            </details>
            `;
        }).join('\n');

        let faqSchemaJson = faqSchemaList.length > 0 ? `
        <script type="application/ld+json">
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": ${JSON.stringify(faqSchemaList)}
        }
        </script>
        ` : '';

        // Compile body markdown content (Buying Guide)
        let contentHtml = marked(guide.contentMarkdown);

        // Replace placeholders in template
        let pageHtml = templateSrovnani
            .replace(/{{TITLE}}/g, guide.title)
            .replace(/{{DESCRIPTION}}/g, guide.description)
            .replace(/{{SLUG}}/g, guide.slug)
            .replace(/{{CATEGORY}}/g, guide.category.toUpperCase())
            .replace(/{{CATEGORY_LOWER}}/g, guide.category.toLowerCase())
            .replace(/{{COMPARISON_TABLE_ROWS}}/g, tableRowsHtml)
            .replace(/{{PRODUCT_SUMMARIES}}/g, summariesHtml)
            .replace(/{{CONTENT}}/g, contentHtml)
            .replace(/{{FAQ_ACCORDION}}/g, faqsHtml)
            .replace(/{{FAQ_SCHEMA}}/g, faqSchemaJson);

        const guideDir = path.join(PUBLIC_DIR, 'srovnani', guide.slug);
        ensureDir(guideDir);
        fs.writeFileSync(path.join(guideDir, 'index.html'), pageHtml);
    });
    console.log(`Generated ${guides.length} comparison guide pages in public/srovnani/.`);

    // ==========================================
    // 3. Save Final redirects.json
    // ==========================================
    fs.writeFileSync(
        path.join(PUBLIC_DIR, 'redirects.json'),
        JSON.stringify(redirectMapping, null, 2)
    );
    fs.writeFileSync(
        path.join(__dirname, '../api/redirects.json'),
        JSON.stringify(redirectMapping, null, 2)
    );
    console.log(`Saved public/redirects.json and api/redirects.json with ${Object.keys(redirectMapping).length} rules.`);

    // ==========================================
    // 4. Generate Homepage
    // ==========================================
    // Compiled reviews card grid
    let homeReviewsCardsHtml = articles.map(article => {
        let tagsHtml = `<span class="px-2 py-1 bg-[#2d3449] rounded text-[10px] font-label-caps text-[#bdc8d1]">${article.category}</span>`;
        if (article.rating >= 4.8) {
            tagsHtml += `<span class="px-2 py-1 bg-primary-container/20 rounded text-[10px] font-label-caps text-primary">TOP HODNOCENÍ</span>`;
        }

        return `
        <div class="glass-card rounded-xl overflow-hidden hover-glow transition-all flex flex-col group" data-category="${article.category}">
            <div class="relative h-56 overflow-hidden">
                <img alt="${article.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="${article.image}"/>
                <div class="absolute top-4 right-4 bg-primary-container/90 text-on-primary-container px-3 py-1 rounded-lg font-code-data text-code-data font-bold">${article.rating}/5</div>
                <div class="absolute bottom-4 left-4">
                    <span class="bg-[#131b2e]/80 backdrop-blur-md text-[#dae2fd] px-2 py-1 rounded text-[10px] font-label-caps uppercase tracking-wider border border-outline-variant/30">${article.category}</span>
                </div>
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <h3 class="font-headline-md text-headline-md text-[#dae2fd] mb-3 leading-tight">${article.title}</h3>
                <p class="font-body-md text-body-md text-[#bdc8d1] mb-6 line-clamp-3">${article.description}</p>
                <div class="mt-auto flex items-center justify-between gap-4">
                    <div class="flex gap-2">
                        ${tagsHtml}
                    </div>
                    <a href="/reviews/${article.slug}/" class="text-primary font-label-caps text-label-caps font-bold hover:translate-x-1 transition-transform flex items-center gap-1">
                        PŘEČÍST <span class="material-symbols-outlined text-[14px]">chevron_right</span>
                    </a>
                </div>
            </div>
        </div>
        `;
    }).join('\n');

    // Compiled comparison guides list cards
    let homeGuidesCardsHtml = guides.map(guide => `
    <a href="/srovnani/${guide.slug}/" class="glass-card rounded-2xl p-6 hover-glow transition-all flex items-start gap-4 group">
        <div class="w-12 h-12 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
            <span class="material-symbols-outlined text-2xl">compare_arrows</span>
        </div>
        <div class="flex-grow">
            <span class="text-[10px] text-primary font-bold font-label-caps uppercase tracking-wider">${guide.category}</span>
            <h3 class="font-headline-md text-headline-md text-[#dae2fd] mt-1 group-hover:text-primary transition-colors">${guide.title}</h3>
            <p class="font-body-md text-body-md text-[#bdc8d1] mt-2 line-clamp-2">${guide.description}</p>
        </div>
    </a>
    `).join('\n');

    let homeHtml = templateHome
        .replace(/{{ARTICLES}}/g, homeReviewsCardsHtml)
        .replace(/{{COMPARISON_GUIDES}}/g, homeGuidesCardsHtml);
        
    fs.writeFileSync(path.join(PUBLIC_DIR, 'index.html'), homeHtml);
    console.log("Generated homepage at public/index.html.");

    // ==========================================
    // 4a. Process Static Pages (O nás, Kontakt, etc.)
    // ==========================================
    const staticPages = [];
    if (fs.existsSync(PAGES_DIR)) {
        const pageFiles = fs.readdirSync(PAGES_DIR).filter(file => file.endsWith('.md'));
        pageFiles.forEach(file => {
            const filePath = path.join(PAGES_DIR, file);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const parsed = matter(fileContent);
            const data = parsed.data;

            const p = {
                title: data.title || "Bez názvu",
                slug: data.slug || path.basename(file, '.md'),
                description: data.description || "",
                contentMarkdown: parsed.content
            };

            const contentHtml = marked(p.contentMarkdown);
            let pageHtml = templateStatic
                .replace(/{{TITLE}}/g, p.title)
                .replace(/{{DESCRIPTION}}/g, p.description)
                .replace(/{{SLUG}}/g, p.slug)
                .replace(/{{CONTENT}}/g, contentHtml);

            const pageDir = path.join(PUBLIC_DIR, p.slug);
            ensureDir(pageDir);
            fs.writeFileSync(path.join(pageDir, 'index.html'), pageHtml);
            staticPages.push(p);
            console.log(`Generated static page at public/${p.slug}/index.html`);
        });
    }

    // ==========================================
    // 4b. Process Category Landing Pages
    // ==========================================
    // Dynamically discover all categories used
    const categoriesSet = new Set();
    articles.forEach(a => categoriesSet.add(a.category));
    guides.forEach(g => categoriesSet.add(g.category));

    // Category name translation map for slugs
    function getCategorySlug(cat) {
        const map = {
            "chytrá domácnost": "chytra-domacnost",
            "audio": "audio",
            "gadgets": "gadgets",
            "gadgety": "gadgets"
        };
        return map[cat.toLowerCase()] || cat.toLowerCase().replace(/[^a-z0-9]/g, '-');
    }

    const categories = Array.from(categoriesSet);
    categories.forEach(cat => {
        const catSlug = getCategorySlug(cat);
        const catReviews = articles.filter(a => a.category.toLowerCase() === cat.toLowerCase());
        const catGuides = guides.filter(g => g.category.toLowerCase() === cat.toLowerCase());

        // Compile reviews for this category
        let categoryReviewsHtml = catReviews.map(article => {
            let tagsHtml = `<span class="px-2 py-1 bg-[#2d3449] rounded text-[10px] font-label-caps text-[#bdc8d1]">${article.category}</span>`;
            if (article.rating >= 4.8) {
                tagsHtml += `<span class="px-2 py-1 bg-primary-container/20 rounded text-[10px] font-label-caps text-primary">TOP HODNOCENÍ</span>`;
            }

            return `
            <div class="glass-card rounded-xl overflow-hidden hover-glow transition-all flex flex-col group">
                <div class="relative h-56 overflow-hidden">
                    <img alt="${article.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="${article.image}"/>
                    <div class="absolute top-4 right-4 bg-primary-container/90 text-on-primary-container px-3 py-1 rounded-lg font-code-data text-code-data font-bold">${article.rating}/5</div>
                </div>
                <div class="p-6 flex flex-col flex-grow">
                    <h3 class="font-headline-md text-headline-md text-[#dae2fd] mb-3 leading-tight">${article.title}</h3>
                    <p class="font-body-md text-body-md text-[#bdc8d1] mb-6 line-clamp-3">${article.description}</p>
                    <div class="mt-auto flex items-center justify-between gap-4">
                        <div class="flex gap-2">
                            ${tagsHtml}
                        </div>
                        <a href="/reviews/${article.slug}/" class="text-primary font-label-caps text-label-caps font-bold hover:translate-x-1 transition-transform flex items-center gap-1">
                            PŘEČÍST <span class="material-symbols-outlined text-[14px]">chevron_right</span>
                        </a>
                    </div>
                </div>
            </div>
            `;
        }).join('\n');

        // Compile guides for this category
        let categoryGuidesHtml = catGuides.map(guide => `
        <a href="/srovnani/${guide.slug}/" class="glass-card rounded-2xl p-6 hover-glow transition-all flex items-start gap-4 group">
            <div class="w-12 h-12 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                <span class="material-symbols-outlined text-2xl">compare_arrows</span>
            </div>
            <div class="flex-grow">
                <span class="text-[10px] text-primary font-bold font-label-caps uppercase tracking-wider">${guide.category}</span>
                <h3 class="font-headline-md text-headline-md text-[#dae2fd] mt-1 group-hover:text-primary transition-colors">${guide.title}</h3>
                <p class="font-body-md text-body-md text-[#bdc8d1] mt-2 line-clamp-2">${guide.description}</p>
            </div>
        </a>
        `).join('\n');

        if (!categoryReviewsHtml) {
            categoryReviewsHtml = `<p class="col-span-full text-center text-on-surface-variant italic">V této kategorii zatím nejsou žádné recenze.</p>`;
        }
        if (!categoryGuidesHtml) {
            categoryGuidesHtml = `<p class="col-span-full text-center text-on-surface-variant italic">V této kategorii zatím nejsou žádné srovnávací testy.</p>`;
        }

        let catHtml = templateCategory
            .replace(/{{CATEGORY_NAME}}/g, cat)
            .replace(/{{CATEGORY_SLUG}}/g, catSlug)
            .replace(/{{COMPARISON_GUIDES}}/g, categoryGuidesHtml)
            .replace(/{{REVIEWS}}/g, categoryReviewsHtml);

        const categoryDir = path.join(PUBLIC_DIR, 'category', catSlug);
        ensureDir(categoryDir);
        fs.writeFileSync(path.join(categoryDir, 'index.html'), catHtml);
        console.log(`Generated category landing page at public/category/${catSlug}/index.html`);
    });

    // ==========================================
    // 5. Generate Sitemap XML
    // ==========================================
    const reviewUrlsXml = articles.map(art => `
    <url>
        <loc>https://tech-recenze.cz/reviews/${art.slug}/</loc>
        <lastmod>${art.date.split('T')[0]}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
    </url>`).join('');

    const guideUrlsXml = guides.map(guide => `
    <url>
        <loc>https://tech-recenze.cz/srovnani/${guide.slug}/</loc>
        <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>`).join('');

    const categoryUrlsXml = categories.map(cat => `
    <url>
        <loc>https://tech-recenze.cz/category/${getCategorySlug(cat)}/</loc>
        <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.7</priority>
    </url>`).join('');

    const staticUrlsXml = staticPages.map(p => `
    <url>
        <loc>https://tech-recenze.cz/${p.slug}/</loc>
        <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.5</priority>
    </url>`).join('');

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>https://tech-recenze.cz/</loc>
        <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
        <changefreq>daily</changefreq>
        <priority>1.0</priority>
    </url>${guideUrlsXml}${reviewUrlsXml}${categoryUrlsXml}${staticUrlsXml}
</urlset>`;

    fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml.trim());
    console.log("Generated sitemap.xml.");

    // ==========================================
    // 6. Generate robots.txt
    // ==========================================
    const robotsTxt = `User-agent: *
Allow: /
Disallow: /go/
Disallow: /api/

Sitemap: https://tech-recenze.cz/sitemap.xml`;

    fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt.trim());
    console.log("Generated robots.txt.");

    console.log("SSG compilation completed successfully!");
}

build();
