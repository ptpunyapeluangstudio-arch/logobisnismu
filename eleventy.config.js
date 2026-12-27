import path from "node:path";
import fs from "node:fs";
import Image from "@11ty/eleventy-img";

const IMG_OUT = "./_site/img/";
const IMG_URL = "/img/";

// Ubah path gambar dari CMS (mis. "/assets/uploads/x.jpg") menjadi path file lokal.
function localPath(src) {
  if (!src) return null;
  if (/^https?:\/\//.test(src)) return src;
  const clean = src.replace(/^\/+/, "");
  const p = path.join("src", clean);
  return fs.existsSync(p) ? p : null;
}

async function optimize(src, widths) {
  const file = localPath(src);
  if (!file) return null;
  const isSvg = file.toLowerCase().endsWith(".svg");
  try {
    return await Image(file, {
    widths: isSvg ? ["auto"] : widths,
    formats: isSvg ? ["svg"] : ["webp", "jpeg"],
    svgShortCircuit: true,
    outputDir: IMG_OUT,
    urlPath: IMG_URL,
    cacheOptions: { duration: "1d" },
    });
  } catch (err) {
    // Gambar rusak/tidak didukung tidak boleh menggagalkan build: tampilkan apa adanya.
    console.warn(`[gambar] Gagal memproses ${src}: ${err.message}`);
    return null;
  }
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets/css": "assets/css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "assets/fonts" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img": "assets/img" });
  eleventyConfig.addPassthroughCopy({ "src/assets/uploads": "assets/uploads" });
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/.htaccess");
  eleventyConfig.ignores.add("src/admin/**");
  eleventyConfig.addWatchTarget("src/assets/");

  // <picture> responsif + WebP. Dipakai: {% image src, alt, "sizes", "class", lazy %}
  eleventyConfig.addAsyncShortcode("image", async (src, alt = "", sizes = "100vw", cls = "", lazy = true) => {
    const meta = await optimize(src, [480, 800, 1200]);
    if (!meta) return src ? `<img src="${src}" alt="${alt}" class="${cls}" loading="lazy" decoding="async">` : "";
    return Image.generateHTML(meta, {
      alt,
      sizes,
      class: cls || undefined,
      loading: lazy ? "lazy" : "eager",
      decoding: "async",
    });
  });

  // URL gambar terbesar (untuk lightbox & meta og:image)
  eleventyConfig.addAsyncShortcode("imageUrl", async (src) => {
    const meta = await optimize(src, [1600]);
    if (!meta) return src || "";
    const list = meta.jpeg || meta.svg || meta.webp;
    return list[list.length - 1].url;
  });

  eleventyConfig.addFilter("rupiah", (n) => {
    const num = Number(n);
    if (Number.isNaN(num)) return n;
    return "Rp" + num.toLocaleString("id-ID");
  });

  eleventyConfig.addFilter("tanggal", (d) => {
    const date = new Date(d);
    return date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  });
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));

  // Link WhatsApp dengan pesan otomatis
  eleventyConfig.addFilter("wa", (nomor, pesan = "") => {
    let n = String(nomor || "").replace(/\D/g, "");
    if (n.startsWith("0")) n = "62" + n.slice(1);
    return `https://wa.me/${n}${pesan ? "?text=" + encodeURIComponent(pesan) : ""}`;
  });

  eleventyConfig.addFilter("md", (s) => (s ? mdLib.render(String(s)) : ""));
  eleventyConfig.addFilter("mdInline", (s) => (s ? mdLib.renderInline(String(s)) : ""));
  eleventyConfig.addFilter("namaKategori", (slug, daftar) => ((daftar || []).find((k) => k.slug === slug) || {}).nama || "");
  eleventyConfig.addFilter("jumlahKategori", (karya, slug) => (karya || []).filter((k) => k.data.kategori === slug).length);
  eleventyConfig.addFilter("whereData", (arr, key, val) => (arr || []).filter((x) => x.data[key] === val));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("where", (arr, key, val) => (arr || []).filter((x) => x[key] === val));
  eleventyConfig.addFilter("telIntl", (n = "") => {
    const d = String(n).replace(/\D/g, "");
    return d.startsWith("0") ? "+62" + d.slice(1) : (d ? "+" + d : "");
  });
  eleventyConfig.addFilter("wordcount", (html = "") => String(html).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length);
  eleventyConfig.addFilter("menitBaca", (html = "") => Math.max(1, Math.round(String(html).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200)));
  eleventyConfig.addFilter("excerpt", (s, n = 160) => {
    const t = String(s || "").replace(/<[^>]+>/g, "").replace(/[#*_>\[\]()`]/g, "").replace(/\s+/g, " ").trim();
    return t.length > n ? t.slice(0, n).replace(/\s\S*$/, "") + "…" : t;
  });

  let mdLib;
  eleventyConfig.amendLibrary("md", (lib) => {
    mdLib = lib;
  });

  eleventyConfig.addCollection("layanan", (api) =>
    api.getFilteredByGlob("src/layanan/*.md").sort((a, b) => (a.data.urutan || 99) - (b.data.urutan || 99))
  );
  eleventyConfig.addCollection("portofolio", (api) =>
    api
      .getFilteredByGlob("src/portofolio/karya/*.md")
      .filter((p) => p.data.tampilkan !== false)
      .sort((a, b) => (a.data.urutan || 999) - (b.data.urutan || 999))
  );
  eleventyConfig.addCollection("artikel", (api) =>
    api
      .getFilteredByGlob("src/artikel/*.md")
      .filter((p) => !p.data.draft)
      .sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addGlobalData("build", { versi: Date.now().toString(36), tahun: new Date().getFullYear() });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md"],
  };
}
