const defaultCourses=[
{id:1,cat:"programming",level:"Beginner",duration:"4.5 hours",price:0,icon:"</>",ar:{title:"أساسيات HTML و CSS",desc:"ابدأ تصميم صفحات الويب وتعلّم بناء واجهات جذابة من الصفر."},en:{title:"HTML & CSS Fundamentals",desc:"Start building beautiful web pages and learn front-end foundations."},lessons:["مقدمة إلى الويب","هيكل صفحة HTML","تنسيق الصفحات باستخدام CSS","مشروع صفحة شخصية"]},
{id:2,cat:"programming",level:"Beginner",duration:"8 hours",price:299,icon:"JS",ar:{title:"JavaScript من الصفر",desc:"افهم أساسيات JavaScript وتفاعل مع صفحات الويب بمشاريع عملية."},en:{title:"JavaScript from Scratch",desc:"Master JavaScript basics and bring web pages to life with projects."},lessons:["المتغيرات وأنواع البيانات","الشروط والحلقات","الدوال والمصفوفات","مشروع تفاعلي"]},
{id:3,cat:"programming",level:"Intermediate",duration:"10 hours",price:399,icon:"Py",ar:{title:"تعلم Python عملياً",desc:"تعلّم لغة Python واستخدمها في حل المشكلات وبناء تطبيقات بسيطة."},en:{title:"Practical Python",desc:"Learn Python for problem solving and building useful applications."},lessons:["مقدمة إلى Python","المتغيرات والتحكم","الدوال والملفات","مشروع تطبيقي"]},
{id:4,cat:"computer",level:"Beginner",duration:"5 hours",price:0,icon:"EX",ar:{title:"Excel للمبتدئين",desc:"تعلّم الجداول والمعادلات وتنظيم البيانات بطريقة سهلة."},en:{title:"Excel for Beginners",desc:"Learn spreadsheets, formulas and simple data organization."},lessons:["التعرف على واجهة Excel","تنسيق الجداول","المعادلات الأساسية","إنشاء رسم بياني"]},
{id:5,cat:"computer",level:"Beginner",duration:"6 hours",price:249,icon:"⌘",ar:{title:"مهارات الكمبيوتر الأساسية",desc:"اكتسب المهارات الأساسية لاستخدام الكمبيوتر ونظام Windows بكفاءة."},en:{title:"Essential Computer Skills",desc:"Build confidence using computers, files and Windows."},lessons:["مكونات الكمبيوتر","أساسيات Windows","إدارة الملفات","الأمان الرقمي"]},
{id:6,cat:"programming",level:"Intermediate",duration:"12 hours",price:499,icon:"</>",ar:{title:"تصميم مواقع متجاوبة",desc:"أنشئ موقعاً متكاملاً يعمل على الهاتف والكمبيوتر باستخدام أدوات الويب."},en:{title:"Responsive Web Design",desc:"Create responsive websites for mobile and desktop."},lessons:["مبادئ التصميم المتجاوب","Flexbox و Grid","القوائم والنماذج","مشروع موقع متكامل"]},
{id:7,cat:"math",level:"Beginner",duration:"5 hours",price:0,icon:"∑",ar:{title:"أساسيات الرياضيات ببساطة",desc:"راجع العمليات الحسابية والكسور والنسب المئوية بأسلوب مبسط."},en:{title:"Math Fundamentals Made Easy",desc:"Review arithmetic, fractions and percentages with simple explanations."},lessons:["العمليات الحسابية","الكسور والأعداد العشرية","النسب المئوية","تدريبات تطبيقية"]},
{id:8,cat:"math",level:"Intermediate",duration:"7 hours",price:199,icon:"π",ar:{title:"الجبر والمعادلات",desc:"تعلّم تبسيط التعبيرات وحل المعادلات خطوة بخطوة."},en:{title:"Algebra and Equations",desc:"Learn to simplify expressions and solve equations step by step."},lessons:["المتغيرات والتعبيرات الجبرية","المعادلات الخطية","المتباينات","مسائل وتطبيقات"]},
{id:9,cat:"ai",level:"Beginner",duration:"3 hours",price:0,icon:"AI",ar:{title:"إنشاء الصور بالذكاء الاصطناعي",desc:"تعرّف على كتابة الأوامر النصية وتحويل أفكارك إلى صور إبداعية."},en:{title:"Create Images with AI",desc:"Learn prompting and turn your ideas into creative AI images."},lessons:["مقدمة عن توليد الصور","كتابة وصف واضح للصورة","اختيار الأسلوب والإضاءة","مشروع صور من فكرتك"]},
{id:10,cat:"ai",level:"Beginner",duration:"4 hours",price:249,icon:"✦",ar:{title:"استخدام أدوات الذكاء الاصطناعي",desc:"استخدم أدوات الذكاء الاصطناعي في الدراسة وتنظيم الأفكار وإنجاز المهام."},en:{title:"Using AI Tools Productively",desc:"Use AI tools for learning, organizing ideas and everyday tasks."},lessons:["مقدمة في أدوات AI","كتابة تعليمات فعالة","التلخيص وتنظيم الأفكار","تطبيقات عملية ومسؤولية الاستخدام"]},
{id:11,cat:"general",level:"Beginner",duration:"4 hours",price:0,icon:"✎",ar:{title:"مهارات الدراسة وتنظيم الوقت",desc:"خطط لمذاكرتك ونظّم مهامك وابنِ عادات تعلم مفيدة."},en:{title:"Study and Time Management Skills",desc:"Plan your study, organize tasks and build useful learning habits."},lessons:["تحديد الأهداف","تقسيم المهام","تنظيم جدول المذاكرة","مراجعة التقدم"]},
{id:12,cat:"general",level:"Beginner",duration:"5 hours",price:179,icon:"◎",ar:{title:"مهارات العرض والتقديم",desc:"جهّز عروضاً واضحة وتعلّم ترتيب الأفكار وتقديمها بثقة."},en:{title:"Presentation Skills",desc:"Build clear presentations and learn to organize and deliver ideas."},lessons:["تحديد فكرة العرض","ترتيب المحتوى","تصميم الشرائح","التقديم والتدرب"]}

];
const translations={
ar:{tagline:"منصتك لبناء مستقبلك الرقمي",navCourses:"الكورسات",navAbout:"عن المنصة",navFaq:"الأسئلة الشائعة",login:"تسجيل الدخول",myLearning:"تعلمي",heroEyebrow:"منصة تعليمية للمستقبل",heroTitle:'حوّل شغفك بالتكنولوجيا<br><em>إلى مهارة تصنع مستقبلك.</em>',heroText:"تعلّم البرمجة ومهارات الكمبيوتر من خلال كورسات عملية، محتوى واضح، ومشاريع تساعدك على تطبيق ما تتعلمه.",browse:"استكشف الكورسات ←",howItWorks:"كيف تعمل المنصة؟",statCourses:"مساراً تعليمياً",statStudents:"متعلم",statRating:"تقييم المتعلمين",learnCard:"تعلّم مهارة جديدة",learnCardSub:"خطوة صغيرة كل يوم",trustText:"ابدأ من الصفر، وتقدّم خطوة بخطوة",coursesEyebrow:"مكتبة التعلم",coursesTitle:'اختر طريقك إلى <em>الاحتراف</em>',coursesText:"كورسات مصممة لتتعلم بالممارسة، مهما كان مستواك.",viewAll:"عرض كل الكورسات ↗",searchPlaceholder:"ابحث عن كورس أو مهارة...",all:"الكل",free:"مجاني",paid:"مدفوع",programming:"برمجة",computer:"كمبيوتر",math:"رياضيات",ai:"ذكاء اصطناعي",general:"كورسات عامة",navContact:"تواصل معنا",contactEyebrow:"تواصل معنا",contactTitle:'عندك سؤال؟ <em>ابعتلنا رسالة</em>',contactText:"اكتب رسالتك وسنستقبلها مباشرة عبر نموذج التواصل.",nameLabel:"الاسم",emailLabel:"البريد الإلكتروني",subjectLabel:"عنوان الرسالة",messageLabel:"الرسالة",sendMessage:"إرسال الرسالة",whyEyebrow:"لماذا Youmir؟",whyTitle:'تعلّم بطريقة تناسب <em>طموحك.</em>',whyText:"مش مجرد فيديوهات؛ تجربة تعليمية منظمة تساعدك تفهم، تطبّق، وتتابع تقدمك.",f1:"شرح عملي وواضح",f1s:"محتوى مرتب من الأساسيات إلى التطبيق.",f2:"تعلّم في أي وقت",f2s:"تابع دروسك بالسرعة والوقت المناسبين لك.",f3:"تابع تقدّمك",f3s:"احتفظ بالكورسات المسجل بها وتقدمك التعليمي.",progressTitle:"رحلتك التعليمية",lesson1:"مقدمة في البرمجة",lesson2:"أساسيات كتابة الكود",lesson3:"التطبيق العملي",ctaEyebrow:"خطوتك الأولى تبدأ الآن",ctaTitle:'مستقبلك الرقمي يبدأ <em>بقرار.</em>',ctaText:"اختر كورسك الأول وابدأ رحلة التعلّم اليوم.",browseNow:"ابدأ التعلّم الآن ↗",faqEyebrow:"هل لديك سؤال؟",faqTitle:'أسئلة <em>شائعة</em>',q1:"هل أحتاج خبرة سابقة للبدء؟",a1:"لا، توجد كورسات تبدأ من الصفر وتشرح الأساسيات خطوة بخطوة.",q2:"هل توجد كورسات مجانية؟",a2:"نعم، يمكنك تصفح الكورسات واختيار المجاني أو المدفوع.",q3:"كيف يمكنني الدفع؟",a3:"واجهة الدفع الحالية تجريبية. يلزم ربط بوابة دفع معتمدة وتفعيلها قبل استقبال أي مدفوعات حقيقية.",copyright:"© 2026 Youmir Programmer. جميع الحقوق محفوظة."},
en:{tagline:"Your platform to build a digital future",navCourses:"Courses",navAbout:"About",navFaq:"FAQ",login:"Log in",myLearning:"My learning",heroEyebrow:"A learning platform for the future",heroTitle:'Turn your passion for tech<br><em>into a skill that shapes your future.</em>',heroText:"Learn programming and computer skills through practical courses, clear lessons and projects that help you apply what you learn.",browse:"Explore courses →",howItWorks:"How it works",statCourses:"learning paths",statStudents:"learners",statRating:"learner rating",learnCard:"Learn a new skill",learnCardSub:"A little progress every day",trustText:"Start from the basics and grow step by step",coursesEyebrow:"Learning library",coursesTitle:'Choose your path to <em>mastery</em>',coursesText:"Practical courses designed for every skill level.",viewAll:"View all courses ↗",searchPlaceholder:"Search courses or skills...",all:"All",free:"Free",paid:"Paid",programming:"Programming",computer:"Computer",math:"Math",ai:"Artificial Intelligence",general:"General courses",navContact:"Contact",contactEyebrow:"Get in touch",contactTitle:'Have a question? <em>Send us a message</em>',contactText:"Write your message and we will receive it through our contact form.",nameLabel:"Name",emailLabel:"Email address",subjectLabel:"Subject",messageLabel:"Message",sendMessage:"Send message",whyEyebrow:"Why Youmir?",whyTitle:'Learn in a way that fits <em>your ambition.</em>',whyText:"More than videos: a structured learning experience to help you understand, practice and track progress.",f1:"Clear, practical lessons",f1s:"Organized content from fundamentals to application.",f2:"Learn on your schedule",f2s:"Study at your own pace, whenever it suits you.",f3:"Track your progress",f3s:"Keep your enrolled courses and learning progress in one place.",progressTitle:"Your learning journey",lesson1:"Introduction to programming",lesson2:"Coding fundamentals",lesson3:"Hands-on practice",ctaEyebrow:"Your first step starts now",ctaTitle:'Your digital future starts <em>with a decision.</em>',ctaText:"Choose your first course and begin learning today.",browseNow:"Start learning now →",faqEyebrow:"Have a question?",faqTitle:'Frequently asked <em>questions</em>',q1:"Do I need prior experience?",a1:"No. Some courses start from zero and explain the fundamentals step by step.",q2:"Are there free courses?",a2:"Yes. Browse the library and choose free or paid courses.",q3:"How can I pay?",a3:"Checkout is currently a demo. Connect and activate a supported payment gateway before accepting real payments.",copyright:"© 2026 Youmir Programmer. All rights reserved."}
};

