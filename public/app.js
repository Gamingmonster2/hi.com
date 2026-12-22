/* hi.com.ly app.js - bilingual queue MVP */
(() => {
  'use strict';

  // ---------------- i18n ----------------
  const I18N = {
    ar: {
      'hero.eyebrow': 'نظام دور بسيط للأماكن الحقيقية',
      'hero.title1': 'اعرف دورك',
      'hero.title2': 'بدون ما تسأل.',
      'hero.lead': 'امسح الكود فيعطيك رقمك فوراً، أو اكتب الكود يدوياً وتابع دورك من هاتفك. لا حساب. لا تطبيق. لا تعقيد.',
      'hero.create': 'إنشاء صفحة دور',
      'hero.how': 'كيف يعمل؟',
      'join.kicker': 'للزبون',
      'join.title': 'ادخل بكود المكان',
      'join.sub': 'اكتب الكود الذي أعطاك إياه المكان، أو امسح QR وسيأخذ رقمه تلقائياً.',
      'join.label': 'كود المكان',
      'join.button': 'دخول',
      'join.recent': 'أماكن زرتها مؤخراً',
      'create.kicker': 'للمكان / العيادة / المحل',
      'create.title': 'أنشئ صفحة دور لمكانك',
      'create.sub': 'صفحة واحدة برقم وكود وQR. جاهزة خلال ثوانٍ.',
      'create.label': 'اسم المكان',
      'create.typeLabel': 'نوع المكان (للمظهر المناسب)',
      'create.hint': 'يظهر الاسم في صفحة الزبائن. يتم حفظه على هذا الجهاز أيضاً.',
      'create.button': 'إنشاء صفحة الدور',
      'type.clinic': 'عيادة / صحة',
      'type.barber': 'حلاق / صالون',
      'type.restaurant': 'مطعم / كافيه / طلبات',
      'type.government': 'جهة خدمة / حكومي',
      'type.other': 'أخرى',
      'how.eyebrow': 'كيف يعمل',
      'how.title': 'ثلاث خطوات. لا أكثر.',
      'how.1.title': 'المكان ينشئ صفحة',
      'how.1.text': 'يسجّل اسم المكان ويحصل على كود ورمز QR يطبعه على المكتب.',
      'how.2.title': 'الزبون يأخذ رقم',
      'how.2.text': 'يمسح الكود فيُعطى رقمه فوراً، أو يكتب الكود يدوياً.',
      'how.3.title': 'يصل إشعار عند دوره',
      'how.3.text': 'يرى رقمه وحالته على هاتفه، ويُنبَّه داخل الصفحة عندما يقترب دوره.',
      'nav.home': 'الرئيسية',
      'nav.place': 'الدور',
      'nav.theme': 'المظهر',
      'nav.more': 'المزيد',
      'splash.sub': 'نظام دور بسيط وواضح',
      'splash.foot': 'خصوصية بسيطة. بدون حساب. بدون سجل دائم.',
      'side.title': 'الدور',
      'side.sub': 'اعرف دورك بدون ما تسأل.',
      'tabs.all': 'الكل',
      'tabs.recent': 'الأخيرة',
      'tabs.owned': 'أماكني',
      'empty.title': 'لا توجد أماكن بعد',
      'empty.text': 'أنشئ صفحة دور لمكانك أو أدخل كود مكان للمتابعة.',
      'create.open': 'إنشاء صفحة دور',
      'main.eyebrow': 'hi.com.ly',
      'main.title': 'مرحباً',
      'menu.copyLink': 'نسخ رابط المكان',
      'menu.copyCode': 'نسخ الكود',
      'menu.theme': 'تبديل المظهر (ليلي/نهاري)',
      'menu.lang': 'English',
      'menu.clear': 'مسح بيانات هذا الجهاز',
      'menu.staff': 'دخول الموظف',
      'nav.back': 'الرئيسية',
      'place.eyebrow': 'صفحة الدور',
      'place.codeLabel': 'كود المكان',
      'place.live': 'مباشر',
      'place.offline': 'إعادة الاتصال…',
      'place.copyLink': 'نسخ الرابط',
      'place.saveName': 'حفظ',
      'display.kicker': 'للزبون',
      'display.title': 'تابع دورك',
      'display.modeCustomer': 'زبون',
      'display.modeScreen': 'شاشة',
      'display.nowServing': 'الرقم الحالي',
      'display.nowHint': 'لم يبدأ النداء بعد',
      'display.nowHintActive': 'يتم النداء الآن على هذا الرقم',
      'display.takeNumber': 'خذ رقم دور',
      'display.issueNumber': 'أصدر رقماً لشخص',
      'display.issueNote': 'لكبار السن أو من لا يستطيع استخدام هاتفه. الرقم يتسلسل مع كل الأجهزة.',
      'display.issueLabel': 'اسم أو وصف (اختياري)',
      'display.takeNote': 'اضغط مرة واحدة للحصول على رقمك. أمّا الرابط من QR فيأخذ الرقم تلقائياً.',
      'display.yourNumber': 'رقمك',
      'display.waiting': 'بانتظار دورك',
      'display.near': 'اقترب دورك',
      'display.yourTurn': 'حان دورك الآن',
      'display.nextPerson': 'أنت التالي — لا أحد أمامك',
      'display.passed': 'تم تجاوز هذا الرقم',
      'display.missed': 'فاتك الدور',
      'display.newNumber': 'خذ رقم جديد',
      'display.reportMissed': 'أبلغ الموظف',
      'display.cancelTicket': 'إلغاء حجزي',
      'display.cancelledNote': 'تم إلغاء رقمك. يمكنك أخذ رقم جديد إن أردت.',
      'display.enableNotify': 'تنبيه اختياري عند اقتراب دورك',
      'display.notifyEnabled': 'التنبيه مفعّل',
      'display.notifyNote': 'سننبّهك داخل الصفحة عندما يقترب دورك. أبقِ الصفحة مفتوحة أثناء الانتظار.',
      'display.lastIssued': 'آخر رقم',
      'display.waitingCount': 'بالانتظار',
      'staff.kicker': 'للموظف / صاحب المكان',
      'staff.title': 'لوحة التحكم',
      'staff.locked': 'مقفلة',
      'staff.unlocked': 'مفتوحة',
      'staff.show': 'لوحة الموظف',
      'staff.requests': 'طلبات الزبائن',
      'staff.requestItem': 'الرقم {n} فاته الدور ويطلب الدخول',
      'staff.cancellations': 'إلغاءات الزبائن',
      'staff.cancelItem': 'ألغى الزبون الرقم {n}',
      'staff.cancelledBanner': 'تم إلغاء الرقم {n}',
      'staff.cancelAck': 'تم',
      'staff.requestDone': 'تم',
      'staff.issuedTitle': 'أرقام أصدرتها',
      'staff.callNow': 'نادِ الرقم {n} الآن',
      'staff.callNowName': 'نادِ {name} — الرقم {n}',
      'staff.lockText': 'أدخل رمز PIN للتحكم في الأرقام (يظهر عند إنشاء الصفحة).',
      'staff.unlock': 'فتح',
      'staff.current': 'الرقم الحالي',
      'staff.nextLabel': 'التالي',
      'staff.next': 'نداء الرقم التالي',
      'staff.repeat': 'إعادة النداء',
      'staff.prev': 'رجوع رقم',
      'staff.reset': 'تصفير طابور اليوم',
      'staff.note': 'اضغط "التالي" عندما يجهز الدور التالي. يعمل من الهاتف أو الكمبيوتر.',
      'staff.deviceTitle': 'ربط جهاز الموظف (بدون طباعة)',
      'staff.deviceText': 'افتح هذا الرابط على هاتف/كمبيوتر الموظف ليتم ربط لوحة التحكم تلقائياً. لا تشاركه مع الزبائن.',
      'staff.copyDeviceLink': 'نسخ رابط الموظف',
      'staff.deviceQrNote': 'امسح هذا الكود من جهاز الموظف لفتح لوحة التحكم مباشرة.',
      'share.eyebrow': 'مشاركة المكان',
      'share.title': 'رمز QR جاهز للطباعة',
      'share.text': 'اطبع الكود وضعه على المكتب أو المدخل. بمسحها يُعطى الزبون رقمه تلقائياً، ويمكنه أيضاً كتابة الكود يدوياً.',
      'share.linkLabel': 'رابط المكان',
      'share.copy': 'نسخ',
      'share.codeLabel': 'الكود اليدوي',
      'share.codeHint': 'هذا كود المكان؛ يدخله الزبون أو يمسح QR ليأخذ رقمه. ليس رقم الدور المطبوع.',
      'share.displayLabel': 'رابط شاشة العرض',
      'share.displayHint': 'افتحه في متصفح التلفاز أو شاشة الصالة: يعرض الأرقام فقط دون أسماء أو بيانات.',
      'share.downloadQr': 'تحميل QR',
      'tools.kicker': 'أدوات',
      'tools.title': 'إدارة الجلسة على هذا الجهاز',
      'tools.sub': 'تُحفظ بيانات هذا الجهاز في قاعدة بيانات المتصفح (IndexedDB) مع نسخة احتياطية في التخزين المحلي. لا تُحفظ أرقام الزبائن في كلاود فلير.',
      'tools.resetLocal.title': 'مسح بيانات هذا الجهاز',
      'tools.resetLocal.text': 'يمسح الأسماء وأرقامك ورموز الموظفين والأماكن الأخيرة من قاعدة بيانات المتصفح والتخزين المحلي.',
      'tools.resetLocal.btn': 'مسح البيانات المحلية',
      'tools.newPlace.title': 'إنشاء مكان جديد',
      'tools.newPlace.text': 'أنشئ صفحة دور جديدة لمكان آخر بكود مختلف.',
      'tools.newPlace.btn': 'مكان جديد',
      'qrgen.eyebrow': 'أداة مجانية',
      'qrgen.title': 'مولّد رمز QR',
      'qrgen.sub': 'أنشئ رمز QR لأي رابط أو كود مكان. يعمل داخل الموقع ومجاناً.',
      'qrgen.label': 'الرابط أو النص',
      'qrgen.generate': 'إنشاء QR',
      'qrgen.usePlace': 'استخدم رابط المكان الحالي',
      'fb.kicker': 'رأيك يهمنا',
      'fb.title': 'ملاحظة أو بلاغ عن خطأ',
      'fb.text': 'صف المشكلة أو الاقتراح. تصل الرسالة إلى المطوّر عبر Telegram.',
      'fb.kindLabel': 'النوع',
      'fb.kind.feedback': 'ملاحظة',
      'fb.kind.bug': 'خطأ في الموقع',
      'fb.kind.contact': 'تواصل',
      'fb.identityLabel': 'اسمك أو وسيلة تواصل (اختياري)',
      'fb.identityPlaceholder': 'اسم أو رقم واتساب أو بريد',
      'fb.messageLabel': 'الرسالة',
      'fb.messagePlaceholder': 'ماذا حدث؟ وما الذي توقعته؟',
      'fb.send': 'إرسال',
      'fb.sent': 'تم إرسال رسالتك. شكراً!',
      'fb.fail': 'تعذر إرسال الرسالة الآن. حاول لاحقاً.',
      'fb.notConfigured': 'نموذج البلاغ غير مفعّل بعد.',
      'fb.required': 'اكتب رسالتك أولاً.',
      'homeFaq.kicker': 'أسئلة شائعة',
      'homeFaq.title': 'إجابات سريعة قبل أن تبدأ',
      'homeFaq.q1': 'ما هو hi.com.ly؟',
      'homeFaq.a1': 'نظام دور وانتظار بسيط للعيادات والمحلات والخدمات. صاحب المكان ينشئ صفحة، والزبون يمسح رمز QR أو يكتب كود المكان ويتابع رقمه من الهاتف بدون حساب.',
      'homeFaq.q2': 'هل يحتاج الزبون إلى حساب أو تطبيق؟',
      'homeFaq.a2': 'لا. يفتح رابط المكان أو يمسح رمز QR من المتصفح، ويأخذ رقمه فوراً.',
      'homeFaq.q3': 'كيف يأخذ الزبون رقمه؟',
      'homeFaq.a3': 'يمسح رمز QR عند المدخل أو يكتب كود المكان، فيصدر له رقم ويرى كم رقم قبله في الطابور.',
      'homeFaq.q4': 'كم تبقى بيانات الدور؟',
      'homeFaq.a4': 'بيانات الطابور مؤقتة: الجلسة تُصفَّر بعد حوالي 24 ساعة من آخر تغيير، فلا حاجة لحذفها يدوياً.',
      'homeFaq.q5': 'هل يعمل الموقع على الهاتف؟',
      'homeFaq.a5': 'نعم. الموقع مصمم للهاتف أولاً، ويعمل أيضاً على الكمبيوتر وعلى شاشة العرض في الصالة.',
      'homeFaq.q6': 'هل توجد خطط مدفوعة؟',
      'homeFaq.a6': 'الخطة المجانية متاحة الآن. خطط مبتدئ واحترافي ومؤسسات تُفعَّل بكود تفعيل بعد الاتفاق، والدفع حالياً يدوي عبر التواصل.',
      'video.kicker': 'دليل سريع',
      'video.title': 'أنشئ صفحة دورك في دقيقة',
      'video.text': 'فيديوهات قصيرة تشرح الموقع لكل طرف: صاحب المكان، الزبون، والموظف.',
      'video.owner': 'لصاحب المكان',
      'video.customer': 'للزبون',
      'video.staff': 'للموظف',
      'firstRun.kicker': 'ابدأ من هنا',
      'firstRun.title': 'صفحتك جاهزة. هذه الخطوات الأربع.',
      'firstRun.close': 'إغلاق',
      'firstRun.1.title': 'اعرض الرابط أو رمز QR عند المدخل',
      'firstRun.1.text': 'الزبون يمسحه فيأخذ رقمه بدون ما يسأل أحداً.',
      'firstRun.copyLink': 'نسخ الرابط',
      'firstRun.showQr': 'عرض QR',
      'firstRun.2.title': 'افتح لوحة الموظف على جهاز الاستقبال',
      'firstRun.2.text': 'نادِ الرقم التالي، أعِد النداء، أو صفّر الطابور.',
      'firstRun.staff': 'لوحة الموظف',
      'firstRun.3.title': 'اعرض الأرقام على شاشة',
      'firstRun.3.text': 'افتح رابط الشاشة على تلفاز أو كمبيوتر في الصالة.',
      'firstRun.display': 'فتح شاشة العرض',
      'firstRun.4.title': 'فعّل الإشعارات على هاتف الزبون',
      'firstRun.4.text': 'حتى يصله دوره ولو كان الهاتف مقفلاً.',
      'footer.tag': 'نظام دور بسيط وواضح.',
      'footer.qr': 'مولّد QR',
      'footer.clear': 'مسح البيانات المحلية',
      'footer.note': 'تُحذف بيانات كل مكان تلقائياً بعد 24 ساعة من آخر تغيير.',
      'err.nameRequired': 'اكتب اسم المكان أولاً.',
      'err.maxPlaces': 'الحد الأقصى مكانان على هذا الجهاز. احذف مكاناً قديماً أولاً.',
      'err.codeRequired': 'أدخل كود المكان.',
      'err.notFound': 'لم نجد هذا المكان. تأكد من الكود أو أنشئ مكاناً جديداً.',
      'err.generic': 'حدث خطأ. حاول مرة أخرى.',
      'app.error': 'حدث خطأ غير متوقع. إن تكرر، حدّث الصفحة.',
      'err.pin': 'رمز PIN غير صحيح.',
      'err.create': 'تعذر إنشاء الصفحة. حاول مرة أخرى.',
      'err.queueFull': 'الطابور ممتلئ (100 رقم). تواصل مع إدارة الموقع لزيادة طول الطابور.',
      'err.cancelCooldown': 'يمكنك المحاولة بعد {min} دقيقة، أو توجه إلى الموظف المسؤول ليأخذ لك رقماً جديداً.',
      'msg.created': 'تم إنشاء صفحة المكان.',
      'msg.copied': 'تم نسخ الرابط.',
      'msg.copiedCode': 'تم نسخ الكود.',
      'msg.ticket': 'تم أخذ رقمك بنجاح.',
      'msg.autoTicket': 'تم أخذ رقمك تلقائياً. أنت الآن تنتظر.',
      'msg.reset': 'تم تصفير الطابور.',
      'msg.reported': 'تم إبلاغ الموظف.',
      'msg.cancelled': 'تم إلغاء رقمك.',
      'msg.cancelWarning': 'تحذير: بعد الإلغاء الثالث ستنتظر ساعة أو تتوجه إلى الموظف المسؤول.',
      'msg.cancelCooldown': 'توقف مؤقت: بعد ساعة يمكنك المواصلة، أو توجه إلى الموظف المسؤول وسيعطيك رقماً جديداً.',
      'msg.cancelFail': 'تعذر إلغاء الرقم. حاول مرة أخرى.',
      'msg.reportFail': 'تعذر إبلاغ الموظف. حاول مرة أخرى.',
      'msg.recall': 'تم إعادة النداء.',
      'msg.newNumber': 'تم أخذ رقم جديد.',
      'msg.issued': 'تم إصدار الرقم {n}.',
      'msg.cleared': 'تم مسح البيانات المحلية من هذا الجهاز.',
      'msg.notifyOn': 'سيتم تنبيهك عندما يقترب دورك.',
      'msg.pushOn': 'تم تفعيل الإشعارات. ستصلك حتى والشاشة مقفلة.',
      'push.note': 'فعّل الإشعارات ليصلك دورك حتى والهاتف مقفل.',
      'push.noteStaff': 'فعّل الإشعارات لتصلك الإلغاءات والطلبات حتى لو قفلت الشاشة.',
      'push.enable': 'تفعيل',
      'push.enabled': 'الإشعارات مفعّلة على هذا الجهاز.',
      'push.test': 'اختبار',
      'msg.notifyBlocked': 'اسمح بالإشعارات من المتصفح لتفعيل التنبيه.',
      'msg.notifyUnsupported': 'المتصفح لا يدعم الإشعارات. اترك الصفحة مفتوحة وسننبّهك داخلها.',
      'msg.staffUnlocked': 'تم فتح لوحة التحكم.',
      'msg.nameSaved': 'تم حفظ الاسم.',
      'status.next': 'أنت التالي. لا أحد أمامك.',
      'status.ahead.one': 'أمامك شخص واحد.',
      'status.ahead.two': 'أمامك شخصان.',
      'status.ahead.many': 'أمامك {n} أشخاص.',
      'status.ahead.other': 'أمامك {n} شخص.',
      'status.turn': 'دورك الآن. توجه للمكان.',
      'status.passed': 'تم تجاوز هذا الرقم.',
      'status.missed': 'تم نداء رقمك ولم تحضر. خذ رقماً جديداً أو أبلغ الموظف.',
      'status.waiting': 'بانتظار دورك.',
      'notify.title': 'اقترب دورك',
      'notify.body': 'دورك رقم {n} في {place}. الرقم الحالي {current}.',
      'notify.turnTitle': 'حان دورك الآن',
      'call.banner': 'نداء على الرقم {n}',
      'call.bannerMine': 'حان دورك! الرقم {n}',
      'call.spoken': 'الرقم {n}، يرجى التوجه إلى المكتب',
      'call.staffBanner': 'دور الرقم {n} — نادِ صاحب الرقم',
      'call.staffBannerName': 'دور {name} — الرقم {n}',
      'notify.turnBody': 'رقم {n} في {place}. توجه الآن.',
      'confirm.reset': 'هل تريد تصفير طابور اليوم؟ سيتم حذف الأرقام الحالية.',
      'confirm.cancelTicket': 'هل تريد إلغاء رقمك؟ سيخرج من الطابور.',
      'confirm.clearLocal': 'هل تريد مسح البيانات المحلية من هذا المتصفح؟',
      'confirm.forgetPlace': 'حذف المكان {code} من هذا الجهاز؟ (نسخة الخادم تُحذف تلقائياً بعد 24 ساعة)',
      'place.delete': 'حذف هذا المكان من الجهاز',
      'place.defaultName': 'مكان بدون اسم',
      'place.notSet': '—',
      'menu.pro': 'النسخة الاحترافية',
      'menu.contact': 'تواصل معنا',
      'pro.badge': 'قريباً',
      'pro.eyebrow': 'النسخة الاحترافية',
      'pro.title': 'طابورك',
      'pro.title2': 'كما تحب.',
      'pro.lead': 'باقة للمؤسسات والعيادات: نطاق خاص، شعارك، أوضاع شاشة مرنة، تصدير، ودعم فني. نعمل عليها الآن وستُفتح بعد أول مجموعة زبائن حقيقيين.',
      'pro.contactBtn': 'تواصل لمعرفة الأسعار',
      'pro.back': 'رجوع',
      'pro.tiersKicker': 'الاشتراكات',
      'pro.tiersTitle': 'باقات تناسب حجمك',
      'pro.tiersSub': 'المجاني مكانان، والمدفوع يرفع العدد والميزات. الأسعار تُحدد لاحقاً.',
      'pro.tier.simple': 'مجاني',
      'pro.tier.simpleText': 'مكانان على هذا الجهاز، مع QR وطابور ولوحة موظف.',
      'pro.tier.starter': 'مبتدئ',
      'pro.tier.starterText': '5 أماكن + نطاق فرعي وشعار وتخصيص بسيط.',
      'pro.tier.pro': 'احترافي',
      'pro.tier.proText': '10 أماكن + أوضاع شاشة، تصدير الطابور، عدة موظفين ودعم أولوية.',
      'pro.tier.enterprise': 'مؤسسات',
      'pro.tier.enterpriseText': 'حتى 100 مكان + إعادة بيع (White-label) وتخصيص عبر الوكالة.',
      'pro.now': 'متاح الآن',
      'pro.soon': 'قريباً',
      'pro.featuresKicker': 'ماذا ستضيف',
      'pro.featuresTitle': 'ميزات تستحق الدفع',
      'pro.f.domain.title': 'نطاق فرعي',
      'pro.f.domain.text': 'نطاق فرعي خاص بالمؤسسة أو العيادة.',
      'pro.f.logo.title': 'شعارك',
      'pro.f.logo.text': 'رفع الشعار الخاص بك داخل الصفحة.',
      'pro.f.display.title': 'أوضاع الشاشة',
      'pro.f.display.text': 'ألوان وأرقام وأوضاع عرض مخصصة.',
      'pro.f.export.title': 'تصدير الجلسات',
      'pro.f.export.text': 'تصدير سجل الطابور بصيغة CSV/PDF.',
      'pro.f.database.title': 'قاعدة بيانات دائمة',
      'pro.f.database.text': 'سجل 30/90 يوماً مع تصدير، بدل حذف 24 ساعة.',
      'pro.f.share.title': 'مشاركة بين الأجهزة',
      'pro.f.share.text': 'روابط جاهزة عبر واتساب أو إيميل للوحة الموظف والشاشة والزبون.',
      'pro.f.support.title': 'دعم أولوية',
      'pro.f.support.text': 'دعم فني وأولوية في الإصلاحات.',
      'pro.f.agency.title': 'تخصيص عبر الوكالة',
      'pro.f.agency.text': 'تعديلات حسب طلبك من فريقنا.',
      'pro.f.qr.title': 'QR جاهز',
      'pro.f.qr.text': 'طباعة QR وتجهيز لوحة العرض.',
      'pro.f.teams.title': 'عدة موظفين',
      'pro.f.teams.text': 'صلاحيات وأجهزة متعددة للموظفين.',
      'pro.payKicker': 'الدفع',
      'pro.payTitle': 'طرق الدفع',
      'pro.payNote': 'الأسعار لم تُحدد بعد. التفاصيل تُناقش عند التواصل.',
      'pro.pay.cash': 'كاش عند الاستلام أو عبر مندوب الشركة',
      'pro.pay.bank': 'تحويل إلى الحساب البنكي',
      'pro.pay.instant': 'الدفع الفوري من المصرف',
      'pro.contactKicker': 'تواصل',
      'pro.contactTitle': 'تواصل معنا',
      'pro.contactText': 'أرسل ملاحظتك أو اسم عيادتك من نموذج التواصل في الصفحة الرئيسية، وسنعاود الاتصال بك. قناة تيليجرام ستُضاف قريباً.'

    },
    en: {
      'hero.eyebrow': 'A simple queue system for real places',
      'hero.title1': 'Know your turn',
      'hero.title2': 'without asking.',
      'hero.lead': 'Scan the code and your number is taken instantly, or type the code and follow your turn on your phone. No account. No app. No fuss.',
      'hero.create': 'Create queue page',
      'hero.how': 'How it works',
      'join.kicker': 'For customers',
      'join.title': 'Enter the place code',
      'join.sub': 'Type the code the place gave you, or scan the QR and your number is taken automatically.',
      'join.label': 'Place code',
      'join.button': 'Enter',
      'join.recent': 'Recently visited',
      'create.kicker': 'For a clinic / shop / service',
      'create.title': 'Create a queue page for your place',
      'create.sub': 'One page with a number, code, and QR. Ready in seconds.',
      'create.label': 'Place name',
      'create.typeLabel': 'Place type (for a suitable look)',
      'create.hint': 'Shown on the customer page. It is also saved on this device.',
      'create.button': 'Create queue page',
      'type.clinic': 'Clinic / health',
      'type.barber': 'Barber / salon',
      'type.restaurant': 'Restaurant / cafe / pickup',
      'type.government': 'Service office / government',
      'type.other': 'Other',
      'how.eyebrow': 'How it works',
      'how.title': 'Three steps. Nothing more.',
      'how.1.title': 'The place creates a page',
      'how.1.text': 'Add the place name and get a code and QR to print at the desk.',
      'how.2.title': 'The customer takes a number',
      'how.2.text': 'They scan the code and get a number instantly, or type the code manually.',
      'how.3.title': 'They get notified at their turn',
      'how.3.text': 'They see their number and status on the phone, with an in-page alert when their turn is near.',
      'nav.home': 'Home',
      'nav.place': 'Queue',
      'nav.theme': 'Theme',
      'nav.more': 'More',
      'splash.sub': 'A simple, clear queue system',
      'splash.foot': 'Simple privacy. No account. No permanent log.',
      'side.title': 'Queue',
      'side.sub': 'Know your turn without asking.',
      'tabs.all': 'All',
      'tabs.recent': 'Recent',
      'tabs.owned': 'My places',
      'empty.title': 'No places yet',
      'empty.text': 'Create a queue page for your place, or enter a place code to follow.',
      'create.open': 'Create queue page',
      'main.eyebrow': 'hi.com.ly',
      'main.title': 'Welcome',
      'menu.copyLink': 'Copy place link',
      'menu.copyCode': 'Copy code',
      'menu.theme': 'Toggle theme (dark/light)',
      'menu.lang': 'العربية',
      'menu.clear': 'Clear this device data',
      'menu.staff': 'Staff access',
      'nav.back': 'Home',
      'place.eyebrow': 'Queue page',
      'place.codeLabel': 'Place code',
      'place.live': 'Live',
      'place.offline': 'Reconnecting…',
      'place.copyLink': 'Copy link',
      'place.saveName': 'Save',
      'display.kicker': 'For customers',
      'display.title': 'Follow your turn',
      'display.modeCustomer': 'Customer',
      'display.modeScreen': 'Screen',
      'display.nowServing': 'Now serving',
      'display.nowHint': 'Calling has not started yet',
      'display.nowHintActive': 'This number is being called now',
      'display.takeNumber': 'Take a number',
      'display.issueNumber': 'Issue a number for someone',
      'display.issueNote': 'For elderly people or anyone who cannot use their phone. Numbers continue across all devices.',
      'display.issueLabel': 'Name or note (optional)',
      'display.takeNote': 'Tap once to get your number. QR links take it automatically.',
      'display.yourNumber': 'Your number',
      'display.waiting': 'Waiting for your turn',
      'display.near': 'Your turn is near',
      'display.yourTurn': 'It is your turn now',
      'display.nextPerson': 'You are next — nobody ahead of you',
      'display.passed': 'This number has passed',
      'display.missed': 'You missed your turn',
      'display.newNumber': 'Take a new number',
      'display.reportMissed': 'Tell the staff',
      'display.cancelTicket': 'Cancel my number',
      'display.cancelledNote': 'Your number was cancelled. You can take a new one if you want.',
      'display.enableNotify': 'Optional alert when your turn is near',
      'display.notifyEnabled': 'Notifications enabled',
      'display.notifyNote': 'We will alert you inside this page when your turn is near. Keep it open while you wait.',
      'display.lastIssued': 'Last number',
      'display.waitingCount': 'Waiting',
      'staff.kicker': 'For staff / owner',
      'staff.title': 'Control panel',
      'staff.locked': 'Locked',
      'staff.unlocked': 'Unlocked',
      'staff.show': 'Staff panel',
      'staff.requests': 'Customer requests',
      'staff.requestItem': 'Number {n} missed the turn and asks to enter',
      'staff.cancellations': 'Customer cancellations',
      'staff.cancelItem': 'Customer cancelled number {n}',
      'staff.cancelledBanner': 'Number {n} was cancelled',
      'staff.cancelAck': 'Done',
      'staff.requestDone': 'Done',
      'staff.issuedTitle': 'Numbers you issued',
      'staff.callNow': 'Call number {n} now',
      'staff.callNowName': 'Call {name} — number {n}',
      'staff.lockText': 'Enter the PIN to control the queue (shown when the page was created).',
      'staff.unlock': 'Unlock',
      'staff.current': 'Current number',
      'staff.nextLabel': 'Next',
      'staff.next': 'Call next number',
      'staff.repeat': 'Call again',
      'staff.prev': 'Previous number',
      'staff.reset': 'Reset today\'s queue',
      'staff.note': 'Press “Next” when the next person is ready. Works from phone or computer.',
      'staff.deviceTitle': 'Link a staff device (no printing)',
      'staff.deviceText': 'Open this link on the staff phone/computer to connect the control panel automatically. Do not share it with customers.',
      'staff.copyDeviceLink': 'Copy staff link',
      'staff.deviceQrNote': 'Scan this code from the staff device to open the control panel directly.',
      'share.eyebrow': 'Share this place',
      'share.title': 'A QR code ready to print',
      'share.text': 'Print it and place it at the desk. Scanning gives the customer a number automatically; typing the code also works.',
      'share.linkLabel': 'Place link',
      'share.copy': 'Copy',
      'share.codeLabel': 'Manual code',
      'share.codeHint': 'This is the place code; the customer enters it or scans the QR to get a number. It is not a printed turn number.',
      'share.displayLabel': 'Display screen link',
      'share.displayHint': 'Open it on the TV browser or the lobby screen: it shows numbers only, no names or data.',
      'share.downloadQr': 'Download QR',
      'tools.kicker': 'Tools',
      'tools.title': 'Manage this device session',
      'tools.sub': 'This device data is stored in the browser database (IndexedDB) with a localStorage mirror. Queue data is not stored in Cloudflare permanently.',
      'tools.resetLocal.title': 'Clear this device data',
      'tools.resetLocal.text': 'Removes saved names, your numbers, staff keys, and recent places from the browser database and storage.',
      'tools.resetLocal.btn': 'Clear local data',
      'tools.newPlace.title': 'Create a new place',
      'tools.newPlace.text': 'Create a new queue page for another place with a different code.',
      'tools.newPlace.btn': 'New place',
      'qrgen.eyebrow': 'Free tool',
      'qrgen.title': 'QR code generator',
      'qrgen.sub': 'Create a QR code for any link or place code. Free and built into the site.',
      'qrgen.label': 'Link or text',
      'qrgen.generate': 'Generate QR',
      'qrgen.usePlace': 'Use current place link',
      'fb.kicker': 'Your feedback matters',
      'fb.title': 'Feedback or a bug report',
      'fb.text': 'Describe the problem or idea. The message reaches the developer through Telegram.',
      'fb.kindLabel': 'Type',
      'fb.kind.feedback': 'Feedback',
      'fb.kind.bug': 'Bug report',
      'fb.kind.contact': 'Contact',
      'fb.identityLabel': 'Your name or contact (optional)',
      'fb.identityPlaceholder': 'Name, WhatsApp number, or email',
      'fb.messageLabel': 'Message',
      'fb.messagePlaceholder': 'What happened? What did you expect?',
      'fb.send': 'Send',
      'fb.sent': 'Your message was sent. Thank you!',
      'fb.fail': 'Could not send the message now. Try again later.',
      'fb.notConfigured': 'The report form is not enabled yet.',
      'fb.required': 'Write your message first.',
      'homeFaq.kicker': 'FAQ',
      'homeFaq.title': 'Quick answers before you start',
      'homeFaq.q1': 'What is hi.com.ly?',
      'homeFaq.a1': 'A simple queue and turn-number system for clinics, shops and services. The place owner creates a page, and customers scan a QR code or type the place code to follow their number on a phone with no account.',
      'homeFaq.q2': 'Does the customer need an account or an app?',
      'homeFaq.a2': 'No. They open the place link or scan the QR code in the browser and get their number right away.',
      'homeFaq.q3': 'How does a customer get a number?',
      'homeFaq.a3': 'They scan the QR code at the entrance or type the place code, and they get a number plus how many numbers are ahead.',
      'homeFaq.q4': 'How long is queue data kept?',
      'homeFaq.a4': 'Queue data is temporary: the session resets about 24 hours after the last change, so there is nothing to delete by hand.',
      'homeFaq.q5': 'Does it work on a phone?',
      'homeFaq.a5': 'Yes. It is mobile-first and also works on a computer and on the lobby display screen.',
      'homeFaq.q6': 'Are there paid plans?',
      'homeFaq.a6': 'The free plan is available now. Starter, Professional and Enterprise plans are enabled with an activation code after agreement; payment is currently handled manually through contact.',
      'video.kicker': 'Quick guide',
      'video.title': 'Create your queue page in a minute',
      'video.text': 'Short videos for each side: the owner, the customer, and the staff.',
      'video.owner': 'For the owner',
      'video.customer': 'For the customer',
      'video.staff': 'For the staff',
      'firstRun.kicker': 'Start here',
      'firstRun.title': 'Your page is ready. These four steps.',
      'firstRun.close': 'Close',
      'firstRun.1.title': 'Show the link or QR code at the entrance',
      'firstRun.1.text': 'Customers scan it and get a number without asking anyone.',
      'firstRun.copyLink': 'Copy link',
      'firstRun.showQr': 'Show QR',
      'firstRun.2.title': 'Open the staff panel at the desk',
      'firstRun.2.text': 'Call the next number, recall, or reset the queue.',
      'firstRun.staff': 'Staff panel',
      'firstRun.3.title': 'Show the numbers on a screen',
      'firstRun.3.text': 'Open the display link on a TV or computer in the waiting area.',
      'firstRun.display': 'Open display',
      'firstRun.4.title': 'Turn on notifications on the customer phone',
      'firstRun.4.text': 'So their turn arrives even when the phone is locked.',
      'footer.tag': 'A simple, clear queue system.',
      'footer.qr': 'QR generator',
      'footer.clear': 'Clear local data',
      'footer.note': 'Each place is deleted automatically 24 hours after its last change.',
      'err.nameRequired': 'Please enter the place name first.',
      'err.maxPlaces': 'You can keep 2 places on this device. Delete an old one first.',
      'err.codeRequired': 'Enter the place code.',
      'err.notFound': 'We could not find this place. Check the code, or create a new place.',
      'err.generic': 'Something went wrong. Please try again.',
      'app.error': 'Something unexpected happened. If it repeats, reload the page.',
      'err.pin': 'Incorrect PIN.',
      'err.create': 'Could not create the page. Please try again.',
      'err.queueFull': 'The queue is full (100 numbers). Please contact the site admin to extend it.',
      'err.cancelCooldown': 'You can try again in {min} minutes, or go to the staff member to get a new number.',
      'msg.created': 'The place page was created.',
      'msg.copied': 'Link copied.',
      'msg.copiedCode': 'Code copied.',
      'msg.ticket': 'Your number is ready.',
      'msg.autoTicket': 'Your number was taken automatically. You are now waiting.',
      'msg.reset': 'The queue was reset.',
      'msg.reported': 'The staff was notified.',
      'msg.cancelled': 'Your number was cancelled.',
      'msg.cancelWarning': 'Warning: after a third cancellation you will wait an hour or go to the staff member.',
      'msg.cancelCooldown': 'Paused: you can continue in an hour, or go to the staff member for a new number.',
      'msg.cancelFail': 'Could not cancel the number. Try again.',
      'msg.reportFail': 'Could not notify the staff. Try again.',
      'msg.recall': 'The number was called again.',
      'msg.newNumber': 'A new number was taken.',
      'msg.issued': 'Number {n} was issued.',
      'msg.cleared': 'Local data was cleared from this device.',
      'msg.notifyOn': 'You will be notified when your turn is near.',
      'msg.pushOn': 'Notifications enabled. They arrive even when the screen is locked.',
      'push.note': 'Enable notifications to get your turn even when the phone is locked.',
      'push.noteStaff': 'Enable notifications for cancellations and requests even when the screen is locked.',
      'push.enable': 'Enable',
      'push.enabled': 'Notifications are on for this device.',
      'push.test': 'Test',
      'msg.notifyBlocked': 'Allow browser notifications to enable alerts.',
      'msg.notifyUnsupported': 'This browser does not support notifications. Keep the page open and we will alert you inside it.',
      'msg.staffUnlocked': 'Control panel unlocked.',
      'msg.nameSaved': 'Name saved.',
      'status.next': 'You are next. Nobody is ahead of you.',
      'status.ahead.one': 'One person ahead of you.',
      'status.ahead.two': 'Two people ahead of you.',
      'status.ahead.many': '{n} people ahead of you.',
      'status.ahead.other': '{n} people ahead of you.',
      'status.turn': 'It is your turn now. Please head to the desk.',
      'status.passed': 'This number has passed.',
      'status.missed': 'Your number was called but you were not there. Take a new number or tell the staff.',
      'status.waiting': 'Waiting for your turn.',
      'notify.title': 'Your turn is near',
      'notify.body': 'Your number {n} at {place}. Now serving {current}.',
      'notify.turnTitle': 'It is your turn now',
      'call.banner': 'Now calling number {n}',
      'call.bannerMine': 'It is your turn! Number {n}',
      'call.spoken': 'Number {n}, please go to the desk',
      'call.staffBanner': 'Number {n} is up — call them now',
      'call.staffBannerName': '{name} is up — number {n}',
      'notify.turnBody': 'Number {n} at {place}. Please go now.',
      'confirm.reset': 'Reset today\'s queue? Current numbers will be cleared.',
      'confirm.cancelTicket': 'Cancel your number? You will leave the queue.',
      'confirm.clearLocal': 'Clear local data from this browser?',
      'confirm.forgetPlace': 'Remove place {code} from this device? (The server copy expires after 24 hours.)',
      'place.delete': 'Remove this place from this device',
      'place.defaultName': 'Unnamed place',
      'place.notSet': '—',
      'menu.pro': 'Pro version',
      'menu.contact': 'Contact us',
      'pro.badge': 'Soon',
      'pro.eyebrow': 'Pro version',
      'pro.title': 'Your queue,',
      'pro.title2': 'your way.',
      'pro.lead': 'A plan for clinics and businesses: your own domain, logo, flexible display modes, export and technical support. We are building it now and will open it after the first real customers.',
      'pro.contactBtn': 'Contact for pricing',
      'pro.back': 'Back',
      'pro.tiersKicker': 'Plans',
      'pro.tiersTitle': 'Plans that fit your size',
      'pro.tiersSub': 'Free includes two places; paid plans add more places and features. Pricing later.',
      'pro.tier.simple': 'Free',
      'pro.tier.simpleText': 'Two places on this device, with QR, queue and staff panel.',
      'pro.tier.starter': 'Starter',
      'pro.tier.starterText': '5 places + subdomain, logo and light customization.',
      'pro.tier.pro': 'Professional',
      'pro.tier.proText': '10 places + display modes, queue export, multiple staff and priority support.',
      'pro.tier.enterprise': 'Enterprise',
      'pro.tier.enterpriseText': 'Up to 100 places + resale (white-label) and agency customization.',
      'pro.now': 'Available now',
      'pro.soon': 'Soon',
      'pro.featuresKicker': 'What Pro adds',
      'pro.featuresTitle': 'Features worth paying for',
      'pro.f.domain.title': 'Subdomain',
      'pro.f.domain.text': 'A subdomain for your clinic or organization.',
      'pro.f.logo.title': 'Your logo',
      'pro.f.logo.text': 'Upload your own logo into the page.',
      'pro.f.display.title': 'Display modes',
      'pro.f.display.text': 'Custom colors, numbers and screen layouts.',
      'pro.f.export.title': 'Session export',
      'pro.f.export.text': 'Export the queue history as CSV/PDF.',
      'pro.f.database.title': 'Persistent database',
      'pro.f.database.text': '30/90-day history with export instead of 24-hour deletion.',
      'pro.f.share.title': 'Share across devices',
      'pro.f.share.text': 'Ready links via WhatsApp or email for the staff panel, display and customer.',
      'pro.f.support.title': 'Priority support',
      'pro.f.support.text': 'Technical support and faster fixes.',
      'pro.f.agency.title': 'Agency customization',
      'pro.f.agency.text': 'Changes made by our team on request.',
      'pro.f.qr.title': 'QR ready',
      'pro.f.qr.text': 'QR printing and display setup.',
      'pro.f.teams.title': 'Multiple staff',
      'pro.f.teams.text': 'Roles and multiple staff devices.',
      'pro.payKicker': 'Payment',
      'pro.payTitle': 'Payment methods',
      'pro.payNote': 'Pricing is not set yet. Details are discussed on contact.',
      'pro.pay.cash': 'Cash on delivery or through a company representative',
      'pro.pay.bank': 'Bank transfer',
      'pro.pay.instant': 'Instant payment from your bank',
      'pro.contactKicker': 'Contact',
      'pro.contactTitle': 'Contact us',
      'pro.contactText': 'Send your note or clinic name through the contact form on the home page and we will get back to you. A Telegram channel will be added soon.'

    }
  };

  const $ = (s, ctx=document) => ctx.querySelector(s);
  const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));

  const DAY_MS = 24 * 60 * 60 * 1000;
  const VAPID_PUBLIC_KEY = 'BCxPqxd5qRBuem8bUX-3yqreS62BTUffPBuCTJKBreaMtxkJXhYdgTlCxrLwPDe7FVUkKN5ZOGa8wviIT-xQ99Q';
  const APP_VERSION = 'v3';

  const state = {
    lang: localStorage.getItem('hi_lang') || 'ar',
    theme: localStorage.getItem('hi_theme') || 'light',
    route: { name: 'home', code: null },
    place: null,           // public place data
    staffToken: null,      // for current place
    myTicket: null,        // number for current place
    localCache: {},        // IndexedDB mirror for fast synchronous reads
    autoTicketAttempted: '',
    pollTimer: null,
    notifiedNear: false,
    notifiedTurn: false,
    audioReady: false,
    lastRecallSeq: null,
    lastCancelSeq: null,
    lastStaffCurrent: null,
    reportedTicket: null,
    pendingCancelAck: 0,
    callBannerTimer: null,
  };

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.ar;
    let str = dict[key] ?? (I18N.en[key] ?? key);
    if (vars) {
      for (const [k, v] of Object.entries(vars)) str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  }

  function applyLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'ar';
    localStorage.setItem('hi_lang', state.lang);
    const html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    html.dataset.lang = state.lang;
    document.title = state.lang === 'ar'
      ? 'hi.com.ly — نظام دور وانتظار بسيط | Queue & Turn'
      : 'hi.com.ly — Simple Queue & Turn System';
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.content = state.lang === 'ar'
      ? 'نظام بسيط لإدارة أرقام الدور والانتظار للعيادات والمحلات والخدمات. امسح الكود واعرف دورك بدون ما تسأل.'
      : 'A simple queue number system for clinics, shops, and services. Scan the code and know your turn without asking.';
    $$('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    $$('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.placeholder = t(key);
    });
    // placeholders
    const placeName = $('#placeName');
    if (placeName) placeName.placeholder = state.lang === 'ar' ? 'مثال: عيادة الابتسامة' : 'Example: Smile Clinic';
    const joinCode = $('#joinCode');
    if (joinCode) joinCode.placeholder = '23';
    const qrInput = $('#qrInput');
    if (qrInput) qrInput.placeholder = `${window.location.origin}/p/23?auto=1`;
    const langLabel = $('#langToggleLabel');
    if (langLabel) langLabel.textContent = state.lang === 'ar' ? 'English' : 'العربية';
    // refresh dynamic bits
    renderPlace();
    renderRecent();
    updateTicketUI();
  }
  // ---------------- utilities ----------------
  function toastApiError(e) {
    if (e && e.status === 409 && e.data && e.data.error === 'queue_full') {
      toast(t('err.queueFull'));
    } else if (e && e.status === 429 && e.data && e.data.error === 'cancel_cooldown') {
      const mins = Math.max(1, Math.ceil((Number(e.data.retryAt || 0) - Date.now()) / 60000));
      toast(t('err.cancelCooldown', { min: fmtNum(mins) }));
    } else {
      toast(t('err.generic'));
    }
  }

  function toast(msg) {
    const wrap = $('#toastWrap');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.remove(); }, 3400);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function fmtNum(n) {
    if (state.lang === 'ar') {
      try { return new Intl.NumberFormat('ar-LY').format(n); } catch { return String(n); }
    }
    return String(n);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    ta.remove(); return ok;
  }

  function displayNum(n) {
    const value = Number(n) || 0;
    return value > 0 ? fmtNum(value) : t('place.notSet');
  }

  function hostLabel() {
    try { return new URL(placeUrl('')).host; } catch { return window.location.host; }
  }

  // QR/customers always open the place with ?auto=1 so a normal person
  // scans the code and gets a number without doing anything else.
  function placeUrl(code) {
    const base = window.location.origin;
    return `${base}/p/${encodeURIComponent(code)}?auto=1`;
  }

  // Read-only screen for a TV or lobby monitor: numbers only, no customer data.
  function displayUrl(code) {
    return `${window.location.origin}/display/${encodeURIComponent(code)}`;
  }

  function localKey(code) { return `hi_place_${code}`; }
  function autoKey(code) { return `hi_auto_${code}`; }

  // ---------------- browser database (IndexedDB + localStorage mirror) ----------------
  let localDbPromise = null;

  function openLocalDb() {
    if (localDbPromise) return localDbPromise;
    localDbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('no_indexeddb'));
      const req = indexedDB.open('hi-queue-local', 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('idb_error'));
    }).catch(err => { localDbPromise = null; throw err; });
    return localDbPromise;
  }

  function idbRun(mode, fn) {
    return openLocalDb().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction('kv', mode);
      const store = tx.objectStore('kv');
      let result;
      try { result = fn(store); } catch (e) { reject(e); return; }
      tx.oncomplete = () => resolve(result && result.result !== undefined ? result.result : result);
      tx.onerror = () => reject(tx.error || new Error('idb_error'));
      tx.onabort = () => reject(tx.error || new Error('idb_abort'));
    }));
  }

  async function loadLocalCache() {
    try {
      const rows = await idbRun('readonly', store => store.getAll());
      if (Array.isArray(rows)) {
        for (const row of rows) {
          if (row && row.key && row.value && row.value.key !== undefined) state.localCache[row.key] = row.value;
          else if (row && row.key && row.value) state.localCache[row.key] = row.value;
        }
      }
    } catch {}
    // Merge older localStorage values so existing users keep their data.
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !k.startsWith('hi_')) continue;
        const cached = state.localCache[k];
        const raw = localStorage.getItem(k);
        let value = null;
        try { value = JSON.parse(raw || 'null'); } catch {}
        if (value && (!cached || (value.savedAt || 0) >= (cached.savedAt || 0))) {
          state.localCache[k] = value;
          idbPut(k, value);
        }
      }
    } catch {}
  }

  function idbPut(key, value) {
    idbRun('readwrite', store => store.put({ value, key, updatedAt: Date.now() })).catch(() => {});
  }

  function idbDelete(key) {
    idbRun('readwrite', store => store.delete(key)).catch(() => {});
  }

  function idbClear() {
    idbRun('readwrite', store => store.clear()).catch(() => {});
  }

  function cacheSet(key, value) {
    state.localCache[key] = value;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
    idbPut(key, value);
  }

  function cacheDelete(key) {
    delete state.localCache[key];
    try { localStorage.removeItem(key); } catch {}
    idbDelete(key);
  }

  function loadLocalPlace(code) {
    const key = localKey(code);
    if (state.localCache[key]) return state.localCache[key];
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
  }

  function saveLocalPlace(code, patch) {
    const key = localKey(code);
    const prev = loadLocalPlace(code) || {};
    const next = { ...prev, ...patch, code, savedAt: Date.now() };
    cacheSet(key, next);
    return next;
  }

  function clearLocalField(code, field) {
    const key = localKey(code);
    const next = loadLocalPlace(code) || {};
    delete next[field];
    cacheSet(key, next);
  }

  function getRecentPlaces() {
    const byKey = new Map();
    for (const [k, v] of Object.entries(state.localCache)) {
      if (k.startsWith('hi_place_') && v && v.code) byKey.set(k, v);
    }
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !k.startsWith('hi_place_') || byKey.has(k)) continue;
        try { const v = JSON.parse(localStorage.getItem(k) || 'null'); if (v && v.code) byKey.set(k, v); } catch {}
      }
    } catch {}
    return Array.from(byKey.values()).sort((a,b) => (b.savedAt||0) - (a.savedAt||0)).slice(0, 6);
  }

  function saveAutoMarker(code, ticket) {
    cacheSet(autoKey(code), { code, ticket, savedAt: Date.now() });
  }

  function loadAutoMarker(code) {
    const key = autoKey(code);
    const value = state.localCache[key];
    if (value && Date.now() - (value.savedAt || 0) < DAY_MS) return value;
    if (value) cacheDelete(key);
    return null;
  }

  // One stable key per device/place. The server uses it to return the same
  // ticket if a QR page reloads or the network retries the request.
  function clientKey(code) {
    const key = `hi_client_${code}`;
    const cached = state.localCache[key];
    if (typeof cached === 'string' && cached) return cached;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(key) || 'null'); } catch {}
    if (typeof saved === 'string' && saved) {
      state.localCache[key] = saved;
      return saved;
    }
    let value = '';
    try {
      value = Array.from(crypto.getRandomValues(new Uint8Array(12)))
        .map(b => b.toString(16).padStart(2, '0')).join('');
    } catch {
      value = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
    cacheSet(key, value);
    return value;
  }

  function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const raw = atob(base64);
    return Uint8Array.from(raw, c => c.charCodeAt(0));
  }

  // Subscribe this device to real background notifications (Web Push).
  async function subscribePush() {
    if (!state.place) return null;
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return null;
    try {
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
        });
      }
      await api(`/api/places/${encodeURIComponent(state.place.code)}/subscribe`, {
        method: 'POST',
        body: JSON.stringify({
          subscription: sub.toJSON(),
          clientKey: clientKey(state.place.code),
          ticket: Number(state.myTicket) || 0,
          staffToken: state.staffToken || undefined,
          lang: state.lang,
        }),
      });
      return sub;
    } catch {
      return null;
    }
  }

  // ---------------- API ----------------
  async function api(path, opts={}) {
    const res = await fetch(path, {
      headers: { 'Content-Type': 'application/json', ...(opts.headers||{}) },
      ...opts,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || 'error');
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  // ---------------- routing ----------------
  function parseRoute() {
    // Support both /p/123 and #/p/123 (QR uses path)
    const path = (location.pathname || '/').replace(/\/+$/, '') || '/';
    const pathParts = path.split('/').filter(Boolean);

    const h = (location.hash || '#/').replace(/^#/, '');
    const [hashPath, hashQuery = ''] = h.split('?');
    const parts = hashPath.split('/').filter(Boolean);
    const hashParams = new URLSearchParams(hashQuery);
    const searchParams = new URLSearchParams(location.search || '');
    const staffToken = hashParams.get('staff') || searchParams.get('staff') || '';
    const auto = searchParams.get('auto') === '1' || hashParams.get('auto') === '1';

    if (pathParts[0] === 'p' && pathParts[1]) return { name: 'place', code: decodeURIComponent(pathParts[1]), staffToken, auto };
    if (pathParts[0] === 'display' && pathParts[1]) return { name: 'display', code: decodeURIComponent(pathParts[1]) };
    if (pathParts[0] === 'qr') return { name: 'qr' };
    if (pathParts[0] === 'pro') return { name: 'pro' };

    if (parts.length === 0) return { name: 'home' };
    if (parts[0] === 'p' && parts[1]) return { name: 'place', code: decodeURIComponent(parts[1]), staffToken, auto };
    if (parts[0] === 'display' && parts[1]) return { name: 'display', code: decodeURIComponent(parts[1]) };
    if (parts[0] === 'qr') return { name: 'qr' };
    if (parts[0] === 'pro') return { name: 'pro' };
    if (parts[0] === 'create') return { name: 'home', focusCreate: true };
    return { name: 'home' };
  }

  function navigate(target) {
    // target like '#/p/23' or '#/'
    if (target.startsWith('#')) {
      if (location.pathname !== '/' && !location.pathname.endsWith('/index.html')) {
        location.href = '/' + target;
        return;
      }
      location.hash = target;
      return;
    }
    location.href = target;
  }

  function showView(name) {
    $$('.view').forEach(v => v.classList.toggle('active', v.dataset.view === name));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleRoute() {
    const route = parseRoute();
    state.route = route;
    document.body.classList.toggle('display-only', route.name === 'display');
    const view = $('#view-place');
    if (view) view.classList.toggle('display-only', route.name === 'display');
    disconnectLive();
    setActiveNav(route.name === 'place' || route.name === 'display' ? 'place' : route.name);
    if (route.name === 'place' && route.code) {
      showView('place');
      await loadPlace(route.code);
    } else if (route.name === 'display' && route.code) {
      // Read-only TV screen: numbers only, no ticket and no staff controls.
      showView('place');
      await loadPlace(route.code);
    } else if (route.name === 'qr') {
      showView('qr');
      renderQrGenerator();
    } else if (route.name === 'pro') {
      showView('pro');
      updateTopbar();
    } else {
      showView('home');
      renderRecent();
      if (route.focusCreate) $('#placeName')?.focus();
    }
  }

  // ---------------- place ----------------
  async function loadPlace(code) {
    code = String(code).trim();
    if (!code) return navigate('#/');
    state.place = null;
    state.notifiedNear = false;
    state.notifiedTurn = false;
    state.autoTicketAttempted = '';
    state.lastRecallSeq = null;
    state.lastCancelSeq = null;
    state.lastStaffCurrent = null;
    state.reportedTicket = null;
    // load local
    const local = loadLocalPlace(code) || {};
    state.staffToken = local.staffToken || null;
    const freshTicket = Number(local.myTicket) > 0 && Date.now() - (local.savedAt || 0) < DAY_MS;
    state.myTicket = freshTicket ? Number(local.myTicket) : null;
    if (!freshTicket && Number(local.myTicket) > 0) saveLocalPlace(code, { myTicket: null });
    // Anonymous visitors get the customer page; staff devices get the full panel.
    // The standalone TV display always stays read-only, even on a staff device.
    const isDisplay = Boolean(state.route && state.route.name === 'display');
    if (isDisplay && state.route) state.route.auto = false;
    applyCustomerView(!state.staffToken || isDisplay);

    // If opened via a staff link/QR, store token locally and clean URL.
    if (state.route && state.route.staffToken) {
      state.staffToken = state.route.staffToken;
      saveLocalPlace(code, { staffToken: state.staffToken, savedAt: Date.now() });
      // remove token and auto flag from URL to avoid accidental sharing
      try { history.replaceState(null, '', `${window.location.origin}/p/${encodeURIComponent(code)}`); } catch {}
      state.route.staffToken = '';
      state.route.auto = false;
    }

    setLiveStatus('connecting');
    try {
      const data = await api(`/api/places/${encodeURIComponent(code)}`);
      state.place = data;
      rememberPlace(data);
      renderPlace();
      // A QR scan should give the customer a number with zero extra taps.
      if (state.route && state.route.auto) await maybeAutoTakeTicket();
      connectLive(code);
      applyStaffAccess();
      // restore view mode
      const mode = local.mode || 'customer';
      setMode(mode);
      if (isDisplay) {
        applyCustomerView(true);
        const displayView = $('#view-place');
        if (displayView) displayView.classList.add('screen-mode');
      }
    } catch (e) {
      state.place = null;
      renderPlaceNotFound(code);
      applyStaffAccess();
    }
  }

  function rememberPlace(p) {
    const prev = loadLocalPlace(p.code) || {};
    saveLocalPlace(p.code, { name: p.name, type: p.type || prev.type || 'other', code: p.code, savedAt: Date.now(), staffToken: prev.staffToken, myTicket: state.myTicket, mode: prev.mode });
  }

  function renderPlaceNotFound(code) {
    $('#placeNameDisplay').textContent = t('err.notFound');
    $('#placeCodeBadge').textContent = code;
    $('#currentNumber').textContent = '—';
    $('#nowHint').textContent = t('err.notFound');
    $('#statLast').textContent = '—';
    $('#statWaiting').textContent = '—';
    $('#shareLinkInput').value = placeUrl(code);
    $('#shareCodeBig').textContent = code;
    $('#qrCaption').textContent = `${hostLabel()}/p/${code}`;
    renderQrInto($('#qrCanvas'), placeUrl(code));
    setLiveStatus('error');
  }

  function applyPlaceTheme(type) {
    const root = document.documentElement;
    const tval = ['clinic','barber','restaurant','government','other'].includes(type) ? type : 'other';
    root.dataset.placeType = tval;
  }

  function applyStaffAccess() {
    const unlocked = Boolean(state.staffToken);
    const controls = $('#staffControls');
    const lock = $('#staffLock');
    const lockBtn = $('#staffLockBtn');
    const editBtn = $('#editNameBtn');
    const issueBox = $('#issueBox');
    const takeLabel = $('#takeNumberLabel');
    const actionNote = $('#actionNote');
    if (controls) controls.hidden = !unlocked;
    if (lock) lock.hidden = unlocked;
    if (lockBtn) lockBtn.textContent = t(unlocked ? 'staff.unlocked' : 'staff.locked');
    if (editBtn) editBtn.hidden = !unlocked;
    if (issueBox) issueBox.hidden = !unlocked;
    if (takeLabel) {
      takeLabel.dataset.i18n = unlocked ? 'display.issueNumber' : 'display.takeNumber';
      takeLabel.textContent = t(takeLabel.dataset.i18n);
    }
    if (actionNote) {
      actionNote.dataset.i18n = unlocked ? 'display.issueNote' : 'display.takeNote';
      actionNote.textContent = t(actionNote.dataset.i18n);
    }
    if (unlocked) {
      applyCustomerView(false);
      updateStaffLink();
      renderStaffIssued();
    }
    renderFirstRunGuide();
  }

  function firstRunKey(code) { return `hi_guide_done_${code}`; }

  // First-run checklist for the owner: shown once per place, dismissible.
  function renderFirstRunGuide() {
    const box = $('#firstRunGuide');
    if (!box) return;
    const p = state.place;
    const saved = p ? (loadLocalPlace(p.code) || {}) : {};
    const owner = Boolean(state.staffToken || saved.owner);
    const done = p ? Boolean(localStorage.getItem(firstRunKey(p.code))) : true;
    const onPlace = Boolean(state.route && state.route.name === 'place') && !document.body.classList.contains('display-only');
    box.hidden = !(p && owner && !done && onPlace);
  }

  // Anonymous visitors (customers) get a clean page: no staff, share or tools panels.
  function applyCustomerView(on) {
    const view = $('#view-place');
    if (view) view.classList.toggle('customer-view', Boolean(on));
  }

  function staffLinkForPlace(p) {
    const token = state.staffToken || '';
    const base = `${window.location.origin}/#/p/${encodeURIComponent(p.code)}`;
    // Put token in hash query so it is not sent to server logs.
    return token ? `${base}?staff=${encodeURIComponent(token)}` : `${window.location.origin}/p/${encodeURIComponent(p.code)}`;
  }

  function updateStaffLink() {
    const p = state.place;
    if (!p) return;
    const input = $('#staffLinkInput');
    if (input) input.value = state.staffToken ? staffLinkForPlace(p) : placeUrl(p.code);
    if (state.staffToken) {
      renderQrInto($('#staffQrCanvas'), staffLinkForPlace(p));
    } else {
      const box = $('#staffQrCanvas');
      if (box) box.innerHTML = '';
    }
  }

  function renderPlace() {
    const p = state.place;
    if (!p) return;
    applyPlaceTheme(p.type);
    updateTopbar();
    $('#placeNameDisplay').textContent = p.name || t('place.defaultName');
    $('#placeCodeBadge').textContent = p.code;
    $('#shareLinkInput').value = placeUrl(p.code);
    if ($('#displayLinkInput')) $('#displayLinkInput').value = displayUrl(p.code);
    $('#shareCodeBig').textContent = p.code;
    if ($('#customerFooterPlace')) $('#customerFooterPlace').textContent = p.name || t('place.defaultName');
    $('#qrCaption').textContent = `${hostLabel()}/p/${p.code}`;
    $('#placeNameInput').value = p.name || '';
    renderQrInto($('#qrCanvas'), placeUrl(p.code));
    renderLiveUpdate(p);
    updateStaffLink();
    // keep local name in sync
    saveLocalPlace(p.code, { name: p.name, type: p.type || 'other', code: p.code });
  }

  // Called every 2 seconds: updates only the live numbers, never re-renders QR.
  function renderLiveUpdate(p) {
    if (!p) return;
    state.place = p;
    // A staff reset lowers lastIssued. Old numbers on this device must stop
    // waiting forever and become a fresh number instead.
    if (state.myTicket > Number(p.lastIssued || 0)) {
      state.myTicket = null;
      state.notifiedNear = false;
      state.notifiedTurn = false;
      state.autoTicketAttempted = '';
      cacheDelete(autoKey(p.code));
      clearLocalField(p.code, 'myTicket');
    }
    // The customer (or someone else) cancelled this number: stop showing it.
    const cancelledNow = Array.isArray(p.cancelled) ? p.cancelled.map(Number) : [];
    if (state.myTicket && cancelledNow.includes(Number(state.myTicket))) {
      state.myTicket = null;
      state.notifiedNear = false;
      state.notifiedTurn = false;
      state.autoTicketAttempted = '';
      cacheDelete(autoKey(p.code));
      clearLocalField(p.code, 'myTicket');
    }
    $('#currentNumber').textContent = displayNum(p.current || 0);
    $('#nowHint').textContent = (Number(p.current) > 0) ? t('display.nowHintActive') : t('display.nowHint');
    $('#statLast').textContent = fmtNum(p.lastIssued || 0);
    $('#statWaiting').textContent = fmtNum(window.HiQueueCore
      ? window.HiQueueCore.waitingCount(p.lastIssued, p.current, p.cancelled)
      : Math.max(0, (p.lastIssued || 0) - (p.current || 0)));
    $('#staffCurrentNumber').textContent = displayNum(p.current || 0);
    $('#staffNextNumber').textContent = fmtNum((p.current || 0) + 1);

    const recallSeq = Number(p.recallSeq || 0);
    if (state.lastRecallSeq === null) state.lastRecallSeq = recallSeq;
    else if (recallSeq > state.lastRecallSeq) {
      state.lastRecallSeq = recallSeq;
      onRecall(p);
    }

    const cancelSeq = Number(p.cancelSeq || 0);
    if (state.lastCancelSeq === null) state.lastCancelSeq = cancelSeq;
    else if (cancelSeq > state.lastCancelSeq) {
      state.lastCancelSeq = cancelSeq;
      onCancelNotice(p);
    }

    if (state.staffToken) {
      const cur = Number(p.current || 0);
      if (state.lastStaffCurrent === null) state.lastStaffCurrent = cur;
      else if (cur > state.lastStaffCurrent) {
        state.lastStaffCurrent = cur;
        onStaffTurn(p);
      } else {
        state.lastStaffCurrent = cur;
      }
    }

    renderStaffRequests(p);
    renderStaffCancellations(p);
    renderStaffIssued();
    updateTicketUI();
    syncNotifyButton();
  }

  function renderStaffRequests(p) {
    const wrap = $('#staffRequests');
    const list = $('#staffRequestsList');
    if (!wrap || !list) return;
    const items = Array.isArray(p && p.requests) ? p.requests : [];
    if (!state.staffToken || !items.length) { wrap.hidden = true; list.innerHTML = ''; return; }
    wrap.hidden = false;
    list.innerHTML = items.map(r =>
      `<div class="staff-request"><span>${escapeHtml(t('staff.requestItem', { n: fmtNum(r.ticket) }))}</span><button class="btn btn-soft btn-sm" type="button" data-request-id="${escapeHtml(r.id)}">${escapeHtml(t('staff.requestDone'))}</button></div>`
    ).join('');
  }

  // Customers who cancelled their number. Visible only on the staff panel.
  function renderStaffCancellations(p) {
    const wrap = $('#staffCancellations');
    const list = $('#staffCancellationsList');
    if (!wrap || !list) return;
    const items = Array.isArray(p && p.cancellations) ? p.cancellations : [];
    if (!state.staffToken || !items.length) { wrap.hidden = true; list.innerHTML = ''; return; }
    wrap.hidden = false;
    list.innerHTML = items.slice(0, 10).map(c => {
      let time = '';
      try { time = new Date(Number(c.at) || 0).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); } catch {}
      return `<div class="staff-request"><span>${escapeHtml(t('staff.cancelItem', { n: fmtNum(c.ticket) }))}</span><span class="staff-request-time">${escapeHtml(time)}</span><button class="btn btn-soft btn-sm" type="button" data-cancel-at="${Number(c.at) || 0}">${escapeHtml(t('staff.cancelAck'))}</button></div>`;
    }).join('');
  }

  function setLiveStatus(status) {
    const badge = $('#liveBadge');
    badge.classList.remove('is-live', 'is-error');
    const label = badge.querySelector('[data-i18n="place.live"]');
    if (status === 'live') {
      badge.classList.add('is-live');
      label.textContent = t('place.live');
    } else if (status === 'error') {
      badge.classList.add('is-error');
      label.textContent = t('place.offline');
    } else {
      label.textContent = t('place.offline');
    }
  }

  // Polling every 2 seconds is more reliable than SSE on mobile networks
  // and through Cloudflare. It also avoids stale "live" state after a reload.
  function connectLive(code) {
    startPolling(code, 5000);
  }

  // Show a real UI error instead of pretending the network went offline.
  let lastUiErrorAt = 0;
  function reportUiError(err) {
    try { console.error('[hi]', err); } catch {}
    const now = Date.now();
    if (now - lastUiErrorAt < 3000) return;
    lastUiErrorAt = now;
    const bar = $('#appErrorBar');
    const text = $('#appErrorText');
    if (!bar || !text) return;
    text.textContent = t('app.error');
    bar.hidden = false;
  }

  function startPolling(code, interval = 5000) {
    stopPolling();
    const tick = async () => {
      if (!state.place || state.place.code !== code) return;
      // Hidden tabs do not poll: saves battery and the free request limit.
      if (document.hidden) return;
      try {
        const data = await api(`/api/places/${encodeURIComponent(code)}`);
        // A poll that started before a local action can resolve after it.
        // Never let an older snapshot overwrite newer data.
        if (data && data.code === code && Number(data.updatedAt || 0) >= Number(state.place.updatedAt || 0)) {
          try {
            renderLiveUpdate(data);
            setLiveStatus('live');
          } catch (err) {
            // A rendering bug must not look like a network outage.
            reportUiError(err);
          }
        }
      } catch {
        setLiveStatus('error');
      }
    };
    const onVisible = () => { if (!document.hidden) tick(); };
    document.addEventListener('visibilitychange', onVisible);
    state.pollCleanup = () => document.removeEventListener('visibilitychange', onVisible);
    tick();
    state.pollTimer = setInterval(tick, interval);
  }
  function stopPolling() {
    if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
    if (state.pollCleanup) { state.pollCleanup(); state.pollCleanup = null; }
  }
  function disconnectLive() { stopPolling(); }
  // ---------------- ticket / notifications ----------------
  function updateTicketUI() {
    const p = state.place;
    const ticketBox = $('#myTicket');
    const actionBox = $('#customerAction');
    const missedBox = $('#missedActions');
    if (!p) return;
    if (missedBox) missedBox.hidden = true;

    // Staff devices issue numbers for other people; they never hold a personal ticket.
    if (state.staffToken) {
      ticketBox.hidden = true;
      actionBox.hidden = false;
      return;
    }

    const my = Number(state.myTicket) || 0;
    if (!my || my <= 0) {
      ticketBox.hidden = true;
      actionBox.hidden = false;
      return;
    }
    ticketBox.hidden = false;
    actionBox.hidden = true;
    $('#myTicketNumber').textContent = fmtNum(my);

    const current = Number(p.current || 0);
    const pill = $('#myTicketPill');
    const detail = $('#myTicketDetail');
    pill.className = 'status-pill';

    // current = last number called. 0 means nobody has been called yet.
    // Ticket 1 is therefore the first real ticket; there is no "ticket 0".
    if (current === my) {
      pill.classList.add('ready');
      pill.textContent = t('display.yourTurn');
      detail.textContent = t('status.turn');
      notifyTurn(p, my);
    } else if (current > my) {
      pill.classList.add('passed');
      pill.textContent = t('display.missed');
      detail.textContent = t('status.missed');
      if (missedBox) missedBox.hidden = false;
      const reportBtn = $('#reportMissedBtn');
      if (reportBtn) reportBtn.disabled = state.reportedTicket === my;
    } else {
      // Skip cancelled numbers: they are not people waiting.
      const ahead = window.HiQueueCore
        ? window.HiQueueCore.countAhead(current, my, p.cancelled)
        : Math.max(0, my - current - 1);
      if (ahead === 0) {
        pill.classList.add('near');
        pill.textContent = t('display.nextPerson');
        detail.textContent = t('status.next');
        notifyNear(p, my);
      } else if (ahead === 1) {
        pill.classList.add('waiting');
        pill.textContent = t('display.waiting');
        detail.textContent = t('status.ahead.one');
        notifyNear(p, my);
      } else if (ahead === 2) {
        pill.classList.add('waiting');
        pill.textContent = t('display.waiting');
        detail.textContent = t('status.ahead.two');
      } else {
        pill.classList.add('waiting');
        pill.textContent = t('display.waiting');
        const key = (state.lang === 'ar' && ahead >= 3 && ahead <= 10) ? 'status.ahead.many' : 'status.ahead.other';
        detail.textContent = t(key, { n: fmtNum(ahead) });
      }
    }

    syncNotifyButton();
  }

  function syncNotifyButton() {
    const btn = $('#enableNotifyBtn');
    const label = $('#enableNotifyLabel');
    const perm = ('Notification' in window) ? Notification.permission : 'unsupported';
    if (btn && label) {
      if (perm === 'granted') {
        label.textContent = t('display.notifyEnabled');
        btn.disabled = false;
      } else {
        label.textContent = t('display.enableNotify');
        btn.disabled = false;
      }
    }
    const note = $('#pushNote');
    const noteText = $('#pushNoteText');
    const pushBtn = $('#pushEnableBtn');
    const testBtn = $('#pushTestBtn');
    const supported = ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window);
    if (note) note.hidden = !(supported && perm !== 'denied');
    if (noteText) {
      const key = perm === 'granted' ? 'push.enabled' : (state.staffToken ? 'push.noteStaff' : 'push.note');
      noteText.dataset.i18n = key;
      noteText.textContent = t(key);
    }
    if (pushBtn) { pushBtn.hidden = perm === 'granted'; pushBtn.disabled = perm === 'denied'; }
    if (testBtn) testBtn.hidden = !(supported && perm === 'granted');
  }

  async function enableNotifications() {
    // This click is also the user gesture that unlocks sound and vibration.
    playLoudAlert();
    vibrate([150, 80, 150]);
    if (!('Notification' in window)) {
      toast(t('msg.notifyUnsupported'));
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        const sub = await subscribePush();
        toast(t(sub ? 'msg.pushOn' : 'msg.notifyOn'));
        syncNotifyButton();
        await showSystemNotification('hi.com.ly', state.lang === 'ar' ? 'تم تفعيل التنبيه.' : 'Notifications enabled.', 'hi-enabled');
      } else {
        toast(t('msg.notifyBlocked'));
      }
    } catch {
      toast(t('msg.notifyUnsupported'));
    }
  }

  function playBeep() {
    // Simple beep via Web Audio (no external file dependency needed)
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = 660;
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
      o.connect(g); g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.55);
      setTimeout(() => { ctx.close().catch(()=>{}); }, 800);
    } catch {}
  }

  function vibrate(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch {}
  }

  function notifyNear(p, my) {
    if (state.notifiedNear) return;
    state.notifiedNear = true;
    playBeep();
    vibrate([120, 60, 120]);
    flashTitle(t('notify.title'));
    const nearBody = t('notify.body', { n: fmtNum(my), place: p.name || p.code, current: fmtNum(p.current||0) });
    showSystemNotification(t('notify.title'), nearBody, `hi-${p.code}-near`);
    toast(nearBody);
  }

  function notifyTurn(p, my) {
    if (state.notifiedTurn) return;
    state.notifiedTurn = true;
    playTurnAudio(my);
    vibrate([180, 70, 180, 70, 220]);
    flashTitle(t('notify.turnTitle'));
    const turnBody = t('notify.turnBody', { n: fmtNum(my), place: p.name || p.code });
    showSystemNotification(t('notify.turnTitle'), turnBody, `hi-${p.code}-turn`);
    toast(turnBody);
  }

  // ---------------- call alerts ----------------
  function showCallBanner(text, kind) {
    const banner = $('#callBanner');
    const label = $('#callBannerText');
    if (!banner || !label) return;
    label.textContent = text;
    banner.hidden = false;
    banner.classList.toggle('is-mine', kind === 'mine');
    banner.classList.toggle('is-cancel', kind === 'cancel');
    if (kind !== 'cancel') state.pendingCancelAck = 0;
    if (state.callBannerTimer) clearTimeout(state.callBannerTimer);
    state.callBannerTimer = setTimeout(() => { banner.hidden = true; }, 30000);
  }

  function playLoudAlert() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const notes = [[880, 0, 0.22], [880, 0.3, 0.22], [1180, 0.6, 0.5]];
      for (const [freq, at, dur] of notes) {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        const start = ctx.currentTime + at;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.exponentialRampToValueAtTime(0.25, start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(start); o.stop(start + dur + 0.05);
      }
      setTimeout(() => { ctx.close().catch(() => {}); }, 1800);
    } catch {}
  }

  // Professional number-call audio assets (Groq Orpheus, pre-generated in repo).
  // Arabic now: /audio/ar/n-<n>.wav says "رقم <n>، دورك الآن." (numbers only).
  // Falls back to the local beep when an asset is missing or playback is blocked.
  function numberAudioUrl(n) {
    const num = Number(n);
    if (!Number.isFinite(num) || num <= 0) return '';
    return `/audio/ar/n-${Math.floor(num)}.wav`;
  }

  function playTurnAudio(n) {
    const url = numberAudioUrl(n);
    if (!url) { playLoudAlert(); return; }
    try {
      if (state.turnAudio) {
        try { state.turnAudio.pause(); state.turnAudio.currentTime = 0; } catch {}
      }
      const audio = new Audio(url);
      state.turnAudio = audio;
      audio.preload = 'auto';
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => { playLoudAlert(); });
      }
    } catch {
      playLoudAlert();
    }
  }

  function speakText(text) {
    // Kept as a no-op fallback point: number calls use pre-generated audio assets.
    // (Browser TTS is intentionally not used for number calls.)
    try { void text; } catch {}
  }

  async function showSystemNotification(title, body, tag) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    try {
      const reg = navigator.serviceWorker ? await navigator.serviceWorker.getRegistration() : null;
      if (reg && reg.showNotification) {
        await reg.showNotification(title, {
          body, tag, renotify: true, icon: '/icon.svg', badge: '/icon.svg',
          vibrate: [300, 100, 300, 100, 500], data: { url: location.href },
        });
        return;
      }
    } catch {}
    try { new Notification(title, { body, tag }); } catch {}
  }

  function onRecall(p) {
    const n = Number(p.recallNumber) || 0;
    if (!n) return;
    const mine = Number(state.myTicket) === n;
    const text = t(mine ? 'call.bannerMine' : 'call.banner', { n: fmtNum(n) });
    showCallBanner(text, mine ? 'mine' : 'call');
    playTurnAudio(n);
    vibrate([300, 120, 300, 120, 600]);
    showSystemNotification(text, t('call.spoken', { n: fmtNum(n) }), `hi-call-${p.code}`);
  }

  function onStaffTurn(p) {
    if (!state.staffToken) return;
    const n = Number(p.current) || 0;
    if (!n) return;
    const entry = loadIssued(p.code).find(x => Number(x.ticket) === n);
    const text = entry && entry.label ? t('staff.callNowName', { name: entry.label, n: fmtNum(n) }) : t('staff.callNow', { n: fmtNum(n) });
    showCallBanner(text, 'mine');
    playTurnAudio(n);
    vibrate([250, 100, 250, 100, 400]);
    showSystemNotification(t('staff.callNow', { n: fmtNum(n) }), text, `hi-staff-${p.code}`);
  }

  // A customer cancelled: tell the staff clearly, with a soft (not alarming) tone.
  function onCancelNotice(p) {
    if (!state.staffToken) return;
    const latest = Array.isArray(p && p.cancellations) ? p.cancellations[0] : null;
    const n = latest ? Number(latest.ticket) : 0;
    if (!n) return;
    state.pendingCancelAck = Number(latest.at) || 0;
    showCallBanner(t('staff.cancelledBanner', { n: fmtNum(n) }), 'cancel');
    playSoftChime();
  }

  function playSoftChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const notes = [[520, 0, 0.16], [660, 0.2, 0.3]];
      for (const [freq, at, dur] of notes) {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        const start = ctx.currentTime + at;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.exponentialRampToValueAtTime(0.08, start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(start); o.stop(start + dur + 0.05);
      }
      setTimeout(() => { ctx.close().catch(() => {}); }, 1200);
    } catch {}
  }

  // Numbers issued from this staff device, with an optional local label.
  function issuedKey(code) { return `hi_staff_issued_${code}`; }
  function loadIssued(code) {
    const v = state.localCache[issuedKey(code)];
    return Array.isArray(v) ? v : [];
  }
  function saveIssued(code, list) { cacheSet(issuedKey(code), list.slice(0, 50)); }

  function renderStaffIssued() {
    const wrap = $('#staffIssued');
    const list = $('#staffIssuedList');
    if (!wrap || !list) return;
    if (!state.staffToken || !state.place) { wrap.hidden = true; list.innerHTML = ''; return; }
    const items = loadIssued(state.place.code).slice(0, 12);
    if (!items.length) { wrap.hidden = true; list.innerHTML = ''; return; }
    wrap.hidden = false;
    const cur = Number(state.place.current || 0);
    const cancelled = new Set((Array.isArray(state.place.cancelled) ? state.place.cancelled : []).map(Number));
    list.innerHTML = items.map(it =>
      `<div class="staff-issued-item${Number(it.ticket) === cur ? ' active' : ''}${cancelled.has(Number(it.ticket)) ? ' cancelled' : ''}"><span class="staff-issued-num">${fmtNum(it.ticket)}</span><span class="staff-issued-label">${escapeHtml(it.label || '')}</span></div>`
    ).join('');
  }

  let titleTimer = null;
  let originalTitle = '';
  function flashTitle(msg) {
    if (titleTimer) { clearInterval(titleTimer); titleTimer = null; document.title = originalTitle || document.title; }
    originalTitle = document.title;
    let on = false;
    let count = 0;
    titleTimer = setInterval(() => {
      document.title = on ? originalTitle : msg;
      on = !on;
      count++;
      if (count > 12) { clearInterval(titleTimer); titleTimer = null; document.title = originalTitle; }
    }, 1000);
    document.addEventListener('visibilitychange', function handler() {
      if (!document.hidden) {
        if (titleTimer) { clearInterval(titleTimer); titleTimer = null; }
        document.title = originalTitle;
        document.removeEventListener('visibilitychange', handler);
      }
    });
  }
  // ---------------- actions ----------------
  async function createPlace() {
    const name = ($('#placeName').value || '').trim();
    const type = ($('#placeType').value || 'other').trim();
    const err = $('#createError');
    err.textContent = '';
    if (!name) { err.textContent = t('err.nameRequired'); $('#placeName').focus(); return; }
    let owners = {};
    try { owners = JSON.parse(localStorage.getItem('hi_owned') || '{}'); } catch {}
    if (Object.keys(owners).length >= 2) { err.textContent = t('err.maxPlaces'); return; }
    const btn = $('#createBtn');
    btn.disabled = true;
    try {
      const data = await api('/api/places', { method: 'POST', body: JSON.stringify({ name, type }) });
      saveLocalPlace(data.code, {
        code: data.code,
        name: data.name,
        staffToken: data.staffToken,
        pin: data.pin,
        createdAt: Date.now(),
        savedAt: Date.now(),
        owner: true,
      });
      owners[data.code] = { pin: data.pin, staffToken: data.staffToken, name: data.name, createdAt: Date.now() };
      localStorage.setItem('hi_owned', JSON.stringify(owners));
      toast(t('msg.created') + (state.lang === 'ar' ? ` (PIN: ${data.pin})` : ` (PIN: ${data.pin})`));
      $('#placeName').value = '';
      navigate(`#/p/${encodeURIComponent(data.code)}`);
      // show PIN prominently
      setTimeout(() => {
        showPinModal(data.pin, data.code, data.name);
      }, 300);
    } catch (e) {
      err.textContent = t('err.create');
    } finally {
      btn.disabled = false;
    }
  }

  function showPinModal(pin, code, name) {
    const ar = state.lang === 'ar';
    const placeName = name || (state.place && state.place.name) || '';
    const staffUrl = state.place ? staffLinkForPlace(state.place) : placeUrl(code);
    const overlay = document.createElement('div');
    overlay.className = 'pin-modal-overlay';
    overlay.innerHTML = `
      <div class="pin-modal" role="dialog" aria-modal="true" aria-labelledby="pinModalTitle">
        <p class="pin-modal-kicker">${ar ? 'بيانات الموظف' : 'Staff access'}</p>
        <h2 class="pin-modal-title" id="pinModalTitle">${escapeHtml(placeName)}</h2>
        <p class="pin-modal-code">${ar ? 'كود المكان' : 'Place code'}: <strong dir="ltr">${escapeHtml(code)}</strong></p>
        <form id="pinSaveForm" class="pin-save-form" method="post" action="${escapeHtml(placeUrl(code))}" target="pinSaveFrame" autocomplete="on">
          <label class="pin-field-label" for="pinUserField">${ar ? 'الاسم في مدير كلمات المرور' : 'Name in the password manager'}</label>
          <input class="text-input" id="pinUserField" name="place" type="text" autocomplete="username" value="${escapeHtml(placeName + ' (' + code + ')')}">
          <label class="pin-field-label" for="pinValueField">${ar ? 'رمز الموظف PIN' : 'Staff PIN'}</label>
          <div class="pin-value-row">
            <input class="text-input pin-value-input" id="pinValueField" name="pin" type="password" autocomplete="new-password" value="${escapeHtml(pin)}" dir="ltr">
            <button class="btn btn-soft btn-sm" id="pinRevealBtn" type="button">${ar ? 'إظهار' : 'Show'}</button>
          </div>
          <button class="btn btn-primary btn-full" id="pinSaveBtn" type="submit">${ar ? 'حفظ في المتصفح ككلمة سر' : 'Save in browser as a password'}</button>
        </form>
        <p class="pin-modal-note">${ar
          ? 'سيعرض متصفحك حفظها في مدير كلمات المرور (مثل Google Password Manager). يمكنك أيضاً نسخها أو تنزيلها في مكان آمن. الخادم لا يستطيع إرجاعها لك لاحقاً.'
          : 'Your browser can save it in its password manager (like Google Password Manager). You can also copy or download it somewhere safe. The server cannot recover it for you later.'}</p>
        <div class="pin-modal-actions">
          <button class="btn btn-soft btn-sm" id="pinCopyBtn" type="button">${ar ? 'نسخ' : 'Copy'}</button>
          <button class="btn btn-soft btn-sm" id="pinDownloadBtn" type="button">${ar ? 'تنزيل نسخة' : 'Download'}</button>
          <button class="btn btn-dark btn-sm" id="pinModalClose" type="button">${ar ? 'تم' : 'Done'}</button>
        </div>
        <iframe name="pinSaveFrame" title="save" style="display:none"></iframe>
      </div>`;
    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.querySelector('#pinModalClose').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.querySelector('#pinRevealBtn').addEventListener('click', () => {
      const field = overlay.querySelector('#pinValueField');
      field.type = field.type === 'password' ? 'text' : 'password';
    });
    overlay.querySelector('#pinCopyBtn').addEventListener('click', async () => {
      await copyText(pin);
      toast(t('msg.copiedCode'));
    });
    overlay.querySelector('#pinDownloadBtn').addEventListener('click', () => {
      const text = `${placeName}\n${ar ? 'كود المكان' : 'Place code'}: ${code}\nPIN: ${pin}\n${ar ? 'رابط الموظف' : 'Staff link'}: ${staffUrl}\n`;
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `hi-staff-${code}.txt`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    // A real submit (into the hidden iframe) is what makes the browser's
    // password manager offer to save. The page itself does not reload.
    overlay.querySelector('#pinSaveForm').addEventListener('submit', () => {
      setTimeout(() => {
        close();
        toast(ar ? 'إذا لم يظهر طلب الحفظ، أضفها يدوياً إلى مدير كلمات المرور.' : 'If no save prompt appears, add it to your password manager manually.');
      }, 500);
    });
  }

  async function joinByCode(source) {
    const input = source === 'panel' ? $('#joinCodeInput') : ($('#joinCode') || $('#joinCodeInput'));
    const raw = ((input && input.value) || ($('#joinCode') && $('#joinCode').value) || ($('#joinCodeInput') && $('#joinCodeInput').value) || '').trim();
    const err = $('#joinError');
    if (err) err.textContent = '';
    if (!raw) { if (err) err.textContent = t('err.codeRequired'); return; }
    const code = raw.replace(/[^0-9A-Za-z_-]/g, '');
    if (!code) { if (err) err.textContent = t('err.codeRequired'); return; }
    if ($('#joinCode')) $('#joinCode').value = code;
    if ($('#joinCodeInput')) $('#joinCodeInput').value = code;
    // Customer entry by code should behave like QR: take the number automatically.
    navigate(`/p/${encodeURIComponent(code)}?auto=1`);
  }

  function cleanAutoUrl() {
    try {
      const u = new URL(window.location.href);
      u.searchParams.delete('auto');
      if (u.hash && u.hash.includes('?')) {
        const [hashPath, hashQuery = ''] = u.hash.slice(1).split('?');
        const params = new URLSearchParams(hashQuery);
        params.delete('auto');
        const query = params.toString();
        u.hash = '#' + hashPath + (query ? '?' + query : '');
      }
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch {}
  }

  function applyTicket(data, code, messageKey) {
    const ticket = Number(data && data.ticket) || 0;
    if (!ticket) return false;
    state.myTicket = ticket;
    saveLocalPlace(code, { myTicket: ticket, name: state.place && state.place.name, savedAt: Date.now() });
    saveAutoMarker(code, ticket);
    state.notifiedNear = false;
    state.notifiedTurn = false;
    if ($('#cancelledBox')) $('#cancelledBox').hidden = true;
    if (data.place) state.place = data.place;
    renderLiveUpdate(state.place);
    if ('Notification' in window && Notification.permission === 'granted') subscribePush();
    if (messageKey) toast(t(messageKey));
    return true;
  }

  // QR links open /p/<code>?auto=1. The number is taken once per device;
  // reloading the same QR shows the same number instead of creating another.
  async function maybeAutoTakeTicket() {
    const p = state.place;
    if (!p || !state.route || !state.route.auto) return;
    // A staff device never takes a customer number for itself.
    if (state.staffToken) {
      cleanAutoUrl();
      state.route.auto = false;
      return;
    }
    if (state.myTicket > 0) {
      cleanAutoUrl();
      state.route.auto = false;
      return;
    }
    const marker = loadAutoMarker(p.code);
    if (marker && Number(marker.ticket) > 0) {
      applyTicket({ ticket: marker.ticket }, p.code, 'msg.autoTicket');
      cleanAutoUrl();
      state.route.auto = false;
      return;
    }
    if (state.autoTicketAttempted === p.code) return;
    state.autoTicketAttempted = p.code;
    try {
      const data = await api(`/api/places/${encodeURIComponent(p.code)}/ticket`, {
        method: 'POST',
        body: JSON.stringify({ clientKey: clientKey(p.code) }),
      });
      applyTicket(data, p.code, 'msg.autoTicket');
    } catch (e) {
      // No number was taken; the large manual button remains available.
      if (e && e.status === 409) toast(t('err.queueFull'));
    } finally {
      cleanAutoUrl();
      state.route.auto = false;
    }
  }

  async function takeNumber(forceNew = false) {
    const p = state.place;
    if (!p) return;
    const btn = $('#takeNumberBtn');
    if (btn) btn.disabled = true;
    try {
      const data = await api(`/api/places/${encodeURIComponent(p.code)}/ticket`, {
        method: 'POST',
        body: JSON.stringify({ clientKey: clientKey(p.code), forceNew: Boolean(forceNew) }),
      });
      state.reportedTicket = null;
      applyTicket(data, p.code, forceNew ? 'msg.newNumber' : 'msg.ticket');
    } catch (e) {
      toastApiError(e);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function reportMissedTurn() {
    const p = state.place;
    const my = Number(state.myTicket) || 0;
    if (!p || !my) return;
    const btn = $('#reportMissedBtn');
    if (btn) btn.disabled = true;
    try {
      await api(`/api/places/${encodeURIComponent(p.code)}/request`, {
        method: 'POST',
        body: JSON.stringify({ ticket: my }),
      });
      state.reportedTicket = my;
      if (btn) btn.disabled = true;
      toast(t('msg.reported'));
    } catch {
      if (btn) btn.disabled = false;
      toast(t('msg.reportFail'));
    }
  }

  // The customer cancels their own number. The server accepts it only when the
  // device clientKey owns the ticket, so no staff token is needed or exposed.
  async function cancelMyTicket() {
    const p = state.place;
    const my = Number(state.myTicket) || 0;
    if (!p || !my) return;
    if (!confirm(t('confirm.cancelTicket'))) return;
    const btn = $('#cancelTicketBtn');
    if (btn) btn.disabled = true;
    try {
      const data = await api(`/api/places/${encodeURIComponent(p.code)}/cancel`, {
        method: 'POST',
        body: JSON.stringify({ clientKey: clientKey(p.code), ticket: my }),
      });
      state.myTicket = null;
      state.notifiedNear = false;
      state.notifiedTurn = false;
      state.autoTicketAttempted = '';
      cacheDelete(autoKey(p.code));
      clearLocalField(p.code, 'myTicket');
      if (data && data.place) {
        state.place = data.place;
        renderLiveUpdate(data.place);
      } else {
        updateTicketUI();
      }
      if ($('#cancelledBox')) $('#cancelledBox').hidden = false;
      if (data && Number(data.cooldownUntil) > Date.now()) toast(t('msg.cancelCooldown'));
      else if (data && Number(data.cancelCount) >= 2) toast(t('msg.cancelWarning'));
      else toast(t('msg.cancelled'));
    } catch {
      toast(t('msg.cancelFail'));
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  // Staff issues a number for an elderly person or anyone without a phone.
  // It uses the same shared counter, so the next customer continues from it.
  async function issueNumberForCustomer() {
    const p = state.place;
    if (!p) return;
    const btn = $('#takeNumberBtn');
    if (btn) btn.disabled = true;
    try {
      const data = await api(`/api/places/${encodeURIComponent(p.code)}/ticket`, {
        method: 'POST',
        body: JSON.stringify({}),
      });
      const label = ($('#issueLabelInput')?.value || '').trim().slice(0, 40);
      const list = loadIssued(p.code);
      list.unshift({ ticket: Number(data.ticket), label, at: Date.now() });
      saveIssued(p.code, list);
      if ($('#issueLabelInput')) $('#issueLabelInput').value = '';
      if (data.place) {
        state.place = data.place;
        renderLiveUpdate(data.place);
      }
      renderStaffIssued();
      playBeep();
      toast(t('msg.issued', { n: fmtNum(data.ticket) }));
    } catch (e) {
      toastApiError(e);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function staffAction(action, body={}) {
    const p = state.place;
    if (!p) return;
    const token = state.staffToken;
    const pin = ($('#pinInput')?.value || '').trim();
    const payload = { ...body, staffToken: token || undefined, pin: (!token && pin) ? pin : undefined };
    try {
      const data = await api(`/api/places/${encodeURIComponent(p.code)}/${action}`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (data && data.code) {
        state.place = data;
        renderPlace();
      }
      return data;
    } catch (e) {
      if (e.status === 403) {
        $('#pinError').textContent = t('err.pin');
        toast(t('err.pin'));
      } else {
        toast(t('err.generic'));
      }
      throw e;
    }
  }

  async function unlockStaff() {
    const p = state.place;
    if (!p) return;
    const pin = ($('#pinInput').value || '').trim();
    $('#pinError').textContent = '';
    if (!pin) { $('#pinError').textContent = t('err.pin'); return; }
    const btn = $('#unlockBtn');
    btn.disabled = true;
    try {
      const data = await api(`/api/places/${encodeURIComponent(p.code)}/verify`, {
        method: 'POST',
        body: JSON.stringify({ pin }),
      });
      state.staffToken = data.staffToken || null;
      saveLocalPlace(p.code, { staffToken: state.staffToken, name: p.name, savedAt: Date.now() });
      $('#pinError').textContent = '';
      toast(t('msg.staffUnlocked'));
      applyStaffAccess();
      renderPlace();
    } catch (e) {
      $('#pinError').textContent = t('err.pin');
    } finally {
      btn.disabled = false;
    }
  }

  function lockStaff() {
    if (!state.place) return;
    state.staffToken = null;
    clearLocalField(state.place.code, 'staffToken');
    applyStaffAccess();
    applyCustomerView(true);
    $('#pinInput').value = '';
  }
  // ---------------- UI helpers ----------------
  function setMode(mode) {
    const display = $('#view-place');
    const isScreen = mode === 'screen';
    display.classList.toggle('screen-mode', isScreen);
    $$('.mode-btn').forEach(b => {
      const active = b.dataset.mode === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    if (state.place) saveLocalPlace(state.place.code, { mode });
  }

  function renderRecent() {
    const wrap = $('#recentPlaces');
    const list = $('#recentChips');
    if (!wrap || !list) return;
    const items = getRecentPlaces();
    list.innerHTML = '';
    if (!items.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    for (const item of items) {
      const a = document.createElement('a');
      a.className = 'recent-chip';
      a.href = `#/p/${encodeURIComponent(item.code)}`;
      a.innerHTML = `<span class="recent-chip-code">${escapeHtml(item.code)}</span><span>${escapeHtml(item.name || t('place.defaultName'))}</span>`;
      list.appendChild(a);
    }
  }

  function typeLabel(type) {
    const known = ['clinic', 'barber', 'restaurant', 'government', 'other'];
    return t(`type.${known.includes(type) ? type : 'other'}`);
  }

  function renderSidePlaces(items) {
    const list = $('#recentList');
    if (!list) return;
    list.innerHTML = '';
    for (const item of items) {
      const row = document.createElement('div');
      row.className = 'place-item-row';
      const a = document.createElement('a');
      a.className = 'place-item' + ((state.place && state.place.code === item.code) ? ' active' : '');
      a.href = '#/p/' + encodeURIComponent(item.code);
      const initial = (item.name || '#').trim().slice(0, 1).toUpperCase();
      a.innerHTML = '<div class="place-item-avatar">' + escapeHtml(initial) + '</div><div class="place-item-body"><div class="place-item-top"><span class="place-item-name">' + escapeHtml(item.name || t('place.defaultName')) + '</span><span class="place-item-code">' + escapeHtml(item.code) + '</span></div><div class="place-item-sub">' + escapeHtml(typeLabel(item.type)) + '</div></div>';
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'place-item-del';
      del.dataset.delCode = item.code;
      del.setAttribute('aria-label', t('place.delete'));
      del.title = t('place.delete');
      del.textContent = '×';
      row.appendChild(a);
      row.appendChild(del);
      list.appendChild(row);
    }
    const sideEmpty = $('#sideEmpty');
    if (sideEmpty) sideEmpty.style.display = items.length ? 'none' : 'flex';
  }

  function renderSide() {
    const active = document.querySelector('.side-tab.active');
    const filter = active ? active.dataset.filter : 'all';
    const items = getRecentPlaces().filter(it => filter !== 'owned' || (loadLocalPlace(it.code) || {}).staffToken);
    renderSidePlaces(items);
  }

  function forgetPlace(code) {
    for (const prefix of ['hi_place_', 'hi_client_', 'hi_auto_', 'hi_staff_issued_']) cacheDelete(prefix + code);
    try {
      const owned = JSON.parse(localStorage.getItem('hi_owned') || '{}');
      delete owned[code];
      localStorage.setItem('hi_owned', JSON.stringify(owned));
    } catch {}
    if (state.place && state.place.code === code) {
      state.place = null;
      state.myTicket = null;
      state.staffToken = null;
      navigate('#/');
    }
    renderRecent();
    renderSide();
  }

  function renderQrInto(container, text) {
    if (!container) return;
    container.innerHTML = '';
    if (!text) return;
    try {
      if (typeof qrcode === 'function') {
        // qrcode-generator lib
        const typeNumber = 0; // auto
        const errorCorrectionLevel = 'M';
        const qr = qrcode(typeNumber, errorCorrectionLevel);
        qr.addData(String(text));
        qr.make();
        // render as SVG for crisp print
        const cellSize = 5;
        const margin = 0;
        const count = qr.getModuleCount();
        const size = (count + margin * 2) * cellSize;
        let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">`;
        svg += `<rect width="${size}" height="${size}" fill="#ffffff"/>`;
        svg += `<path fill="#1a1f1c" d="`;
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (qr.isDark(r, c)) {
              const x = (c + margin) * cellSize;
              const y = (r + margin) * cellSize;
              svg += `M${x},${y}h${cellSize}v${cellSize}h-${cellSize}z `;
            }
          }
        }
        svg += `"/></svg>`;
        container.innerHTML = svg;
        container._qrSvg = svg;
        container._qrText = text;
        return;
      }
    } catch (e) {
      // fallback below
    }
    // Fallback: render with simple table if library missing
    container.innerHTML = `<div style="padding:20px;font-size:13px;color:#5f6762;text-align:center">QR unavailable<br><small style="word-break:break-all">${escapeHtml(text)}</small></div>`;
  }

  function downloadQr(container, filenameBase) {
    const svg = container && container._qrSvg;
    if (!svg) { toast(t('err.generic')); return; }
    const text = container._qrText || 'qr';
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const size = 1024;
      const canvas = document.createElement('canvas');
      canvas.width = size; canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0,0,size,size);
      // padding
      const pad = 64;
      ctx.drawImage(img, pad, pad, size - pad*2, size - pad*2);
      URL.revokeObjectURL(url);
      canvas.toBlob((png) => {
        if (!png) { toast(t('err.generic')); return; }
        const a = document.createElement('a');
        const dlUrl = URL.createObjectURL(png);
        a.href = dlUrl;
        a.download = `${filenameBase || 'qr'}.png`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(dlUrl), 1000);
      }, 'image/png');
    };
    img.onerror = () => {
      // fallback: download svg directly
      URL.revokeObjectURL(url);
      const a = document.createElement('a');
      const blob2 = new Blob([svg], { type: 'image/svg+xml' });
      const u = URL.createObjectURL(blob2);
      a.href = u; a.download = `${filenameBase||'qr'}.svg`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function renderQrGenerator() {
    const input = $('#qrInput');
    const val = (input && input.value || '').trim() || `${window.location.origin}/p/23?auto=1`;
    renderQrInto($('#qrGenCanvas'), val);
  }

  function resetLocal() {
    if (!confirm(t('confirm.clearLocal'))) return;
    const toRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.startsWith('hi_') || k === 'hi_lang')) toRemove.push(k);
    }
    toRemove.forEach(k => localStorage.removeItem(k));
    state.localCache = {};
    idbClear();
    state.staffToken = null;
    state.myTicket = null;
    state.autoTicketAttempted = '';
    state.notifiedNear = false;
    state.notifiedTurn = false;
    state.lastRecallSeq = null;
    state.lastCancelSeq = null;
    state.lastStaffCurrent = null;
    state.reportedTicket = null;
    const banner = $('#callBanner');
    if (banner) banner.hidden = true;
    // preserve current in-memory lang by re-saving
    localStorage.setItem('hi_lang', state.lang);
    toast(t('msg.cleared'));
    renderRecent();
    applyStaffAccess();
    if (state.place) {
      $('#myTicket').hidden = true;
      $('#customerAction').hidden = false;
    }
  }
  // ---------------- events ----------------
  function bind() {
    const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); };

    on('#langToggle', 'click', () => { applyLang(state.lang === 'ar' ? 'en' : 'ar'); });
    on('#themeToggle', 'click', toggleTheme);
    on('#appErrorClose', 'click', () => { const bar = $('#appErrorBar'); if (bar) bar.hidden = true; });

    on('#joinForm', 'submit', (e) => { e.preventDefault(); joinByCode('panel'); });

    on('#feedbackForm', 'submit', async (e) => {
      e.preventDefault();
      const err = $('#feedbackError');
      if (err) err.textContent = '';
      const message = (($('#feedbackMessage') || {}).value || '').trim();
      if (!message) { if (err) err.textContent = t('fb.required'); return; }
      const btn = $('#feedbackSendBtn');
      if (btn) btn.disabled = true;
      try {
        await api('/api/contact', {
          method: 'POST',
          body: JSON.stringify({
            kind: (($('#feedbackKind') || {}).value) || 'feedback',
            identity: (($('#feedbackIdentity') || {}).value || '').trim(),
            message,
            website: (($('#feedbackWebsite') || {}).value || ''),
            pageUrl: location.href,
            pageTitle: document.title,
          }),
        });
        $('#feedbackMessage').value = '';
        if ($('#feedbackIdentity')) $('#feedbackIdentity').value = '';
        toast(t('fb.sent'));
      } catch (ex) {
        if (err) err.textContent = ex && ex.status === 503 ? t('fb.notConfigured') : t('fb.fail');
      } finally {
        if (btn) btn.disabled = false;
      }
    });
    on('#joinGoBtn', 'click', () => joinByCode('side'));
    on('#joinCode', 'keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); joinByCode('side'); } });
    on('#createForm', 'submit', (e) => { e.preventDefault(); createPlace(); });

    on('#heroCreateBtn', 'click', () => { const el = $('#placeName'); if (el) { el.focus(); el.scrollIntoView({behavior:'smooth', block:'center'}); } });
    on('#openCreateBtn', 'click', () => { showView('home'); setActiveNav('home'); closeMenus(); setTimeout(() => { const el = $('#placeName'); if (el) { el.focus(); el.scrollIntoView({behavior:'smooth', block:'center'}); } }, 120); });
    on('#heroHowBtn', 'click', () => { const el = document.getElementById('howSection'); if (el) el.scrollIntoView({behavior:'smooth', block:'start'}); });

    on('#takeNumberBtn', 'click', () => state.staffToken ? issueNumberForCustomer() : takeNumber(false));
    on('#enableNotifyBtn', 'click', enableNotifications);
    on('#pushEnableBtn', 'click', enableNotifications);
    on('#pushTestBtn', 'click', async () => {
      const btn = $('#pushTestBtn');
      if (btn) btn.disabled = true;
      try {
        const sub = await subscribePush();
        if (!sub) { toast(t('msg.notifyUnsupported')); return; }
        const data = await api(`/api/places/${encodeURIComponent(state.place.code)}/push-test`, {
          method: 'POST',
          body: JSON.stringify({ clientKey: clientKey(state.place.code), staffToken: state.staffToken || undefined, endpoint: sub.endpoint }),
        });
        const status = data.status || 0;
        const msg = data.ok ? `الإشعارات: قبلها الخادم (${status})` : `الإشعارات: رفض (${status || data.reason || '?'})`;
        toast(msg);
      } catch {
        toast('الإشعارات: فشل الاختبار');
      } finally {
        if (btn) btn.disabled = false;
      }
    });
    on('#newNumberBtn', 'click', () => takeNumber(true));
    on('#reportMissedBtn', 'click', reportMissedTurn);
    on('#cancelTicketBtn', 'click', cancelMyTicket);
    on('#retakeNumberBtn', 'click', () => takeNumber(false));
    on('#callBannerClose', 'click', () => {
      const b = $('#callBanner'); if (b) b.hidden = true;
      // Closing a cancellation notice acknowledges it for every staff device.
      if (state.pendingCancelAck && state.staffToken) {
        const at = state.pendingCancelAck;
        state.pendingCancelAck = 0;
        staffAction('cancel-ack', { at }).catch(() => {});
      }
    });
    on('#staffRequestsList', 'click', (e) => {
      const btn = e.target.closest('[data-request-id]');
      if (!btn) return;
      staffAction('dismiss', { id: btn.dataset.requestId }).catch(() => {});
    });
    on('#staffCancellationsList', 'click', (e) => {
      const btn = e.target.closest('[data-cancel-at]');
      if (!btn) return;
      staffAction('cancel-ack', { at: Number(btn.dataset.cancelAt) }).catch(() => {});
    });

    on('#pinForm', 'submit', (e) => { e.preventDefault(); unlockStaff(); });
    on('#staffLockBtn', 'click', () => { if (state.staffToken) { lockStaff(); } else { const p=$('#pinInput'); if(p) p.focus(); } });

    on('#nextBtn', 'click', () => staffAction('next').catch(()=>{}));
    on('#prevBtn', 'click', () => staffAction('prev').catch(()=>{}));
    on('#repeatBtn', 'click', () => {
      if (!state.place) return;
      staffAction('recall').then(() => toast(t('msg.recall'))).catch(() => {});
    });
    on('#resetBtn', 'click', async () => {
      if (!confirm(t('confirm.reset'))) return;
      try {
        await staffAction('reset');
        if (state.place) {
          state.myTicket = null;
          state.notifiedNear = false;
          state.notifiedTurn = false;
          state.autoTicketAttempted = '';
          cacheDelete(autoKey(state.place.code));
          clearLocalField(state.place.code, 'myTicket');
          renderPlace();
        }
        toast(t('msg.reset'));
      } catch {}
    });

    // copy/share
    on('#copyPlaceLinkBtn', 'click', async () => { if (!state.place) return; await copyText(placeUrl(state.place.code)); toast(t('msg.copied')); });
    on('#firstRunClose', 'click', () => { if (state.place) localStorage.setItem(firstRunKey(state.place.code), '1'); renderFirstRunGuide(); });
    on('#firstRunCopyLink', 'click', async () => { if (!state.place) return; await copyText(placeUrl(state.place.code)); toast(t('msg.copied')); });
    on('#firstRunShowQr', 'click', () => { const el = $('#qrFrame'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    on('#firstRunStaff', 'click', () => { const el = $(state.staffToken ? '#staffControls' : '#staffLockBtn'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    on('#firstRunDisplay', 'click', () => { if (!state.place) return; window.open(displayUrl(state.place.code), '_blank', 'noopener'); });
    on('#copyDisplayLinkBtn', 'click', async () => { if (!state.place) return; await copyText(displayUrl(state.place.code)); toast(t('msg.copied')); });
    on('#copyLinkBtn2', 'click', async () => { if (!state.place) return; await copyText(placeUrl(state.place.code)); toast(t('msg.copied')); });
    on('#copyStaffLinkBtn', 'click', async () => { if (!state.place || !state.staffToken) { toast(t('err.pin')); return; } await copyText(staffLinkForPlace(state.place)); toast(t('msg.copied')); });
    on('#downloadQrBtn', 'click', () => { if (!state.place) return; downloadQr($('#qrCanvas'), 'hi-' + state.place.code); });

    // edit name
    on('#editNameBtn', 'click', () => { const box = $('#placeNameEdit'); if(!box) return; box.hidden = !box.hidden; if (!box.hidden) { const i=$('#placeNameInput'); if(i) i.focus(); } });
    on('#saveNameBtn', 'click', async () => {
      if (!state.place) return;
      const name = ($('#placeNameInput').value || '').trim().slice(0, 60);
      if (!name) return;
      const btn = $('#saveNameBtn');
      if (btn) btn.disabled = true;
      const pin = ($('#pinInput').value || '').trim();
      try {
        const data = await api(`/api/places/${encodeURIComponent(state.place.code)}/name`, {
          method: 'PATCH',
          body: JSON.stringify({
            name,
            staffToken: state.staffToken || undefined,
            pin: !state.staffToken && pin ? pin : undefined,
          }),
        });
        state.place.name = data.name || name;
        saveLocalPlace(state.place.code, { name: state.place.name });
        $('#placeNameEdit').hidden = true;
        renderRecent();
        toast(t('msg.nameSaved'));
      } catch (e) {
        toast(t(e.status === 403 ? 'err.pin' : 'err.generic'));
      } finally {
        if (btn) btn.disabled = false;
      }
    });
    on('#placeNameInput', 'keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); const b=$('#saveNameBtn'); if(b) b.click(); } });

    // mode switch
    $$('.mode-btn').forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.mode)));

    // local clear
    on('#clearLocalBtn', 'click', resetLocal);
    on('#menuClearLocal', 'click', () => { closeMenus(); resetLocal(); });

    // QR generator
    on('#genQrBtn', 'click', () => { const v = ($('#qrInput') && $('#qrInput').value || '').trim(); if (!v) return; renderQrInto($('#qrGenCanvas'), v); });
    on('#qrInput', 'input', () => { const v = ($('#qrInput') && $('#qrInput').value || '').trim(); if (v) renderQrInto($('#qrGenCanvas'), v); });
    on('#genQrForPlaceBtn', 'click', () => {
      if (state.place) { $('#qrInput').value = placeUrl(state.place.code); renderQrInto($('#qrGenCanvas'), placeUrl(state.place.code)); }
      else { const v = `${window.location.origin}/p/23?auto=1`; $('#qrInput').value = v; renderQrInto($('#qrGenCanvas'), v); }
    });
    on('#downloadQrGenBtn', 'click', () => downloadQr($('#qrGenCanvas'), 'hi-qr'));

    // nav
    on('#backHome', 'click', () => navigate('#/'));
    on('#mobileBackBtn', 'click', () => { if (state.route && state.route.name === 'home') { window.scrollTo({top:0,behavior:'smooth'}); return; } navigate('#/'); });
    $$('.rail-btn[data-route="home"]').forEach(b => b.addEventListener('click', () => navigate('#/')));
    $$('.rail-btn[data-route="qr"]').forEach(b => b.addEventListener('click', () => navigate('#/qr')));
    on('#railPlaceBtn', 'click', () => {
      if (state.place) {
        navigate('#/p/' + encodeURIComponent(state.place.code));
        return;
      }
      // On phones the side panel is hidden, so the bottom "Queue" button
      // must open the code entry instead of showing an error.
      showView('home');
      setActiveNav('home');
      closeMenus();
      setTimeout(() => {
        const input = $('#joinCodeInput') || $('#joinCode');
        if (input) { input.focus(); input.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      }, 120);
    });

    // top/menu actions
    on('#topMenuBtn', 'click', (e) => { e.stopPropagation(); toggleMenu(); });
    on('#menuToggle', 'click', (e) => { e.stopPropagation(); toggleMenu(); });
    on('#mobileMenuBtn', 'click', (e) => { e.stopPropagation(); toggleMenu(); });
    document.addEventListener('click', (e) => {
      const menu = $('#topMenu'); const btn = $('#topMenuBtn'); const mb = $('#menuToggle'); const mmb = $('#mobileMenuBtn');
      if (!menu || menu.hidden) return;
      if (menu.contains(e.target) || (btn && btn.contains(e.target)) || (mb && mb.contains(e.target)) || (mmb && mmb.contains(e.target))) return;
      closeMenus();
    });
    on('#menuCopyLink', 'click', async () => { closeMenus(); if (!state.place) { await copyText(window.location.href); } else { await copyText(placeUrl(state.place.code)); } toast(t('msg.copied')); });
    on('#menuCopyCode', 'click', async () => { closeMenus(); if (!state.place) return; await copyText(state.place.code); toast(t('msg.copied')); });
    on('#menuToggleTheme', 'click', () => { closeMenus(); toggleTheme(); });
    on('#menuToggleLang', 'click', () => { closeMenus(); applyLang(state.lang === 'ar' ? 'en' : 'ar'); });
    on('#menuStaffEntry', 'click', () => {
      closeMenus();
      if (!state.place) { toast(state.lang === 'ar' ? 'افتح مكاناً أولاً' : 'Open a place first'); return; }
      applyCustomerView(false);
      const staff = state.staffToken ? ($('#staffControls') || $('#staffLock')) : $('#staffLock');
      if (staff) staff.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    const openContactForm = () => {
      navigate('#/');
      setTimeout(() => {
        const el = $('#feedbackPanel');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 200);
    };
    on('#menuPro', 'click', () => { closeMenus(); navigate('#/pro'); });
    on('#menuContact', 'click', () => { closeMenus(); openContactForm(); });
    on('#proContactBtn', 'click', openContactForm);
    on('#proContactInline', 'click', openContactForm);
    on('#proBackBtn', 'click', () => navigate('#/'));

    // side tabs
    $$('.side-tab').forEach(tab => tab.addEventListener('click', () => {
      $$('.side-tab').forEach(x => x.classList.remove('active'));
      tab.classList.add('active');
      renderSide();
    }));
    on('#recentList', 'click', (e) => {
      const btn = e.target.closest('[data-del-code]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const code = btn.dataset.delCode;
      if (!confirm(t('confirm.forgetPlace', { code }))) return;
      forgetPlace(code);
    });

    window.addEventListener('hashchange', handleRoute);

    const unlockAudio = () => {
      try { const Ctx = window.AudioContext || window.webkitAudioContext; if (Ctx) { const c = new Ctx(); c.resume().finally(()=>c.close().catch(()=>{})); } } catch {}
      document.removeEventListener('click', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
    };
    document.addEventListener('click', unlockAudio, { passive: true });
    document.addEventListener('touchstart', unlockAudio, { passive: true });
  }

  // ---------------- init ----------------
  function applyTheme(theme, persist=true) {
    const t = theme === 'dark' ? 'dark' : 'light';
    state.theme = t;
    document.documentElement.dataset.theme = t;
    const meta = document.getElementById('metaThemeColor');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#111b21' : '#f0f2f5');
    if (persist) localStorage.setItem('hi_theme', t);
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
  }

  function hideSplash() {
    const splash = document.getElementById('splash');
    if (!splash) return;
    splash.classList.add('hide');
    setTimeout(() => { splash.style.display = 'none'; }, 450);
  }

  function setActiveNav(name) {
    $$('.rail-btn[data-nav]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.nav === name);
    });
  }

  function updateTopbar() {
    const route = state.route || parseRoute();
    const eyebrow = $('#mainEyebrow');
    const title = $('#mainTitle');
    const live = $('#liveBadge');
    if (route.name === 'place' && state.place) {
      if (eyebrow) eyebrow.textContent = t('place.eyebrow');
      if (title) title.textContent = state.place.name || t('place.defaultName');
      if (live) live.hidden = false;
    } else if (route.name === 'qr') {
      if (eyebrow) eyebrow.textContent = 'hi.com.ly';
      if (title) title.textContent = t('qrgen.title');
      if (live) live.hidden = true;
    } else if (route.name === 'pro') {
      if (eyebrow) eyebrow.textContent = 'hi.com.ly';
      if (title) title.textContent = t('menu.pro');
      if (live) live.hidden = true;
    } else {
      if (eyebrow) eyebrow.textContent = 'hi.com.ly';
      if (title) title.textContent = t('main.title');
      if (live) live.hidden = true;
    }
  }

  function closeMenus() {
    const m = $('#topMenu');
    if (m) m.hidden = true;
    const b = $('#topMenuBtn');
    if (b) b.setAttribute('aria-expanded', 'false');
    const mb = $('#menuToggle');
    if (mb) mb.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu() {
    const m = $('#topMenu');
    if (!m) return;
    const willOpen = m.hidden;
    closeMenus();
    m.hidden = !willOpen;
    const b = $('#topMenuBtn');
    if (b) b.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    const mb = $('#menuToggle');
    if (mb) mb.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  function registerSW() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      });
    }
  }

  async function init() {
    $$('[data-app-version]').forEach(el => { el.textContent = APP_VERSION; });
    window.addEventListener('error', (e) => reportUiError(e.error || e.message));
    window.addEventListener('unhandledrejection', (e) => reportUiError(e.reason));
    state.theme = localStorage.getItem('hi_theme') || 'light';
    bind();
    applyTheme(state.theme, false);
    await loadLocalCache();
    applyLang(state.lang);
    const demoQr = `${window.location.origin}/p/23?auto=1`;
    const qrInput = $('#qrInput');
    if (qrInput) {
      qrInput.value = demoQr;
      qrInput.placeholder = demoQr;
    }
    renderQrInto($('#qrGenCanvas'), demoQr);
    renderRecent();
    renderSide();
    handleRoute();
    registerSW();
    setTimeout(hideSplash, 700);
    setTimeout(hideSplash, 2200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
