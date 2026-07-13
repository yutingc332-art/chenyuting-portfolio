const tabLinks = Array.from(document.querySelectorAll("[data-tab]"));
const viewPanels = Array.from(document.querySelectorAll("[data-view]"));

const setActiveView = (viewName) => {
  const safeView = viewPanels.some((panel) => panel.dataset.view === viewName) ? viewName : "resume";

  tabLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.tab === safeView);
  });

  viewPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.view === safeView);
  });
};

if (tabLinks.length && viewPanels.length) {
  const initialView = window.location.hash.replace("#", "") || "resume";
  setActiveView(initialView);

  tabLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const viewName = link.dataset.tab;
      history.replaceState(null, "", `#${viewName}`);
      setActiveView(viewName);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

const copyButton = document.querySelector("#copyPhone");

copyButton?.addEventListener("click", async () => {
  const phone = "18086502089";
  const defaultText = copyButton.dataset.copyDefault || copyButton.textContent;
  const successText = copyButton.dataset.copySuccess || "已复制：18086502089";

  try {
    await navigator.clipboard.writeText(phone);
    copyButton.textContent = successText;
    copyButton.classList.add("is-copied");
  } catch {
    copyButton.textContent = defaultText;
  }

  window.setTimeout(() => {
    copyButton.textContent = defaultText;
    copyButton.classList.remove("is-copied");
  }, 1800);
});

const folderCards = Array.from(document.querySelectorAll(".folder-card"));

folderCards.forEach((card) => {
  const slides = Array.from(card.querySelectorAll(".thumbnail-slide")).slice(0, 3);
  if (slides.length <= 1) return;

  let activeIndex = 0;
  let timer = null;

  const resetSlides = () => {
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === 0);
      slide.classList.remove("is-exiting");
    });
    activeIndex = 0;
  };

  const setSlide = (index) => {
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === activeIndex && slides[nextIndex].classList.contains("is-active")) return;

    const previousSlide = slides[activeIndex];
    previousSlide.classList.remove("is-active");
    previousSlide.classList.add("is-exiting");

    activeIndex = nextIndex;
    slides[activeIndex].classList.remove("is-exiting");
    slides[activeIndex].classList.add("is-active");

    window.setTimeout(() => {
      previousSlide.classList.remove("is-exiting");
    }, 620);
  };

  const startCarousel = () => {
    if (timer) return;
    setSlide((activeIndex + 1) % slides.length);
    timer = window.setInterval(() => {
      setSlide((activeIndex + 1) % slides.length);
    }, 850);
  };

  const stopCarousel = () => {
    window.clearInterval(timer);
    timer = null;
    resetSlides();
  };

  card.addEventListener("mouseenter", startCarousel);
  card.addEventListener("focus", startCarousel);
  card.addEventListener("mouseleave", stopCarousel);
  card.addEventListener("blur", stopCarousel);
});

