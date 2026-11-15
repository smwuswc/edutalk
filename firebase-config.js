// ============================================================
//  온라인 SW강좌 소통관 — 사이트 설정 파일
//  이 파일만 고치면 됩니다. (index.html은 수정하지 않아도 됩니다)
//
//  · firebase { ... } : Firebase 콘솔의 웹 앱 설정값 (입력 완료)
//  · shortUrl         : 대표 단축주소. 비워두면 현재 사이트 주소가 사용됩니다.
//                       bit.ly 새 주소를 만들었다면 여기에 입력하세요.
//
//  ※ 이 값들은 비밀번호가 아니라 "사이트 주소표" 같은 공개 정보입니다.
//    실제 보안은 Firebase의 보안 규칙(firestore.rules)이 담당합니다.
// ============================================================
window.SITE_CONFIG = {
  firebase: {
    apiKey: "AIzaSyDYSCK-RzbrXMLTVlxsQVKuMsA7wgwy0_Y",
    authDomain: "swcu-ebf98.firebaseapp.com",
    projectId: "swcu-ebf98",
    storageBucket: "swcu-ebf98.firebasestorage.app",
    messagingSenderId: "1049178282163",
    appId: "1:1049178282163:web:7ceb2342e6dbc1fbd8b8c6"
  },
  // 채널 공유(QR코드)에 표시할 대표 주소. 예: "https://bit.ly/SMWU-edutalk"
  shortUrl: ""
};
