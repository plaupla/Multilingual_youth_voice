// Demo data for the Multilingual Youth Voice prototype (v2).
// The question is the real one from the active BASAibu Java mini wikithon.
// The example entries are MADE UP for this prototype. They are not real entries.
// All Javanese (question excepted) is a draft and needs checking by native speakers.
// "draft" = what a model might produce. Some drafts contain deliberate mistakes,
// fixed through "flags", to show why the writer checks them.
window.TS_DATA = {
  question: {
    jv: "Akeh bocah ing Banyumas sing metu sekolah amarga maneka warna alesan. Miturut panemumu, langkah apa sing bisa ditindakake supaya bocah-bocah Banyumas tetep semangat lan bisa nerusake pendhidhikane?",
    id: "Banyak anak di Banyumas putus sekolah karena berbagai alasan. Menurutmu, langkah apa yang bisa diambil agar anak-anak Banyumas tetap semangat dan bisa melanjutkan pendidikannya?",
    en: "Many children in Banyumas drop out of school for various reasons. In your opinion, what steps can we take to keep the children of Banyumas motivated and enable them to continue their education?"
  },
  // Topics are set per question by wiki staff. Stored as keys, shown in each language.
  topics: {
    cost: { jv: "Ragad sekolah", id: "Biaya sekolah", en: "School costs" },
    distance: { jv: "Adoh lan transportasi", id: "Jarak dan transportasi", en: "Distance and transport" },
    work: { jv: "Ngewangi wong tuwa nyambut gawe", id: "Membantu orang tua bekerja", en: "Helping parents work" },
    marriage: { jv: "Nikah enom", id: "Pernikahan dini", en: "Early marriage" },
    motivation: { jv: "Semangat lan mentor", id: "Motivasi dan mentor", en: "Motivation and mentors" },
    school: { jv: "Kualitas sekolah lan guru", id: "Kualitas sekolah dan guru", en: "School and teacher quality" }
  },
  // Groups of similar main asks across languages. In the real version an AI suggests
  // the groups from the Indonesian versions and staff confirm or rename them.
  ideas: {
    transport: { label: { jv: "Bis sekolah lan angkot gratis", id: "Bus sekolah dan angkot gratis", en: "Free school bus and minibus" },
      summary: { jv: "Sekolahe adoh lan ongkose larang, dadi akeh sing mandeg.", id: "Sekolah jauh dan ongkos mahal, jadi banyak yang berhenti.", en: "Schools are far and fares are expensive, so many stop going." }, confirmed: true },
    scholarship: { label: { jv: "Beasiswa cilik nggo buku lan seragam", id: "Beasiswa kecil untuk buku dan seragam", en: "Small grants for books and uniforms" },
      summary: { jv: "Ragad cilik-cilik kaya seragam lan buku marai bocah mandeg.", id: "Biaya kecil seperti seragam dan buku membuat anak berhenti.", en: "Small costs like uniforms and books push children out." }, confirmed: true },
    mentor: { label: { jv: "Kakak asuh lan mentor saka desa", id: "Kakak asuh dan mentor dari desa", en: "Older students from the village as mentors" },
      summary: { jv: "Bocah butuh conto lan kanca crita sing wis kuliah.", id: "Anak butuh teladan dan teman cerita yang sudah kuliah.", en: "Children need role models who have gone on to study." }, confirmed: true },
    flexible: { label: { jv: "Aturan luwes nggo bocah sing nyambi kerja", id: "Aturan fleksibel untuk anak yang bekerja", en: "Flexible school for students who work" },
      summary: { jv: "Bocah sing kudu kerja butuh kelas sore utawa aturan sing luwes.", id: "Anak yang harus bekerja butuh kelas sore atau aturan yang fleksibel.", en: "Students who must work need afternoon classes or flexible rules." }, confirmed: false },
    counsellor: { label: { jv: "Guru BK sing nekani lan ngrungokna", id: "Guru BK yang mendatangi dan mendengar", en: "Counsellors who visit and listen" },
      summary: { jv: "Sekolah kudu takon kenangapa bocah mbolos, aja mung ngukum.", id: "Sekolah harus bertanya kenapa anak bolos, bukan hanya menghukum.", en: "Schools should ask why students skip, not just punish them." }, confirmed: false },
    marriage: { label: { jv: "Ngobrol karo wong tuwa babagan nikah enom", id: "Bicara dengan orang tua soal pernikahan dini", en: "Talking with parents about early marriage" },
      summary: { jv: "Bocah wadon kerep mandeg merga dinikahna enom.", id: "Anak perempuan sering berhenti karena dinikahkan muda.", en: "Girls often leave school because they are married young." }, confirmed: true },
    internet: { label: { jv: "Wifi gratis nang desa dhuwur", id: "Wifi gratis di desa dataran tinggi", en: "Free wifi in highland villages" },
      summary: { jv: "Sinyal elek marai angel sinau lan nggolet informasi.", id: "Sinyal jelek membuat sulit belajar dan mencari informasi.", en: "Poor signal makes it hard to study and find information." }, confirmed: false }
  },
  varieties: ["Banyumasan (ngapak)", "Ngoko", "Krama", "Campuran / Campur / Mixed"],
  examples: [
    {
      id: "ex-bis-sekolah",
      quotes: {
        transport: { jv: "Inyong usul ana bis sekolah gratis sekang desa.", id: "Saya mengusulkan ada bus sekolah gratis dari desa.", en: "I propose a free school bus from the village." },
        scholarship: { jv: "Beasiswa cilik-cilikan nggo tuku buku lan seragam.", id: "Beasiswa kecil untuk membeli buku dan seragam.", en: "Small scholarships to buy books and uniforms." },
        counsellor: { jv: "Guru BK ya kudu sering teka maring umah bocah sing arep metu sekolah.", id: "Guru BK juga harus sering datang ke rumah anak yang akan keluar sekolah.", en: "School counsellors should also visit the homes of children who are about to drop out." }
      },
      ideas: ["transport", "scholarship", "counsellor"],
      author: "Dewi, 17",
      orig: "jv",
      variety: "Banyumasan (ngapak)",
      topics: ["cost", "distance"],
      main: "jv",
      text: {
        title: "Bis Sekolah Gratis karo Beasiswa Cilik-cilikan",
        ask: "Bis sekolah gratis sekang desa lan beasiswa cilik-cilikan nggo buku karo seragam.",
        text: "Nang desaku akeh bocah sing ora nerusna sekolah maring SMA. Jerene sekolahe adoh, ongkose larang, terus wong tuane butuh dibantu nang sawah. Inyong usul ana bis sekolah gratis sekang desa, terus beasiswa cilik-cilikan nggo tuku buku lan seragam. Guru BK ya kudu sering teka maring umah bocah sing arep metu sekolah, ngajak ngobrol bocah karo wong tuane."
      },
      draft: {
        id: {
          title: "Bus Sekolah Gratis dan Beasiswa untuk Anak Kecil",
          ask: "Bus sekolah gratis dari desa dan beasiswa untuk anak kecil untuk buku dan seragam.",
          text: "Di desa saya banyak anak yang tidak melanjutkan sekolah ke SMA. Katanya sekolahnya jauh, biayanya mahal, dan orang tuanya butuh dibantu di sawah. Saya mengusulkan ada bus sekolah gratis dari desa, lalu beasiswa untuk anak kecil untuk membeli buku dan seragam. Guru BK juga harus sering datang ke rumah anak yang akan keluar sekolah, mengajak bicara anak dan orang tuanya."
        },
        en: {
          title: "Free School Bus and Scholarships for Young Children",
          ask: "A free school bus from the village and scholarships for young children for books and uniforms.",
          text: "In my village many children do not continue to senior high school. They say the school is far, it is expensive, and their parents need help in the rice fields. I propose a free school bus from the village, and scholarships for young children to buy books and uniforms. School counsellors should also visit the homes of children who are about to drop out, and talk with the children and their parents."
        }
      },
      flags: [
        {
          word: "cilik-cilikan",
          note: { jv: "AI ora yakin: 'bocah cilik' apa 'jumlah sing cilik'?", id: "AI ragu: 'anak kecil' atau 'jumlah kecil'?", en: "AI unsure: 'young children' or 'small amounts'?" },
          option: { id: "beasiswa kecil", en: "small scholarships" },
          gloss: { jv: "sithik-sithik, ora akeh", id: "kecil-kecilan, jumlah kecil", en: "small, in small amounts" },
          repl: [
            ["id", "beasiswa untuk anak kecil", "beasiswa kecil"], ["id", "Beasiswa untuk Anak Kecil", "Beasiswa Kecil"],
            ["en", "scholarships for young children", "small scholarships"], ["en", "Scholarships for Young Children", "Small Scholarships"]
          ]
        },
        {
          word: "metu sekolah",
          note: { jv: "Diwaca 'metu sekolah' (mandeg sekolah).", id: "Dibaca 'keluar sekolah' (putus sekolah).", en: "Read as 'drop out of school'." },
          gloss: { jv: "mandeg sekolah", id: "putus sekolah", en: "drop out of school" }
        }
      ],
      seed: { status: { id: "edited", en: "checked" } }
    },
    {
      id: "ex-nyambi-kerja",
      quotes: {
        flexible: { jv: "Inyong usul sekolah nduwe kelas sore utawa Paket C sing luwes.", id: "Saya mengusulkan sekolah punya kelas sore atau Paket C yang fleksibel.", en: "I propose that schools offer afternoon classes or a flexible Paket C programme." },
        marriage: { jv: "Desa karo KUA ya kudu sering ngobrol karo wong tuwa ben ora kesusu nikahna anake.", id: "Desa dan KUA juga harus sering berbicara dengan orang tua agar tidak terburu-buru menikahkan anaknya.", en: "The village and the KUA should talk with parents often so they do not rush to marry off their children." }
      },
      ideas: ["flexible", "marriage"],
      author: "Bayu, 19",
      orig: "jv",
      variety: "Banyumasan (ngapak)",
      topics: ["work", "marriage"],
      main: "id",
      text: {
        title: "Sekolah Karo Nyambi Kerja",
        ask: "Sekolah kudu nduwe jadwal sing luwes nggo bocah sing nyambi kerja, lan desa kudu ngajak wong tuwa ben ora kesusu nikahna anake.",
        text: "Kanca-kancaku akeh sing metu sekolah merga kudu nyambi kerja nang toko utawa nang pabrik bulu mata. Ana uga kanca wadon sing dinikahna pas isih kelas 10. Inyong usul sekolah nduwe kelas sore utawa Paket C sing luwes, dadi bocah sing nyambi kerja tetep bisa sekolah. Desa karo KUA ya kudu sering ngobrol karo wong tuwa ben ora kesusu nikahna anake."
      },
      draft: {
        id: {
          title: "Sekolah Sambil Bekerja",
          ask: "Sekolah harus punya jadwal yang fleksibel untuk anak yang sambil bekerja, dan desa harus mengajak orang tua agar tidak terpaksa menikahkan anaknya.",
          text: "Banyak teman saya yang keluar sekolah karena harus sambil bekerja di toko atau di pabrik bulu mata. Ada juga teman perempuan yang dinikahkan saat masih kelas 10. Saya mengusulkan sekolah punya kelas sore atau Paket C yang fleksibel, jadi anak yang sambil bekerja tetap bisa sekolah. Desa dan KUA juga harus sering berbicara dengan orang tua agar tidak terpaksa menikahkan anaknya."
        },
        en: {
          title: "Going to School While Working",
          ask: "Schools should have flexible timetables for children who also work, and villages should talk with parents so they are not forced to marry off their children.",
          text: "Many of my friends dropped out of school because they also had to work in shops or in eyelash factories. One girl I know was married off while still in Year 10. I propose that schools offer afternoon classes or a flexible Paket C (equivalency) programme, so children who work can still study. The village and the religious affairs office (KUA) should also talk with parents often so they are not forced to marry off their children."
        }
      },
      flags: [
        {
          word: "kesusu",
          note: { jv: "AI ora yakin: 'kesusu' apa 'kepeksa'?", id: "AI ragu: 'terburu-buru' atau 'terpaksa'?", en: "AI unsure: 'in a hurry' or 'forced'?" },
          option: { id: "terburu-buru", en: "rush" },
          gloss: { jv: "cepet-cepet", id: "terburu-buru", en: "in a hurry, rushing" },
          repl: [
            ["id", "agar tidak terpaksa menikahkan", "agar tidak terburu-buru menikahkan"],
            ["en", "so they are not forced to marry off", "so they do not rush to marry off"]
          ]
        },
        {
          word: "nyambi",
          note: { jv: "Diwaca 'karo nyambut gawe'.", id: "Dibaca 'sambil (bekerja)'.", en: "Read as 'while also (working)'." },
          gloss: { jv: "karo nindakake liyane", id: "sambil (bekerja)", en: "while also (working)" }
        }
      ],
      seed: { status: { id: "edited", en: "edited" } }
    },
    {
      id: "ex-kakak-asuh",
      quotes: {
        mentor: { jv: "Aku usul saben desa duwe kakak asuh, yaiku mahasiswa saka desa dhewe.", id: "Saya mengusulkan setiap desa punya kakak asuh, yaitu mahasiswa dari desa sendiri.", en: "I propose that every village has student mentors from the village itself." },
        internet: { jv: "Nang desa dhuwur sinyale elek, dadi uga perlu wifi gratis nang balai desa.", id: "Di desa dataran tinggi sinyalnya jelek, jadi juga perlu wifi gratis di balai desa.", en: "In highland villages the signal is poor, so free wifi at the village hall is also needed." }
      },
      ideas: ["mentor", "internet"],
      author: "Sari, 20",
      orig: "jv",
      variety: "Ngoko",
      topics: ["motivation"],
      owntags: ["Sinyal internet"],
      main: "jv",
      text: {
        title: "Kakak Asuh saka Desa Dhewe",
        ask: "Mahasiswa saka desa dhewe dadi kakak asuh kanggo bocah SMP lan SMA, ketemu saben minggu.",
        text: "Aku biyen meh metu sekolah merga ora ngerti sekolah iku gunane apa. Sing marai aku tetep sekolah yaiku mbak sepupuku sing kuliah, dheweke kerep crita lan ngewangi PR. Aku usul saben desa duwe kakak asuh, yaiku mahasiswa saka desa dhewe sing gelem ketemu bocah SMP lan SMA saben minggu, sanajan mung lewat WA. Nanging nang desa dhuwur sinyale elek, dadi uga perlu wifi gratis nang balai desa."
      },
      draft: {
        id: {
          title: "Kakak Asuh dari Desa Sendiri",
          ask: "Mahasiswa dari desa sendiri menjadi kakak asuh untuk anak SMP dan SMA, bertemu setiap minggu.",
          text: "Dulu saya hampir keluar sekolah karena tidak tahu apa gunanya sekolah. Yang membuat saya tetap sekolah adalah kakak sepupu saya yang kuliah, dia sering bercerita dan membantu PR. Saya mengusulkan setiap desa punya kakak asuh, yaitu mahasiswa dari desa sendiri yang mau bertemu anak SMP dan SMA setiap minggu, walaupun hanya lewat WA. Tetapi di desa dataran tinggi sinyalnya jelek, jadi juga perlu wifi gratis di balai desa."
        },
        en: {
          title: "Foster Siblings from Our Own Village",
          ask: "University students from the village become foster siblings for junior and senior high school students, meeting every week.",
          text: "I almost dropped out of school because I did not know what school was for. What kept me in school was my older cousin at university, who often told me stories and helped with homework. I propose that every village has foster siblings: university students from the village who meet junior and senior high school students every week, even if only on WhatsApp. But in highland villages the signal is poor, so free wifi at the village hall is also needed."
        }
      },
      flags: [
        {
          word: "kakak asuh",
          note: { jv: "AI ora yakin: 'sedulur angkat' apa 'mentor'?", id: "AI ragu: 'saudara angkat' atau 'mentor'?", en: "AI unsure: 'foster sibling' or 'mentor'?" },
          option: { id: "kakak asuh", en: "student mentors" },
          gloss: { jv: "mahasiswa sing dadi mentor", id: "kakak asuh, mentor", en: "older student acting as a mentor" },
          repl: [
            ["en", "Foster Siblings", "Student Mentors"], ["en", "become foster siblings", "become student mentors"], ["en", "has foster siblings", "has student mentors"]
          ]
        },
        {
          word: "meh",
          note: { jv: "Diwaca 'meh' (sithik maneh).", id: "Dibaca 'hampir'.", en: "Read as 'almost'." },
          gloss: { jv: "sithik maneh", id: "hampir", en: "almost" }
        }
      ],
      seed: { status: { id: "checked", en: "edited" } }
    },
    {
      id: "ex-guru-bk",
      ideas: ["counsellor"],
      author: "Rizky, 16",
      orig: "id",
      variety: "Bahasa Indonesia",
      topics: ["school"],
      main: "id",
      text: {
        title: "Guru BK yang Mau Mendengar",
        ask: "Setiap SMA perlu guru BK yang rutin menemui siswa yang mulai sering bolos.",
        text: "Teman saya berhenti sekolah setelah sering bolos, dan tidak ada guru yang bertanya kenapa. Menurut saya sekolah perlu guru BK yang benar-benar mendengar, bukan hanya memberi hukuman. Kalau ada siswa yang mulai sering bolos, guru BK harus menemui siswa itu dan keluarganya dulu sebelum terlambat."
      },
      draft: {
        en: {
          title: "A School Counsellor Who Listens",
          ask: "Every senior high school needs a counsellor who regularly meets students who start skipping school.",
          text: "My friend stopped going to school after skipping often, and no teacher asked why. I think schools need counsellors who really listen, not only give punishments. If a student starts skipping school often, the counsellor should meet the student and their family before it is too late."
        }
      },
      // Written by the writer himself (the AI never writes Javanese).
      own: {
        jv: {
          title: "Guru BK sing Gelem Ngrungokna",
          ask: "Saben SMA butuh guru BK sing rutin nemoni siswa sing wis kerep mbolos.",
          text: "Kancaku mandeg sekolah sawise kerep mbolos, lan ora ana guru sing takon ngapa. Guru BK kudune ngrungokna, aja mung ngukum."
        }
      },
      flags: [
        {
          word: "bolos",
          note: { jv: "Diwaca 'mbolos' (ora mlebu sekolah).", id: "Dibaca 'bolos' (tidak masuk sekolah tanpa izin).", en: "Read as 'skipping school'." }
        }
      ],
      seed: { status: { jv: "author", en: "unchecked" } }
    }
  ],
  // More made-up answers, shown only in the judge view, so patterns are visible.
  extraEntries: [
    {
      id: "x-angkot", author: "Wulan, 18", orig: "jv", variety: "Banyumasan (ngapak)", topics: ["distance"], owntags: ["Angkot"], ideas: ["transport"], main: "jv",
      v: {
        jv: { title: "Angkot Gratis Esuk lan Sore", ask: "Pemda nyediakna angkot gratis esuk lan sore nggo bocah SMA sing omahe adoh.", text: "Nang desaku angkot mung ana esuk, mulihe kudu mlaku adoh. Akeh bocah wadon sing akhire ora diolehi sekolah adoh nang wong tuane. Nek ana angkot gratis esuk lan sore, wong tuwa luwih tenang." },
        id: { title: "Angkot Gratis Pagi dan Sore", ask: "Pemda menyediakan angkot gratis pagi dan sore untuk anak SMA yang rumahnya jauh.", text: "Di desaku angkot hanya ada pagi, pulangnya harus jalan jauh. Banyak anak perempuan akhirnya tidak diizinkan sekolah jauh oleh orang tuanya. Kalau ada angkot gratis pagi dan sore, orang tua lebih tenang." },
        en: { title: "Free Minibus Morning and Afternoon", ask: "The district should run a free minibus in the morning and afternoon for high school students who live far away.", text: "In my village the minibus only runs in the morning, so going home means a long walk. Many girls end up not being allowed to go to a distant school. With a free minibus morning and afternoon, parents would worry less." }
      },
      status: { jv: "original", id: "checked", en: "checked" },
      flags: [{ word: "ora diolehi", note: { jv: "", id: "", en: "" }, gloss: { jv: "ora entuk", id: "tidak diizinkan", en: "not allowed" } }]
    },
    {
      id: "x-dana-desa", author: "Dimas, 17", orig: "jv", variety: "Ngoko", topics: ["cost"], owntags: [], ideas: ["scholarship"], main: "jv",
      v: {
        jv: { title: "Beasiswa saka Dana Desa", ask: "Sebagian dana desa kanggo beasiswa bocah sing arep metu sekolah merga ragad.", text: "Akeh bocah metu sekolah merga ora kuat mbayar seragam, buku, lan study tour. Aku usul dana desa disisihke kanggo beasiswa cilik, sing milih bocah-bocah lan guru bebarengan." },
        id: { title: "Beasiswa dari Dana Desa", ask: "Sebagian dana desa untuk beasiswa anak yang akan putus sekolah karena biaya.", text: "Banyak anak keluar sekolah karena tidak mampu membayar seragam, buku, dan study tour. Saya mengusulkan dana desa disisihkan untuk beasiswa kecil, yang memilih anak-anak dan guru bersama-sama." },
        en: { title: "Scholarships from the Village Fund", ask: "Part of the village fund should pay for scholarships for children about to drop out because of costs.", text: "Many children drop out because they cannot afford uniforms, books and school trips. I suggest setting aside part of the village fund for small scholarships, chosen by students and teachers together." }
      },
      status: { jv: "original", id: "checked", en: "unchecked" },
      flags: [{ word: "ora kuat", note: { jv: "", id: "", en: "" }, gloss: { jv: "ora mampu", id: "tidak mampu", en: "cannot afford" } }]
    },
    {
      id: "x-alumni", author: "Putri, 21", orig: "id", variety: "Bahasa Indonesia", topics: ["motivation"], owntags: ["Alumni"], ideas: ["mentor"], main: "id",
      v: {
        jv: { title: "", ask: "", text: "" },
        id: { title: "Mentor Alumni Lewat WhatsApp", ask: "Alumni SMA dari desa menjadi mentor lewat grup WhatsApp untuk adik kelas.", text: "Banyak adik kelas tidak tahu ada beasiswa kuliah atau sekolah kejuruan. Alumni dari desa bisa jadi mentor di grup WhatsApp, menjawab pertanyaan dan bercerita pengalaman." },
        en: { title: "Alumni Mentors on WhatsApp", ask: "High school alumni from the village mentor younger students in a WhatsApp group.", text: "Many younger students don't know about university scholarships or vocational schools. Alumni from the village could mentor them in a WhatsApp group, answering questions and sharing their experience." }
      },
      status: { jv: "empty", id: "original", en: "checked" },
      flags: []
    },
    {
      id: "x-pasar",
      quotes: {
        flexible: { jv: "Sekolah kudune nduwe aturan sing luwes nggo bocah sing nyambi kerja.", id: "Sekolah seharusnya punya aturan yang fleksibel untuk anak yang sambil bekerja.", en: "Schools should have flexible rules for students who also work." },
        counsellor: { jv: "Guru malah ngukum, dudu takon.", id: "Guru malah menghukum, bukan bertanya.", en: "Teachers punish me instead of asking why." }
      }, author: "Agus, 19", orig: "jv", variety: "Banyumasan (ngapak)", topics: ["work", "school"], owntags: ["Kerja part-time"], ideas: ["flexible", "counsellor"], main: "jv",
      v: {
        jv: { title: "Nyambi Kerja Aja Diukum", ask: "Sekolah kudu ngerti bocah sing nyambi kerja, aja diukum yen telat.", text: "Inyong saben bengi ngewangi bapak dodolan nang pasar, dadi esuk kerep telat. Guru malah ngukum, dudu takon. Sekolah kudune nduwe aturan sing luwes nggo bocah sing nyambi kerja." },
        id: { title: "Sambil Bekerja Jangan Dihukum", ask: "Sekolah harus memahami anak yang sambil bekerja, jangan dihukum kalau terlambat.", text: "Saya setiap malam membantu bapak berjualan di pasar, jadi pagi sering terlambat. Guru malah menghukum, bukan bertanya. Sekolah seharusnya punya aturan yang fleksibel untuk anak yang sambil bekerja." },
        en: { title: "Don't Punish Students Who Work", ask: "Schools should understand students who also work and not punish them for being late.", text: "Every night I help my father sell at the market, so I'm often late in the morning. Teachers punish me instead of asking why. Schools should have flexible rules for students who also work." }
      },
      status: { jv: "original", id: "edited", en: "checked" },
      flags: [{ word: "inyong", note: { jv: "", id: "", en: "" }, gloss: { jv: "aku (Banyumasan)", id: "saya (Banyumasan)", en: "I, me (Banyumasan)" } }],
      mismatch: 1
    }
  ]
};