const projectData = {
  b2b: {
    label: "B端",
    desc: "后台系统、工业软件与复杂业务平台项目。后续可继续补充项目截图、案例链接和过程说明。",
    items: [
      {
        year: "2025",
        title: "大众一汽AMR调度平台",
        summary: "面向工业软件场景的 AMR 调度平台设计，重点关注复杂任务调度、设备状态监控与操作效率。",
        meta: "2025 · B端系统 · 工业软件",
        icon: "AMR",
        href: "./assets/dazhong-faw-amr-dispatch-system.pdf",
      },
      {
        year: "2022",
        title: "智慧交通后台系统",
        summary: "服务智慧城市业务线的交通后台系统设计，强调数据结构、业务流和管理效率。",
        meta: "2022 · 智慧城市 · 后台系统",
        icon: "JT",
        href: "./assets/smart-traffic-management-platform.pdf",
      },
      {
        year: "2026",
        title: "Power Agent智能助手体验优化",
        summary: "围绕 Agent 智能助手产品进行体验升级与交互优化，提升任务执行、信息组织和 AI 工具使用效率。",
        meta: "2026 · Agent · 体验升级 · 交互优化",
        icon: "PA",
        href: "./assets/power-agent-experience-optimization.pdf",
      },
      {
        year: "2024",
        title: "TripBento旅游规划网站",
        summary: "面向海外旅行规划场景的网站 UI/UX 设计，围绕路线规划、内容浏览和决策转化优化整体体验。",
        meta: "2024 · 旅游规划 · 海外网站 · UI/UX设计",
        icon: "TB",
        href: "./assets/tripbento-travel-planning-website.pdf",
      },
      {
        year: "待补充",
        title: "更多 B 端项目",
        summary: "等待补充项目标题、链接、截图和案例详情。",
        meta: "待补充 · 项目文档",
        icon: "+",
      },
    ],
  },
  c2c: {
    label: "C端",
    desc: "小程序、移动端和面向用户的消费级体验设计。",
    items: [
      {
        year: "2024",
        title: "小优顾年健康小程序",
        summary: "面向智慧养老场景的健康服务小程序，连接用户服务流程与后台可视化。",
        meta: "2024 · 智慧养老 · 小程序",
        icon: "XY",
      },
      {
        year: "2025",
        title: "财神卡H5",
        summary: "面向节日互动营销场景的 H5 体验设计，结合 AIGC 视觉生成、Blender 建模和关键交互动效完成整体表达。",
        meta: "2025 · H5设计 · 动效设计 · AIGC应用 · Blender建模",
        icon: "H5",
        files: [
          {
            label: "项目PDF",
            href: "./assets/caishen-card-h5.pdf",
          },
          {
            label: "抽签交互动画",
            href: "./assets/caishen-card-draw-animation.mp4",
          },
          {
            label: "昭请财神交互动画",
            href: "./assets/caishen-card-invite-animation.mp4",
          },
        ],
      },
      {
        year: "2025",
        title: "摩芙AI美容仪移动端",
        summary: "面向智能美容硬件的移动端体验设计，结合 AIGC 能力呈现设备控制、护理方案和用户使用反馈。",
        meta: "2025 · 智能硬件 · AIGC · UI/UX设计",
        icon: "MF",
        href: "./assets/mofu-ai-beauty-device-mobile.pdf",
      },
      {
        year: "2023",
        title: "Iwarm 智能温控服饰移动端",
        summary: "面向智能穿戴设备的移动端体验设计，连接硬件状态、控制和用户场景。",
        meta: "2023 · 智能穿戴 · App",
        icon: "IW",
        href: "./assets/iwarm-smart-temperature-app.pdf",
      },
      {
        year: "2026",
        title: "EPISENSE智能指环APP",
        summary: "面向海外智能穿戴项目的移动端界面设计，当前以项目展示长图作为占位，后续补充完整项目总结。",
        meta: "2026 · 智能穿戴 · App · 海外项目",
        icon: "EP",
        href: "./assets/episense-smart-ring-app.png",
      },
      {
        year: "待补充",
        title: "更多 C 端项目",
        summary: "等待补充项目标题、链接、截图和案例详情。",
        meta: "待补充 · 项目文档",
        icon: "+",
      },
    ],
  },
  screen: {
    label: "多模态大屏",
    desc: "数据可视化、大屏视觉与多场景信息表达设计。",
    items: [
      {
        year: "2022",
        title: "智慧公交站牌大屏",
        summary: "面向智慧公交站牌场景的大屏视觉设计，强化公共交通信息、设备状态与城市出行数据的可读性。",
        meta: "2022 · 3C电子产品 · 智慧城市 · IOT",
        icon: "GJ",
        href: "./assets/smart-bus-stop-screen.pdf",
      },
      {
        year: "2022",
        title: "智慧酒店大屏",
        summary: "围绕酒店运营与空间管理的信息展示大屏。",
        meta: "2022 · 智慧酒店 · 数据大屏",
        icon: "JD",
      },
      {
        year: "2024",
        title: "智慧养老后台可视化大屏",
        summary: "服务健康养老业务的后台可视化大屏，呈现核心健康与服务数据。",
        meta: "2024 · 智慧养老 · 可视化",
        icon: "YL",
      },
      {
        year: "2024",
        title: "无人机遥控终端",
        summary: "面向无人机终端场景的多模态界面设计，关注实时控制和状态反馈。",
        meta: "2024 · 智能硬件 · 终端界面",
        icon: "UAV",
      },
      {
        year: "待补充",
        title: "更多大屏项目",
        summary: "等待补充项目标题、链接、截图和案例详情。",
        meta: "待补充 · 项目文档",
        icon: "+",
      },
    ],
  },
  aigc: {
    label: "AIGC",
    desc: "AI 产品、AIGC 工具与智能体验相关设计。",
    items: [
      {
        year: "2025",
        title: "AIGC助力软件产品素材设计",
        summary: "使用 AIGC 工具辅助软件产品素材生成、活动运营视觉探索与设计效率提升。",
        meta: "2025 · AIGC · 产品素材 · 活动运营",
        icon: "AG",
        href: "./assets/aigc-software-product-material-design.pdf",
      },
      {
        year: "2024",
        title: "AIGC 助力电商海报设计",
        summary: "结合 AI 生成能力完成电商海报视觉探索和物料延展。",
        meta: "2024 · AIGC · 电商视觉",
        icon: "EC",
      },
      {
        year: "2024",
        title: "VIXORA.AI 官网",
        summary: "AI 产品官网视觉与页面体验设计。",
        meta: "2024 · AI产品 · 官网",
        icon: "VX",
      },
      {
        year: "待补充",
        title: "更多 AIGC 项目",
        summary: "等待补充项目标题、链接、截图和案例详情。",
        meta: "待补充 · 项目文档",
        icon: "+",
      },
    ],
  },
  graphic: {
    label: "平面设计",
    desc: "品牌视觉、运营物料、产品手册和说明书等视觉延展。",
    items: [
      {
        title: "企业画册与说明书",
        summary: "围绕企业品牌、产品宣传和交付资料输出画册、说明书、折页及包装盒等平面视觉设计。",
        meta: "产品宣传手册 · 企业画册 · 折页 · 包装盒设计",
        icon: "BR",
        href: "./assets/graphic-design-brochure-manual.pdf",
      },
      {
        title: "活动运营",
        summary: "支持业务活动运营场景的 H5 长图、活动页和传播视觉设计，强化活动信息传达与转化氛围。",
        meta: "活动运营 · H5长图",
        icon: "OP",
        href: "./assets/graphic-design-campaign-operation.pdf",
      },
      {
        year: "待补充",
        title: "更多平面设计项目",
        summary: "等待补充项目标题、链接、截图和案例详情。",
        meta: "待补充 · 项目文档",
        icon: "+",
      },
    ],
  },
  motion: {
    label: "动效设计",
    desc: "交互动效、产品动效、视频剪辑和动态视觉表达。",
    items: [
      {
        year: "长期",
        title: "产品交互动效",
        summary: "为界面反馈、状态变化和展示场景设计轻量动效。",
        meta: "长期 · 交互动效 · 产品体验",
        icon: "MT",
      },
      {
        year: "长期",
        title: "视频剪辑与动态物料",
        summary: "支持产品宣传、运营传播和内容输出的视频剪辑需求。",
        meta: "长期 · 视频剪辑 · 动态物料",
        icon: "VD",
      },
      {
        year: "待补充",
        title: "更多动效项目",
        summary: "等待补充项目标题、链接、截图和案例详情。",
        meta: "待补充 · 项目文档",
        icon: "+",
      },
    ],
  },
};

