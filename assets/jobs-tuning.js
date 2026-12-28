/* Display order of the departments, by name (the file order in data/majors.js
   is not the order the site shows). Four live departments first, then the
   tracks that stayed as career tracks. */
const __ORD=['نظم المعلومات الإدارية','المحاسبة','إدارة الموارد البشرية','الإدارة العامة والمحلية','إدارة الأعمال – إدارة البنوك','إدارة الأعمال – التمويل والاستثمار','إدارة الأعمال – التسويق والتجارة الإلكترونية','الاقتصاد','إدارة الأعمال – المنشآت البترولية والطاقة'];
M.sort((a,b)=>{const x=__ORD.indexOf(a.n),y=__ORD.indexOf(b.n);return (x<0?99:x)-(y<0?99:y)});
M.forEach(m=>{if(typeof m.x=='string')m.x=[m.x];if(!m.x)m.x=[m.d]});
const AJ=(i,a)=>{const have=M[i].j.map(j=>sp(j.t)[0].toLowerCase());P(a).forEach(j=>{if(!have.includes(sp(j.t)[0].toLowerCase()))M[i].j.push(j)})};
AJ(0,["مطور Odoo / ERP Functional Consultant||Junior Consultant>Functional Consultant>Senior>ERP Manager|تحليل احتياج الشركة وضبط موديولات المحاسبة والمخازن والمبيعات في نظام ERP.|فهم عمليات الأعمال، Odoo/SAP، SQL، تواصل مع العملاء.",
"مطور Power Platform Low-Code Developer||Citizen Developer>Power Platform Developer>Solution Architect|بناء تطبيقات وتدفقات أتمتة بـ Power Apps و Power Automate بدون كود كتير.|Power Apps، Power Automate، Dataverse، SQL.",
"مالك منتج Product Owner||Business Analyst>Product Owner>Product Manager>Head of Product|ترتيب أولويات المنتج وكتابة User Stories والتنسيق بين العميل والمطورين.|Agile/Scrum، تواصل، تحليل بيانات، Jira.",
"مطور أتمتة RPA Developer||RPA Developer>Senior>RPA Architect|أتمتة المهام المتكررة في البنوك والشركات بأدوات UiPath.|UiPath، منطق وعمليات، SQL."]);
AJ(1,["مراجع خارجي External Auditor||Junior Auditor>Senior>Audit Manager>Partner|مراجعة القوائم المالية للشركات وإصدار تقرير مراقب الحسابات.|معايير مراجعة ومحاسبة، ACCA يفضل، تحمل ضغط موسم المراجعة.",
"محاسب حكومي Government Accountant||Accountant>Senior>Head of Accounts>Financial Director|إمساك دفاتر الجهات العامة والموازنة والحسابات الختامية.|المحاسبة الحكومية، قوانين الموازنة، Excel.",
"محلل مالي FP&A Analyst||Analyst>Senior>FP&A Manager>Finance Director|إعداد الموازنات والتوقعات وتحليل الانحرافات لدعم قرارات الإدارة.|Excel متقدم، Power BI، نمذجة مالية.",
"مستشار نظم محاسبية ERP Accounting Consultant||Accountant>ERP Accountant>Consultant>Senior Consultant|تهيئة وتدريب الشركات على النظم المحاسبية Odoo/SAP/Zoho.|محاسبة، ERP، تدريب وشرح.",
"محاسب ريموت Remote Bookkeeper||Freelance Bookkeeper>Senior>Accounting Firm Owner|مسك دفاتر شركات صغيرة خارج مصر عن بعد بـ QuickBooks و Xero.|QuickBooks/Xero، إنجليزي قوي، التزام بالمواعيد.",
"محاسب جنائي Forensic Accountant||Analyst>Senior>Forensic Manager>Director|كشف الاحتيال والتلاعب المالي وتحليل المستندات للقضايا.|ACFE/CFE يفضل، تحليل بيانات، دقة وسرية."]);
AJ(2,["أخصائي شؤون عاملين HR Admin||HR Assistant>HR Admin>Senior>HR Manager|ملفات الموظفين والتعيين والإجازات والتأمينات والجزاءات.|قانون العمل، Excel، تنظيم وسرية.",
"أخصائي توظيف تقني Tech Recruiter||Sourcer>Tech Recruiter>Senior>Head of Talent|البحث عن مبرمجين ومحللين وإجراء مقابلات أولية بلينكدإن.|LinkedIn Recruiter، فهم أساسيات التقنية، تواصل.",
"أخصائي علاقات عمل Employee Relations||ER Officer>Senior>ER Manager|حل الشكاوى والنزاعات وتطبيق اللوائح وقانون العمل.|قانون العمل المصري، تفاوض، حياد.",
"مستشار تطوير تنظيمي OD Consultant||Analyst>OD Specialist>OD Consultant>Head of OD|تصميم الهياكل التنظيمية ومؤشرات الأداء وإدارة التغيير.|تحليل منظمات، إدارة تغيير، عرض."]);
AJ(3,["أخصائي مشتريات حكومية Public Procurement||Officer>Specialist>Procurement Manager|إجراءات المناقصات والممارسات وفق قانون التعاقدات العامة.|قانون تنظيم التعاقدات، تقييم عروض، دقة.",
"محلل ميزانية عامة Public Budget Analyst||Analyst>Senior>Budget Manager>Director|إعداد ومتابعة موازنات الجهات وقياس كفاءة الإنفاق.|Excel، محاسبة حكومية، تحليل.",
"مدير مشروعات عامة Public Project Manager||Coordinator>Project Officer>Project Manager>PMO Head|تخطيط ومتابعة مشروعات الجهات الحكومية والتنموية.|PMP/CAPM يفضل، MS Project، تقارير.",
"أخصائي جودة وتطوير مؤسسي Quality & Institutional Development||Officer>Specialist>Quality Manager|رفع كفاءة الإجراءات وتطبيق ISO وقياس رضا المستفيدين.|ISO 9001، تحليل عمليات، توثيق.",
"منسق برامج منظمات مجتمع مدني NGO Program Officer||Assistant>Program Officer>Program Manager>Country Director|إدارة مشروعات التنمية والتمويل والتقارير للمانحين.|كتابة مقترحات، M&E، إنجليزي قوي.",
"أخصائي علاقات عامة وإعلام PR Officer||PR Assistant>PR Officer>PR Manager|إدارة صورة الجهة والبيانات الصحفية والفعاليات.|كتابة، تواصل، سوشيال ميديا."]);

