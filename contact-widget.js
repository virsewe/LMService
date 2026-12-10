(function () {
  // ============ НАСТРОЙКИ ============

  const PHONE = "+375291010911";
  const PHONE_DISPLAY = "+375 (29) 101-09-11";

  // ВСТАВЬ СЮДА СВОЙ АДРЕС CLOUDFLARE WORKER
  const WORKER_URL = "https://lmservice-bot.eviaverum20.workers.dev";

  const TELEGRAM_URL = `https://t.me/${PHONE.replace(/\D/g, "")}`;
  const VIBER_URL = `viber://chat?number=%2B${PHONE.replace(/\D/g, "")}`;

  // ===================================

  const PHONE_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>';

  const CHAT_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';

  const TG_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.94 4.66c.15-.66-.46-1.2-1.08-.95L2.78 10.9c-.66.26-.62 1.21.06 1.42l4.43 1.38 1.71 5.4c.19.6.96.77 1.38.31l2.44-2.66 4.78 3.53c.53.39 1.28.1 1.42-.54L21.94 4.66zM8.32 13.1l9.94-6.27-7.79 7.51-.3 3.4-1.85-4.64z"/></svg>';

  const VIBER_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.4 3.5C17.4 2.1 14.7 1.5 11.9 1.5 7.2 1.5 3.5 4.9 3.5 9.8c0 2.3 1 4.4 2.6 6l-.6 3.5c-.1.4.3.7.7.5l3.8-1.5c.8.2 1.6.3 2.4.3 4.7 0 8.4-3.4 8.4-8.3 0-2.6-1.1-4.8-3-6.5zm-1.6 10.7c-.4 1.1-1.6 1.6-2.7 1.3-2.5-.7-4.8-2.2-6.5-4.3-1-1.3-1.7-2.8-2-4.4-.2-1.1.4-2.2 1.5-2.5.4-.1.9 0 1.1.4l.9 1.9c.2.4.1.8-.2 1.1l-.6.6c-.2.2-.2.5-.1.8.6 1.2 1.5 2.2 2.7 2.8.3.1.6.1.8-.1l.6-.6c.3-.3.7-.4 1.1-.2l1.9.9c.4.2.5.7.4 1.1z"/></svg>';

  const html = `
    <div class="cw-bar cw-visible" id="cwMobileBar" aria-label="Быстрая связь">
      <div class="cw-bar-info">
        <span class="cw-bar-title">ЛМСервис</span>
        <a href="tel:${PHONE}" class="cw-bar-sub">${PHONE_DISPLAY} · Пн–Вс 08:30–20:30</a>
      </div>

      <div class="cw-bar-actions">
        <a href="tel:${PHONE}" class="cw-btn cw-btn-call">
          ${PHONE_SVG}<span>Позвонить</span>
        </a>

        <button type="button" class="cw-btn cw-btn-write" id="cwOpenWrite">
          ${CHAT_SVG}<span>Написать</span>
        </button>

        <a href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer"
           class="cw-btn cw-btn-icon cw-btn-tg" aria-label="Telegram" title="Telegram">
          ${TG_SVG}
        </a>

        <a href="${VIBER_URL}" class="cw-btn cw-btn-icon cw-btn-viber"
           aria-label="Viber" title="Viber">
          ${VIBER_SVG}
        </a>
      </div>
    </div>

    <div class="cw-modal" id="cwModal" aria-hidden="true">
      <div class="cw-modal-box" role="dialog" aria-modal="true" aria-labelledby="cwTitle">

        <button type="button" class="cw-close" id="cwClose" aria-label="Закрыть">&times;</button>

        <h3 id="cwTitle">Написать нам</h3>
        <p>Оставьте контакты и вопрос — скоро с вами свяжутся.</p>

        <form id="cwForm" novalidate>
          <div class="cw-field">
            <label for="cwName">От кого <span class="req">*</span></label>
            <input type="text" id="cwName" name="name" required
                   placeholder="Ваше имя или организация" autocomplete="name">
          </div>

          <div class="cw-field">
            <label for="cwPhone">Телефон <span class="req">*</span></label>
            <input type="tel" id="cwPhone" name="phone" required
                   placeholder="+375 (__) ___-__-__" autocomplete="tel">
          </div>

          <div class="cw-field">
            <label for="cwQuestion">Вопрос</label>
            <textarea id="cwQuestion" name="question" rows="3"
                      placeholder="Опишите неисправность или интересующую услугу"></textarea>
          </div>

          <button type="submit" class="cw-submit" id="cwSubmit">
            Отправить заявку
          </button>

          <div class="cw-status" id="cwStatus" role="status"></div>
        </form>
      </div>
    </div>
  `;

  function initWidget() {
    if (document.getElementById("cwMobileBar")) return;

    document.body.insertAdjacentHTML("beforeend", html);
    document.body.classList.add("cw-bar-active");

    const bar = document.getElementById("cwMobileBar");
    const modal = document.getElementById("cwModal");
    const form = document.getElementById("cwForm");
    const status = document.getElementById("cwStatus");
    const submit = document.getElementById("cwSubmit");

    function ensureVisible() {
      if (bar && !bar.classList.contains("cw-visible")) {
        bar.classList.add("cw-visible");
      }

      if (!document.body.classList.contains("cw-bar-active")) {
        document.body.classList.add("cw-bar-active");
      }
    }

    window.addEventListener("scroll", ensureVisible, { passive: true });
    document.addEventListener("scroll", ensureVisible, { passive: true });
    ensureVisible();

    const openModal = () => {
      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";

      setTimeout(() => {
        document.getElementById("cwName").focus();
      }, 120);
    };

    const closeModal = () => {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    document.getElementById("cwOpenWrite").onclick = openModal;
    document.getElementById("cwClose").onclick = closeModal;

    modal.addEventListener("click", e => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeModal();
    });

    window.cwOpenWrite = openModal;

    let toastTimer = null;

    function showToast(msg, subMsg = "") {
      const prev = document.querySelector(".cw-toast");
      if (prev) prev.remove();
      if (toastTimer) clearTimeout(toastTimer);

      const t = document.createElement("div");
      t.className = "cw-toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");

      const body = document.createElement("div");
      body.className = "cw-toast-body";

      const title = document.createElement("div");
      title.className = "cw-toast-title";
      title.textContent = msg;
      body.appendChild(title);

      if (subMsg) {
        const desc = document.createElement("div");
        desc.className = "cw-toast-text";
        desc.textContent = subMsg;
        body.appendChild(desc);
      }

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "cw-toast-close";
      closeBtn.setAttribute("aria-label", "Закрыть уведомление");
      closeBtn.innerHTML = "&times;";

      const dismiss = () => {
        t.classList.remove("show");
        setTimeout(() => t.remove(), 300);
      };

      closeBtn.addEventListener("click", dismiss);

      t.appendChild(body);
      t.appendChild(closeBtn);
      document.body.appendChild(t);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => t.classList.add("show"));
      });

      toastTimer = setTimeout(dismiss, 5500);
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      status.textContent = "";
      status.className = "cw-status";

      const name = document.getElementById("cwName").value.trim();
      const phone = document.getElementById("cwPhone").value.trim();
      const question = document.getElementById("cwQuestion").value.trim();

      if (!name) {
        status.textContent = "Укажите, пожалуйста, от кого заявка.";
        status.className = "cw-status cw-error";
        document.getElementById("cwName").focus();
        return;
      }

      if (!phone || phone.replace(/\D/g, "").length < 6) {
        status.textContent = "Укажите корректный номер телефона.";
        status.className = "cw-status cw-error";
        document.getElementById("cwPhone").focus();
        return;
      }

      if (WORKER_URL.includes("ТВОЙ-WORKER")) {
        status.textContent = "Сервер ещё не подключён.";
        status.className = "cw-status cw-error";
        return;
      }

      submit.disabled = true;
      submit.textContent = "Отправка...";

      try {
        const response = await fetch(WORKER_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name,
            phone: phone,
            question: question
          })
        });

        const result = await response.json();

        if (response.ok && result.success) {
          form.reset();
          closeModal();
          showToast(
            "Ожидайте, скоро с вами свяжутся",
            "Заявка отправлена — мы перезвоним вам (Пн–Вс 08:30–20:30)."
          );
        } else {
          console.error("Worker error:", result);

          status.textContent =
            "Не удалось отправить. Позвоните нам напрямую.";

          status.className = "cw-status cw-error";
        }

      } catch (err) {
        console.error("Request error:", err);

        status.textContent =
          "Нет соединения. Позвоните нам напрямую.";

        status.className = "cw-status cw-error";

      } finally {
        submit.disabled = false;
        submit.textContent = "Отправить заявку";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWidget);
  } else {
    initWidget();
  }
})();
