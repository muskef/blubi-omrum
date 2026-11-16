/* =========================================================
   SUPABASE
========================================================= */

const SUPABASE_URL =
    "https://jqehzruekmlfagyvytsn.supabase.co";

const SUPABASE_ANON_KEY =
    "sb_publishable_Q-FkjZiyjIbriXcDUliaVQ__MnqNIhV";

const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );


/* =========================================================
   REGISTRO ANÓNIMO DE VISITAS
========================================================= */

// Identificador aleatorio que solo existe durante esta visita.
const visitorSessionId = crypto.randomUUID();

let visitorSessionEnded = false;


// Registrar entrada
async function registerVisitorEntry() {

    const {
        error
    } = await supabaseClient
        .from("visitor_events")
        .insert({

            session_id:
                visitorSessionId,

            event_type:
                "start"

        });


    if (error) {

        console.error(
            "No se pudo registrar la entrada:",
            error
        );

    }

}


// Registrar salida aproximada
function registerVisitorExit() {

    if (visitorSessionEnded) {

        return;

    }


    visitorSessionEnded = true;


    fetch(
        `${SUPABASE_URL}/rest/v1/visitor_events`,
        {

            method: "POST",

            keepalive: true,

            headers: {

                "apikey":
                    SUPABASE_ANON_KEY,

                "Authorization":
                    `Bearer ${SUPABASE_ANON_KEY}`,

                "Content-Type":
                    "application/json",

                "Prefer":
                    "return=minimal"

            },

            body: JSON.stringify({

                session_id:
                    visitorSessionId,

                event_type:
                    "end"

            })

        }

    ).catch(error => {

        console.error(
            "No se pudo registrar la salida:",
            error
        );

    });

}


// Registrar entrada al cargar la página
registerVisitorEntry();


// Intentar registrar salida cuando se abandona la página
window.addEventListener(
    "pagehide",
    registerVisitorExit
);


/* =========================================================
   CALENDARIO
========================================================= */

const START_DATE =
    new Date(2026, 8, 28);

const END_DATE =
    new Date(2027, 8, 28);

const SPECIAL_LOVE_DATE =
    "2026-10-03";

const SECOND_SPECIAL_LOVE_DATE =
    "2026-10-04";

const THIRD_SPECIAL_LOVE_DATE =
    "2026-10-06";

const FOURTH_SPECIAL_LOVE_DATE =
    "2026-10-07";

const FIFTH_SPECIAL_LOVE_DATE =
    "2026-10-22";

const STORAGE_KEY =
    "blubi_omrum_new_calendar_2026_2027";


/* =========================================================
   ÁLBUM
========================================================= */

const PENDING_PHOTOS_BUCKET =
    "pending-photos";

const APPROVED_PHOTOS_BUCKET =
    "approved-photos";

const MAX_PHOTO_SIZE =
    10 * 1024 * 1024;

const ALLOWED_PHOTO_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif"
];


/* =========================================================
   MENSAJES ESPECIALES ANTERIORES AL 25/10/2026
========================================================= */