const normalizeProjectItem = (item) => {
  if (!Array.isArray(item)) return item;
  const [year, title, summary] = item;
  return {
    year,
    title,
    summary,
    meta: year,
    icon: title.slice(0, 2),
  };
};

const sortProjectItemsByYear = (items) =>
  [...items].sort((a, b) => {
    const itemA = normalizeProjectItem(a);
    const itemB = normalizeProjectItem(b);
    const yearA = Number.parseInt(itemA.year, 10);
    const yearB = Number.parseInt(itemB.year, 10);
    const safeYearA = Number.isNaN(yearA) ? -Infinity : yearA;
    const safeYearB = Number.isNaN(yearB) ? -Infinity : yearB;
    return safeYearB - safeYearA;
  });

const renderProjectFiles = (files) => {
  if (!Array.isArray(files) || !files.length) return "";

  return `
    <span class="project-files" aria-label="项目文件">
      ${files
        .map(
          (file) => `
            <a class="project-file-link" href="${file.href}" target="_blank" rel="noopener">${file.label}</a>
          `,
        )
        .join("")}
    </span>
  `;
};

const renderProjectItems = (items) =>
  sortProjectItemsByYear(items)
    .map((rawItem, index) => {
      const item = normalizeProjectItem(rawItem);
      const hasFiles = Array.isArray(item.files) && item.files.length > 0;
      const hasWork = Boolean(item.href || hasFiles);
      const tag = item.href && !hasFiles ? "a" : "article";
      const linkAttrs = item.href && !hasFiles ? `href="${item.href}" target="_blank" rel="noopener"` : hasWork ? "" : `aria-disabled="true"`;
      const cardClass = `project-item${hasWork ? " is-linked" : " is-disabled"}${hasFiles ? " has-files" : ""}${hasWork && index === 0 ? " is-featured" : ""}`;
      const projectAction = hasWork ? (hasFiles ? "查看" : "→") : "待上传";

      return `
        <${tag} class="${cardClass}" ${linkAttrs}>
          <span class="project-icon" aria-hidden="true">${item.icon || item.year}</span>
          <span class="project-copy">
            <strong>${item.title}</strong>
            <span>${item.summary}</span>
            <em>${item.meta || item.year}</em>
            ${renderProjectFiles(item.files)}
          </span>
          <span class="project-arrow" aria-hidden="true">${projectAction}</span>
        </${tag}>
      `;
    })
    .join("");

