(function () {
  "use strict";
  var D = window.TS_DATA;
  var KEY = "multilingual-youth-voice-demo-v4";
  var UI_KEY = "multilingual-youth-voice-ui-lang";
  var LANGS = ["jv", "id", "en"];
  var FIELDS = ["title", "ask", "text"];
  var $main = document.getElementById("main");
  var $live = document.getElementById("live");

  // ---------- interface text: one language at a time, Javanese by default ----------
  // The Javanese is a draft (ngoko) and needs checking by native speakers.
  var U = {
    sub: ["Tulis sepisan nganggo basamu", "Tulis sekali dalam bahasamu", "Write once in your language"],
    nav_write: ["Nulis", "Menulis", "Write"],
    nav_judge: ["Juri", "Juri", "Judges"],
    nav_about: ["Babagan", "Tentang", "About"],
    banner: ["Prototipe. Conto-contone gawean, ora ana AI sing mlaku nang kene.", "Prototipe. Contohnya buatan, tidak ada AI yang berjalan di sini.", "Prototype. The examples are made up and no AI runs here."],
    example: ["Coba conto", "Coba contoh", "Try an example"],
    choose: ["Pilih…", "Pilih…", "Choose…"],
    reset: ["Baleni", "Ulang", "Reset"],
    q_label: ["Pitakonan", "Pertanyaan", "Question"],
    q_more: ["Deleng nang basa liyane", "Lihat dalam bahasa lain", "See in the other languages"],
    s1_jv: ["Tulisen jawabanmu nganggo Basa Jawa", "Tulis jawabanmu dalam bahasa Jawa", "Write your answer in Javanese"],
    s1_id: ["Tulisen jawabanmu nganggo Basa Indonesia", "Tulis jawabanmu dalam bahasa Indonesia", "Write your answer in Indonesian"],
    s1_en: ["Tulisen jawabanmu nganggo Basa Inggris", "Tulis jawabanmu dalam bahasa Inggris", "Write your answer in English"],
    write_other: ["Luwih kepenak nganggo basa liya?", "Lebih nyaman pakai bahasa lain?", "Easier in another language?"],
    req: ["kudu diisi", "wajib", "required"],
    opt: ["ora wajib", "tidak wajib", "optional"],
    s1_help: ["Nganggo basa sing biasa kokanggo saben dina. Ora usah wedi salah.", "Pakai bahasa yang biasa kamu pakai sehari-hari. Tidak usah takut salah.", "Use the language you speak every day. Don't worry about mistakes."],
    to_id: ["Luwih kepenak nganggo Basa Indonesia?", "Lebih nyaman pakai bahasa Indonesia?", "Easier in Indonesian?"],
    to_jv: ["Arep nganggo Basa Jawa bae?", "Mau pakai bahasa Jawa saja?", "Prefer Javanese?"],
    title: ["Judul", "Judul", "Title"],
    ask: ["Panjaluk utama", "Permintaan utama", "Main ask"],
    ask_help: ["Gagasanmu nang siji ukara.", "Gagasanmu dalam satu kalimat.", "Your idea in one sentence."],
    text: ["Jawabanmu", "Jawabanmu", "Your answer"],
    next: ["Terus", "Lanjut", "Next"],
    need_orig: ["Tulisen judul lan jawabanmu dhisik.", "Tulis judul dan jawabanmu dulu.", "Write a title and your answer first."],
    s2_jv: ["Versi Basa Indonesia lan Inggris", "Versi bahasa Indonesia dan Inggris", "Indonesian and English versions"],
    s2_id: ["Versi Basa Inggris lan Jawa", "Versi bahasa Inggris dan Jawa", "English and Javanese versions"],
    s2_en: ["Versi Basa Indonesia lan Jawa", "Versi bahasa Indonesia dan Jawa", "Indonesian and Javanese versions"],
    s2_help: ["Wiki iki nampilna jawaban nang telung basa. Arep kepriwe?", "Wiki ini menampilkan jawaban dalam tiga bahasa. Mau bagaimana?", "The wiki shows answers in three languages. How would you like to do this?"],
    opt_ai: ["Gawekna draf, aku sing ngecek", "Buatkan draf, saya yang cek", "Draft them for me, I'll check"],
    opt_ai_desc: ["AI nggawe draf saka tulisanmu. Kowe maca lan mbenahi.", "AI membuat draf dari tulisanmu. Kamu baca dan perbaiki.", "The AI drafts from your writing. You read and fix it."],
    opt_ai_desc_id: ["AI nggawe draf Basa Inggris. Basa Jawa ora digawe AI.", "AI membuat draf bahasa Inggris. Bahasa Jawa tidak dibuat AI.", "The AI drafts the English. It never writes Javanese."],
    opt_ai_desc_en: ["AI nggawe draf Basa Indonesia. Basa Jawa ora digawe AI.", "AI membuat draf bahasa Indonesia. Bahasa Jawa tidak dibuat AI.", "The AI drafts the Indonesian. It never writes Javanese."],
    opt_self: ["Aku nulis dhewe", "Saya tulis sendiri", "I'll write them myself"],
    opt_self_desc: ["Kothak kosong kanggo kokisi. Oleh dikosongna yen ora bisa.", "Kotak kosong untuk kamu isi. Boleh dikosongkan kalau tidak bisa.", "Empty boxes to fill in. You can leave them empty."],
    change: ["Ganti pilihan", "Ganti pilihan", "Change"],
    demo_only: ["Demo iki mung bisa nggawe draf kanggo conto sing durung diowahi. Kothake oleh kokisi dhewe.", "Demo ini hanya bisa membuat draf untuk contoh yang belum diubah. Kotaknya boleh kamu isi sendiri.", "This demo can only draft the examples as they are. You can fill the boxes yourself."],
    flags_title: ["AI ora yakin karo tembung iki", "AI tidak yakin dengan kata ini", "The AI wasn't sure about these words"],
    use: ["Anggo", "Pakai", "Use"],
    fixed: ["wis dibenahi", "sudah diperbaiki", "fixed"],
    jv_optional: ["Basa Jawa (yen gelem)", "Bahasa Jawa (kalau mau)", "Javanese (if you like)"],
    chk_id: ["Aku wis maca lan isine pas karo karepku", "Saya sudah membaca dan isinya sesuai maksud saya", "I've read it and it says what I mean"],
    chk_en: ["Aku wis maca (yen bisa)", "Saya sudah membaca (kalau bisa)", "I've read it (if you can)"],
    s3: ["Rampungna", "Selesaikan", "Finish"],
    s3_preview: ["Milih tag (utawa gawe tag dhewe) lan nyimpen.", "Memilih tag (atau membuat tag sendiri) lalu menyimpan.", "Pick tags (or add your own) and save."],
    topics_q: ["Jawabanmu babagan apa? Pilih tag", "Jawabanmu tentang apa? Pilih tag", "What is your answer about? Pick tags"],
    other: ["+ Tag dhewe", "+ Tag sendiri", "+ Your own tags"],
    tab_ideas: ["Gagasan", "Gagasan", "Ideas"],
    tab_langs: ["Basa lan dialek", "Bahasa dan dialek", "Languages and dialects"],
    tab_gloss: ["Tembung lokal", "Kata lokal", "Local words"],
    tab_all: ["Kabeh jawaban", "Semua jawaban", "All answers"],
    ideas_help: ["Jawaban sing gagasane padha, saka basa apa bae. AI menehi saran klompok, staf sing mutusna.", "Jawaban dengan gagasan serupa, dari bahasa apa pun. AI menyarankan kelompok, staf yang memutuskan.", "Answers with similar ideas, in any language. The AI suggests the groups; staff decide."],
    answers_n: ["jawaban", "jawaban", "answers"],
    role_label: ["Ndeleng minangka", "Melihat sebagai", "Viewing as"],
    role_jury: ["Juri", "Juri", "Jury"],
    role_staff: ["Staf (review)", "Staf (tinjauan)", "Staff (review)"],
    staff_note: ["Demo: nang wiki tenanan, mung akun staf sing bisa ndeleng alat iki. Juri mung ndeleng asile.", "Demo: di wiki sungguhan, hanya akun staf yang bisa melihat alat ini. Juri hanya melihat hasilnya.", "Demo: on the real wiki, only staff accounts see these tools. Juries only see the result."],
    staff_help: ["Cek saben klompok sadurunge dikonfirmasi: ganti jeneng, gabungna, utawa pindhahna jawaban sing salah klompok.", "Cek setiap kelompok sebelum dikonfirmasi: ganti nama, gabungkan, atau pindahkan jawaban yang salah kelompok.", "Check each group before confirming: rename it, merge it, or move answers that are in the wrong group."],
    rename: ["Jeneng klompok", "Nama kelompok", "Group name"],
    save_name: ["Simpen jeneng", "Simpan nama", "Save name"],
    merge_into: ["Gabungna karo…", "Gabungkan dengan…", "Merge into…"],
    move_to: ["Pindhahna menyang…", "Pindahkan ke…", "Move to…"],
    new_group: ["Klompok anyar", "Kelompok baru", "New group"],
    no_group: ["Metu saka klompok", "Keluarkan dari kelompok", "Remove from group"],
    undo_confirm: ["Batalna", "Batalkan", "Undo"],
    review_log: ["Riwayat review staf", "Riwayat tinjauan staf", "Staff review history"],
    log_empty: ["Durung ana owahan.", "Belum ada perubahan.", "No changes yet."],
    log_confirm: ["ngonfirmasi", "mengonfirmasi", "confirmed"],
    log_unconfirm: ["mbatalna konfirmasi", "membatalkan konfirmasi", "undid confirmation of"],
    log_rename: ["ganti jeneng", "mengganti nama", "renamed"],
    log_merge: ["nggabungna", "menggabungkan", "merged"],
    log_move: ["mindhahna jawabane", "memindahkan jawaban", "moved the answer by"],
    log_new: ["gawe klompok anyar kanggo", "membuat kelompok baru untuk", "made a new group for"],
    log_out: ["ngetokna saka klompok", "mengeluarkan dari kelompok", "took out of the group"],
    drafting: ["Model lagi nggawe draf…", "Model sedang membuat draf…", "The model is drafting…"],
    draft_failed: ["Draf ora bisa digawe saiki. Kothake oleh kokisi dhewe, utawa jajal maning.", "Draf tidak bisa dibuat sekarang. Kotaknya boleh kamu isi sendiri, atau coba lagi.", "Drafts could not be made right now. You can fill the boxes yourself, or try again."],
    save_failed: ["Durung bisa disimpen. Jajal maning.", "Belum bisa disimpan. Coba lagi.", "Could not save yet. Please try again."],
    server_model: ["Disambung server. Draf digawe model: ", "Terhubung ke server. Draf dibuat oleh model: ", "Connected to the server. Drafts come from the model: "],
    server_nomodel: ["Disambung server, nanging durung ana model. Draf mung kanggo conto.", "Terhubung ke server, tapi belum ada model. Draf hanya untuk contoh.", "Connected to the server, but no model is set up. Drafts work for the examples only."],
    staff_key: ["Kunci staf", "Kunci staf", "Staff key"],
    review_failed: ["Owahan durung kesimpen nang server. Cek kunci staf.", "Perubahan belum tersimpan di server. Cek kunci staf.", "Changes were not saved on the server. Check the staff key."],
    model_flag: ["Model ora yakin. Tembung sing dienggo: ", "Model tidak yakin. Kata yang dipakai: ", "The model wasn't sure. Word used: "],
    staff_who: ["Staf demo", "Staf demo", "Demo staff"],
    ai_suggested: ["Saran AI", "Saran AI", "AI suggestion"],
    staff_ok: ["Dikonfirmasi staf", "Dikonfirmasi staf", "Confirmed by staff"],
    confirm: ["Konfirmasi", "Konfirmasi", "Confirm"],
    ungrouped: ["Durung mlebu klompok", "Belum masuk kelompok", "Not grouped yet"],
    langs_help: ["Sapa nulis nganggo basa apa, lan gagasan apa sing metu saka saben klompok. Cacahe cilik: kanggo nggoleti swara sing durung krungu, dudu statistik.", "Siapa menulis dengan bahasa apa, dan gagasan apa yang muncul dari tiap kelompok. Jumlahnya kecil: untuk melihat suara yang belum terdengar, bukan statistik.", "Who wrote in which language, and which ideas come from each group. Small numbers: for spotting missing voices, not statistics."],
    idea_col: ["Gagasan", "Gagasan", "Idea"],
    variety_col: ["Dialek", "Dialek", "Dialect"],
    gloss_help: ["Tembung dialek sing tegese wis dikonfirmasi penulis nalika ngecek draf.", "Kata dialek yang maknanya sudah dikonfirmasi penulis saat mengecek draf.", "Dialect words whose meaning writers confirmed while checking drafts."],
    word: ["Tembung", "Kata", "Word"],
    meaning: ["Tegese", "Artinya", "Meaning"],
    used_in: ["Ana nang", "Ada di", "Used in"],
    tags_filter: ["Saring nganggo tag", "Saring dengan tag", "Filter by tag"],
    other_ph: ["Tag-mu dhewe, pisahna nganggo koma", "Tag-mu sendiri, pisahkan dengan koma", "Your own tags, separated by commas"],
    main_q: ["Juri maca versi endi dhisik?", "Juri membaca versi mana dulu?", "Which version should judges read first?"],
    no_marks: ["Basa sing kokpilih ora ngaruh maring biji.", "Bahasa yang kamu pilih tidak memengaruhi nilai.", "The language you pick does not affect marks."],
    save: ["Simpen", "Simpan", "Save"],
    need_check: ["Wacanen versi Basa Indonesia lan centhang kothake dhisik.", "Baca versi bahasa Indonesia dan centang kotaknya dulu.", "Read the Indonesian version and tick its box first."],
    st_original: ["Tulisan asli", "Tulisan asli", "Original writing"],
    st_author: ["Ditulis dhewe", "Ditulis sendiri", "Written by the author"],
    st_checked: ["Draf AI, wis dicek penulis", "Draf AI, sudah dicek penulis", "AI draft, checked by the author"],
    st_edited: ["Draf AI, dibenahi penulis", "Draf AI, diperbaiki penulis", "AI draft, corrected by the author"],
    st_unchecked: ["Draf AI, durung dicek", "Draf AI, belum dicek", "AI draft, not checked"],
    st_empty: ["Ora ditulis", "Tidak ditulis", "Not written"],
    st_draft: ["Draf AI", "Draf AI", "AI draft"],
    judge_title: ["Kaca juri", "Halaman juri", "Judge view"],
    judge_lead: ["Versi pilihane penulis ditampilna dhisik, karo tulisan asline.", "Versi pilihan penulis ditampilkan lebih dulu, bersama tulisan aslinya.", "The writer's chosen version comes first, with the original beside it."],
    i_read: ["Aku bisa maca", "Saya bisa membaca", "I read"],
    chosen: ["Pilihane penulis", "Pilihan penulis", "Writer's choice"],
    orig_short: ["Asli", "Asli", "Original"],
    topics_title: ["Topik", "Topik", "Topics"],
    topics_help: ["Klik topik kanggo nyaring.", "Klik topik untuk menyaring.", "Click a topic to filter."],
    other_bar: ["Liyane", "Lainnya", "Other"],
    other_topics: ["Topik sing ditulis penulis dhewe", "Topik yang ditulis penulis sendiri", "Topics writers wrote themselves"],
    show_all: ["Tampilna kabeh", "Tampilkan semua", "Show all"],
    none: ["Ora ana jawaban kanggo topik iki.", "Tidak ada jawaban untuk topik ini.", "No answers for this topic."],
    mismatch_btn: ["Versine ora padha", "Versinya tidak sama", "The versions don't match"],
    mismatch_help: ["Yen tegese beda antarane versi, kabari staf.", "Jika maknanya berbeda antara versi, beri tahu staf.", "If the meaning differs between versions, tell the staff."],
    mismatch_done: ["Wis dikabari maring staf.", "Sudah dilaporkan ke staf.", "Reported to the staff."],
    reports: ["laporan", "laporan", "reports"],
    back_judge: ["Kaca juri", "Halaman juri", "Judge view"],
    you: ["Kowe", "Kamu", "You"],
    lang_jv: ["Basa Jawa", "Bahasa Jawa", "Javanese"],
    lang_id: ["Basa Indonesia", "Bahasa Indonesia", "Indonesian"],
    lang_en: ["Basa Inggris", "Bahasa Inggris", "English"]
  };
  var ui = localStorage.getItem(UI_KEY) || "jv";
  function ix() { return LANGS.indexOf(ui); }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function words(s) { return (s || "").trim().split(/\s+/).filter(Boolean).length; }
  function say(m) { $live.textContent = m; }
  function t(k) { return esc(U[k][ix()]); }
  function tb(k) { return t(k); }
  function plain(k) { return U[k][ix()]; }
  function langName(l) { return t("lang_" + l); }
  function topicLabel(k, lang) { return D.topics[k][lang || ui]; }
  function blank() { return { title: "", ask: "", text: "" }; }
  function hasText(v) { return !!(v && (v.title.trim() || v.ask.trim() || v.text.trim())); }
  function isEmpty(v) { return !hasText(v); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function exById(id) { return D.examples.filter(function (e) { return e.id === id; })[0]; }
  function applyRepl(v, lang, repl) {
    repl.forEach(function (r) { if (r[0] !== lang) return; FIELDS.forEach(function (f) { v[f] = v[f].split(r[1]).join(r[2]); }); });
  }

  // ---------- stored entries ----------
  function seedEntries() {
    return D.examples.map(function (e) {
      var v = { jv: blank(), id: blank(), en: blank() }, status = {};
      v[e.orig] = clone(e.text); status[e.orig] = "original";
      Object.keys(e.draft || {}).forEach(function (l) {
        v[l] = clone(e.draft[l]);
        if (e.seed.status[l] === "edited") (e.flags || []).forEach(function (f) { if (f.repl) applyRepl(v[l], l, f.repl); });
      });
      Object.keys(e.own || {}).forEach(function (l) { v[l] = clone(e.own[l]); });
      LANGS.forEach(function (l) { if (!status[l]) status[l] = e.seed.status[l] || (hasText(v[l]) ? "author" : "empty"); });
      return { id: e.id, author: e.author, variety: e.variety, orig: e.orig, topics: e.topics.slice(), own: (e.owntags || []).slice(), ideas: (e.ideas || []).slice(), quotes: e.quotes ? clone(e.quotes) : null,
        v: v, status: status, main: e.main, flags: (e.flags || []).map(function (f) { return { word: f.word, note: f.note, gloss: f.gloss }; }), mismatch: 0, sample: true };
    }).concat(D.extraEntries.map(function (x) { var c = clone(x); c.own = c.owntags || []; delete c.owntags; c.sample = true; c.mismatch = c.mismatch || 0; return c; }));
  }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  var S = load() || { entries: seedEntries(), log: [], reads: ["jv", "id"], confirmed: {} };
  if (!S.reads) S.reads = ["jv", "id"];
  if (!S.confirmed) S.confirmed = {};
  initGroups();
  function initGroups() {
    if (!S.ideas) { S.ideas = clone(D.ideas); Object.keys(S.confirmed).forEach(function (k) { if (S.ideas[k]) S.ideas[k].confirmed = true; }); }
    if (!S.review) S.review = [];
    if (S.staff === undefined) S.staff = false;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- optional server (server/api.php). Without it, everything stays in this browser. ----------
  var API = window.MYV_API || null, SERVER = null;
  function api(action, body) {
    var opt = body ? { method: "POST", headers: { "Content-Type": "application/json", "X-Staff-Key": sessionStorage.getItem("myv-staff-key") || "" }, body: JSON.stringify(body) } : {};
    return fetch(API + "?action=" + action, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || j.error) throw new Error(j.error || "HTTP " + r.status); return j; });
    });
  }
  function loadServer() {
    return api("state").then(function (st) {
      SERVER = { model: st.model, staffKey: st.staffKeyRequired };
      var saved = (st.entries || []).map(function (e) { e.sample = false; return e; });
      S.entries = saved.concat(seedEntries());
      var r = st.review;
      S.ideas = r && r.ideas && Object.keys(r.ideas).length ? r.ideas : clone(D.ideas);
      S.review = (r && r.review) || [];
      if (r && r.assign) S.entries.forEach(function (e) { var a = r.assign[e.id]; if (a) { e.ideas = a.ideas || []; e.quotes = a.quotes || e.quotes; } });
      save();
    }).catch(function () { SERVER = { error: true }; });
  }
  function syncReview() {
    if (!API) return;
    var assign = {};
    S.entries.forEach(function (e) { assign[e.id] = { ideas: e.ideas || [], quotes: e.quotes || null }; });
    api("review", { ideas: S.ideas, assign: assign, review: S.review }).then(function () { S.reviewError = false; }, function () { S.reviewError = true; viewJudge(); });
  }

  // ---------- write view: one task at a time ----------
  var F = null;
  function freshForm() {
    return { example: null, orig: ui, variety: VARIETY[ui], v: { jv: blank(), id: blank(), en: blank() }, stage: 1, mode: null,
      drafted: {}, snap: {}, checked: {}, fixes: [], topics: [], otherOn: false, other: "", main: null, notice: null, qMore: false };
  }
  var VARIETY = { jv: "Basa Jawa", id: "Bahasa Indonesia", en: "English" };
  function others() { return { jv: ["id", "en"], id: ["en", "jv"], en: ["id", "jv"] }[F.orig]; }
  function canAIDraft(l) { return l !== F.orig && l !== "jv"; }
  function origOK() { return F.v[F.orig].title.trim() && F.v[F.orig].text.trim(); }

  function viewWrite() {
    if (!F) F = freshForm();
    var q = D.question;
    var h = '<section class="qbanner" aria-label="' + t("q_label") + '"><div class="meta">' + t("q_label") + "</div>" +
      '<p lang="' + ui + '">' + esc(q[ui]) + "</p>" +
      '<details' + (F.qMore ? " open" : "") + ' id="qmore"><summary>' + t("q_more") + "</summary>" +
      LANGS.filter(function (l) { return l !== ui; }).map(function (l) { return '<p class="tr" lang="' + l + '">' + esc(q[l]) + "</p>"; }).join("") + "</details></section>";

    // 1. write in your language
    h += '<section class="step" aria-labelledby="s1"><h2 id="s1"><span class="stepnum">1</span>' + t("s1_" + F.orig) + "</h2>" +
      '<p class="help">' + t("s1_help") + "</p>" + fieldsHTML(F.orig, true) +
      '<p class="switchrow">' + t("write_other") + " " + LANGS.filter(function (l) { return l !== F.orig; }).map(function (l) {
        return '<button type="button" class="linkbtn switchlang" data-orig="' + l + '">' + langName(l) + "</button>"; }).join(" · ") + "</p>";
    if (F.stage === 1) h += nextBar(1);
    h += "</section>";

    // 2. the other two languages
    if (F.stage >= 2) {
      h += '<section class="step" aria-labelledby="s2"><h2 id="s2"><span class="stepnum">2</span>' + t("s2_" + F.orig) + "</h2>";
      if (!F.mode) {
        h += '<p class="help">' + t("s2_help") + '</p><div class="options">' +
          '<button type="button" class="option" data-mode="ai"><strong>' + t("opt_ai") + "</strong><span>" + t(F.orig === "jv" ? "opt_ai_desc" : "opt_ai_desc_" + F.orig) + "</span></button>" +
          '<button type="button" class="option" data-mode="self"><strong>' + t("opt_self") + "</strong><span>" + t("opt_self_desc") + "</span></button></div>";
      } else {
        h += '<p class="chosen-mode">' + t(F.mode === "ai" ? "opt_ai" : "opt_self") + ' · <button type="button" class="linkbtn" id="change-mode">' + t("change") + "</button></p>";
        if (F.notice) h += '<p class="notice" role="status">' + t(F.notice) + "</p>";
        h += flagsPanel();
        others().forEach(function (l) { h += langBlock(l); });
        if (F.stage === 2) h += nextBar(2);
      }
      h += "</section>";
    }

    // 3. finish
    if (F.stage >= 3) {
      h += '<section class="step" aria-labelledby="s3"><h2 id="s3"><span class="stepnum">3</span>' + t("s3") + "</h2>" +
        '<p class="lbl">' + t("topics_q") + '</p><div class="chips" role="group" aria-label="' + t("topics_q") + '">' +
        Object.keys(D.topics).map(function (k) { return '<button type="button" class="chipbtn" data-topic="' + k + '" aria-pressed="' + (F.topics.indexOf(k) >= 0) + '">' + esc(topicLabel(k)) + "</button>"; }).join("") +
        '<button type="button" class="chipbtn" id="other-toggle" aria-pressed="' + F.otherOn + '">' + t("other") + "</button></div>" +
        (F.otherOn ? '<div class="otherrow"><input type="text" id="other-text" aria-label="' + t("other_ph") + '" placeholder="' + t("other_ph") + '" value="' + esc(F.other) + '"></div>' : "") +
        '<p class="lbl" style="margin-top:18px">' + t("main_q") + '</p><div id="mainpick"></div><p class="meta">' + t("no_marks") + "</p>" +
        '<div class="toolbar"><button class="btn primary" id="save" type="button">' + t("save") + '</button></div><p class="meta warnline" id="save-why"></p></section>';
    }
    // steps not reached yet: show their names greyed out, so the writer knows what comes next
    if (F.stage < 2) h += '<section class="step locked" aria-disabled="true"><h2><span class="stepnum">2</span>' + t("s2_" + F.orig) + "</h2></section>";
    if (F.stage < 3) h += '<section class="step locked" aria-disabled="true"><h2><span class="stepnum">3</span>' + t("s3") + '</h2><p class="meta">' + t("s3_preview") + "</p></section>";
    $main.innerHTML = h;
    refresh();
  }

  function nextBar(stage) {
    return '<div class="toolbar"><button class="btn primary" type="button" data-next="' + stage + '">' + t("next") + " →</button></div>" +
      (F.notice === "need_orig" && stage === 1 ? '<p class="meta warnline">' + t("need_orig") + "</p>" : "");
  }

  function fieldsHTML(l, isOrig) {
    return FIELDS.map(function (f) {
      var id = l + "-" + f, val = esc(F.v[l][f]);
      var mark = isOrig ? ' <span class="' + (f === "ask" ? "optmark" : "reqmark") + '">(' + t(f === "ask" ? "opt" : "req") + ")</span>" : "";
      return '<div class="formrow"><label for="' + id + '">' + (isOrig || l === ui ? t(f) : '<span lang="' + l + '">' + esc(U[f][LANGS.indexOf(l)]) + '</span>' + '<small class="uilabel">' + t(f) + "</small>") + mark + (f === "ask" && isOrig ? "<small>" + t("ask_help") + "</small>" : "") + "</label><div>" +
        (f === "text" ? '<textarea id="' + id + '" class="' + (isOrig ? "long" : "") + '" lang="' + l + '" data-l="' + l + '" data-f="' + f + '">' + val + "</textarea>"
                      : '<input type="text" id="' + id + '" lang="' + l + '" data-l="' + l + '" data-f="' + f + '" value="' + val + '">') +
        (isOrig && f !== "title" ? '<div class="counter" id="c-' + f + '"></div>' : "") + "</div></div>";
    }).join("");
  }

  function langBlock(l) {
    var name = l === "jv" && F.orig !== "jv" ? t("jv_optional") : langName(l);
    var h = '<div class="langblock ' + (F.drafted[l] ? "draft" : "author") + '" data-block="' + l + '"><header><h3>' + name + "</h3>" +
      (F.drafted[l] ? '<span class="badge draft">' + t("st_draft") + "</span>" : "") + "</header>" + fieldsHTML(l, false);
    if (F.drafted[l]) {
      h += '<label class="checkline"><input type="checkbox" data-check="' + l + '"' + (F.checked[l] ? " checked" : "") + "> " + t(l === "id" ? "chk_id" : "chk_en") + "</label>";
    }
    return h + "</div>";
  }

  function flagsPanel() {
    if (F.modelFlags && F.modelFlags.length && Object.keys(F.drafted).length) {
      return '<div class="flags"><h3>' + t("flags_title") + "</h3>" + F.modelFlags.map(function (f, i) {
        var used = LANGS.filter(function (l) { return f.used && f.used[l]; }).map(function (l) { return f.used[l]; }).join(" / ");
        return '<div class="flag"><b lang="' + F.orig + '">' + esc(f.word) + "</b>: " + (f.note ? esc(f.note) + " " : "") + (used ? t("model_flag") + "<em>" + esc(used) + "</em> " : "") +
          (f.done ? '<span class="badge checked">' + t("fixed") + "</span>" : (f.options || []).slice(1).map(function (o, j) {
            var lab = o[ui] || o.id || o.en; return lab ? '<button class="btn" type="button" data-mfix="' + i + "|" + (j + 1) + '">' + t("use") + ' "' + esc(lab) + '"</button> ' : "";
          }).join("")) + "</div>";
      }).join("") + "</div>";
    }
    var ex = F.example && exById(F.example);
    if (!ex || !Object.keys(F.drafted).length || !(ex.flags || []).length) return "";
    return '<div class="flags"><h3>' + t("flags_title") + "</h3>" + ex.flags.map(function (f) {
      var done = F.fixes.indexOf(f.word) >= 0;
      var opt = f.repl && f.repl.some(function (r) { return F.drafted[r[0]]; });
      return '<div class="flag"><b lang="' + ex.orig + '">' + esc(f.word) + "</b>: " + esc(f.note[ui]) +
        (opt && !done ? ' <button class="btn" type="button" data-fix="' + esc(f.word) + '">' + t("use") + ' "' + esc(ui === "en" ? f.option.en : f.option.id) + '"</button>' : "") +
        (done ? ' <span class="badge checked">' + t("fixed") + "</span>" : "") + "</div>";
    }).join("") + "</div>";
  }

  // light updates that keep focus while typing
  function refresh() {
    if (!F) return;
    var a = document.getElementById("c-ask"), r = document.getElementById("c-text");
    if (a) { var n = words(F.v[F.orig].ask); a.textContent = n + " / 25"; a.className = "counter" + (n > 25 ? " over" : ""); }
    if (r) { var m = words(F.v[F.orig].text); r.textContent = m + " / 60–200"; r.className = "counter" + (m > 200 ? " over" : ""); }
    var avail = [F.orig].concat(others().filter(function (l) { return hasText(F.v[l]); }));
    if (!F.main || avail.indexOf(F.main) < 0) F.main = F.orig;
    var mp = document.getElementById("mainpick");
    if (mp) mp.innerHTML = '<div class="seg" role="radiogroup" aria-label="' + t("main_q") + '">' + avail.map(function (l) {
      return '<button type="button" role="radio" data-main="' + l + '" aria-checked="' + (F.main === l) + '">' + langName(l) + "</button>";
    }).join("") + "</div>";
    var why = blockedReason();
    var sb = document.getElementById("save"); if (sb) sb.disabled = !!why;
    var sw = document.getElementById("save-why"); if (sw) sw.textContent = why ? plain(why) : "";
  }
  function blockedReason() {
    if (!origOK()) return "need_orig";
    if (F.drafted.id && !F.checked.id) return "need_check";
    return null;
  }

  function goNext(stage) {
    if (stage === 1 && !origOK()) { F.notice = "need_orig"; return viewWrite(); }
    F.notice = null; F.stage = stage + 1; viewWrite();
    var s = document.getElementById("s" + (stage + 1)); if (s) s.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function chooseMode(mode) {
    F.mode = mode; F.notice = null;
    if (mode === "ai") {
      var ex = F.example && exById(F.example);
      var unchanged = ex && ex.orig === F.orig && FIELDS.every(function (f) { return F.v[F.orig][f] === ex.text[f]; });
      var targets = others().filter(function (l) { return canAIDraft(l) && isEmpty(F.v[l]); });
      if (!unchanged && API && SERVER && SERVER.model) return serverDraft(targets);
      if (!unchanged) F.notice = "demo_only";
      else targets.forEach(function (l) {
        if (!ex.draft[l]) return;
        F.v[l] = clone(ex.draft[l]); F.drafted[l] = true; F.snap[l] = clone(ex.draft[l]); F.checked[l] = false;
      });
      say(unchanged ? "Drafts ready. Please check them." : "This demo cannot draft your own text.");
    }
    viewWrite();
  }

  function serverDraft(targets) {
    var form = F;
    F.notice = "drafting"; F.modelFlags = []; viewWrite(); say(plain("drafting"));
    api("draft", { orig: F.orig, variety: F.variety, fields: F.v[F.orig], targets: targets }).then(function (res) {
      if (F !== form) return;
      targets.forEach(function (l) {
        var d = res.drafts && res.drafts[l]; if (!d) return;
        F.v[l] = { title: d.title || "", ask: d.ask || "", text: d.text || "" }; F.drafted[l] = true; F.snap[l] = clone(F.v[l]); F.checked[l] = false;
      });
      F.modelFlags = res.flags || []; F.notice = null; viewWrite(); say("Drafts ready. Please check them.");
    }, function () { if (F !== form) return; F.notice = "draft_failed"; viewWrite(); });
  }
  function applyModelFix(i, j) {
    var f = F.modelFlags[i], o = f && f.options[j]; if (!o) return;
    LANGS.forEach(function (l) {
      if (!F.drafted[l] || !f.used || !f.used[l] || !o[l]) return;
      FIELDS.forEach(function (k) { F.v[l][k] = F.v[l][k].split(f.used[l]).join(o[l]); });
      F.checked[l] = false;
    });
    f.done = true; viewWrite(); say("Suggestion applied. Check the sentences still read well.");
  }

  function changeMode() {
    LANGS.forEach(function (l) { if (F.drafted[l]) F.v[l] = blank(); });
    F.mode = null; F.drafted = {}; F.snap = {}; F.checked = {}; F.fixes = []; F.notice = null; F.modelFlags = [];
    if (F.stage > 2) F.stage = 2;
    viewWrite();
  }

  function switchOrig(to) {
    var keep = F.v[F.orig];
    F.orig = to;
    F.v = { jv: blank(), id: blank(), en: blank() }; F.v[F.orig] = keep;
    F.variety = VARIETY[to];
    F.stage = 1; F.mode = null; F.drafted = {}; F.snap = {}; F.checked = {}; F.fixes = []; F.example = null; F.notice = null; F.main = F.orig;
    viewWrite();
  }

  function loadExample(id) {
    var ex = exById(id);
    F = freshForm();
    if (ex) {
      F.example = id; F.orig = ex.orig; F.variety = ex.variety;
      F.v[ex.orig] = clone(ex.text); F.topics = ex.topics.slice();
      if (ex.owntags && ex.owntags.length) { F.otherOn = true; F.other = ex.owntags.join(", "); }
    }
    location.hash = "#/"; viewWrite(); say(ex ? "Example loaded." : "Form cleared.");
  }

  function applyFix(word) {
    var ex = exById(F.example), f = ex.flags.filter(function (x) { return x.word === word; })[0];
    if (!f || !f.repl) return;
    LANGS.forEach(function (l) { if (F.drafted[l]) applyRepl(F.v[l], l, f.repl); F.checked[l] = false; });
    F.fixes.push(word);
    S.log.push({ entry: ex.id, word: word, kind: "flag-fix", at: new Date().toISOString() });
    viewWrite(); say("Suggestion applied. Check the sentences still read well.");
  }

  function saveEntry() {
    if (blockedReason()) return;
    var status = {};
    LANGS.forEach(function (l) {
      if (l === F.orig) status[l] = "original";
      else if (F.drafted[l]) {
        var same = FIELDS.every(function (f) { return F.v[l][f] === F.snap[l][f]; });
        status[l] = F.checked[l] ? (same ? "checked" : "edited") : "unchecked";
      } else status[l] = hasText(F.v[l]) ? "author" : "empty";
    });
    var ex = F.example && exById(F.example);
    var own = F.otherOn ? F.other.split(",").map(function (x) { return x.trim(); }).filter(Boolean) : [];
    var id = "mine-" + Date.now();
    var e = { id: id, author: U.you[ix()], variety: F.variety, orig: F.orig, topics: F.topics.slice(), own: own, ideas: ex ? (ex.ideas || []).slice() : [], quotes: ex && ex.quotes ? clone(ex.quotes) : null,
      v: clone(F.v), status: status, main: F.main || F.orig, flags: ex ? (ex.flags || []).map(function (f) { return { word: f.word, note: f.note, gloss: f.gloss }; }) : [], mismatch: 0 };
    if (!ex && F.modelFlags) e.flags = F.modelFlags.map(function (f) { return { word: f.word, note: { jv: f.note || "", id: f.note || "", en: f.note || "" } }; });
    var done = function (finalId) {
      e.id = finalId; S.entries.unshift(e);
      LANGS.forEach(function (l) { if (F.drafted[l]) S.log.push({ entry: finalId, lang: l, kind: status[l], at: new Date().toISOString() }); });
      save(); F = null; location.hash = "#/entry/" + finalId; say("Saved.");
    };
    if (!API) return done(id);
    var sb = document.getElementById("save"); if (sb) sb.disabled = true;
    api("save", { entry: e }).then(function (res) { done(res.id); }, function () {
      if (sb) sb.disabled = false; var sw = document.getElementById("save-why"); if (sw) sw.textContent = plain("save_failed");
    });
  }

  // ---------- entry view ----------
  function badge(s) {
    var cls = { original: "author", author: "author", checked: "checked", edited: "checked", unchecked: "draft", empty: "pending" }[s] || "pending";
    return '<span class="badge ' + cls + '">' + t("st_" + s) + "</span>";
  }
  function highlight(text, flags) {
    var h = esc(text);
    (flags || []).forEach(function (f) {
      var re = new RegExp("(" + esc(f.word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      h = h.replace(re, '<mark class="term" title="' + esc(f.note.id + " / " + f.note.en) + '">$1</mark>');
    });
    return h;
  }
  function entryLangs(e) { return [e.orig].concat(LANGS.filter(function (l) { return l !== e.orig; })); }

  function viewEntry(id) {
    var e = S.entries.filter(function (x) { return x.id === id; })[0];
    if (!e) return viewJudge();
    var mv = e.v[e.main];
    var h = '<p class="meta"><a href="#/judge">← ' + t("back_judge") + "</a></p>" +
      '<h1 lang="' + e.main + '">' + esc(mv.title) + "</h1>" +
      '<p class="meta">' + esc(e.author) + " · " + esc(e.variety) + " · " + tagChips(e) + "</p>" +
      '<p class="nomarks">' + tb("no_marks") + "</p>";
    h += '<div class="versions">' + entryLangs(e).map(function (l) {
      var v = e.v[l], isO = l === e.orig;
      return '<article class="version' + (l === e.main ? " main" : "") + '"><header><h2>' + langName(l) + "</h2>" +
        (l === e.main ? '<span class="chip star">★ ' + t("chosen") + "</span>" : "") + (isO ? '<span class="chip">' + t("orig_short") + "</span>" : "") + "</header>" +
        badge(e.status[l]) +
        (hasText(v) ? '<h3 lang="' + l + '">' + esc(v.title) + "</h3>" +
          '<p class="askline"><strong>' + t("ask") + ":</strong> <span lang=\"" + l + '">' + esc(v.ask) + "</span></p>" +
          '<p lang="' + l + '">' + (isO ? highlight(v.text, e.flags) : esc(v.text)) + "</p>" : '<p class="meta">' + t("st_empty") + "</p>") + "</article>";
    }).join("") + "</div>";
    h += '<div class="mismatch panel"><p class="meta">' + tb("mismatch_help") + '</p><button class="btn" type="button" data-mismatch="' + esc(e.id) + '">' + t("mismatch_btn") + "</button>" +
      (e.mismatch ? ' <span class="badge draft">' + e.mismatch + " " + t("reports") + "</span>" : "") +
      (e._justReported ? '<p class="meta" role="status">' + t("mismatch_done") + "</p>" : "") + "</div>";
    delete e._justReported;
    $main.innerHTML = h;
  }
  // the language a judge reads labels and translations in: the interface language if they read it
  function rl() { return S.reads.indexOf(ui) >= 0 ? ui : (S.reads[0] || ui); }
  function tagChips(e) {
    var lang = rl();
    return e.topics.map(function (k) { return '<span class="chip">' + esc(topicLabel(k, lang)) + "</span>"; }).join("") +
      (e.own || []).map(function (x) { return '<span class="chip other">' + esc(x) + "</span>"; }).join("");
  }

  // ---------- judge view ----------
  var judgeTab = "ideas", judgeTag = null;
  function viewJudge() {
    var tabs = [["ideas", "tab_ideas"], ["langs", "tab_langs"], ["gloss", "tab_gloss"], ["all", "tab_all"]];
    var h = "<h1>" + t("judge_title") + "</h1>" +
      '<div class="toolbar" role="group" aria-label="' + esc(plain("i_read")) + '"><span class="lbl">' + t("i_read") + "</span>" +
      LANGS.map(function (l) { return '<label class="readchk"><input type="checkbox" data-read="' + l + '"' + (S.reads.indexOf(l) >= 0 ? " checked" : "") + "> " + langName(l) + "</label>"; }).join("") + "</div>" +
      '<div class="toolbar" role="radiogroup" aria-label="' + esc(plain("role_label")) + '"><span class="lbl">' + t("role_label") + '</span><div class="seg">' +
      [["jury", "role_jury"], ["staff", "role_staff"]].map(function (r) { return '<button type="button" role="radio" data-role="' + r[0] + '" aria-checked="' + ((r[0] === "staff") === !!S.staff) + '">' + t(r[1]) + "</button>"; }).join("") + "</div></div>" +
      (S.staff ? '<p class="meta staffnote">' + t("staff_note") +
        (SERVER && SERVER.staffKey ? ' <label>' + t("staff_key") + ' <input type="password" id="staffkey" autocomplete="off" value="' + esc(sessionStorage.getItem("myv-staff-key") || "") + '"></label>' : "") + "</p>" +
        (S.reviewError ? '<p class="meta warnline">' + t("review_failed") + "</p>" : "") : "") +
      '<div class="tabs" role="tablist">' + tabs.map(function (x) { return '<button type="button" role="tab" data-tab="' + x[0] + '" aria-selected="' + (judgeTab === x[0]) + '">' + t(x[1]) + "</button>"; }).join("") + "</div>";
    if (judgeTab === "ideas") h += ideasTab();
    else if (judgeTab === "langs") h += langsTab();
    else if (judgeTab === "gloss") h += glossTab();
    else h += allTab();
    $main.innerHTML = h;
  }
  function varietyOf(e) { return e.variety || langName(e.orig); }
  function dialectChips(list) {
    var c = {}; list.forEach(function (e) { var v = varietyOf(e); c[v] = (c[v] || 0) + 1; });
    return Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).map(function (v) { return '<span class="chip dia">' + esc(v) + " × " + c[v] + "</span>"; }).join("");
  }
  // the sentence that belongs to this idea (or the main ask), in the original and the judge's language
  function quote(e, idea) {
    var lang = rl(), q = idea && e.quotes && e.quotes[idea];
    var orig = q ? q[e.orig] : (e.v[e.orig].ask || e.v[e.orig].title);
    var tr = e.orig !== lang && hasText(e.v[lang]) ? (q ? q[lang] : e.v[lang].ask) : "";
    var o = { ask: orig };
    return '<li><div class="qhead"><span class="chip dia">' + esc(varietyOf(e)) + '</span> <a href="#/entry/' + esc(e.id) + '">' + esc(e.author) + "</a> " + badge(e.status[e.orig]) + "</div>" +
      '<q lang="' + e.orig + '">' + esc(o.ask || o.title) + "</q>" +
      (tr ? '<p class="tr" lang="' + lang + '">' + esc(tr) + ' <span class="badge ' + (e.status[lang] === "unchecked" ? "draft" : "checked") + '">' + t("st_" + e.status[lang]) + "</span></p>" : "") +
      (S.staff && judgeTab === "ideas" ? moveSelect(e, idea) : "") + "</li>";
  }
  function ideasTab() {
    var lang = rl();
    var keys = Object.keys(S.ideas).map(function (k) { return { k: k, list: S.entries.filter(function (e) { return (e.ideas || []).indexOf(k) >= 0; }) }; })
      .filter(function (x) { return x.list.length; }).sort(function (a, b) { return b.list.length - a.list.length; });
    var h = '<p class="lead">' + t(S.staff ? "staff_help" : "ideas_help") + "</p>";
    h += keys.map(function (x) {
      var idea = S.ideas[x.k], ok = idea.confirmed;
      if (S.staff) return staffCard(x, idea, ok, lang);
      return '<article class="ideacard"><header><h2 lang="' + lang + '">' + esc(groupLabel(x.k, lang)) + '</h2><span class="count">' + x.list.length + " " + t("answers_n") + "</span></header>" +
        (idea.summary && idea.summary[lang] ? '<p class="summary" lang="' + lang + '">' + esc(idea.summary[lang]) + "</p>" : "") +
        '<div class="dialects">' + dialectChips(x.list) + "</div>" +
        '<ul class="quotes">' + x.list.map(function (e) { return quote(e, x.k); }).join("") + "</ul>" +
        '<p class="meta">' + (ok ? '<span class="badge checked">✓ ' + t("staff_ok") + "</span>" : '<span class="badge draft">' + t("ai_suggested") + "</span>") + "</p></article>";
    }).join("");
    var none = S.entries.filter(function (e) { return !(e.ideas || []).length; });
    if (none.length) h += '<article class="ideacard ungrouped"><header><h2>' + t("ungrouped") + '</h2><span class="count">' + none.length + " " + t("answers_n") + '</span></header><ul class="quotes">' + none.map(function (e) { return quote(e); }).join("") + "</ul></article>";
    if (S.staff) h += reviewLog();
    return h;
  }
  // ---------- staff review (demo: on the wiki only the staff user group sees this) ----------
  function groupLabel(k, lang) { var g = S.ideas[k]; return g ? (g.label[lang || rl()] || g.label.id || g.label.jv || g.label.en) : ""; }
  function usedGroups() { return Object.keys(S.ideas).filter(function (k) { return S.entries.some(function (e) { return (e.ideas || []).indexOf(k) >= 0; }); }); }
  function staffCard(x, idea, ok, lang) {
    var others = usedGroups().filter(function (k) { return k !== x.k; });
    return '<article class="ideacard staff' + (ok ? " ok" : "") + '"><header><span class="count">' + x.list.length + " " + t("answers_n") + "</span>" +
      (ok ? '<span class="badge checked">✓ ' + t("staff_ok") + "</span>" : '<span class="badge draft">' + t("ai_suggested") + "</span>") + "</header>" +
      '<div class="renamerow"><label for="rn-' + x.k + '">' + t("rename") + '</label><input type="text" id="rn-' + x.k + '" lang="' + lang + '" value="' + esc(groupLabel(x.k, lang)) + '">' +
      '<button type="button" class="btn small" data-rename="' + x.k + '">' + t("save_name") + "</button></div>" +
      (idea.summary && idea.summary[lang] ? '<p class="summary" lang="' + lang + '">' + esc(idea.summary[lang]) + "</p>" : "") +
      '<div class="dialects">' + dialectChips(x.list) + "</div>" +
      '<ul class="quotes">' + x.list.map(function (e) { return quote(e, x.k); }).join("") + "</ul>" +
      '<div class="staffbar">' +
      (ok ? '<button type="button" class="btn small" data-unconfirm="' + x.k + '">' + t("undo_confirm") + "</button>"
          : '<button type="button" class="btn primary small" data-confirm="' + x.k + '">✓ ' + t("confirm") + "</button>") +
      (others.length ? '<select data-merge="' + x.k + '" aria-label="' + esc(plain("merge_into")) + '"><option value="">' + t("merge_into") + "</option>" +
        others.map(function (k) { return '<option value="' + k + '">' + esc(groupLabel(k, lang)) + "</option>"; }).join("") + "</select>" : "") +
      "</div></article>";
  }
  function moveSelect(e, from) {
    var lang = rl();
    var opts = usedGroups().filter(function (k) { return k !== from && (e.ideas || []).indexOf(k) < 0; });
    return '<select class="movesel" data-move="' + esc(e.id) + "|" + (from || "") + '" aria-label="' + esc(plain("move_to")) + " (" + esc(e.author) + ')"><option value="">' + t("move_to") + "</option>" +
      opts.map(function (k) { return '<option value="' + k + '">' + esc(groupLabel(k, lang)) + "</option>"; }).join("") +
      '<option value="__new">+ ' + t("new_group") + "</option>" + (from ? '<option value="__none">' + t("no_group") + "</option>" : "") + "</select>";
  }
  function logIt(a, o) { o.a = a; o.at = new Date().toISOString(); S.review.push(o); save(); syncReview(); }
  function entryById(id) { return S.entries.filter(function (x) { return x.id === id; })[0]; }
  function moveAnswer(id, from, to) {
    var e = entryById(id); if (!e) return;
    var fromLabel = from ? groupLabel(from) : t("ungrouped");
    if (to === "__new") {
      to = "g" + Date.now();
      S.ideas[to] = { label: { jv: U.new_group[0], id: U.new_group[1], en: U.new_group[2] }, summary: null, confirmed: false };
    }
    e.ideas = (e.ideas || []).filter(function (k) { return k !== from; });
    if (to !== "__none" && e.ideas.indexOf(to) < 0) {
      e.ideas.push(to);
      if (from && e.quotes && e.quotes[from]) { e.quotes[to] = e.quotes[to] || e.quotes[from]; }
    }
    if (from && S.ideas[from]) S.ideas[from].confirmed = false;
    if (to !== "__none" && S.ideas[to]) S.ideas[to].confirmed = false;
    logIt(to === "__none" ? "out" : "move", { who: e.author, from: fromLabel, to: to === "__none" ? "" : groupLabel(to) });
  }
  function mergeGroups(from, to) {
    var a = groupLabel(from), b = groupLabel(to);
    S.entries.forEach(function (e) {
      var i = (e.ideas || []).indexOf(from); if (i < 0) return;
      e.ideas.splice(i, 1);
      if (e.ideas.indexOf(to) < 0) e.ideas.push(to);
      if (e.quotes && e.quotes[from] && !e.quotes[to]) e.quotes[to] = e.quotes[from];
    });
    delete S.ideas[from]; S.ideas[to].confirmed = false;
    logIt("merge", { from: a, to: b });
  }
  function reviewLog() {
    var lang = rl();
    return '<section class="panel reviewlog"><h2>' + t("review_log") + "</h2>" + (S.review.length ? "<ol>" + S.review.slice().reverse().map(function (r) {
      var time = new Date(r.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      var what = r.a === "move" ? esc(r.who) + ": «" + esc(r.from) + "» → «" + esc(r.to) + "»"
        : r.a === "out" ? esc(r.who) + ": «" + esc(r.from) + "»"
        : r.a === "rename" || r.a === "merge" ? "«" + esc(r.from) + "» → «" + esc(r.to) + "»" : "«" + esc(r.label) + "»";
      return "<li><span class=\"meta\">" + time + " · " + t("staff_who") + "</span> " + t("log_" + r.a) + " " + what + "</li>";
    }).join("") + "</ol>" : '<p class="meta">' + t("log_empty") + "</p>") + "</section>";
  }

  function langsTab() {
    var lang = rl();
    var vars = []; S.entries.forEach(function (e) { var v = varietyOf(e); if (vars.indexOf(v) < 0) vars.push(v); });
    var tot = {}; vars.forEach(function (v) { tot[v] = S.entries.filter(function (e) { return varietyOf(e) === v; }).length; });
    vars.sort(function (a, b) { return tot[b] - tot[a]; });
    var max = Math.max.apply(null, vars.map(function (v) { return tot[v]; }).concat([1]));
    var h = '<p class="lead">' + t("langs_help") + "</p>";
    h += '<div class="panel">' + vars.map(function (v) {
      return '<div class="bar-row"><span class="blabel">' + esc(v) + '</span><div class="bar"><span class="jv" style="width:' + (100 * tot[v] / max) + '%"></span></div><span class="n">' + tot[v] + "</span></div>";
    }).join("") + "</div>";
    var ideaKeys = Object.keys(S.ideas).filter(function (k) { return S.entries.some(function (e) { return (e.ideas || []).indexOf(k) >= 0; }); });
    var cellMax = 1;
    var rows = ideaKeys.map(function (k) {
      var cells = vars.map(function (v) { var n = S.entries.filter(function (e) { return varietyOf(e) === v && (e.ideas || []).indexOf(k) >= 0; }).length; cellMax = Math.max(cellMax, n); return n; });
      return { k: k, cells: cells };
    });
    h += '<div class="tablewrap"><table class="matrix"><thead><tr><th scope="col">' + t("idea_col") + "</th>" + vars.map(function (v) { return '<th scope="col">' + esc(v) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) {
        return '<tr><th scope="row" lang="' + lang + '">' + esc(groupLabel(r.k, lang)) + "</th>" + r.cells.map(function (n) {
          return '<td style="background:rgba(47,95,179,' + (n ? 0.15 + 0.6 * n / cellMax : 0) + ')' + (n / cellMax > 0.6 ? ";color:#fff" : "") + '">' + (n || "·") + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>";
    return h;
  }
  function glossTab() {
    var lang = rl(), words = {};
    S.entries.forEach(function (e) {
      (e.flags || []).forEach(function (f) {
        if (!f.gloss) return;
        var k = f.word.toLowerCase();
        words[k] = words[k] || { word: f.word, gloss: f.gloss, vars: [], entries: [] };
        if (words[k].vars.indexOf(varietyOf(e)) < 0) words[k].vars.push(varietyOf(e));
        if (!words[k].entries.some(function (x) { return x.id === e.id; })) words[k].entries.push(e);
      });
    });
    var keys = Object.keys(words).sort();
    return '<p class="lead">' + t("gloss_help") + '</p><div class="tablewrap"><table class="gloss"><thead><tr><th scope="col">' + t("word") + '</th><th scope="col">' + t("variety_col") + '</th><th scope="col">' + t("meaning") + '</th><th scope="col">' + t("used_in") + "</th></tr></thead><tbody>" +
      keys.map(function (k) {
        var w = words[k];
        return '<tr><th scope="row" lang="jv">' + esc(w.word) + "</th><td>" + esc(w.vars.join(", ")) + '</td><td lang="' + lang + '">' + esc(w.gloss[lang]) + "</td><td>" +
          w.entries.map(function (e) { return '<a href="#/entry/' + esc(e.id) + '">' + esc(e.author) + "</a>"; }).join(", ") + "</td></tr>";
      }).join("") + "</tbody></table></div>";
  }
  function allTab() {
    var lang = rl();
    var tags = {}; S.entries.forEach(function (e) {
      e.topics.forEach(function (k) { tags["t:" + k] = tags["t:" + k] || { label: topicLabel(k, lang), n: 0, own: false }; tags["t:" + k].n++; });
      (e.own || []).forEach(function (x) { var k = "o:" + x.toLowerCase(); tags[k] = tags[k] || { label: x, n: 0, own: true }; tags[k].n++; });
    });
    var list = S.entries.filter(function (e) {
      if (!judgeTag) return true;
      if (judgeTag.indexOf("t:") === 0) return e.topics.indexOf(judgeTag.slice(2)) >= 0;
      return (e.own || []).some(function (x) { return "o:" + x.toLowerCase() === judgeTag; });
    });
    var h = '<p class="lbl">' + t("tags_filter") + '</p><div class="chips">' + Object.keys(tags).sort(function (a, b) { return tags[b].n - tags[a].n; }).map(function (k) {
      return '<button type="button" class="chipbtn' + (tags[k].own ? " own" : "") + '" data-tag="' + esc(k) + '" aria-pressed="' + (judgeTag === k) + '">' + esc(tags[k].label) + " (" + tags[k].n + ")</button>";
    }).join("") + (judgeTag ? ' <button type="button" class="linkbtn meta" data-tag="">' + t("show_all") + "</button>" : "") + "</div>";
    h += '<p class="meta" style="margin-top:12px">' + t("judge_lead") + " " + t("no_marks") + "</p>";
    return h + (list.map(entryRow).join("") || '<p class="meta">' + t("none") + "</p>");
  }
  function entryRow(e) {
    var shown = [e.main];
    var lines = [{ l: e.main, tag: "★ " + t("chosen") }];
    if (e.orig !== e.main) { lines.push({ l: e.orig, tag: t("orig_short") }); shown.push(e.orig); }
    var extra = S.reads.filter(function (l) { return shown.indexOf(l) < 0 && hasText(e.v[l]); })[0];
    if (extra) lines.push({ l: extra, tag: "" });
    var mv = e.v[e.main];
    return '<article class="entryrow"><h3><a href="#/entry/' + esc(e.id) + '" lang="' + e.main + '">' + esc(mv.title) + "</a></h3>" +
      lines.map(function (x, i) {
        var v = e.v[x.l];
        return '<div class="vline' + (i === 0 ? " first" : "") + '"><span class="vtag">' + langName(x.l) + (x.tag ? " · " + x.tag : "") + "</span>" + badge(e.status[x.l]) +
          '<p lang="' + x.l + '">' + (i ? "<strong>" + esc(v.title) + "</strong>. " : "") + esc(v.ask || "") + "</p></div>";
      }).join("") +
      '<p class="meta">' + esc(e.author) + " · " + esc(varietyOf(e)) + " · " + tagChips(e) +
      (e.mismatch ? ' <span class="badge draft">' + e.mismatch + " " + t("reports") + "</span>" : "") + "</p></article>";
  }

  // ---------- about (for reviewers, in English) ----------
  function viewAbout() {
    $main.innerHTML = "<h1>About this prototype</h1>" +
      "<p>On BASAibu's youth wikis, the response form asks for every field three times: in the local language, in Indonesian and in English. Young writers translate themselves, if they have time. Judges then read whichever version exists, and versions drift apart.</p>" +
      "<p class=\"meta\">Earlier name: Tulis Sekali, Indonesian for &ldquo;write once&rdquo;.</p><p>This prototype tests one change: <em>write once in your own language, then check the rest.</em> After writing, the young person chooses: an open model (chosen and run under the community's control) drafts the other versions for them to check, or they write them themselves. The model never writes the Javanese version. Words it is unsure about are listed, and the saved page says how each version was made.</p>" +
      "<h2>How the page works</h2><ol>" +
      "<li><strong>Write your answer</strong> in Javanese (or switch to Indonesian). Nothing else on screen.</li>" +
      "<li><strong>Indonesian and English versions</strong>: choose <em>Draft them for me, I'll check</em> or <em>I'll write them myself</em>.</li>" +
      "<li><strong>Finish</strong>: pick common tags or add your own, choose which version judges read first, and save. The language you pick does not affect marks.</li></ol>" +
      "<p>The interface is in one language at a time (Javanese by default; switch at the top). The question and every saved answer stay in all three languages, as on BASAibu's pages.</p>" +
      "<h2>Jury page</h2><p>Answers are grouped by idea across languages, with each writer's own words and a translation they checked; there are also views of languages and dialects, a glossary of local words, and all answers with tag filters. In <em>Staff (review)</em> mode, staff rename, merge and move the AI's groups and confirm them; juries only see confirmed results.</p>" +
      "<h2>Try it</h2><ol><li>Use <em>Try an example</em> in the yellow bar and pick Dewi's answer. Press <em>Next</em>, then <em>Draft them for me</em>. Fix the flagged word <span lang=\"jv\">cilik-cilikan</span>, which the draft misreads as scholarships for young children.</li><li>Pick Rizky's example to see an Indonesian original: the AI drafts English only.</li><li>Tick the check box, finish and save. Then open the judge view.</li></ol>" +
      "<h2>Honest limits</h2><ul><li>The question is real; the example answers are made up. The interface Javanese and the example Javanese are drafts that need checking by native speakers.</li><li>On the public demo no model runs: the drafts, including their deliberate mistakes, were written by hand. The repository has a standalone PHP server (<code>server/</code>) that drafts with a real model and saves entries as files, and a MediaWiki extension (<code>extension/</code>) for BASAibu's wikis.</li><li>The idea groups on the jury page were made by hand to show what AI-suggested groups would look like.</li><li>Not affiliated with BASAibu.</li></ul>" +
      '<p class="meta">Corrections logged in this browser: ' + S.log.length + ".</p>";
  }

  // ---------- chrome, routing and events ----------
  function chrome() {
    document.documentElement.lang = ui;
    document.getElementById("sub").textContent = plain("sub");
    document.getElementById("nav").innerHTML =
      '<a href="#/" data-nav="write">' + t("nav_write") + '</a><a href="#/judge" data-nav="judge">' + t("nav_judge") + '</a><a href="#/about" data-nav="about">' + t("nav_about") + "</a>";
    document.getElementById("uilang").innerHTML = [["jv", "Jawa"], ["id", "Indonesia"], ["en", "English"]].map(function (x) {
      return '<button type="button" data-ui="' + x[0] + '" aria-pressed="' + (ui === x[0]) + '" lang="' + x[0] + '">' + x[1] + "</button>";
    }).join("");
    document.getElementById("banner-text").textContent = SERVER && !SERVER.error ? (SERVER.model ? plain("server_model") + SERVER.model : plain("server_nomodel")) : plain("banner");
    document.getElementById("demo-ex").innerHTML = '<label for="ex">' + t("example") + '</label> <select id="ex"><option value="">' + t("choose") + "</option>" +
      D.examples.map(function (e) { return '<option value="' + e.id + '"' + (F && F.example === e.id ? " selected" : "") + ">" + esc(e.author) + ": " + esc(e.text.title) + "</option>"; }).join("") + "</select>";
    document.getElementById("reset").textContent = plain("reset");
  }
  function route() {
    chrome();
    var p = location.hash.replace(/^#\/?/, "").split("/");
    var nav = p[0] === "judge" || p[0] === "entry" ? "judge" : p[0] === "about" ? "about" : "write";
    document.querySelectorAll("[data-nav]").forEach(function (a) { var on = a.getAttribute("data-nav") === nav; a.classList.toggle("active", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (p[0] === "entry") viewEntry(p[1]); else if (p[0] === "judge") viewJudge(); else if (p[0] === "about") viewAbout(); else viewWrite();
  }
  document.addEventListener("input", function (e) {
    var el = e.target; if (!F) return;
    if (el.dataset && el.dataset.l && el.dataset.f) {
      F.v[el.dataset.l][el.dataset.f] = el.value;
      if (el.dataset.l === F.orig && F.notice === "need_orig" && origOK()) { F.notice = null; var w = document.querySelector("#s1 ~ .warnline, .step .warnline"); if (w && F.stage === 1) w.remove(); }
      refresh();
    }
    else if (el.id === "other-text") F.other = el.value;
  });
  document.addEventListener("toggle", function (e) { if (e.target.id === "qmore" && F) F.qMore = e.target.open; }, true);
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (el.id === "ex") loadExample(el.value);
    else if (el.dataset && el.dataset.check) { F.checked[el.dataset.check] = el.checked; refresh(); }
    else if (el.dataset && el.dataset.read) {
      var l = el.dataset.read, i = S.reads.indexOf(l);
      if (el.checked && i < 0) S.reads.push(l); else if (!el.checked && i >= 0) S.reads.splice(i, 1);
      S.reads.sort(function (a, b) { return ["id", "jv", "en"].indexOf(a) - ["id", "jv", "en"].indexOf(b); });
      save(); viewJudge();
    }
    else if (el.id === "staffkey") { sessionStorage.setItem("myv-staff-key", el.value); syncReview(); }
    else if (el.dataset && el.dataset.merge && el.value) { mergeGroups(el.dataset.merge, el.value); viewJudge(); }
    else if (el.dataset && el.dataset.move && el.value) { var mv = el.dataset.move.split("|"); moveAnswer(mv[0], mv[1] || null, el.value); viewJudge(); }
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled) return;
    if (b.dataset.next) goNext(Number(b.dataset.next));
    else if (b.dataset.mode) chooseMode(b.dataset.mode);
    else if (b.id === "change-mode") changeMode();
    else if (b.dataset.orig) switchOrig(b.dataset.orig);
    else if (b.id === "save") saveEntry();
    else if (b.dataset.ui) {
      ui = b.dataset.ui; localStorage.setItem(UI_KEY, ui);
      // nothing written yet: the answer box follows the interface language
      if (F && F.stage === 1 && !F.example && isEmpty(F.v[F.orig])) { F.orig = ui; F.variety = VARIETY[ui]; F.main = ui; }
      route();
    }
    else if (b.id === "reset") { localStorage.removeItem(KEY); S = { entries: seedEntries(), log: [], reads: ["jv", "id"], confirmed: {} }; initGroups(); F = null; if (API) loadServer().then(route); else route(); say("Demo reset."); }
    else if (b.id === "other-toggle") { F.otherOn = !F.otherOn; viewWrite(); if (F.otherOn) document.getElementById("other-text").focus(); }
    else if (b.dataset.tab) { judgeTab = b.dataset.tab; viewJudge(); }
    else if (b.dataset.confirm) { S.ideas[b.dataset.confirm].confirmed = true; logIt("confirm", { label: groupLabel(b.dataset.confirm) }); viewJudge(); }
    else if (b.dataset.unconfirm) { S.ideas[b.dataset.unconfirm].confirmed = false; logIt("unconfirm", { label: groupLabel(b.dataset.unconfirm) }); viewJudge(); }
    else if (b.dataset.role) { S.staff = b.dataset.role === "staff"; if (S.staff) judgeTab = "ideas"; save(); viewJudge(); }
    else if (b.dataset.rename) {
      var k = b.dataset.rename, inp = document.getElementById("rn-" + k), nv = inp.value.trim(), old = groupLabel(k);
      if (nv && nv !== old) { S.ideas[k].label[rl()] = nv; S.ideas[k].confirmed = false; logIt("rename", { from: old, to: nv }); }
      viewJudge();
    }
    else if (b.dataset.tag !== undefined) { judgeTag = b.dataset.tag && judgeTag !== b.dataset.tag ? b.dataset.tag : null; viewJudge(); }
    else if (b.dataset.main) { F.main = b.dataset.main; refresh(); }
    else if (b.dataset.fix) applyFix(b.dataset.fix);
    else if (b.dataset.mfix) { var mf = b.dataset.mfix.split("|"); applyModelFix(Number(mf[0]), Number(mf[1])); }
    else if (b.dataset.topic) { var k = b.dataset.topic, i = F.topics.indexOf(k); if (i >= 0) F.topics.splice(i, 1); else F.topics.push(k); b.setAttribute("aria-pressed", String(i < 0)); }
    else if (b.dataset.mismatch) { var en = S.entries.filter(function (x) { return x.id === b.dataset.mismatch; })[0]; en.mismatch = (en.mismatch || 0) + 1; S.log.push({ entry: en.id, kind: "mismatch", at: new Date().toISOString() }); save(); en._justReported = true; viewEntry(en.id); }
  });
  window.addEventListener("hashchange", function () { route(); $main.focus({ preventScroll: true }); window.scrollTo(0, 0); });
  if (API) loadServer().then(route); else route();
})();
