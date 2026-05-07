<template>
    <section class="geneva-hero">
        <!-- Background -->
        <div class="geneva-hero__bg">
            <img
                src="/geneva-images/acc-bg.png"
                alt=""
                aria-hidden="true"
                fetchpriority="high"
                decoding="async"
                class="geneva-hero__bg-img"
            />
        </div>

        <!-- Accra Reset Logo (top left) -->
        <div class="geneva-hero__accra-logo">
            <img
                src="/geneva-images/asset4-logo.png"
                alt="The Accra Reset"
                loading="lazy"
            />
        </div>

        <!-- Mahama Photo -->
        <div class="geneva-hero__mahama">
            <img
                src="/geneva-images/mahama.png"
                alt="H.E. John Dramani Mahama"
                fetchpriority="high"
                decoding="async"
            />
        </div>

        <!-- Keynote Speaker Info (overlapping on left) -->
        <div class="geneva-hero__speaker">
            <p class="geneva-hero__speaker-label">Keynote Speaker</p>
            <h2 class="geneva-hero__speaker-name title">H. E. John</h2>
            <h2 class="geneva-hero__speaker-name">Dramani&nbsp;&nbsp;Mahama</h2>
            <p class="geneva-hero__speaker-title">President, Ghana</p>
        </div>

        <!-- Right Content Panel -->
        <div class="geneva-hero__content">
            <!-- Clarion Call Logo -->
            <div class="geneva-hero__clarion-logo">
                <ClarionCallLogo />
            </div>

            <!-- Headline -->
            <h1 class="geneva-hero__headline">
                Rethinking Power,<br />
                Financing &amp; Global<br />
                Health Delivery
            </h1>

            <!-- Event Details -->
            <div class="geneva-hero__event-info">
                <p class="geneva-hero__date">18th May 2026, 4:30pm CET</p>
                <p class="geneva-hero__venue">Global Health Campus, Geneva</p>
            </div>

            <!-- CTA Buttons -->
            <div class="geneva-hero__cta-group">
                <NuxtLink
                    to="/geneva/2026/register"
                    class="geneva-hero__btn geneva-hero__btn--primary"
                >
                    <span>SECURE SEAT</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        fill="currentColor"
                    >
                        <path
                            d="M9 12q-.825 0-1.412-.587T7 10q0-.825.588-1.412T9 8q.825 0 1.413.588T11 10q0 .825-.587 1.413T9 12m-5 6q-.825 0-1.412-.587T2 16V8q0-.825.588-1.412T4 6h10q.825 0 1.413.588T16 8v1h2.5q.2 0 .388.075t.337.225l2.475 2.475q.15.15.225.338T22 12.5V16q0 .425-.287.713T21 17h-1q0 1.25-.875 2.125T17 20t-2.125-.875T14 17H10q0 1.25-.875 2.125T7 20t-2.125-.875T4 17"
                        />
                    </svg>
                </NuxtLink>
                <a
                    href="#"
                    class="geneva-hero__btn geneva-hero__btn--outline"
                    target="_blank"
                >
                    <span>WATCH LIVE</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        fill="currentColor"
                    >
                        <path
                            d="M17 17q.425 0 .713-.288T18 16t-.288-.712T17 15t-.712.288T16 16t.288.713T17 17m-3-5h3q.425 0 .713-.288T18 11V9q0-.425-.288-.712T17 8h-3q-.425 0-.712.288T13 9v2q0 .425.288.713T14 12m-4 5q.425 0 .713-.288T11 16t-.288-.712T10 15t-.712.288T9 16t.288.713T10 17m-5 0q.425 0 .713-.288T6 16t-.288-.712T5 15t-.712.288T4 16t.288.713T5 17M3 21q-.825 0-1.412-.587T1 19V8q0-.425.288-.712T2 7t.713.288T3 8v11h17q.425 0 .713.288T21 20t-.288.713T20 21zm3-4q-.825 0-1.412-.587T4 15V5q0-.825.588-1.412T6 3h15q.825 0 1.413.588T23 5v10q0 .825-.587 1.413T21 17z"
                        />
                    </svg>
                </a>
            </div>

            <!-- Partner Logos -->
            <div class="geneva-hero__partners">
                <div class="geneva-hero__partner-row">
                    <img
                        src="/geneva-images/strategic-partners.png"
                        alt="Strategic Partners"
                        loading="lazy"
                    />
                </div>
                <div class="geneva-hero__partner-row">
                    <img
                        src="/geneva-images/convening-partners.png"
                        alt="Convening Partners"
                        loading="lazy"
                    />
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
// No logic needed for static hero
</script>

<style scoped>
.geneva-hero {
    position: relative;
    width: 100%;
    min-height: 100vh;
    background-color: #0b0b0b;
    overflow: hidden;
    font-family: 'Montserrat', sans-serif;
}

/* Background */
.geneva-hero__bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

.geneva-hero__bg-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
}

/* Accra Reset Logo */
.geneva-hero__accra-logo {
    position: absolute;
    top: 40px;
    left: 40px;
    z-index: 20;
    width: 113px;
    height: 85px;
}

