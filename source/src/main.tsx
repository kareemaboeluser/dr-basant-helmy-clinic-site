import './style.css';

const steps = [
  { t: 'التواصل', d: 'الاتصال بالعيادة هاتفيًا أو عبر البريد الإلكتروني لتحديد موعد.' },
  { t: 'الاستشارة', d: 'تقييم الحالة ومناقشة الأهداف الصحية معك.' },
  { t: 'الخطة', d: 'خطة علاجية مصمّمة لحالتك، تُبنى على تمرينات وبرنامج غذائي.' },
];

const services: [string, string, string][] = [
  ['العلاج الطبيعي', 'خطط علاجية لتحسين الحركة والأداء الوظيفي.', 'Physical therapy'],
  ['التغذية العلاجية', 'خطط غذائية شخصية لمعالجة مشكلات صحية محددة.', 'Therapeutic nutrition'],
  ['إدارة الوزن', 'برامج لتحقيق وزن صحي والحفاظ عليه.', 'Weight management'],
];

const html = `
<section class="hero">
  <div class="wrap">
    <p class="tag">علاج طبيعي وتغذية علاجية</p>
    <h1>د. بسنت حلمي</h1>
    <p class="sub">أخصائية علاج طبيعي وتغذية علاجية</p>
    <p class="lead">تتخصص في علاج مرضى السمنة والنحافة، بخطة علاج شخصية تشمل تمرينات مصممة وبرنامجًا غذائيًا لتحقيق الوزن المناسب.</p>
  </div>
</section>

<div class="wrap">
  <section class="steps">
    <div class="sec-head"><h2>خطوات الحجز</h2><span class="rule"></span></div>
    <div class="flow">
      ${steps.map((s, i) => `<div class="step"><div class="b"><span class="num">${i + 1}</span><h3>${s.t}</h3></div><p>${s.d}</p></div>`).join('')}
    </div>
  </section>

  <section class="svc">
    <div class="sec-head"><h2>الخدمات</h2><span class="rule"></span></div>
    ${services
      .map(
        ([ar, d, en], i) => `<div class="svc-row"><span class="big">${String(i + 1).padStart(2, '0')}</span><div><h3>${ar}</h3><p>${d}<span class="en">${en}</span></p></div></div>`
      )
      .join('')}
  </section>
</div>

<section class="contact">
  <div class="wrap">
    <div class="cgrid">
      <div>
        <h2>حجز موعد</h2>
        <p>تُحجز المواعيد بالاتصال بالعيادة أو بمراسلتها عبر البريد الإلكتروني.</p>
        <p class="note">لا تنشر العيادة مواعيد عمل ثابتة على موقعها، لذا يُرجى تأكيد الموعد عند الاتصال.</p>
      </div>
      <div>
        <h2>للتواصل</h2>
        <p class="tel"><span class="lat">0102 363 9344</span></p>
        <p class="mail"><span class="lat">drbasantfizyo@gmail.com</span></p>
      </div>
    </div>
  </div>
</section>

<div class="wrap">
  <footer class="foot">
    <p>هذه صفحة عرض غير رسمية أعدّها فريق <span class="lat">Instinct</span> لتقديم تصميم مقترح، وليست الموقع الرسمي للعيادة. الاسم والتخصص والخدمات وخطوات الحجز وبيانات التواصل منشورة على موقع العيادة.</p>
    <p><span class="lat">Demo build 30 · unofficial design proposal</span></p>
  </footer>
</div>
`;

document.getElementById('root')!.innerHTML = html;