[[0,['Cybersecurity','Web Developer','Flutter','DevOps','IT Support','ML Engineer','مالك منتج Product Owner','RPA Developer','Odoo / ERP']],[1,['مراجع حسابات / مدقق Auditor']],[2,['HR Admin']],[3,['أخصائي مشروعات منظمات مجتمع مدني / تنمية']]].forEach(([i,a])=>{M[i].j=M[i].j.filter(j=>!a.some(s=>j.t.includes(s)))});
const ED=(i,s,o)=>{const j=M[i].j.find(j=>j.t.includes(s));if(j)Object.assign(j,o)};
ED(0,'استشاري ERP',{l:["Junior Consultant","Functional Consultant","Senior Consultant","ERP Manager","Solution Architect"],u:"تطبيق أنظمة SAP/Odoo/Dynamics، تحليل احتياج الشركة وضبط موديولات المحاسبة والمخازن والمبيعات، وتدريب المستخدمين.",r:"فهم محاسبة ومخزون ومبيعات، Odoo أو SAP، SQL، تحليل أعمال وتواصل مع العملاء."});
ED(0,'أتمتة وذكاء',{u:"ربط الأنظمة وأتمتة المهام المتكررة في الشركات والبنوك، وبناء Agents و Workflows.",r:"n8n/Zapier أو UiPath، APIs، SQL و Python أساسي، منطق وفهم للعمليات."});
ED(0,'مسؤول منتج',{l:["Business Analyst","Product Owner","Product Manager","Group PM","CPO"]});
ED(3,'NGO Program',{u:"إدارة مشروعات التنمية وكتابة مقترحات المنح والتقارير للمانحين والتواصل مع الشركاء.",r:"كتابة مقترحات ومنح، M&E، إدارة مشروعات، إنجليزي قوي."});
AJ(0,["محلل عمليات أعمال Business Process Analyst||Junior Analyst>Process Analyst>Senior>Process Excellence Manager|رسم العمليات الحالية وتحديد الهدر والاختناقات وتصميم عمليات أحسن وربطها بالنظم.|BPMN، تحليل أعمال، Excel، تواصل مع الإدارات.",
"أخصائي حوكمة وجودة بيانات Data Governance & Quality Analyst||Data Quality Analyst>Data Steward>Governance Lead>Head of Data Governance|وضع قواعد جودة البيانات ومراجعتها ومنع التكرار والأخطاء وتوثيق مصادر البيانات.|SQL، Excel، فهم قواعد البيانات، دقة، توثيق.",
"أخصائي نظم معلومات إدارية MIS Officer||MIS Officer>Senior MIS>MIS Manager>Head of IT|إدارة تقارير ونظم الشركة الداخلية وتجهيز البيانات للإدارة وربط الأقسام ببعض.|Excel متقدم، SQL، Power BI، فهم عمليات الشركة."]);
AJ(1,["أخصائي خزينة Treasury Officer||Treasury Assistant>Treasury Officer>Treasury Manager>Head of Treasury|متابعة السيولة والتدفقات النقدية والتعامل مع البنوك والتحويلات والتسويات.|محاسبة، Excel، فهم البنوك، دقة.",
"محاسب مشروعات ومقاولات Project Accountant||Project Accountant>Senior>Project Finance Manager>Finance Director|متابعة تكاليف ومستخلصات وميزانيات المشروعات وربطها بالتقدم الفعلي.|محاسبة تكاليف، Excel، ERP، قراءة مستخلصات.",
"أخصائي تقارير مالية IFRS Financial Reporting||Reporting Accountant>Senior>Reporting Manager>Group Controller|إعداد القوائم المالية المجمعة وتطبيق معايير IFRS وتجهيز التقارير للإدارة.|IFRS، Excel، محاسبة متقدمة، إنجليزي."]);
AJ(2,["أخصائي نظم موارد بشرية HRIS Specialist||HR Assistant>HRIS Specialist>HRIS Manager>Head of People Systems|إدارة نظام بيانات الموظفين والحضور والرواتب وتجهيز تقارير للإدارة.|Excel، Power BI، فهم عمليات HR، نظم HR/ERP.",
"أخصائي علامة صاحب العمل Employer Branding||Coordinator>Employer Branding Specialist>Manager>Head of Talent Brand|بناء صورة الشركة كمكان شغل جيد على لينكدإن وفعاليات التوظيف الجامعية.|كتابة، سوشيال ميديا، تصميم بسيط، فهم التوظيف."]);
AJ(3,["أخصائي متابعة وتقييم M&E Specialist||M&E Assistant>M&E Officer>M&E Manager>Head of MEAL|قياس نتايج المشروعات والبرامج بمؤشرات وتقارير وتحليل بيانات لدعم القرار.|مؤشرات أداء، إحصاء، Excel، كتابة تقارير، إنجليزي.",
"محلل بيانات حكومية Government Data Analyst||Data Assistant>Analyst>Senior Analyst>Head of Data Unit|تحليل بيانات الخدمات والشكاوى والمؤشرات لتحسين الأداء ودعم متخذ القرار.|Excel، Power BI، إحصاء، فهم الجهاز الإداري."]);
M[0].j=[
  {t:"محلل بيانات Data Analyst",s:"",l:["Junior Analyst","Analyst","Senior","Team Lead","Head of Data"],u:"تنضيف البيانات، استعلامات SQL، لوحات Power BI، تقارير للإدارة.",r:"Excel، SQL، Power BI، Python، تفكير تحليلي وعرض النتائج."},
  {t:"مطور ذكاء أعمال BI / Power BI Developer",s:"",l:["Report Dev","BI Developer","Senior BI","BI Lead","Head of BI"],u:"بناء Data Models و DAX و Dashboards للإدارة، وجدولة التحديث.",r:"Power BI/DAX، SQL، Star Schema، Power Query."},
  {t:"محلل أعمال ونظم Business & Systems Analyst",s:"",l:["Junior BA","Business Analyst","Senior BA","Product Owner","BA Manager"],u:"جمع متطلبات العملاء، رسم العمليات (BPMN/UML)، تحسين سير العمل، والتنسيق بين الإدارة والمبرمجين.",r:"تحليل وتصميم نظم، UML و BPMN، تواصل قوي، إنجليزي كويس.",w:"كورس BABOK/CBAP مبسط، Jira، Visio أو draw.io، كتابة User Stories."},
  {t:"استشاري نظم المؤسسات وتطبيق الأنظمة ERP & Implementation Consultant",s:"",l:["Implementation Specialist","Functional Consultant","Senior Consultant","ERP Manager","Solution Architect"],u:"تطبيق أنظمة SAP/Odoo/Dynamics، تحليل احتياج الشركة وضبط موديولات المحاسبة والمخازن والمبيعات، وتدريب المستخدمين.",r:"فهم محاسبة ومخزون ومبيعات، Odoo أو SAP، SQL، تحليل أعمال وتواصل مع العملاء.",w:"مواد المحاسبة والتحليل في الكلية، Odoo (مجاني وسهل الدخول)، SAP Learning Hub."},
  {t:"مسؤول منتج ومدير مشروعات تقنية Product Owner / IT Project Manager",s:"",sn:"الرقم الأعلى ممكن يزيد.",l:["Associate PO / Coordinator","Product Owner / IT PM","Senior PM","Group PM / PMO Head","CPO"],u:"تحديد أولويات المنتج، كتابة User Stories، تخطيط وجدولة المشروعات التقنية، إدارة الفريق والمخاطر، وقياس نجاح الميزات بالبيانات.",r:"Agile/Scrum، تحليل بيانات وأعمال، PMP أو CAPM، قيادة وتواصل.",w:"ابدأ كـ Business Analyst أو Scrum Master، ثم شهادة PSM I أو CAPM وبعدها PMP."},
  {t:"أخصائي نظم معلومات إدارية MIS Officer",s:"",l:["MIS Officer","Senior MIS","MIS Manager","Head of IT"],u:"إدارة تقارير ونظم الشركة الداخلية، تجهيز البيانات الدورية للإدارة، وربط الأقسام ببعض.",r:"Excel متقدم، SQL، Power BI، فهم عمليات الشركة.",w:"Excel متقدم، SQL، Power BI، وفهم تقارير الإدارة."},
  {t:"مدقق نظم وحوكمة بيانات IT Auditor & Data Governance",s:"",l:["Junior Auditor / Data Steward","IT Auditor","Senior","GRC & Governance Manager","CISO"],u:"مراجعة ضوابط النظم والأمان والامتثال (ISO 27001)، وضع قواعد جودة البيانات ومنع الأخطاء، وكتابة تقارير المخاطر.",r:"ISO 27001، إدارة مخاطر، SQL، فهم قواعد البيانات، دقة وتوثيق.",w:"أساسيات المراجعة وأمن المعلومات، ISO 27001، وشهادة CISA مع الخبرة."},
  {t:"مصمم تجربة وواجهات المستخدم UI/UX Designer",s:"",sn:"الريموت ممكن يوصّل الرقم لأكتر من كده.",l:["Junior Designer","UI/UX Designer","Senior","Lead Designer","Head of Design"],u:"أبحاث مستخدمين، User Flows، Wireframes، تصميم واجهات في Figma، Prototypes، اختبار قابلية الاستخدام، والتسليم للمطورين.",r:"Figma، فهم Design Systems، مبادئ UX، حس بصري، وتواصل مع المطورين.",w:"Google UX Design Certificate، Figma، مادة تفاعل الحاسب وتصميم الويب في الكلية، وبورتفوليو على Behance بـ 3 مشروعات Case Study على الأقل."},
  {t:"مطور تطبيقات ويب وحلول Low-Code (Web & Power Platform)",s:"",l:["Junior Dev","Developer","Senior","Tech Lead / Solution Architect"],u:"بناء مواقع وتطبيقات أعمال أو تدفقات أتمتة بـ Power Apps و Power Automate وربط قواعد البيانات.",r:"HTML/CSS/JS، React أو Power Platform، Git، SQL.",w:"مادة تكنولوجيا الويب، freeCodeCamp أو Microsoft Learn (Power Platform)، ومشروعات على GitHub."},
  {t:"مختبر جودة برمجيات QA & Software Tester",s:"",l:["Manual Tester","QA Engineer","Automation Engineer","QA Lead"],u:"كتابة حالات اختبار (Test Cases)، اكتشاف الأخطاء وتوثيقها، وأتمتة الاختبارات لضمان جودة النظام قبل الإطلاق.",r:"ISTQB، Postman، Selenium أو Cypress، اهتمام بالتفاصيل.",w:"مادة هندسة البرمجيات، شهادة ISTQB Foundation، تعلم Postman و Selenium أو Cypress."},
  {t:"محلل أمن سيبراني Cybersecurity Analyst",s:"",href:"cyber.html",l:["SOC Analyst L1","L2","Security Engineer","Security Lead","CISO"],u:"مراقبة التنبيهات والهجمات (SOC)، تحليل الحوادث، فحص الثغرات، وتطبيق السياسات الأمنية.",r:"شبكات (TCP/IP)، Linux، SIEM، أساسيات Penetration Testing، وإنجليزي تقني.",w:"مواد الشبكات وأمن المعلومات في الكلية، CompTIA Security+ أو CCNA، TryHackMe و Hack The Box، شهادة Google Cybersecurity."},
  {t:"مدير قواعد بيانات ونظم DBA & Systems Admin",s:"",l:["IT Support / Junior DBA","DBA / SysAdmin","Senior DBA","Data Architect"],u:"إدارة وتأمين قواعد البيانات والسيرفرات، النسخ الاحتياطي، تحسين الأداء، وحل مشاكل المستخدمين والصلاحيات.",r:"SQL Server/Oracle/PostgreSQL، Performance Tuning، Windows/Linux.",w:"مادة قواعد البيانات والشبكات، شهادة Microsoft DP-300 أو CompTIA Network+."}
];

