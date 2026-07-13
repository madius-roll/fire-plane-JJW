/* 소방계획서 도우미 — 앱 진입점 */

// 다크모드 토글 (선택적)
const saved = localStorage.getItem('theme');
if (saved) document.documentElement.setAttribute('data-theme', saved);
