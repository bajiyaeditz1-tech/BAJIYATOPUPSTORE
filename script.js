* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Plus Jakarta Sans', 'Poppins', sans-serif;
}

body {
    background-color: #07090f;
    color: #f8fafc;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    transition: background-color 0.3s ease, color 0.3s ease;
    overflow-x: hidden;
    width: 100%;
}

/* ================= LIVE YELLOW AMBIENT OVERLAY + SPARKS ================= */
#bj-live-yellow-overlay {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 2;
    overflow: hidden;
}

.bj-wash-vertical {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        180deg,
        rgba(255, 208, 0, 0.08) 0%,
        rgba(245, 158, 11, 0.025) 28%,
        transparent 52%,
        rgba(255, 208, 0, 0.05) 78%,
        rgba(245, 158, 11, 0.1) 100%
    );
    animation: bjAmbientBreathe 4.8s ease-in-out infinite alternate;
}

.bj-wash-sides {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        90deg,
        rgba(255, 208, 0, 0.065) 0%,
        transparent 22%,
        transparent 78%,
        rgba(255, 208, 0, 0.065) 100%
    );
    animation: bjAmbientBreathe 5.4s ease-in-out infinite alternate-reverse;
}

#bj-live-sparks-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
}

@keyframes bjAmbientBreathe {
    0% { opacity: 0.58; }
    100% { opacity: 1; }
}

body.light-theme #bj-live-yellow-overlay {
    opacity: 0.38;
}

/* ================= ONE-TIME POPUP LIVE INTRO ================= */
.bj-intro-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(4, 6, 11, 0.9);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 2147483640;
    padding: 14px;
    overflow-y: auto;
}

.bj-intro-backdrop.show {
    display: flex;
    animation: bjFadeIn 0.28s ease;
}

.bj-intro-card {
    position: relative;
    width: 100%;
    max-width: 480px;
    background: radial-gradient(circle at 75% 32%, rgba(255, 208, 0, 0.16), transparent 60%), #07090f;
    border: 1.6px solid rgba(255, 208, 0, 0.78);
    border-radius: 26px;
    padding: 18px 20px 20px;
    box-shadow: 0 20px 55px rgba(0, 0, 0, 0.85), 0 0 36px rgba(255, 208, 0, 0.22);
    text-align: center;
    color: #f8fafc;
    overflow: hidden;
}

.bj-intro-bg-glow {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(7, 9, 15, 0.65) 0%, rgba(7, 9, 15, 0.35) 40%, rgba(7, 9, 15, 0.92) 100%);
    pointer-events: none;
}

.bj-intro-card > * {
    position: relative;
    z-index: 2;
}

.bj-intro-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.bj-intro-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: left;
}

.bj-intro-crest {
    position: relative;
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.bj-intro-ring {
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    border: 2px solid rgba(255, 208, 0, 0.65);
    animation: bjRingExpand 1.8s ease-out infinite;
}

@keyframes bjRingExpand {
    0% { transform: scale(0.8); opacity: 0.7; }
    100% { transform: scale(1.38); opacity: 0; }
}

.bj-intro-crest-inner {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #0a0e18;
    border: 1.5px solid #ffd000;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Orbitron', sans-serif;
    font-weight: 900;
    font-size: 13px;
    color: #ffd000;
}

.bj-intro-brand-title {
    font-family: 'Orbitron', sans-serif;
    font-weight: 800;
    font-size: 14px;
    color: #ffffff;
}

.bj-intro-brand-title span {
    color: #ffd000;
}

.bj-intro-brand-sub {
    font-size: 9.5px;
    color: #cbd5e1;
    letter-spacing: 0.8px;
    font-weight: 700;
}

.bj-intro-close {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: rgba(20, 27, 45, 0.9);
    border: 1px solid rgba(255, 208, 0, 0.45);
    color: #ffffff;
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}

.bj-intro-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin: 18px auto 14px;
    padding: 6px 14px;
    border-radius: 999px;
    background: rgba(19, 26, 43, 0.9);
    border: 1px solid rgba(255, 208, 0, 0.55);
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.8px;
    color: #ffffff;
}

.bj-intro-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #ffd000;
}

.bj-intro-headline {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-family: 'Orbitron', sans-serif;
    line-height: 1.05;
    margin: 4px 0 14px;
}

.bj-intro-w1 {
    font-size: 24px;
    font-weight: 800;
    color: #ffffff;
    text-shadow: 0 0 16px rgba(255, 208, 0, 0.45);
}

.bj-intro-w2 {
    font-size: 42px;
    font-weight: 900;
    color: #ffd000;
    text-shadow: 0 0 24px rgba(255, 208, 0, 0.7);
}

.bj-intro-w3 {
    font-size: 36px;
    font-weight: 900;
    color: #ffd000;
    text-shadow: 0 0 20px rgba(245, 158, 11, 0.6);
}

