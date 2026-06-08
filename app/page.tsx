import Image from "next/image";

const education = [
  {
    title: "某某大学 · 计算机科学与技术",
    meta: "2022 - 2026",
    description:
      "学习数据结构、操作系统、数据库、Web 开发等课程，持续参与课程项目与个人实践。",
  },
  {
    title: "主要方向",
    description: "前端开发、交互设计、软件工程基础。",
  },
];

const projects = [
  {
    title: "个人作品集网站",
    meta: "HTML / CSS / JavaScript",
    points: ["搭建单页面个人展示网站。", "实现响应式布局与简洁深色视觉风格。"],
  },
  {
    title: "课程管理小工具",
    meta: "Web App",
    description:
      "用于记录课程任务、截止日期和项目进度，提升日常学习管理效率。",
  },
];

const contacts = [
  {
    label: "邮箱",
    value: "hello@example.com",
    href: "mailto:hello@example.com",
  },
  {
    label: "GitHub",
    value: "github.com/yourname",
    href: "https://github.com/yourname",
  },
  {
    label: "城市",
    value: "中国 · 你的城市",
  },
];

export default function Home() {
  return (
    <main className="mx-auto min-h-screen w-[min(1040px,calc(100%-32px))] py-8 text-[#e8edf2] md:py-16">
      <header className="grid items-center gap-8 border-b border-[#263241] py-7 md:grid-cols-[1fr_168px] md:py-12 md:pb-10">
        <div>
          <span className="mb-3.5 inline-block text-sm text-[#8fb7ff]">
            个人主页
          </span>
          <h1 className="text-4xl font-bold tracking-normal md:text-6xl lg:text-[68px]">
            你的名字
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#aeb8c5]">
            你好，我是一名关注技术、设计与实践的学习者。这里整理了我的教育经历、项目经历和联系方式。
          </p>
        </div>

        <div className="aspect-square w-[132px] rounded-full border border-[#263241] bg-[#151b24] p-2 shadow-[0_18px_50px_rgba(0,0,0,0.28)] md:w-[168px]">
          <Image
            src="/assets/cat-avatar.svg"
            alt="简约猫咪头像"
            width={320}
            height={320}
            priority
            className="h-full w-full rounded-full object-cover"
          />
        </div>
      </header>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <section className="min-h-[260px] rounded-lg border border-[#263241] bg-[#151b24] p-6 md:p-[26px]">
          <h2 className="mb-4 text-[22px] font-semibold text-[#f7f9fb]">
            教育经历
          </h2>
          {education.map((item) => (
            <article
              key={item.title}
              className="border-[#263241] pt-4 first:pt-0 [&+&]:mt-4 [&+&]:border-t"
            >
              <h3 className="font-semibold text-[#dfe6ee]">{item.title}</h3>
              {item.meta ? (
                <p className="mt-1 text-sm text-[#8793a2]">{item.meta}</p>
              ) : null}
              <p className="mt-2 text-[15px] leading-relaxed text-[#aeb8c5]">
                {item.description}
              </p>
            </article>
          ))}
        </section>

        <section className="min-h-[260px] rounded-lg border border-[#263241] bg-[#151b24] p-6 md:p-[26px]">
          <h2 className="mb-4 text-[22px] font-semibold text-[#f7f9fb]">
            项目经历
          </h2>
          {projects.map((item) => (
            <article
              key={item.title}
              className="border-[#263241] pt-4 first:pt-0 [&+&]:mt-4 [&+&]:border-t"
            >
              <h3 className="font-semibold text-[#dfe6ee]">{item.title}</h3>
              {item.meta ? (
                <p className="mt-1 text-sm text-[#8793a2]">{item.meta}</p>
              ) : null}
              {item.points ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-[#aeb8c5]">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-[15px] leading-relaxed text-[#aeb8c5]">
                  {item.description}
                </p>
              )}
            </article>
          ))}
        </section>

        <section className="min-h-[260px] rounded-lg border border-[#263241] bg-[#151b24] p-6 md:p-[26px]">
          <h2 className="mb-4 text-[22px] font-semibold text-[#f7f9fb]">
            联系方式
          </h2>
          {contacts.map((item) => (
            <article
              key={item.label}
              className="border-[#263241] pt-4 first:pt-0 [&+&]:mt-4 [&+&]:border-t"
            >
              <h3 className="font-semibold text-[#dfe6ee]">{item.label}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#aeb8c5]">
                {item.href ? (
                  <a className="text-[#8fb7ff] hover:underline" href={item.href}>
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </p>
            </article>
          ))}
        </section>
      </div>

      <footer className="mt-8 border-t border-[#263241] pt-5 text-sm text-[#8793a2]">
        © 2026 你的名字. All rights reserved.
      </footer>
    </main>
  );
}
