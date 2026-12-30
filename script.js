/* ==========================================================================
   Линия — студия дизайна интерьера, Минск (демо)
   Все тексты, названия проектов, цены и описания фотографий собраны в одном списке DATA ниже.
   ========================================================================== */

(() => {
  'use strict';

  const DATA = {
    meta: {
      lang: 'ru',
      title: 'Линия — студия дизайна интерьера в Минске',
      description:
        '«Линия» — демо-студия дизайна интерьера в Минске. Проектируем квартиры, дома и кухни: планировка, дизайн-проект, комплектация и авторский надзор.',
      themeColor: '#F4EFE4'
    },

    skipLink: {
      label: 'Перейти к содержанию',
      target: 'main'
    },

    header: {
      brand: 'Линия',
      descriptor: 'студия интерьера',
      city: 'Минск',
      homeLabel: 'Линия — в начало страницы',
      navLabel: 'Разделы страницы',
      nav: [
        { label: 'Проекты', href: '#projects' },
        { label: 'До и после', href: '#before-after' },
        { label: 'Как мы работаем', href: '#process' },
        { label: 'Стоимость', href: '#pricing' },
        { label: 'Контакты', href: '#contact' }
      ]
    },

    hero: {
      kicker: 'Дизайн интерьера для повседневной жизни',
      title: 'Интерьеры, в которых удобно жить',
      lead: 'Проектируем квартиры и дома, в которых всё на своём месте.',
      cta: { label: 'Обсудить проект', href: '#contact' },
      secondary: { label: 'Смотреть проекты', href: '#projects' },
      image: {
        src: 'assets/photos/hero.webp',
        width: 1000,
        height: 1250,
        alt: 'Гостиная с тёмно-зелёным диваном, торшером, растениями и журнальными столиками'
      }
    },

    projects: {
      id: 'projects',
      title: 'Проекты',
      intro:
        'Шесть историй о том, как планировка, свет и материалы делают повседневную жизнь проще.',
      filterLabel: 'Фильтр проектов по типу пространства',
      filters: [
        { id: 'all', label: 'Все' },
        { id: 'apartment', label: 'Квартиры' },
        { id: 'house', label: 'Дома' },
        { id: 'kitchen', label: 'Кухни' }
      ],
      filterStatus: 'Показано проектов: {shown} из {total}',
      items: [
        {
          id: 'quiet-light',
          title: 'Тихий свет',
          area: '64 м²',
          style: 'современная классика',
          category: 'apartment',
          image: {
            src: 'assets/photos/project-quiet-light.webp',
            width: 880,
            height: 660,
            alt: 'Светлая гостиная с бежевым диваном, подушками, растением и белым комодом'
          }
        },
        {
          id: 'forest-house',
          title: 'Дом среди сосен',
          area: '156 м²',
          style: 'скандинавский стиль',
          category: 'house',
          image: {
            src: 'assets/photos/project-forest-house.webp',
            width: 880,
            height: 660,
            alt: 'Светлая гостиная-столовая в скандинавском стиле с большими окнами и деревянным полом'
          }
        },
        {
          id: 'open-space',
          title: 'Простор на двоих',
          area: '48 м²',
          style: 'минимализм',
          category: 'apartment',
          image: {
            src: 'assets/photos/project-open-space.webp',
            width: 880,
            height: 660,
            alt: 'Минималистичная гостиная с белым диваном, деревянной консолью и комнатным растением'
          }
        },
        {
          id: 'island',
          title: 'Остров',
          area: '28 м²',
          style: 'современный стиль',
          category: 'kitchen',
          image: {
            src: 'assets/photos/project-island.webp',
            width: 880,
            height: 660,
            alt: 'Современная кухня с бирюзовым островом, тёмными шкафами и подвесными светильниками'
          }
        },
        {
          id: 'horizon-house',
          title: 'Линия горизонта',
          area: '172 м²',
          style: 'современный стиль',
          category: 'house',
          image: {
            src: 'assets/photos/project-horizon-house.webp',
            width: 880,
            height: 660,
            alt: 'Просторная гостиная с панорамными окнами, большим серым диваном и видом на город'
          }
        },
        {
          id: 'olive-kitchen',
          title: 'Оливковая кухня',
          area: '24 м²',
          style: 'тёплая эклектика',
          category: 'kitchen',
          image: {
            src: 'assets/photos/project-olive-kitchen.webp',
            width: 880,
            height: 660,
            alt: 'Кухня в винтажном стиле со светло-зелёными шкафами, островом и плиточным полом'
          }
        }
      ]
    },

    beforeAfter: {
      id: 'before-after',
      title: 'До и после',
      intro:
        'Квартира 54 м² в Минске: объединили кухню с гостиной, добавили гардеробную и много света.',
      items: [
        {
          label: 'До',
          image: {
            src: 'assets/photos/before.webp',
            width: 1200,
            height: 900,
            alt: 'Комната до ремонта: стены со следами старой отделки, стремянка, стол и строительные материалы'
          }
        },
        {
          label: 'После',
          image: {
            src: 'assets/photos/after.webp',
            width: 1200,
            height: 900,
            alt: 'Светлая гостиная после ремонта: диван, журнальный столик, торшер, растения и большое окно'
          }
        }
      ]
    },

    process: {
      id: 'process',
      title: 'Как мы работаем',
      intro: 'Четыре понятных этапа, которые превращают идею в готовый интерьер.',
      steps: [
        {
          number: '01',
          title: 'Знакомство',
          text: 'Обсуждаем задачи, привычки и бюджет. Приезжаем на замер или встречаемся онлайн.'
        },
        {
          number: '02',
          title: 'Планировка',
          text: 'Предлагаем два-три варианта расстановки мебели и вместе выбираем лучший.'
        },
        {
          number: '03',
          title: 'Дизайн-проект',
          text: 'Собираем свет, материалы и мебель в единый образ, готовим визуализации и чертежи.'
        },
        {
          number: '04',
          title: 'Реализация',
          text: 'Помогаем с закупками, проверяем работы на объекте и остаёмся на связи до переезда.'
        }
      ]
    },

    pricing: {
      id: 'pricing',
      title: 'Стоимость',
      intro:
        'Точную смету считаем после знакомства с объектом. Эти цены — ориентир, чтобы выбрать формат работы.',
      note: 'Цены ориентировочные: стоимость зависит от площади, состояния объекта и объёма работ.',
      featuredLabel: 'Чаще всего выбирают',
      ctaLabel: 'Обсудить проект',
      packages: [
        {
          id: 'consultation',
          name: 'Консультация',
          price: 'от 250 BYN',
          summary: '60–90 минут в студии или онлайн, чтобы понять, с чего начать.',
          features: [
            'Разбор планировки и сценариев жизни',
            'Рекомендации по свету и отделке',
            'План первых шагов без лишних затрат'
          ],
          featured: false
        },
        {
          id: 'design',
          name: 'Дизайн-проект',
          price: 'от 3 200 BYN',
          summary: 'Полный комплект решений, по которому можно вести ремонт.',
          features: [
            'Два-три варианта планировки',
            'Визуализации основных помещений',
            'Рабочие чертежи и ведомость материалов'
          ],
          featured: true
        },
        {
          id: 'supervision',
          name: 'Проект с авторским надзором',
          price: 'от 5 600 BYN',
          summary: 'Дизайн-проект, комплектация и контроль работ на объекте.',
          features: [
            'Всё, что входит в «Дизайн-проект»',
            'Подбор мебели, света и декора',
            'Авторский надзор до переезда'
          ],
          featured: false
        }
      ]
    },

    contact: {
      id: 'contact',
      eyebrow: 'Контакты',
      title: 'Обсудим ваш проект',
      intro:
        'Расскажите о пространстве и задачах. Вернёмся с вопросами и предложим удобный формат встречи.',
      studio: 'Студия «Линия»',
      details: [
        { term: 'Адрес', value: 'Минск, ул. Примерная, 12' },
        { term: 'Почта', value: 'hello@liniya.example' },
        { term: 'Телефон', value: '+375 (29) 000-00-00' },
        { term: 'Часы работы', value: 'Пн–Пт, 10:00–19:00' }
      ],
      responseNote: 'Отвечаем в течение рабочего дня.',
      form: {
        title: 'Оставить заявку',
        ariaLabel: 'Форма заявки в студию «Линия»',
        fields: {
          name: {
            label: 'Как вас зовут',
            placeholder: 'Имя',
            autocomplete: 'name'
          },
          contact: {
            label: 'Телефон или почта',
            placeholder: 'Куда ответить'
          },
          package: {
            label: 'Что вас интересует',
            placeholder: 'Помогите выбрать формат'
          },
          message: {
            label: 'Расскажите о проекте',
            placeholder: 'Площадь, город, сроки и что хочется изменить'
          }
        },
        submitLabel: 'Отправить заявку',
        demoNote: 'Демо-форма: данные никуда не отправляются',
        successMessage: 'Спасибо! Это демо-форма: данные никуда не отправлены.',
        errorMessage: 'Проверьте, пожалуйста, имя и контакт для связи.'
      }
    },

    footer: {
      brand: 'Линия',
      descriptor: 'студия интерьера, Минск',
      disclaimer: 'Демо-страница: проекты, цены и контакты вымышлены'
    }
  };

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createImage(image, className, options = {}) {
    const img = createEl('img', `media${className ? ` ${className}` : ''}`);
    img.src = image.src;
    img.alt = image.alt;
    img.width = image.width;
    img.height = image.height;
    img.decoding = 'async';
    if (options.lazy) {
      img.loading = 'lazy';
    } else {
      img.loading = 'eager';
      img.setAttribute('fetchpriority', 'high');
    }
    return img;
  }

  function createBrandMark() {
    const mark = createEl('span', 'brand__mark');
    mark.setAttribute('aria-hidden', 'true');
    return mark;
  }

  function createArrow() {
    const arrow = createEl('span', 'btn__arrow');
    arrow.setAttribute('aria-hidden', 'true');
    return arrow;
  }

  function applyMeta() {
    document.documentElement.lang = DATA.meta.lang;
    document.title = DATA.meta.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', DATA.meta.description);

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', DATA.meta.themeColor);
  }

  function renderHeader() {
    const header = createEl('header', 'topbar');
    header.id = 'top';

    const inner = createEl('div', 'container topbar__inner');

    const brand = createEl('a', 'brand');
    brand.href = '#top';
    brand.setAttribute('aria-label', DATA.header.homeLabel);
    brand.append(
      createBrandMark(),
      createEl('span', 'brand__name', DATA.header.brand),
      createEl('span', 'brand__descriptor', DATA.header.descriptor)
    );

    const nav = createEl('nav', 'nav');
    nav.setAttribute('aria-label', DATA.header.navLabel);
    DATA.header.nav.forEach((link) => {
      const item = createEl('a', 'nav__link', link.label);
      item.href = link.href;
      nav.appendChild(item);
    });

    const city = createEl('span', 'topbar__city', DATA.header.city);
    inner.append(brand, nav, city);
    header.appendChild(inner);
    return header;
  }

  function renderHero() {
    const section = createEl('section', 'hero');
    section.setAttribute('aria-labelledby', 'hero-title');

    const inner = createEl('div', 'container hero__inner');
    const copy = createEl('div', 'hero__copy');

    const kicker = createEl('p', 'kicker hero__kicker', DATA.hero.kicker);

    const title = createEl('h1', 'hero__title', DATA.hero.title);
    title.id = 'hero-title';

    const lead = createEl('p', 'hero__lead', DATA.hero.lead);

    const actions = createEl('div', 'hero__actions');
    const cta = createEl('a', 'btn');
    cta.href = DATA.hero.cta.href;
    cta.append(createEl('span', '', DATA.hero.cta.label), createArrow());

    const secondary = createEl('a', 'text-link', DATA.hero.secondary.label);
    secondary.href = DATA.hero.secondary.href;

    actions.append(cta, secondary);
    copy.append(kicker, title, lead, actions);

    const visual = createEl('div', 'hero__visual');
    visual.appendChild(createImage(DATA.hero.image, 'hero__image'));

    inner.append(copy, visual);
    section.appendChild(inner);
    return section;
  }

  function renderProjects() {
    const section = createEl('section', 'section projects');
    section.id = DATA.projects.id;
    section.setAttribute('aria-labelledby', 'projects-title');

    const inner = createEl('div', 'container');

    const head = createEl('div', 'section-head');
    const title = createEl('h2', 'section-title', DATA.projects.title);
    title.id = 'projects-title';
    head.append(title, createEl('p', 'section-intro', DATA.projects.intro));

    const toolbar = createEl('div', 'projects__toolbar');
    const filters = createEl('div', 'filters');
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', DATA.projects.filterLabel);

    DATA.projects.filters.forEach((filter) => {
      const button = createEl('button', 'filters__btn', filter.label);
      button.type = 'button';
      button.dataset.filter = filter.id;
      button.setAttribute('aria-pressed', String(filter.id === 'all'));
      filters.appendChild(button);
    });

    const status = createEl('p', 'sr-only');
    status.id = 'filter-status';
    status.setAttribute('aria-live', 'polite');
    toolbar.append(filters, status);

    const grid = createEl('ul', 'projects__grid');
    grid.id = 'projects-grid';

    DATA.projects.items.forEach((project) => {
      const card = createEl('li', 'project-card');
      card.dataset.category = project.category;
      card.dataset.project = project.id;

      const article = createEl('article', 'project-card__inner');
      article.appendChild(createImage(project.image, 'project-card__image', { lazy: true }));

      const body = createEl('div', 'project-card__body');
      const cardTitle = createEl('h3', 'project-card__title', project.title);
      const meta = createEl('p', 'project-card__meta');
      meta.append(
        createEl('span', 'project-card__area', project.area),
        createEl('span', 'project-card__style', project.style)
      );
      body.append(cardTitle, meta);
      article.appendChild(body);
      card.appendChild(article);
      grid.appendChild(card);
    });

    inner.append(head, toolbar, grid);
    section.appendChild(inner);
    return section;
  }

  function renderBeforeAfter() {
    const section = createEl('section', 'section section--dark before-after');
    section.id = DATA.beforeAfter.id;
    section.setAttribute('aria-labelledby', 'before-after-title');

    const inner = createEl('div', 'container');

    const head = createEl('div', 'section-head section-head--dark');
    const title = createEl('h2', 'section-title', DATA.beforeAfter.title);
    title.id = 'before-after-title';
    head.append(title, createEl('p', 'section-intro', DATA.beforeAfter.intro));

    const pair = createEl('div', 'ba__pair');
    DATA.beforeAfter.items.forEach((item) => {
      const figure = createEl('figure', 'ba__item');
      figure.appendChild(createImage(item.image, 'ba__image', { lazy: true }));
      const caption = createEl('figcaption', 'ba__label', item.label);
      figure.appendChild(caption);
      pair.appendChild(figure);
    });

    inner.append(head, pair);
    section.appendChild(inner);
    return section;
  }

  function renderProcess() {
    const section = createEl('section', 'section process');
    section.id = DATA.process.id;
    section.setAttribute('aria-labelledby', 'process-title');

    const inner = createEl('div', 'container');

    const head = createEl('div', 'section-head');
    const title = createEl('h2', 'section-title', DATA.process.title);
    title.id = 'process-title';
    head.append(title, createEl('p', 'section-intro', DATA.process.intro));

    const list = createEl('ol', 'steps');
    DATA.process.steps.forEach((step) => {
      const item = createEl('li', 'step');
      const number = createEl('span', 'step__number', step.number);
      number.setAttribute('aria-hidden', 'true');

      const body = createEl('div', 'step__body');
      body.append(
        createEl('h3', 'step__title', step.title),
        createEl('p', 'step__text', step.text)
      );

      item.append(number, body);
      list.appendChild(item);
    });

    inner.append(head, list);
    section.appendChild(inner);
    return section;
  }

  function renderPricing() {
    const section = createEl('section', 'section section--tint pricing');
    section.id = DATA.pricing.id;
    section.setAttribute('aria-labelledby', 'pricing-title');

    const inner = createEl('div', 'container');

    const head = createEl('div', 'section-head');
    const title = createEl('h2', 'section-title', DATA.pricing.title);
    title.id = 'pricing-title';
    head.append(title, createEl('p', 'section-intro', DATA.pricing.intro));

    const grid = createEl('ul', 'pricing__grid');
    DATA.pricing.packages.forEach((pkg) => {
      const card = createEl('li', `price-card${pkg.featured ? ' price-card--featured' : ''}`);

      if (pkg.featured) {
        card.appendChild(createEl('p', 'price-card__tag', DATA.pricing.featuredLabel));
      }

      const name = createEl('h3', 'price-card__name', pkg.name);
      const price = createEl('p', 'price-card__price', pkg.price);
      const summary = createEl('p', 'price-card__summary', pkg.summary);

      const features = createEl('ul', 'price-card__features');
      pkg.features.forEach((feature) => {
        features.appendChild(createEl('li', 'price-card__feature', feature));
      });

      const button = createEl('button', `btn price-card__cta${pkg.featured ? ' btn--light' : ' btn--outline'}`, DATA.pricing.ctaLabel);
      button.type = 'button';
      button.dataset.package = pkg.id;
      button.setAttribute('aria-label', `${DATA.pricing.ctaLabel}: ${pkg.name}`);

      card.append(name, price, summary, features, button);
      grid.appendChild(card);
    });

    const note = createEl('p', 'pricing__note', DATA.pricing.note);
    inner.append(head, grid, note);
    section.appendChild(inner);
    return section;
  }

  function createField(labelText, control, className) {
    const field = createEl('div', `field${className ? ` ${className}` : ''}`);
    const id = control.id;
    const label = createEl('label', 'field__label', labelText);
    label.htmlFor = id;
    field.append(label, control);
    return field;
  }

  function renderContact() {
    const section = createEl('section', 'section contact');
    section.id = DATA.contact.id;
    section.setAttribute('aria-labelledby', 'contact-title');

    const inner = createEl('div', 'container contact__grid');

    const info = createEl('div', 'contact__info');
    const eyebrow = createEl('p', 'kicker', DATA.contact.eyebrow);
    const title = createEl('h2', 'section-title', DATA.contact.title);
    title.id = 'contact-title';
    const intro = createEl('p', 'contact__intro', DATA.contact.intro);

    const details = createEl('div', 'contact__details');
    details.appendChild(createEl('p', 'contact__studio', DATA.contact.studio));

    const list = createEl('dl', 'contact-list');
    DATA.contact.details.forEach((detail) => {
      const row = createEl('div', 'contact-list__row');
      row.append(
        createEl('dt', 'contact-list__term', detail.term),
        createEl('dd', 'contact-list__value', detail.value)
      );
      list.appendChild(row);
    });

    details.append(list, createEl('p', 'contact__response', DATA.contact.responseNote));
    info.append(eyebrow, title, intro, details);

    const formCard = createEl('div', 'form-card');
    const form = createEl('form', 'form');
    form.id = 'request-form';
    form.noValidate = true;
    form.setAttribute('aria-label', DATA.contact.form.ariaLabel);

    form.appendChild(createEl('h3', 'form__title', DATA.contact.form.title));

    const fieldsGrid = createEl('div', 'form__grid');
    const fields = DATA.contact.form.fields;

    const nameInput = createEl('input', 'field__control');
    nameInput.id = 'field-name';
    nameInput.name = 'name';
    nameInput.type = 'text';
    nameInput.placeholder = fields.name.placeholder;
    nameInput.autocomplete = fields.name.autocomplete;
    nameInput.required = true;
    nameInput.maxLength = 80;
    nameInput.setAttribute('aria-describedby', 'form-note');

    const contactInput = createEl('input', 'field__control');
    contactInput.id = 'field-contact';
    contactInput.name = 'contact';
    contactInput.type = 'text';
    contactInput.placeholder = fields.contact.placeholder;
    contactInput.required = true;
    contactInput.maxLength = 120;
    contactInput.setAttribute('aria-describedby', 'form-note');

    const selectWrap = createEl('div', 'select-wrap');
    const packageSelect = createEl('select', 'field__control field__select');
    packageSelect.id = 'field-package';
    packageSelect.name = 'package';
    const placeholderOption = createEl('option', '', fields.package.placeholder);
    placeholderOption.value = '';
    packageSelect.appendChild(placeholderOption);
    DATA.pricing.packages.forEach((pkg) => {
      const option = createEl('option', '', pkg.name);
      option.value = pkg.id;
      packageSelect.appendChild(option);
    });
    selectWrap.appendChild(packageSelect);

    const messageInput = createEl('textarea', 'field__control field__textarea');
    messageInput.id = 'field-message';
    messageInput.name = 'message';
    messageInput.rows = 4;
    messageInput.placeholder = fields.message.placeholder;
    messageInput.maxLength = 1200;

    fieldsGrid.append(
      createField(fields.name.label, nameInput),
      createField(fields.contact.label, contactInput),
      createField(fields.package.label, selectWrap, 'field--full'),
      createField(fields.message.label, messageInput, 'field--full')
    );

    const submit = createEl('button', 'btn form__submit');
    submit.type = 'submit';
    submit.append(createEl('span', '', DATA.contact.form.submitLabel), createArrow());

    const note = createEl('p', 'form__note', DATA.contact.form.demoNote);
    note.id = 'form-note';

    const status = createEl('p', 'form__status');
    status.id = 'form-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');

    form.append(fieldsGrid, submit, note, status);
    formCard.appendChild(form);
    inner.append(info, formCard);
    section.appendChild(inner);
    return section;
  }

  function renderFooter() {
    const footer = createEl('footer', 'footer');
    const inner = createEl('div', 'container footer__inner');

    const brand = createEl('div', 'footer__brand');
    brand.append(
      createBrandMark(),
      createEl('span', 'footer__name', DATA.footer.brand),
      createEl('span', 'footer__descriptor', DATA.footer.descriptor)
    );

    const disclaimer = createEl('p', 'footer__disclaimer', DATA.footer.disclaimer);
    inner.append(brand, disclaimer);
    footer.appendChild(inner);
    return footer;
  }

  function setupFilters() {
    const buttons = Array.from(document.querySelectorAll('.filters__btn'));
    const cards = Array.from(document.querySelectorAll('.project-card'));
    const status = document.getElementById('filter-status');

    function applyFilter(filterId) {
      let shown = 0;

      buttons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.filter === filterId));
      });

      cards.forEach((card) => {
        const visible = filterId === 'all' || card.dataset.category === filterId;
        card.hidden = !visible;
        if (visible) shown += 1;
      });

      if (status) {
        status.textContent = DATA.projects.filterStatus
          .replace('{shown}', String(shown))
          .replace('{total}', String(cards.length));
      }
    }

    buttons.forEach((button) => {
      button.addEventListener('click', () => applyFilter(button.dataset.filter));
    });

    applyFilter('all');
  }

  function setupPricing() {
    const select = document.getElementById('field-package');
    const contactSection = document.getElementById(DATA.contact.id);

    document.querySelectorAll('.price-card__cta').forEach((button) => {
      button.addEventListener('click', () => {
        if (select && button.dataset.package) select.value = button.dataset.package;
        if (contactSection) {
          contactSection.scrollIntoView({
            behavior: REDUCED_MOTION ? 'auto' : 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  function setupForm() {
    const form = document.getElementById('request-form');
    if (!form) return;

    const status = document.getElementById('form-status');
    const successText = DATA.contact.form.successMessage;
    const errorText = DATA.contact.form.errorMessage;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        if (status) {
          status.textContent = errorText;
          status.classList.add('form__status--error');
        }
        form.reportValidity();
        return;
      }

      if (status) {
        status.textContent = successText;
        status.classList.remove('form__status--error');
      }
      form.reset();
    });

    form.addEventListener('input', () => {
      if (status && status.textContent) {
        status.textContent = '';
        status.classList.remove('form__status--error');
      }
    });
  }

  function render() {
    const app = document.getElementById('app');
    if (!app) return;

    applyMeta();

    const skip = createEl('a', 'skip-link', DATA.skipLink.label);
    skip.href = `#${DATA.skipLink.target}`;

    const main = createEl('main');
    main.id = DATA.skipLink.target;
    main.tabIndex = -1;
    main.append(
      renderHero(),
      renderProjects(),
      renderBeforeAfter(),
      renderProcess(),
      renderPricing(),
      renderContact()
    );

    const fragment = document.createDocumentFragment();
    fragment.append(skip, renderHeader(), main, renderFooter());
    app.replaceChildren(fragment);

    setupFilters();
    setupPricing();
    setupForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