.bj-intro-w4 {
    font-size: 30px;
    font-weight: 900;
    letter-spacing: 3px;
    color: #fff4b8;
    text-shadow: 0 0 18px rgba(255, 208, 0, 0.6);
}

.bj-intro-tagline {
    font-size: 14px;
    font-weight: 700;
    line-height: 1.5;
    color: #f8fafc;
    margin: 0 0 18px;
}

.bj-intro-tagline span {
    color: #ffd000;
}

.bj-intro-btn-primary,
.bj-intro-btn-secondary {
    width: 100%;
    height: 50px;
    border-radius: 14px;
    font-weight: 800;
    font-size: 13.5px;
    letter-spacing: 0.5px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.bj-intro-btn-primary {
    background: #ffd000;
    color: #07090f;
    border: none;
    box-shadow: 0 6px 22px rgba(255, 208, 0, 0.35);
    margin-bottom: 10px;
}

.bj-intro-btn-secondary {
    background: rgba(13, 18, 31, 0.88);
    color: #ffffff;
    border: 1.2px solid rgba(255, 208, 0, 0.55);
}

.bj-intro-btn-secondary i {
    color: #ffd000;
}

.bj-intro-footer {
    margin-top: 16px;
    font-size: 10px;
    letter-spacing: 1px;
    color: #94a3b8;
    font-weight: 700;
}

/* ================= TOP STORE HEADER BAR ================= */
.bj-topbar {
    position: sticky;
    top: 0;
    z-index: 1200;
    width: 100%;
    background: rgba(7, 9, 15, 0.94);
    border-bottom: 1px solid rgba(255, 208, 0, 0.35);
    padding: 9px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.bj-topbar-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
}

.bj-topbar-logo {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 208, 0, 0.22), #0a0e18 75%);
    border: 1.5px solid rgba(255, 208, 0, 0.75);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Orbitron', sans-serif;
    font-weight: 900;
    font-size: 13px;
    color: #ffd000;
    flex-shrink: 0;
}

.bj-topbar-name-row {
    display: flex;
    align-items: center;
    gap: 6px;
}

.bj-topbar-name {
    font-family: 'Orbitron', sans-serif;
    font-weight: 800;
    font-size: 16px;
    letter-spacing: 1px;
    color: #ffffff;
}

.bj-topbar-name .bj-gold {
    color: #ffd000;
}

.bj-topbar-pill {
    background: rgba(255, 208, 0, 0.16);
    border: 1px solid rgba(255, 208, 0, 0.5);
    color: #ffd000;
    border-radius: 6px;
    padding: 2px 6px;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.5px;
}

.bj-topbar-domain {
    font-size: 10px;
    color: #94a3b8;
    font-weight: 600;
}

.bj-topbar-actions {
    display: flex;
    align-items: center;
    gap: 8px;
}

.bj-top-btn {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #141824;
    border: 1.2px solid rgba(255, 208, 0, 0.55);
    color: #ffd000;
    font-size: 17px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s ease, background-color 0.2s ease;
}

.bj-top-btn:hover {
    transform: scale(1.07);
    background: #ffd000;
    color: #07090f;
}

.bj-top-btn.playing {
    background: #ffd000;
    color: #07090f;
    box-shadow: 0 0 14px rgba(255, 208, 0, 0.6);
}

/* ================= LIGHT THEME ================= */
body.light-theme {
    background-color: #f4f6fa;
    color: #0f172a;
}

body.light-theme .bj-topbar {
    background: rgba(255, 255, 255, 0.96);
    border-bottom-color: #e2e8f0;
}

body.light-theme .bj-topbar-name {
    color: #0f172a;
}

body.light-theme .bj-top-btn {
    background: #f1f5f9;
    color: #b45309;
    border-color: #f59e0b;
}

body.light-theme .side-nav {
    background: rgba(255, 255, 255, 0.96);
    box-shadow: 0 4px 24px rgba(15, 23, 42, 0.14);
}

body.light-theme .nav-icon {
    color: #475569;
}

body.light-theme .nav-icon:hover,
body.light-theme .nav-icon.active {
    background: #ffd000;
    color: #07090f;
}

body.light-theme .diamond-card,
body.light-theme .membership-card,
body.light-theme .about-section,
body.light-theme .order-container,
body.light-theme .yellow-feature-card,
body.light-theme .stat-card {
    background: #ffffff;
    border-color: #e2e8f0;
    color: #0f172a;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
}

body.light-theme .diamond-card h3,
body.light-theme .membership-card h3 {
    color: #b45309;
}

body.light-theme .yellow-feature-card h3 {
    color: #b45309;
}

body.light-theme .yellow-feature-card p,
body.light-theme .stat-label {
    color: #475569;
}

body.light-theme .stat-number,
body.light-theme .stat-number-suffix,
body.light-theme .stat-icon,
body.light-theme .yellow-feature-card i {
    color: #d97706;
    text-shadow: none;
}