const specialMessages = {

    "2026-10-03": {

        title:
            "Te amo mucho",

        text:
            "Mi kurdi, te amo un montón. " +
            "No veas lo cómodo que estoy cuando te abrazo, " +
            "siento que no me hace falta nada más de este mundo. " +
            "Al igual soy un poco intenso, que me enfado por tonterías " +
            "o me pongo muy feliz por cosas insignificantes, " +
            "pero no quiero que dudes un segundo de que te amo. " +
            "Y aunque me cueste imaginar la vida sin ti, " +
            "quiero compartir contigo todo el tiempo que la vida nos dé.",

        flower:
            "🌹",

        special:
            true

    },


    "2026-10-04": {

        title:
            "Para mi Ömrüm",

        text:
            "Ömrüm,\n\n" +
            "Sé que a veces pienso demasiado y que no siempre hago las cosas perfectas, " +
            "pero quiero que sepas que eres una de las mejores cosas que me han pasado. " +
            "Desde que volviste a mi vida has estado en mi cabeza todos los días, " +
            "tanto en los momentos buenos como en los malos.\n\n" +
            "Gracias por aguantarme, por escucharme, por hacerme reír y por todos los recuerdos " +
            "que estamos creando juntos. Puede que no te diga estas cosas muchas veces, " +
            "pero te quiero muchísimo y me importas más de lo que probablemente imaginas.\n\n" +
            "Te quiere,\n\n" +
            "Tu Blubi ❤️",

        flower:
            "🌷",

        special:
            true

    },


    "2026-10-06": {

        title:
            "Para mi Ömrüm",

        text:
            "Ömrüm,\n\n" +
            "si hay un momento de todo lo que hemos vivido que no quiero olvidar es ese en el que peor estuvimos los dos. " +
            "Porque aunque fue una mierda y nos hizo daño a los dos, también me hizo darme cuenta de lo mucho que me importas.\n\n" +
            "Hubo un momento en el que de verdad tuve miedo de perderte, y no te voy a mentir, lo pasé bastante mal. " +
            "Pensaba demasiado las cosas, me imaginaba mil cosas y sentía que poco a poco te estaba perdiendo. " +
            "Y seguramente yo tampoco hice todo bien, porque muchas veces mis miedos hacen que actúe de una forma que ni yo quiero.\n\n" +
            "Pero incluso estando así, nunca dejé de quererte.\n\n" +
            "Y creo que eso es lo que más quiero que entiendas de todo esto. " +
            "Yo no te quiero solo cuando estamos bien, cuando nos reímos o cuando estamos juntos y siento que no existe nada más. " +
            "También te quiero cuando estamos mal, cuando discutimos, cuando no nos entendemos y cuando las cosas se ponen difíciles.\n\n" +
            "Porque si después de todo eso sigo aquí, sigo queriendo estar contigo y sigo imaginándome muchísimas cosas a tu lado, " +
            "es porque de verdad eres importante para mí.\n\n" +
            "No sé qué nos va a pasar en el futuro ni sé si todo va a ser fácil, " +
            "pero sí sé que no quiero que un momento malo haga que olvidemos todo lo bueno que hemos vivido.\n\n" +
            "Te quiero muchísimo, mi niña.\n\n" +
            "Y aunque aquel momento fue seguramente de los peores que hemos pasado, " +
            "también me gusta pensar que algún día lo recordaremos desde lejos y diremos que, a pesar de todo, seguimos eligiéndonos.\n\n" +
            "Te quiero, Ömrüm ❤️\n\n" +
            "Tu Blubi.",

        flower:
            "🌹",

        special:
            true

    },


    "2026-10-07": {

        title:
            "Para mi Ömrüm",

        text:
            "Ömrüm, no sé muy bien cómo decir estas cosas sin que suenen raras, " +
            "pero supongo que por eso hice este jardín, para decirte cosas que a veces no me salen. " +
            "La verdad es que, aunque a veces me raye muchísimo, piense demasiado las cosas o me monte películas yo solo, " +
            "hay algo que nunca cambia, y es lo mucho que me importas. " +
            "Hay días en los que estoy enfadado, días en los que estoy triste y días en los que siento que no entiendo nada, " +
            "pero incluso esos días sigo queriendo hablar contigo, sigo queriendo verte y sigo sintiéndome más tranquilo cuando estoy a tu lado. " +
            "No te quiero porque todo sea perfecto entre nosotros, porque los dos sabemos que no lo es, " +
            "te quiero porque eres tú, porque eres la persona en la que pienso cuando me despierto, " +
            "porque muchas de mis mejores memorias de este año tienen que ver contigo y porque, aunque a veces me cueste expresarlo bien, me haces feliz. " +
            "Te quiero muchísimo, mi niña, y espero que cuando leas esto sepas que detrás de cada flor de este jardín siempre ha habido alguien que te quiere más de lo que sabe explicar. ❤️",

        flower:
            "🌷",

        special:
            true

    },


    "2026-10-22": {

        title:
            "No hay distancia que me haga olvidarte",

        text:
            "Ömrüm ❤️\n\n" +
            "No sabes lo feliz que me hace todo lo que hemos hablado estos días, abrir nuestros corazones y sentir cuánto nos queremos. Me haces muy feliz y cada conversación contigo me hace valorar todavía más lo nuestro.\n\n" +
            "Quiero que tengas algo claro, blubi: no hay años ni kilómetros suficientes para hacerme olvidarte. Pase lo que pase, estés cerca o lejos, lo que siento por ti no desaparece con el tiempo ni con la distancia.\n\n" +
            "Quiero seguir conociéndote, cuidándote y aprendiendo a quererte cada día mejor. No quiero que tengas que demostrarme constantemente cuánto me quieres; quiero que sientas la tranquilidad de saber que eres muy importante para mí.\n\n" +
            "Te elegiría hoy, dentro de muchos años y aunque nos separasen miles de kilómetros. Porque tú no eres alguien a quien quiera olvidar, sino alguien a quien quiero seguir llevando en mi corazón, pase lo que pase.\n\n" +
            "Te quiero muchísimo, mi Ömrüm. Siempre tu blubi. ❤️🌷",

        flower:
            "🌹",

        special:
            true

    }

};


/* =========================================================
   MENSAJES NORMALES ANTERIORES AL 25/10/2026
========================================================= */

const normalMessages = [

    {
        title:
            "Una pequeña flor",

        text:
            "Hoy quiero recordarte que eres una persona muy especial para mí.",

        flower:
            "🌷"
    },

    {
        title:
            "Para ti",

        text:
            "Otra flor para nuestro pequeño jardín. Espero que hoy tengas un día bonito.",

        flower:
            "🌸"
    },

    {
        title:
            "Un poquito de cariño",

        text:
            "A veces las cosas pequeñas son las que terminan significando más.",

        flower:
            "🌺"
    },

    {
        title:
            "Nuestro jardín",

        text:
            "Cada día que pasa, esta pequeña colección crece un poquito más.",

        flower:
            "🌻"
    },

    {
        title:
            "Siempre tú",

        text:
            "Una flor más para recordarte cuánto cariño hay detrás de este jardín.",

        flower:
            "🌹"
    }

];