let courses=[...defaultCourses];
let lang="ar",filter="all",user=null,enrolled=[];
const $=s=>document.querySelector(s);
const SUPABASE_URL="https://kawvllfkdwtccxktqrfd.supabase.co";
// ضع هنا الـ Publishable Key من Supabase > Project Settings > API Keys
const SUPABASE_PUBLISHABLE_KEY="PASTE_YOUR_SB_PUBLISHABLE_KEY_HERE";
const supabaseReady=window.supabase && SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_");
const db=supabaseReady?window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY):null;
function t(k){return translations[lang][k]||k}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function showModal(html){$("#modalContent").innerHTML=html;$("#modalBackdrop").classList.add("show")}
function closeModal(){$("#modalBackdrop").classList.remove("show")}
function safeText(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function courseFromRow(row){
  return {id:row.id,cat:row.category||"general",level:row.level||"Beginner",duration:row.duration||"",price:Number(row.price||0),icon:row.icon||"</>",
    ar:{title:row.title_ar||row.title||"",desc:row.description_ar||row.description||""},
    en:{title:row.title_en||row.title_ar||row.title||"",desc:row.description_en||row.description_ar||row.description||""},
    lessons:Array.isArray(row.lessons)?row.lessons:[]};
}
async function loadCourses(){
  if(db){
    const {data,error}=await db.from("courses").select("*").eq("is_published",true).order("created_at",{ascending:true});
    if(!error && data?.length) courses=data.map(courseFromRow);
    else if(error) console.warn("Supabase courses:",error.message);
  }
  renderCourses();
}
async function refreshUser(){
  if(!db){user=null;updateUser();return}
  const {data:{user:authUser}}=await db.auth.getUser();
  user=authUser;
  enrolled=[];
  if(user){
    const {data,error}=await db.from("enrollments").select("course_id").eq("user_id",user.id);
    if(!error) enrolled=(data||[]).map(x=>x.course_id);
  }
  updateUser();
}
function renderText(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.body.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(translations[lang][k])el.innerHTML=translations[lang][k]});
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
  $("#langBtn").textContent=lang==="ar"?"EN":"عربي";renderCourses();updateUser();
}
function renderCourses(){
  const q=($("#searchInput")?.value||"").toLowerCase();
  const list=courses.filter(c=>(filter==="all"||(filter==="free"&&c.price===0)||(filter==="paid"&&c.price>0)||filter===c.cat)&&
    ((c[lang].title+" "+c[lang].desc+" "+c.cat).toLowerCase().includes(q)));
  $("#courseGrid").innerHTML=list.length?list.map(c=>`<article class="course-card"><div class="course-art"><span class="course-tag">${c.price===0?t("free"):t("paid")}</span><div class="course-icon">${safeText(c.icon)}</div></div><div class="course-body"><div class="course-meta"><span>${t(c.cat)}</span><span>◷ ${safeText(c.duration)}</span></div><h3>${safeText(c[lang].title)}</h3><p>${safeText(c[lang].desc)}</p><div class="course-bottom"><span class="price ${c.price===0?"free":""}">${c.price===0?(lang==="ar"?"مجاناً":"Free"):(c.price+" EGP")}</span><button class="details-btn" onclick="openCourse('${String(c.id)}')">${lang==="ar"?"التفاصيل ←":"Details →"}</button></div></div></article>`).join(""):`<div class="empty">${lang==="ar"?"لا توجد كورسات مطابقة لبحثك.":"No matching courses found."}</div>`;
}
function openCourse(id){
  const c=courses.find(x=>String(x.id)===String(id));if(!c)return;
  const isIn=enrolled.some(x=>String(x)===String(id));
  showModal(`<span class="eyebrow">${t(c.cat)} · ${safeText(c.duration)}</span><h2>${safeText(c[lang].title)}</h2><p>${safeText(c[lang].desc)}</p><h3 style="font-size:13px;margin-top:22px">${lang==="ar"?"محتويات الكورس":"Course curriculum"}</h3>${c.lessons.map((l,i)=>`<div class="lesson-box"><b>${String(i+1).padStart(2,"0")} · ${safeText(l)}</b><small>${lang==="ar"?"درس":"Lesson"}</small></div>`).join("")}<p><b class="price">${c.price===0?(lang==="ar"?"مجاني":"Free"):c.price+" EGP"}</b></p>${isIn?`<button class="btn btn-gold full" onclick="watchCourse('${String(c.id)}')">${lang==="ar"?"ابدأ مشاهدة الدروس":"Start learning"}</button>`:`<button class="btn btn-gold full" onclick="${c.price===0?`enroll('${String(c.id)}')`:`checkout('${String(c.id)}')`}">${c.price===0?(lang==="ar"?"سجّل في الكورس مجاناً":"Enroll for free"):(lang==="ar"?"اشترك الآن":"Enroll now")}</button>`}`);
}
function authModal(mode="login"){
  const signup=mode==="signup";
  showModal(`<span class="eyebrow">${lang==="ar"?"حساب الطالب":"Student account"}</span><h2>${signup?(lang==="ar"?"إنشاء حساب جديد":"Create account"):(lang==="ar"?"تسجيل الدخول":"Log in")}</h2>
  <form id="authForm">${signup?`<label>${lang==="ar"?"الاسم":"Full name"}</label><input id="authName" required maxlength="80" autocomplete="name">`:""}
  <label>${lang==="ar"?"البريد الإلكتروني":"Email"}</label><input id="authEmail" type="email" required autocomplete="email">
  <label>${lang==="ar"?"كلمة المرور (6 أحرف على الأقل)":"Password (at least 6 characters)"}</label><input id="authPassword" type="password" minlength="6" required autocomplete="${signup?"new-password":"current-password"}">
  <p id="authStatus" class="form-status" role="status"></p><button class="btn btn-gold full" type="submit">${signup?(lang==="ar"?"إنشاء الحساب":"Create account"):(lang==="ar"?"دخول":"Log in")}</button></form>
  <p>${signup?(lang==="ar"?"لديك حساب بالفعل؟":"Already have an account?"):(lang==="ar"?"ليس لديك حساب؟":"New here?")} <a href="#" id="switchAuth" style="color:var(--gold)">${signup?(lang==="ar"?"تسجيل الدخول":"Log in"):(lang==="ar"?"إنشاء حساب":"Create account")}</a></p>`);
  $("#switchAuth").onclick=e=>{e.preventDefault();authModal(signup?"login":"signup")};
  $("#authForm").onsubmit=async e=>{
    e.preventDefault();const btn=e.currentTarget.querySelector("button");const status=$("#authStatus");btn.disabled=true;
    status.textContent=lang==="ar"?"جارٍ الاتصال...":"Connecting...";
    if(!db){status.textContent=lang==="ar"?"أضف Publishable Key الصحيح في app.js أولاً.":"Add your valid Supabase Publishable Key in app.js first.";btn.disabled=false;return}
    const email=$("#authEmail").value.trim(),password=$("#authPassword").value;
    let result;
    if(signup) result=await db.auth.signUp({email,password,options:{data:{full_name:$("#authName").value.trim()}}});
    else result=await db.auth.signInWithPassword({email,password});
    if(result.error){status.textContent=result.error.message;btn.disabled=false;return}
    if(signup && !result.data.session){status.textContent=lang==="ar"?"تم إنشاء الحساب. افحص بريدك لتأكيده ثم سجّل الدخول.":"Account created. Check your email to confirm it, then log in.";btn.disabled=false;return}
    await refreshUser();closeModal();toast(lang==="ar"?"تم تسجيل الدخول بنجاح.":"Signed in successfully.");
  };
}
function loginModal(){authModal("login")}
async function enroll(id){
  if(!user){loginModal();toast(lang==="ar"?"سجّل الدخول أولاً.":"Please log in first.");return}
  const c=courses.find(x=>String(x.id)===String(id));if(!c)return;
  if(c.price>0){checkout(id);return}
  const {error}=await db.from("enrollments").upsert({user_id:user.id,course_id:c.id},{onConflict:"user_id,course_id"});
  if(error){toast(lang==="ar"?"تعذر التسجيل: "+error.message:"Enrollment failed: "+error.message);return}
  await refreshUser();closeModal();toast(lang==="ar"?"تم تسجيلك في الكورس.":"You are enrolled!");
}
function checkout(id){
  const c=courses.find(x=>String(x.id)===String(id));if(!c)return;
  if(!user){loginModal();return}
  showModal(`<span class="eyebrow">${lang==="ar"?"إتمام الاشتراك":"Checkout"}</span><h2>${lang==="ar"?"مراجعة الطلب":"Order summary"}</h2><div class="lesson-box"><b>${safeText(c[lang].title)}</b><small>${lang==="ar"?"السعر":"Price"}: ${c.price} EGP</small></div><p>${lang==="ar"?"الدفع الإلكتروني غير مفعّل في هذه النسخة. لم يتم خصم أي مبلغ.":"Online payment is not enabled in this version. No payment has been taken."}</p>`);
}
function watchCourse(id){
  const c=courses.find(x=>String(x.id)===String(id));if(!c)return;
  showModal(`<span class="eyebrow">${lang==="ar"?"منطقة التعلم":"Learning area"}</span><h2>${safeText(c[lang].title)}</h2><div class="video-placeholder"><span>▶</span><b>${lang==="ar"?"مكان مشغل الفيديو":"Video player area"}</b><small>${lang==="ar"?"أضف روابط الدروس إلى قاعدة البيانات لاحقاً.":"Add lesson video URLs to the database later."}</small></div>${c.lessons.map((l,i)=>`<div class="lesson-box"><b>${i+1}. ${safeText(l)}</b></div>`).join("")}`);
}
async function dashboard(){
  if(!user){loginModal();return}
  const list=courses.filter(c=>enrolled.some(x=>String(x)===String(c.id)));
  showModal(`<span class="eyebrow">${lang==="ar"?"مساحة الطالب":"Student area"}</span><h2>${lang==="ar"?"تعلمي":"My learning"}</h2><p>${lang==="ar"?"أهلاً "+safeText(user.user_metadata?.full_name||user.email)+"، هذه الكورسات المسجل بها.":"Welcome "+safeText(user.user_metadata?.full_name||user.email)+". Your enrolled courses."}</p>${list.length?list.map(c=>`<div class="lesson-box"><b>${safeText(c[lang].title)}</b><button class="details-btn" onclick="watchCourse('${String(c.id)}')">${lang==="ar"?"متابعة ←":"Continue →"}</button></div>`).join(""):`<p>${lang==="ar"?"لم تسجل في أي كورس بعد.":"No enrollments yet."}</p>`}<button class="btn btn-outline" onclick="logout()">${lang==="ar"?"تسجيل الخروج":"Log out"}</button>`);
}
async function logout(){if(db)await db.auth.signOut();user=null;enrolled=[];closeModal();updateUser();toast(lang==="ar"?"تم تسجيل الخروج.":"Logged out.")}
function updateUser(){
  const btn=$("#loginBtn");if(!btn)return;
  btn.textContent=user?(lang==="ar"?"حسابي":"My account"):t("login");
  btn.onclick=user?dashboard:loginModal;
}
$("#langBtn").onclick=()=>{lang=lang==="ar"?"en":"ar";renderText()};
$("#loginBtn").onclick=loginModal;$("#dashboardBtn").onclick=dashboard;$("#modalClose").onclick=closeModal;$("#modalBackdrop").onclick=e=>{if(e.target.id==="modalBackdrop")closeModal()};
$("#searchInput").oninput=renderCourses;$("#filters").onclick=e=>{if(!e.target.matches("button"))return;filter=e.target.dataset.filter;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===e.target));renderCourses()};
$("#howBtn").onclick=()=>{document.querySelector("#about").scrollIntoView({behavior:"smooth"});toast(lang==="ar"?"تعلّم، طبّق، وتابع تقدمك.":"Learn, practice and track your progress.")};
$("#menuBtn").onclick=()=>document.querySelector(".topbar nav").classList.toggle("open");
window.openCourse=openCourse;window.enroll=enroll;window.checkout=checkout;window.watchCourse=watchCourse;window.logout=logout;window.dashboard=dashboard;
renderText();
if(!supabaseReady){toast(lang==="ar"?"أضف Publishable Key لتفعيل Supabase.":"Add the Supabase Publishable Key to connect.");}
else{
  refreshUser().then(loadCourses);
}
const contactForm=document.querySelector("#contactForm");
if(contactForm){
  contactForm.addEventListener("submit",async e=>{
    e.preventDefault();const status=$("#formStatus"),submit=contactForm.querySelector('button[type="submit"]');
    const original=submit.textContent;submit.disabled=true;submit.textContent=lang==="ar"?"جارٍ الإرسال...":"Sending...";
    try{
      const payload={name:$("#contactName").value.trim(),email:$("#contactEmail").value.trim(),subject:$("#contactSubject").value.trim(),message:$("#contactMessage").value.trim()};
      if(db){const {error}=await db.from("contact_messages").insert(payload);if(error)throw error;}
      else {const response=await fetch(contactForm.action,{method:"POST",body:new FormData(contactForm),headers:{Accept:"application/json"}});if(!response.ok)throw new Error("Contact form request failed");}
      status.textContent=lang==="ar"?"تم إرسال رسالتك بنجاح.":"Your message was sent successfully.";contactForm.reset();
    }catch(err){status.textContent=(lang==="ar"?"تعذر إرسال الرسالة: ":"Could not send message: ")+(err.message||"");}
    finally{submit.disabled=false;submit.textContent=original;}
  });
}