ED(1,'Remote Bookkeeper',{sn:'الرقم بالجنيه كأنه شغل محلي. الدخل الفعلي ريموت بالدولار حسب العميل (حوالي 250–500$ شهريًا في البداية)، وده بيتحدد في قسم الريموت تحت.'});
ED(0,'Cybersecurity',{sn:'الفرق كبير بين الرقمين لأن الأمن السيبراني بيتسعّر حسب التخصص (SOC أو اختبار اختراق أو GRC) والشهادات (Security+ وغيرها) والخبرة وإنجليزي الشركة.'});

AJ(0,["مدقق نظم وحوكمة بيانات IT Auditor & Data Governance||IT Auditor>Senior Auditor>GRC Analyst>GRC Manager>Head of Audit|مراجعة ضوابط الأنظمة والصلاحيات، تقييم المخاطر، توثيق الأدلة، وتجهيز الشركة لشهادات ISO 27001.|فهم ضوابط ITGC، Excel و SQL، كتابة تقارير، إنجليزي، ويفضّل CISA.",
"مسؤول شبكات وأمن الشبكة IT Network Administrator||Network Admin>Senior Admin>Network Security Engineer>Infrastructure Lead|تركيب وصيانة الشبكة، إدارة الصلاحيات والـ VPN والجدار الناري، متابعة اللوجات، وسد ثغرات الإعدادات.|TCP/IP، CCNA، جدار ناري و VPN، Windows Server و Linux، وإنجليزي."]);
ED(0,'IT Auditor & Data Governance',{w:'مواد المراجعة والحوكمة، CISA أو ISO 27001 Lead Implementer، وأي شهادة GRC بعدها.'});
ED(0,'Network Administrator',{w:'CCNA، مواد الشبكات في الكلية، Packet Tracer، ومسار Networking Basics المجاني من Cisco على Skills for All.'});
ED(5,'محلل استثمار',{sn:'الأرقام دي غير العمولات. والشغل كسمسار بيحتاج تسجيل أو ترخيص من الهيئة العامة للرقابة المالية (FRA)، فراجع الشروط الحالية على موقعها.'});
ED(8,'Energy Admin',{sn:'أغلب شركات البترول والطاقة مقراتها في القاهرة والسويس والإسكندرية ومواقع الصحراء الغربية. الشغل في المواقع غالبًا بيحتاج سفر أو إقامة، والرقم الأعلى لشركات كبيرة أو أجنبية.'});
ED(8,'Renewable',{sn:'مشروعات الطاقة المتجددة الكبيرة (أسوان وبنبان وخليج السويس) أغلبها مع شركات متعددة الجنسيات، وده معناه إن فرص الشغل في الصعيد محدودة غالبًا. الرقم الأعلى لخبرة كبيرة في إدارة المشروعات.'});
ED(5,'VC Analyst',{sn:'سوق رأس المال الجريء المحلي صغير وعدد الصناديق قليل. الرقم الأعلى لدور شريك أو مدير استثمار بعد سنين طويلة، وممكن يعتمد على حصة أرباح.'});
M.forEach(m=>m.j.forEach(j=>{const P=(j.s.match(/\d+–\d+(?![\d$])/g)||[]).map(x=>x.split('–').map(Number));
 if(!j.sn&&P.length>=2&&P[1][1]>=100)j.sn='الرقم الأعلى بيمثّل سينيور بخبرة كبيرة غالبًا في شركة كبيرة أو شغل ريموت، مش متوسط السوق المحلي.'}));