/* =========================================================
   ELEMENTOS
========================================================= */

const calendar =
    document.getElementById("calendar");

const modal =
    document.getElementById("messageModal");

const modalBackdrop =
    document.getElementById("modalBackdrop");

const closeModal =
    document.getElementById("closeModal");

const modalFlower =
    document.getElementById("modalFlower");

const modalDate =
    document.getElementById("modalDate");

const modalTitle =
    document.getElementById("modalTitle");

const modalMessage =
    document.getElementById("modalMessage");

const todayTitle =
    document.getElementById("todayTitle");

const todayDate =
    document.getElementById("todayDate");

const dayCounter =
    document.getElementById("dayCounter");

const progressPercent =
    document.getElementById("progressPercent");

const progressFill =
    document.getElementById("progressFill");

const specialBanner =
    document.getElementById("specialBanner");

const toast =
    document.getElementById("toast");

const loveBurstContainer =
    document.getElementById("loveBurstContainer");

const backTop =
    document.getElementById("backTop");

const secretButton =
    document.getElementById("secretButton");

const musicButton =
    document.getElementById("musicButton");

const backgroundCanvas =
    document.getElementById("backgroundCanvas");

const replyMessage =
    document.getElementById("replyMessage");

const sendReply =
    document.getElementById("sendReply");

const replyCounter =
    document.getElementById("replyCounter");


/* =========================================================
   ELEMENTOS DEL ÁLBUM
========================================================= */

const photoInput =
    document.getElementById("photoInput");

const photoFileName =
    document.getElementById("photoFileName");

const photoCaption =
    document.getElementById("photoCaption");

const uploadPhotoButton =
    document.getElementById("uploadPhotoButton");

const photoUploadStatus =
    document.getElementById("photoUploadStatus");

const photoAlbum =
    document.getElementById("photoAlbum");

const photoAlbumEmpty =
    document.getElementById("photoAlbumEmpty");


let currentlyOpenedDate = null;


/* =========================================================
   FECHAS
========================================================= */

function normalizeDate(date) {

    return new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

}


