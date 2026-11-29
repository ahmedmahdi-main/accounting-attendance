// core.js — الأجزاء المشتركة بين نظام الحضور (index.html) وشاشة الطالب (student.html)
// تحتوي: المنهج الدراسي، ومعادلات الساعات والإنذارات.
// تعتمد على المتغيرات العامة التي تعرّفها الصفحة المستدعية: settings و lectures.
// عند تغيير مادة أو أستاذ يكفي تعديل هذا الملف مرة واحدة.

const CURRICULUM = [
  { id: "s1-1", stage: "الأولى", subject: "أساسيات المحاسبة 1", professors: ["ا.م.د. محمد سلمان", "أيمن محمد علي"] },
  { id: "s1-2", stage: "الأولى", subject: "الرياضيات العامة 1", professors: ["م.م. عمار محمد جواد"] },
  { id: "s1-3", stage: "الأولى", subject: "مبادئ اقتصاد", professors: ["أ. م. د. رجاء جابر", "أ.م. مصطفى سلام"] },
  { id: "s1-4", stage: "الأولى", subject: "مبادئ إدارة الأعمال", professors: ["م.د. عادل مجيد"] },
  { id: "s1-5", stage: "الأولى", subject: "اللغة الإنكليزية 1", professors: ["م. غيث صالح مهدي"] },
  { id: "s1-6", stage: "الأولى", subject: "الديمقراطية وحقوق الإنسان", professors: ["م.م. زينب عطيوي", "م. فراس الحسيني"] },

  { id: "s4-1", stage: "الرابعة", subject: "مناهج بحث", professors: ["منتصر عمران ناجي", "ثامر ياس خضير"] },
  { id: "s4-2", stage: "الرابعة", subject: "محاسبة متخصصة", professors: ["أمل محمد سلمان", "أنمار عدنان خضير"] },
  { id: "s4-3", stage: "الرابعة", subject: "محاسبة ادارية", professors: ["حيدر علي جراد", "حسام محمد علي مهدي"] },
  { id: "s4-4", stage: "الرابعة", subject: "محاسبة دولية", professors: ["حسين عمران ناجي", "محمد علي جعفر"] },
  { id: "s4-5", stage: "الرابعة", subject: "كلفة متقدمة", professors: ["صلاح مهدي الكواز", "صادق هادي محي"] },
  { id: "s4-6", stage: "الرابعة", subject: "معايير تدقيق دولية", professors: ["أزهر صبحي عبد الحسين", "محمد حسين علي", "علي محمد شنان"] },

  { id: "s3-1", stage: "الثالثة", subject: "اساسيات التكاليف", professors: ["محمد وفي عباس", "أحمد ناصر عباس"] },
  { id: "s3-2", stage: "الثالثة", subject: "محاسبة ضريبة", professors: ["عبد الرسول عبد العباس", "علي محمد حسن محمد جواد"] },
  { id: "s3-3", stage: "الثالثة", subject: "محاسبة منشات", professors: ["لمياء علي ابراهيم", "ميساء سعد حبي"] },
  { id: "s3-4", stage: "الثالثة", subject: "نظام محاسبي موحد", professors: ["أحمد نعمة عبد", "حسن عبد الكريم"] },
  { id: "s3-5", stage: "الثالثة", subject: "محاسبة شركات", professors: ["جاسم عيدان براك", "جنان عبد خاجي"] },
  { id: "s3-6", stage: "الثالثة", subject: "مناهج بحث", professors: ["حسين عبد علي", "محمد ديوان شنيور", "مرتضى حسن خليف"] },
  { id: "s3-7", stage: "الثالثة", subject: "تطبيقات محاسبية", professors: ["بشرى جابر محمد جواد"] },

  { id: "s2-1", stage: "الثانية", subject: "محاسبة متوسطة", professors: ["مشتاق طالب عبد الامير", "شهد عودة عبد العباس"] },
  { id: "s2-2", stage: "الثانية", subject: "محاسبة انكليزي", professors: ["أحمد نجاح هادي", "مؤيد مهدي صالح"] },
  { id: "s2-3", stage: "الثانية", subject: "محاسبة حكومية", professors: ["محمد جبار فشاخ", "أيمن محمد علي"] },
  { id: "s2-4", stage: "الثانية", subject: "مبادئ بحوث عمليات", professors: ["علي عبد الحسن"] },
  { id: "s2-5", stage: "الثانية", subject: "اللغة العربية", professors: ["هالة كريم رضا"] },
  { id: "s2-6", stage: "الثانية", subject: "المالية العامة", professors: ["ليلى محسن الحكيم", "فرقد محمد بكر"] },
  { id: "s2-7", stage: "الثانية", subject: "علم الحاسوب", professors: ["فاروق خضير عباس"] }
];

