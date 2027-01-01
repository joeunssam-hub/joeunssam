// =============================================================
// 🔐 조은쌤클래스 4자리 입장 코드 설정 파일 (access.js)
// =============================================================
// 퇴원생이 생기거나 매월 1일에 아래 따옴표 안의 숫자 4개만 바꾸고
// 오른쪽 위 초록색 [Commit changes] 버튼을 두 번 누르세요!
// =============================================================

window.ACADEMY_CODE = "7788";   // ◀◀ 여기 숫자 4개만 바꾸면 모든 게임이 즉시 잠깁니다!

// =============================================================
// (아래 코드는 수정하지 마세요)
// =============================================================
(function () {
  var STORAGE_KEY = "joeunssam_access_code_v1";
  var EXPECTED = String(window.ACADEMY_CODE || "").trim();

  function getSavedCode() {
    try { return localStorage.getItem(STORAGE_KEY) || ""; } catch (e) {}
    try { return sessionStorage.getItem(STORAGE_KEY) || ""; } catch (e) {}
    return "";
  }

  function saveCode(val) {
    try { localStorage.setItem(STORAGE_KEY, val); } catch (e) {}
    try { sessionStorage.setItem(STORAGE_KEY, val); } catch (e) {}
  }

  window.joeunLogout = function () {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    try { sessionStorage.removeItem(STORAGE_KEY); } catch (e) {}
    location.reload();
  };

  function revealPage() {
    var st = document.getElementById("authPrehide");
    if (st) st.remove();
  }

  function mountLockScreen() {
    if (document.getElementById("joeunLockOverlay")) return;

    var style = document.createElement("style");
    style.id = "joeunLockStyle";
    style.textContent =
      "#joeunLockOverlay{position:fixed;inset:0;z-index:999999;background:linear-gradient(160deg,#0f172a 0%,#1e1b4b 50%,#312e81 100%);display:flex;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Pretendard','Malgun Gothic',sans-serif;color:#fff;box-sizing:border-box;}" +
      "#joeunLockOverlay *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;}" +
      ".jl-card{width:100%;max-width:360px;background:rgba(15,23,42,0.88);border:2.5px solid #facc15;border-radius:24px;padding:22px 18px 18px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.55);backdrop-filter:blur(10px);}" +
      ".jl-brand{display:inline-block;background:linear-gradient(90deg,#be123c,#e11d48);color:#fff;font-size:11.5px;font-weight:900;padding:4px 12px;border-radius:999px;border:1.5px solid #fde047;margin-bottom:10px;}" +
      ".jl-brand span{color:#fde047;}" +
      ".jl-title{margin:0;font-size:21px;font-weight:900;color:#fff;letter-spacing:-0.3px;}" +
      ".jl-sub{margin:6px 0 14px;font-size:12.5px;color:#cbd5e1;font-weight:700;line-height:1.4;}" +
      ".jl-dots{display:flex;justify-content:center;gap:12px;margin:0 0 10px;}" +
      ".jl-dot{width:46px;height:52px;border-radius:14px;border:2.5px solid #475569;background:#1e293b;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;color:#fde047;transition:all .15s;}" +
      ".jl-dot.filled{border-color:#facc15;background:#334155;transform:scale(1.04);}" +
      ".jl-dot.ok{border-color:#4ade80;background:#14532d;color:#4ade80;}" +
      ".jl-dot.err{border-color:#fb7185;background:#4c0519;color:#fda4af;}" +
      "@keyframes jlShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}" +
      ".jl-shake{animation:jlShake .35s ease;}" +
      ".jl-msg{min-height:20px;font-size:12.5px;font-weight:800;color:#fda4af;margin-bottom:12px;}" +
      ".jl-msg.ok{color:#4ade80;}" +
      ".jl-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}" +
      ".jl-key{height:52px;border-radius:14px;border:1.5px solid #334155;background:#1e293b;color:#fff;font-size:22px;font-weight:900;cursor:pointer;box-shadow:0 3px 0 #020617;transition:transform .08s,background .1s;}" +
      ".jl-key:active{transform:translateY(2px);background:#334155;}" +
      ".jl-key.fn{font-size:14px;background:#0f172a;color:#94a3b8;}" +
      ".jl-foot{margin-top:12px;font-size:11px;color:#94a3b8;font-weight:700;}";
    document.head.appendChild(style);

    var overlay = document.createElement("div");
    overlay.id = "joeunLockOverlay";
    overlay.innerHTML =
      '<div class="jl-card">' +
        '<div class="jl-brand">이제, 영어교육전문가에게! <span>조은쌤클래스</span></div>' +
        '<h2 class="jl-title">🔐 재원생 입장 코드</h2>' +
        '<p class="jl-sub">조은쌤이 알려준 4자리 비밀번호를 누르세요.<br>한 번 입력하면 코드 변경 전까지 자동 입장됩니다.</p>' +
        '<div class="jl-dots" id="jlDots">' +
          '<div class="jl-dot"></div><div class="jl-dot"></div><div class="jl-dot"></div><div class="jl-dot"></div>' +
        '</div>' +
        '<div class="jl-msg" id="jlMsg"></div>' +
        '<div class="jl-pad" id="jlPad">' +
          '<button class="jl-key" data-k="1">1</button>' +
          '<button class="jl-key" data-k="2">2</button>' +
          '<button class="jl-key" data-k="3">3</button>' +
          '<button class="jl-key" data-k="4">4</button>' +
          '<button class="jl-key" data-k="5">5</button>' +
          '<button class="jl-key" data-k="6">6</button>' +
          '<button class="jl-key" data-k="7">7</button>' +
          '<button class="jl-key" data-k="8">8</button>' +
          '<button class="jl-key" data-k="9">9</button>' +
          '<button class="jl-key fn" data-k="clear">전체지움</button>' +
          '<button class="jl-key" data-k="0">0</button>' +
          '<button class="jl-key fn" data-k="back">⌫ 삭제</button>' +
        '</div>' +
        '<div class="jl-foot">조은쌤&장쌤 영어전문학원 전용 학습 앱</div>' +
      '</div>';

    document.body.appendChild(overlay);
    revealPage();

    var entered = "";
    var locked = false;
    var dotsWrap = document.getElementById("jlDots");
    var dots = dotsWrap.querySelectorAll(".jl-dot");
    var msgEl = document.getElementById("jlMsg");

    function updateDots(stateClass) {
      for (var i = 0; i < 4; i++) {
        dots[i].className = "jl-dot" + (i < entered.length ? " filled" : "") + (stateClass ? " " + stateClass : "");
        dots[i].textContent = i < entered.length ? "●" : "";
      }
    }

    function handleDigit(k) {
      if (locked) return;
      if (k === "clear") {
        entered = "";
        msgEl.textContent = "";
        updateDots();
        return;
      }
      if (k === "back") {
        entered = entered.slice(0, -1);
        msgEl.textContent = "";
        updateDots();
        return;
      }
      if (entered.length >= 4) return;
      entered += k;
      msgEl.textContent = "";
      updateDots();

      if (entered.length === 4) {
        locked = true;
        if (entered === EXPECTED) {
          updateDots("ok");
          msgEl.className = "jl-msg ok";
          msgEl.textContent = "🔓 확인 완료! 조은쌤클래스에 입장합니다!";
          saveCode(entered);
          setTimeout(function () {
            overlay.remove();
            var st = document.getElementById("joeunLockStyle");
            if (st) st.remove();
          }, 380);
        } else {
          updateDots("err");
          dotsWrap.classList.remove("jl-shake");
          void dotsWrap.offsetWidth;
          dotsWrap.classList.add("jl-shake");
          msgEl.className = "jl-msg";
          msgEl.textContent = "코드가 틀렸어요! 조은쌤께 새 코드를 확인해 주세요.";
          setTimeout(function () {
            entered = "";
            locked = false;
            updateDots();
          }, 650);
        }
      }
    }

    document.getElementById("jlPad").addEventListener("click", function (e) {
      var btn = e.target.closest(".jl-key");
      if (!btn) return;
      handleDigit(btn.getAttribute("data-k"));
    });

    function onKeyDown(e) {
      if (!document.getElementById("joeunLockOverlay")) {
        window.removeEventListener("keydown", onKeyDown);
        return;
      }
      if (e.key >= "0" && e.key <= "9") handleDigit(e.key);
      else if (e.key === "Backspace") handleDigit("back");
      else if (e.key === "Escape") handleDigit("clear");
    }
    window.addEventListener("keydown", onKeyDown);
  }

  function runGuard() {
    if (!EXPECTED || getSavedCode() === EXPECTED) {
      revealPage();
    } else {
      mountLockScreen();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runGuard);
  } else {
    runGuard();
  }
})();