function dateKey(date) {

    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            date.getDate()
        ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


function getToday() {

    return normalizeDate(
        new Date()
    );

}


function formatDate(date) {

    return date.toLocaleDateString(
        "es-ES",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}


/* =========================================================
   LOCAL STORAGE
========================================================= */

function getStoredFlowers() {

    try {

        return JSON.parse(
            localStorage.getItem(
                STORAGE_KEY
            )
        ) || {};

    } catch {

        return {};

    }

}


function saveFlower(key) {

    const opened =
        getStoredFlowers();

    opened[key] = true;

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(opened)
    );

}


/* =========================================================
   MENSAJES DIARIOS DESDE SUPABASE
========================================================= */

const DAILY_MESSAGES_CUTOFF = "2026-10-25";

const dailyMessages = {};


async function loadDailyMessages() {

    const {
        data,
        error
    } = await supabaseClient
        .from("daily_messages")
        .select("date,title,message,flower")
        .order("date", {
            ascending: true
        });


    if (error) {

        console.error(
            "No se pudieron cargar los mensajes diarios:",
            error
        );

        return;

    }


    Object.keys(dailyMessages).forEach(
        key => delete dailyMessages[key]
    );


    (data || []).forEach(row => {

        dailyMessages[row.date] = {

            title:
                row.title || "",

            text:
                row.message || "",

            flower:
                row.flower || "🌷",

            special:
                false

        };

    });

}


/* =========================================================
   OBTENER MENSAJE DE UN DÍA
========================================================= */

function getMessage(key) {

    /* Los mensajes editados desde el panel tienen prioridad. */
    if (dailyMessages[key]) {

        return dailyMessages[key];

    }


    /* Conserva los mensajes especiales anteriores al 25 de octubre. */
    if (specialMessages[key]) {

        return specialMessages[key];

    }


    /* Desde el 25/10 no se generan mensajes automáticos. */
    if (key >= DAILY_MESSAGES_CUTOFF) {

        return {

            title:
                "Sin mensaje todavía",

            text:
                "Este día todavía no tiene ningún mensaje.",

            flower:
                "🌱",

            special:
                false

        };

    }


    const start =
        START_DATE.getTime();

    const current =
        new Date(
            Number(key.slice(0, 4)),
            Number(key.slice(5, 7)) - 1,
            Number(key.slice(8, 10))
        ).getTime();


    const index =
        Math.floor(
            (current - start) /
            (1000 * 60 * 60 * 24)
        );


    return normalMessages[
        Math.abs(index) % normalMessages.length
    ];

}


/* =========================================================
   CALENDARIO
========================================================= */

function renderCalendar() {

    if (!calendar) {

        return;

    }


    calendar.innerHTML = "";


    const today =
        getToday();

    const opened =
        getStoredFlowers();

    const current =
        new Date(START_DATE);


    while (current <= END_DATE) {

        const year =
            current.getFullYear();

        const month =
            current.getMonth();


        const monthCard =
            document.createElement("section");

        monthCard.className =
            "month-card";


        const monthHeader =
            document.createElement("div");

        monthHeader.className =
            "month-header";


        const monthTitle =
            document.createElement("h2");

        monthTitle.textContent =
            current.toLocaleDateString(
                "es-ES",
                {
                    month: "long",
                    year: "numeric"
                }
            );


        const monthDescription =
            document.createElement("p");

        monthDescription.textContent =
            "Cada día, una nueva flor.";


        monthHeader.appendChild(
            monthTitle
        );

        monthHeader.appendChild(
            monthDescription
        );

        monthCard.appendChild(
            monthHeader
        );


        const grid =
            document.createElement("div");

        grid.className =
            "calendar-grid";


        const firstDay =
            new Date(
                year,
                month,
                1
            ).getDay();


        const mondayIndex =
            firstDay === 0
                ? 6
                : firstDay - 1;


        for (
            let i = 0;
            i < mondayIndex;
            i++
        ) {

            const empty =
                document.createElement("div");

            empty.className =
                "day empty";

            grid.appendChild(
                empty
            );

        }


        const daysInMonth =
            new Date(
                year,
                month + 1,
                0
            ).getDate();


        for (
            let day = 1;
            day <= daysInMonth;
            day++
        ) {

            const date =
                new Date(
                    year,
                    month,
                    day
                );


            if (
                date < START_DATE ||
                date > END_DATE
            ) {

                continue;

            }


            const key =
                dateKey(date);


            const cell =
                document.createElement("button");

            cell.type =
                "button";

            cell.className =
                "day";


            const isToday =
                date.getTime() ===
                today.getTime();

            const isFuture =
                date > today;

            const isPast =
                date < today;


            const isSpecial =
                key === SPECIAL_LOVE_DATE ||
                key === SECOND_SPECIAL_LOVE_DATE ||
                key === THIRD_SPECIAL_LOVE_DATE ||
                key === FOURTH_SPECIAL_LOVE_DATE ||
                key === FIFTH_SPECIAL_LOVE_DATE;


            if (isToday) {

                cell.classList.add("today");

            }

            if (isFuture) {

                cell.classList.add("future");

            }

            if (isPast) {

                cell.classList.add("past");

            }

            if (isSpecial) {

                cell.classList.add("special-love-day");

            }

            if (opened[key]) {

                cell.classList.add("opened");

            }


            const number =
                document.createElement("span");

            number.className =
                "day-number";

            number.textContent =
                day;


            const flower =
                document.createElement("span");

            flower.className =
                "flower";

            flower.textContent =
                getMessage(key).flower;


            const mark =
                document.createElement("span");

            mark.className =
                "day-mark";


            if (
                key === SPECIAL_LOVE_DATE
            ) {

                mark.textContent =
                    "TE AMO";

            } else if (
                key === SECOND_SPECIAL_LOVE_DATE
            ) {

                mark.textContent =
                    "PARA TI";

            } else if (
                key === THIRD_SPECIAL_LOVE_DATE
            ) {

                mark.textContent =
                    "PARA MI ÖMRÜM";

            } else if (
                key === FOURTH_SPECIAL_LOVE_DATE
            ) {

                mark.textContent =
                    "PARA MI ÖMRÜM";

            } else if (
                key === FIFTH_SPECIAL_LOVE_DATE
            ) {

                mark.textContent =
                    "NO HAY DISTANCIA";

            } else if (isToday) {

                mark.textContent =
                    "HOY";

            }


            cell.appendChild(number);
            cell.appendChild(flower);
            cell.appendChild(mark);


            cell.addEventListener(
                "click",
                () => openFlower(date)
            );


            grid.appendChild(cell);

        }


        monthCard.appendChild(grid);

        calendar.appendChild(monthCard);


        current.setMonth(
            current.getMonth() + 1
        );

        current.setDate(1);

    }

}


/* =========================================================
   ABRIR FLOR
========================================================= */

function openFlower(date) {

    const today =
        getToday();

    const key =
        dateKey(date);


    if (date > today) {

        showToast(
            "🌱 Esta flor todavía no ha crecido."
        );

        return;

    }


    const message =
        getMessage(key);


    currentlyOpenedDate =
        key;


    if (modalFlower) {

        modalFlower.textContent =
            message.flower;

    }

    if (modalDate) {

        modalDate.textContent =
            formatDate(date);

    }

    if (modalTitle) {

        modalTitle.textContent =
            message.title;

    }

    if (modalMessage) {

        modalMessage.textContent =
            message.text;

    }

    if (replyMessage) {

        replyMessage.value = "";

    }


    updateReplyCounter();


    if (modal) {

        modal.classList.remove(
            "special-love"
        );

    }


    if (
        message.special ||
        key === SPECIAL_LOVE_DATE ||
        key === SECOND_SPECIAL_LOVE_DATE ||
        key === THIRD_SPECIAL_LOVE_DATE ||
        key === FOURTH_SPECIAL_LOVE_DATE ||
        key === FIFTH_SPECIAL_LOVE_DATE
    ) {

        if (modal) {

            modal.classList.add(
                "special-love"
            );

        }

        createLoveBurst();
        playSpecialSound();

    }


    saveFlower(key);


    if (modal) {

        modal.classList.add("show");

        modal.setAttribute(
            "aria-hidden",
            "false"
        );

    }


    renderCalendar();

}


/* =========================================================
   CERRAR MODAL
========================================================= */

function closeMessageModal() {

    if (!modal) {

        return;

    }


    modal.classList.remove(
        "show"
    );


    modal.setAttribute(
        "aria-hidden",
        "true"
    );


    currentlyOpenedDate =
        null;

}


if (closeModal) {

    closeModal.addEventListener(
        "click",
        closeMessageModal
    );

}


if (modalBackdrop) {

    modalBackdrop.addEventListener(
        "click",
        closeMessageModal
    );

}


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeMessageModal();

        }

    }
);

