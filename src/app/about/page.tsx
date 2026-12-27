import Image from "next/image";

const links = [
  {
    name: "GitHub",
    url: "https://github.com/Yunomipixel699",
    image: "/images/github_square.png",
  },
  {
    name: "X",
    url: "https://x.com/Yunomi_pixel",
    image: "/images/X.png",
  },
  {
    name: "Pixiv",
    url: "http://pixiv.net/users/109740251",
    image: "/images/pixiv.png",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6">

      <section className="overflow-hidden rounded-lg border border-slate-400">

        <div className="space-y-4 p-4">
          <div className="flex items-center gap-4">
            <Image
              src="/images/avatar.png"
              alt="プロフィールアイコン"
              width={96}
              height={96}
              className="rounded-full object-cover"
            />

            <div>
              <h2 className="text-xl font-bold">
                Yunomi
              </h2>
              <p className="text-sm text-slate-500">
                Programming / Pixelart
              </p>
            </div>
          </div>

          <p className="leading-relaxed">
            School: 大阪公立大学工業高等専門学校 知能情報コース<br />
            Hobby: Videogame, Pixelart, TRPG<br />
            Affiliation: <a
          href="https://mikuit.net/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          MikuIT
        </a>
          </p>

          <p className="leading-relaxed">
            プログラミングとドット絵を嗜むYunomi_pixelです！<br />
            プログラミングやドット絵に関する，ちょっと役立つ情報や面白い小話などを中心に，様々な記事を発信していきたいです！
          </p>
        </div>
      </section>

  <section className="space-y-3">
    <h2 className="text-xl font-bold">Contact</h2>

    <div className="grid grid-cols-3 gap-3">
      {links.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-2
                    rounded-lg border border-slate-400 p-3
                    transition hover:bg-slate-100"
        >
          <Image
            src={link.image}
            alt={link.name}
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
          />

          <span className="text-sm font-medium">
            {link.name}
          </span>
        </a>
      ))}
    </div>
  </section>
    </main>
  );
}