function getStageThresholds(stage) {
  const isStage4 = (stage === 'الرابعة');
  return {
    w1: isStage4 ? Number(settings.s4Warn1 || 5) : Number(settings.s123Warn1 || 8),
    w2: isStage4 ? Number(settings.s4Warn2 || 10) : Number(settings.s123Warn2 || 10),
    expel: isStage4 ? Number(settings.s4Expel || 15) : Number(settings.s123Expel || 14)
  };
}

function evaluateSubjectAlert(absentLectures, stage) {
  const weeks = Number(settings.courseLectures) || 15;
  const hrsPerLec = Number(settings.lectureHours) || 3;
  const totalSubjectHours = weeks * hrsPerLec; // 3 × 15 = 45 ساعة
  const absentHours = absentLectures * hrsPerLec;

  const th = getStageThresholds(stage);
  const warn1HoursReq = Math.ceil((totalSubjectHours * th.w1) / 100);
  const warn2HoursReq = Math.ceil((totalSubjectHours * th.w2) / 100);
  const expelHoursReq = Math.ceil((totalSubjectHours * th.expel) / 100);

  const warn1LecsReq = Math.max(2, Math.ceil(warn1HoursReq / hrsPerLec));
  const warn2LecsReq = Math.max(3, Math.ceil(warn2HoursReq / hrsPerLec));
  const expelLecsReq = Math.max(4, Math.ceil(expelHoursReq / hrsPerLec));

  let statusCode = 'OK', statusLabel = 'منتظم', rank = 0;
  let pct = totalSubjectHours > 0 ? (absentHours / totalSubjectHours) * 100 : 0;

  if (absentLectures >= expelLecsReq) {
    statusCode = 'EXPELLED';
    statusLabel = 'فصل بالغياب';
    rank = 3;
    pct = th.expel + ((absentLectures - expelLecsReq) * (hrsPerLec / totalSubjectHours) * 100);
  } else if (absentLectures >= warn2LecsReq) {
    statusCode = 'WARN2';
    statusLabel = 'إنذار نهائي';
    rank = 2;
    pct = th.w2;
  } else if (absentLectures >= warn1LecsReq) {
    statusCode = 'WARN1';
    statusLabel = 'إنذار أولي';
    rank = 1;
    pct = th.w1;
  }

  return {
    absentLectures,
    absentHours,
    totalSubjectHours,
    pct,
    statusCode,
    statusLabel,
    rank,
    warn1HoursReq,
    warn2HoursReq,
    expelHoursReq
  };
}

function calculateStudentStats(student, subjectFilter = 'ALL') {
  const weeks = Number(settings.courseLectures) || 15;
  const hrsPerLec = Number(settings.lectureHours) || 3;
  const totalSubjectHours = weeks * hrsPerLec;

  if (subjectFilter !== 'ALL') {
    let present = 0, absent = 0, excused = 0;
    lectures.forEach(lec => {
      if (lec.stage !== student.stage || lec.actualShift !== student.actualShift || lec.section !== student.section) return;
      if (lec.subjectId !== subjectFilter) return;
      const status = (lec.records && lec.records[student.id]) ? lec.records[student.id] : 'P';
      if (status === 'P') present++;
      else if (status === 'A') absent++;
      else if (status === 'E') excused++;
    });

    const evalRes = evaluateSubjectAlert(absent, student.stage);
    return {
      present,
      absent,
      excused,
      absentHours: evalRes.absentHours,
      denominator: totalSubjectHours,
      pct: evalRes.pct,
      statusCode: evalRes.statusCode,
      statusLabel: evalRes.statusLabel
    };
  }

  const stageCourses = CURRICULUM.filter(c => c.stage === student.stage);
  let totalPresent = 0, totalAbsent = 0, totalExcused = 0;
  let worstEval = evaluateSubjectAlert(0, student.stage);

  stageCourses.forEach(c => {
    let subAbsent = 0;
    lectures.forEach(lec => {
      if (lec.stage !== student.stage || lec.actualShift !== student.actualShift || lec.section !== student.section) return;
      if (lec.subjectId !== c.id) return;
      const status = (lec.records && lec.records[student.id]) ? lec.records[student.id] : 'P';
      if (status === 'P') totalPresent++;
      else if (status === 'A') { totalAbsent++; subAbsent++; }
      else if (status === 'E') totalExcused++;
    });

    const subEval = evaluateSubjectAlert(subAbsent, student.stage);
    if (subEval.rank > worstEval.rank || (subEval.rank === worstEval.rank && subEval.absentHours > worstEval.absentHours)) {
      worstEval = subEval;
    }
  });

  return {
    present: totalPresent,
    absent: totalAbsent,
    excused: totalExcused,
    absentHours: totalAbsent * hrsPerLec,
    denominator: totalSubjectHours,
    pct: worstEval.pct,
    statusCode: worstEval.statusCode,
    statusLabel: worstEval.statusLabel
  };
}