M.forEach((m,i)=>m.j.forEach(j=>{if(!j.w)j.w='كورس '+sp(j.t)[0]+' (Coursera / Udemy)'}));
M[0].x.push("مناسب لك لو بتحب الكمبيوتر والمنطق وحل المشاكل، ومش لازم تكون عبقري برمجة؛ التخصص بيجمع الإدارة والتكنولوجيا. ابدأ من أول سنة بـ SQL و Excel و Power BI وبعدين اتخصص: بيانات أو ويب أو ERP أو أمن.");
M[1].x.push("مناسب لك لو بتحب الدقة والترتيب والأرقام. الرياضيات بسيطة والمهم الانتظام. اتعلم Excel وبرنامج محاسبي (Odoo أو QuickBooks أو Zoho) من بدري.","ابدأ ACCA أو CMA من سنة تالتة علشان تتخرج ومعاك شهادة، وفيه شغل ريموت في مسك الدفاتر لشركات خارج مصر.");
M[2].x.push("مناسب لك لو بتحب التعامل مع الناس وتحافظ على السرية وتتصرف بعدل. اتعلم قانون العمل المصري و Excel وأساسيات Power BI.","اتدرب في الموارد البشرية في شركة أو مصنع من سنة تانية، وبعد التخرج ابدأ شهادة SHRM أو CIPD أو HRCI.");
M[3].x.push("مناسب لك لو بتحب التنظيم والعمل العام وفهم القوانين والتعامل مع المؤسسات. فرصك في الجهاز الإداري والمحليات والهيئات والمنظمات.","تابع مسابقات التعيين الحكومية والتحول الرقمي، واتعلم Excel وإدارة المشروعات وكتابة التقارير والإنجليزي.");