body.light-theme .trust-text {
    color: #1e293b;
    background: rgba(255, 208, 0, 0.14);
}

body.light-theme .ez-section,
body.light-theme .bj-pay-locked-panel,
body.light-theme .bj-pay-card {
    background: #f8fafc;
    border-color: #cbd5e1;
}

body.light-theme .bj-pay-label {
    color: #0f172a;
}

body.light-theme .bj-pay-locked-panel .bj-locked-title,
body.light-theme .bj-pay-locked-panel .bj-locked-sub {
    color: #b45309;
}

body.light-theme .ez-number {
    background: #ffffff;
    color: #0f172a;
}

body.light-theme .bj-after-pay-box span {
    color: #b45309;
}

body.light-theme .bj-after-pay-box strong {
    color: #92400e;
}

body.light-theme .order-container .form-group input[type="text"],
body.light-theme .order-container .form-group input[type="number"],
body.light-theme .order-container .form-group input[type="file"],
body.light-theme .order-container .form-group select {
    background: #ffffff !important;
    color: #0f172a !important;
    border-color: #d97706;
}

body.light-theme .order-container .form-group label {
    color: #b45309;
}

body.light-theme .bj-hero-welcome-top {
    color: #0f172a;
}

body.light-theme .bj-hero-welcome-brand {
    color: #d97706;
    text-shadow: none;
}

body.light-theme .story-text {
    color: #0f172a;
    background: rgba(255, 208, 0, 0.08);
    border-left-color: #d97706;
}

body.light-theme .about-section p {
    color: #334155;
}

body.light-theme #bajiya-reviews-section {
    background: linear-gradient(180deg, rgba(248, 250, 252, 0.96) 0%, #f1f5f9 100%);
    color: #0f172a;
    border-top-color: #e2e8f0;
}

body.light-theme .bj-rev-title span {
    color: #d97706;
    text-shadow: none;
}

body.light-theme .bj-rev-sub {
    color: #64748b;
}

body.light-theme .bj-rev-card {
    background: #ffffff;
    border-color: #e2e8f0;
    box-shadow: 0 2px 12px rgba(15, 23, 42, 0.06);
}

body.light-theme .bj-rev-name {
    color: #0f172a;
}

body.light-theme .bj-rev-quote {
    color: #1e293b;
}

/* ================= SIDE / BOTTOM NAVIGATION ================= */
.side-nav {
    position: fixed;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    flex-direction: column;
    gap: 14px;
    background: rgba(14, 19, 32, 0.95);
    border: 1px solid rgba(255, 208, 0, 0.35);
    padding: 14px 10px;
    border-radius: 40px;
    box-shadow: 0 0 24px rgba(255, 208, 0, 0.25);
    z-index: 1000;
}

.nav-icon {
    position: relative;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #94a3b8;
    border-radius: 50%;
    transition: all 0.25s ease;
    cursor: pointer;
    background: none;
    border: none;
    font-size: 21px;
}

.nav-icon span {
    position: absolute;
    right: 60px;
    background: #ffd000;
    color: #07090f;
    padding: 5px 12px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 700;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: 0.25s;
}

.nav-icon:hover {
    background: #ffd000;
    color: #07090f;
    transform: scale(1.08);
}

.nav-icon:hover span {
    opacity: 1;
    right: 66px;
}

.nav-icon.active {
    background: #ffd000;
    color: #07090f;
    box-shadow: 0 0 16px rgba(255, 208, 0, 0.7);
}

/* ================= MAIN CONTENT ================= */
.content {
    position: relative;
    z-index: 5;
    flex: 1;
    margin-right: 90px;
    padding: 26px 28px 60px;
    width: calc(100% - 90px);
}

.page {
    display: none;
    animation: bjFadeIn 0.35s ease;
}

.page.active-page {
    display: block;
}

@keyframes bjFadeIn {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
}

.page-header {
    text-align: center;
    margin-bottom: 28px;
}

.store-name {
    font-family: 'Orbitron', 'Archivo Black', sans-serif;
    font-size: 2.1rem;
    font-weight: 800;
    color: #ffffff;
    text-shadow: 0 0 12px rgba(255, 208, 0, 0.45);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}

body.light-theme .store-name {
    color: #0f172a;
    text-shadow: none;
}

.bj-hero-welcome-title {
    display: block !important;
    font-family: 'Orbitron', 'Rajdhani', sans-serif !important;
    text-align: center !important;
    margin: 6px auto 14px !important;
    line-height: 1.24 !important;
    text-transform: uppercase !important;
    letter-spacing: 1.4px !important;
}

.bj-hero-welcome-top {
    display: inline-block;
    font-size: 0.56em;
    font-weight: 800;
    letter-spacing: 4px;
    color: #f8fafc;
    text-shadow: 0 2px 12px rgba(255, 208, 0, 0.35);
    margin-bottom: 4px;
}

