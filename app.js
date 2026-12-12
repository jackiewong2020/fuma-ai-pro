/* ==========================================================================
   FUMA AI F1 PRO — Flagship Sapphire Edition Runtime (Craft Polish v3)
   Zero dependencies · 100% Bilingual EN/ZH · Vector Engineering Blueprint SVG
   Uncropped 9:16 Cinema Chapters · 3-Way Comparison Matrix · ROI Calculator
   ========================================================================== */

(() => {
  const state = {
    lang: "en",
    theme: "dark",
    demoMode: "receptionist",
    hwTab: "finishes",
    color: "trio",
    pricingRegion: "global",
    roiMode: "calls",
    activeVideo: "flagship",
    simSteps: [0, 0, 0, 0, 0],
    simPaused: [false, false, false, false, false],
  };

  /* ------------------------------------------------------------------------
     1. Complete Bilingual Dictionary (100% EN / 中文 parity)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      langLabel: "English",
      nav_demo: "Live Demo",
      nav_highlights: "Highlights",
      nav_hardware: "Hardware",
      nav_tech: "Technologies",
      nav_proof: "Field Proof",
      nav_pricing: "Pricing",
      nav_cta: "Try 30s AI Call",
      hero_line1: "The Commercial AI Phone",
      hero_line2: "One Dedicated Device Running Your Calls, Content & Sales 24/7",
      hero_sub: "<strong>Physical AI Push-to-Talk. 24/7 Missed-Call Receptionist. Native Anti-Ban Matrix.</strong> Built into a purpose-built desk smartphone with <strong>$0 monthly SaaS rent</strong>.",
      hero_cta_primary: "Test 30s Live AI Call",
      hero_cta_secondary: "Order F1 PRO · $599",
      trust_1: "Verified Retail Pickup",
      trust_2: "Voice Latency",
      trust_3: "Physical AI Hardware",
      trust_4: "Platform SaaS Rent",
      mode_receptionist: "24/7 AI Receptionist",
      mode_callback: "60s Lead Callback",
      mode_content: "TikTok & RedNote Studio",
      mode_matrix: "Anti-Ban Fleet Matrix",
      mode_aikey: "Side Physical AI Key",
      demo_hw_bar: "Dual-SIM 4G LTE · Real Baseband",
      demo_live_badge: "Voice Engine · 480ms",
      demo_search: "Active FUMA Agents",
      thread_1_name: "Front Desk AI",
      thread_1_sub: "Booked $480 implant consult",
      thread_2_name: "Speed-to-Lead",
      thread_2_sub: "Opt-in Meta form called in 18s",
      thread_3_name: "Content Studio",
      thread_3_sub: "3 Reels & RedNote posts queued",
      thread_4_name: "Matrix Fleet",
      thread_4_sub: "Dual-SIM real baseband · 0 bans",
      thread_5_name: "Push-to-Talk Key",
      thread_5_sub: "Hold side key to brief FUMA",
      thread_now: "Live",
      demo_play_btn: "Replay flow",
      ptt_btn_label: "Press Side AI Key (Demo)",
      dock_caption: "Dedicated desk hardware. Never touches your personal iPhone or SIM.",
      hl_title: "Product Highlights",
      hl_sub: "One dedicated commercial phone replaces fragmented voice SaaS stacks, shadowbanned cloud phones, and unreturned after-hours calls—without monthly platform rent.",
      hw_title: 'Engineered as a <span class="accent-text">Commercial Appliance</span> for Your Front Desk',
      hw_sub: "Inspired by commercial POS reliability—not fragile consumer AI gadgets. Wide 16:10 canvas, real dual-SIM 4G silicon, and a dedicated tactile side AI key.",
      hw_tab_finishes: "3 Executive Finishes",
      hw_tab_display: '6.38" 16:10 Wide Screen',
      hw_tab_aikey: "Independent Side AI Key",
      hw_tab_power: "50MP + 4600mAh Endurance",
      hw_tab_specs: "Full Specs & Blueprint",
      color_trio: "All 3 Trio · Studio",
      color_obsidian: "Obsidian",
      color_ivory: "Ivory",
      color_crimson: "Crimson",
      tech_title: 'Key <span class="accent-text">Technologies</span>',
      tech_sub: "Hardware baseband isolation meets sub-second multilingual voice AI, compliance guardrails, and native CRM handoff.",
      arch_rail_label: "Dedicated Desk Terminal",
      arch_n1_title: "Voice & Trigger Perception",
      arch_c1: "Side AI Push-to-Talk",
      arch_c2: "Missed-Call Forward",
      arch_c3: "60s Web Opt-In",
      arch_c4: "Barge-In <800ms",
      arch_n2_title: "Compliance & Memory Guard",
      arch_c5: "EU AI Act Art. 50",
      arch_c6: "AWS SG / US Nodes",
      arch_c7: "1-Word STOP Guard",
      arch_brain_title: "FUMA Commercial Agent Brain",
      arch_brain_sub: "Routes every inbound call, WhatsApp inquiry, and daily video script across specialized commercial agents—zero code, zero dashboard fatigue.",
      arch_a1: "AI Receptionist",
      arch_a1_s: "24/7 Inbound & Book",
      arch_a2: "Content Studio",
      arch_a2_s: "TikTok · IG · RedNote",
      arch_a3: "WhatsApp Closer",
      arch_a3_s: "Instant Follow-Up",
      arch_a4: "Sales Coach",
      arch_a4_s: "Intern → Top Closer",
      arch_loop: "Continuous Self-Improving Playbook Loop · Webhook Sync to WhatsApp / GoHighLevel / HubSpot",
      bm_1_a: "FUMA F1 PRO",
      bm_1_b: "$0 / mo SaaS",
      bm_1_c: "Voice SaaS + CRM Stack",
      bm_1_d: "$497–$1.5k/mo",
      bm_2_a: "AI Disclosure Toggle",
      bm_2_on: "ENABLED",
      bm_2_b: "Opt-In Consent Log",
      bm_2_ver: "VERIFIED",
      bm_2_c: "Cloud Region",
      bm_3_a: "Dual-SIM 4G LTE",
      bm_3_b: "Real Physical Sensors",
      bm_3_c: "Zhuoyi Multi-Open",
      bm_3_d: "0% Emulator Risk",
      bm_4_a: "Step 1 · Wi-Fi or SIM",
      bm_4_t1: "2 min",
      bm_4_b: "Step 2 · Call Forward",
      bm_4_t2: "3 min",
      bm_4_c: "Step 3 · Pick Playbook",
      bm_4_t3: "Live",
      bm_5_a: "WhatsApp Push",
      bm_6_a: "Real Store Pickup Rate",
      bm_6_b: "Cost per Qualified Lead",
      bm_6_c: "~$0.67 / ¥5",
      bento_1_t: "Zero Monthly SaaS Rent",
      bento_1_d: "Own your AI sales hardware outright with 20,000–35,000 credits pre-loaded. Top up only when you scale—saving up to 70% in Year 1.",
      bento_2_t: "Compliance-First by Design",
      bento_2_d: "Built for inbound missed-call recovery and 60-second opt-in web callbacks. Respects TCPA, PDPA, DNC, and EU AI Act Art. 50 transparency rules.",
      bento_3_t: "Real Silicon Anti-Ban Shield",
      bento_3_d: "True physical baseband and hardware sensors eliminate 2026 cloud-phone virtual-environment shadowbans on TikTok, Instagram, and WhatsApp.",
      bento_4_t: "10-Minute Zero-Code Launch",
      bento_4_d: "Keep your existing business number. Simply forward unanswered calls over Wi-Fi or insert a local SIM—works globally including US T-Mobile & cloud lines.",
      bento_5_t: "Agency & CRM Ready Handoff",
      bento_5_d: "For SMMA & AI agencies: place a physical AI terminal on your client's desk to crush 90-day SaaS churn, while pushing hot leads straight into GHL.",
      bento_6_t: "Turns an Intern into a Closer",
      bento_6_d: "Verified in live retail operations: 2 ordinary clerks generated 1,459 calls, 654 pickups, and 21 qualified leads on ~$14 of credits.",
      proof_title: 'Verified Field Proof. <span class="accent-text">Zero SaaS Bloat.</span>',
      proof_sub: "Audited numbers from a live Shenzhen flagship storefront—plus an honest side-by-side comparison against monthly voice SaaS stacks and virtual cloud phones.",
      proof_badge: "LIVE STORE AUDIT · DEC 7, 2026",
      proof_store_title: "Shenzhen OCT Harbour Flagship Store",
      proof_store_sub: "Operated by 2 regular front-desk staff (Bo Xue & Huang Shiyi) running daily RedNote/Douyin posts and 3–5km local outreach.",
      pk_1: "Calls Completed",
      pk_2: "Pickup Rate (654)",
      pk_3: "AI-Qualified Hot Leads",
      pk_4: "Total Credit Spend (~¥98)",
      proof_quote_text: '“Every business owner needs a sales agent like this—through real-time AI sales coaching, it turns an ordinary intern into a top-performing closer.”',
      proof_quote_author: "— Jiawei · Verified Enterprise Buyer · Dec 4, 2026",
      cmp_title: "Why Merchants Switch to Dedicated Hardware",
      cmp_sub: "Full Year-1 ownership economics compared head-to-head.",
      cmp_col_metric: "Criteria",
      cmp_col_fuma: "FUMA F1 PRO",
      cmp_col_saas: "Voice SaaS",
      cmp_col_cloud: "Cloud Phones",
      map_title: '<span class="accent-text">Global Footprint</span> Built for Local Merchants &amp; Agencies',
      map_sub: "Shipping directly from Shenzhen with multilingual voice packs and regional compliance playbooks across Southeast Asia, North America, Europe, and Australia.",
      pin_la: "Los Angeles · Inbound AI Live",
      pin_ldn: "London · GHL Agency Node",
      pin_sz: "Shenzhen · 44.83% Verified Pilot",
      pin_sg: "KL & Singapore · WhatsApp AI Hub",
      pin_syd: "Sydney · Bilingual Desk Active",
      w1_lbl: "WAVE 1 · READY NOW",
      w1_t: "Southeast Asia & Cross-Border Fleets",
      w1_d: "Instant English/Mandarin/Malay WhatsApp & TikTok Shop matrix growth across Malaysia, Singapore, Australia, and global e-commerce teams.",
      w2_lbl: "WAVE 2 · LOCALIZED",
      w2_t: "High-Volume Local Service Storefronts",
      w2_d: "Clinics, medspas, restaurants, auto shops, and real estate desks converting 100% of missed after-hours calls into booked appointments.",
      w3_lbl: "WAVE 3 · B2B2B SCALE",
      w3_t: "North America & UK AI Agencies",
      w3_d: "Turnkey hardware-in-a-box for GoHighLevel & SMMA agencies: $420 wholesale + 30% lifetime recurring credit revenue share.",
      film_title: 'See <span class="accent-text">FUMA F1 PRO</span> in Real Action',
      film_sub: "Watch the uncropped vertical 1080p commercial film or jump straight into raw multi-device field footage.",
      vid_flagship: "Official Commercial Film (Narrated)",
      vid_flagship_desc: "Complete hardware walkthrough, side physical AI key trigger, and 24/7 commercial workflow.",
      vid_matrix: "Raw Multi-Device Field Footage",
      vid_matrix_desc: "Unedited multi-unit live operation demonstrating physical matrix stability and automated publishing.",
      film_ch_head: "Jump to Highlight Moments",
      ch_1: "Physical Hardware & Side AI Key",
      ch_2: "24/7 AI Receptionist & Call Recovery",
      ch_3: "Content Studio & Native Multi-Open",
      ch_4: "One-Time Hardware Ownership Math",
      film_caption: "Want to hear the voice latency yourself? Request a live 30-second test call from a real FUMA F1 PRO unit directly to your phone.",
      film_cta: "Book a 15-Min Live Demo →",
      price_title: 'Own Your AI Phone. Pay <span class="accent-text">Zero Monthly Rent.</span>',
      price_sub: "Calculate your exact first-year payback below—then pick your hardware tier with pre-loaded credits and zero subscription traps.",
      roi_title: "Interactive Payback & Savings Calculator",
      roi_tab_calls: "Missed-Call Recovery",
      roi_tab_fleet: "Cloud-Phone Fleet Math",
      roi_l1: "Missed customer calls per week",
      roi_l2: "Average customer order value",
      roi_l3: "Active TikTok / IG / WhatsApp devices",
      roi_l4: "Current cloud phone + proxy cost / device / mo",
      reg_global: "Global Direct & Agency (USD $)",
      reg_china: "China Mainland (CNY ¥)",
      unbox_badge: "HARDWARE-IN-A-BOX · FOR AGENCIES",
      unbox_title: "Hand Your Clients Physical AI Hardware They Never Cancel",
      unbox_desc: "Stop losing retainers when local businesses forget to log into GoHighLevel. Place a boxed FUMA F1 PRO on their front desk—you earn $420 wholesale margin upfront plus 30% lifetime credit revenue share.",
      unbox_cta: "Request $450 Refundable Demo Unit →",
      final_h2: 'Your 24/7 AI sales team is <span class="accent-text">one press away.</span>',
      final_sub: "Stop losing leads to unanswered calls and overpriced SaaS subscriptions. Put FUMA F1 PRO on your desk and hear it close its first lead today.",
      final_cta1: "Test 30s Live AI Call",
      final_cta2: "Apply as Agency Partner",
      final_meta: "30-Day Satisfaction Guarantee · 1-Year Express Replacement · Direct Business Line: 171 3200 0011",
      footer_desc: "Dedicated commercial AI desk & growth smartphone engineered by Tianxin Technology (Shanghai). Built for local merchants, cross-border fleets, and AI agencies worldwide.",
      ft_c1: "Product",
      ft_c2: "Solutions",
      ft_c3: "Compliance",
      ft_c4: "Contact",
      ft_s1: "24/7 Missed-Call Reception",
      ft_s2: "Cross-Border TikTok Matrix",
      ft_s3: "SMMA & GHL Agencies",
      ft_s4: "Verified Retail Case",
      ft_p1: "TCPA & Opt-In Guard",
      ft_p2: "PDPA / DNC Ready",
      ft_p3: "EU AI Act Art. 50",
      ft_p4: "AWS Overseas Data Nodes",
      ft_hotline: "Hotline: 171 3200 0011",
      ft_demo: "Request 30s AI Call",
      ft_agency: "Agency Wholesale ($420)",
      footer_copy: "© 2026 Tianxin Technology (Shanghai) Co., Ltd. · FUMA AI F1 PRO. All rights reserved.",
      footer_note: "Dedicated Commercial Hardware · Zero Monthly SaaS Rent",
      modal_title_call: "Experience a 30-Second Live FUMA AI Call",
      modal_sub_call: "Pick your industry & language. Our advisor will trigger a real FUMA F1 PRO test call or WhatsApp video walkthrough within minutes.",
      modal_title_agency: "Apply for FUMA Agency Partner Program",
      modal_sub_agency: "Get $420 wholesale (MOQ 10), a $450 refundable demo unit, and 30% lifetime recurring credit commission.",
      form_industry: "Your Business / Industry",
      form_lang: "Preferred AI Demo Language",
      form_contact: "WhatsApp / Phone Number or Email",
      form_placeholder: "+60 / +65 / +1 / WhatsApp or Email",
      form_submit: "Trigger My 30s Live Demo →",
      form_ok_title: "Demo Request Queued!",
      form_hotline_box: "Direct Hotline / WeChat: <strong>171 3200 0011</strong>",
      btn_copy_hotline: "Copy 171 3200 0011",
      btn_copied: "Copied ✓",
      btn_open_wa: "Open WhatsApp Brief →",
    },
    zh: {
      langLabel: "中文",
      nav_demo: "实时演示",
      nav_highlights: "核心亮点",
      nav_hardware: "硬件工艺",
      nav_tech: "底层技术",
      nav_proof: "实测战报",
      nav_pricing: "价格方案",
      nav_cta: "体验 30 秒 AI 通话",
      hero_line1: "专职商业 AI 增长手机",
      hero_line2: "一台独立终端，24 小时统筹你的接单、短视频与线索成交",
      hero_sub: "<strong>侧边独立物理 AI 键按住直说。24/7 漏接来电自动接听。真机防封多开矩阵。</strong> 一次买断实体商业专机，<strong>$0 月度 SaaS 订阅费</strong>。",
      hero_cta_primary: "预约 30 秒 AI 现场测试",
      hero_cta_secondary: "选购 F1 PRO · ¥3,980 起",
      trust_1: "深圳实测接通率",
      trust_2: "拟人语音响应",
      trust_3: "实体宽屏商业专机",
      trust_4: "月度 SaaS 平台租费",
      mode_receptionist: "24/7 漏接 AI 前台",
      mode_callback: "60 秒表单回访",
      mode_content: "抖音 / 小红书 / TikTok 内容",
      mode_matrix: "真机防封矩阵",
      mode_aikey: "物理 AI 按键直控",
      demo_hw_bar: "双卡 4G 全网通 · 真实物理基带",
      demo_live_badge: "语音引擎 · 480ms",
      demo_search: "运行中的福马 AI 智能体",
      thread_1_name: "门店 AI 前台",
      thread_1_sub: "已预约 ¥3,200 口腔种植初诊",
      thread_2_name: "60 秒极速回访",
      thread_2_sub: "广告留资后 18 秒自动接通初筛",
      thread_3_name: "内容增长工作室",
      thread_3_sub: "今日 3 条小红书/TikTok 已排期",
      thread_4_name: "真机多开矩阵",
      thread_4_sub: "物理双卡基带 · 零虚拟环境封号",
      thread_5_name: "侧边物理 AI 键",
      thread_5_sub: "按住实体键直接下达经营指令",
      thread_now: "在线",
      demo_play_btn: "重播流程",
      ptt_btn_label: "按住侧边物理 AI 键（交互体验）",
      dock_caption: "放在门店前台/办公桌上的专职业务机，彻底隔离您的私人主力手机。",
      hl_title: "五大核心增长能力",
      hl_sub: "一台福马 F1 PRO 商业专机，替代昂贵的云语音月租、易封号的云手机与无人值守的漏接电话，一次拥有、零月租绑架。",
      hw_title: '按<span class="accent-text">商业基础设施</span>标准打造，为高频成交桌面而生',
      hw_sub: "绝非昙花一现的消费级 AI 玩具。6.38 英寸 16:10 商务宽屏、双卡 4G 物理真机基带与一按直达的侧边独立物理 AI 键。",
      hw_tab_finishes: "三款商务配色",
      hw_tab_display: '6.38" 16:10 宽屏',
      hw_tab_aikey: "侧边独立物理 AI 键",
      hw_tab_power: "50MP 影像 + 4600mAh",
      hw_tab_specs: "完整参数与尺寸蓝图",
      color_trio: "三色棚拍全景",
      color_obsidian: "岩黑 · Obsidian",
      color_ivory: "鎏白 · Ivory",
      color_crimson: "嫣红 · Crimson",
      tech_title: '底层<span class="accent-text">硬核架构</span>与合规底座',
      tech_sub: "物理真机防关联、亚秒级多语种语音对话、海内外法规合规护栏与 CRM 一键推送深度融合。",
      arch_rail_label: "桌面专职商业终端",
      arch_n1_title: "全渠道触发与语音感知",
      arch_c1: "侧边物理 AI 键直说",
      arch_c2: "无人接听自动呼转",
      arch_c3: "表单授权 60 秒回访",
      arch_c4: "<800ms 随时打断",
      arch_n2_title: "全球合规与记忆隔离护栏",
      arch_c5: "欧盟 AI 法案第 50 条",
      arch_c6: "AWS 新加坡 / 美国节点",
      arch_c7: "一键退订黑名单",
      arch_brain_title: "FUMA 商业智能体总控大脑",
      arch_brain_sub: "自动编排每一通入站来电、WhatsApp/私域询盘与每日短视频脚本——零代码配置，告别复杂软件后台。",
      arch_a1: "AI 24/7 前台",
      arch_a1_s: "秒接来电与预约",
      arch_a2: "内容工厂",
      arch_a2_s: "小红书·抖音·TikTok",
      arch_a3: "私域跟单员",
      arch_a3_s: "WhatsApp/企微秒回",
      arch_a4: "金牌销冠教练",
      arch_a4_s: "把实习生打造成销冠",
      arch_loop: "持续自进化行业话术闭环 · 支持 Webhook 推送至 WhatsApp / GoHighLevel / HubSpot",
      bm_1_a: "福马 F1 PRO",
      bm_1_b: "¥0 / 月租",
      bm_1_c: "海外语音 SaaS + CRM",
      bm_1_d: "$497–$1.5k/月",
      bm_2_a: "AI 身份开场告知开关",
      bm_2_on: "已开启",
      bm_2_b: "表单授权时间戳留痕",
      bm_2_ver: "已校验",
      bm_2_c: "海外数据落库节点",
      bm_3_a: "双卡 4G 物理基带",
      bm_3_b: "真实硬件传感器",
      bm_3_c: "卓易 OS 原生多开",
      bm_3_d: "0% 虚拟机风控",
      bm_4_a: "步骤 1 · 连 Wi-Fi 或插卡",
      bm_4_t1: "2 分钟",
      bm_4_b: "步骤 2 · 开启无人呼转",
      bm_4_t2: "3 分钟",
      bm_4_c: "步骤 3 · 选行业话术包",
      bm_4_t3: "上线",
      bm_5_a: "微信 / WhatsApp 推送",
      bm_6_a: "深圳门店实测接通率",
      bm_6_b: "单高意向线索积分成本",
      bm_6_c: "约 ¥5 / $0.67",
      bento_1_t: "告别无底洞 SaaS 月租",
      bento_1_d: "硬件一次买断并预装 2 万–3.5 万 AI 积分，用多少充多少（国内 ¥0.15/分钟，海外约 $0.02/分钟），首年比欧美云语音省 70%。",
      bento_2_t: "合规优先的出海架构",
      bento_2_d: "海外版专注漏接来电接待与授权表单 60 秒回访，内置 AI 身份告知开关、一键退订与 AWS 海外节点，严守 TCPA/PDPA/EU AI Act。",
      bento_3_t: "真实物理基带抗封护盾",
      bento_3_d: "实体双卡 4G 芯片与真实硬件传感器，彻底规避 2026 年 TikTok/IG/WhatsApp 对云手机 ARM 虚拟环境的 0 播放封禁。",
      bento_4_t: "10 分钟零代码极速上线",
      bento_4_d: "无需更换门店原有手机号，设置无人接听呼叫转移或插卡即用；支持全球 4G 及美国 T-Mobile / Wi-Fi 商务呼转方案。",
      bento_5_t: "代理商与 CRM 生态互联",
      bento_5_d: "面向海外 SMMA/GHL 代理商提供看得见的实体前台终端，彻底解决纯软件 90 天高退订痛点，线索自动回传现有 CRM。",
      bento_6_t: "把实习生打造成金牌销售",
      bento_6_d: "深圳欢乐海岸「机遇时空」2026.12.7 真实门店实测：2 名普通店员跑出 1,459 通外呼、44.83% 接通率、21 个高意向线索，仅耗约 ¥98。",
      proof_title: '真实门店战报，<span class="accent-text">告别软件月租陷阱</span>',
      proof_sub: "来自深圳欢乐海岸实测门店的一手审计数据，并与海外月租 SaaS 语音系统、云手机方案做透明横向对比。",
      proof_badge: "深圳实测战报 · 2026.12.7",
      proof_store_title: "机遇时空 · 深圳欢乐海岸旗舰店",
      proof_store_sub: "由门店 2 名普通员工（薄学、黄诗怡）独立操作，同步跑通小红书、抖音发布及周边 3–5 公里客群外呼。",
      pk_1: "总呼叫通数",
      pk_2: "实测接通率 (654通)",
      pk_3: "AI 初筛高意向线索",
      pk_4: "全部积分耗费 (~¥98)",
      proof_quote_text: "“这产品太棒了！很多老板都需要，通过智能体的销售提示分析模式，直接把一个实习生打造成金牌销售。”",
      proof_quote_author: "—— 嘉伟先生 · 企业主真实好评 · 2026.12.4",
      cmp_title: "为什么实体老板和跨境团队都在换专用硬件",
      cmp_sub: "首年总拥有成本（TCO）与风控安全性逐项对比。",
      cmp_col_metric: "核心维度",
      cmp_col_fuma: "福马 F1 PRO",
      cmp_col_saas: "月租语音 SaaS",
      cmp_col_cloud: "虚拟云手机",
      map_title: '<span class="accent-text">全球化部署</span>，服务海内外中小门店与渠道代理',
      map_sub: "深圳直发全球，覆盖马来西亚、新加坡、澳美加海外华人商圈、跨境卖家矩阵与欧美数字营销代理商网络。",
      pin_la: "洛杉矶 · 入站 AI 接待在线",
      pin_ldn: "伦敦 · GHL 代理节点",
      pin_sz: "深圳 · 44.83% 实测样板店",
      pin_sg: "吉隆坡 & 新加坡 · WhatsApp 枢纽",
      pin_syd: "悉尼 · 双语前台运行中",
      w1_lbl: "波次 1 · 即刻交付",
      w1_t: "东南亚华商与跨境矩阵（现金牛快启动）",
      w1_d: "中/英/马来三语无缝切换，零障碍服务马新澳美华人实体老板与 TikTok Shop 多账号跨境工作室。",
      w2_lbl: "波次 2 · 本土化扩张",
      w2_t: "东南亚本土高频服务门店",
      w2_d: "覆盖诊所、医美、餐饮、汽修与房产经纪，接住每一通下班与周末的漏接来电和 WhatsApp 询盘。",
      w3_lbl: "波次 3 · B2B2B 爆发",
      w3_t: "欧美英澳代理商渠道网络",
      w3_d: "交钥匙白标实体终端方案：$420 批发价（10 台起）+ 30% 积分复充终身管道分成。",
      film_title: '眼见为实：<span class="accent-text">FUMA F1 PRO</span> 竖屏高清实拍',
      film_sub: "完整 9:16 零裁切影院画幅播放官方商业宣传片，或一键切换至真实多机联动实战原片。",
      vid_flagship: "旗舰商业宣传片（41 秒配音版）",
      vid_flagship_desc: "全景呈现机身工艺、侧边物理 AI 键唤醒及 24/7 接单内容闭环。",
      vid_matrix: "真机多开与自动化实战原片",
      vid_matrix_desc: "2 分 20 秒无修饰多机实操录屏，验证真机矩阵稳定运行与自动化分发。",
      film_ch_head: "点击章节直达高光片段",
      ch_1: "硬件外观与侧边物理 AI 键",
      ch_2: "24/7 漏接来电自动接待预约",
      ch_3: "短视频内容工厂与原生多开",
      ch_4: "一次买断对比月租成本算账",
      film_caption: "百闻不如一听：立即预约，让真实福马 F1 PRO 设备现场拨通您的电话体验 30 秒自然对话。",
      film_cta: "预约 15 分钟真人+真机演示 →",
      price_title: '一次买断硬件，彻底告别<span class="accent-text">高昂月租</span>',
      price_sub: "先用下方计算器算清您的年度挽回收益与回本天数，再按需选择预装积分版本。",
      roi_title: "实时回本与降本算账计算器",
      roi_tab_calls: "漏接来电挽回测算",
      roi_tab_fleet: "真机矩阵替代云手机账本",
      roi_l1: "门店每周平均漏接客户电话数",
      roi_l2: "单个成交客户的平均客单价",
      roi_l3: "团队在跑的 TikTok / IG / 私域账号设备数",
      roi_l4: "当前单台云手机 + 住宅 IP 月租成本",
      reg_global: "海外出海与代理方案（USD $）",
      reg_china: "中国大陆官方方案（CNY ¥）",
      unbox_badge: "代理商专享 · 高定硬件交接礼盒",
      unbox_title: "把看得见的实体 AI 终端交到客户前台，彻底终结 90 天退订潮",
      unbox_desc: "别再卖客户看不到摸不着、两个月就退订的纯软件服务。将高定礼盒版 FUMA F1 PRO 摆上客户前台——代理商享 $420 批发价差 + 30% 客户积分终身管道分成。",
      unbox_cta: "申请 $450 可全额返还评测样机 →",
      final_h2: '您的 24/7 AI 销冠团队，<span class="accent-text">一按即达。</span>',
      final_sub: "不再让漏接来电和高额软件月租吞噬利润。今天就把 FUMA F1 PRO 摆上您的业务桌。",
      final_cta1: "预约 30 秒 AI 现场测试",
      final_cta2: "申请渠道 / 海外代理合作",
      final_meta: "1 对 1 远程包教会 · 质保坏机换新 · 商务专线 / 微信同号：171 3200 0011",
      footer_desc: "甜新科技（上海）有限公司打造的专职商业 AI 增长终端。助力海内外实体门店、跨境矩阵团队与数字营销机构实现低成本高转化增长。",
      ft_c1: "产品矩阵",
      ft_c2: "行业方案",
      ft_c3: "安全与合规",
      ft_c4: "商务联系",
      ft_s1: "24/7 漏接来电接待",
      ft_s2: "跨境 TikTok 真机矩阵",
      ft_s3: "欧美 / 东南亚代理商计划",
      ft_s4: "深圳欢乐海岸实测战报",
      ft_p1: "美国 TCPA 授权护栏",
      ft_p2: "马新 PDPA / DNC 合规",
      ft_p3: "欧盟 AI 法案第 50 条",
      ft_p4: "AWS 海外独立数据节点",
      ft_hotline: "商务专线：171 3200 0011",
      ft_demo: "预约 30 秒 AI 测试通话",
      ft_agency: "渠道批发与代理分润",
      footer_copy: "© 2026 甜新科技（上海）有限公司 · 福马 AI 手机 F1 PRO 版权所有",
      footer_note: "专职商业 AI 硬件终端 · 拒绝订阅月租绑架",
      modal_title_call: "预约 30 秒 FUMA F1 PRO 真机体验",
      modal_sub_call: "选择您的行业与语种，商务顾问将立即通过真实福马手机为您提供测试回拨或视频实操演示。",
      modal_title_agency: "申请福马海外 / 区域代理商合伙人",
      modal_sub_agency: "享 $420 批发价（10 台起）、$450 可全额返还评测样机与 30% 积分复充终身分成。",
      form_industry: "您所在的行业 / 业务类型",
      form_lang: "希望体验的演示语言",
      form_contact: "手机号 / 微信 / WhatsApp / 邮箱",
      form_placeholder: "请输入微信号 / 手机号 / WhatsApp",
      form_submit: "立即触发 30 秒真机演示 →",
      form_ok_title: "演示预约已排队成功！",
      form_hotline_box: "直连商务专线 / 微信同号：<strong>171 3200 0011</strong>",
      btn_copy_hotline: "一键复制 171 3200 0011",
      btn_copied: "已复制 ✓",
      btn_open_wa: "直接打开 WhatsApp 发送 →",
    },
  };

  const COMPARE_ROWS = {
    en: [
      { metric: "Year-1 Cost", fuma: "$599 once ($0/mo)", saas: "$5,964–$18,000/yr", cloud: "$3,600–$4,600/yr (10)" },
      { metric: "Platform Ban Risk", fuma: "0% Real Physical Silicon", saas: "N/A (No Social Matrix)", cloud: "High (ARM Emulators)" },
      { metric: "Launch Speed", fuma: "10 min · Zero Code", saas: "2–4 weeks API config", cloud: "Proxy + ROM setup" },
      { metric: "Asset Ownership", fuma: "100% Owned Hardware", saas: "$0 equity on cancel", cloud: "$0 equity on cancel" },
      { metric: "Agency Retention", fuma: "Physical desk presence", saas: "High 90-day churn", cloud: "Frequent account loss" },
    ],
    zh: [
      { metric: "首年综合成本", fuma: "¥3,980 / $599 买断（零月租）", saas: "¥4万–¥12万 / 年订阅", cloud: "10 台约 $3,600–$4,600/年" },
      { metric: "平台防封安全", fuma: "100% 真实物理双卡基带", saas: "无短视频防封矩阵能力", cloud: "高风险（虚拟机 0 播放）" },
      { metric: "上手部署时间", fuma: "10 分钟 · 零代码呼转", saas: "2–4 周复杂后台联调", cloud: "需繁琐配置住宅 IP/镜像" },
      { metric: "资产归属权", fuma: "永久拥有实体硬件资产", saas: "停费即停服，归零", cloud: "月月交租，零残值" },
      { metric: "代理商续费粘性", fuma: "摆上客户前台，极低退订", saas: "纯软件 90 天高流失", cloud: "封号即流失客户" },
    ],
  };

  const FORM_OPTIONS = {
    en: {
      industries: [
        "Clinic / Dental / Medspa",
        "Home Services / HVAC / Local Retail",
        "TikTok Shop / Cross-Border Matrix",
        "SMMA / GoHighLevel AI Agency",
        "Real Estate / Immigration / F&B",
      ],
      langs: ["English (US / UK / AU / SG)", "Bilingual Mandarin + English", "Malay + English"],
    },
    zh: {
      industries: [
        "口腔 / 医美 / 线下连锁诊所",
        "本地生活门店 / 餐饮 / 汽修 / 家政",
        "跨境 TikTok Shop / 独立站矩阵工作室",
        "海外 SMMA / GoHighLevel 渠道代理商",
        "房产 / 留学移民 / 企业招商服务",
      ],
      langs: ["中英双语（马/新/美/澳华人适用）", "纯正中文普通话", "英语 / 马来语多语种"],
    },
  };

  /* ------------------------------------------------------------------------
     2. Interactive Hero Command Center Modes (100% Unified FUMA Blue Visuals)
     ------------------------------------------------------------------------ */
  const DEMO_FLOWS = {
    receptionist: {
      img: "./assets/images/fuma-blue-desk-reception.jpg",
      en: {
        title: "24/7 Missed-Call AI Receptionist",
        sub: "After-hours dental & medspa call answered in 0.48s — zero lost bookings",
        pill: "480ms · Inbound Legal",
        prompt: 'Hold side AI key: "Show me every after-hours booking captured last night."',
        messages: [
          { who: "user", tag: "INCOMING CALL · 19:14", text: '"Hi, do you have any openings tomorrow afternoon for a dental implant consultation?"' },
          { who: "ai", tag: "FUMA AI · TRANSPARENT GREETING", text: '"Hello! This is Apex Dental\'s AI assistant. We have 2:30 PM and 4:15 PM open tomorrow with Dr. Chen. Would you like me to lock in 2:30 PM and text your confirmation?"' },
          { who: "user", tag: "CALLER CONFIRMED", text: '"2:30 PM works great. My name is Sarah Lin."' },
          { who: "ai", tag: "ACTION EXECUTED · PUSHED TO OWNER WHATSAPP", text: "Slot reserved · Calendar synced · WhatsApp summary + audio clip sent to front desk." },
        ],
        metrics: [
          { val: "0.48s", lbl: "Voice Latency" },
          { val: "$480", lbl: "Recovered Booking" },
          { val: "$0.02", lbl: "Credit Cost" },
        ],
      },
      zh: {
        title: "24/7 门店漏接来电 AI 自动接待",
        sub: "下班后客户来电 0.48 秒自然接听，直接锁定时段并推送老板微信",
        pill: "480ms · 入站零风险",
        prompt: '按住侧边 AI 键：“帮我汇总昨晚下班后接回来的高意向预约名单。”',
        messages: [
          { who: "user", tag: "夜间来电 · 19:14", text: '“你好，请问明天下午还有口腔种植初诊的空档吗？费用大概怎么算？”' },
          { who: "ai", tag: "福马 AI 前台 · 拟人秒回", text: '“您好！我是陈医生诊所的 AI 预约助理。明天下午 2:30 和 4:15 均有号源，初诊拍片免费。需要我帮您先锁定 2:30 并发定位到您手机吗？”' },
          { who: "user", tag: "客户当场确认", text: '“太好了，帮我约下午 2:30，我姓林。”' },
          { who: "ai", tag: "自动成单 · 同步店长", text: "预约已入库 · 确认短信已发送 · 通话录音与高意向标签已秒推老板微信。" },
        ],
        metrics: [
          { val: "0.48秒", lbl: "语音响应延迟" },
          { val: "¥3,200", lbl: "挽回客单价值" },
          { val: "¥0.15", lbl: "本次积分耗费" },
        ],
      },
    },
    callback: {
      img: "./assets/images/fuma-blue-widescreen-ui.jpg",
      en: {
        title: "60-Second Opt-In Lead Callback",
        sub: "Meta & website form submissions dialed within 18 seconds while intent peaks",
        pill: "Opt-In Logged · 18s Speed",
        prompt: 'Hold side AI key: "Qualify all new Facebook ad leads from today and score intent."',
        messages: [
          { who: "ai", tag: "WEBHOOK TRIGGER · META LEAD FORM", text: "New opt-in lead detected: David Tan (KL · Commercial Solar Package · Consent Timestamp Logged)." },
          { who: "ai", tag: "FUMA DIALED IN 18 SECONDS", text: '"Hi David, you just requested a quote on our page—I\'m the AI coordinator. Is your roof commercial or residential, and what\'s your average monthly power bill?"' },
          { who: "user", tag: "LEAD QUALIFIED · SCORE 94/100", text: '"Commercial warehouse, around RM 18,000/month. Ready for a site visit Friday."' },
        ],
        metrics: [
          { val: "18 sec", lbl: "Speed-to-Lead" },
          { val: "94/100", lbl: "Intent Score" },
          { val: "44.8%", lbl: "Verified Pickup" },
        ],
      },
      zh: {
        title: "表单留资 60 秒极速 AI 回访筛单",
        sub: "客户刚填完广告表单 18 秒内自动接通，趁意向最高时直接完成初筛",
        pill: "授权留痕 · 18 秒拨通",
        prompt: '按住侧边 AI 键：“把今天所有高意向客户挑出来，按预算排序发给我。”',
        messages: [
          { who: "ai", tag: "留资触发 · 授权合规", text: "监测到新留资：陈先生（咨询连锁门店招商方案，已勾选回访授权）。" },
          { who: "ai", tag: "18 秒自动呼出初筛", text: '“陈先生您好，看到您刚提交了门店合作资料！请问您计划在哪个城市开店，目前意向投资预算大概在什么区间？”' },
          { who: "user", tag: "AI 初筛评级 · A 类热单 (94分)", text: '“我在深圳南山，预算 30 万左右，这周五方便去门店实地考察。”' },
        ],
        metrics: [
          { val: "18 秒", lbl: "黄金回访速度" },
          { val: "94分", lbl: "意向智能评级" },
          { val: "44.83%", lbl: "实测高接通率" },
        ],
      },
    },
    content: {
      img: "./assets/images/teamily-creator-shoot.jpg",
      en: {
        title: "All-in-One TikTok, Reels & RedNote Content Studio",
        sub: "One ordinary clerk produces daily local-traffic videos without hiring editors",
        pill: "Zero Video Team",
        prompt: 'Hold side AI key: "Turn these 3 shop clips into a 30s local offer Reel and post at 6 PM."',
        messages: [
          { who: "user", tag: "VOICE COMMAND VIA SIDE AI KEY", text: '"Generate a punchy 25-second promo script for our weekend specialty coffee set, add bilingual subtitles, and schedule across TikTok & RedNote."' },
          { who: "ai", tag: "CONTENT STUDIO · READY IN 42s", text: "3-hook script drafted · Beat-synced captions rendered · Geo-tags attached (#SingaporeCafe #WeekendSpecial) · Scheduled for 18:00 peak." },
        ],
        metrics: [
          { val: "3x / day", lbl: "Daily Output" },
          { val: "42 sec", lbl: "Draft to Queue" },
          { val: "0 Staff", lbl: "Extra Editors" },
        ],
      },
      zh: {
        title: "门店短视频与小红书图文一键量产",
        sub: "普通前台按住按键说一句话，自动写脚本、配字幕、定时分发多平台",
        pill: "零剪辑团队",
        prompt: '按住侧边 AI 键：“用刚拍的门店环境素材，生成 3 条周末团购爆款脚本并定时发布。”',
        messages: [
          { who: "user", tag: "侧边物理 AI 键语音指令", text: '“结合门店周末新品甜品与拿铁，写一条高转化探店文案，配好双语字幕同步发小红书和 TikTok。”' },
          { who: "ai", tag: "AI 内容工厂 · 42 秒就绪", text: "已完成 3 套痛点标题与首帧封面文案 · 自动叠加门店 POI 定位 · 已排期今晚 18:00 流量高峰自动发布。" },
        ],
        metrics: [
          { val: "日更 3 条", lbl: "单机稳定产能" },
          { val: "42 秒", lbl: "语音到成片" },
          { val: "2 名店员", lbl: "实测即可上手" },
        ],
      },
    },
    matrix: {
      img: "./assets/images/fuma-blue-matrix-fleet.jpg",
      en: {
        title: "Real Silicon Multi-Account Fleet Matrix",
        sub: "Physical Dual-SIM baseband & Zhuoyi OS native multi-open crush cloud-phone shadowbans",
        pill: "0 Emulator Shadowbans",
        prompt: 'Hold side AI key: "Check health across all 10 TikTok Shop profiles and reply to pending DMs."',
        messages: [
          { who: "ai", tag: "HARDWARE FINGERPRINT AUDIT", text: "Physical IMEI verified · Native Dual-SIM 4G LTE active · Real gyro & thermal telemetry nominal across 10-device fleet." },
          { who: "ai", tag: "TCO SAVINGS VS CLOUD PHONES", text: "10 Cloud Phones + Residential IPs = $3,600–$4,600/yr recurring ($0 asset value). FUMA 10-Pack = $4,990 once ($0/mo Year 2+)." },
        ],
        metrics: [
          { val: "100%", lbl: "Real Silicon" },
          { val: "$0/mo", lbl: "Year-2 Fleet Rent" },
          { val: "$499", lbl: "10-Pack Unit Price" },
        ],
      },
      zh: {
        title: "物理真机防关联多开矩阵",
        sub: "真实硬件基带 + 卓易 OS 原生多开分屏，彻底终结 2026 云手机 0 播放封号噩梦",
        pill: "零虚拟环境风控",
        prompt: '按住侧边 AI 键：“巡检 10 台跨境矩阵号的流量健康度，自动回复未读私信。”',
        messages: [
          { who: "ai", tag: "物理真机指纹自检通过", text: "真实双卡 4G 射频基带 · 原生硬件传感器数据正常 · 卓易 OS 原生应用多开与分屏已全部隔离运行。" },
          { who: "ai", tag: "10 台年度总成本对比", text: "10 台云手机+住宅 IP 首年支出 $3,600–$4,600 且年年交租；福马 10 台套装一次买断 $4,990，次年硬件月租 $0！" },
        ],
        metrics: [
          { val: "100%", lbl: "真实物理基带" },
          { val: "$0/月", lbl: "次年硬件租金" },
          { val: "原生多开", lbl: "卓易 OS 分屏" },
        ],
      },
    },
    aikey: {
      img: "./assets/images/fuma-blue-aikey-macro.jpg",
      en: {
        title: "Independent Side Physical AI Key",
        sub: "No unlocking. No hunting through 200 CRM buttons. Press, speak, delegate.",
        pill: "0.5s Push-to-Talk",
        prompt: 'Press & hold physical side button or say "Fuma Fuma" anywhere.',
        messages: [
          { who: "user", tag: "PHYSICAL KEY HELD · 2.4 SECONDS", text: '"Fuma, call back everyone who missed us between 12 and 2 PM, offer the $99 checkup voucher, and text me only confirmed bookings."' },
          { who: "ai", tag: "DELEGATED TO VOICE + WHATSAPP AGENTS", text: "Understood. 7 missed callers queued under compliant callback workflow. Live summary will appear on your screen as bookings confirm." },
        ],
        metrics: [
          { val: "0.5 sec", lbl: "Hardware Trigger" },
          { val: "1 Key", lbl: "Zero App Hunting" },
          { val: "24/7", lbl: "Always Listening" },
        ],
      },
      zh: {
        title: "机身侧边独立物理 AI 键（按住直说）",
        sub: "不用解锁找 App，不用学复杂后台。像对讲机一样按住侧键，开口即调度全套营销团队。",
        pill: "0.5 秒实体唤醒",
        prompt: '按住机身右侧实体 AI 键，或直接喊出“福马福马”。',
        messages: [
          { who: "user", tag: "按住侧边物理 AI 键 · 2.4 秒", text: '“福马，把今天中午 12 点到 2 点所有漏接电话自动回访一遍，发 99 元体验券，只要有意向的立刻推我微信！”' },
          { who: "ai", tag: "指令拆解 · 多智能体已联动", text: "收到！已自动提取 7 通未接来电并启动回访队列，同步准备专属核销短信，确认意向后第一时间推送至您的微信。" },
        ],
        metrics: [
          { val: "0.5 秒", lbl: "物理按键唤醒" },
          { val: "零学习", lbl: "开口即干活" },
          { val: "全天候", lbl: "永不离职待命" },
        ],
      },
    },
  };

  /* ------------------------------------------------------------------------
     3. Five Alternating Highlights (100% Unified Sapphire Visuals, No Legacy Screenshots)
     ------------------------------------------------------------------------ */
  const HIGHLIGHTS = [
    {
      title: {
        en: "Press once. Command an entire sales and content team with your voice.",
        zh: "按住实体按键，开口一句话指挥整支 AI 营销团队",
      },
      desc: {
        en: "Busy founders and store clerks hate digging through 200-button SaaS dashboards. FUMA F1 PRO puts a dedicated hardware AI key on the side rail—press and talk like a walkie-talkie to launch callbacks, draft Reels, or pull daily lead briefings in 0.5 seconds.",
        zh: "忙碌的老板和门店店员根本没空研究复杂的软件后台。福马 F1 PRO 在机身侧边配备独立实体 AI 键——无需解锁找 App，像用对讲机一样按住开口，0.5 秒调度回访、写脚本、出日报。",
      },
      badges: {
        en: ["Side push-to-talk key", 'Wake word "Fuma Fuma"', "Zero dashboards", "0.5s instant trigger"],
        zh: ["侧边实体 AI 键", "语音唤醒「福马福马」", "零复杂后台", "0.5 秒极速响应"],
      },
      steps: [
        {
          tab: { en: "Press Key", zh: "按住侧键" },
          chip: "HARDWARE TRIGGER · 0.5s",
          img: "./assets/images/fuma-blue-aikey-macro.jpg",
          title: { en: "Muscle-Memory Tactile Control", zh: "盲操级实体触感直达" },
          text: {
            en: "Thumb presses the micro-knurled physical side AI button—instantly waking the multi-agent OS even from a locked screen.",
            zh: "大拇指自然按住微滚花独立物理 AI 键，锁屏状态也能毫秒级直连商业智能体大脑。",
          },
        },
        {
          tab: { en: "Voice Brief", zh: "语音下令" },
          chip: "NATURAL SPEECH · EN/ZH/MY",
          img: "./assets/images/fuma-blue-desk-reception.jpg",
          title: { en: "Speak Like Talking to Your Manager", zh: "像吩咐店长一样自然说话" },
          text: {
            en: '"Follow up today\'s 12 inquiries, post tonight\'s promo video, and send me confirmed appointments."',
            zh: "“把今天 12 个留资客户全筛一遍，发一条今晚的团购视频，高意向直接推我微信。”",
          },
        },
        {
          tab: { en: "Auto-Execute", zh: "并行执行" },
          chip: "16:10 SPLIT-SCREEN OS",
          img: "./assets/images/fuma-blue-widescreen-ui.jpg",
          title: { en: "Split-Screen Parallel Execution", zh: "原生分屏多任务同步跑" },
          text: {
            en: "Voice agent handles callbacks while Content Studio cuts and schedules your video simultaneously on the 16:10 wide screen.",
            zh: "语音智能体接打跟单的同时，内容工作室在 16:10 宽屏上并行生成并定时发布视频。",
          },
        },
        {
          tab: { en: "Report Back", zh: "结果汇总" },
          chip: "WHATSAPP & WECHAT BRIEF",
          img: "./assets/images/scene-boss-desk.jpg",
          title: { en: "Clean Outcome Card to Owner", zh: "老板只看成交结果卡" },
          text: {
            en: "Zero noise—receive only hot qualified prospects with audio transcripts and booking times straight on your personal phone.",
            zh: "自动过滤无效寒暄，只把带通话录音、意向打分和预约时间的 A 类热线索推到你手机。",
          },
        },
      ],
    },
    {
      title: {
        en: "Never miss another customer call. Qualify & book leads in under 60 seconds.",
        zh: "永不漏接高价值来电，60 秒内完成意向初筛与预约",
      },
      desc: {
        en: "Local service businesses miss 30%–60% of inbound calls—and 79% of callers immediately dial a competitor. FUMA F1 PRO sits at your counter answering after-hours calls and dialing opt-in web forms with natural barge-in voice, zero robot pauses.",
        zh: "海外本地门店平均漏接 30%–60% 客户来电，其中 79% 会立刻转打同行。福马 F1 PRO 全天候驻守前台，以自然拟人语调与随时打断能力接住每一通咨询与授权回访，把飞单变成实打实的预约。",
      },
      badges: {
        en: ["24/7 inbound receptionist", "60s opt-in callback", "Natural barge-in <800ms", "EN · ZH · Malay"],
        zh: ["24/7 漏接来电救单", "60 秒授权表单回访", "<800ms 自然随时打断", "中/英/马来多语种"],
      },
      steps: [
        {
          tab: { en: "Incoming Call", zh: "来电触发" },
          chip: "AFTER-HOURS DESK · LIVE",
          img: "./assets/images/fuma-blue-desk-reception.jpg",
          title: { en: "Zero Missed After-Hours Calls", zh: "下班后无人接听自动无缝接管" },
          text: {
            en: "Keep your existing clinic or store number—simply forward unanswered calls to FUMA F1 PRO in 3 minutes.",
            zh: "无需更换老号码，设置无人接听转移至福马专机，午休、晚间、周末 100% 接听。",
          },
        },
        {
          tab: { en: "AI Qualifies", zh: "拟人初筛" },
          chip: "INTENT SCORING · <800ms",
          img: "./assets/images/fuma-blue-widescreen-ui.jpg",
          title: { en: "Answers Pricing & Books Slots", zh: "懂行业报价、会引导预约" },
          text: {
            en: "Trained on your exact service menu and FAQs. Handles interruptions smoothly and discloses AI identity when required.",
            zh: "内置门店价目表与常见异议话术库，支持客户随时插话追问，欧美版内置合规透明开场白。",
          },
        },
        {
          tab: { en: "Lead Tagged", zh: "意向分层" },
          chip: "HOT LEAD · 94/100",
          img: "./assets/images/scene-store-case.jpg",
          title: { en: "A / B / C Automated Intent Tagging", zh: "自动识别 A 类高意向客户" },
          text: {
            en: "Separates ready-to-buy customers from price shoppers automatically—so your human closers focus only on revenue.",
            zh: "自动剔除空号、无意向与比价党，将预算清晰、时间明确的 A 类热线索高亮标出。",
          },
        },
        {
          tab: { en: "Push to Owner", zh: "秒推成交" },
          chip: "CRM / WHATSAPP SYNC",
          img: "./assets/images/scene-boss-desk.jpg",
          title: { en: "Instant Push to WhatsApp or GHL", zh: "秒级回传微信 / WhatsApp / CRM" },
          text: {
            en: "Sends lead name, summary, recording link, and booked time straight to your team WhatsApp or GoHighLevel pipeline.",
            zh: "通话挂断 3 秒内，客户信息、对话摘要与录音同步推送至老板或现有 GHL/HubSpot 系统。",
          },
        },
      ],
    },
    {
      title: {
        en: "Native physical baseband. Zero cloud-phone shadowbans.",
        zh: "真实物理芯片与双卡基带，彻底告别云手机 0 播放封号",
      },
      desc: {
        en: "Cloud phones charge $20–$30/device every single month—and 2026 TikTok & Meta algorithms aggressively shadowban ARM data-center emulators. FUMA F1 PRO gives cross-border sellers true physical hardware, Dual-SIM 4G, and Zhuoyi OS native multi-open you own forever.",
        zh: "云手机每月每台收 $20–$30 租金，却在 2026 年平台算法升级中频繁被判虚拟环境 0 播放。福马 F1 PRO 以 100% 实体物理真机、双卡 4G 基带与卓易 OS 原生多开，帮你一次买断安全防关联资产。",
      },
      badges: {
        en: ["Dual-SIM 4G physical baseband", "Zhuoyi OS multi-open", "Beats $4,200/yr cloud rent", "Own your fleet forever"],
        zh: ["双卡 4G 真实物理基带", "卓易 OS 原生多开分屏", "4 个月跑平云手机年费", "一次买断永久资产"],
      },
      steps: [
        {
          tab: { en: "Hardware ID", zh: "真实指纹" },
          chip: "REAL SILICON FLEET",
          img: "./assets/images/fuma-blue-matrix-fleet.jpg",
          title: { en: "Authentic Physical Device Telemetry", zh: "100% 物理真机矩阵工位" },
          text: {
            en: "Real cellular baseband, physical battery thermal profile, and native camera pipeline—indistinguishable from organic creators.",
            zh: "真实射频基带、电池温度曲线与原生相机通路，平台风控维度与自然真实创作者完全一致。",
          },
        },
        {
          tab: { en: "Multi-Open", zh: "原生多开" },
          chip: "ZHUOYI OS · ANDROID 16",
          img: "./assets/images/fuma-blue-widescreen-ui.jpg",
          title: { en: "System-Level Isolated Multi-Open", zh: "系统底层隔离多开分屏" },
          text: {
            en: "Run isolated WhatsApp Business, TikTok, Instagram, and RedNote accounts smoothly on 8GB/12GB RAM without lag.",
            zh: "基于 Android 16.0 卓易 OS，8GB/12GB 内存流畅并行多个 WhatsApp/TikTok/小红书商业号。",
          },
        },
        {
          tab: { en: "Partner Kit", zh: "代理交付" },
          chip: "AGENCY FLEET READY",
          img: "./assets/images/fuma-blue-unboxing-agency.jpg",
          title: { en: "10-Device Fleet, 1 Operator", zh: "1 人轻松统筹 10 台矩阵机" },
          text: {
            en: "Replace tangled DIY 50-phone racks with bloated batteries—one operator oversees high-converting AI phones effortlessly.",
            zh: "彻底告别二手红米机墙的电池鼓包与断线噩梦，1 名运营即可驱动高产能 AI 矩阵。",
          },
        },
        {
          tab: { en: "TCO Savings", zh: "成本对比" },
          chip: "10-PACK SAVINGS MATH",
          img: "./assets/images/fuma-blue-trio-dark.jpg",
          title: { en: "Save $3,600+ Every Year After Year 1", zh: "次年起每年净省 $3,600+ 租金" },
          text: {
            en: "10 cloud phones + proxies drain ~$4,200/yr forever with $0 resale value. 10 FUMA phones ($4,990) drop Year-2 hardware rent to $0.",
            zh: "10 台云手机+住宅 IP 每年白扔 $3,600–$4,600；福马 10 台套装一次买断 $4,990，次年硬件月租归零。",
          },
        },
      ],
    },
    {
      title: {
        en: "Turn one front-desk clerk into a daily TikTok, IG & RedNote studio.",
        zh: "把普通前台店员，变成日更爆款的短视频与图文增长引擎",
      },
      desc: {
        en: "An AI receptionist alone can't grow your store if no one discovers you. FUMA F1 PRO unites outbound local content creation (AI scripts, captions, short video editing, multi-platform publishing) with 24/7 inbound capture—all inside one handheld workspace.",
        zh: "光有电话接待不够，没流量照样没单。福马 F1 PRO 将“开源（AI 写爆款文案、剪辑成片、自动发布小红书/抖音/TikTok）”与“节流（24/7 接听回访跟单）”融为一体，真正跑通全链路增长。",
      },
      badges: {
        en: ["AI hook & script engine", "Auto-captions & publish", "Local geo-SEO tags", "Zero agency retainer"],
        zh: ["AI 爆款钩子与脚本文案", "自动字幕与定时发布", "同城 POI 流量加权", "省掉 $2,000/月代运营"],
      },
      steps: [
        {
          tab: { en: "Shoot 50MP", zh: "50MP 实拍" },
          chip: "50MP REAR CAMERA + AI",
          img: "./assets/images/teamily-creator-shoot.jpg",
          title: { en: "Shoot Crisp Store Clips in 15 Seconds", zh: "5000 万主摄随手拍精品店实景" },
          text: {
            en: "Capture a 15-second walkthrough of your café, clinic, or showroom directly on FUMA F1 PRO's 50MP main sensor.",
            zh: "用福马 5000 万高清主摄随手拍 15 秒门店服务、甜品咖啡或展厅实景，无需专业单反团队。",
          },
        },
        {
          tab: { en: "Optics", zh: "光学模组" },
          chip: "DUAL-LENS 50MP MODULE",
          img: "./assets/images/fuma-blue-power-camera.jpg",
          title: { en: "Commercial-Grade Optics & All-Day Battery", zh: "50MP 光学主摄 + 4600mAh 续航" },
          text: {
            en: "Purpose-built horizontal dual-lens camera island paired with a 4600mAh commercial battery built for non-stop daily shoots.",
            zh: "标志性横向药丸双摄模组搭配 4600mAh 商规大电池，全天候门店拍摄剪辑不焦虑。",
          },
        },
        {
          tab: { en: "Edit 16:10", zh: "宽屏审片" },
          chip: "16:10 STUDIO CANVAS",
          img: "./assets/images/fuma-blue-widescreen-ui.jpg",
          title: { en: "Wide 16:10 Screen Built for Review", zh: "16:10 宽屏一目了然审片" },
          text: {
            en: "Review captions, overlays, and call-to-action buttons comfortably on the 6.38-inch executive wide display.",
            zh: "6.38 英寸 16:10 商务宽屏比普通细长手机多展示近 20% 画面信息，预览剪辑更直观。",
          },
        },
        {
          tab: { en: "Publish", zh: "定时引流" },
          chip: "TRAFFIC → INBOUND CALL",
          img: "./assets/images/fuma-blue-desk-reception.jpg",
          title: { en: "Closed-Loop Content-to-Call Funnel", zh: "内容引流直接导流 AI 接单" },
          text: {
            en: "Every post drives local prospects straight to your WhatsApp or phone—where FUMA AI closes them instantly.",
            zh: "每条爆款内容直接挂载门店电话或 WhatsApp，进线瞬间由同一台福马 AI 自动承接转化。",
          },
        },
      ],
    },
    {
      title: {
        en: 'Proven on real shop floors. "Turns an intern into a top closer."',
        zh: "真实门店一手战报背书：“把一个实习生打造成金牌销售”",
      },
      desc: {
        en: "No hypothetical lab slides. At OCT Harbour Flagship Store in Shenzhen (Dec 7, 2026), two regular front-desk staff ran daily RedNote/Douyin posts and local customer outreach on FUMA F1 PRO—producing 1,459 calls, 654 pickups (44.83%), and 21 AI-qualified hot leads on ~$14 of credits.",
        zh: "拒绝实验室画饼。2026 年 12 月 7 日「机遇时空·深圳欢乐海岸店」真实汇报：仅由 2 名普通前台店员操作，同步跑通小红书+抖音发布及周边客群外呼，实测产出 1,459 通外呼、654 通接通（44.83%）与 21 个高意向线索，积分成本仅约 ¥98！",
      },
      badges: {
        en: ["1,459 calls verified", "44.83% pickup rate", "21 hot leads · ~$14 spend", "Real store report"],
        zh: ["1,459 通实测呼叫", "44.83% 超高接通率", "21 个高意向仅耗 ¥98", "深圳门店原始报表"],
      },
      steps: [
        {
          tab: { en: "Field Data", zh: "实测数据" },
          chip: "SHENZHEN OCT PILOT · DEC 7, 2026",
          stats: [
            { val: "1,459", lbl: { en: "Total Calls Run", zh: "总呼叫数量" } },
            { val: "44.83%", lbl: { en: "Verified Pickup (654)", zh: "实测接通率 (654通)" } },
            { val: "21", lbl: { en: "AI Qualified Leads", zh: "AI 初筛高意向数" } },
            { val: "~$14", lbl: { en: "Total Credits (~¥98)", zh: "总积分成本 (~¥98)" } },
          ],
          title: { en: "Audited Store Operating Report", zh: "机遇时空·深圳欢乐海岸店实测" },
          text: {
            en: "Operated completely by 2 everyday front-desk staff (Bo Xue & Huang Shiyi) with zero engineering background.",
            zh: "由门店普通店员薄学、黄诗怡熟练独立操作，同时覆盖小红书、抖音发布与周边客群跟进。",
          },
        },
        {
          tab: { en: "Cost Math", zh: "成本算账" },
          chip: "UNIT COST · ~$0.67 / LEAD",
          stats: [
            { val: "~$0.67", lbl: { en: "Cost / Hot Lead (¥5)", zh: "单意向线索成本 (~¥5)" } },
            { val: "¥0.15", lbl: { en: "1 Min AI Call (1 Credit)", zh: "1 分钟通话 (1 积分)" } },
            { val: "20,000", lbl: { en: "Credits Included", zh: "启航版预装积分" } },
            { val: "$0/mo", lbl: { en: "Platform Rent", zh: "月度平台租金" } },
          ],
          title: { en: "10x Cheaper Than Paid Ads or SDRs", zh: "远低于信息流买量与雇人底薪" },
          text: {
            en: "One closed client from a single recovered call pays back the entire FUMA F1 PRO hardware purchase on Week 1.",
            zh: "高客单门店只需凭福马接回 1–2 个成交订单，第一周即可彻底收回整台硬件采购成本。",
          },
        },
        {
          tab: { en: "Owner Quote", zh: "客户证言" },
          chip: "VERIFIED BUYER · DEC 4, 2026",
          img: "./assets/images/scene-boss-desk.jpg",
          title: { en: '"Turns an intern into a top-performing closer"', zh: "“把一个实习生打造成金牌销售”" },
          text: {
            en: '— Jiawei (Enterprise Founder, Dec 4, 2026): "Every business owner needs a sales agent like this—it elevates any junior hire into a seasoned closer."',
            zh: "—— 嘉伟先生（2026.12.4 真实反馈）：“这产品太棒了！很多老板都需要，通过智能体销售提示分析，直接把一个实习生打造成金牌销售。”",
          },
        },
        {
          tab: { en: "ROI Math", zh: "回本测算" },
          chip: "AGENCY & MERCHANT ROI",
          stats: [
            { val: "$3,500", lbl: { en: "1 Front-Desk Salary/mo", zh: "海外 1 名雇员月薪" } },
            { val: "$599", lbl: { en: "FUMA F1 PRO Once", zh: "F1 PRO 一次买断" } },
            { val: "5.86x", lbl: { en: "Agency LTV:CAC", zh: "代理渠道 LTV:CAC" } },
            { val: "30%", lbl: { en: "Partner Credit Rev-Share", zh: "代理积分终身分成" } },
          ],
          title: { en: "Immediate Cash-Positive Upgrade", zh: "一周回本的确定性商业投资" },
          text: {
            en: "Costs less than 5 days of one front-desk salary while running 365 days a year without sick days or turnover.",
            zh: "不到一名海外前台 5 天的工资，换来全年 365 天不离职、不请假的 24 小时 AI 业务专机。",
          },
        },
      ],
    },
  ];

  /* ------------------------------------------------------------------------
     4. Hardware Craft Studio (Unified Sapphire Renders + Precision Vector Blueprint)
     ------------------------------------------------------------------------ */
  const HARDWARE_DATA = {
    finishes: {
      imgMap: {
        trio: { src: "./assets/images/fuma-blue-trio-dark.jpg", fullBleed: true },
        obsidian: { src: "./assets/images/color-obsidian.png", fullBleed: false },
        ivory: { src: "./assets/images/color-ivory.png", fullBleed: false },
        crimson: { src: "./assets/images/color-crimson.png", fullBleed: false },
      },
      showSwatches: true,
      en: {
        title: "Three Executive Finishes Built for Business Desks",
        desc: "Crafted to sit proudly beside your clinic counter, showroom desk, or agency command station. Inspect the sapphire-lit basalt trio or zoom into Obsidian, Ivory, and Crimson individually.",
        specs: [
          { k: "Chassis Footprint", v: "150.3 × 94.5 × 8.95 mm" },
          { k: "Form Factor", v: "Executive 16:10 Wide Slab" },
          { k: "Color Palette", v: "Obsidian · Ivory · Crimson" },
          { k: "Desk Presence", v: "Dedicated Commercial POS Posture" },
        ],
      },
      zh: {
        title: "三款商务高定配色，立于前台尽显专业气场",
        desc: "岩黑沉稳、鎏白雅致、嫣红辨识度拉满——支持浏览蓝调深岩三色全景，或点击单色近距离端详机身工艺。",
        specs: [
          { k: "整机三维尺寸", v: "150.3 × 94.5 × 8.95 mm" },
          { k: "标志形态", v: "16:10 商务宽屏直板机身" },
          { k: "可选配色", v: "岩黑 · 鎏白 · 嫣红" },
          { k: "场景定位", v: "专职商业增长终端（非私人主机）" },
        ],
      },
    },
    display: {
      img: "./assets/images/fuma-blue-widescreen-ui.jpg",
      fullBleed: true,
      showSwatches: false,
      en: {
        title: '6.38" 16:10 90Hz Wide Productivity Canvas',
        desc: "Standard narrow phones crush split-screen dashboards and lead cards. FUMA's signature 16:10 wide ratio gives clerks and operators 20% wider readable workspace.",
        specs: [
          { k: "Display Size", v: '6.38" Wide Straight Screen' },
          { k: "Aspect Ratio", v: "16:10 Productivity Wide" },
          { k: "Refresh Rate", v: "90Hz Smooth Fluidity" },
          { k: "Multitasking", v: "Zhuoyi OS Native Split-Screen" },
        ],
      },
      zh: {
        title: "6.38 英寸 16:10 90Hz 黄金宽屏视野",
        desc: "告别细长娱乐屏的局促感，16:10 黄金宽屏在分屏看单、审阅短视频字幕与查看意向报表时信息量提升约 20%。",
        specs: [
          { k: "屏幕尺寸", v: "6.38 英寸高亮直屏" },
          { k: "黄金比例", v: "16:10 商务宽屏比例" },
          { k: "刷新率", v: "90Hz 流畅触控" },
          { k: "多任务能力", v: "卓易 OS 原生分屏多开" },
        ],
      },
    },
    aikey: {
      img: "./assets/images/fuma-blue-aikey-macro.jpg",
      fullBleed: true,
      showSwatches: false,
      en: {
        title: "Independent Side Physical AI Key",
        desc: "Machined tactile push-to-talk key with a subtle anodized sapphire edge. Press and hold directly to speak—bypassing menus, apps, and typing completely.",
        specs: [
          { k: "Trigger Speed", v: "0.5s Hardware Interrupt" },
          { k: "Hands-Free Alt", v: 'Voice Wake "Fuma Fuma"' },
          { k: "Placement", v: "Ergonomic Right Rail Key" },
          { k: "Learning Curve", v: "Zero Training Needed" },
        ],
      },
      zh: {
        title: "侧边独立物理 AI 键，按住直接和 AI 对话",
        desc: "精密微滚花实体侧键配阳极蓝倒角，彻底消灭“亮屏→解锁→找 App”的繁琐步骤，无论员工电脑水平如何，按住开口即可驱动全套业务。",
        specs: [
          { k: "硬件唤醒速度", v: "0.5 秒实体直达" },
          { k: "免提语音唤醒", v: "随时呼唤「福马福马」" },
          { k: "人体工学位置", v: "机身侧边独立物理按压键" },
          { k: "员工上手门槛", v: "零培训、10 分钟熟练操作" },
        ],
      },
    },
    power: {
      img: "./assets/images/fuma-blue-power-camera.jpg",
      fullBleed: true,
      showSwatches: false,
      en: {
        title: "All-Day 4600mAh Endurance & 50MP Content Camera",
        desc: "Built for continuous commercial shifts: high-density 4600mAh battery powers uninterrupted voice & matrix workloads, paired with a sharp 50MP horizontal dual-lens camera island.",
        specs: [
          { k: "Battery Capacity", v: "4600mAh Commercial Cell" },
          { k: "Rear Main Camera", v: "50MP High-Clarity Sensor" },
          { k: "Front Camera", v: "8MP Clear Video Consult" },
          { k: "Aviation Ready", v: "UN38.3 / Global Express Ready" },
        ],
      },
      zh: {
        title: "4600mAh 商规长续航 + 5000 万高清主摄",
        desc: "专为门店全天高频在线与矩阵任务优化供电表现；标志性横向药丸 5000 万主摄随手拍出高质感探店、产品与门店实景视频。",
        specs: [
          { k: "电池容量", v: "4600mAh 持久续航" },
          { k: "后置主摄", v: "5000 万高清镜头" },
          { k: "前置镜头", v: "800 万清晰视频演示" },
          { k: "跨境空运", v: "支持全球快递直发交付" },
        ],
      },
    },
    specs: {
      blueprint: true,
      fullBleed: false,
      showSwatches: false,
      en: {
        title: "Transparent Hardware & Network Specifications",
        desc: "Powered by reliable MediaTek Helio G99 silicon with Dual-SIM 4G LTE and expandable storage up to 256GB TF. Global Wi-Fi + call-forwarding ensures effortless US/EU/SEA deployment.",
        specs: [
          { k: "Processor", v: "MediaTek Helio G99 (4G LTE)" },
          { k: "Memory & Storage", v: "8+128GB / 12+256GB + 256GB TF" },
          { k: "Operating System", v: "Android 16.0 / Zhuoyi OS" },
          { k: "US / Global Network", v: "Dual-SIM 4G · Wi-Fi + T-Mobile / Cloud Forward" },
        ],
      },
      zh: {
        title: "全透明硬件参数与工业尺寸工程蓝图",
        desc: "搭载稳定高效的联发科 Helio G99 平台，支持双卡 4G 全网通与最高 256GB TF 扩展；海外兼容东南亚/欧澳 4G 卡，美国支持 Wi-Fi 云呼转及 T-Mobile 网络。",
        specs: [
          { k: "核心处理器", v: "联发科 Helio G99（4G LTE）" },
          { k: "内存与扩展", v: "标配 8+128GB / 旗舰 12+256GB + 256GB TF" },
          { k: "操作系统", v: "Android 16.0 / 卓易 OS 原生多开" },
          { k: "海外网络方案", v: "双卡 4G · 东南亚即插即用 / 美国 Wi-Fi 呼转或 T-Mobile" },
        ],
      },
    },
  };

  function buildBlueprintSVG(lang) {
    const isZh = lang === "zh";
    const lblFront = isZh ? '6.38" 16:10 宽屏正面' : '6.38" 16:10 FRONT';
    const lblProfile = isZh ? "8.95mm 机身侧面" : "8.95mm PROFILE";
    const lblRear = isZh ? "50MP 横向双摄背面" : "50MP DUAL-LENS REAR";
    const lblKeyLine1 = isZh ? "独立物理" : "Side Physical";
    const lblKeyLine2 = isZh ? "AI 按键" : "AI Key";
    const lblCam = isZh ? "50MP AI 主摄 + 闪光灯" : "50MP AI Optics + Flash";
    const lblSim = isZh ? "双卡 4G + 256GB TF · USB-C" : "Dual-SIM 4G + 256GB TF · USB-C";

    return `
      <svg viewBox="0 0 640 380" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FUMA F1 PRO Engineering Dimensions Blueprint">
        <!-- Subtle Blueprint Grid -->
        <g stroke="var(--border-subtle)" stroke-width="0.8">
          <line x1="20" y1="60" x2="620" y2="60" />
          <line x1="20" y1="190" x2="620" y2="190" />
          <line x1="20" y1="320" x2="620" y2="320" />
          <line x1="160" y1="24" x2="160" y2="348" />
          <line x1="330" y1="24" x2="330" y2="348" />
          <line x1="490" y1="24" x2="490" y2="348" />
        </g>

        <!-- 1. Front Elevation (16:10 Wide Slab) -->
        <g transform="translate(46, 56)">
          <rect x="0" y="0" width="144" height="228" rx="18" fill="var(--bg-surface)" stroke="var(--brand-sky)" stroke-width="1.8" />
          <rect x="8" y="8" width="128" height="212" rx="12" fill="var(--bg-elevated)" stroke="var(--border-main)" stroke-width="1" />
          <circle cx="72" cy="18" r="3.2" fill="var(--text-tertiary)" />
          <!-- Stylized waveform lines inside front screen -->
          <path d="M26 114 H42 L48 96 L56 132 L64 88 L72 138 L80 94 L88 128 L96 106 L102 114 H118" stroke="var(--brand-sky)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <text x="72" y="160" text-anchor="middle" fill="var(--text-secondary)" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600">16:10 · 90Hz</text>
          <!-- Width Callout 94.5mm -->
          <line x1="0" y1="246" x2="144" y2="246" stroke="var(--brand-sky)" stroke-width="1.2" />
          <line x1="0" y1="240" x2="0" y2="252" stroke="var(--brand-sky)" stroke-width="1.2" />
          <line x1="144" y1="240" x2="144" y2="252" stroke="var(--brand-sky)" stroke-width="1.2" />
          <text x="72" y="264" text-anchor="middle" fill="var(--text-primary)" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700">94.5 mm</text>
          <text x="72" y="-14" text-anchor="middle" fill="var(--text-tertiary)" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600">${lblFront}</text>
        </g>

        <!-- Height Callout 150.3mm -->
        <g>
          <line x1="222" y1="56" x2="222" y2="284" stroke="var(--brand-sky)" stroke-width="1.2" />
          <line x1="216" y1="56" x2="228" y2="56" stroke="var(--brand-sky)" stroke-width="1.2" />
          <line x1="216" y1="284" x2="228" y2="284" stroke="var(--brand-sky)" stroke-width="1.2" />
          <text x="238" y="174" fill="var(--text-primary)" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" transform="rotate(-90 238 174)" text-anchor="middle">150.3 mm</text>
        </g>

        <!-- 2. Side Profile Elevation (8.95mm + Side Physical AI Key) -->
        <g transform="translate(300, 56)">
          <rect x="0" y="0" width="22" height="228" rx="9" fill="var(--bg-surface)" stroke="var(--brand-sky)" stroke-width="1.8" />
          <!-- Volume Rocker -->
          <rect x="21" y="42" width="4" height="30" rx="1.5" fill="var(--text-tertiary)" />
          <!-- Highlighted Physical AI Key -->
          <rect x="21" y="96" width="6" height="44" rx="2" fill="var(--brand-primary)" stroke="var(--brand-sky)" stroke-width="1" />
          <line x1="32" y1="118" x2="62" y2="118" stroke="var(--brand-sky)" stroke-width="1.2" stroke-dasharray="3 3" />
          <text x="11" y="-14" text-anchor="middle" fill="var(--text-tertiary)" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600">${lblProfile}</text>
          <!-- Thickness Callout 8.95mm -->
          <line x1="0" y1="246" x2="22" y2="246" stroke="var(--brand-sky)" stroke-width="1.2" />
          <line x1="0" y1="240" x2="0" y2="252" stroke="var(--brand-sky)" stroke-width="1.2" />
          <line x1="22" y1="240" x2="22" y2="252" stroke="var(--brand-sky)" stroke-width="1.2" />
          <text x="11" y="264" text-anchor="middle" fill="var(--text-primary)" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700">8.95 mm</text>
        </g>
        <text x="372" y="168" fill="var(--brand-sky)" font-family="DM Sans, Noto Sans SC, sans-serif" font-size="11.5" font-weight="700">
          <tspan x="372" dy="0">${lblKeyLine1}</tspan>
          <tspan x="372" dy="15">${lblKeyLine2}</tspan>
        </text>

        <!-- 3. Rear Elevation (Horizontal Pill Dual-Camera Island) -->
        <g transform="translate(458, 56)">
          <rect x="0" y="0" width="144" height="228" rx="18" fill="var(--bg-surface)" stroke="var(--brand-sky)" stroke-width="1.8" />
          <!-- Horizontal Pill Camera Module -->
          <rect x="14" y="18" width="116" height="44" rx="22" fill="var(--bg-elevated)" stroke="var(--brand-sky)" stroke-width="1.6" />
          <circle cx="38" cy="40" r="14" fill="var(--bg-main)" stroke="var(--text-secondary)" stroke-width="1.5" />
          <circle cx="38" cy="40" r="6" fill="var(--brand-primary)" opacity="0.65" />
          <circle cx="72" cy="40" r="12" fill="var(--bg-main)" stroke="var(--text-secondary)" stroke-width="1.4" />
          <circle cx="72" cy="44" r="3.4" fill="var(--brand-ice)" />
          <circle cx="106" cy="40" r="13" fill="var(--bg-main)" stroke="var(--border-main)" stroke-width="1.2" />
          <text x="106" y="43" text-anchor="middle" fill="var(--text-tertiary)" font-family="IBM Plex Mono, monospace" font-size="7.5" font-weight="700">50MP</text>
          <!-- FUMA Mark on Lower Back -->
          <text x="72" y="184" text-anchor="middle" fill="var(--brand-sky)" font-family="Outfit, sans-serif" font-size="13" font-weight="800">Fuma AI</text>
          <text x="72" y="-14" text-anchor="middle" fill="var(--text-tertiary)" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600">${lblRear}</text>
          <text x="72" y="264" text-anchor="middle" fill="var(--text-secondary)" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600">${lblCam}</text>
        </g>

        <!-- Bottom Footer Note -->
        <rect x="56" y="340" width="530" height="28" rx="14" fill="var(--brand-tonal-bg)" stroke="var(--brand-tonal-border)" stroke-width="1" />
        <text x="321" y="358" text-anchor="middle" fill="var(--brand-tonal-text)" font-family="IBM Plex Mono, Noto Sans SC, monospace" font-size="11.5" font-weight="600">${lblSim}</text>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     5. Transparent Pricing Data
     ------------------------------------------------------------------------ */
  const PRICING_DATA = {
    global: {
      colsClass: "",
      cards: [
        {
          badge: { en: "STARTER PILOT", zh: "海外启航版" },
          title: { en: "Starter Pilot", zh: "海外启航试水版" },
          price: "$599",
          unit: { en: "one-time · $0/mo SaaS", zh: "一次性买断 · $0 月租" },
          featured: false,
          ctaType: "call",
          cta: { en: "Order Starter →", zh: "选购启航版 →" },
          features: {
            en: ["FUMA F1 PRO (8GB+128GB)", "20,000 AI Credits pre-loaded", "10 overseas industry playbooks", "Free global express shipping", "1-year express replacement"],
            zh: ["FUMA F1 PRO（8+128GB）", "预装 20,000 AI 积分额度", "内置 10 套海外行业合规剧本", "全球国际快递包邮直达", "1 年坏机快速换新质保"],
          },
        },
        {
          badge: { en: "MOST POPULAR · HERO", zh: "主推爆款 · 省心包落地" },
          title: { en: "Pro Growth", zh: "海外旗舰增长版" },
          price: "$899",
          unit: { en: "one-time · Done-For-You", zh: "一次性买断 · 含 1v1 包部署" },
          featured: true,
          ctaType: "call",
          cta: { en: "Get Pro Growth →", zh: "抢订旗舰版 →" },
          features: {
            en: ["FUMA F1 PRO (12GB+256GB)", "35,000 AI Credits pre-loaded", "30-min 1-on-1 remote setup", "2 custom scripts for your store", "Priority WhatsApp VIP support"],
            zh: ["FUMA F1 PRO（12+256GB 旗舰存储）", "预装 35,000 AI 积分额度", "赠 30 分钟 1v1 远程专家包部署", "定制 2 套专属门店成交话术", "专属 WhatsApp VIP 极速响应"],
          },
        },
        {
          badge: { en: "CROSS-BORDER FLEET", zh: "跨境矩阵 10 台套装" },
          title: { en: "Matrix 10-Pack", zh: "跨境防封 10 台装" },
          price: "$4,990",
          unit: { en: "$499/unit · 10 physical devices", zh: "折合 $499/台 · 10 台真机买断" },
          featured: false,
          ctaType: "call",
          cta: { en: "Order 10-Pack →", zh: "订购 10 台矩阵装 →" },
          features: {
            en: ["10× FUMA F1 PRO physical phones", "150,000 total AI Credits included", "Anti-shadowban fleet SOP guide", "Replaces $4,200/yr cloud phone rent", "Dedicated fleet tech manager"],
            zh: ["10 台 FUMA F1 PRO 物理真机", "共含 150,000 AI 积分额度", "附赠 TikTok/IG 真机防关联 SOP", "4 个月跑平云手机年费，次年 $0 租", "专属跨境技术经理群对接"],
          },
        },
        {
          badge: { en: "B2B2B PARTNER", zh: "海外代理商渠道" },
          title: { en: "Agency Partner", zh: "SMMA / 代理批发" },
          price: "$420",
          unit: { en: "/ unit (MOQ 10) + 30% rev-share", zh: "/ 台（10 台起批）+ 30% 分润" },
          featured: false,
          ctaType: "agency",
          cta: { en: "Apply Partner →", zh: "申请代理合作 →" },
          features: {
            en: ["$450 single demo (100% refundable)", "30% lifetime credit rev-share", "White-label desk welcome screen", "GHL / HubSpot Webhook ready", "Full English agency pitch deck"],
            zh: ["支持单买 1 台 $450 样机（满 3 单全返）", "客户复充积分享 30% 终身管道分成", "支持开机欢迎语白标定制", "支持 GoHighLevel Webhook 对接", "附全套英文代理商成交脚本包"],
          },
        },
      ],
    },
    china: {
      colsClass: "cols-3",
      cards: [
        {
          badge: { en: "DOMESTIC STARTER", zh: "官方启航版" },
          title: { en: "China Starter Edition", zh: "福马 F1 PRO 启航版" },
          price: "¥3,980",
          unit: { en: "includes 20,000 credits (worth ¥3,000)", zh: "含实体专机 + 2 万积分（积分即值 ¥3,000）" },
          featured: false,
          ctaType: "call",
          cta: { en: "Inquire Starter →", zh: "咨询启航版 →" },
          features: {
            en: ["FUMA F1 PRO hardware included", "20,000 AI call/task credits", "1 min AI call = 1 credit (¥0.15)", "Xiaohongshu + Douyin auto-publish", "3–5km local outreach workflow"],
            zh: ["FUMA F1 PRO 商业专机 1 台", "内含 20,000 AI 积分（单买值 ¥3,000）", "1 分钟 AI 通话 = 1 积分（仅 ¥0.15）", "小红书图文 + 抖音短视频一键发布", "实体门店 3–5 公里周边获客闭环"],
          },
        },
        {
          badge: { en: "DOMESTIC FLAGSHIP", zh: "门店热销旗舰版" },
          title: { en: "China Flagship Edition", zh: "福马 F1 PRO 旗舰版" },
          price: "¥5,980",
          unit: { en: "includes 30,000 credits (worth ¥4,500)", zh: "含实体专机 + 3 万积分（积分即值 ¥4,500）" },
          featured: true,
          ctaType: "call",
          cta: { en: "Order Flagship →", zh: "订购旗舰版 →" },
          features: {
            en: ["FUMA F1 PRO flagship edition", "30,000 AI credits pre-loaded", "1-on-1 store deployment coaching", "Full Shenzhen store case SOP", "Priority enterprise tech support"],
            zh: ["FUMA F1 PRO 高配商业专机 1 台", "内含 30,000 AI 积分（单买值 ¥4,500）", "专属顾问 1v1 门店部署与话术调优", "复刻深圳欢乐海岸店 44.83% 接通 SOP", "企业级售后快速响应支持"],
          },
        },
        {
          badge: { en: "TRANSPARENT TOP-UP", zh: "官方透明复充" },
          title: { en: "AI Credit Recharge Pack", zh: "AI 积分按需加油包" },
          price: "¥1,500",
          unit: { en: "per 10,000 credits · ¥0.15/min", zh: "每 10,000 积分 · 折合 ¥0.15/分钟" },
          featured: false,
          ctaType: "call",
          cta: { en: "Consult Enterprise →", zh: "企业批量采购咨询 →" },
          features: {
            en: ["No forced monthly fee", "1 credit = 1 min AI conversation", "Pay only as your business grows", "Multi-store volume discounts", "Hotline: 171 3200 0011"],
            zh: ["零平台月租，用多少充多少", "1 积分 = 1 分钟 AI 通话，账单透明", "积分支持多任务通用消耗", "连锁门店 5 台/10 台起享专属渠道价", "商务专线 / 微信：171 3200 0011"],
          },
        },
      ],
    },
  };

  /* ------------------------------------------------------------------------
     6. High-Resolution Geographic Dotted World Map
     ------------------------------------------------------------------------ */
  function pointInPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function buildDottedWorldMap() {
    const svg = document.getElementById("dottedWorldMap");
    if (!svg) return;

    const continents = [
      [[6, 8], [16, 6], [28, 7], [31, 12], [26, 17], [22, 20], [18, 22], [15, 20], [11, 15], [7, 12]],
      [[32, 3], [40, 3], [38, 9], [33, 9]],
      [[22, 23], [29, 25], [32, 29], [28, 36], [25, 41], [23, 38], [21, 30]],
      [[44, 7], [55, 6], [58, 12], [53, 15], [46, 15], [43, 12]],
      [[42, 10], [44.5, 10], [44.5, 13], [42, 13]],
      [[44, 16], [56, 16], [60, 21], [57, 29], [52, 36], [49, 35], [47, 26], [42, 21]],
      [[57, 6], [78, 5], [88, 9], [85, 16], [78, 22], [73, 24], [70, 20], [66, 23], [62, 19], [57, 17], [56, 12]],
      [[71, 25], [82, 25], [83, 27.5], [72, 27.5]],
      [[84, 13], [87, 13], [86, 18], [83.5, 17]],
      [[76, 29], [88, 29], [90, 35], [84, 38], [76, 36]],
      [[92, 36], [94.5, 35], [94, 39], [91.5, 39]],
    ];

    const dots = [];
    for (let y = 3; y <= 41; y += 1.25) {
      for (let x = 4; x <= 96; x += 1.15) {
        if (continents.some((poly) => pointInPoly(x, y, poly))) {
          dots.push(`<circle cx="${(x * 10).toFixed(1)}" cy="${(y * 10).toFixed(1)}" r="1.85" fill="currentColor" opacity="0.28" />`);
        }
      }
    }

    const hubs = [
      { x: 145, y: 162 },
      { x: 446, y: 112 },
      { x: 775, y: 192 },
      { x: 742, y: 262 },
      { x: 868, y: 355 },
    ];

    const arcs = [
      `M 775 192 Q 610 88 446 112`,
      `M 446 112 Q 295 72 145 162`,
      `M 775 192 Q 760 228 742 262`,
      `M 742 262 Q 815 300 868 355`,
    ]
      .map(
        (d) =>
          `<path d="${d}" fill="none" stroke="var(--brand-sky)" stroke-width="1.4" stroke-dasharray="4 5" opacity="0.58" style="animation: dashFlow 3.4s linear infinite;" />`
      )
      .join("");

    const hubNodes = hubs
      .map(
        (h) => `
          <circle cx="${h.x}" cy="${h.y}" r="11" fill="var(--brand-primary)" opacity="0.18" />
          <circle cx="${h.x}" cy="${h.y}" r="4.5" fill="var(--brand-sky)" />
        `
      )
      .join("");

    svg.innerHTML = `<g style="color: var(--brand-sky)">${dots.join("")}</g>${arcs}${hubNodes}`;
  }

  /* ------------------------------------------------------------------------
     7. Interactive ROI & Fleet Savings Calculator
     ------------------------------------------------------------------------ */
  function renderRoiCalculator() {
    const isZh = state.lang === "zh";
    document.querySelectorAll("#roiModeBtns .mode-pill").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-roi") === state.roiMode);
    });

    document.getElementById("roiSlidersCalls").style.display = state.roiMode === "calls" ? "flex" : "none";
    document.getElementById("roiSlidersFleet").style.display = state.roiMode === "fleet" ? "flex" : "none";

    const out = document.getElementById("roiOutputs");
    if (state.roiMode === "calls") {
      const missed = Number(document.getElementById("sliderMissed").value);
      const ticketUsd = Number(document.getElementById("sliderTicket").value);
      const fx = isZh ? 7.2 : 1;
      const sym = isZh ? "¥" : "$";
      const hwCost = isZh ? 3980 : 599;

      document.getElementById("valMissed").textContent = isZh ? `${missed} 通/周` : `${missed}/wk`;
      document.getElementById("valTicket").textContent = `${sym}${Math.round(ticketUsd * fx).toLocaleString()}`;

      const recoveredAnnual = Math.round(missed * 52 * 0.25 * ticketUsd * fx);
      const dailyRev = Math.max(1, recoveredAnnual / 365);
      const paybackDays = Math.max(2, Math.round(hwCost / dailyRev));
      const roiMultiple = (recoveredAnnual / hwCost).toFixed(1);

      out.innerHTML = `
        <div class="roi-out-box">
          <strong>${sym}${recoveredAnnual.toLocaleString()}</strong>
          <span>${isZh ? "预计全年挽回营业额（按25%成交）" : "Est. Annual Recovered Revenue (25% close)"}</span>
        </div>
        <div class="roi-out-box">
          <strong>${paybackDays} ${isZh ? "天" : "days"}</strong>
          <span>${isZh ? "硬件采购回本周期" : "Estimated Hardware Payback"}</span>
        </div>
        <div class="roi-out-box">
          <strong>${roiMultiple}x</strong>
          <span>${isZh ? "首年硬件投资回报倍数" : "Year-1 Return on $599 Device"}</span>
        </div>
      `;
    } else {
      const devices = Number(document.getElementById("sliderDevices").value);
      const cloudMo = Number(document.getElementById("sliderCloudFee").value);
      const unitBuyout = devices >= 10 ? 499 : 599;

      document.getElementById("valDevices").textContent = isZh ? `${devices} 台` : `${devices} units`;
      document.getElementById("valCloudFee").textContent = `$${cloudMo}/mo`;

      const cloud2Yr = devices * cloudMo * 24;
      const fuma2Yr = devices * unitBuyout;
      const savings2Yr = cloud2Yr - fuma2Yr;
      const breakEvenMonths = Math.max(1, Math.round(unitBuyout / cloudMo));

      out.innerHTML = `
        <div class="roi-out-box">
          <strong>$${cloud2Yr.toLocaleString()}</strong>
          <span>${isZh ? "云手机+IP 两年纯租金消耗" : "24-Mo Cloud Phone + IP Rent"}</span>
        </div>
        <div class="roi-out-box">
          <strong>${savings2Yr >= 0 ? `+$${savings2Yr.toLocaleString()}` : `$0`}</strong>
          <span>${isZh ? "2 年净省（含真机残值）" : "2-Year Net Cash Saved"}</span>
        </div>
        <div class="roi-out-box">
          <strong>${breakEvenMonths} ${isZh ? "个月" : "mo"}</strong>
          <span>${isZh ? "跑平云手机租金周期" : "Break-Even vs Cloud Rent"}</span>
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     8. Render Controllers
     ------------------------------------------------------------------------ */
  function renderCompareTable() {
    const tbody = document.getElementById("compareTableBody");
    if (!tbody) return;
    tbody.innerHTML = COMPARE_ROWS[state.lang]
      .map(
        (r) => `
          <tr>
            <td>${r.metric}</td>
            <td class="col-fuma">${r.fuma}</td>
            <td>${r.saas}</td>
            <td>${r.cloud}</td>
          </tr>
        `
      )
      .join("");
  }

  function populateModalSelects() {
    const opts = FORM_OPTIONS[state.lang];
    const indSel = document.getElementById("fIndustry");
    const langSel = document.getElementById("fLang");
    const prevInd = indSel.selectedIndex >= 0 ? indSel.selectedIndex : 0;
    const prevLang = langSel.selectedIndex >= 0 ? langSel.selectedIndex : 0;

    indSel.innerHTML = opts.industries.map((t) => `<option value="${t}">${t}</option>`).join("");
    langSel.innerHTML = opts.langs.map((t) => `<option value="${t}">${t}</option>`).join("");
    indSel.selectedIndex = Math.min(prevInd, opts.industries.length - 1);
    langSel.selectedIndex = Math.min(prevLang, opts.langs.length - 1);

    document.getElementById("fContact").placeholder = I18N[state.lang].form_placeholder;
  }

  function applyI18n() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.getElementById("langLabel").textContent = dict.langLabel;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });

    populateModalSelects();
    renderDemoStage();
    renderHighlights();
    renderHardwareStage();
    renderCompareTable();
    renderPricing();
    renderRoiCalculator();
  }

  function renderDemoStage() {
    const flow = DEMO_FLOWS[state.demoMode];
    const data = flow[state.lang];

    document.querySelectorAll("#demoModePills .mode-pill, #demoSidebar .agent-thread-item").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-demo") === state.demoMode);
    });

    document.getElementById("demoCanvasTitle").textContent = data.title;
    document.getElementById("demoCanvasSub").textContent = data.sub;
    document.getElementById("demoLatencyPill").textContent = data.pill;
    document.getElementById("demoComposerPrompt").textContent = data.prompt;

    const phoneImg = document.getElementById("demoPhoneImg");
    phoneImg.src = flow.img;

    const feed = document.getElementById("demoFeed");
    feed.innerHTML = "";
    data.messages.forEach((m, idx) => {
      const div = document.createElement("div");
      div.className = `chat-bubble ${m.who === "user" ? "from-user" : "from-ai"}`;
      div.style.animationDelay = `${idx * 85}ms`;
      div.innerHTML = `<span class="bubble-tag">${m.tag}</span><div>${m.text}</div>`;
      feed.appendChild(div);
    });

    document.getElementById("demoMetrics").innerHTML = data.metrics
      .map((item) => `<div class="demo-metric-pill"><strong>${item.val}</strong><span>${item.lbl}</span></div>`)
      .join("");
  }

  function renderHighlightStep(rowIndex) {
    const chapter = HIGHLIGHTS[rowIndex];
    const stepIdx = state.simSteps[rowIndex];
    const step = chapter.steps[stepIdx];
    const lang = state.lang;

    const stageEl = document.getElementById(`sim-stage-${rowIndex}`);
    if (!stageEl) return;

    const counter = `0${stepIdx + 1} / 0${chapter.steps.length}`;
    const visualBlock = step.stats
      ? `
        <div class="sim-stats-hero">
          <div class="sim-stats-top">
            <span class="tonal-badge">${step.chip}</span>
            <span class="tabular" style="font-family:var(--font-mono); font-size:12.5px; color:var(--text-tertiary);">${counter}</span>
          </div>
          <div class="sim-stat-grid tabular">
            ${step.stats.map((s) => `<div class="sim-stat-box"><strong>${s.val}</strong><span>${s.lbl[lang]}</span></div>`).join("")}
          </div>
        </div>
      `
      : `
        <div class="sim-media-hero">
          <img src="${step.img}" alt="${step.title[lang]}" loading="lazy" />
          <span class="sim-media-overlay-chip"><span class="status-dot" aria-hidden="true"></span>${step.chip}</span>
          <span class="sim-media-counter tabular">${counter}</span>
        </div>
      `;

    stageEl.innerHTML = `
      ${visualBlock}
      <div class="sim-caption-bar">
        <div class="sim-panel-title">${step.title[lang]}</div>
        <p class="sim-panel-text">${step.text[lang]}</p>
      </div>
    `;

    const tabWrap = document.getElementById(`sim-tabs-${rowIndex}`);
    if (tabWrap) {
      tabWrap.querySelectorAll(".sim-tab-btn").forEach((btn, i) => {
        btn.classList.toggle("is-active", i === stepIdx);
      });
    }
    const pauseBtn = document.getElementById(`sim-pause-${rowIndex}`);
    if (pauseBtn) {
      pauseBtn.textContent = state.simPaused[rowIndex] ? "▶" : "❚❚";
    }
  }

  function renderHighlights() {
    const container = document.getElementById("highlightsStack");
    const lang = state.lang;

    container.innerHTML = HIGHLIGHTS.map((ch, idx) => {
      const reversed = idx % 2 === 1 ? "is-reversed" : "";
      const badgesHtml = ch.badges[lang].map((b) => `<span class="tonal-badge">${b}</span>`).join("");
      const tabsHtml = ch.steps
        .map((st, sIdx) => `<button class="sim-tab-btn ${sIdx === state.simSteps[idx] ? "is-active" : ""}" type="button" data-row="${idx}" data-step="${sIdx}">${st.tab[lang]}</button>`)
        .join("");

      return `
        <article class="highlight-row ${reversed}">
          <div class="highlight-copy">
            <h3 class="highlight-h3">${ch.title[lang]}</h3>
            <p class="highlight-desc">${ch.desc[lang]}</p>
            <div class="tonal-badges">${badgesHtml}</div>
          </div>

          <div class="highlight-sim-card">
            <div class="sim-stage" id="sim-stage-${idx}"></div>
            <div class="sim-controls">
              <div class="sim-transport">
                <button class="sim-icon-btn" id="sim-pause-${idx}" type="button" data-action="pause" data-row="${idx}" aria-label="Pause or play">❚❚</button>
                <button class="sim-icon-btn" type="button" data-action="prev" data-row="${idx}" aria-label="Previous step">‹</button>
                <button class="sim-icon-btn" type="button" data-action="next" data-row="${idx}" aria-label="Next step">›</button>
              </div>
              <div class="sim-step-tabs" id="sim-tabs-${idx}">
                ${tabsHtml}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    HIGHLIGHTS.forEach((_, idx) => renderHighlightStep(idx));
  }

  function renderHardwareStage() {
    const item = HARDWARE_DATA[state.hwTab];
    const copy = item[state.lang];

    document.querySelectorAll("#hardwareTabs .sync-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-hw") === state.hwTab);
    });

    document.getElementById("hwStageTitle").textContent = copy.title;
    document.getElementById("hwStageDesc").textContent = copy.desc;

    const swatchesEl = document.getElementById("colorSwatches");
    swatchesEl.style.display = item.showSwatches ? "flex" : "none";
    swatchesEl.querySelectorAll(".swatch-btn").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-color") === state.color);
    });

    const frame = document.getElementById("hwVisualFrame");
    const imgEl = document.getElementById("hwStageImg");
    const bpEl = document.getElementById("hwBlueprintStage");

    if (item.blueprint) {
      frame.classList.remove("is-full-bleed");
      imgEl.hidden = true;
      bpEl.hidden = false;
      bpEl.innerHTML = buildBlueprintSVG(state.lang);
    } else {
      bpEl.hidden = true;
      imgEl.hidden = false;
      let src = item.img;
      let fullBleed = Boolean(item.fullBleed);

      if (item.showSwatches) {
        const entry = item.imgMap[state.color] || item.imgMap.trio;
        src = entry.src;
        fullBleed = entry.fullBleed;
      }

      frame.classList.toggle("is-full-bleed", fullBleed);
      imgEl.src = src;
    }

    document.getElementById("hwSpecGrid").innerHTML = copy.specs
      .map((s) => `<div class="spec-pill-card"><span>${s.k}</span><strong>${s.v}</strong></div>`)
      .join("");
  }

  function renderPricing() {
    const region = PRICING_DATA[state.pricingRegion];
    const lang = state.lang;
    const grid = document.getElementById("pricingGrid");

    document.querySelectorAll("#pricingRegionTabs .mode-pill").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-region") === state.pricingRegion);
    });

    grid.className = `pricing-grid ${region.colsClass}`;
    grid.innerHTML = region.cards
      .map((c) => {
        const feats = c.features[lang].map((f) => `<li>${f}</li>`).join("");
        const btnCls = c.featured ? "btn-primary" : "btn-secondary";
        return `
          <div class="price-card ${c.featured ? "is-featured" : ""}">
            <div>
              <span class="price-badge">${c.badge[lang]}</span>
              <h3 class="price-title">${c.title[lang]}</h3>
              <div class="price-amount">${c.price}</div>
              <div class="price-unit">${c.unit[lang]}</div>
              <ul class="price-features">${feats}</ul>
            </div>
            <button class="btn-pill ${btnCls}" style="width:100%;" type="button" data-open-modal="${c.ctaType}">${c.cta[lang]}</button>
          </div>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     9. Event Bindings
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.getElementById("langToggle").addEventListener("click", () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      state.pricingRegion = state.lang === "zh" ? "china" : "global";
      applyI18n();
    });

    document.getElementById("themeToggle").addEventListener("click", () => {
      const html = document.documentElement;
      state.theme = state.theme === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", state.theme);
      renderHardwareStage();
    });

    const navEl = document.getElementById("mainNav");
    const menuBtn = document.getElementById("mobileMenuBtn");
    menuBtn.addEventListener("click", () => {
      const open = navEl.classList.toggle("is-mobile-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navEl.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        navEl.classList.remove("is-mobile-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    ["sliderMissed", "sliderTicket", "sliderDevices", "sliderCloudFee"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", renderRoiCalculator);
    });

    document.addEventListener("click", (e) => {
      const roiBtn = e.target.closest("[data-roi]");
      if (roiBtn) {
        state.roiMode = roiBtn.getAttribute("data-roi");
        renderRoiCalculator();
        return;
      }

      const demoBtn = e.target.closest("[data-demo]");
      if (demoBtn) {
        state.demoMode = demoBtn.getAttribute("data-demo");
        renderDemoStage();
        return;
      }

      const hwBtn = e.target.closest("[data-hw]");
      if (hwBtn) {
        state.hwTab = hwBtn.getAttribute("data-hw");
        renderHardwareStage();
        return;
      }

      const colorBtn = e.target.closest("[data-color]");
      if (colorBtn) {
        state.color = colorBtn.getAttribute("data-color");
        renderHardwareStage();
        return;
      }

      const regBtn = e.target.closest("[data-region]");
      if (regBtn) {
        state.pricingRegion = regBtn.getAttribute("data-region");
        renderPricing();
        return;
      }

      const vidBtn = e.target.closest("[data-video]");
      if (vidBtn) {
        const type = vidBtn.getAttribute("data-video");
        state.activeVideo = type;
        document.querySelectorAll("[data-video]").forEach((b) => b.classList.toggle("is-active", b === vidBtn));
        const video = document.getElementById("mainFilmVideo");
        video.poster = "./assets/images/fuma-film-poster-vertical.jpg";
        video.src = type === "flagship" ? "./assets/videos/fuma-promo-flagship.mp4" : "./assets/videos/live-matrix-demo.mp4";
        video.load();
        return;
      }

      const seekBtn = e.target.closest("[data-seek]");
      if (seekBtn) {
        const sec = Number(seekBtn.getAttribute("data-seek"));
        const video = document.getElementById("mainFilmVideo");
        if (state.activeVideo !== "flagship") {
          state.activeVideo = "flagship";
          document.querySelectorAll("[data-video]").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-video") === "flagship"));
          video.src = "./assets/videos/fuma-promo-flagship.mp4";
          video.load();
        }
        const jump = () => {
          video.currentTime = sec;
          video.play().catch(() => {});
        };
        if (video.readyState >= 1) {
          jump();
        } else {
          video.addEventListener("loadedmetadata", jump, { once: true });
        }
        return;
      }

      const tabBtn = e.target.closest(".sim-tab-btn");
      if (tabBtn) {
        const row = Number(tabBtn.getAttribute("data-row"));
        const step = Number(tabBtn.getAttribute("data-step"));
        state.simSteps[row] = step;
        renderHighlightStep(row);
        return;
      }

      const ctrlBtn = e.target.closest("[data-action][data-row]");
      if (ctrlBtn) {
        const row = Number(ctrlBtn.getAttribute("data-row"));
        const act = ctrlBtn.getAttribute("data-action");
        const max = HIGHLIGHTS[row].steps.length;
        if (act === "pause") state.simPaused[row] = !state.simPaused[row];
        if (act === "prev") state.simSteps[row] = (state.simSteps[row] - 1 + max) % max;
        if (act === "next") state.simSteps[row] = (state.simSteps[row] + 1) % max;
        renderHighlightStep(row);
        return;
      }

      const modalTrig = e.target.closest("[data-open-modal]");
      if (modalTrig) {
        e.preventDefault();
        openModal(modalTrig.getAttribute("data-open-modal"));
      }
    });

    document.getElementById("demoReplayBtn").addEventListener("click", () => renderDemoStage());

    const ptt = document.getElementById("pttHoldBtn");
    const hwFrame = document.getElementById("phoneHardwareFrame");
    ptt.addEventListener("click", () => {
      ptt.classList.add("is-pressed");
      hwFrame.classList.add("is-triggered");
      state.demoMode = "aikey";
      renderDemoStage();
      setTimeout(() => {
        ptt.classList.remove("is-pressed");
        hwFrame.classList.remove("is-triggered");
      }, 1100);
    });

    const modal = document.getElementById("demoModal");
    const closeModal = () => modal.classList.remove("is-open");
    document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    document.getElementById("copyHotlineBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("17132000011");
      } catch (_) {
        /* fallback silently in non-HTTPS contexts */
      }
      const btn = document.getElementById("copyHotlineBtn");
      btn.textContent = I18N[state.lang].btn_copied;
      setTimeout(() => {
        btn.textContent = I18N[state.lang].btn_copy_hotline;
      }, 2200);
    });

    document.getElementById("demoForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const ind = document.getElementById("fIndustry").value;
      const lg = document.getElementById("fLang").value;
      const contact = document.getElementById("fContact").value.trim();
      document.getElementById("demoForm").style.display = "none";
      const ok = document.getElementById("modalSuccess");
      ok.classList.add("is-visible");
      document.getElementById("modalSuccessSummary").textContent =
        state.lang === "zh"
          ? `已收到您的预约（${ind} · ${lg} · ${contact}）。商务顾问将尽快安排福马 F1 PRO 真机回拨演示！`
          : `Queued for ${contact} (${ind} · ${lg}). Our advisor will dispatch your live FUMA F1 PRO test call shortly.`;

      const brief = encodeURIComponent(
        `Hi FUMA AI team, I'd like a 30s live F1 PRO demo.\nIndustry: ${ind}\nLanguage: ${lg}\nContact: ${contact}`
      );
      document.getElementById("whatsappDeepLink").href = `https://wa.me/8617132000011?text=${brief}`;
    });
  }

  function openModal(kind) {
    const dict = I18N[state.lang];
    document.getElementById("modalTitle").textContent = kind === "agency" ? dict.modal_title_agency : dict.modal_title_call;
    document.getElementById("modalSub").textContent = kind === "agency" ? dict.modal_sub_agency : dict.modal_sub_call;
    document.getElementById("demoForm").style.display = "block";
    document.getElementById("modalSuccess").classList.remove("is-visible");
    document.getElementById("demoModal").classList.add("is-open");
  }

  function startAutoSteppers() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setInterval(() => {
      HIGHLIGHTS.forEach((ch, idx) => {
        if (!state.simPaused[idx]) {
          state.simSteps[idx] = (state.simSteps[idx] + 1) % ch.steps.length;
          renderHighlightStep(idx);
        }
      });
    }, 5600);
  }

  buildDottedWorldMap();
  bindEvents();
  applyI18n();
  startAutoSteppers();
})();