M[0].x=[M[0].x[0],
"قوة التخصص إنه بيفتحلك مسارات كتير مش مسار واحد: تحليل بيانات وذكاء أعمال، تحليل أعمال ونظم، ERP، قواعد بيانات وهندسة بيانات، إدارة مشروعات ومنتجات تقنية، مراجعة نظم وحوكمة، والتحول الرقمي. اختار على حسب اللي بتحبه: الأرقام والتحليل، ولا فهم احتياج الناس والعمليات، ولا التنظيم وإدارة المشروعات.",
"هتشتغل فين؟ في البنوك وشركات الاتصالات والتك المالي والتجارة الإلكترونية والمصانع والجهات الحكومية وشركات الاستشارات، وأي مكان فيه بيانات ونظم محتاجة حد يفهم البزنس والتقنية مع بعض.",
M[0].x[3],
"مناسب لك لو بتحب الكمبيوتر والمنطق وحل المشاكل، ومش لازم تكون عبقري برمجة؛ التخصص بيجمع الإدارة والتكنولوجيا. ابدأ من أول سنة بـ SQL و Excel و Power BI وبعدين اتخصص: بيانات أو تحليل أعمال أو ERP أو إدارة منتجات.",
M[0].x[5]];
M[1].x.push("هتشتغل فين؟ في مكاتب المراجعة والشركات والمصانع والبنوك والجهات الحكومية، وفيه شغل ريموت. وبعدين بتتخصص في المراجعة أو الضرائب أو التكاليف أو التحليل المالي، ومعرفتك بنظم ERP هتفرق معاك.");
M[2].x.push("هتشتغل فين؟ في الشركات والمصانع والبنوك وشركات التوظيف والمنظمات. وتقدر تتخصص في التوظيف أو التدريب أو الرواتب أو التحليلات، ومعرفتك بنظم HRIS و Power BI بتخليك مختلف عن غيرك.");
M[3].x.push("هتشتغل فين؟ في الجهاز الإداري والمحليات والهيئات والمنظمات الأهلية والدولية، وفي شركات كتير في الجودة والمشتريات والمسؤولية المجتمعية. وفيه مسار بيجمع الإدارة العامة بالتحول الرقمي الحكومي.");