.bj-hero-welcome-brand {
    display: inline-block;
    font-size: 1.06em;
    font-weight: 900;
    letter-spacing: 1.6px;
    color: #ffd000;
    text-shadow: 0 2px 12px rgba(255, 208, 0, 0.55), 0 0 22px rgba(245, 158, 11, 0.35);
}

/* Banner Slider */
.slider-container {
    max-width: 640px;
    margin: 0 auto 28px;
    position: relative;
    border-radius: 18px;
    overflow: hidden;
    border: 1.5px solid rgba(255, 208, 0, 0.45);
    box-shadow: 0 0 30px rgba(255, 208, 0, 0.25);
}

#slider-image {
    width: 100%;
    height: auto;
    display: block;
}

.slider-indicators {
    position: absolute;
    bottom: 14px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 10px;
}

.dot {
    width: 11px;
    height: 11px;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    cursor: pointer;
    transition: 0.25s;
}

.dot.active {
    background: #ffd000;
    transform: scale(1.25);
}

/* Home Categories & Feature Cards */
.home-categories {
    text-align: center;
    margin-top: 28px;
}

.best-experience {
    font-family: 'Orbitron', 'Poppins', sans-serif;
    font-size: 1.7rem;
    font-weight: 800;
    margin: 20px 0 14px;
    color: #ffd000;
    text-transform: uppercase;
    letter-spacing: 1.4px;
    text-shadow: 0 2px 12px rgba(255, 208, 0, 0.25);
}

body.light-theme .best-experience {
    color: #d97706;
    text-shadow: none;
}

.trust-text {
    font-size: 1.02rem;
    font-weight: 500;
    max-width: 780px;
    margin: 0 auto;
    line-height: 1.6;
    color: #e2e8f0;
    background: rgba(14, 19, 32, 0.85);
    border: 1px solid rgba(255, 208, 0, 0.22);
    padding: 15px 22px;
    border-radius: 20px;
    display: inline-block;
}

.yellow-feature-grid {
    display: flex;
    justify-content: center;
    gap: 22px;
    flex-wrap: wrap;
    margin: 34px auto 26px;
}

.yellow-feature-card {
    background: linear-gradient(145deg, #161c2e, #0e1320);
    padding: 24px 18px;
    border-radius: 18px;
    width: 220px;
    text-align: center;
    transition: 0.25s;
    border: 1px solid rgba(255, 208, 0, 0.5);
    box-shadow: 0 0 18px rgba(255, 208, 0, 0.18);
}

.yellow-feature-card:hover {
    transform: translateY(-6px);
    border-color: #ffd000;
    box-shadow: 0 10px 26px rgba(255, 208, 0, 0.35);
}

.yellow-feature-card i {
    font-size: 38px;
    color: #ffd000;
    margin-bottom: 14px;
}

.yellow-feature-card h3 {
    color: #ffd000;
    font-size: 1.12rem;
    margin: 6px 0;
    font-weight: 800;
}

.yellow-feature-card p {
    font-size: 0.86rem;
    color: #cbd5e1;
}

/* Stats Section */
.stats-container {
    max-width: 1120px;
    margin: 26px auto 12px;
    padding: 12px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 18px;
}

.stat-card {
    background: #0e1320;
    border-radius: 22px;
    padding: 24px 18px;
    text-align: center;
    min-width: 185px;
    flex: 1;
    max-width: 250px;
    border: 1px solid rgba(255, 208, 0, 0.38);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
    transition: 0.3s;
}

.stat-card:hover {
    transform: translateY(-6px);
    border-color: #ffd000;
    box-shadow: 0 12px 30px rgba(255, 208, 0, 0.28);
}

.stat-icon {
    font-size: 2.8rem;
    color: #ffd000;
    margin-bottom: 14px;
}

.stat-number {
    font-size: 2.3rem;
    font-weight: 800;
    font-family: 'Orbitron', sans-serif;
    color: #ffd000;
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 4px;
}

.stat-number-suffix {
    font-size: 1.25rem;
    font-weight: 700;
    color: #ffd000;
}

.stat-label {
    font-size: 0.92rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1.2px;
    color: #cbd5e1;
    margin-top: 10px;
}

/* ================= LOVED BY GAMERS MARQUEE ================= */
#bajiya-reviews-section {
    position: relative;
    z-index: 5;
    width: 100%;
    margin-top: 32px;
    background: linear-gradient(180deg, rgba(7, 9, 15, 0.92) 0%, #07090f 100%);
    color: #f8fafc;
    padding: 36px 0 42px;
    border-top: 1px solid rgba(255, 208, 0, 0.35);
    border-radius: 22px;
    overflow: hidden;
}

#bajiya-reviews-section:not(.bj-in-view) .bj-marquee-track {
    animation-play-state: paused !important;
}

.bj-rev-header {
    text-align: center;
    padding: 0 16px 20px;
}

.bj-rev-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 25px;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
}

