export default function sitemap() {
  const base = "https://leilaodos100.vercel.app";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/termos`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/privacidade`, changeFrequency: "monthly", priority: 0.3 },
  ];
}
