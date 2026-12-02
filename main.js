(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ========================================================================
     1. Scroll Reveal (IntersectionObserver)
     ======================================================================== */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px'
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     2. Keyboard Tablist Helper
     ======================================================================== */
  function bindTablistKeyboard(tabs, onSelect) {
    tabs.forEach((tab, index) => {
      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          tabs[nextIndex].focus();
          onSelect(tabs[nextIndex]);
        }
      });
    });
  }

  /* ========================================================================
     3. Section 2: Interactive Light Scenarios
     ======================================================================== */
  const SCENARIO_DATA = {
    day: {
      params: 'CCT ~4000K · Нейтральный рассеянный свет и баланс с окном',
      heading: 'Дневной режим · Собранность и естественный баланс',
      description:
        'Поддерживает естественный свет из окон, выравнивает контрасты в глубине комнаты и обеспечивает комфортную видимость для работы или повседневных дел без напряжения глаз.',
      layers: 'Мягкий верхний рассеянный свет + рабочая зона',
      mood: 'Чистый, ясный, визуально лёгкий объём'
    },
    evening: {
      params: 'CCT 2700K · Тёплый отражённый и скрытый свет',
      heading: 'Вечерний режим · Камерность и отдых после заката',
      description:
        'Верхний общий свет полностью отключается. Пространство держится на тёплой закарнизной подсветке, бра и торшере — глаза отдыхают, а интерьер становится глубже и спокойнее.',
      layers: 'Скрытая периметральная подсветка + настенный свет + торшер',
      mood: 'Тёплый, обволакивающий, без слепящих источников'
    },
    accent: {
      params: 'CCT 2700K–3000K · Направленная оптика CRI ≥ 90',
      heading: 'Акцентный режим · Скульптура фактур и искусства',
      description:
        'Узкие направленные лучи выхватывают рельеф штукатурки, рисунок дерева и предметы искусства, оставляя фон в мягкой тени. Идеально для приёма гостей и вечерней атмосферы.',
      layers: 'Узколучевые акцентные споты + деликатная навигация',
      mood: 'Выразительный, галерейный, с глубокими тенями'
    }
  };

  function initScenarios() {
    const tabs = Array.from(document.querySelectorAll('.scenario-tab'));
    const frame = document.querySelector('.scenario-frame');
    const panel = document.getElementById('panel-scenario');
    const paramsEl = document.getElementById('scenario-params');
    const headingEl = document.getElementById('scenario-heading');
    const descEl = document.getElementById('scenario-description');
    const layersEl = document.getElementById('scenario-layers');
    const moodEl = document.getElementById('scenario-mood');

    if (!tabs.length || !frame || !panel) return;

    function selectScenario(targetTab) {
      const key = targetTab.dataset.scenario;
      const data = SCENARIO_DATA[key];
      if (!data) return;

      tabs.forEach((tab) => {
        const isActive = tab === targetTab;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
      });

      frame.setAttribute('data-scenario-state', key);
      panel.setAttribute('aria-labelledby', targetTab.id);

      const applyText = () => {
        if (paramsEl) paramsEl.textContent = data.params;
        if (headingEl) headingEl.textContent = data.heading;
        if (descEl) descEl.textContent = data.description;
        if (layersEl) layersEl.textContent = data.layers;
        if (moodEl) moodEl.textContent = data.mood;
      };

      if (prefersReducedMotion.matches) {
        applyText();
        return;
      }

      panel.classList.add('is-switching');
      window.setTimeout(() => {
        applyText();
        panel.classList.remove('is-switching');
      }, 90);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => selectScenario(tab));
    });

    bindTablistKeyboard(tabs, selectScenario);
  }

  /* ========================================================================
     4. Section 3: Roles Tabs & Brass Indicator
     ======================================================================== */
  const ROLES_DATA = {
    owner: {
      roleValue: 'Владелец недвижимости',
      heading: 'Комфорт глаз и отсутствие переделок при ремонте',
      description:
        'Переводим светотехнику на понятный язык: как свет будет ощущаться утром и вечером, где разместить выключатели и как избежать слепящих точек на потолке. Вы не переплачиваете за лишние приборы и получаете чёткие схемы для электриков.',
      ctaLabel: 'Обсудить задачу как владелец',
      artifacts: [
        'Понятные световые сценарии под привычки вашей семьи без сложного управления.',
        'Снижение визуальной усталости: экранированная оптика и мягкий отражённый свет.',
        'Логика выключателей и проходных зон, исключающая ошибки монтажа.',
        'Независимая спецификация без навязанной розничной наценки.'
      ]
    },
    designer: {
      roleValue: 'Дизайнер интерьеров',
      heading: 'Точная цветопередача и уважение к авторскому замыслу',
      description:
        'Помогаем сохранить задуманную палитру и фактуры отделки: подбираем приборы с CRI ≥ 90, прорабатываем узлы скрытой подсветки без видимых точек диодов и берём на себя светотехническую часть документации.',
      ctaLabel: 'Обсудить задачу как дизайнер',
      artifacts: [
        'Подбор приборов с высокой цветопередачей (CRI ≥ 90) под натуральный камень, дерево и текстиль.',
        'Детальные узлы закарнизной, нишевой и мебельной подсветки в привязке к чертежам.',
        'Эстетичное расположение светильников в ритме архитектуры потолка.',
        'Готовая спецификация для комплектации без привязки к одному поставщику.'
      ]
    },
    architect: {
      roleValue: 'Архитектор',
      heading: 'Фотометрические расчёты и стыковка со смежными разделами',
      description:
        'Работаем как профильный светотехнический субподрядчик: выполняем 3D-расчёты в DIALux evo по реальным IES-файлам, закладываем ниши под драйверы и обеспечиваем совместимость с DALI, KNX и Casambi.',
      ctaLabel: 'Обсудить задачу как архитектор',
      artifacts: [
        'Светотехническое моделирование в DIALux evo с проверкой нормативной и расчётной освещённости.',
        'Рабочая документация: планы привязки, группы включения, расчёт нагрузок и блоков питания.',
        'Проработка интеграции оборудования в сложные потолочные и стеновые конструкции.',
        'Полная совместимость с протоколами управления DALI, KNX, Casambi, 0-10V.'
      ]
    }
  };

  function initRoles() {
    const tablist = document.querySelector('.roles-tablist');
    const tabs = Array.from(document.querySelectorAll('.role-tab'));
    const indicator = document.getElementById('roles-indicator');
    const panel = document.getElementById('panel-role');
    const headingEl = document.getElementById('role-heading');
    const descEl = document.getElementById('role-description');
    const listEl = document.getElementById('role-artifacts-list');
    const ctaEl = document.getElementById('role-cta');
    const ctaLabelEl = document.getElementById('role-cta-label');

    if (!tablist || !tabs.length || !panel) return;

    function updateIndicator(activeTab) {
      if (!indicator || window.innerWidth < 768) return;
      const listRect = tablist.getBoundingClientRect();
      const tabRect = activeTab.getBoundingClientRect();
      if (!listRect.width) return;

      const offsetX = tabRect.left - listRect.left;
      const scaleX = tabRect.width / listRect.width;
      indicator.style.transform = `translateX(${offsetX}px) scaleX(${scaleX})`;
    }

    function selectRole(targetTab) {
      const key = targetTab.dataset.role;
      const data = ROLES_DATA[key];
      if (!data) return;

      tabs.forEach((tab) => {
        const isActive = tab === targetTab;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
      });

      updateIndicator(targetTab);
      panel.setAttribute('aria-labelledby', targetTab.id);

      const applyRoleContent = () => {
        if (headingEl) headingEl.textContent = data.heading;
        if (descEl) descEl.textContent = data.description;
        if (ctaLabelEl) ctaLabelEl.textContent = data.ctaLabel;
        if (ctaEl) ctaEl.setAttribute('data-prefill-role', data.roleValue);
        if (listEl) {
          listEl.innerHTML = '';
          data.artifacts.forEach((itemText) => {
            const li = document.createElement('li');
            li.textContent = itemText;
            listEl.appendChild(li);
          });
        }
      };

      if (prefersReducedMotion.matches) {
        applyRoleContent();
        return;
      }

      panel.classList.add('is-switching');
      window.setTimeout(() => {
        applyRoleContent();
        panel.classList.remove('is-switching');
      }, 90);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => selectRole(tab));
    });

    bindTablistKeyboard(tabs, selectRole);

    const initialActive = tabs.find((t) => t.classList.contains('is-active')) || tabs[0];
    updateIndicator(initialActive);

    window.addEventListener('resize', () => {
      const currentActive = tabs.find((t) => t.classList.contains('is-active')) || tabs[0];
      updateIndicator(currentActive);
    });
  }

  /* ========================================================================
     5. Form Context Prefill from Roles & Concepts CTAs
     ======================================================================== */
  function initPrefillLinks() {
    const form = document.getElementById('demo-form');
    if (!form) return;

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-prefill-role], [data-prefill-space]');
      if (!trigger) return;

      const roleValue = trigger.getAttribute('data-prefill-role');
      const spaceValue = trigger.getAttribute('data-prefill-space');

      if (roleValue) {
        const roleInput = form.querySelector(`input[name="role"][value="${roleValue}"]`);
        if (roleInput) roleInput.checked = true;
      }

      if (spaceValue) {
        const spaceInput = form.querySelector(`input[name="space"][value="${spaceValue}"]`);
        if (spaceInput) spaceInput.checked = true;
      }
    });
  }

  /* ========================================================================
     6. Micro-Parallax for Concepts (Desktop pointer: fine only)
     ======================================================================== */
  function initConceptParallax() {
    const isDesktopFine = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
    if (!isDesktopFine.matches || prefersReducedMotion.matches) return;

    const section = document.getElementById('concepts');
    const mediaBlocks = Array.from(document.querySelectorAll('#concepts [data-parallax]'));
    if (!section || !mediaBlocks.length || !('IntersectionObserver' in window)) return;

    let isVisible = false;
    let rafId = null;

    function updateParallax() {
      rafId = null;
      if (!isVisible) return;

      const vh = window.innerHeight || 900;
      mediaBlocks.forEach((block) => {
        const img = block.querySelector('img');
        if (!img) return;
        const rect = block.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        const shiftY = clamped * -14;
        img.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(1.04)`;
      });
    }

    function onScroll() {
      if (!isVisible || rafId !== null) return;
      rafId = window.requestAnimationFrame(updateParallax);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            updateParallax();
            window.addEventListener('scroll', onScroll, { passive: true });
          } else {
            window.removeEventListener('scroll', onScroll);
            if (rafId !== null) {
              window.cancelAnimationFrame(rafId);
              rafId = null;
            }
          }
        });
      },
      { threshold: 0 }
    );

    observer.observe(section);
  }

  /* ========================================================================
     7. FAQ Accordion
     ======================================================================== */
  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll('.faq-trigger'));
    if (!triggers.length) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        trigger.setAttribute('aria-expanded', String(!isExpanded));
        panel.classList.toggle('is-open', !isExpanded);
      });
    });
  }

  /* ========================================================================
     8. Mobile Navigation Drawer (Focus Trap & Escape)
     ======================================================================== */
  function initMobileDrawer() {
    const toggleBtn = document.getElementById('menu-toggle');
    const closeBtn = document.getElementById('drawer-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');

    if (!toggleBtn || !closeBtn || !drawer || !backdrop) return;

    const drawerLinks = Array.from(drawer.querySelectorAll('a, button'));
    let closeTimer = null;

    function getFocusableElements() {
      return drawerLinks.filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);
    }

    function openDrawer() {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      drawer.hidden = false;
      backdrop.hidden = false;
      document.body.classList.add('drawer-open');
      toggleBtn.setAttribute('aria-expanded', 'true');

      window.requestAnimationFrame(() => {
        drawer.classList.add('is-open');
        backdrop.classList.add('is-visible');
        closeBtn.focus();
      });
    }

    function closeDrawer(restoreFocus = true) {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-visible');
      document.body.classList.remove('drawer-open');
      toggleBtn.setAttribute('aria-expanded', 'false');

      const delay = prefersReducedMotion.matches ? 0 : 320;
      closeTimer = window.setTimeout(() => {
        drawer.hidden = true;
        backdrop.hidden = true;
        if (restoreFocus) {
          toggleBtn.focus();
        }
      }, delay);
    }

    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    closeBtn.addEventListener('click', () => closeDrawer());
    backdrop.addEventListener('click', () => closeDrawer());

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });

    document.addEventListener('keydown', (event) => {
      if (drawer.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = getFocusableElements();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ========================================================================
     9. Demo Form Validation & Test Submission State
     ======================================================================== */
  function initDemoForm() {
    const form = document.getElementById('demo-form');
    const successPanel = document.getElementById('form-success-panel');
    const summaryEl = document.getElementById('success-summary');
    const resetBtn = document.getElementById('reset-form-btn');
    const submitBtn = document.getElementById('submit-btn');

    if (!form || !successPanel || !submitBtn) return;

    const nameInput = document.getElementById('input-name');
    const contactInput = document.getElementById('input-contact');
    const consentInput = document.getElementById('input-consent');
    const nameError = document.getElementById('error-name');
    const contactError = document.getElementById('error-contact');
    const consentError = document.getElementById('error-consent');

    const btnLabel = submitBtn.querySelector('.btn-label');
    const btnLoading = submitBtn.querySelector('.btn-loading-text');

    function isValidContact(value) {
      const trimmed = value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      const digitsOnly = trimmed.replace(/\D/g, '');
      return emailPattern.test(trimmed) || digitsOnly.length >= 7;
    }

    function setFieldError(input, errorEl, message) {
      if (!input || !errorEl) return;
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
      } else {
        input.removeAttribute('aria-invalid');
        errorEl.textContent = '';
      }
    }

    function validateForm() {
      let firstInvalid = null;

      const nameVal = nameInput.value.trim();
      if (nameVal.length < 2) {
        setFieldError(nameInput, nameError, 'Укажите имя (минимум 2 символа).');
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, nameError, '');
      }

      const contactVal = contactInput.value.trim();
      if (!contactVal) {
        setFieldError(contactInput, contactError, 'Укажите email или номер телефона для связи.');
        firstInvalid = firstInvalid || contactInput;
      } else if (!isValidContact(contactVal)) {
        setFieldError(contactInput, contactError, 'Введите корректный email или телефон (от 7 цифр).');
        firstInvalid = firstInvalid || contactInput;
      } else {
        setFieldError(contactInput, contactError, '');
      }

      if (!consentInput.checked) {
        setFieldError(consentInput, consentError, 'Подтвердите ознакомление с демонстрационным режимом формы.');
        firstInvalid = firstInvalid || consentInput;
      } else {
        setFieldError(consentInput, consentError, '');
      }

      return firstInvalid;
    }

    // Clear field error on input
    [nameInput, contactInput].forEach((input) => {
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateForm();
        }
      });
    });

    consentInput.addEventListener('change', () => {
      if (consentInput.getAttribute('aria-invalid') === 'true') {
        validateForm();
      }
    });

    function setLoadingState(isLoading) {
      submitBtn.disabled = isLoading;
      if (btnLabel) btnLabel.hidden = isLoading;
      if (btnLoading) btnLoading.hidden = !isLoading;
    }

    function renderSuccessSummary(role, space, name, contact) {
      if (!summaryEl) return;
      summaryEl.innerHTML = '';

      const rows = [
        ['Роль', role],
        ['Пространство', space],
        ['Имя', name],
        ['Контакт', contact]
      ];

      rows.forEach(([label, val]) => {
        const row = document.createElement('div');
        row.className = 'success-summary-row';
        const dt = document.createElement('dt');
        dt.textContent = `${label}:`;
        const dd = document.createElement('dd');
        dd.textContent = val;
        row.appendChild(dt);
        row.appendChild(dd);
        summaryEl.appendChild(row);
      });
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const firstInvalid = validateForm();
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const selectedRole = form.querySelector('input[name="role"]:checked')?.value || 'Владелец недвижимости';
      const selectedSpace = form.querySelector('input[name="space"]:checked')?.value || 'Городская квартира';
      const nameVal = nameInput.value.trim();
      const contactVal = contactInput.value.trim();

      setLoadingState(true);
      const delay = prefersReducedMotion.matches ? 0 : 320;

      window.setTimeout(() => {
        setLoadingState(false);
        renderSuccessSummary(selectedRole, selectedSpace, nameVal, contactVal);
        form.hidden = true;
        successPanel.hidden = false;
        successPanel.focus();
      }, delay);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        setFieldError(nameInput, nameError, '');
        setFieldError(contactInput, contactError, '');
        setFieldError(consentInput, consentError, '');
        successPanel.hidden = true;
        form.hidden = false;
        nameInput.focus();
      });
    }
  }

  /* ========================================================================
     Initialize All Modules
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initScenarios();
    initRoles();
    initPrefillLinks();
    initConceptParallax();
    initFaqAccordion();
    initMobileDrawer();
    initDemoForm();
  });
})();