/* =========================================================
   RESPUESTAS → SUPABASE
========================================================= */

function updateReplyCounter() {

    if (!replyMessage || !replyCounter) {
        return;
    }

    // Muestra los caracteres escritos, sin establecer ningún límite.
    replyCounter.textContent =
        `${replyMessage.value.length} caracteres`;

}


if (replyMessage) {

    // Elimina cualquier límite de caracteres del campo.
    replyMessage.removeAttribute("maxlength");

    replyMessage.addEventListener(
        "input",
        updateReplyCounter
    );

}


async function submitReply() {

    if (
        !currentlyOpenedDate ||
        !replyMessage ||
        !sendReply
    ) {

        return;

    }


    const message =
        replyMessage.value.trim();


    if (!message) {

        showToast(
            "💌 Escribe algo antes de enviarlo."
        );

        return;

    }


    sendReply.disabled =
        true;

    sendReply.textContent =
        "Enviando...";


    try {

        const {
            error
        } =
            await supabaseClient
                .from("responses")
                .insert({

                    date:
                        currentlyOpenedDate,

                    message:
                        message

                });


        if (error) {

            throw error;

        }


        replyMessage.value = "";

        updateReplyCounter();


        showToast(
            "❤️ Tu mensaje ha llegado a Blubi."
        );


    } catch (error) {

        console.error(
            "Error enviando respuesta:",
            error
        );


        showToast(
            "❌ No se pudo enviar. Inténtalo otra vez."
        );

    } finally {

        sendReply.disabled =
            false;

        sendReply.textContent =
            "Enviar ❤️";

    }

}


if (sendReply) {

    sendReply.addEventListener(
        "click",
        submitReply
    );

}

/* =========================================================
   ÁLBUM — NOMBRE DEL ARCHIVO
========================================================= */

if (photoInput) {

    photoInput.addEventListener(
        "change",
        () => {

            const file =
                photoInput.files?.[0];


            if (!file) {

                if (photoFileName) {

                    photoFileName.textContent =
                        "📁 Elegir una foto";

                }

                return;

            }


            if (photoFileName) {

                photoFileName.textContent =
                    `📷 ${file.name}`;

            }

        }
    );

}


/* =========================================================
   ÁLBUM — CARGAR FOTOS APROBADAS
========================================================= */

async function loadApprovedPhotos() {

    if (!photoAlbum) {

        return;

    }


    try {

        const {
            data,
            error
        } =
            await supabaseClient
                .from("photos")
                .select(
                    "id, storage_path, caption, created_at"
                )
                .eq(
                    "status",
                    "approved"
                )
                .order(
                    "created_at",
                    {
                        ascending: false
                    }
                );


        if (error) {

            throw error;

        }


        photoAlbum.innerHTML = "";


        if (
            !data ||
            data.length === 0
        ) {

            if (photoAlbumEmpty) {

                photoAlbumEmpty.style.display =
                    "block";

            }

            return;

        }


        if (photoAlbumEmpty) {

            photoAlbumEmpty.style.display =
                "none";

        }


        data.forEach(
            photo => {

                const {
                    data: publicData
                } =
                    supabaseClient
                        .storage
                        .from(
                            APPROVED_PHOTOS_BUCKET
                        )
                        .getPublicUrl(
                            photo.storage_path
                        );


                if (
                    !publicData ||
                    !publicData.publicUrl
                ) {

                    return;

                }


                const card =
                    document.createElement("article");

                card.className =
                    "photo-album-card";


                const imageWrapper =
                    document.createElement("div");

                imageWrapper.className =
                    "photo-album-image-wrapper";


                const image =
                    document.createElement("img");

                image.className =
                    "photo-album-image";

                image.src =
                    publicData.publicUrl;

                image.alt =
                    photo.caption ||
                    "Recuerdo de nuestro álbum";

                image.loading =
                    "lazy";


                imageWrapper.appendChild(
                    image
                );

                card.appendChild(
                    imageWrapper
                );


                if (
                    photo.caption &&
                    photo.caption.trim()
                ) {

                    const caption =
                        document.createElement("p");

                    caption.className =
                        "photo-album-caption";

                    caption.textContent =
                        photo.caption;

                    card.appendChild(
                        caption
                    );

                }


                if (photo.created_at) {

                    const date =
                        document.createElement("small");

                    date.className =
                        "photo-album-date";

                    date.textContent =
                        new Date(
                            photo.created_at
                        ).toLocaleDateString(
                            "es-ES",
                            {
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                            }
                        );

                    card.appendChild(
                        date
                    );

                }


                photoAlbum.appendChild(
                    card
                );

            }
        );


    } catch (error) {

        console.error(
            "Error cargando el álbum:",
            error
        );


        if (photoAlbumEmpty) {

            photoAlbumEmpty.style.display =
                "block";

            photoAlbumEmpty.textContent =
                "❌ No se pudo cargar el álbum.";

        }

    }

}