.bj-rev-title span {
    color: #ffd000;
    text-shadow: 0 0 16px rgba(255, 208, 0, 0.4);
}

.bj-rev-sub {
    font-size: 11px;
    letter-spacing: 1.8px;
    color: #94a3b8;
    margin-top: 6px;
    text-transform: uppercase;
    font-weight: 700;
}

.bj-marquee-wrap {
    overflow: hidden;
    width: 100%;
    margin: 10px 0;
}

.bj-marquee-track {
    display: flex;
    gap: 12px;
    width: max-content;
}

.bj-track-left {
    animation: bjScrollLeft 32s linear infinite;
}

.bj-track-right {
    animation: bjScrollRight 34s linear infinite;
}

.bj-marquee-wrap:hover .bj-marquee-track,
.bj-marquee-wrap:active .bj-marquee-track {
    animation-play-state: paused;
}

@keyframes bjScrollLeft {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
}

@keyframes bjScrollRight {
    0% { transform: translateX(-50%); }
    100% { transform: translateX(0); }
}

.bj-rev-card {
    width: 256px;
    flex-shrink: 0;
    background: #0e1320;
    border: 1px solid rgba(255, 208, 0, 0.32);
    border-radius: 16px;
    padding: 14px;
    text-align: left;
}

.bj-rev-top {
    display: flex;
    align-items: center;
    gap: 10px;
}

.bj-rev-avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    flex-shrink: 0;
    background: rgba(255, 208, 0, 0.18);
    color: #ffd000;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 14px;
}

.bj-rev-name-row {
    display: flex;
    align-items: center;
    gap: 4px;
}

.bj-rev-name {
    font-weight: 700;
    font-size: 13px;
    color: #ffffff;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 155px;
}

.bj-rev-verified-icon {
    display: inline-flex;
    flex-shrink: 0;
}

.bj-rev-badge {
    font-size: 9px;
    color: #94a3b8;
    font-weight: 700;
    letter-spacing: 0.5px;
    margin-top: 1px;
}

.bj-rev-quote {
    margin: 10px 0 8px;
    font-size: 13px;
    color: #e2e8f0;
    line-height: 1.4;
    height: 38px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
}

.bj-rev-stars {
    display: flex;
    gap: 2px;
    align-items: center;
}

.bj-add-wrap {
    text-align: center;
    margin-top: 22px;
}

.bj-add-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: #ffd000;
    color: #07090f;
    border: none;
    border-radius: 12px;
    padding: 13px 24px;
    font-weight: 800;
    font-size: 13px;
    letter-spacing: 0.8px;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(255, 208, 0, 0.28);
}

/* ================= DIAMOND & MEMBERSHIP GRIDS ================= */
.bj-title-icon-wrap {
    width: 32px;
    height: 32px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.bj-title-icon-wrap img {
    width: 32px;
    height: 32px;
    object-fit: contain;
    border-radius: 6px;
}

.products h2 {
    text-align: center;
    margin-bottom: 26px;
    font-size: 1.7rem;
    color: #ffd000;
    font-family: 'Orbitron', sans-serif;
    font-weight: 700;
}

.diamond-grid,
.membership-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 18px;
    max-width: 1120px;
    margin: 0 auto;
}

.diamond-card,
.membership-card {
    background: #0e1320;
    border-radius: 16px;
    padding: 14px;
    text-align: center;
    border: 1px solid rgba(255, 208, 0, 0.28);
    transition: 0.25s;
    cursor: pointer;
}

.diamond-card:hover,
.membership-card:hover {
    transform: translateY(-5px) scale(1.02);
    border-color: #ffd000;
    box-shadow: 0 10px 22px rgba(255, 208, 0, 0.28);
}

.diamond-card img {
    width: 82px;
    height: auto;
    margin: 0 auto 10px;
    display: block;
}

.membership-card img {
    width: 90%;
    max-width: 110px;
    border-radius: 10px;
    margin: 0 auto 10px;
    display: block;
}

.diamond-card h3,
.membership-card h3 {
    color: #ffd000;
    font-size: 1rem;
    margin: 8px 0 6px;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    font-weight: 700;
}

.diamond-btn,
.price-btn {
    background: #ffd000;
    color: #07090f;
    border: none;
    padding: 9px 18px;
    border-radius: 30px;
    font-weight: 800;
    font-size: 0.9rem;
    cursor: pointer;
    width: 100%;
    transition: 0.2s;
}

.diamond-btn:hover,
.price-btn:hover {
    background: #f59e0b;
    box-shadow: 0 0 14px rgba(255, 208, 0, 0.55);
}

/* ================= ORDER PAGE + PAYMENT SLIDER ================= */
.order-container {
    max-width: 540px;
    margin: 0 auto;
    background: #0e1320;
    padding: 28px 22px;
    border-radius: 22px;
    border: 1.5px solid rgba(255, 208, 0, 0.4);
    box-shadow: 0 12px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(255, 208, 0, 0.14);
}