.geneva-hero__accra-logo img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}

/* Mahama Photo */
.geneva-hero__mahama {
    position: absolute;
    left: 9.4%;
    top: 7.5%;
    width: 55.5%;
    height: 92.5%;
    z-index: 5;
}

.geneva-hero__mahama img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
}

/* Keynote Speaker Info */
.geneva-hero__speaker {
    position: absolute;
    left: 5.9%;
    top: 33%;
    z-index: 10;
    display: flex;
    flex-direction: column;
    gap: 16px;
    max-width: 242px;
}

.geneva-hero__speaker-label {
    font-family: 'Montserrat', sans-serif;
    font-size: 16px;
    font-weight: 400;
    color: #00f260;
    line-height: normal;
    margin: 0;
}

.geneva-hero__speaker-name {
    font-family: 'Vonca', 'Halvar', 'Inter', sans-serif;
    font-size: 32px;
    font-weight: 400;
    font-style: normal;
    color: white;
    line-height: 1;
    margin: 0;
    white-space: pre-wrap;
}
geneva-hero__speaker-name.title{
    margin-bottom: -40px;
}

.geneva-hero__speaker-title {
    font-family: 'Montserrat', sans-serif;
    font-size: 16px;
    font-weight: 400;
    color: white;
    line-height: normal;
    margin: 0;
}

/* Right Content Panel */
.geneva-hero__content {
    position: absolute;
    right: 7.8%;
    top: 50%;
    transform: translateY(-50%);
    z-index: 15;
    display: flex;
    flex-direction: column;
    gap: 40px;
    width: 379px;
}

/* Clarion Call Logo */
.geneva-hero__clarion-logo {
    width: 231px;
    height: 129px;
}

/* Headline */
.geneva-hero__headline {
    font-family: 'Vonca', 'Halvar', 'Inter', sans-serif;
    font-size: 32px;
    font-weight: 400;
    font-style: normal;
    color: white;
    line-height: 1;
    margin: 0;
    white-space: nowrap;
}

/* Event Info */
.geneva-hero__event-info {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.geneva-hero__date {
    font-family: 'Montserrat', sans-serif;
    font-size: 24px;
    font-weight: 400;
    color: white;
    line-height: normal;
    margin: 0;
}

.geneva-hero__venue {
    font-family: 'Montserrat', sans-serif;
    font-size: 16px;
    font-weight: 400;
    color: white;
    line-height: normal;
    margin: 0;
}

/* CTA Buttons */
.geneva-hero__cta-group {
    display: flex;
    gap: 16px;
    align-items: center;
}

.geneva-hero__btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 15px 25px;
    border-radius: 99px;
    font-family: 'Montserrat', sans-serif;
    font-size: 14px;
    font-weight: 400;
    text-transform: uppercase;
    text-decoration: none;
    white-space: nowrap;
    transition: all 0.3s ease;
    cursor: pointer;
}

.geneva-hero__btn--primary {
    background-color: #00ffa8;
    color: #00315c;
    border: none;
}

.geneva-hero__btn--primary:hover {
    background-color: #33ffba;
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 255, 168, 0.3);
}

.geneva-hero__btn--outline {
    background: transparent;
    color: white;
    border: 1px solid white;
}

.geneva-hero__btn--outline:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 255, 255, 0.15);
}

.geneva-hero__btn svg {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
}

/* Partner Logos */
.geneva-hero__partners {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
}

.geneva-hero__partner-row {
    width: 100%;
}

.geneva-hero__partner-row img {
    width: 100%;
    height: auto;
    object-fit: contain;
}

/* ==================== */
/* RESPONSIVE DESIGN    */
/* ==================== */

/* Desktop-first: Original styles above 1024px remain untouched */

/* Tablet landscape (1024px - 1200px) */
@media (max-width: 1200px) {
    .geneva-hero__content {
        right: 4%;
        width: 340px;
        gap: 30px;
    }

    .geneva-hero__headline {
        font-size: 28px;
    }

    .geneva-hero__date {
        font-size: 20px;
    }
}