M[4].x.push("مواد التخصص في الأكاديمية (48 ساعة معتمدة: 33 إجباري و15 اختياري): إدارة البنوك، اقتصاديات البنوك، محاسبة المنشآت المالية، تحليل وتقييم المشاريع الاستثمارية، تسويق الخدمات المصرفية، إدارة المخاطر المالية للبنوك، سياسات الاستثمار المصرفية، وبعدها إدارة الجودة الشاملة وإدارة المشروعات الصغيرة والإدارة الإستراتيجية وبحث التخرج.",
"الاختياري بتختار منه 5 مقررات (15 ساعة) من: قوانين النقد والمصارف، إدارة المواد، تدريب عملي في مجال التخصص (بيتدرس في الكلية بالإضافة للتدريب الصيفي)، نظم الأعمال والتجارة الإلكترونية، تطبيقات الحاسب الآلي في مجال البنوك، الاتصال المرئي بالإنجليزي، والسياسات النقدية والائتمانية. وبنهاية الفصل الثامن لازم تعدي امتحان إجادة اللغة الإنجليزية اللي بيحدده قسم اللغات.",
"هتشتغل فين؟ في البنوك الحكومية والخاصة والأجنبية وشركات التمويل والخدمات المالية. ابدأ بدورات المعهد المصرفي المصري EBI وتابع برامج الخريجين في البنوك، وبعدين اتخصص في الائتمان أو الامتثال أو العمليات أو تمويل الشركات.",
"مناسب لك لو بتحب الأرقام والدقة والتعامل مع العملاء. اتعلم Excel والتحليل المالي من بدري، وحسّن إنجليزيك لأنه شرط في أغلب البنوك، واطلب تدريب صيفي في بنك من السنة التانية.");
M[5].x.push("مواد التخصص في الأكاديمية (48 ساعة معتمدة: 33 إجباري و15 اختياري): مبادئ الاستثمار، تمويل الشركات، التحليل المالي، أسواق رأس المال، إدارة محفظة الأوراق المالية، إدارة الاندماج والاستحواذ، وإدارة المواد، وبعدها إدارة الجودة الشاملة وإدارة المشروعات الصغيرة والإدارة الإستراتيجية وبحث التخرج.",
"الاختياري بتختار منه 5 مقررات (15 ساعة) من: قوانين البورصة والاستثمار، الاستثمار والتمويل طويل الأجل، نظم الأعمال والتجارة الإلكترونية، تحليل وتقييم المشاريع الاستثمارية، النمذجة والإدارة المالية قصيرة الأجل، تدريب عملي في مجال التخصص (بيتدرس في الكلية بالإضافة للتدريب الصيفي)، والإدارة المالية الدولية. وبنهاية الفصل الثامن لازم تعدي امتحان إجادة اللغة الإنجليزية.",
"هتشتغل فين؟ في شركات السمسرة وإدارة الأصول والبنوك والإدارات المالية في الشركات الكبيرة وصناديق الاستثمار. ابدأ بالنمذجة المالية وأساسيات البورصة، وفكر في CFA Level 1 من سنة تالتة لو هدفك الاستثمار.",
"مناسب لك لو بتحب الأرقام والتحليل ومتابعة الأسواق والشركات. الشغل بيعتمد على Excel والنماذج المالية والإنجليزي، وتقدر تبنيهم بمشاريع تقييم حقيقية لشركات مقيدة في البورصة.");
M[6].x.push("مواد التخصص في الأكاديمية (48 ساعة معتمدة: 33 إجباري و15 اختياري): بحوث التسويق، الاتصالات التسويقية، سلوك المستهلك، فن وإدارة البيع، التسويق الدولي، إدارة التسويق الإستراتيجي، وإدارة المواد، وبعدها إدارة الجودة الشاملة وإدارة المشروعات الصغيرة والإدارة الإستراتيجية وبحث التخرج.",
"الاختياري بتختار منه 5 مقررات (15 ساعة) من: نظم الأعمال والتجارة الإلكترونية، إدارة علاقات العملاء، الدراسات الحديثة في التسويق، تحليل وتقييم المشاريع الاستثمارية، تدريب عملي في مجال التخصص (بيتدرس في الكلية بالإضافة للتدريب الصيفي)، القانون التجاري، التسويق الإلكتروني، تسويق الخدمات، والاتصال المرئي بالإنجليزي. وبنهاية الفصل الثامن لازم تعدي امتحان إجادة اللغة الإنجليزية.",
"هتشتغل فين؟ في الشركات الكبيرة ووكالات الإعلان والسوشيال ميديا والمتاجر الإلكترونية وشركات الاتصالات والسلع الاستهلاكية، وفيه شغل ريموت وفري لانس كتير. اتخصص في التسويق الرقمي أو المبيعات أو المحتوى أو إدارة المتاجر أو بحوث السوق.",
"مناسب لك لو بتحب الإبداع وفهم الناس والتواصل ومعاك حس بالأرقام. ابني بورتفوليو حملات حقيقية (صفحة لنشاط طلابي أو مشروع صغير) وخد شهادات Google و Meta المجانية، لأن البورتفوليو بيفرق أكتر من الشهادة.");
M[7].x.push("مواد التخصص في الأكاديمية (48 ساعة معتمدة: 33 إجباري و15 اختياري): النظرية الاقتصادية الجزئية والكلية، اقتصاديات المالية العامة، التنمية الاقتصادية، الاقتصاد الدولي، اقتصاديات المشروع ودراسة الجدوى، الاقتصاد القياسي (مبني على مادة رياضيات سابقة)، السياسات الاقتصادية، دراسة اقتصادية متخصصة، تدريب عملي، وبحث التخرج.",
"الاختياري بتختار منه 5 مقررات (15 ساعة) من: اقتصاديات البنوك، اقتصاديات السكان، بورصات الأوراق المالية، اقتصاديات المرافق العامة، حلقة دراسة في الاقتصاد، التخطيط الاقتصادي، والمحاسبة القومية. وبنهاية الفصل الثامن لازم تعدي امتحان إجادة اللغة الإنجليزية.",
"هتشتغل فين؟ في الجهات الحكومية (التخطيط والمالية والبنك المركزي و CAPMAS) ومراكز البحوث والبنوك وشركات الاستثمار والمنظمات الدولية وشركات دراسات الجدوى. التحليل الكمي بـ Excel و Python أو Stata بيفرق جدًا.",
"مناسب لك لو بتحب تفهم ليه الأسعار والبطالة والاستثمار بتتحرك وبتحب التحليل والكتابة. اتعلم Excel والإحصاء و Python من بدري، واكتب تحليلات صغيرة على بيانات CAPMAS أو البنك الدولي علشان تبقى بورتفوليو.");

