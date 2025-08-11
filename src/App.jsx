export default function Site() {
  const year = new Date().getFullYear();
  return (
    <div className=\"min-h-screen bg-gray-50 text-gray-900\">
      {/* Top bar */}
      <div className=\"bg-black text-white text-xs\">
        <div className=\"mx-auto max-w-6xl px-4 py-2 flex items-center justify-between gap-4\">
          <div className=\"flex items-center gap-4\">
            <span>+7 843 345 00 00</span>
            <a href=\"mailto:info@turatalk.kz\" className=\"underline\">info@turatalk.kz</a>
          </div>
          <div className=\"flex items-center gap-2\">
            <button className=\"px-2 py-1 rounded hover:bg-white/10\">RU</button>
            <button className=\"px-2 py-1 rounded hover:bg-white/10\">KZ</button>
            <button className=\"px-2 py-1 rounded hover:bg-white/10\">EN</button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className=\"sticky top-0 z-50 bg-white/80 backdrop-blur border-b\">
        <div className=\"mx-auto max-w-6xl px-4 py-3 flex items-center justify-between\">
          <div className=\"flex items-center gap-2\">
            <div className=\"h-8 w-8 rounded-2xl bg-black\" />
            <span className=\"font-semibold tracking-tight\">TuraTalk</span>
          </div>
          <nav className=\"hidden md:flex items-center gap-6 text-sm\">
            <a href=\"#courses\" className=\"hover:underline\">Курсы</a>
            <a href=\"#teachers\" className=\"hover:underline\">Преподаватели</a>
            <a href=\"#test\" className=\"hover:underline\">Тест уровня</a>
            <a href=\"#for-teachers\" className=\"hover:underline\">Учителям</a>
            <a href=\"#about\" className=\"hover:underline\">О школе</a>
            <a href=\"#faq\" className=\"hover:underline\">FAQ</a>
            <a href=\"#contact\" className=\"hover:underline\">Контакты</a>
          </nav>
          <div className=\"flex items-center gap-2\">
            <a href=\"#auth\" className=\"text-sm hover:underline\">Вход</a>
            <a href=\"#cta\" className=\"inline-flex items-center rounded-xl border px-4 py-2 text-sm font-medium hover:bg-gray-100\">Регистрация</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id=\"hero\" className=\"relative overflow-hidden\">
        <div className=\"mx-auto max-w-6xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center\">
          <div>
            <div className=\"inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-white border\">
              <span>New 2025</span>
              <span className=\"text-gray-500\">№1 платформа для изучения казахского языка</span>
            </div>
            <h1 className=\"mt-4 text-4xl md:text-6xl font-extrabold leading-tight\">
              Изучи казахский — легко и современно с TuraTalk
            </h1>
            <p className=\"mt-5 text-lg text-gray-600\">
              Определим ваш уровень, подберём персональную программу и поможем уверенно говорить уже с первых недель.
            </p>
            <div className=\"mt-8 flex items-center gap-3\">
              <a id=\"cta\" href=\"#test\" className=\"rounded-2xl bg-black px-6 py-3 text-white font-medium shadow hover:shadow-md\">Попробовать бесплатно</a>
              <a href=\"#courses\" className=\"rounded-2xl px-6 py-3 font-medium border hover:bg-gray-100\">Каталог курсов</a>
            </div>
            <ul className=\"mt-6 text-sm text-gray-600 grid grid-cols-1 sm:grid-cols-2 gap-2\">
              <li>— Индивидуальный подход</li>
              <li>— Бесплатная консультация с экспертом</li>
              <li>— Сертификаты по обучению</li>
              <li>— Современная платформа</li>
            </ul>
          </div>
          <div className=\"relative\">
            <div className=\"aspect-video w-full rounded-2xl bg-white shadow-xl ring-1 ring-black/5 grid place-items-center\">
              <div className=\"text-center px-6\">
                <div className=\"text-sm uppercase tracking-wide text-gray-500\">Видео-презентация</div>
                <div className=\"mt-2 text-xl font-semibold\">Здесь будет превью платформы / баннер</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section id=\"advantages\" className=\"bg-white border-t\">
        <div className=\"mx-auto max-w-6xl px-4 py-16\">
          <h2 className=\"text-2xl md:text-3xl font-bold\">Почему TuraTalk</h2>
          <p className=\"mt-2 text-gray-600\">6–7 причин выбрать нас</p>
          <div className=\"mt-10 grid md:grid-cols-3 gap-6\">
            {[
              { title: \"Уроки 1:1 с преподавателем\", body: \"Индивидуальный подход и гибкий темп.\" },
              { title: \"Персональные рекомендации\", body: \"Алгоритмы и методисты подбирают оптимальный маршрут.\" },
              { title: \"Гибкий график\", body: \"Занимайтесь, когда удобно: утро, день или вечер.\" },
              { title: \"Современная платформа\", body: \"Интерактив, аудио/видео, тренажёры и словарь.\" },
              { title: \"Сертификаты\", body: \"Электронный сертификат после прохождения курса.\" },
              { title: \"Разговорные клубы\", body: \"Практика речи с наставником и группой.\" },
              { title: \"Словарь/тренажёр\", body: \"Учите слова и повторяйте по интервальным методикам.\" },
            ].map((f, i) => (
              <div key={i} className=\"rounded-2xl border bg-gray-50 p-6\">
                <div className=\"text-lg font-semibold\">{f.title}</div>
                <p className=\"mt-2 text-gray-600 text-sm\">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses & Pricing */}
      <section id=\"courses\" className=\"border-t bg-gray-50\">
        <div className=\"mx-auto max-w-6xl px-4 py-16\">
          <h2 className=\"text-2xl md:text-3xl font-bold\">Курсы и тарифы</h2>
          <p className=\"mt-2 text-gray-600\">Фильтры: уровень, формат, цель — добавим на этапе интеграции.</p>

          <div className=\"mt-10 grid md:grid-cols-3 gap-6\">
            {/* Базовый */}
            <div className=\"rounded-2xl border bg-white p-6 flex flex-col\">
              <div className=\"text-sm font-medium text-gray-500\">Самостоятельно</div>
              <div className=\"mt-2 text-xl font-bold\">Курс Базовый</div>
              <ul className=\"mt-4 space-y-2 text-sm text-gray-700\">
                {[
                  \"Входное тестирование — есть\",
                  \"Индивидуальные занятия — нет\",
                  \"Домашние задания — есть\",
                  \"Аудио/Видео уроки — есть\",
                  \"Итоговое тестирование — есть\",
                  \"Тренажёр-словарь — есть\",
                  \"Разговорные клубы — нет\",
                  \"Сертификат — есть\",
                  \"Корректировка произношения — нет\",
                ].map((t,i)=>(<li key={i}>• {t}</li>))}
              </ul>
              <div className=\"mt-6 text-sm text-gray-600\">
                <div>5 000 — одно</div>
                <div>8 занятий — 36 000 (4 500 одно)</div>
                <div>16 занятий — 68 800 (4 300 одно)</div>
                <div>32 занятия — 128 000 (4 000 одно)</div>
              </div>
              <a href=\"#test\" className=\"mt-6 rounded-xl bg-black px-4 py-2 text-white text-center font-medium\">Попробовать</a>
            </div>

            {/* Индивидуальный */}
            <div className=\"rounded-2xl border bg-white p-6 flex flex-col\">
              <div className=\"text-sm font-medium text-gray-500\">1:1</div>
              <div className=\"mt-2 text-xl font-bold\">Курс Индивидуальный</div>
              <ul className=\"mt-4 space-y-2 text-sm text-gray-700\">
                {[
                  \"Входное тестирование — есть\",
                  \"Индивидуальные занятия — есть\",
                  \"Домашние задания — есть\",
                  \"Аудио/Видео уроки — есть\",
                  \"Итоговое тестирование — есть\",
                  \"Тренажёр-словарь — есть\",
                  \"Разговорные клубы — есть\",
                  \"Сертификат — есть\",
                  \"Корректировка произношения — да\",
                ].map((t,i)=>(<li key={i}>• {t}</li>))}
              </ul>
              <div className=\"mt-6 text-sm text-gray-600\">
                <div>7 000 — одно занятие</div>
                <div>8 занятий — 52 000 (6 500 одно)</div>
                <div>16 занятий — 100 800 (6 300 одно)</div>
                <div>32 занятия — 192 000 (6 000 одно)</div>
              </div>
              <a href=\"#test\" className=\"mt-6 rounded-xl bg-black px-4 py-2 text-white text-center font-medium\">Записаться</a>
            </div>

            {/* Групповой */}
            <div className=\"rounded-2xl border bg-white p-6 flex flex-col\">
              <div className=\"text-sm font-medium text-gray-500\">Группа до 7</div>
              <div className=\"mt-2 text-xl font-bold\">Курс Групповой</div>
              <ul className=\"mt-4 space-y-2 text-sm text-gray-700\">
                {[
                  \"Входное тестирование — есть\",
                  \"Индивидуальные занятия — нет\",
                  \"Домашние задания — есть\",
                  \"Аудио/Видео уроки — есть\",
                  \"Итоговое тестирование — есть\",
                  \"Тренажёр-словарь — есть\",
                  \"Разговорные клубы — есть\",
                  \"Сертификат — есть\",
                  \"Групповое занятие до 7 человек — да\",
                  \"Корректировка произношения — нет\",
                ].map((t,i)=>(<li key={i}>• {t}</li>))}
              </ul>
              <div className=\"mt-6 text-sm text-gray-600\">
                <div>6 000 — одно занятие</div>
                <div>8 занятий — 44 000 (5 500 одно)</div>
                <div>16 занятий — 84 800 (5 300 одно)</div>
                <div>32 занятия — 160 000 (5 000 одно)</div>
              </div>
              <a href=\"#test\" className=\"mt-6 rounded-xl bg-black px-4 py-2 text-white text-center font-medium\">Выбрать</a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id=\"testimonials\" className=\"bg-white border-t\">
        <div className=\"mx-auto max-w-6xl px-4 py-16\">
          <h2 className=\"text-2xl md:text-3xl font-bold\">Отзывы</h2>
          <div className=\"mt-8 grid md:grid-cols-3 gap-6\">
            {[
              { name: \"Айгерим Т.\", text: \"Очень крутая и современная платформа! Всё чётко, быстро, удобно. Уроки проходят в кайф, ничего лишнего — только нужное. Особенно порадовал дизайн и навигация — всё интуитивно!\" },
              { name: \"Бахытжан М.\", text: \"Мне понравилось, что можно учиться в своём темпе. Прохожу курс \\\"Базовый\\" — в каждом уроке есть интерактивные задания, видео, практика!\" },
              { name: \"Дарья С.\", text: \"С первого дня удивила эргономика интерфейса. Ничего не мешает фокусироваться на уроке. И ещё — просто супер подборка упражнений по грамматике!\" },
              { name: \"Арман Е.\", text: \"Было приятно увидеть, как платформа развивается. Сейчас много новых функций — личный словарь, календарь, заметки. Очень удобно!\" },
              { name: \"Гульнар К.\", text: \"Прошла входной тест и сразу получила курс под мой уровень. Уроки насыщенные, много упражнений, в том числе с видео и аудио. Всё современно, мне очень нравится!\" },
            ].map((t, i) => (
              <div key={i} className=\"rounded-2xl border bg-gray-50 p-6\">
                <div className=\"text-sm text-gray-500\">{t.name}</div>
                <p className=\"mt-2 text-gray-800 text-sm\">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Test CTA */}
      <section id=\"test\" className=\"border-t bg-gray-50\">
        <div className=\"mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-8 items-center\">
          <div>
            <h2 className=\"text-2xl md:text-3xl font-bold\">Пройдите бесплатный тест</h2>
            <p className=\"mt-2 text-gray-600\">После регистрации тест запускается автоматически. Результат определит ваш стартовый уровень и предложит подходящий курс.</p>
            <a href=\"#auth\" className=\"mt-6 inline-flex rounded-2xl bg-black px-6 py-3 text-white font-medium\">Зарегистрироваться и пройти тест</a>
            <p className=\"mt-3 text-xs text-gray-500\">* Гостевой доступ на 14 дней</p>
          </div>
          <form className=\"rounded-2xl border bg-white p-6 grid gap-3\">
            <div className=\"text-sm font-medium\">Быстрая заявка на бесплатную консультацию</div>
            <input className=\"rounded-xl border px-4 py-3\" placeholder=\"Имя\" />
            <input className=\"rounded-xl border px-4 py-3\" placeholder=\"Телефон\" />
            <input className=\"rounded-xl border px-4 py-3\" placeholder=\"E-mail\" />
            <label className=\"flex items-center gap-2 text-xs text-gray-600\">
              <input type=\"checkbox\" className=\"rounded border\" />
              <span>Даю согласие на обработку персональных данных</span>
            </label>
            <button className=\"rounded-xl bg-black px-6 py-3 text-white font-medium\">Отправить</button>
          </form>
        </div>
      </section>

      {/* Teachers */}
      <section id=\"teachers\" className=\"bg-white border-t\">
        <div className=\"mx-auto max-w-6xl px-4 py-16\">
          <h2 className=\"text-2xl md:text-3xl font-bold\">Преподаватели</h2>
          <p className=\"mt-2 text-gray-600\">Галерея преподавателей с фото, описанием и видео-приветствием (опционально).</p>
          <div className=\"mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-6\">
            {[1,2,3,4,5,6].map((i)=> (
              <div key={i} className=\"rounded-2xl border bg-gray-50 overflow-hidden\">
                <div className=\"aspect-video bg-white grid place-items-center text-gray-400\">Фото/Vid</div>
                <div className=\"p-4\">
                  <div className=\"font-semibold\">Имя преподавателя</div>
                  <div className=\"text-sm text-gray-600 mt-1\">Краткое описание, специализация, уровни A1–C1.</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Teachers / Vacancies */}
      <section id=\"for-teachers\" className=\"border-t bg-gray-50\">
        <div className=\"mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-8 items-start\">
          <div>
            <h2 className=\"text-2xl md:text-3xl font-bold\">Учителям / Вакансии</h2>
            <p className=\"mt-2 text-gray-600\">Как в Skyeng: оформляем форму сотрудничества, чтобы преподаватели могли оставить заявку на работу на платформе.</p>
            <ul className=\"mt-4 text-sm text-gray-700 space-y-2\">
              <li>• Заполните анкету</li>
              <li>• Прикрепите резюме и ссылки</li>
              <li>• Приложите видео-пример урока</li>
              <li>• Дождитесь ответа методиста</li>
            </ul>
          </div>
          <form className=\"rounded-2xl border bg-white p-6 grid gap-3\">
            <div className=\"text-sm font-medium\">Форма отклика преподавателя</div>
            <input className=\"rounded-xl border px-4 py-3\" placeholder=\"ФИО\" />
            <input className=\"rounded-xl border px-4 py-3\" placeholder=\"E-mail\" />
            <input className=\"rounded-xl border px-4 py-3\" placeholder=\"Телефон\" />
            <input className=\"rounded-xl border px-4 py-3\" placeholder=\"Опыт (годы)\" />
            <input className=\"rounded-xl border px-4 py-3\" placeholder=\"Ссылка на резюме\" />
            <input className=\"rounded-xl border px-4 py-3\" placeholder=\"Ссылка на видео-пример\" />
            <button className=\"rounded-xl bg-black px-6 py-3 text-white font-medium\">Отправить заявку</button>
          </form>
        </div>
      </section>

      {/* About */}
      <section id=\"about\" className=\"bg-white border-t\">
        <div className=\"mx-auto max-w-6xl px-4 py-16\">
          <h2 className=\"text-2xl md:text-3xl font-bold\">О школе</h2>
          <div className=\"mt-6 grid md:grid-cols-2 gap-8\">
            <div>
              <h3 className=\"text-lg font-semibold\">Миссия</h3>
              <p className=\"mt-2 text-gray-700\">Создать доступную, эффективную и вдохновляющую цифровую среду для изучения казахского языка, объединяющую пользователей по всему миру и формирующую глубокую связь с казахской культурой и идентичностью через современные образовательные технологии.</p>
            </div>
            <div>
              <h3 className=\"text-lg font-semibold\">Ценности</h3>
              <ul className=\"mt-2 text-gray-700 space-y-2 text-sm\">
                <li>• Доступность для всех</li>
                <li>• Культурное наследие — через язык</li>
                <li>• Современные технологии во благо образования</li>
                <li>• Индивидуальный подход</li>
                <li>• Сообщество и диалог</li>
                <li>• Профессионализм и научная основа</li>
                <li>• Развитие и инновации</li>
              </ul>
            </div>
          </div>
          <div className=\"mt-8 text-sm text-gray-600\">Команда, лицензии, партнёры — будут добавлены позже (IQRA, KAZTEST и т.д.).</div>
        </div>
      </section>

      {/* FAQ */}
      <section id=\"faq\" className=\"border-t bg-gray-50\">
        <div className=\"mx-auto max-w-6xl px-4 py-16\">
          <h2 className=\"text-2xl md:text-3xl font-bold\">FAQ</h2>
          <div className=\"mt-8 grid md:grid-cols-2 gap-6\">
            {/* Обучение */}
            <div className=\"rounded-2xl border bg-white p-6\">
              <div className=\"text-lg font-semibold\">Обучение</div>
              <div className=\"mt-4 space-y-3\">
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Как проходит обучение на платформе TuraTalk?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">Онлайн: самостоятельно, индивидуально с преподавателем или в группе. Доступны разговорные клубы и практика в чате.</p>
                </details>
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Как определить мой уровень?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">После регистрации запуск входного тестирования. Результат подберёт курс.</p>
                </details>
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Что входит в курс?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">Теория, интерактивные задания, практика, тесты и онлайн-встречи (зависит от тарифа).</p>
                </details>
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Можно ли сменить преподавателя?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">Да, через Личный кабинет или по запросу в поддержку.</p>
                </details>
              </div>
            </div>

            {/* Оплата и подписка */}
            <div className=\"rounded-2xl border bg-white p-6\">
              <div className=\"text-lg font-semibold\">Оплата и подписка</div>
              <div className=\"mt-4 space-y-3\">
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Как оплатить курс?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">Банковская карта или Kaspi. Ссылки на оплату появляются после выбора тарифа.</p>
                </details>
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Есть ли пробный период?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">Да, гостевой доступ бесплатно 14 дней.</p>
                </details>
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Можно ли вернуть деньги?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">В течение 7 дней после оплаты, если пройдено не более 10% курса.</p>
                </details>
              </div>
            </div>

            {/* Технические вопросы */}
            <div className=\"rounded-2xl border bg-white p-6\">
              <div className=\"text-lg font-semibold\">Технические вопросы</div>
              <div className=\"mt-4 space-y-3\">
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Как войти в личный кабинет?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">Нажмите «Вход», введите e-mail и пароль. Для восстановления — «Забыли пароль?».</p>
                </details>
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Какие устройства поддерживаются?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">Компьютеры, планшеты, смартфоны в современных браузерах.</p>
                </details>
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Что делать, если не загружается видео?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">Перезагрузите страницу/очистите кэш. Если не помогло — обратитесь в чат поддержки.</p>
                </details>
              </div>
            </div>

            {/* Сертификаты и аттестация */}
            <div className=\"rounded-2xl border bg-white p-6\">
              <div className=\"text-lg font-semibold\">Сертификаты и аттестация</div>
              <div className=\"mt-4 space-y-3\">
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Вы выдаёте сертификаты?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">Да, электронный сертификат после успешного прохождения курса.</p>
                </details>
                <details className=\"group\">
                  <summary className=\"cursor-pointer font-medium\">Можно ли пройти KazTest через платформу?</summary>
                  <p className=\"mt-2 text-sm text-gray-700\">Есть подготовительные курсы и пробное тестирование.</p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section id=\"contact\" className=\"border-t bg-white\">
        <div className=\"mx-auto max-w-6xl px-4 py-16\">
          <h2 className=\"text-2xl md:text-3xl font-bold\">Контакты</h2>
          <p className=\"mt-2 text-gray-600\">Свяжитесь с нами любым удобным способом.</p>
          <div className=\"mt-6 grid md:grid-cols-2 gap-8 items-start\">
            <form className=\"rounded-2xl border bg-gray-50 p-6 grid gap-3\">
              <input className=\"rounded-xl border px-4 py-3\" placeholder=\"Ваше имя\" />
              <input className=\"rounded-xl border px-4 py-3\" placeholder=\"Email\" />
              <textarea className=\"rounded-xl border px-4 py-3 min-h-[120px]\" placeholder=\"Сообщение\" />
              <button className=\"rounded-xl bg-black px-6 py-3 text-white font-medium\">Отправить</button>
            </form>
            <div className=\"text-sm text-gray-700 space-y-2\">
              <div>Телефон: +7 843 345 00 00</div>
              <div>Email: <a href=\"mailto:info@turatalk.kz\" className=\"underline\">info@turatalk.kz</a></div>
              <div>Мы в соцсетях: Instagram, Telegram (ссылки добавим)</div>
              <div className=\"rounded-2xl border bg-gray-50 p-6\">Карта/адрес — будет интегрировано</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className=\"border-t bg-gray-50\">
        <div className=\"mx-auto max-w-6xl px-4 py-10 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4\">
          <div>© {year} TuraTalk. Все права защищены.</div>
          <div className=\"flex items-center gap-4\">
            <a href=\"#\" className=\"hover:underline\">Политика конфиденциальности</a>
            <a href=\"#\" className=\"hover:underline\">Публичная оферта</a>
            <a href=\"#\" className=\"hover:underline\">Sitemap</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// To keep Vite happy, export default as App
export const App = Site;
export default App;