const projectBrowser = document.querySelector("#projectTypes");
const inlineProjectPanel = document.querySelector("#inlineProjectPanel");
const inlineProjectTabs = document.querySelector("#inlineProjectTabs");
const inlineProjectTitle = document.querySelector("#inlineProjectTitle");
const inlineProjectDesc = document.querySelector("#inlineProjectDesc");
const inlineProjectList = document.querySelector("#inlineProjectList");
const backToFolders = document.querySelector("#backToFolders");

const setInlineProjectType = (type) => {
  const data = projectData[type] || projectData.b2b;

  if (inlineProjectTitle) inlineProjectTitle.textContent = data.label;
  if (inlineProjectDesc) inlineProjectDesc.textContent = data.desc;
  if (inlineProjectList) inlineProjectList.innerHTML = renderProjectItems(data.items);

  folderCards.forEach((card) => {
    const isSelected = card.dataset.projectType === type;
    card.classList.toggle("is-selected", isSelected);
    card.setAttribute("aria-expanded", String(isSelected));
  });

  inlineProjectTabs?.querySelectorAll(".project-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.projectType === type);
  });
};

if (projectBrowser && inlineProjectPanel && inlineProjectTabs && inlineProjectList) {
  inlineProjectTabs.innerHTML = Object.entries(projectData)
    .map(
      ([type, data]) => `
        <button class="project-tab" type="button" data-project-type="${type}">${data.label}</button>
      `,
    )
    .join("");

  folderCards.forEach((card) => {
    card.addEventListener("click", () => {
      const type = card.dataset.projectType;
      if (!type) return;

      inlineProjectPanel.hidden = false;
      projectBrowser.classList.add("is-open");
      setInlineProjectType(type);
      inlineProjectPanel.focus({ preventScroll: true });
    });
  });

  inlineProjectTabs.addEventListener("click", (event) => {
    const tab = event.target instanceof Element ? event.target.closest("[data-project-type]") : null;
    if (!tab) return;
    setInlineProjectType(tab.dataset.projectType);
  });

  backToFolders?.addEventListener("click", () => {
    projectBrowser.classList.remove("is-open");
    inlineProjectPanel.hidden = true;
    folderCards.forEach((card) => {
      card.classList.remove("is-selected");
      card.setAttribute("aria-expanded", "false");
    });
  });
}

const projectList = document.querySelector("#projectList");

if (projectList) {
  const params = new URLSearchParams(window.location.search);
  const type = params.get("type") || "b2b";
  const data = projectData[type] || projectData.b2b;
  const title = document.querySelector("#projectTitle");
  const desc = document.querySelector("#projectDesc");

  if (title) title.textContent = data.label;
  if (desc) desc.textContent = data.desc;

  projectList.innerHTML = renderProjectItems(data.items);
}