/* =========================================================
   ÁLBUM — SUBIR FOTO
========================================================= */

async function uploadPhoto() {

    if (
        !photoInput ||
        !uploadPhotoButton
    ) {

        return;

    }


    const file =
        photoInput.files?.[0];


    if (!file) {

        showPhotoUploadStatus(
            "📷 Primero elige una foto.",
            "error"
        );

        return;

    }


    if (
        !ALLOWED_PHOTO_TYPES.includes(
            file.type
        )
    ) {

        showPhotoUploadStatus(
            "❌ Solo puedes subir JPG, PNG, WEBP o GIF.",
            "error"
        );

        return;

    }


    if (
        file.size > MAX_PHOTO_SIZE
    ) {

        showPhotoUploadStatus(
            "❌ La foto no puede superar los 10 MB.",
            "error"
        );

        return;

    }


    const caption =
        photoCaption
            ? photoCaption.value.trim()
            : "";


    uploadPhotoButton.disabled =
        true;

    uploadPhotoButton.textContent =
        "📤 Subiendo...";


    let filePath =
        null;


    try {

        const extension =
            getFileExtension(file);


        filePath =
            `${crypto.randomUUID()}.${extension}`;


        showPhotoUploadStatus(
            "📤 Subiendo tu recuerdo...",
            "loading"
        );


        const {
            error: uploadError
        } =
            await supabaseClient
                .storage
                .from(
                    PENDING_PHOTOS_BUCKET
                )
                .upload(
                    filePath,
                    file,
                    {
                        cacheControl:
                            "3600",

                        contentType:
                            file.type,

                        upsert:
                            false
                    }
                );


        if (uploadError) {

            console.error(
                "ERROR STORAGE:",
                uploadError
            );

            showPhotoUploadStatus(
                `❌ Error al subir: ${uploadError.message || "Error desconocido"}`,
                "error"
            );

            throw uploadError;

        }


        const {
            error: databaseError
        } =
            await supabaseClient
                .from("photos")
                .insert({

                    storage_path:
                        filePath,

                    original_name:
                        file.name,

                    caption:
                        caption || null,

                    status:
                        "pending"

                });


        if (databaseError) {

            console.error(
                "ERROR DATABASE:",
                databaseError
            );


            await supabaseClient
                .storage
                .from(
                    PENDING_PHOTOS_BUCKET
                )
                .remove([
                    filePath
                ]);


            showPhotoUploadStatus(
                `❌ Error guardando la foto: ${databaseError.message || "Error desconocido"}`,
                "error"
            );

            throw databaseError;

        }


        if (photoInput) {

            photoInput.value =
                "";

        }


        if (photoCaption) {

            photoCaption.value =
                "";

        }


        if (photoFileName) {

            photoFileName.textContent =
                "📁 Elegir una foto";

        }


        showPhotoUploadStatus(
            "❤️ Foto enviada. Ahora Blubi tiene que aprobarla antes de que aparezca en el álbum.",
            "success"
        );


        showToast(
            "📸 Tu foto ha sido enviada."
        );


    } catch (error) {

        console.error(
            "ERROR COMPLETO SUBIENDO FOTO:",
            error
        );


        if (
            error &&
            error.message
        ) {

            showPhotoUploadStatus(
                `❌ ${error.message}`,
                "error"
            );

        } else {

            showPhotoUploadStatus(
                "❌ No se pudo enviar la foto. Inténtalo otra vez.",
                "error"
            );

        }

    } finally {

        uploadPhotoButton.disabled =
            false;

        uploadPhotoButton.textContent =
            "📸 Enviar foto ❤️";

    }

}


/* =========================================================
   EXTENSIÓN DE ARCHIVO
========================================================= */