M[8].x.push("مواد التخصص في الأكاديمية (48 ساعة معتمدة: 33 إجباري و15 اختياري): اقتصاديات الطاقة والبترول، إدارة مؤسسات الطاقة والبترول، التمويل في مؤسسات الطاقة والبترول، المحاسبة في مؤسسات الطاقة والبترول، سياسات واستراتيجيات الطاقة والبترول، تسويق الطاقة والبترول، وإدارة المواد، وبعدها إدارة الجودة الشاملة وإدارة المشروعات الصغيرة والإدارة الإستراتيجية وبحث التخرج.",
"الاختياري بتختار منه 5 مقررات (15 ساعة) من: تشريعات الطاقة والبترول، تحليل وتقييم المشاريع الاستثمارية، تطبيقات الحاسب الآلي في مجال الطاقة والبترول، نظم الأعمال والتجارة الإلكترونية، تدريب عملي في مجال التخصص (بيتدرس في الكلية بالإضافة للتدريب الصيفي)، العلاقات البترولية الدولية، والموارد الاقتصادية البترولية. وبنهاية الفصل الثامن لازم تعدي امتحان إجادة اللغة الإنجليزية.",
"هتشتغل فين؟ في شركات البترول والغاز والخدمات البترولية وشركات الكهرباء والطاقة المتجددة والجهات الحكومية في القطاع. الشغل هنا إداري ومالي وتعاقدي وسلامة، مش هندسي، فقوّي الإنجليزي والـ Excel.",
"مناسب لك لو بتحب قطاع الطاقة ومشروعاته الكبيرة والعقود والأرقام. الإنجليزي التقني مهم جدًا، وشهادات السلامة (NEBOSH/IOSH) بتفرق لو اتجهت للـ HSE.");