.order-container h2 {
    color: #ffd000;
    margin-bottom: 14px;
    text-align: center;
    font-size: 1.75rem;
    font-weight: 800;
}

.bj-pay-section {
    margin: 2px 0 14px;
    text-align: center;
}

.bj-pay-slider {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    padding: 12px 10px 10px;
    scrollbar-width: none;
}

.bj-pay-slider::-webkit-scrollbar {
    display: none;
}

.bj-pay-card {
    position: relative;
    flex: 0 0 122px;
    background: #141824;
    border: 1.5px solid #2b344a;
    border-radius: 18px;
    padding: 14px 8px 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7px;
    cursor: pointer;
    user-select: none;
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
}

.bj-pay-card:active {
    transform: scale(0.96);
}

.bj-pay-card.bj-pay-active {
    background: linear-gradient(180deg, rgba(255, 208, 0, 0.14) 0%, #141824 100%);
    border: 2px solid #ffd000;
    box-shadow: 0 0 22px rgba(255, 208, 0, 0.45), inset 0 0 12px rgba(255, 208, 0, 0.14);
}

.bj-pay-card.bj-pay-soon {
    opacity: 0.56;
    filter: grayscale(0.7);
    border-color: rgba(148, 163, 184, 0.28);
}

.bj-pay-card.bj-pay-soon.bj-pay-tapped {
    opacity: 0.74;
    border-color: #64748b;
    box-shadow: 0 0 12px rgba(148, 163, 184, 0.25);
}

.bj-pay-badge {
    position: absolute;
    top: -8px;
    right: 8px;
    padding: 3px 8px;
    border-radius: 999px;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    z-index: 2;
}

.bj-pay-badge-avail {
    background: #10b981;
    color: #ffffff;
    box-shadow: 0 2px 10px rgba(16, 185, 129, 0.55);
}

.bj-pay-badge-soon {
    background: #475569;
    color: #e2e8f0;
    border: 1px solid #64748b;
}

.bj-pay-logo-box {
    width: 72px;
    height: 72px;
    border-radius: 14px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0b0e17;
}

.bj-pay-card.bj-pay-active .bj-pay-logo-box {
    border: 1.5px solid #ffd000;
    box-shadow: 0 0 14px rgba(255, 208, 0, 0.35);
}

.bj-pay-logo-box img,
.bj-pay-logo-box svg {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.bj-pay-label {
    font-size: 13px;
    font-weight: 700;
    color: #ffffff;
}

.bj-pay-card.bj-pay-active .bj-pay-label {
    color: #ffd000;
}

.bj-pay-swipe-hint {
    font-size: 11px;
    color: #94a3b8;
    font-weight: 600;
    letter-spacing: 0.4px;
    margin-top: 2px;
}

.bj-pay-dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-top: 8px;
}

.bj-pay-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #334155;
    transition: width 0.2s ease, background-color 0.2s ease;
}

.bj-pay-dot.active {
    width: 18px;
    border-radius: 999px;
    background: #ffd000;
}

/* Unselected / Coming Soon Locked Box */
.bj-pay-locked-panel {
    background: #141824;
    border: 1px solid rgba(148, 163, 184, 0.34);
    border-radius: 18px;
    padding: 20px 16px;
    margin: 14px 0 6px;
    text-align: center;
}

.bj-locked-title {
    color: #ffd000;
    font-weight: 800;
    font-size: 15px;
}

.bj-locked-sub {
    color: #ffd000;
    font-size: 13px;
    font-weight: 700;
    margin-top: 6px;
}

.bj-pay-locked-btn {
    margin-top: 12px;
    background: #ffd000;
    color: #07090f;
    border: none;
    border-radius: 999px;
    padding: 10px 22px;
    font-weight: 800;
    font-size: 13px;
    cursor: pointer;
}

/* eZ Cash Number Card & After Payment Box */
.ez-section {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 208, 0, 0.28);
    padding: 18px 16px;
    border-radius: 18px;
    margin-bottom: 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
}

.ez-number {
    font-size: 1.55rem;
    font-weight: 900;
    color: #ffd000;
    letter-spacing: 2px;
    background: #07090f;
    padding: 12px 24px;
    border-radius: 999px;
    border: 1.5px solid #ffd000;
    font-family: 'Orbitron', monospace;
}

.copy-btn {
    background: #ffd000;
    color: #07090f;
    border: none;
    padding: 10px 28px;
    border-radius: 999px;
    font-weight: 800;
    font-size: 1rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: 0.2s;
}

.copy-btn:hover {
    background: #f59e0b;
    transform: scale(1.04);
}

.copy-message {
    color: #34d399;
    font-size: 0.85rem;
    font-weight: 700;
    opacity: 0;
    transition: opacity 0.25s ease;
}

.copy-message.show {
    opacity: 1;
}