function getFileExtension(file) {

    const mimeMap = {

        "image/jpeg":
            "jpg",

        "image/png":
            "png",

        "image/webp":
            "webp",

        "image/gif":
            "gif"

    };


    return (
        mimeMap[file.type] ||
        "jpg"
    );

}


/* =========================================================
   ESTADO DE SUBIDA
========================================================= */

function showPhotoUploadStatus(
    message,
    type
) {

    if (!photoUploadStatus) {

        return;

    }


    photoUploadStatus.textContent =
        message;


    photoUploadStatus.className =
        "photo-upload-status";


    if (type) {

        photoUploadStatus.classList.add(
            type
        );

    }

}


/* =========================================================
   HOY
========================================================= */

function updateToday() {

    const today =
        getToday();

    const key =
        dateKey(today);


    const totalDays =
        Math.floor(
            (
                END_DATE.getTime() -
                START_DATE.getTime()
            ) /
            (1000 * 60 * 60 * 24)
        ) + 1;


    let currentDay =
        Math.floor(
            (
                today.getTime() -
                START_DATE.getTime()
            ) /
            (1000 * 60 * 60 * 24)
        ) + 1;


    currentDay =
        Math.max(
            1,
            Math.min(
                totalDays,
                currentDay
            )
        );


    const percentage =
        Math.round(
            (
                currentDay /
                totalDays
            ) * 100
        );


    if (todayDate) {

        todayDate.textContent =
            formatDate(today);

    }


    if (dayCounter) {

        dayCounter.textContent =
            `Día ${currentDay} de ${totalDays}`;

    }


    if (progressPercent) {

        progressPercent.textContent =
            `${percentage}%`;

    }


    if (progressFill) {

        progressFill.style.width =
            `${percentage}%`;

    }


    if (
        key === SPECIAL_LOVE_DATE
    ) {

        if (todayTitle) {

            todayTitle.textContent =
                "Te amo mucho";

        }


        if (specialBanner) {

            specialBanner.innerHTML = `
                <strong>❤️ Hoy es un día especial</strong>
                <br>
                <span>Hay una flor especial esperándote.</span>
            `;

            specialBanner.classList.add(
                "active"
            );

        }

    } else if (
        key === SECOND_SPECIAL_LOVE_DATE
    ) {

        if (todayTitle) {

            todayTitle.textContent =
                "Para mi Ömrüm";

        }


        if (specialBanner) {

            specialBanner.innerHTML = `
                <strong>❤️ Una pequeña nota para ti</strong>
                <br>
                <span>Hoy he dejado algo especial en nuestro jardín.</span>
            `;

            specialBanner.classList.add(
                "active"
            );

        }

    } else if (
        key === THIRD_SPECIAL_LOVE_DATE
    ) {

        if (todayTitle) {

            todayTitle.textContent =
                "Para mi Ömrüm";

        }


        if (specialBanner) {

            specialBanner.innerHTML = `
                <strong>❤️ Algo que nunca quiero olvidar</strong>
                <br>
                <span>Hoy he dejado un recuerdo de uno de nuestros momentos más difíciles.</span>
            `;

            specialBanner.classList.add(
                "active"
            );

        }

    } else if (
        key === FOURTH_SPECIAL_LOVE_DATE
    ) {

        if (todayTitle) {

            todayTitle.textContent =
                "Para mi Ömrüm";

        }


        if (specialBanner) {

            specialBanner.innerHTML = `
                <strong>❤️ Hoy también quería dejarte algo</strong>
                <br>
                <span>Una pequeña cosa que quería decirte hoy.</span>
            `;

            specialBanner.classList.add(
                "active"
            );

        }

    } else if (
        key === FIFTH_SPECIAL_LOVE_DATE
    ) {

        if (todayTitle) {

            todayTitle.textContent =
                "No hay distancia que me haga olvidarte";

        }


        if (specialBanner) {

            specialBanner.innerHTML = `
                <strong>❤️ No hay distancia que me haga olvidarte</strong>
                <br>
                <span>Hoy te he dejado una carta muy especial en nuestro jardín, Ömrüm.</span>
            `;

            specialBanner.classList.add(
                "active"
            );

        }

    } else if (key >= DAILY_MESSAGES_CUTOFF) {

        const dailyMessage =
            getMessage(key);


        if (todayTitle) {

            todayTitle.textContent =
                dailyMessages[key]
                    ? dailyMessage.title
                    : "Un nuevo comienzo";

        }


        if (specialBanner) {

            specialBanner.textContent =
                dailyMessages[key]
                    ? "Hay un mensaje guardado para hoy."
                    : "Este día todavía no tiene ningún mensaje.";

            specialBanner.classList.remove(
                "active"
            );

        }

    } else {

        if (todayTitle) {

            todayTitle.textContent =
                "Una flor para ti";

        }


        if (specialBanner) {

            specialBanner.innerHTML =
                "Cada día guarda una pequeña sorpresa.";

            specialBanner.classList.remove(
                "active"
            );

        }

    }

}


/* =========================================================
   EFECTOS
========================================================= */