/* Tablet and mobile only */
@media (max-width: 1023px) {
    .geneva-hero {
        min-height: auto;
        padding: 24px 24px 40px;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        gap: 24px;
    }

    .geneva-hero__bg::after {
        content: '';
        position: absolute;
        inset: 0;
        background:
            linear-gradient(180deg, rgba(3, 9, 16, 0.38) 0%, rgba(3, 9, 16, 0.12) 26%, rgba(3, 9, 16, 0.88) 68%, #030910 100%),
            linear-gradient(90deg, rgba(3, 9, 16, 0.62) 0%, rgba(3, 9, 16, 0.15) 38%, rgba(3, 9, 16, 0.7) 100%);
        z-index: 1;
    }

    .geneva-hero__accra-logo {
        position: relative;
        top: auto;
        left: auto;
        width: clamp(72px, 12vw, 92px);
        height: auto;
        aspect-ratio: 113 / 85;
    }

    .geneva-hero__mahama {
        position: relative;
        left: auto;
        top: auto;
        width: min(100%, 640px);
        height: clamp(360px, 56vw, 620px);
        margin: 0 auto;
        align-self: center;
        border-radius: 28px;
        overflow: hidden;
        z-index: 5;
        box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
    }

    .geneva-hero__mahama img {
        object-position: center top;
    }

    .geneva-hero__speaker {
        position: relative;
        left: auto;
        top: auto;
        z-index: 15;
        width: min(100%, 420px);
        max-width: 70%;
        margin-top: calc(clamp(360px, 56vw, 620px) * -0.32);
        margin-left: 0;
        padding: 18px 20px;
        border-radius: 22px;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.72) 0%, rgba(5, 11, 18, 0.84) 100%);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow: 0 18px 50px rgba(0, 0, 0, 0.25);
    }

    .geneva-hero__speaker-label {
        font-size: clamp(12px, 1.8vw, 14px);
    }

    .geneva-hero__speaker-name {
        font-size: clamp(28px, 4vw, 38px);
        line-height: 0.98;
    }

    .geneva-hero__speaker-name.title {
        margin-bottom: -22px;
    }

    .geneva-hero__speaker-title {
        font-size: clamp(12px, 1.8vw, 14px);
    }

    .geneva-hero__content {
        position: relative;
        right: auto;
        top: auto;
        left: auto;
        bottom: auto;
        transform: none;
        z-index: 15;
        width: min(100%, 720px);
        margin: -8px auto 0;
        gap: 24px;
    }

    .geneva-hero__clarion-logo {
        width: clamp(140px, 22vw, 180px);
        height: auto;
        aspect-ratio: 231 / 129;
    }

    .geneva-hero__headline {
        font-size: clamp(30px, 4.8vw, 44px);
        white-space: normal;
        max-width: 14ch;
        text-wrap: balance;
    }

    .geneva-hero__date {
        font-size: clamp(18px, 2.4vw, 22px);
    }

    .geneva-hero__venue {
        font-size: clamp(14px, 1.9vw, 16px);
    }

    .geneva-hero__btn {
        min-height: 52px;
        padding: 14px 22px;
        font-size: 13px;
    }

    .geneva-hero__btn svg {
        width: 20px;
        height: 20px;
    }

    .geneva-hero__partner-row img {
        max-width: min(100%, 280px);
    }
}

@media (min-width: 768px) and (max-width: 1023px) {
    .geneva-hero {
        padding: 28px 32px 44px;
        gap: 28px;
    }

    .geneva-hero__speaker {
        margin-left: 24px;
    }

    .geneva-hero__content {
        padding-left: 24px;
    }
}

@media (max-width: 767px) {
    .geneva-hero {
        padding: 18px 16px 32px;
        gap: 18px;
    }

    .geneva-hero__accra-logo {
        width: 68px;
    }

    .geneva-hero__mahama {
        width: 100%;
        height: clamp(280px, 108vw, 420px);
        border-radius: 22px;
    }

    .geneva-hero__speaker {
        width: min(100%, 260px);
        max-width: 82%;
        margin-top: calc(clamp(280px, 108vw, 420px) * -0.36);
        padding: 14px 16px;
        border-radius: 18px;
    }

    .geneva-hero__speaker-label {
        font-size: 11px;
    }

    .geneva-hero__speaker-name {
        font-size: clamp(21px, 7vw, 28px);
    }

    .geneva-hero__speaker-name.title {
        margin-bottom: -15px;
    }

    .geneva-hero__speaker-title {
        font-size: 11px;
    }

    .geneva-hero__content {
        width: 100%;
        margin-top: 0;
        gap: 20px;
    }

    .geneva-hero__clarion-logo {
        width: 118px;
    }

    .geneva-hero__headline {
        font-size: clamp(24px, 8vw, 32px);
        max-width: 12ch;
    }

    .geneva-hero__date {
        font-size: 16px;
    }

    .geneva-hero__venue {
        font-size: 13px;
    }

    .geneva-hero__cta-group {
        position: relative;
        top: auto;
        left: auto;
        width: 100%;
        flex-direction: column;
        align-items: stretch;
        gap: 12px;
    }

    .geneva-hero__btn {
        width: 100%;
        min-height: 48px;
        padding: 12px 16px;
        font-size: 12px;
    }

    .geneva-hero__btn svg {
        width: 18px;
        height: 18px;
    }

    .geneva-hero__partners {
        gap: 12px;
    }

    .geneva-hero__partner-row {
        width: 100%;
    }

    .geneva-hero__partner-row img {
        display: block;
        width: 100%;
        max-width: none;
    }
}

@media (max-width: 479px) {
    .geneva-hero {
        padding: 16px 14px 28px;
    }

    .geneva-hero__mahama {
        height: 270px;
    }

    .geneva-hero__speaker {
        max-width: 86%;
        margin-top: -92px;
        padding: 12px 14px;
    }

    .geneva-hero__speaker-name {
        font-size: 20px;
    }

    .geneva-hero__headline {
        font-size: 22px;
    }

    .geneva-hero__date {
        font-size: 15px;
    }

    .geneva-hero__venue {
        font-size: 12px;
    }
}
</style>