.bj-after-pay-box {
    margin: 0 0 18px;
    background: rgba(255, 208, 0, 0.08);
    border: 1px solid rgba(255, 208, 0, 0.38);
    border-left: 4px solid #ffd000;
    border-radius: 14px;
    padding: 13px 14px;
    text-align: left;
    font-size: 13px;
    line-height: 1.55;
}

.bj-after-pay-box strong {
    color: #ffd000;
    display: block;
    margin-bottom: 4px;
    font-size: 13.5px;
    font-weight: 800;
}

.bj-after-pay-box span {
    color: #ffd000;
    font-weight: 700;
}

/* Order Form */
.order-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.order-container .form-group {
    display: flex;
    flex-direction: column;
    gap: 7px;
}

.order-container .form-group label {
    color: #ffd000;
    font-size: 0.88rem;
    letter-spacing: 0.5px;
    font-weight: 800;
    text-transform: uppercase;
    display: inline-flex;
    align-items: center;
    gap: 8px;
}

.order-container .form-group input[type="text"],
.order-container .form-group input[type="number"],
.order-container .form-group input[type="file"],
.order-container .form-group select {
    background: #07090f !important;
    border: 1.5px solid rgba(255, 208, 0, 0.65);
    border-radius: 16px;
    padding: 13px 16px;
    color: #ffffff !important;
    font-weight: 600;
    font-size: 0.96rem;
    width: 100%;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.order-container .form-group input:focus,
.order-container .form-group select:focus {
    outline: none;
    border-color: #ffd000;
    box-shadow: 0 0 0 3px rgba(255, 208, 0, 0.3);
}

.order-container .form-group select option {
    background-color: #07090f;
    color: #ffd000;
}

.bj-upload-hint {
    color: #ffd000;
    opacity: 0.85;
    font-size: 12px;
}

.submit-btn {
    background: #ffd000;
    color: #07090f;
    border: none;
    padding: 14px 28px;
    border-radius: 14px;
    font-weight: 900;
    font-size: 1.1rem;
    cursor: pointer;
    margin-top: 8px;
    transition: 0.2s;
}

.submit-btn:hover {
    background: #f59e0b;
    transform: translateY(-2px);
    box-shadow: 0 8px 22px rgba(255, 208, 0, 0.35);
}

.bj-auto-note {
    text-align: center;
    margin-top: 16px;
    color: #ffd000;
    font-size: 0.9rem;
    font-weight: 600;
}

/* ================= ABOUT PAGE ================= */
.about-section {
    max-width: 800px;
    margin: 0 auto;
    background: #0e1320;
    padding: 34px 28px;
    border-radius: 22px;
    border: 1px solid rgba(255, 208, 0, 0.32);
}

.about-section h2 {
    color: #ffd000;
    margin: 18px 0 10px;
}

.about-section p {
    line-height: 1.8;
    color: #cbd5e1;
}

.about-section p i {
    color: #ffd000;
    width: 26px;
}

.story-text {
    font-weight: 600;
    font-size: 1rem;
    line-height: 1.75;
    background: rgba(7, 9, 15, 0.72);
    padding: 20px 22px;
    border-radius: 20px;
    margin: 12px 0 22px;
    border-left: 4px solid #ffd000;
    color: #ffffff;
}

.bj-story-heading {
    color: #ffd000;
    font-weight: 800;
    letter-spacing: 0.6px;
}

.bj-story-subheading {
    color: #ffd000;
    font-weight: 800;
    font-size: 1.06em;
}

.social-buttons {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 16px;
    margin: 26px 0;
}

.social-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    color: #ffffff;
    border: none;
    padding: 14px 28px;
    border-radius: 50px;
    font-size: 1.15rem;
    font-weight: 700;
    text-decoration: none;
    flex: 1 1 200px;
    transition: 0.25s;
}

.social-btn:hover {
    transform: translateY(-4px);
}

.whatsapp-btn {
    background: #25d366;
    color: #07090f;
}

.telegram-btn {
    background: #0088cc;
}

/* ================= COMING SOON POPUP & REVIEW MODAL ================= */
#bj-pay-toast {
    position: fixed;
    inset: 0;
    background: rgba(4, 6, 11, 0.8);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 2147483600;
    padding: 18px;
}

#bj-pay-toast.show {
    display: flex;
}

.bj-pay-popup-card {
    width: 100%;
    max-width: 345px;
    background: #0e1320;
    border: 2px solid #ffd000;
    border-radius: 20px;
    padding: 22px 18px;
    text-align: center;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.75), 0 0 26px rgba(255, 208, 0, 0.35);
}

.bj-pay-modal-title {
    color: #ffd000;
    font-weight: 800;
    font-size: 15.5px;
    letter-spacing: 0.8px;
}

.bj-pay-popup-body {
    font-size: 12.5px;
    font-weight: 600;
    margin-top: 10px;
    line-height: 1.55;
    text-align: left;
}

.bj-pay-list-box {
    background: #07090f;
    border: 1px solid rgba(255, 208, 0, 0.28);
    border-radius: 12px;
    padding: 10px 12px;
}