function createLoveBurst() {

    if (!loveBurstContainer) {

        return;

    }


    loveBurstContainer.innerHTML =
        "";


    const symbols = [
        "♥",
        "♡",
        "💕",
        "✨",
        "🌸"
    ];


    for (
        let i = 0;
        i < 42;
        i++
    ) {

        const particle =
            document.createElement("span");


        particle.className =
            "love-particle";


        particle.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        particle.style.setProperty(
            "--x",
            `${(Math.random() - 0.5) * 700}px`
        );

        particle.style.setProperty(
            "--y",
            `${(Math.random() - 0.5) * 600}px`
        );

        particle.style.setProperty(
            "--rotation",
            `${(Math.random() - 0.5) * 720}deg`
        );

        particle.style.setProperty(
            "--time",
            `${1.5 + Math.random() * 1.4}s`
        );

        particle.style.setProperty(
            "--delay",
            `${Math.random() * 0.35}s`
        );

        particle.style.left =
            "50%";

        particle.style.top =
            "50%";


        loveBurstContainer.appendChild(
            particle
        );

    }


    setTimeout(
        () => {

            loveBurstContainer.innerHTML =
                "";

        },
        3500
    );

}


function playSpecialSound() {

    try {

        const AudioContext =
            window.AudioContext ||
            window.webkitAudioContext;


        if (!AudioContext) {

            return;

        }


        const audio =
            new AudioContext();


        const oscillator =
            audio.createOscillator();

        const gain =
            audio.createGain();


        oscillator.type =
            "sine";


        oscillator.frequency.setValueAtTime(
            523.25,
            audio.currentTime
        );


        oscillator.frequency.exponentialRampToValueAtTime(
            783.99,
            audio.currentTime + 0.45
        );


        gain.gain.setValueAtTime(
            0.0001,
            audio.currentTime
        );


        gain.gain.exponentialRampToValueAtTime(
            0.06,
            audio.currentTime + 0.03
        );


        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            audio.currentTime + 0.7
        );


        oscillator.connect(gain);

        gain.connect(
            audio.destination
        );


        oscillator.start();

        oscillator.stop(
            audio.currentTime + 0.7
        );

    } catch {

    }

}


function showToast(message) {

    if (!toast) {

        return;

    }


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        2200
    );

}


/* =========================================================
   BOTONES
========================================================= */

if (secretButton) {

    secretButton.addEventListener(
        "click",
        () => {

            showToast(
                "♥ Nuestro pequeño secreto."
            );

        }
    );

}


if (musicButton) {

    musicButton.addEventListener(
        "click",
        () => {

            showToast(
                "♪ La música llegará pronto."
            );

        }
    );

}


if (uploadPhotoButton) {

    uploadPhotoButton.addEventListener(
        "click",
        uploadPhoto
    );

}


/* =========================================================
   SCROLL
========================================================= */

window.addEventListener(
    "scroll",
    () => {

        if (!backTop) {

            return;

        }


        if (window.scrollY > 500) {

            backTop.classList.add(
                "show"
            );

        } else {

            backTop.classList.remove(
                "show"
            );

        }

    }
);


if (backTop) {

    backTop.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================================================
   FONDO
========================================================= */

if (backgroundCanvas) {

    const ctx =
        backgroundCanvas.getContext("2d");

    let particles = [];


    function resizeCanvas() {

        backgroundCanvas.width =
            window.innerWidth;

        backgroundCanvas.height =
            window.innerHeight;

    }


    function createBackgroundParticles() {

        particles = [];


        const amount =
            Math.min(
                80,
                Math.floor(
                    window.innerWidth / 15
                )
            );


        for (
            let i = 0;
            i < amount;
            i++
        ) {

            particles.push({

                x:
                    Math.random() *
                    backgroundCanvas.width,

                y:
                    Math.random() *
                    backgroundCanvas.height,

                size:
                    Math.random() * 2 + 0.5,

                speed:
                    Math.random() * 0.35 + 0.1,

                opacity:
                    Math.random() * 0.4 + 0.1

            });

        }

    }


    function animateBackground() {

        ctx.clearRect(
            0,
            0,
            backgroundCanvas.width,
            backgroundCanvas.height
        );


        particles.forEach(
            particle => {

                particle.y -=
                    particle.speed;


                if (
                    particle.y < -10
                ) {

                    particle.y =
                        backgroundCanvas.height + 10;

                }


                ctx.beginPath();


                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );


                ctx.fillStyle =
                    `rgba(242,154,187,${particle.opacity})`;


                ctx.fill();

            }
        );


        requestAnimationFrame(
            animateBackground
        );

    }


    window.addEventListener(
        "resize",
        () => {

            resizeCanvas();

            createBackgroundParticles();

        }
    );


    resizeCanvas();

    createBackgroundParticles();

    animateBackground();

}


/* =========================================================
   INICIO
========================================================= */

loadDailyMessages().finally(() => {

    updateToday();

    renderCalendar();

});


loadApprovedPhotos();