/* Salary numbers are not kept here. Every row is filled from data/salaries.js
   (the one source). A row with no entry there says "تقديري" and nothing else. */
const __salFill=()=>{try{
 if(typeof SAL==='undefined')return;
 const nkk=x=>String(x==null?'':x).replace(/&amp;/g,'&').toLowerCase().replace(/[^a-z0-9]/g,'');
 /* Arabic-led titles never normalise to a SAL key on their own (the Arabic
    letters are stripped, leaving "uiux" or nothing). These map the four live
    departments' rows onto the published row that covers the same job. */
 const al4={'seomarketinganalytics':'seomarketinganalytics','uiux':'uiuxdesigner','qatester':'qasoftwaretester','erp':'erpimplementationconsultant','dba':'dbasystemsadmin','itprojectmanager':'productowneritprojectmanager'};
 /* Titles that are Arabic only normalise to an empty key, so they are matched on the exact title. */
 const alT={'محاسب عام / مالي':'generalaccountant','موظف حكومي / إدارة محلية':'governmentemployee'};
 M.forEach((m,mi)=>m.j.forEach(j=>{const k=nkk(j.t);let key=alT[j.t]||k,c=SAL[key];
  if(!c){const tail=Object.keys(al4).find(a=>k.endsWith(a));if(tail){key=al4[tail];c=SAL[key]}}
  if(c&&c.j&&c.s){j.s=c.j+' ألف مبتدئ · '+c.s+' ألف سينيور';j.sk=key}
  else if(mi<4)j.s='تقديري'}));
 M.forEach(m=>m.j.forEach(j=>{const P=(j.s.match(/\d+–\d+(?![\d$])/g)||[]).map(x=>x.split('–').map(Number));
  if(!j.sn&&P.length>=2&&P[1][1]>=100)j.sn='الرقم الأعلى بيمثّل سينيور بخبرة كبيرة غالبًا في شركة كبيرة أو شغل ريموت، مش متوسط السوق المحلي.'}));
}catch(e){}};
if(typeof SAL!=='undefined')__salFill();
else{document.addEventListener('DOMContentLoaded',__salFill);window.addEventListener('load',__salFill);}