.bj-pay-avail-row {
    color: #34d399;
    font-weight: 800;
    font-size: 13px;
    background: rgba(16, 185, 129, 0.14);
    border: 1px solid rgba(16, 185, 129, 0.35);
    border-radius: 8px;
    padding: 5px 8px;
    margin-bottom: 6px;
}

.bj-pay-soon-row {
    color: #cbd5e1;
    margin-top: 3px;
    padding: 0 4px;
}

.bj-pay-soon-row span {
    color: #94a3b8;
}

.bj-pay-yellow-notice {
    margin-top: 10px;
    background: rgba(255, 208, 0, 0.14);
    border: 1.5px solid #ffd000;
    border-radius: 12px;
    padding: 12px;
}

.bj-pay-yellow-notice p {
    margin: 0;
    color: #ffd000;
    font-weight: 800;
    font-size: 12.5px;
    line-height: 1.56;
}

.bj-pay-yellow-notice p + p {
    margin-top: 8px;
}

.bj-pay-popup-btn {
    margin-top: 14px;
    background: #ffd000;
    color: #07090f;
    border: none;
    border-radius: 999px;
    padding: 10px 26px;
    font-weight: 800;
    font-size: 13px;
    cursor: pointer;
}

.bj-modal-bg {
    position: fixed;
    inset: 0;
    background: rgba(4, 6, 11, 0.82);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 2147483500;
    padding: 16px;
}

.bj-modal-bg.show {
    display: flex;
}

.bj-modal-card {
    width: 100%;
    max-width: 380px;
    background: #0e1320;
    border: 1.5px solid #ffd000;
    border-radius: 18px;
    padding: 20px;
    color: #ffffff;
}

.bj-modal-title {
    font-weight: 800;
    font-size: 17px;
    color: #ffd000;
}

.bj-modal-sub {
    font-size: 12px;
    color: #94a3b8;
    margin-top: 4px;
}

.bj-star-picker {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin: 12px 0 4px;
}

.bj-star-pick-btn {
    background: transparent;
    border: none;
    padding: 4px;
    cursor: pointer;
    font-size: 24px;
    line-height: 1;
}

.bj-modal-card input,
.bj-modal-card textarea {
    width: 100%;
    margin-top: 10px;
    padding: 11px 12px;
    border-radius: 10px;
    background: #161e31;
    border: 1px solid #26324d;
    color: #ffffff;
    font-size: 14px;
}

.bj-modal-actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    margin-top: 14px;
}

.bj-cancel-btn {
    background: transparent;
    color: #94a3b8;
    border: 1px solid #26324d;
    border-radius: 10px;
    padding: 10px 16px;
    font-weight: 700;
    cursor: pointer;
}

.bj-modal-post-btn {
    padding: 10px 18px;
}

/* ================= ORDER PROCESSING MODAL ================= */
.processing-overlay {
    position: fixed;
    inset: 0;
    background: rgba(4, 6, 11, 0.85);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    visibility: hidden;
    opacity: 0;
    transition: visibility 0.2s, opacity 0.2s;
}

.processing-overlay.active {
    visibility: visible;
    opacity: 1;
}

.processing-card {
    background: #0e1320;
    padding: 36px 26px;
    border-radius: 24px;
    text-align: center;
    max-width: 380px;
    width: 90%;
    box-shadow: 0 0 40px rgba(255, 208, 0, 0.4);
    border: 1.5px solid #ffd000;
}

.processing-message {
    font-weight: 800;
    font-size: 1.15rem;
    color: #ffd000;
    margin-bottom: 6px;
}

.processing-detail {
    font-size: 0.9rem;
    color: #cbd5e1;
}

.spinner {
    width: 68px;
    height: 68px;
    margin: 0 auto 18px;
    border: 7px solid rgba(255, 208, 0, 0.28);
    border-top: 7px solid #ffd000;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

/* ================= MOBILE RESPONSIVE ================= */
@media (max-width: 768px) {
    .content {
        margin-right: 0;
        padding: 18px 14px 104px;
        width: 100%;
    }
    .page-header {
        margin-bottom: 22px;
    }
    .store-name {
        font-size: 1.6rem;
    }
    .best-experience {
        font-size: 1.25rem;
    }
    .side-nav {
        flex-direction: row;
        top: auto;
        bottom: 14px;
        right: 50%;
        transform: translateX(50%);
        padding: 8px 12px;
        gap: 10px;
    }
    .nav-icon {
        width: 44px;
        height: 44px;
        font-size: 18px;
    }
    .nav-icon span {
        display: none;
    }
    .stat-number {
        font-size: 1.85rem;
    }
    .stat-card {
        min-width: 145px;
        padding: 18px 12px;
    }
    .order-container {
        padding: 22px 14px;
    }
    .ez-number {
        font-size: 1.3rem;
        padding: 10px 20px;
    }
}
