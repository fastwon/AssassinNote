// AssassinNote 기본 데이터
// 원칙: 사용자가 넣은 영상에서 확인한 내용만 적는다. 모든 사건·문서에 출처 영상 시각(sources)을 붙인다.
// year: 서기는 양수, 기원전은 음수. approx: true면 "무렵"으로 표시
// month, day: 영상에서 날짜를 확인했을 때만 넣는다 (선택). 예: month: 9, day: 6 → "9월 6일"
// yearVerified: 영상에서 연도를 확인했으면 true (그 시각을 sources에 넣는다). 없거나 false면 화면에 "(추정)"으로 표시
//   1191년은 영상으로 확인되지 않은 추정 연도다.
//   2012년은 현대 파트 모음 이메일 원문으로 확인했다: 레일라는 2007년 9월에 죽었고(29:25), 9월 5일 루시의 메일에 '5년이 지났는데도'라고 나온다(40:09).
// 문서 본문 문법: "## 제목", "- 목록", "> 인용", **굵게**, [[문서id]] 또는 [[문서id|표시할 글자]]

window.AN_DEFAULT_DATA = (function () {
  // 출처 영상 주소
  const AC1_MB1 = "https://youtu.be/MMAiJ7gIm_k";
  const AC1_MB2A = "https://youtu.be/LWPsnQtvODo";
  const AC1_MB2B = "https://youtu.be/HDRiNFUZmJ8";
  const AC1_MB3A = "https://youtu.be/UgmzOiDbGsk";
  const AC1_MB3B = "https://youtu.be/O7dhoc_C6Uo";
  const AC1_MB4A = "https://youtu.be/Q21eIn--rjk";
  const AC1_MB4B = "https://youtu.be/ScOvhNOZqPw";
  const AC1_MB4C = "https://youtu.be/rLNn2kgLmj0";
  const AC1_MB5A = "https://youtu.be/Ugtw4WFhsDQ";
  const AC1_MB5B = "https://youtu.be/BmmiOCGgJ4s";
  const AC1_MB6A = "https://youtu.be/2NzG2BSozPA";
  const AC1_MB6B = "https://youtu.be/DpO8akJfzWU";
  const AC1_MB7 = "https://youtu.be/4jyPP2qUAaU";
  const AC1_MS = "https://youtu.be/NILrq_VsodQ"; // 현대 파트 모음
  const AC2_P1 = "https://youtu.be/y_t8ClMGubQ";
  const AC2_P2 = "https://youtu.be/9c8MLgSc0Kk";
  const AC2_P3 = "https://youtu.be/115WqMlx8mE";
  const AC2_P4 = "https://youtu.be/7uB4HNGuLvo";
  const AC2_P5 = "https://youtu.be/_Pu-Q9bSmy0";
  const AC2_P6 = "https://youtu.be/vPmLOedRGsQ";
  const AC2_P7 = "https://youtu.be/bQY_bYqqS5k";
  const AC2_P8 = "https://youtu.be/VD5TvX6uMHU";
  const AC2_P9 = "https://youtu.be/6Fg8XDaGQV4";
  const AC2_P10 = "https://youtu.be/Pj12kMQiJOk";
  const AC2_P11 = "https://youtu.be/z76WqvojodE";
  const AC2_P12 = "https://youtu.be/gefaWJx13eg";
  const AC2_P13 = "https://youtu.be/cuG6Oo980xM";
  const AC2_P14 = "https://youtu.be/A1IeZZRcNBI";
  const AC2_P15 = "https://youtu.be/LLr9s8xB1O8";
  const AC2_P16 = "https://youtu.be/SkVLmlmG_50";
  const AC2_P17 = "https://youtu.be/l4fuFuvP61A";
  const AC2_P18 = "https://youtu.be/jc2KMpuMhq0";
  const AC2_P19 = "https://youtu.be/DfVxFLIkZAY";
  const AC2_P20 = "https://youtu.be/2QsN6ao3vXc";
  const AC2_P21 = "https://youtu.be/SOaYrUaUsA0";
  const AC2_P22 = "https://youtu.be/Rc2w5G-U2-0";
  const AC2_P23 = "https://youtu.be/E_opjgKrbNI";
  const AC2_P24 = "https://youtu.be/PApUijBI7wk";
  const AC2_P25 = "https://youtu.be/yGlP-xFt9eo";
  const AC2_P26 = "https://youtu.be/8Rhtwn3CYlE";
  const AC2_P27 = "https://youtu.be/gsc_wZiMFrc";
  const AC2_P28 = "https://youtu.be/xPsfTHkWTic";
  const AC2_P29 = "https://youtu.be/ST8aWo5lsVY";
  const AC2_P30 = "https://youtu.be/IpQcytFCKW8";
  const AC2_P31 = "https://youtu.be/UrqeaXQdR44";
  const AC2_P32 = "https://youtu.be/7lEypaALevQ";
  const AC2_P33 = "https://youtu.be/DK3qRUzI8Kw";
  const AC2_MS = "https://youtu.be/XT0KZ5pWM2w"; // 현대 파트 모음
  const ACB_P1 = "https://youtu.be/ctY9KQNAztU";
  const ACB_P2 = "https://youtu.be/4WGhanZDo1E";
  const ACB_P3 = "https://youtu.be/8y7wvpkFTCg";
  const ACB_P4 = "https://youtu.be/RKJsRwfO-Ic";
  const ACB_P5 = "https://youtu.be/Nh8zlyB8mz8";
  const ACB_P6 = "https://youtu.be/tl3dFAatRm8";
  const ACB_P7 = "https://youtu.be/H5mzmob3vy8";
  const ACB_P8 = "https://youtu.be/dI8zQY7jaRM";
  const ACB_P9 = "https://youtu.be/RcCu_o8E_uw";
  const ACB_P10 = "https://youtu.be/IHJn8hHAI1A";
  const ACB_P11 = "https://youtu.be/fQ3BO51_-U4";
  const ACB_P12 = "https://youtu.be/q0oZxGxa4UE";
  const ACB_P13 = "https://youtu.be/i7Ej4RxI3aA";
  const ACB_P14 = "https://youtu.be/iR5noD6XVyA";
  const ACB_P15 = "https://youtu.be/lIZIJcYYvOY";
  const ACB_P16 = "https://youtu.be/3NTt5fZzGyQ";
  const ACB_P17 = "https://youtu.be/0QR7ASSIBfY";
  const ACB_P18 = "https://youtu.be/6Ggo7lj7xRc";
  const ACB_P19 = "https://youtu.be/ZPwgCS-WkCA";
  const ACB_P20 = "https://youtu.be/Ya0gFaukNYk";
  const ACB_P21 = "https://youtu.be/CuKrVaOwkO8";
  const ACB_P22 = "https://youtu.be/BjbfdLDMHlQ";
  const ACB_P23 = "https://youtu.be/gH_bsF25D2Y";
  const ACB_P24 = "https://youtu.be/ZHZaBJoL22g";
  const ACB_P25 = "https://youtu.be/A8MMRi8_A7I";
  const ACB_P26 = "https://youtu.be/tSlaz_p8Sa8";
  const ACB_P27 = "https://youtu.be/keTgrKB0exM";
  const ACB_P28 = "https://youtu.be/6zJi4HsVHdk";
  const ACB_P29 = "https://youtu.be/s-vw_BBAYdE";
  const ACB_P30 = "https://youtu.be/QBW1uroaAGo";
  const ACB_P31 = "https://youtu.be/sv5kZ4jz-Kc";
  const ACB_P32 = "https://youtu.be/c2jlVT0FQwc";
  const ACB_P33 = "https://youtu.be/TlDWhcCEly0";
  const ACB_P34 = "https://youtu.be/_gP78xKDREg";
  const ACB_P35 = "https://youtu.be/8rQkGjcZTTw";
  const ACB_P36 = "https://youtu.be/hbCHPBhste8";
  const ACB_MS = "https://youtu.be/vaqJSvbeJJ0";
  const ACR_P1 = "https://youtu.be/fPpzteWKo5Y";
  const ACR_P2 = "https://youtu.be/6Gq7LujeFd8";
  const ACR_P3 = "https://youtu.be/i8WMdL8BbIM";
  const ACR_P4 = "https://youtu.be/uegsw-Anwq0";
  const ACR_P5 = "https://youtu.be/XxkRlxZz4q4";
  const ACR_P6 = "https://youtu.be/cqbd3T6aMxs";
  const ACR_P7 = "https://youtu.be/Evi8FD2ZFHM";
  const ACR_P8 = "https://youtu.be/EXL2BSWC610";
  const ACR_P9 = "https://youtu.be/OvikeuZG3Gw";
  const ACR_P10 = "https://youtu.be/uyiY_STivRQ";
  const ACR_P11 = "https://youtu.be/fr2vmHqXnc0";
  const ACR_P12 = "https://youtu.be/gBYSsInoKL4";
  const ACR_P13 = "https://youtu.be/vdt5ataFJik";
  const ACR_P14 = "https://youtu.be/d_Q1RKHs9fk";
  const ACR_P15 = "https://youtu.be/eJO_FW8-E2k";
  const ACR_P16 = "https://youtu.be/bHAdTyA3y_8";
  const ACR_P17 = "https://youtu.be/JO9HZecypHs";
  const ACR_P18 = "https://youtu.be/3ElmpapqUks";
  const ACR_P19 = "https://youtu.be/UijSwdSBqlU";
  const ACR_P20 = "https://youtu.be/xRcg73J6GLc";
  const ACR_P21 = "https://youtu.be/v7Fwy6vGflI";
  const ACR_P22 = "https://youtu.be/jtpb3qDvgpc";
  const ACR_P23 = "https://youtu.be/9zyTV5PoxMM";
  const ACR_P24 = "https://youtu.be/uKMkMiELpW4";
  const ACR_P25 = "https://youtu.be/eIH27KS82zc";
  const ACR_P26 = "https://youtu.be/AKxepsCAhK8";
  const ACR_P27 = "https://youtu.be/6e8UJ0Gaisk";
  const ACR_P28 = "https://youtu.be/tUOaxLx1kls";
  const ACR_P29 = "https://youtu.be/jriEJ3CiSdI";
  const ACR_P30 = "https://youtu.be/E-sWCTeF6T4";
  const ACR_P31 = "https://youtu.be/J1GRRDlNOyg";
  const ACR_MS = "https://youtu.be/tTQ74nY5sto";
  const AC3_P1 = "https://youtu.be/hkln_iM5k34";
  const AC3_P2 = "https://youtu.be/-x8AzS2ZCWQ";
  const AC3_P3 = "https://youtu.be/EJ15URyyAMk";
  const AC3_P4 = "https://youtu.be/0XMl2huD5h4";
  const AC3_P5 = "https://youtu.be/P-D1adfFscc";
  const AC3_P6 = "https://youtu.be/OqXvdSKCjjo";
  const AC3_P7 = "https://youtu.be/Q5u26mui4NA";
  const AC3_P8 = "https://youtu.be/crogtg2-lSg";
  const AC3_P9 = "https://youtu.be/ou-p-O0Qcpc";
  const AC3_P10 = "https://youtu.be/Fc0jeufsTzA";
  const AC3_P11 = "https://youtu.be/Sf25mEl4zz4";
  const AC3_P12 = "https://youtu.be/Ld-oantXDek";
  const AC3_P13 = "https://youtu.be/hjAbR9wAcR8";
  const AC3_P14 = "https://youtu.be/dFfy4ju70_0";
  const AC3_P15 = "https://youtu.be/NwKFhy8w_kQ";
  const AC3_P16 = "https://youtu.be/nwi6b_9RYIs";
  const AC3_P17 = "https://youtu.be/-PdMqJp3S40";
  const AC3_P18 = "https://youtu.be/Ta5TeKN7kv8";
  const AC3_P19 = "https://youtu.be/x9I6yoqfPuo";
  const AC3_P20 = "https://youtu.be/HSawjz3Xjn8";
  const AC3_P21 = "https://youtu.be/XA2ag5vUIXU";
  const AC3_P22 = "https://youtu.be/GGASIFajYwI";
  const AC3_P23 = "https://youtu.be/MuPwLT8EAgY";
  const AC3_P24 = "https://youtu.be/p95tBBwJ6xA";
  const AC3_P25 = "https://youtu.be/zsOyAox9o-k";
  const AC3_P26 = "https://youtu.be/k1pu7L3iDac";
  const AC3_P27 = "https://youtu.be/Guy35Ts5vzc";
  const AC3_P28 = "https://youtu.be/tvTOOsEysw4";
  const AC3_P29 = "https://youtu.be/xooGSwNT9gg";
  const AC3_P30 = "https://youtu.be/_8t2FzE2nAg";
  const AC3_P31 = "https://youtu.be/4OeQ3Eow5lU";
  const AC3_P32 = "https://youtu.be/8EPow6PwEbA";
  const AC3_P33 = "https://youtu.be/gIb5-SrCrnc";
  const AC3_P34 = "https://youtu.be/7aWty-dS7PY";
  const AC3_P35 = "https://youtu.be/XJJOMYK7ytc";
  const AC3_TY1 = "https://youtu.be/zbQgeymyKkE";
  const AC3_TY2 = "https://youtu.be/18Y1z-hqwNk";
  const AC3_TY3 = "https://youtu.be/xq5jaVMesaM";
  const AC3_TY4 = "https://youtu.be/2TVW_CBHOYA";
  const AC3_TY5 = "https://youtu.be/CVvBiTmZm-Q";
  const AC3_TY6 = "https://youtu.be/_TXAW-aH_Bs";
  const AC3_TY7 = "https://youtu.be/K5G3tub48EE";
  const AC3_TY8 = "https://youtu.be/H6IUiwZMvDI";
  const AC3_MOD = "https://youtu.be/mJE-5kJ7LQI";
  const ACL_P1 = "https://youtu.be/_9_XsrHPO2s";
  const ACL_P2 = "https://youtu.be/NwV-uhXt2yg";
  const ACL_P3 = "https://youtu.be/kNu-i2dpZP4";
  const ACL_P4 = "https://youtu.be/04hC72j7t6Q";
  const ACL_P5 = "https://youtu.be/VhHPDKIZjFo";
  const ACL_P6 = "https://youtu.be/OORMwaWF2A4";
  const ACL_P7 = "https://youtu.be/ie8O_bSlEE8";
  const ACL_P8 = "https://youtu.be/-CJtOntZ5yk";
  const ACL_P9 = "https://youtu.be/7tYdQW8ihto";
  const ACL_P10 = "https://youtu.be/Au6NntV4Itg";
  const AC4_P1 = "https://youtu.be/t0fBA48vGfI";
  const AC4_P2 = "https://youtu.be/6TBI5-Jd-zs";
  const AC4_P3 = "https://youtu.be/t_wXH-zCCbE";
  const AC4_P4 = "https://youtu.be/73q4dBD0sWg";
  const AC4_P5 = "https://youtu.be/QbwyRFoSU7s";
  const AC4_P6 = "https://youtu.be/aMlctcgTMZc";
  const AC4_P7 = "https://youtu.be/DkKd4WKmqew";
  const AC4_P8 = "https://youtu.be/LHm4bK1n0fk";
  const AC4_P9 = "https://youtu.be/yPlDbgOTVGA";
  const AC4_P10 = "https://youtu.be/1i4qKmo6KxE";
  const AC4_P11 = "https://youtu.be/nufEtlZOrMU";
  const AC4_P12 = "https://youtu.be/69pKQu2vS8o";
  const AC4_P13 = "https://youtu.be/BdCedsy3Ttk";
  const AC4_P14 = "https://youtu.be/9iXJ0B4Dg-E";
  const AC4_P15 = "https://youtu.be/-kGdFMDAD5Q";
  const AC4_P16 = "https://youtu.be/y-AzbJ9a8AA";
  const AC4_P17 = "https://youtu.be/vmJUKkpzdkg";
  const AC4_P18 = "https://youtu.be/7ZcRw8rp7IQ";
  const AC4_P19 = "https://youtu.be/klOL166ZPhE";
  const AC4_P20 = "https://youtu.be/CAWGXBGDQmI";
  const AC4_P21 = "https://youtu.be/ezbDqvPzqzk";
  const AC4_P22 = "https://youtu.be/zN0-wlymc5A";
  const AC4_P23 = "https://youtu.be/CM2Vin6ZUug";
  const AC4_P24 = "https://youtu.be/x_vxekGPTAo";
  const AC4_P25 = "https://youtu.be/Ug2fva1BZog";
  const AC4_P26 = "https://youtu.be/pzX6I7QXFfA";
  const AC4_P27 = "https://youtu.be/V4QzLZjOKHY";
  const AC4_P28 = "https://youtu.be/WLOS12H4ods";
  // at(영상, 초, [시작, 끝], ...) → [{ url, t }, { url, t, end }, ...]
  // 숫자 하나는 그 시각, [시작, 끝]은 장면 범위. 앞 시각과 10초 이내로 이어지는 대사는 하나의 범위로 묶는다
  const at = (url, ...times) => times.map((t) => (Array.isArray(t) ? { url, t: t[0], end: t[1] } : { url, t }));

  return {
    games: [
      { id: "ac1", title: "어쌔신 크리드", release: 2007 },
      { id: "ac2", title: "어쌔신 크리드 II", release: 2009 },
      { id: "acb", title: "어쌔신 크리드: 브라더후드", release: 2010 },
      { id: "acr", title: "어쌔신 크리드: 레벨레이션", release: 2011 },
      { id: "ac3", title: "어쌔신 크리드 III", release: 2012 },
      { id: "acl", title: "어쌔신 크리드: 리버레이션", release: 2012 },
      { id: "ac4", title: "어쌔신 크리드 IV: 블랙 플래그", release: 2013 },
      { id: "acrg", title: "어쌔신 크리드: 로그", release: 2014 },
      { id: "acu", title: "어쌔신 크리드: 유니티", release: 2014 },
      { id: "acs", title: "어쌔신 크리드: 신디케이트", release: 2015 },
      { id: "aco", title: "어쌔신 크리드: 오리진", release: 2017 },
      { id: "acod", title: "어쌔신 크리드: 오디세이", release: 2018 },
      { id: "acv", title: "어쌔신 크리드: 발할라", release: 2020 },
      { id: "acm", title: "어쌔신 크리드: 미라지", release: 2023 },
      { id: "acsh", title: "어쌔신 크리드: 섀도우즈", release: 2025 }
    ],

    // 출처로 쓰는 영상 목록
    videos: [
      { url: AC1_MB1, title: "[어쌔신크리드1] Memory Block 1 (한글 자막) · Fastwon" },
      { url: AC1_MB2A, title: "[어쌔신크리드1] Memory Block 2(1) (한글 자막) · Fastwon" },
      { url: AC1_MB2B, title: "[어쌔신크리드1] Memory Block 2(2) (한글 자막) · Fastwon" },
      { url: AC1_MB3A, title: "[어쌔신크리드1] Memory Block 3(1) (한글자막) · Fastwon" },
      { url: AC1_MB3B, title: "[어쌔신크리드1] Memory Block 3(2) (한글자막) · Fastwon" },
      { url: AC1_MB4A, title: "[어쌔신크리드1] Memory Block 4(1) (한글자막) · Fastwon" },
      { url: AC1_MB4B, title: "[어쌔신크리드1] Memory Block 4(2) (한글자막) · Fastwon" },
      { url: AC1_MB4C, title: "[어쌔신크리드1] Memory Block 4(3) (한글자막) · Fastwon" },
      { url: AC1_MB5A, title: "[어쌔신크리드1] Memory Block 5(1) (한글자막) · Fastwon" },
      { url: AC1_MB5B, title: "[어쌔신크리드1] Memory Block 5(2) (한글자막) · Fastwon" },
      { url: AC1_MB6A, title: "[어쌔신크리드1] Memory Block 6(1) (한글자막) · Fastwon" },
      { url: AC1_MB6B, title: "[어쌔신크리드1] Memory Block 6(2) (한글자막) · Fastwon" },
      { url: AC1_MB7, title: "[어쌔신크리드1] Memory Block 7 (한글자막) - 엔딩 - · Fastwon" },
      { url: AC1_MS, title: "[어쌔신크리드1] 현대파트 모음 · Fastwon" },
      { url: AC2_P1, title: "[어쌔신크리드2] 플레이1(스타트 & 현대 파트1) · Fastwon" },
      { url: AC2_P2, title: "[어쌔신크리드2] 플레이2(시퀀스1) · Fastwon" },
      { url: AC2_P3, title: "[어쌔신크리드2] 플레이3(시퀀스1) · Fastwon" },
      { url: AC2_P4, title: "[어쌔신크리드2] 플레이4(시퀀스2) · Fastwon" },
      { url: AC2_P5, title: "[어쌔신크리드2] 플레이5(시퀀스2) · Fastwon" },
      { url: AC2_P6, title: "[어쌔신크리드2] 플레이6(시퀀스3) · Fastwon" },
      { url: AC2_P7, title: "[어쌔신크리드2] 플레이7(시퀀스4) · Fastwon" },
      { url: AC2_P8, title: "[어쌔신크리드2] 플레이8(시퀀스4) · Fastwon" },
      { url: AC2_P9, title: "[어쌔신크리드2] 플레이9(시퀀스5) · Fastwon" },
      { url: AC2_P10, title: "[어쌔신크리드2] 플레이10(시퀀스5) · Fastwon" },
      { url: AC2_P11, title: "[어쌔신크리드2] 플레이11(시퀀스5) · Fastwon" },
      { url: AC2_P12, title: "[어쌔신크리드2] 플레이12(시퀀스6) · Fastwon" },
      { url: AC2_P13, title: "[어쌔신크리드2] 플레이13(시퀀스6) · Fastwon" },
      { url: AC2_P14, title: "[어쌔신크리드2] 플레이14(시퀀스7, 현대파트2) · Fastwon" },
      { url: AC2_P15, title: "[어쌔신크리드2] 플레이15(시퀀스7) · Fastwon" },
      { url: AC2_P16, title: "[어쌔신크리드2] 플레이16(시퀀스7) · Fastwon" },
      { url: AC2_P17, title: "[어쌔신크리드2] 플레이17(시퀀스8) · Fastwon" },
      { url: AC2_P18, title: "[어쌔신크리드2] 플레이18(시퀀스8) · Fastwon" },
      { url: AC2_P19, title: "[어쌔신크리드2] 플레이19(시퀀스8) · Fastwon" },
      { url: AC2_P20, title: "[어쌔신크리드2] 플레이20(시퀀스9) · Fastwon" },
      { url: AC2_P21, title: "[어쌔신크리드2] 플레이21(시퀀스10) · Fastwon" },
      { url: AC2_P22, title: "[어쌔신크리드2] 플레이22(시퀀스10) · Fastwon" },
      { url: AC2_P23, title: "[어쌔신크리드2] 플레이23(시퀀스11) · Fastwon" },
      { url: AC2_P24, title: "[어쌔신크리드2] 플레이24(현대파트3) · Fastwon" },
      { url: AC2_P25, title: "[어쌔신크리드2] 플레이25(시퀀스12) · Fastwon" },
      { url: AC2_P26, title: "[어쌔신크리드2] 플레이26(시퀀스12) · Fastwon" },
      { url: AC2_P27, title: "[어쌔신크리드2] 플레이27(시퀀스13) · Fastwon" },
      { url: AC2_P28, title: "[어쌔신크리드2] 플레이28(시퀀스13) · Fastwon" },
      { url: AC2_P29, title: "[어쌔신크리드2] 플레이29(시퀀스13) · Fastwon" },
      { url: AC2_P30, title: "[어쌔신크리드2] 플레이30(역사자료, 문양, 뷰포인트) · Fastwon" },
      { url: AC2_P31, title: "[어쌔신크리드2] 플레이31(역사자료, 문양, 뷰포인트) · Fastwon" },
      { url: AC2_P32, title: "[어쌔신크리드2] 플레이32(시퀀스14) · Fastwon" },
      { url: AC2_P33, title: "[어쌔신크리드2] 플레이33(현대파트4) -엔딩- · Fastwon" },
      { url: AC2_MS, title: "[어쌔신크리드2] 현대파트 모음 · Fastwon" },
      { url: ACB_P1, title: "[어쌔신크리드 브라더후드] 플레이1(스타트 & 시퀀스1) · Fastwon" },
      { url: ACB_P2, title: "[어쌔신크리드 브라더후드] 플레이2(시퀀스1) · Fastwon" },
      { url: ACB_P3, title: "[어쌔신크리드 브라더후드] 플레이3(현대파트1) · Fastwon" },
      { url: ACB_P4, title: "[어쌔신크리드 브라더후드] 플레이4(시퀀스2) · Fastwon" },
      { url: ACB_P5, title: "[어쌔신크리드 브라더후드] 플레이5(시퀀스2) · Fastwon" },
      { url: ACB_P6, title: "[어쌔신크리드 브라더후드] 플레이6(현대파트2) · Fastwon" },
      { url: ACB_P7, title: "[어쌔신크리드 브라더후드] 플레이7(시퀀스2) · Fastwon" },
      { url: ACB_P8, title: "[어쌔신크리드 브라더후드] 플레이8(시퀀스3) · Fastwon" },
      { url: ACB_P9, title: "[어쌔신크리드 브라더후드] 플레이9(시퀀스3) · Fastwon" },
      { url: ACB_P10, title: "[어쌔신크리드 브라더후드] 플레이10(시퀀스3) · Fastwon" },
      { url: ACB_P11, title: "[어쌔신크리드 브라더후드] 플레이11(현대파트3) · Fastwon" },
      { url: ACB_P12, title: "[어쌔신크리드 브라더후드] 플레이12(시퀀스3) · Fastwon" },
      { url: ACB_P13, title: "[어쌔신크리드 브라더후드] 플레이13(시퀀스4) · Fastwon" },
      { url: ACB_P14, title: "[어쌔신크리드 브라더후드] 플레이14(현대파트4) · Fastwon" },
      { url: ACB_P15, title: "[어쌔신크리드 브라더후드] 플레이15(시퀀스4) · Fastwon" },
      { url: ACB_P16, title: "[어쌔신크리드 브라더후드] 플레이16(시퀀스4) · Fastwon" },
      { url: ACB_P17, title: "[어쌔신크리드 브라더후드] 플레이17(시퀀스4) · Fastwon" },
      { url: ACB_P18, title: "[어쌔신크리드 브라더후드] 플레이18(시퀀스5) · Fastwon" },
      { url: ACB_P19, title: "[어쌔신크리드 브라더후드] 플레이19(시퀀스5) · Fastwon" },
      { url: ACB_P20, title: "[어쌔신크리드 브라더후드] 플레이20(현대파트5) · Fastwon" },
      { url: ACB_P21, title: "[어쌔신크리드 브라더후드] 플레이21(시퀀스5) · Fastwon" },
      { url: ACB_P22, title: "[어쌔신크리드 브라더후드] 플레이22(시퀀스6) · Fastwon" },
      { url: ACB_P23, title: "[어쌔신크리드 브라더후드] 플레이23(현대파트6) · Fastwon" },
      { url: ACB_P24, title: "[어쌔신크리드 브라더후드] 플레이24(시퀀스7) · Fastwon" },
      { url: ACB_P25, title: "[어쌔신크리드 브라더후드] 플레이25(시퀀스7) · Fastwon" },
      { url: ACB_P26, title: "[어쌔신크리드 브라더후드] 플레이26(시퀀스7) · Fastwon" },
      { url: ACB_P27, title: "[어쌔신크리드 브라더후드] 플레이27(시퀀스8) · Fastwon" },
      { url: ACB_P28, title: "[어쌔신크리드 브라더후드] 플레이28(시퀀스8) · Fastwon" },
      { url: ACB_P29, title: "[어쌔신크리드 브라더후드] 플레이29(시퀀스9) · Fastwon" },
      { url: ACB_P30, title: "[어쌔신크리드 브라더후드] 플레이30(현대파트7) · Fastwon" },
      { url: ACB_P31, title: "[어쌔신크리드 브라더후드] 플레이31(엔딩 후) · Fastwon" },
      { url: ACB_P32, title: "[어쌔신크리드 브라더후드] 플레이32(클러스터) · Fastwon" },
      { url: ACB_P33, title: "[어쌔신크리드 브라더후드] 플레이33(클러스터) · Fastwon" },
      { url: ACB_P34, title: "[어쌔신크리드 브라더후드] 플레이34(크리스티나) · Fastwon" },
      { url: ACB_P35, title: "[어쌔신크리드 브라더후드] 플레이35(다 빈치의 행방불명1) · Fastwon" },
      { url: ACB_P36, title: "[어쌔신크리드 브라더후드] 플레이36(다 빈치의 행방불명2) · Fastwon" },
      { url: ACB_MS, title: "[어쌔신크리드 브라더후드] 현대파트 모음 · Fastwon" },
      { url: ACR_P1, title: "[어쌔신크리드 레벨레이션] 플레이1(start & 현대파트1) · Fastwon" },
      { url: ACR_P2, title: "[어쌔신크리드 레벨레이션] 플레이2(Sequence1) · Fastwon" },
      { url: ACR_P3, title: "[어쌔신크리드 레벨레이션] 플레이3(현대파트2) · Fastwon" },
      { url: ACR_P4, title: "[어쌔신크리드 레벨레이션] 플레이4(시퀀스2) · Fastwon" },
      { url: ACR_P5, title: "[어쌔신크리드 레벨레이션] 플레이5(시퀀스2) · Fastwon" },
      { url: ACR_P6, title: "[어쌔신크리드 레벨레이션] 플레이6(현대파트3) · Fastwon" },
      { url: ACR_P7, title: "[어쌔신크리드 레벨레이션] 플레이7(시퀀스3) · Fastwon" },
      { url: ACR_P8, title: "[어쌔신크리드 레벨레이션] 플레이8(시퀀스3) · Fastwon" },
      { url: ACR_P9, title: "[어쌔신크리드 레벨레이션] 플레이9(시퀀스3) · Fastwon" },
      { url: ACR_P10, title: "[어쌔신크리드 레벨레이션] 플레이10(시퀀스4) · Fastwon" },
      { url: ACR_P11, title: "[어쌔신크리드 레벨레이션] 플레이11(시퀀스4) · Fastwon" },
      { url: ACR_P12, title: "[어쌔신크리드 레벨레이션] 플레이12(시퀀스5) · Fastwon" },
      { url: ACR_P13, title: "[어쌔신크리드 레벨레이션] 플레이13(시퀀스5) · Fastwon" },
      { url: ACR_P14, title: "[어쌔신크리드 레벨레이션] 플레이14(시퀀스6) · Fastwon" },
      { url: ACR_P15, title: "[어쌔신크리드 레벨레이션] 플레이15(시퀀스6) · Fastwon" },
      { url: ACR_P16, title: "[어쌔신크리드 레벨레이션] 플레이16(현대파트4) · Fastwon" },
      { url: ACR_P17, title: "[어쌔신크리드 레벨레이션] 플레이17(시퀀스7) · Fastwon" },
      { url: ACR_P18, title: "[어쌔신크리드 레벨레이션] 플레이18(시퀀스8) · Fastwon" },
      { url: ACR_P19, title: "[어쌔신크리드 레벨레이션] 플레이19(현대파트5) · Fastwon" },
      { url: ACR_P20, title: "[어쌔신크리드 레벨레이션] 플레이20(시퀀스9) · Fastwon" },
      { url: ACR_P21, title: "[어쌔신크리드 레벨레이션] 플레이21(현대파트6) -엔딩- · Fastwon" },
      { url: ACR_P22, title: "[어쌔신크리드 레벨레이션] 플레이22(회고록 페이지) · Fastwon" },
      { url: ACR_P23, title: "[어쌔신크리드 레벨레이션] 플레이23(데스몬드의 여행1) · Fastwon" },
      { url: ACR_P24, title: "[어쌔신크리드 레벨레이션] 플레이24(데스몬드의 여행2) · Fastwon" },
      { url: ACR_P25, title: "[어쌔신크리드 레벨레이션] 플레이25(책) · Fastwon" },
      { url: ACR_P26, title: "[어쌔신크리드 레벨레이션] 플레이26(잃어버린 기록1) · Fastwon" },
      { url: ACR_P27, title: "[어쌔신크리드 레벨레이션] 플레이27(잃어버린 기록2) · Fastwon" },
      { url: ACR_P28, title: "[어쌔신크리드 레벨레이션] 플레이28(잃어버린 기록3) · Fastwon" },
      { url: ACR_P29, title: "[어쌔신크리드 레벨레이션] 플레이29(잃어버린 기록4) · Fastwon" },
      { url: ACR_P30, title: "[어쌔신크리드 레벨레이션] 플레이30(잃어버린 기록5) · Fastwon" },
      { url: ACR_P31, title: "[어쌔신크리드 레벨레이션] 플레이31(잃어버린 기록6) -엔딩- · Fastwon" },
      { url: ACR_MS, title: "[어쌔신크리드 레벨레이션] 현대파트 모음 · Fastwon" },
      { url: AC3_P1, title: "[어쌔신크리드3 리마스터] 플레이1 (현대파트1) · Fastwon" },
      { url: AC3_P2, title: "[어쌔신크리드3 리마스터] 플레이2 (시퀀스1) · Fastwon" },
      { url: AC3_P3, title: "[어쌔신크리드3 리마스터] 플레이3 (시퀀스2) · Fastwon" },
      { url: AC3_P4, title: "[어쌔신크리드3 리마스터] 플레이4 (현대파트2) · Fastwon" },
      { url: AC3_P5, title: "[어쌔신크리드3 리마스터] 플레이5 (시퀀스2) · Fastwon" },
      { url: AC3_P6, title: "[어쌔신크리드3 리마스터] 플레이6 (시퀀스2) · Fastwon" },
      { url: AC3_P7, title: "[어쌔신크리드3 리마스터] 플레이7 (시퀀스3) · Fastwon" },
      { url: AC3_P8, title: "[어쌔신크리드3 리마스터] 플레이8 (시퀀스3) · Fastwon" },
      { url: AC3_P9, title: "[어쌔신크리드3 리마스터] 플레이9 (현대파트3) · Fastwon" },
      { url: AC3_P10, title: "[어쌔신크리드3 리마스터] 플레이10 (시퀀스4) · Fastwon" },
      { url: AC3_P11, title: "[어쌔신크리드3 리마스터] 플레이11 (현대파트4) · Fastwon" },
      { url: AC3_P12, title: "[어쌔신크리드3 리마스터] 플레이12 (시퀀스4) · Fastwon" },
      { url: AC3_P13, title: "[어쌔신크리드3 리마스터] 플레이13 (시퀀스5) · Fastwon" },
      { url: AC3_P14, title: "[어쌔신크리드3 리마스터] 플레이14 (시퀀스5) · Fastwon" },
      { url: AC3_P15, title: "[어쌔신크리드3 리마스터] 플레이15 (현대파트5) · Fastwon" },
      { url: AC3_P16, title: "[어쌔신크리드3 리마스터] 플레이16 (시퀀스6) · Fastwon" },
      { url: AC3_P17, title: "[어쌔신크리드3 리마스터] 플레이17 (시퀀스6) · Fastwon" },
      { url: AC3_P18, title: "[어쌔신크리드3 리마스터] 플레이18 (시퀀스7) · Fastwon" },
      { url: AC3_P19, title: "[어쌔신크리드3 리마스터] 플레이19 (현대파트6) · Fastwon" },
      { url: AC3_P20, title: "[어쌔신크리드3 리마스터] 플레이20 (시퀀스7) · Fastwon" },
      { url: AC3_P21, title: "[어쌔신크리드3 리마스터] 플레이21 (시퀀스8) · Fastwon" },
      { url: AC3_P22, title: "[어쌔신크리드3 리마스터] 플레이22 (시퀀스8) · Fastwon" },
      { url: AC3_P23, title: "[어쌔신크리드3 리마스터] 플레이23 (현대파트7) · Fastwon" },
      { url: AC3_P24, title: "[어쌔신크리드3 리마스터] 플레이24 (시퀀스9) · Fastwon" },
      { url: AC3_P25, title: "[어쌔신크리드3 리마스터] 플레이25 (시퀀스9) · Fastwon" },
      { url: AC3_P26, title: "[어쌔신크리드3 리마스터] 플레이26 (시퀀스10) · Fastwon" },
      { url: AC3_P27, title: "[어쌔신크리드3 리마스터] 플레이27 (현대파트8) · Fastwon" },
      { url: AC3_P28, title: "[어쌔신크리드3 리마스터] 플레이28 (시퀀스11) · Fastwon" },
      { url: AC3_P29, title: "[어쌔신크리드3 리마스터] 플레이29 (시퀀스12) · Fastwon" },
      { url: AC3_P30, title: "[어쌔신크리드3 리마스터] 플레이30 (현대파트9) · Fastwon" },
      { url: AC3_P31, title: "[어쌔신크리드3 리마스터] 플레이31 (에필로그) -엔딩- · Fastwon" },
      { url: AC3_P32, title: "[어쌔신크리드3 리마스터] 플레이32 (베네딕트 아놀드 임무) · Fastwon" },
      { url: AC3_P33, title: "[어쌔신크리드3 리마스터] 플레이33 (페그 레그 임무) · Fastwon" },
      { url: AC3_P34, title: "[어쌔신크리드3 리마스터] 플레이34 (페그 레그 임무) · Fastwon" },
      { url: AC3_P35, title: "[어쌔신크리드3 리마스터] 플레이35 (농지 임무) · Fastwon" },
      { url: AC3_TY1, title: "[어쌔신크리드3 리마스터] 워싱턴 왕의 폭정1(에피소드1) · Fastwon" },
      { url: AC3_TY2, title: "[어쌔신크리드3 리마스터] 워싱턴 왕의 폭정2(에피소드1) · Fastwon" },
      { url: AC3_TY3, title: "[어쌔신크리드3 리마스터] 워싱턴 왕의 폭정3(에피소드2) · Fastwon" },
      { url: AC3_TY4, title: "[어쌔신크리드3 리마스터] 워싱턴 왕의 폭정4(에피소드2) · Fastwon" },
      { url: AC3_TY5, title: "[어쌔신크리드3 리마스터] 워싱턴 왕의 폭정5(에피소드3) · Fastwon" },
      { url: AC3_TY6, title: "[어쌔신크리드3 리마스터] 워싱턴 왕의 폭정6(에피소드3) · Fastwon" },
      { url: AC3_TY7, title: "[어쌔신크리드3 리마스터] 워싱턴 왕의 폭정7(에피소드3) · Fastwon" },
      { url: AC3_TY8, title: "[어쌔신크리드3 리마스터] 워싱턴 왕의 폭정8(메모리 유물) · Fastwon" },
      { url: AC3_MOD, title: "[어쌔신크리드3 리마스터] 현대 파트 모음 · Fastwon" },
      { url: ACL_P1, title: "[어쌔신크리드3 리버레이션] 플레이1 (시퀀스1) · Fastwon" },
      { url: ACL_P2, title: "[어쌔신크리드3 리버레이션] 플레이2 (시퀀스2) · Fastwon" },
      { url: ACL_P3, title: "[어쌔신크리드3 리버레이션] 플레이3 (시퀀스3) · Fastwon" },
      { url: ACL_P4, title: "[어쌔신크리드3 리버레이션] 플레이4 (시퀀스3) · Fastwon" },
      { url: ACL_P5, title: "[어쌔신크리드3 리버레이션] 플레이5 (시퀀스4) · Fastwon" },
      { url: ACL_P6, title: "[어쌔신크리드3 리버레이션] 플레이6 (시퀀스5) · Fastwon" },
      { url: ACL_P7, title: "[어쌔신크리드3 리버레이션] 플레이7 (시퀀스6) · Fastwon" },
      { url: ACL_P8, title: "[어쌔신크리드3 리버레이션] 플레이8 (시퀀스7) · Fastwon" },
      { url: ACL_P9, title: "[어쌔신크리드3 리버레이션] 플레이9 (시퀀스8) · Fastwon" },
      { url: ACL_P10, title: "[어쌔신크리드3 리버레이션] 플레이10 (시퀀스9) -엔딩- · Fastwon" },
      { url: AC4_P1, title: "[어쌔신크리드 블랙플래그] 플레이1 (시퀀스1) · Fastwon" },
      { url: AC4_P2, title: "[어쌔신크리드 블랙플래그] 플레이2 (현대파트1) · Fastwon" },
      { url: AC4_P3, title: "[어쌔신크리드 블랙플래그] 플레이3 (시퀀스2) · Fastwon" },
      { url: AC4_P4, title: "[어쌔신크리드4 블랙플래그] 플레이4 (시퀀스2) · Fastwon" },
      { url: AC4_P5, title: "[어쌔신크리드4 블랙플래그] 플레이5 (시퀀스3) · Fastwon" },
      { url: AC4_P6, title: "[어쌔신크리드4 블랙플래그] 플레이6 (시퀀스3) · Fastwon" },
      { url: AC4_P7, title: "[어쌔신크리드4 블랙플래그] 플레이7 (시퀀스3) · Fastwon" },
      { url: AC4_P8, title: "[어쌔신크리드4 블랙플래그] 플레이8 (현대파트2) · Fastwon" },
      { url: AC4_P9, title: "[어쌔신크리드4 블랙플래그] 플레이9 (시퀀스4) · Fastwon" },
      { url: AC4_P10, title: "[어쌔신크리드4 블랙플래그] 플레이10 (시퀀스4) · Fastwon" },
      { url: AC4_P11, title: "[어쌔신크리드4 블랙플래그] 플레이11 (시퀀스5) · Fastwon" },
      { url: AC4_P12, title: "[어쌔신크리드4 블랙플래그] 플레이12 (시퀀스5) · Fastwon" },
      { url: AC4_P13, title: "[어쌔신크리드4 블랙플래그] 플레이13 (시퀀스6) · Fastwon" },
      { url: AC4_P14, title: "[어쌔신크리드4 블랙플래그] 플레이14 (시퀀스6) · Fastwon" },
      { url: AC4_P15, title: "[어쌔신크리드4 블랙플래그] 플레이15 (현대파트3) · Fastwon" },
      { url: AC4_P16, title: "[어쌔신크리드4 블랙플래그] 플레이16 (시퀀스7) · Fastwon" },
      { url: AC4_P17, title: "[어쌔신크리드4 블랙플래그] 플레이17 (시퀀스7) · Fastwon" },
      { url: AC4_P18, title: "[어쌔신크리드4 블랙플래그] 플레이18 (시퀀스8) · Fastwon" },
      { url: AC4_P19, title: "[어쌔신크리드4 블랙플래그] 플레이19 (시퀀스8) · Fastwon" },
      { url: AC4_P20, title: "[어쌔신크리드4 블랙플래그] 플레이20 (시퀀스9) · Fastwon" },
      { url: AC4_P21, title: "[어쌔신크리드4 블랙플래그] 플레이21 (시퀀스10) · Fastwon" },
      { url: AC4_P22, title: "[어쌔신크리드4 블랙플래그] 플레이22 (시퀀스10) · Fastwon" },
      { url: AC4_P23, title: "[어쌔신크리드4 블랙플래그] 플레이23 (현대파트4) · Fastwon" },
      { url: AC4_P24, title: "[어쌔신크리드4 블랙플래그] 플레이24 (시퀀스11) · Fastwon" },
      { url: AC4_P25, title: "[어쌔신크리드4 블랙플래그] 플레이25 (시퀀스12) · Fastwon" },
      { url: AC4_P26, title: "[어쌔신크리드4 블랙플래그] 플레이26 (시퀀스12) · Fastwon" },
      { url: AC4_P27, title: "[어쌔신크리드4 블랙플래그] 플레이27 (현대파트5) · Fastwon" },
      { url: AC4_P28, title: "[어쌔신크리드4 블랙플래그] 플레이28 (현대파트5) · Fastwon" }
    ],

    events: [
      {
        id: "ev-altair-born", year: 1165, yearVerified: true, month: 1, day: 11, game: "acr",
        title: "알타이어의 탄생",
        summary: "어쌔신 크리드: 레벨레이션의 데이터베이스 카드에서 언급된다. [[altair|알타이어 이븐 라아하드]]는 1165년 성지에서 태어나, 겨우 부모를 알아볼 만한 나이에 강제로 [[assassins|암살단]]에 들어간다. 그는 십대가 지나기도 전에 헌신적인 제자이자 실력 있는 전사가 되었다.",
        links: [],
        sources: at(ACR_P2, [241, 250])
      },
      {
        id: "ev-altair-1189", year: 1189, yearVerified: true, game: "acr",
        title: "마샤프 성의 알타이어",
        summary: "어쌔신 크리드: 레벨레이션의 데이터베이스 카드에서 언급된다. 세 번째 십자군이 막 결성되어 기세를 올리던 1189년, [[altair|알타이어]]는 [[masyaf|마샤프]] 성에서 일련의 십자군 무리를 거의 혼자서 처치해 멘토 [[al-mualim|알 무알림]]마저 깜짝 놀라게 했고, 그날 이후 모든 암살자가 그의 이름을 알게 되었다.",
        links: ["assassins"],
        sources: at(ACR_P2, [244, 256])
      },
      {
        id: "ev-acr-mentors-keeper", year: 1189, yearVerified: true, game: "acr",
        title: "멘토의 수호자",
        brief: "첫 [[masyaf|마샤프]] 열쇠로 본 1189년의 기억. 24세의 [[altair|알타이어]]는 십자군에게 공격받는 마시아프를 지키고, [[al-mualim|알 무알림]]을 붙잡은 배신자를 처치한다.",
        summary: "어쌔신 크리드: 레벨레이션에서 [[ezio|에지오]]가 첫 마샤프 열쇠로 본 [[altair|알타이어]]의 기억이다. 에지오는 열쇠의 문양과 물질이 에덴의 선악과 같은 첫 번째 문명의 고대 기술처럼 낯익다고 한다. 화면에 '마시아프 1189년, 24세의 알타이어'가 나온다. 십자군이 [[masyaf|마시아프]]를 공격하는 가운데, 알타이어는 발목을 다친 동료에게 이름을 묻는 말에 '우마르의 아들 알타이어'라고 답하고, 그는 우마르가 명예롭게 살다 간 좋은 사람이었다고 한다. 다른 암살자가 배신당해 적들이 성으로 몰려들고 있으며 [[al-mualim|알 무알림]]이 안에 있을 때 십자군이 들이닥쳤다고 알리자, 알타이어는 성문을 닫을 테니 마을의 십자군을 협공해 계곡으로 몰아가라고 한다. 성 안에서 알 무알림을 붙잡은 배신자는 자신은 한 번도 진심으로 믿은 적이 없으니 배신자가 아니라고 하고, 알타이어는 그렇다면 거짓된 삶을 살았으니 더 불쌍하다고 한다. 배신자는 알 무알림이 왜 배운 것과 야망의 진정한 목표를 형제들과 나누지 않느냐며, 자신의 주인이 유물에 대한 답을 원한다고 다그친다. 알타이어에게 쓰러진 그는 [[templars|템플 기사단]]은 인간이 약하고 비열하고 치사하다는 진실을 안다고 하고, 알타이어는 우리 신조는 그 반대라고 답한다. 알타이어는 알 무알림에게 아버지를 잘 알지 못했으며 그 역시 암살자였을 것이라고 하고, 알 무알림은 아직 싸움에서 이기지 못했다며 칼을 들라고 한다. 기억이 끝난 뒤 에지오는 열쇠와 고대의 봉인에 기록된 기억이 담겨 있다며, 알타이어가 미래의 무엇을 궁금해하고 배우고 싶어 했던 것인지 묻는다.",
        links: ["assassins"],
        sources: at(ACR_P9, [906, 1426])
      },
      {
        id: "ev-ac1-temple", year: 1191, month: 7, game: "ac1",
        title: "솔로몬 신전 아래의 작전",
        summary: "[[altair|알타이어]]가 [[malik|말릭]], [[kadar|카다르]] 형제와 함께 [[templars|템플 기사단]]가 신전 아래에서 찾아낸 [[temple-treasure|보물]]을 회수하러 간다. 알타이어는 무고한 노인을 죽이고, 이를 나무라는 말릭과 다툰다.",
        links: [],
        sources: at(AC1_MB1, 1020, [1055, 1065], 1080)
      },
      {
        id: "ev-ac1-robert", year: 1191, month: 7, game: "ac1",
        title: "로베르 드 사블레와의 대면",
        summary: "[[altair|알타이어]]가 \"보물을 되찾는 것이 목표\"라는 [[malik|말릭]]의 만류를 무시하고 [[robert-de-sable|로베르 드 사블레]]에게 덤비지만 제압당해 내던져진다. 로베르는 \"성지는 너희 것이 아니다. 기회가 있을 때 달아나라\"고 경고한다.",
        links: [],
        sources: at(AC1_MB1, 1200, 1215, 1275)
      },
      {
        id: "ev-ac1-report", year: 1191, month: 7, game: "ac1",
        title: "실패한 임무와 카다르의 죽음",
        summary: "[[masyaf|마시아프]]로 돌아온 [[altair|알타이어]]가 [[al-mualim|알 무알림]]에게 보물도 잃고 [[robert-de-sable|로베르]]도 놓쳤다고 보고한다. 뒤이어 살아 돌아온 [[malik|말릭]]이 동생 [[kadar|카다르]]의 죽음을 알리며 알타이어를 탓하고, [[temple-treasure|신전의 보물]]을 내놓는다.",
        links: [],
        sources: at(AC1_MB1, 1360, 1580, [1665, 1675], 1695)
      },
      {
        id: "ev-ac1-siege", year: 1191, month: 7, game: "ac1",
        title: "마시아프 공방전",
        summary: "[[robert-de-sable|로베르]]가 [[masyaf|마시아프]] 마을을 습격하고, 인질을 앞세워 빼앗긴 보물을 돌려 달라고 요구한다. [[al-mualim|알 무알림]]의 명령에 암살자들이 탑에서 뛰어내려 두려움 없음을 보여 주고, [[altair|알타이어]]가 함정을 작동시켜 [[templars|템플 기사단]] 군을 물리친다.",
        links: ["temple-treasure"],
        sources: at(AC1_MB1, 1710, 2020, 2085, 2120)
      },
      {
        id: "ev-ac1-judgement", year: 1191, month: 7, game: "ac1",
        title: "알 무알림의 심판",
        summary: "[[al-mualim|알 무알림]]이 [[assassins|암살단]] 신조의 세 가지 교리를 하나씩 짚으며 [[altair|알타이어]]가 모두 어겼다고 꾸짖는다. 오늘 죽은 사람들은 모두 알타이어 탓이라며 그를 배신자로 단죄한다. 다음 메모리 블록에서 이는 실제 처형이 아니었음이 드러난다.",
        links: [],
        sources: at(AC1_MB1, 2220, 2250, 2325, 2340)
      },
      {
        id: "ev-ac1-demotion", year: 1191, month: 7, game: "ac1",
        title: "알타이어의 강등",
        summary: "깨어난 [[altair|알타이어]]에게 [[al-mualim|알 무알림]]은 \"네가 본 것은 내가 보여 주려던 것\"이라며 그를 죽이지 않았다고 밝힌다. 신조의 참뜻을 다시 가르친 뒤 알타이어의 직위와 계급, 장비를 빼앗고 신입으로 강등한다. 대신 [[assassins|형제단]]에 돌아올 구원의 기회를 준다.",
        links: ["malik"],
        sources: at(AC1_MB2A, 105, 120, 150, 165, 178, 195)
      },
      {
        id: "ev-ac1-traitor-hunt", year: 1191, month: 7, game: "ac1",
        title: "배신자 추적",
        summary: "[[al-mualim|알 무알림]]은 누군가 [[robert-de-sable|로베르]]를 도왔다며, 내부의 배신자를 찾아오라고 명령한다. [[altair|알타이어]]는 [[investigation|엿듣기]]로 [[masun|마순]]이 문을 열어 기사단을 들였고, 요새 안의 누군가와 바구니 직공을 통해 편지를 주고받았다는 사실을 알아낸다. 이어 바구니 직공에게서 편지를 슬쩍한다.",
        links: ["masyaf"],
        sources: at(AC1_MB2A, 240, 330, 405, 420, 450, 570)
      },
      {
        id: "ev-ac1-masun", year: 1191, month: 7, game: "ac1",
        title: "배신자 마순의 최후",
        summary: "[[masun|마순]]은 마을에서 \"[[al-mualim|알 무알림]]이야말로 우리를 배신했다\"며 사람들을 선동한다. [[altair|알타이어]]에게 붙잡힌 그는 \"우리는 기사단을 섬긴다\"고 털어놓고, 알 무알림 앞에서도 뉘우치기를 거부하다 처형된다. 알타이어는 다시 칼을 찰 자격을 얻고, 알 무알림은 마순을 도운 [[jamal|자말]]을 언급한다.",
        links: ["templars"],
        sources: at(AC1_MB2A, 735, 750, 840, 868, [895, 900], 940)
      },
      {
        id: "ev-ac1-nine-targets", year: 1191, month: 7, game: "ac1",
        title: "아홉 명의 표적",
        summary: "[[al-mualim|알 무알림]]이 [[altair|알타이어]]에게 죽여야 할 [[nine-targets|아홉 명의 이름]]이 적힌 목록을 건넨다. 첫 표적은 [[damascus|다마스쿠스]]의 암시장 상인 [[tamir|타미르]]다. 임무를 시작하려면 그 도시 [[assassins|암살단]] 지부의 [[rafiq|라피크]]에게 허락을 받아야 한다.",
        links: [],
        sources: at(AC1_MB2A, [952, 960], 975, 990, 1010, 1032)
      },
      {
        id: "ev-ac1-to-damascus", year: 1191, month: 7, game: "ac1",
        title: "다마스쿠스로 출발",
        summary: "[[altair|알타이어]]가 검과 [[hidden-blade|히든 블레이드]]를 되찾는다. [[rauf|라우프]]의 부탁으로 훈련생들에게 검술을 보여 준 뒤, 말을 타고 [[masyaf|마시아프]]를 떠나 [[damascus|다마스쿠스]]로 향한다.",
        links: [],
        sources: at(AC1_MB2A, 1050, 1065, 1080, 1380, 1395)
      },
      {
        id: "ev-ac1-damascus-rafiq", year: 1191, month: 7, game: "ac1",
        title: "다마스쿠스 지부의 라피크",
        summary: "[[damascus|다마스쿠스]]에 도착한 [[altair|알타이어]]가 [[assassins|암살단]] 지부의 [[rafiq|라피크]]를 찾아간다. 라피크는 [[tamir|타미르]]가 어디서 일하고 무엇을 꾸미는지 먼저 조사하라며 찾아볼 장소들을 알려 준다. 조사를 마치고 돌아오면 [[al-mualim|알 무알림]]의 표식을 주겠다고 한다.",
        links: [],
        sources: at(AC1_MB2B, 0, 690, 720, 735, 750, 765, 780)
      },
      {
        id: "ev-ac1-tamir-investigation", year: 1191, month: 7, game: "ac1",
        title: "타미르 조사",
        summary: "[[altair|알타이어]]가 [[damascus|다마스쿠스]] 곳곳에서 [[investigation|엿듣기와 소매치기]]로 정보를 모은다. 다시 찾아간 [[rafiq|라피크]]에게 [[tamir|타미르]]가 [[souk-al-silaah|알 실라흐 수크]]를 다스리는 이 땅 최대의 무기 상인이고, 곧 그곳에서 일생 최대의 거래를 위한 회의가 열린다고 보고한다. 라피크는 알타이어의 계획을 듣고 임무를 허락한다.",
        links: [],
        sources: at(AC1_MB2B, 1050, 1280, 1305, 1340, 1365, 1380, 1425)
      },
      {
        id: "ev-ac1-tamir", year: 1191, month: 7, game: "ac1",
        title: "타미르 암살",
        summary: "[[tamir|타미르]]는 주문량을 맞추지 못한다고 변명하는 상인을 시장 한복판에서 살해한다. [[altair|알타이어]]는 그를 암살하고, 타미르는 숨을 거두며 \"나는 한 조각에 불과하다. 곧 다른 이들을 알게 될 것\"이라는 말을 남긴다. 알타이어는 추격을 따돌리고 지부로 돌아가 [[rafiq|라피크]]에게 승리를 알린다.",
        links: ["nine-targets", "souk-al-silaah"],
        sources: at(AC1_MB2B, 1500, 1560, 1575, 1890, 1905, 1920, 1935, 2145)
      },
      {
        id: "ev-ac1-after-tamir", year: 1191, month: 7, game: "ac1",
        title: "타미르 처단 보고",
        summary: "[[masyaf|마시아프]]로 돌아온 [[altair|알타이어]]는 [[tamir|타미르]]가 스승을 잘 아는 듯 말했고 자신의 임무에 더 큰 의미가 있는 것처럼 굴었다고 전한다. [[al-mualim|알 무알림]]은 \"자네의 큰 실패는 너무 많은 궁금증에서 비롯됐다\"며 더 묻지 말라고 한다. 그리고 계급을 올려 주고 장비 일부를 돌려준 뒤, [[acre|아크레]]나 [[jerusalem|예루살렘]]으로 가라고 명령한다.",
        links: [],
        sources: at(AC1_MB3A, [163, 170], 184, [196, 209], 225)
      },
      {
        id: "ev-ac1-acre-rafiq", year: 1191, month: 7, game: "ac1",
        title: "아크레 지부의 라피크",
        summary: "[[altair|알타이어]]는 [[acre|아크레]]를 먼저 찾는다. 지부의 [[rafiq|라피크]]는 \"작은 새가 자네의 방문을 알려 줬다\"며 맞이하고, [[garnier|가니에르 드 나플라우스]]가 [[hospitaller|기사단 병원]]의 그랜드 마스터이며 그들 구역 안에서 지낸다고 알려 준다. 조사할 곳으로는 북쪽의 공공 정원 터, 북서쪽의 버려진 시장, 서쪽의 마리아 교회를 꼽는다.",
        links: [],
        sources: at(AC1_MB3A, 555, [1232, 1263])
      },
      {
        id: "ev-ac1-garnier-investigation", year: 1191, month: 7, game: "ac1",
        title: "가니에르 조사",
        summary: "[[altair|알타이어]]는 [[garnier|가니에르]]가 북서쪽의 [[hospitaller|기사단 병원]]에서 살며 일한다고 보고한다. 소문으로는 벽 안에서 무고한 시민들, 그것도 대부분 [[jerusalem|예루살렘]]에서 데려온 사람들로 잔혹한 실험을 한다고 한다. 가니에르는 종종 환자를 살피러 회진을 도는데, 알타이어는 그때 치겠다고 한다. [[rafiq|라피크]]는 \"이 얼룩을 [[acre|아크레]]에서 지우라\"며 임무를 허락한다.",
        links: [],
        sources: at(AC1_MB3A, [1934, 1955], [1967, 1973], 1991)
      },
      {
        id: "ev-ac1-garnier", year: 1191, month: 7, game: "ac1",
        title: "가니에르 암살",
        summary: "병원 마당에서 도망치다 붙잡힌 환자가 \"저자가 영혼을 가져갔다\"고 울부짖자, [[garnier|가니에르]]는 \"선택지는 없다\"며 그의 두 다리를 부러뜨리라고 명령한다. [[altair|알타이어]]가 그를 암살하자 가니에르는 \"내 아이들은 어떻게 되느냐\"고 묻는다. 알타이어는 그들이 풀려나 집으로 돌아갈 것이라고 답하지만, 가니에르는 \"무슨 집? 하수구? 사창가?\"라며 그들에게는 스스로 결정할 의지조차 없다고 맞선다.",
        links: ["nine-targets", "hospitaller"],
        sources: at(AC1_MB3A, 2496, 2534, 2571, 2583, [2749, 2780], 2839)
      },
      {
        id: "ev-ac1-acre-report", year: 1191, month: 7, game: "ac1",
        title: "알타이어의 의문",
        summary: "[[acre|아크레]] 지부로 돌아온 [[altair|알타이어]]는 \"뭔가 이상하다\"며 [[garnier|가니에르]]가 사람들을 돕고 있다고 믿는 것 같았다고 털어놓는다. [[rafiq|라피크]]는 \"자네가 할 일은 궁금해하는 것이 아니라 행하는 것\"이라고 다그친다. [[masyaf|마시아프]]에서도 알타이어는 포로들이 가니에르에게 고마워하는 것 같았다며, 어떻게 적을 친구로 만들 수 있는지 묻는다.",
        links: ["al-mualim"],
        sources: at(AC1_MB3A, [2958, 2966], [2978, 2990], [3046, 3056])
      },
      {
        id: "ev-ac1-paradise", year: 1191, month: 7, game: "ac1",
        title: "'낙원의 약속'",
        summary: "[[al-mualim|알 무알림]]은 지도자들이 말이 안 되면 돈으로, 그래도 안 되면 뇌물과 협박과 속임수로 사람들을 복종시킨다고 답한다. 먼 땅에는 사람을 홀려 노예로 만드는 약초가 있다고도 말한다. 적들은 알 무알림이 암살자들에게 약을 먹이고 여자와 환락의 정원으로 유혹한다고 비난한다. 알 무알림은 그들이 진실을 몰라야 한다고 말한다. 우리가 평화만을 원한다는 것을 알면 더는 우리를 두려워하지 않을 것이기 때문이다.",
        links: ["altair", "assassins"],
        sources: at(AC1_MB3A, [3059, 3074], [3086, 3126])
      },
      {
        id: "ev-ac1-jerusalem-malik", year: 1191, month: 7, game: "ac1",
        title: "예루살렘 지부의 말릭",
        summary: "[[jerusalem|예루살렘]] 지부를 찾은 [[altair|알타이어]]를 맞은 사람은 [[malik|말릭]]이었다. 말릭은 \"자네 자신을 돌아보라고 시킨 사소한 일\"이라며 냉랭하게 대하지만, 장님처럼 도시를 헤매게 둘 수는 없다며 [[talal|탈랄]]을 조사할 장소 세 곳을 알려 준다.",
        links: ["rafiq"],
        sources: at(AC1_MB3B, 75, [840, 855], 870, 885)
      },
      {
        id: "ev-ac1-talal-investigation", year: 1191, month: 7, game: "ac1",
        title: "탈랄 조사",
        summary: "거리에서는 \"[[talal|탈랄]]이 베푼다\"며 일거리를 미끼로 사람을 모으는 외침이 들린다. [[altair|알타이어]]는 경비병이 손 놓은 사이 사람들이 사라지고 있다는 이야기를 엿듣고, 탈랄의 부하를 심문해 납치된 사람들이 창고에 갇혔다가 [[acre|아크레]]로 보내진다는 사실을 알아낸다. [[malik|말릭]]에게는 탈랄이 [[jerusalem|예루살렘]] 시민을 납치해 노예로 파는 자라고 보고한다.",
        links: ["investigation"],
        sources: at(AC1_MB3B, 640, 1020, 1040, 1320, 1340, 1460, 1480, 1495)
      },
      {
        id: "ev-ac1-talal", year: 1191, month: 7, game: "ac1",
        title: "탈랄 암살",
        summary: "창고에 숨어든 [[altair|알타이어]] 앞에 [[talal|탈랄]]이 나타난다. 그는 노예상이라는 말에 \"나는 그들을 돕고 싶을 뿐\"이라고 맞서고, 알타이어를 일부러 이곳까지 끌어들였다고 말한 뒤 부하들과 공격한다. 죽어 가며 탈랄은 자신이 데려간 사람들은 거지와 중독자, 나병 환자처럼 노예로도 쓸 수 없는 이들이었고 팔려고가 아니라 구하려고 데려갔다고 주장한다. \"우리 조직은 내가 죽어도 멈추지 않는다\"는 말도 남긴다.",
        links: ["nine-targets", "jerusalem"],
        sources: at(AC1_MB3B, 1825, 1840, 1870, 1900, 1915, 2240, 2270, 2285)
      },
      {
        id: "ev-ac1-malik-subtlety", year: 1191, month: 7, game: "ac1",
        title: "말릭과의 언쟁",
        summary: "지부로 돌아온 [[altair|알타이어]]에게 [[malik|말릭]]은 \"온 도시가 다 안다\"며 은밀함의 의미를 잊었냐고 꾸짖는다. 알타이어는 임무를 해냈다며 \"우리는 같은 편\"이라고 맞받는다.",
        links: [],
        sources: at(AC1_MB3B, 2455, 2470, 2485)
      },
      {
        id: "ev-ac1-three-leaders", year: 1191, month: 8, game: "ac1",
        title: "세 도시의 지도자",
        brief: "[[al-mualim|알 무알림]]은 리차드와 [[salahuddin|살라딘]]을 죽이자는 [[altair|알타이어]]의 제안을 거절하고, 대신 그들이 없는 동안 도시를 다스리는 [[abul-nuqoud|아불 누쿠드]], [[majd-addin|마아드 아딘]], [[william-of-montferrat|몽페라트의 윌리엄]]을 처단하라고 한다.",
        summary: "[[al-mualim|알 무알림]]은 아홉 중 셋이 죽었다며 치하하지만 안주하지 말라고 한다. [[king-richard|리차드 왕]]은 [[acre|아크레]]의 승리에 힘입어 [[jerusalem|예루살렘]]으로 남진할 준비를 하고, [[salahuddin|살라딘]]은 무너진 아르수프 성채에 병력을 모으고 있다. [[altair|알타이어]]가 두 사람을 모두 죽여 전쟁을 끝내야 하느냐고 묻자, 알 무알림은 그러면 수천 명의 병사가 흩어져 땅을 짓밟을 것이라며 거절한다. 대신 두 사람이 없는 동안 도시를 다스리는 자들을 처단하라며 세 이름을 준다. [[abul-nuqoud|아불 누쿠드]], [[majd-addin|마아드 아딘]], [[william-of-montferrat|몽페라트의 윌리엄]]이다. 죄목은 탐욕, 교만, 무고한 자 학살이다.",
        links: ["nine-targets"],
        sources: at(AC1_MB4A, 182, 196, 213, [227, 248], 265, 286)
      },
      {
        id: "ev-ac1-abul-rafiq", year: 1191, month: 8, game: "ac1",
        title: "다시 찾은 다마스쿠스 지부",
        summary: "[[damascus|다마스쿠스]] 지부의 [[rafiq|라피크]]는 [[altair|알타이어]]를 반갑게 맞는다. 표적이 '다마스쿠스의 상인왕' [[abul-nuqoud|아불 누쿠드]]라는 말에 \"깨지고 강등당한 것만 빼고 다 부럽다\"고 너스레를 떤다. 아불은 귀족 구역에서 호화롭게 지낸다며, 조사할 곳으로 서쪽의 오마야드 모스크와 사루자 수크, 북서쪽의 [[salahuddin|살라딘]]의 성채를 꼽는다.",
        links: [],
        sources: at(AC1_MB4A, [418, 432], 448, 459, [473, 481])
      },
      {
        id: "ev-ac1-abul-investigation", year: 1191, month: 8, game: "ac1",
        title: "아불 누쿠드 조사",
        summary: "[[altair|알타이어]]는 [[damascus|다마스쿠스]] 귀족 구역을 돌며 정보를 모은다. 조사 완료 화면에는 '[[abul-nuqoud|상인왕]]이 연회를 준비하고 있다', '상인왕의 숙소로 올라가는 통로가 있다', '상인왕은 연회 중에 사람들에게 연설을 하러 나올 것이다'라는 문구가 뜬다. 지부로 돌아온 알타이어는 아불이 속까지 부패해 시민들에게 경멸받고, 다마스쿠스 사람들의 돈을 빼돌려 사사로이 쓰며, 호화로운 파티를 준비하고 있다고 보고한다.",
        links: ["investigation", "rafiq"],
        sources: at(AC1_MB4A, 780, 825, 980, 1300, 1329, 1720, 1802, [1873, 1899])
      },
      {
        id: "ev-ac1-abul-feast", year: 1191, month: 8, game: "ac1",
        title: "상인왕의 연회",
        summary: "[[abul-nuqoud|아불 누쿠드]]는 손님들을 환대하며 [[salahuddin|살라딘]]의 전쟁을 지원해 준 그들의 관용에 건배한다. 그러다 태도를 바꿔, 자기 뒤에서 수군거린 것을 다 들었다며 손님들을 몰아세운다. 그들이 성지의 신성함이나 적 잉글랜드를 핑계로 돈을 대지만 실은 모든 고통이 두려움과 증오에서 나온다고 말한다. \"나는 또 다른 대의에 맹세했다. 모두가 평화롭게 살 새로운 세상\"이라고 외친 뒤, 쓰러지는 손님들 앞에서 \"탈출하려는 자는 모두 죽여라\"라고 명령한다.",
        links: [],
        sources: at(AC1_MB4A, [2216, 2221], [2250, 2261], 2273, 2300, 2315, 2329, 2347, [2373, 2376], 2388, 2406)
      },
      {
        id: "ev-ac1-abul", year: 1191, month: 8, game: "ac1",
        title: "아불 누쿠드 암살",
        brief: "[[altair|알타이어]]는 [[abul-nuqoud|아불 누쿠드]]를 암살한다. 그는 자신을 멸시한 이들 때문에 [[salahuddin|살라딘]]의 전쟁에 돈을 대지 않았다며, '우리는 새로운 세상을 맞이하게 될 것'이라는 말을 남긴다.",
        summary: "[[altair|알타이어]]는 혼란 속에서 [[abul-nuqoud|아불 누쿠드]]를 암살한다. 돈을 어디에 왜 썼느냐는 물음에 아불은 자신의 본질 때문에 다스리던 사람들에게 멸시당했고, 화려한 옷도 그 증오의 소리를 막지 못했다고 말한다. 복수가 아니라 양심 때문이었다며 \"나를 혐오하는 신을 위한 전쟁에 왜 돈을 대야 하지?\"라고 되묻는다. [[salahuddin|살라딘]]이 아니면 누구를 따르느냐는 물음에는 \"때가 되면 알게 될 것이다. 이미 알고 있을지도\"라고 답한다. 또 \"네 눈에서 의심이 보인다. 넌 우리를 막을 수 없다. 우리는 새로운 세상을 맞이하게 될 것\"이라는 말을 남긴다.",
        links: ["nine-targets"],
        sources: at(AC1_MB4A, [2496, 2543], [2563, 2575])
      },
      {
        id: "ev-ac1-order-authority", year: 1191, month: 8, game: "ac1",
        title: "'질서는 권위가 있어야 한다'",
        brief: "[[altair|알타이어]]는 처단한 자들이 서로 이어져 있는 것 같다고 하지만, [[al-mualim|알 무알림]]은 스승을 믿으라며 '질서는 권위가 있어야 한다'고 답하고 그의 계급과 무기를 돌려준다.",
        summary: "[[damascus|다마스쿠스]] [[rafiq|라피크]]에게 [[altair|알타이어]]는 [[abul-nuqoud|아불]]이 연회 손님들을 독살하고 전쟁이 그들 탓이라 비난했다고 전한다. 라피크는 상인왕이 원래 독특했다며 광기 탓으로 돌리고 [[al-mualim|알 무알림]]에게 물어보라고 한다. 알 무알림은 부패한 지도자를 없애 도시를 치유했다고 치하하지만, 알타이어는 처단한 자들이 죽을 때조차 후회 없이 성공을 확신했고 그들을 묶는 연대가 있다고 말한다. 알 무알림은 의문을 품는 것이 암살자의 본성이지만 생각을 멈추고 스승을 믿는 것도 의무라며, \"질서 없이는 진정한 평화도 없고, 질서는 권위가 있어야 한다\"고 답한다. 알타이어는 계급과 무기를 다시 돌려받고, 남은 두 명을 처단하라는 명령을 받는다.",
        links: ["nine-targets"],
        sources: at(AC1_MB4A, [2798, 2826], [2876, 2882], [2897, 2911], [2927, 2939], [2957, 2964])
      },
      {
        id: "ev-ac1-acre-william-rafiq", year: 1191, month: 8, game: "ac1",
        title: "다시 찾은 아크레 지부",
        brief: "[[acre|아크레]] 지부의 [[rafiq|라피크]]는 [[william-of-montferrat|윌리엄]]이 [[king-richard|리차드 왕]]의 섭정으로 남았지만 사실상 인질 같은 처지라며 조사할 곳들을 알려 준다.",
        summary: "[[acre|아크레]] 지부의 [[rafiq|라피크]]는 [[altair|알타이어]]가 자신을 되돌아보는 데 진심인 것 같다고 말한다. 표적이 [[william-of-montferrat|몽페라트의 윌리엄]]이라는 말에, 윌리엄은 왕이 전쟁을 하는 동안 섭정으로 임명되었다고 알려 준다. [[king-richard|리차드]]와 윌리엄의 아들 [[conrad|콘래드]]는 사이가 나쁘고, 아크레의 사라센 포로 거래 이후 콘래드는 티레로 돌아갔다. 리차드는 윌리엄을 '손님'으로 머물게 했는데, 알타이어는 이를 인질이라고 부른다. 라피크는 조사할 곳으로 남서쪽 리차드의 성채 앞 시장, 성 십자가 성당, 서쪽 경계를 꼽는다.",
        links: [],
        sources: at(AC1_MB4B, [89, 151], [162, 176])
      },
      {
        id: "ev-ac1-william-investigation", year: 1191, month: 8, game: "ac1",
        title: "윌리엄 조사",
        summary: "[[altair|알타이어]]는 [[acre|아크레]]를 돌며 정보를 모은다. 광장에서는 \"왕의 덕목에는 [[william-of-montferrat|윌리엄]]이 어울린다\"는 연설이 들린다. 조사 완료 화면에는 '윌리엄은 리차드의 방문으로 오늘 정신이 없을 것이다', '윌리엄의 궁수들의 위치를 보여 주는 지도를 얻었다'는 문구가 뜬다. 지도는 윌리엄이 보낸 궁수들을 처리해 준 대가로 받은 것이다. 지부로 돌아온 알타이어는, 리차드가 떠나면 윌리엄이 요새로 들어가 생각에 잠길 테니 그때 치겠다고 보고한다.",
        links: ["investigation", "rafiq", "king-richard"],
        sources: at(AC1_MB4B, 515, 600, 741, 758, 930, 980, 1360, 1715, 1734, [1827, 1866])
      },
      {
        id: "ev-ac1-richard-william", year: 1191, month: 8, game: "ac1",
        title: "리차드 왕과 윌리엄의 언쟁",
        brief: "[[king-richard|리차드 왕]]은 사라센 포로 3000명을 죽인 [[william-of-montferrat|윌리엄]]을 꾸짖고 전장으로 떠난다. 윌리엄은 새로운 세상에 저런 자의 자리는 없을 거라고 중얼거린다.",
        summary: "[[king-richard|리차드 왕]]은 \"3000명의 목숨이다, 윌리엄\"이라며, 포로들을 아군 병사와 교환할 거라 들었다고 따진다. [[william-of-montferrat|윌리엄]]은 사라센인들과의 거래는 명예롭게 끝나지 않았을 것이고 적은 오히려 두려움에 사로잡힐 것이라고 맞선다. 리차드는 \"신이 하는 일을 따르겠다고 맹세했지만 그 맹세를 짓밟았다\"며 \"설마 내 왕관이라도 원하는가\"라고 몰아세운 뒤 전장으로 떠난다. 혼자 남은 윌리엄은 \"새로운 세상에는 저자 같은 사람의 자리가 없을 것\"이라고 중얼거리고, 부대에 태만은 엄중히 처벌된다고 경고한다.",
        links: ["acre"],
        sources: at(AC1_MB4B, [1965, 1975], [1987, 2030], [2045, 2052])
      },
      {
        id: "ev-ac1-william", year: 1191, month: 8, game: "ac1",
        title: "몽페라트의 윌리엄 암살",
        brief: "[[altair|알타이어]]는 요새 안에서 [[william-of-montferrat|윌리엄]]을 암살한다. 윌리엄은 [[acre|아크레]]는 누구의 것도 아니며 자신은 새 시대를 준비했을 뿐이라고 말한다.",
        summary: "요새 안에서 [[altair|알타이어]]는 [[william-of-montferrat|윌리엄]]을 암살한다. 리차드를 살해하고 [[acre|아크레]]를 아들 [[conrad|콘래드]]에게 넘기려 했느냐는 물음에, 윌리엄은 아들은 제 수족도 못 가누는 멍청이이고 리차드도 실체 없는 믿음에 눈이 멀었다며 \"아크레는 그들 누구에게도 속하지 않는다\"고 답한다. 사람들의 음식을 빼앗고 강제로 부렸다는 비난에는 \"새로운 시대를 준비하게 하려던 것\"이고 힘든 시기에 나눠 주려고 가지고 있었을 뿐이라고 말한다. 그리고 \"너는 도시를 해방시키기는커녕 오히려 망칠 것이고, 마침내 네 스스로를 비난하게 될 것\"이라는 말을 남긴다.",
        links: ["nine-targets", "king-richard"],
        sources: at(AC1_MB4B, [2560, 2601], [2633, 2646])
      },
      {
        id: "ev-ac1-william-report", year: 1191, month: 8, game: "ac1",
        title: "윌리엄은 왜 지금?",
        summary: "[[acre|아크레]] 지부의 [[rafiq|라피크]]는 [[altair|알타이어]]가 아크레를 [[william-of-montferrat|윌리엄]]의 손에서 구했다고 기뻐한다. 알타이어는 십자군이 통합을 가장 필요로 할 때 왜 하필 지금이었는지, 윌리엄은 아크레를 [[conrad|콘래드]]에게 넘길 계획이 아니었다고 했다며 의문을 품는다. 라피크는 \"뱀의 말을 믿어서는 안 된다, 죽는 순간에도 독을 뿜으니까\"라며 [[masyaf|마시아프]]로 서둘러 가라고 한다.",
        links: [],
        sources: at(AC1_MB4B, [2950, 2990])
      },
      {
        id: "ev-ac1-templars-revealed", year: 1191, month: 8, game: "ac1",
        title: "표적들의 정체: 기사단",
        brief: "[[altair|알타이어]]가 다그치자 [[al-mualim|알 무알림]]은 표적들이 피의 맹세로 [[robert-de-sable|로베르 드 사블레]]와 이어진 [[templars|템플 기사단]]이며, 성지를 정복하려 한다고 밝힌다.",
        summary: "[[altair|알타이어]]는 수수께끼만 주는 [[al-mualim|알 무알림]]에게 \"더 이상은 싫다\"며, 명예를 잃은 게 아니라 빼앗겼고 망할 개처럼 다시 주워 오게 했다고 맞선다. 결국 알 무알림은 표적들이 피의 맹세로 연결되어 있다고 밝힌다. 그들은 누구냐는 물음에 \"논 노비스 도미네, 논 노비스\"라고 답하고, \"이제 [[robert-de-sable|로베르 드 사블레]]의 진정한 영향력을 깨달았군\"이라고 말한다. 도시의 지도자와 군대의 사령관들이 모두 그의 대의에 충성을 맹세했으며, 그들이 바라는 것은 신의 이름이 아니라 자신들을 위한 성지 '정복'이라고 한다. 리차드와 [[salahuddin|살라딘]]에 대해서는 \"[[templars|기사단]]에 반대하는 자는 누구든 파괴될 뿐\"이라고 답한다.",
        links: ["nine-targets"],
        sources: at(AC1_MB4B, 3026, [3038, 3068], [3087, 3133])
      },
      {
        id: "ev-ac1-leap-of-trust", year: 1191, month: 8, game: "ac1",
        title: "'신뢰의 도약'",
        brief: "[[al-mualim|알 무알림]]은 진실을 숨긴 이유를 설명하고, [[malik|말릭]]이 되찾은 유물은 때가 되면 본질이 드러날 것이라고 한다. [[altair|알타이어]]는 '신뢰의 도약'으로 그를 믿었다고 답한다.",
        summary: "진실을 왜 숨겼느냐는 물음에 [[al-mualim|알 무알림]]은 [[altair|알타이어]]가 스스로 베일을 걷어 낼 수 있었고, 얻어 낸 정보가 주어진 정보보다 귀하며, 최근 행동이 믿음을 주지 못했다고 답한다. 솔로몬 사원에서 [[malik|말릭]]이 되찾아 온 유물이 무엇이냐는 물음에는 때가 되면 기사단의 임무처럼 [[temple-treasure|유물]]의 본질도 드러날 것이라며, 지금은 그것이 그들이 아니라 우리 손에 있다는 데 안심하라고 한다. 계급과 무기를 돌려준 뒤 \"내가 너를 죽이지 않을 것을 어떻게 알았는가?\"라고 묻자, 알타이어는 \"몰랐습니다. 신뢰의 도약을 했을 뿐입니다\"라고 답한다.",
        links: [],
        sources: at(AC1_MB4B, [3144, 3220])
      },
      {
        id: "ev-ac1-majd-malik", year: 1191, month: 8, game: "ac1",
        title: "예루살렘 지부, 다시 말릭에게",
        summary: "[[altair|알타이어]]는 [[jerusalem|예루살렘]] 지부의 [[malik|말릭]]에게 [[majd-addin|마아드 아딘]]이 표적이 되었다고 알린다. 말릭은 [[salahuddin|살라딘]]이 없는 사이 마아드 아딘이 스스로 그 역할을 맡았고, 공포와 협박으로 원하는 걸 얻을 뿐 그 자리에 대한 진정한 자격은 없다고 말한다. 예루살렘을 지배하는 만큼 철저히 보호받으니 계획을 잘 세우라고 경고하고, 알타이어가 도움을 '요구'가 아니라 '요청'한 것에 놀란다. 조사할 곳으로 남서쪽 모스크 근처, 최남단 교회, 시나고그 근처 길을 꼽는다.",
        links: [],
        sources: at(AC1_MB4C, [33, 91])
      },
      {
        id: "ev-ac1-majd-investigation", year: 1191, month: 8, game: "ac1",
        title: "마아드 아딘 조사",
        summary: "[[altair|알타이어]]는 [[jerusalem|예루살렘]]에서 정보원을 목적지까지 호위하고, 엿듣기와 심문으로 정보를 모은다. 일꾼들은 솔로몬 신전 서쪽 끝의 처형대를 또 고치라는 명령을 받았다며, [[salahuddin|살라딘]] 대신 임명된 자들이 하나같이 때 이른 죽음을 맞았고 그 자리가 한때 서기였던 [[majd-addin|마아드 아딘]]에게 넘어갔다고 수군거린다. 심문당한 부하는 처형당하는 자들이 범죄자가 아니라 그와 '그가 함께 일하는 자들'의 계획에 위험한 사람들이며, 그들에게 도시를 장악하는 것이 중요하다고 털어놓는다.",
        links: ["investigation"],
        sources: at(AC1_MB4C, 140, [242, 247], 560, 605, 840, 880, 905, 932)
      },
      {
        id: "ev-ac1-majd-malik-report", year: 1191, month: 8, game: "ac1",
        title: "'자네는 아무것도 모르고, 추측만 할 뿐'",
        summary: "[[malik|말릭]]은 [[altair|알타이어]]를 '신참'이라 부르고, 알타이어는 \"한 사람의 능력은 의복의 표시가 아니라 행동으로 정의된다\"고 맞선다. 알타이어가 [[majd-addin|마아드 아딘]]이 근처에서 공개 처형을 한다며 뭘 해야 할지 안다고 하자, 말릭은 \"그래서 자네가 여전히 신참\"이라며 잘못될 것과 간과할 것을 생각하고 예상하라고 한다. 또 처형될 사람 중 하나가 형제단원이니, 구출은 자기 부하들이 맡을 테지만 마아드 아딘이 그를 죽이는 것만은 막으라고 부탁한다.",
        links: ["assassins"],
        sources: at(AC1_MB4C, [997, 1062])
      },
      {
        id: "ev-ac1-majd-execution", year: 1191, month: 8, game: "ac1",
        title: "마아드 아딘의 공개 처형",
        brief: "[[majd-addin|마아드 아딘]]은 솔로몬 신전 근처 처형대에서 불평분자라며 무고한 사람들을 처형하려 하고, 그 사이 [[altair|알타이어]]가 처형대로 뛰어든다.",
        summary: "조사 완료 화면은 '오늘 사형 집행 동안 마아드 아딘을 공격하라. 그는 솔로몬 신전의 서쪽 외곽 근처에 있을 것'이라고 안내한다. 처형대에 선 [[majd-addin|마아드 아딘]]은 \"여러분 중에는 불평분자가 있다\"며 매춘부, 도둑, 도박꾼, 이단자 넷을 신의 심판에 넘기자고 외친다. 끌려 나온 여자는 \"그와 동침하지 않았다고 저를 죽이려는 것\"이라고 항변하고, 도박꾼으로 몰린 남자는 \"도시를 더럽히는 건 당신\"이라고 맞선다. 마아드 아딘이 \"모두가 위협받고 있다\"고 외치는 사이 [[altair|알타이어]]가 처형대로 뛰어든다.",
        links: ["jerusalem"],
        sources: at(AC1_MB4C, 1080, [1169, 1177], [1189, 1193], [1222, 1238], 1267, 1283, 1295, [1320, 1327], [1351, 1355], [1377, 1388])
      },
      {
        id: "ev-ac1-majd", year: 1191, month: 8, game: "ac1",
        title: "마아드 아딘 암살",
        brief: "[[altair|알타이어]]에게 찔린 [[majd-addin|마아드 아딘]]은 조직은 도시를, 자신은 권력을 원했다며 죽일 수 있어서 죽였다고 말한다. 알타이어는 남 위에 서려는 자의 말로를 배웠다고 답한다.",
        summary: "[[altair|알타이어]]에게 찔린 [[majd-addin|마아드 아딘]]은 \"이제 막 시작했다\"고 외친다. 그는 \"조직은 도시를 원했고, 나는 권력을 원했다\"며 반체제 인사들의 목소리가 질서를 어지럽히기에 조직의 일에 함께했다고 말한다. 믿음이 다르다는 이유로 죽였느냐는 물음에는 \"물론 아니지. 죽일 수 있어서, 재밌었기에 죽였다\"고 답한다. 사람들이 환호하고 두려워했다며 \"나는 신과 같았다. 너도 할 수 있었다면 같은 짓을 했을 것\"이라고 하자, 알타이어는 \"한때는 그랬겠지. 하지만 남 위에 서려는 자의 말로가 어떻게 되는지 배웠다\"고 답한다.",
        links: ["nine-targets"],
        sources: at(AC1_MB4C, [1395, 1462])
      },
      {
        id: "ev-ac1-majd-after", year: 1191, month: 8, game: "ac1",
        title: "'더도 말고, 덜도 말고'",
        summary: "\"[[jerusalem|예루살렘]]에는 이제 새로운 지도자가 필요하네\"라는 [[altair|알타이어]]에게 [[malik|말릭]]은 아무 말이 없다. 알타이어가 조언 하나 없느냐고 묻자, 말릭은 \"자네는 암살자가 해야 하는 대로 일을 했네. 더도 말고, 덜도 말고\"라며 명령대로 한 일로 칭찬을 기대하느냐고 답한다. 그리고 [[masyaf|마시아프]]로 돌아가며 생각해 보라고 한다.",
        links: ["majd-addin"],
        sources: at(AC1_MB4C, [1636, 1662])
      },
      {
        id: "ev-ac1-piece-of-eden", year: 1191, month: 8, game: "ac1",
        title: "에덴의 조각",
        brief: "[[al-mualim|알 무알림]]은 [[templars|템플 기사단]]의 계획이 [[temple-treasure|에덴의 조각]]에 달려 있다며 유물을 보여 준다. 그것은 보는 이의 마음을 지배하며, 남은 표적은 [[sibrand|시브란드]]와 주바이르라고 한다.",
        summary: "[[altair|알타이어]]는 표적들이 왜 자기 지도자를 배신했는지 묻는다. [[al-mualim|알 무알림]]은 [[templars|기사단]]이 성지와 그 너머까지 지배하려 하지만, 그 계획은 기사단의 유물인 [[temple-treasure|에덴의 조각]]에 달려 있고 그것이 지금 우리 손에 있다고 답한다. 그는 은 덩어리 같은 유물을 보여 주며, 이것이 [[adam|아담]]과 [[eve|이브]]를 내쫓고 지팡이를 뱀으로 바꾸고 홍해를 갈랐으며, 에리스가 트로이 전쟁에 쓰고 가난한 농부가 물을 와인으로 바꿨다고 말한다. 이것을 든 자는 바라보는 자의 마음과 정신을 지배한다. [[garnier|가니에르]]의 사람들은 약초로 그 효과를 흉내 낸 실험이었고, [[talal|탈랄]]은 사람을, [[tamir|타미르]]는 무기를 댔다. 도시의 지배자들은 시민들을 완벽한 시민, 완벽한 군인으로 만들려 했다는 것이다. 알 무알림은 남은 기사단원이 [[acre|아크레]]의 [[sibrand|시브란드]]와 [[damascus|다마스쿠스]]의 [[jubair|주바이르]]라고 알려 준다.",
        links: [],
        sources: at(AC1_MB5A, 69, 80, [92, 104], [119, 170], [187, 197], [212, 218])
      },
      {
        id: "ev-ac1-jubair-rafiq", year: 1191, month: 8, game: "ac1",
        title: "다마스쿠스의 영웅",
        summary: "[[damascus|다마스쿠스]] 지부의 [[rafiq|라피크]]는 \"다마스쿠스의 영웅이 오셨구만!\"이라며 [[altair|알타이어]]를 맞는다. 표적이 [[jubair|주바이르]]라는 말에 그는 [[salahuddin|살라딘]]의 수석 학자라며 의외라고 한다. 주바이르는 요 며칠 학자들을 조직해 거리에서 설교하게 했는데, 빛과 불꽃, 죄 사함, 길과 새로운 세계에 대한 종말론적 헛소리라고 한다. 조사할 곳으로 남쪽의 학술원과 감시탑, 동쪽의 병원을 꼽고, \"자네 확실히 바뀌었어, 더 좋은 쪽으로\"라고 말한다.",
        links: [],
        sources: at(AC1_MB5A, [307, 308], [322, 325], [336, 348], [364, 376])
      },
      {
        id: "ev-ac1-jubair-investigation", year: 1191, month: 8, game: "ac1",
        title: "주바이르 조사",
        brief: "[[damascus|다마스쿠스]]에서 [[altair|알타이어]]는 [[jubair|주바이르]]가 학자들을 시켜 도시의 모든 문서를 모으고 있으며, 곧 마드라사에서 회의를 연다는 것을 알아낸다.",
        summary: "정보원은 기사단원을 죽이고 얻은 편지를 다른 정보원에게 맡겼으니 그를 찾아 받아 가라고 한다. 거리에서는 [[jubair|주바이르]]의 학자들이 \"사악한 자들이 만든 거짓 지식\"이라며 집과 학교의 모든 글을 내놓으라고 외친다. [[altair|알타이어]]가 심문한 학자는 \"우리는 모든 사람이 걷게 될 길의 돌을 놓고 있다\", \"그분이 내게 많은 것을 보여 주셨다\"고 말한다. 지부로 돌아온 알타이어는 주바이르가 도시의 지식을 없애는 데 혈안이 되어 학자들을 시켜 모든 문서를 모으고 있으며, 곧 마드라사 알 칼라사에서 회의를 열 것이라고 보고한다.",
        links: ["investigation", "rafiq", "damascus"],
        sources: at(AC1_MB5A, 470, 485, 1000, 1180, 1300, 1320, 1340, [1431, 1459])
      },
      {
        id: "ev-ac1-jubair-burning", year: 1191, month: 8, game: "ac1",
        title: "책을 태우는 주바이르",
        brief: "[[jubair|주바이르]]는 도시의 모든 글이 없어져야 한다며 반대하는 학자를 죽이고, 남은 책들을 거리에 쌓아 불태우라고 명령한다.",
        summary: "마드라사에서 [[jubair|주바이르]]는 \"이 도시에 존재하는 문자 하나하나 전부 다 없어져야 한다\"고 외친다. 한 학자가 두루마리는 조상들이 남긴, 무지의 어둠에서 우리를 구원할 신호라고 맞서자, 주바이르는 \"너는 고작 잉크 방울로 쓰인 단어를 믿는다\", \"누가 그것을 거기에 두었는지 생각해 본 적 있나\"라며 반박한다. 그는 그 학자를 죽이고, 학자들에게 남은 글을 모두 모아 거리에 쌓으면 수레로 거둬 파괴하겠다고 명령한다. 이후 거리에서 \"하나의 지혜로 다스려지는, 진실과 통합의 시대\"를 외친다.",
        links: ["damascus"],
        sources: at(AC1_MB5A, [1561, 1570], [1581, 1591], [1602, 1618], [1647, 1664], [1941, 1954])
      },
      {
        id: "ev-ac1-jubair", year: 1191, month: 8, game: "ac1",
        title: "주바이르 암살",
        brief: "[[altair|알타이어]]는 사람들은 무엇을 믿을지 자유로워야 한다며 [[jubair|주바이르]]를 암살한다. 주바이르는 십자군을 부추긴 것도 고대 두루마리였다고 말한다.",
        summary: "[[altair|알타이어]]는 [[jubair|주바이르]]를 암살하며 \"사람들은 무엇을 믿을지 자유로워야 하고, 의견이 다르다고 누군가를 벌할 권리는 우리에게 없다\"고 말한다. 그들을 자유롭게 하는 것은 힘이 아니라 지식이라는 것이다. 주바이르는 \"네가 구하려고 애쓴 책들과 내가 다른 게 뭐지? 네가 인정하지 않는 지식의 원천이라는 것?\"이라고 되묻는다. 십자군을 부추긴 것도, [[salahuddin|살라딘]]과 그 부하들을 정의로운 투쟁심으로 채운 것도 고대 두루마리였다며 \"나 역시 작은 희생을 만들었다\"는 말을 남긴다.",
        links: ["nine-targets"],
        sources: at(AC1_MB5A, [2042, 2105])
      },
      {
        id: "ev-ac1-truth", year: 1191, month: 8, game: "ac1",
        title: "'진실이란 무엇이냐'",
        brief: "[[al-mualim|알 무알림]]은 [[templars|템플 기사단]]이 히드라 같다며 이제 한 사람만 남았다고 한다. '진실이란 무엇이냐'는 물음에 [[altair|알타이어]]는 신조는 우리에게 현명해지라는 것이라고 답한다.",
        summary: "[[damascus|다마스쿠스]] [[rafiq|라피크]]는 \"무지가 악을 키운다\"며 [[altair|알타이어]]를 치하한다. [[masyaf|마시아프]]에서 알타이어가 왜 [[jubair|주바이르]]와 [[sibrand|시브란드]]냐고 묻자, [[al-mualim|알 무알림]]은 그들이 변화의 길을 닦고 있으며, 그들을 약하게 하면 적도 약해진다고 답한다. 기사단은 잘린 곳이 금세 돋는 히드라 같다며, 이제 단 한 사람만이 우리와 궁극적인 목표 사이를 막고 있다고 말한다. 떠나기 전 알 무알림이 \"진실이란 무엇이냐\"고 묻자, 알타이어는 세상은 환상이고 신조는 우리에게 자유로워지라는 것이 아니라 현명해지라는 것이라고 답한다. 알 무알림은 기사단이 그 환상을 이용해 지배하려 하기에 유물을 가져오게 했고, 잠가 두었으며, 그들을 처단하는 것이라고 말한다.",
        links: ["assassins", "templars", "temple-treasure"],
        sources: at(AC1_MB5A, [2221, 2224], [2240, 2243], 2263, [2308, 2311], [2323, 2362], [2378, 2427], 2438)
      },
      {
        id: "ev-ac1-sibrand-rafiq", year: 1191, month: 8, game: "ac1",
        title: "아크레 라피크의 사과",
        summary: "[[acre|아크레]] 지부의 [[rafiq|라피크]]는 [[sibrand|시브란드]]가 새롭게 [[teutonic-order|튜턴 기사단]]의 리더로 임명되어 [[venice|베네치아]] 구역에 살며 아크레 항구를 운영한다고 알려 준다. 조사할 곳으로 동쪽 부두의 선박과 선원들 사이, 항구가 내려다보이는 십자가 근처의 북동쪽 예배당, 북쪽 성 요한 문 앞을 꼽는다. 그리고 우리 대의를 위한 [[altair|알타이어]]의 헌신을 의심한 것을 사과한다. 알타이어는 \"잘못한 것은 나라네. 난 내가 신조보다 위에 있다고 생각했네\"라고 답한다.",
        links: [],
        sources: at(AC1_MB5B, [34, 82])
      },
      {
        id: "ev-ac1-sibrand-investigation", year: 1191, month: 8, game: "ac1",
        title: "시브란드 조사",
        brief: "[[acre|아크레]] 항구에서 [[altair|알타이어]]는 [[sibrand|시브란드]]가 배 100척을 징발해 바다를 봉쇄하고, 죽음이 두려워 부두에 숨어 있다는 것을 알아낸다.",
        summary: "정보원이 낮에 훔친 편지를 [[altair|알타이어]]에게 건네고, 곧 지도가 갱신된다. 항구에서는 모든 선박을 비우고 [[teutonic-order|튜턴 기사단]]의 명령을 따르라는 포고가 들린다. 알타이어가 심문한 부두 관리인은 [[sibrand|시브란드]]가 배 100척 가까이를 징발해 봉쇄를 하려 한다고 털어놓는다. 지부로 돌아온 알타이어는 시브란드가 죽음이 다가온다는 사실에 미쳐 가며 공포에 잠식되어, 부두를 봉쇄하고 그 안에 숨어 배가 도착하기만을 기다리고 있다고 보고한다. 표적들이 모두 연결되어 있어 자기 행동이 그들 사이에 다 퍼졌다면서도, \"두려움이 그를 약하게 할 것\"이라고 말한다.",
        links: ["investigation", "rafiq", "acre"],
        sources: at(AC1_MB5B, 280, 300, [375, 385], 405, 440, 470, [1056, 1096])
      },
      {
        id: "ev-ac1-sibrand-priest", year: 1191, month: 8, game: "ac1",
        title: "의심에 사로잡힌 시브란드",
        summary: "부두에서 [[sibrand|시브란드]]는 한 성직자를 몰아세운다. 아무도 그를 보증하지 않는다며 \"신의 자녀가 아니라 암살자이기 때문일 수도 있다\", \"너는 그들과 똑같은 예복을 입고 있다\"고 의심한다. 성직자가 굴복해서는 안 된다고 하자 시브란드는 권위에 도전한다며 화를 내고, \"[[william-of-montferrat|윌리엄]]과 [[garnier|가니에르]]는 너무 자신에 차 있어서 목숨을 잃게 되었지. 난 똑같은 실수는 하지 않을 것\"이라며 그를 죽인다. 그리고 수상한 움직임이 보이면 경비에게 보고하라고 명령한다.",
        links: [],
        sources: at(AC1_MB5B, [1215, 1222], [1238, 1256], [1268, 1275], [1286, 1295], 1309, [1323, 1343])
      },
      {
        id: "ev-ac1-sibrand", year: 1191, month: 8, game: "ac1",
        title: "시브란드 암살",
        brief: "[[altair|알타이어]]에게 찔린 [[sibrand|시브란드]]는 죽은 뒤 아무것도 없을까 봐 두려웠다고 고백하고, 자신은 신앙의 폭정에서 사람들을 자유롭게 하려 했다고 말한다.",
        summary: "[[altair|알타이어]]에게 찔린 [[sibrand|시브란드]]는 \"당연히 겁을 먹었지\"라고 말한다. 신의 품에 안기라는 말에 \"나는 무엇이 우리를 기다리는지 알고 있다\"며, 아무것도 기다리지 않는다는 것, \"이 삶이 우리의 전부\"라는 것이 두렵다고 답한다. 그의 역할은 해상을 봉쇄해 \"멍청한 왕과 여왕\"이 증원을 보내지 못하게 하는 것이었다. 성지를 점령할 때까지냐는 물음에 \"자유롭게 하는 것이다, 신앙의 폭정에서\"라고 답하고, \"난 명령을 따랐고 대의를 믿었을 뿐이다, 너처럼\"이라는 말을 남긴다.",
        links: ["nine-targets", "templars"],
        sources: at(AC1_MB5B, [1567, 1618], 1631)
      },
      {
        id: "ev-ac1-sibrand-doubt", year: 1191, month: 8, game: "ac1",
        title: "\"내가 잘못된 거라면?\"",
        brief: "[[acre|아크레]]의 [[rafiq|라피크]]에게 [[altair|알타이어]]는 '내가 잘못된 거라면?'이라며 자신이 죽인 이들의 의도가 순수했을지도 모른다는 의심을 털어놓는다.",
        summary: "[[acre|아크레]] 지부로 돌아온 [[altair|알타이어]]에게 [[rafiq|라피크]]는 [[masyaf|마시아프]]로 가서 성공을 알리라고 한다. 알타이어가 불안해 보이자 라피크는 그가 죽인 사람들에게 뭔가를 느꼈다고 짚는다. 후회, 불확실, 동정은 다 예상되는 것이고 포용해야 하며, 이런 감정들이 사람으로 만들어 준다고 말한다. 알타이어는 \"내가 잘못된 거라면? 이 사람들이 죽을 운명이 아니었다면? 잘못된 결과였지만 의도는 순수했다면?\"이라고 묻는다. 라피크는 이런 생각은 자신에게 어렵다며 [[al-mualim|알 무알림]]이 도와줄 것이라고 답한다.",
        links: [],
        sources: at(AC1_MB5B, [1943, 2016])
      },
      {
        id: "ev-ac1-last-target", year: 1191, month: 9, game: "ac1",
        title: "마지막 표적, 로베르 드 사블레",
        brief: "[[al-mualim|알 무알림]]은 마지막 표적 [[robert-de-sable|로베르 드 사블레]]가 [[temple-treasure|에덴의 조각]]으로 평화를 강요하려 한다며, 처음 그를 만난 [[jerusalem|예루살렘]]으로 가라고 한다.",
        summary: "[[al-mualim|알 무알림]]은 이제 [[robert-de-sable|로베르 드 사블레]]만이 승리를 가로막고 있다며, 그가 죽으면 기사단 유물의 지식과 위험도 사라진다고 말한다. 로베르는 [[temple-treasure|에덴의 조각]]의 힘을 맛본 뒤 그것을 파괴할 무기가 아니라 야망을 이룰 도구로 보게 되었다. 그는 우리처럼 평화를, 모든 사람이 하나가 된 세상을 꿈꾸지만, 평화를 강요해 자유 의지를 빼앗으려 한다는 것이다. 알 무알림은 \"희생자들에게 증오를 품지 마라\"고 당부하고, 지금까지의 죽음이 로베르에게 보낸 메시지였지만 그가 무시했다며, 처음 그를 만난 [[jerusalem|예루살렘]]으로 가라고 명령한다.",
        links: ["nine-targets"],
        sources: at(AC1_MB6A, [164, 167], [175, 213], [221, 248], 288)
      },
      {
        id: "ev-ac1-robert-jerusalem", year: 1191, month: 9, game: "ac1",
        title: "로베르가 예루살렘에 있다",
        summary: "[[malik|말릭]]은 [[robert-de-sable|로베르]]의 기사들을 직접 봤다며, 복수심이 판단을 흐리게 하지 말라고 당부한다. [[altair|알타이어]]는 복수가 아니라 지식을 바란다며, 지금까지 처단한 이들이 모두 로베르를 중심으로 함께 일했다고 말한다. 그들은 십자군도 사라센도 아닌 [[templars|템플 기사단]]이고, 오직 로베르에게 충성한다는 것이다. 말릭은 이 사람이 달라졌다며 놀라고, 로베르의 기사들을 본 곳으로 서쪽 감시탑과 병원 근처, 남서쪽 성묘 교회를 알려 준다.",
        links: ["jerusalem"],
        sources: at(AC1_MB6A, [355, 382], [387, 418], [424, 446])
      },
      {
        id: "ev-ac1-robert-investigation", year: 1191, month: 9, game: "ac1",
        title: "로베르 조사",
        summary: "영어 음성에 따르면 [[altair|알타이어]]는 [[jerusalem|예루살렘]]에서 정보원들을 돕고 정보를 모은다. 한 정보원은 [[robert-de-sable|로베르]]의 부하들은 전투 준비가 잘 되어 있으니 한꺼번에 싸우지 말고 쫓아오게 한 뒤 반격하라고 조언한다. 광장에서는 한 템플 기사가 \"십자군을 형제처럼 받아들이자\"며 평화를 설교하고, 알타이어는 그를 붙잡아 \"너희는 우리 모두를 노예로 만들 것\"이라고 맞선다. 그는 \"그게 최선\"이라고 답한다. 또 다른 정보원은 로베르 경비병의 배치를 적은 지도를 건넨다.",
        links: ["templars", "investigation"],
        sources: at(AC1_MB6A, 680, 1040, 1160, 1240, 1260, 1480)
      },
      {
        id: "ev-ac1-malik-apology", year: 1191, month: 9, game: "ac1",
        title: "알타이어의 사과",
        brief: "[[altair|알타이어]]는 [[malik|말릭]]에게 자신이 어리석었다며 팔과 동생 [[kadar|카다르]]를 잃게 한 것을 사과한다. 말릭은 그도 질투 때문에 부주의했다며 '우리는 하나'라고 답한다.",
        summary: "[[altair|알타이어]]는 [[robert-de-sable|로베르]]와 템플 기사단원들이 [[majd-addin|마아드 아딘]]의 장례에 참석하러 온다며, 자신도 장례에 가서 로베르와 맞서겠다고 [[malik|말릭]]에게 보고한다. 시민들은 나뉘어 대부분은 그들의 목숨을 요구하지만, 나머지는 그들이 평화를 위해 왔다고 말한다. 떠나기 전 알타이어는 \"내가 어리석었다\"며, 자기 때문에 말릭이 팔을 잃고 [[kadar|카다르]]를 잃었다고 사과한다. 말릭은 \"자네는 솔로몬 사원에 함께 갔던 자와는 다른 사람\"이라며 사과할 것이 없다고 하고, 자신도 질투 때문에 부주의했다고 털어놓는다. \"우리는 하나\"이며 승리의 영광처럼 패배의 고통도 함께 나눠야 한다고 말한다.",
        links: [],
        sources: at(AC1_MB6A, [1558, 1572], [1576, 1612], [1620, 1684])
      },
      {
        id: "ev-ac1-funeral", year: 1191, month: 9, game: "ac1",
        title: "마아드 아딘의 장례",
        summary: "이맘은 너무 빨리 떠난 [[majd-addin|마아드 아딘]]을 애도하며, 우리 모두 언젠가 이 세상을 떠나는 것은 해가 뜨고 지는 것처럼 자연스러운 일이라고 말한다. 그러다 그를 살해한 자가 \"우리 사이에 서 있다\"며 [[altair|알타이어]]를 붙잡으라고 외친다. 알타이어는 [[templars|템플 기사단]]과 싸운 끝에 [[robert-de-sable|로베르]]로 보이는 기사를 쓰러뜨린다.",
        links: ["jerusalem"],
        sources: at(AC1_MB6A, [1803, 1804], [1805, 1844], 1870, [1880, 1914])
      },
      {
        id: "ev-ac1-maria", year: 1191, month: 9, game: "ac1",
        title: "로베르의 대역",
        brief: "[[majd-addin|마아드 아딘]]의 장례식에서 로베르인 줄 알았던 자는 대역을 맡은 여자였다. 그녀는 [[robert-de-sable|로베르]]가 십자군과 사라센을 [[assassins|암살단]]에 맞서 연합시키려 [[arsuf|아수프]]로 갔다고 알린다.",
        summary: "투구를 벗기자 [[robert-de-sable|로베르]]가 아니라 여자가 나타난다. 그녀는 \"마법이 아니지. 우리는 네가 올 것을 알았다\"며, 로베르가 도망칠 시간이 필요했다고 말한다. 처음엔 유물을, 그다음엔 사람들을 잃어 성지를 지배하는 것은 멀어졌지만, 로베르는 [[altair|알타이어]]의 승리를 자신들의 이점으로 바꿀 기회를 봤다고 한다. 그는 사라센과 십자군이 힘을 합쳐 [[assassins|암살단]]에 맞서도록 간청하러 [[arsuf|아수프]]로 가고 있다. 알타이어가 처치한 이들은 양측의 희생자였기에, 알타이어 스스로 암살단을 공동의 적으로 만들었다는 것이다. 알타이어는 \"아홉이 아니라 여덟\"이라며, 그녀는 표적이 아니니 살려 준다.",
        links: ["maria", "nine-targets"],
        sources: at(AC1_MB6A, [1976, 1990], [2000, 2018], [2025, 2058])
      },
      {
        id: "ev-ac1-to-arsuf", year: 1191, month: 9, game: "ac1",
        title: "아수프로",
        brief: "[[altair|알타이어]]는 [[malik|말릭]]에게 [[robert-de-sable|로베르]]가 리차드와 [[salahuddin|살라딘]]의 연합을 꾀한다고 알리고, 스승이 무언가를 숨기고 있다며 허락 없이 [[arsuf|아수프]]로 떠난다.",
        summary: "[[altair|알타이어]]는 [[malik|말릭]]에게 함정이었고 [[robert-de-sable|로베르]]가 대역을 두었다고 알린다. 로베르가 [[king-richard|리차드]]와 [[salahuddin|살라딘]]에게 공동의 적, 즉 [[assassins|암살단]]에 맞서 연합하자고 간청하러 간다는 것이다. 자신이 죽인 자들이 양측 모두에게 중요한 사람들이었기에 그 계획은 말이 된다고 한다. 말릭은 스승의 허락 없이 움직이면 형제단을 위협한다며 [[masyaf|마시아프]]로 돌아가라고 하지만, 알타이어는 \"신조와 교리를 방패처럼 휘두르지 말라\", \"스승님은 우리에게 무언가를 숨기고 있다\"고 맞선다. 알타이어는 말릭에게 자신이 죽인 자들을 섬겼던 사람들을 살펴보라고 부탁하고 [[arsuf|아수프]]로 떠난다.",
        links: ["al-mualim", "maria"],
        sources: at(AC1_MB6A, [2271, 2341], [2346, 2365], [2371, 2393])
      },
      {
        id: "ev-ac1-arsuf-richard", year: 1191, month: 9, day: 7, game: "ac1",
        title: "리차드 왕 앞에서",
        brief: "[[arsuf|아수프]] 전장에서 [[altair|알타이어]]는 [[king-richard|리차드 왕]]에게 [[robert-de-sable|로베르]]의 배신을 고발하고, 리차드는 두 사람의 결투로 판단을 신에게 맡긴다.",
        summary: "[[arsuf|아수프]] 전장을 뚫고 온 [[altair|알타이어]]는 \"말을 나누러 온 것\"이라며 [[king-richard|리차드 왕]] 앞에 선다. 자신을 보낸 것은 [[salahuddin|살라딘]]이 아니라 [[al-mualim|알 무알림]]이며, 왕의 부관 [[robert-de-sable|로베르 드 사블레]]가 배신할 계획이라고 말한다. 리차드는 로베르가 [[acre|아크레]]의 혼란 때문에 [[assassins|암살단]]에 복수하려 한다며 그를 지원하겠다고 하지만, 알타이어는 [[william-of-montferrat|윌리엄]], [[garnier|가니에르]], [[sibrand|시브란드]]가 무엇을 하려 했는지 밝히고 그들이 로베르에게서 명령을 받았다고 말한다. 로베르는 암살자들은 조작의 대가라고 맞선다. 서로가 서로를 문제 삼자 리차드는 \"이 판단을 나보다 더 현명한 자, 주님의 손에 맡기겠다\"며 결투로 결정하자고 한다.",
        links: [],
        sources: at(AC1_MB6B, [834, 845], [851, 902], [907, 949], [955, 1009])
      },
      {
        id: "ev-ac1-robert-death", year: 1191, month: 9, day: 7, game: "ac1",
        title: "로베르 드 사블레 암살",
        brief: "결투 끝에 [[altair|알타이어]]는 [[robert-de-sable|로베르]]를 쓰러뜨린다. 로베르는 유물을 찾은 열 번째 사람이 바로 [[al-mualim|알 무알림]]이며, 그가 알타이어를 배신했다고 말한다.",
        summary: "결투 끝에 [[altair|알타이어]]는 [[robert-de-sable|로베르]]를 쓰러뜨린다. 로베르는 \"넌 꼭두각시에 불과하다. 그가 날 배신한 것처럼 그는 널 배신했다\"고 말한다. 유물을 찾았던 사람은 아홉이 아니라 열 명이었고, 비밀을 아는 자를 살려 둘 수 없으니 그 열 번째도 죽여야 한다는 것이다. 열 번째는 바로 [[al-mualim|알 무알림]]이었다. 알타이어가 \"그는 [[templars|템플러]]가 아니다\"라고 하자, 로베르는 알 무알림이 어떻게 우리를 그렇게 잘 알았겠느냐며 그도 [[temple-treasure|유물]]에 관심이 있고, 둘의 유일한 차이는 그가 그것을 나눌 생각이 없다는 점이라고 말한다. 그리고 \"네 위대한 적인 내가 네 안전장치였다니 아이러니하지 않나. 다음엔 네 차례겠지\"라는 말을 남긴다.",
        links: ["nine-targets"],
        sources: at(AC1_MB6B, [1300, 1308], [1311, 1334], [1337, 1363], [1383, 1398])
      },
      {
        id: "ev-ac1-richard-talk", year: 1191, month: 9, day: 7, game: "ac1",
        title: "리차드 왕과의 대화",
        brief: "[[king-richard|리차드 왕]]은 [[altair|알타이어]]의 승리를 신의 뜻이라 하지만, 알타이어는 자신이 더 잘 싸웠을 뿐이며 우리가 무엇인지는 우리가 선택하는 것이라고 답한다.",
        summary: "[[king-richard|리차드]]는 \"오늘은 신이 자네의 손을 들어 주었군\"이라 하고, [[altair|알타이어]]는 \"신은 상관없었습니다. 제가 더 잘 싸웠을 뿐\"이라고 답한다. 왜 목숨을 걸고 한 사람을 죽이러 왔느냐는 물음에 알타이어는 복수가 아니라 정의, 그리고 거기에 있을 평화를 위해서라고 한다. 리차드는 백성들은 자기들이 원하는 것을 모르기에 우리 같은 자에게 의지한다고 하지만, 알타이어는 \"우리가 무엇인지는 우리가 선택하는 것\"이라고 답한다. 리차드는 지금도 [[salahuddin|살라딘]]이 부하들을 죽이고 있어 가야 한다며, 그가 자신의 취약함을 보면 행동을 다시 생각할 것이고 때가 되면 알타이어가 추구하는 것이 가능해질지도 모른다고 말한다. 알타이어는 스승과 할 말이 많다며 떠난다.",
        links: ["al-mualim"],
        sources: at(AC1_MB6B, [1414, 1431], [1432, 1471], [1476, 1499], [1502, 1530], [1534, 1550])
      },
      {
        id: "ev-ac1-masyaf-entranced", year: 1191, month: 9, game: "ac1",
        title: "홀린 마시아프",
        summary: "[[masyaf|마시아프]]로 돌아온 [[altair|알타이어]] 앞에서 마을 주민들은 \"스승님께서 보여 주시는 것만이 존재할 뿐\", \"우리를 빛으로 인도해 주시는 스승님께 경배를\"이라며 넋이 나간 듯 길을 걷는다. 알타이어는 \"[[al-mualim|알 무알림]]이 한 짓인가?\"라고 묻는다. 동료 암살자들도 \"스승님의 명령으로\", \"빛을 향해서\"를 외치며 \"그는 길을 걷지 않는다, 제거하라\"고 알타이어를 공격한다.",
        links: ["temple-treasure", "assassins"],
        sources: at(AC1_MB7, [71, 100], 120, [278, 286])
      },
      {
        id: "ev-ac1-malik-joins", year: 1191, month: 9, game: "ac1",
        title: "말릭의 합류",
        summary: "[[malik|말릭]]이 부하들을 이끌고 나타난다. [[al-mualim|알 무알림]]이 우리를 배신했다는 [[altair|알타이어]]의 말에, 말릭은 솔로몬 신전 아래 유적에 다시 가 보니 [[robert-de-sable|로베르]]가 적어 둔 일지에 폭로가 가득했다고 말한다. 스승님은 지금까지 우리를 이용했고, 우리는 성지를 구한 게 아니라 그에게 넘겨준 꼴이 되었다는 것이다. 알타이어는 말릭에게 홀린 사람들의 주의를 돌리고 뒤에서 요새를 점령하라고 하며, 그들은 정신이 지배되어 있으니 가능하면 죽이지 말라고 당부한다.",
        links: ["masyaf"],
        sources: at(AC1_MB7, [328, 368], [373, 416])
      },
      {
        id: "ev-ac1-al-mualim-confront", year: 1191, month: 9, game: "ac1",
        title: "알 무알림과의 대면",
        brief: "[[al-mualim|알 무알림]]은 유물의 힘으로 [[altair|알타이어]]를 붙잡고 배신자를 처단하라고 명한다. 그는 기적도 신도 모두 유물이 만든 환상이며, 자신은 피를 덜 흘리는 다른 환상을 주려는 것뿐이라고 말한다.",
        summary: "요새 정원에서 [[al-mualim|알 무알림]]은 [[temple-treasure|유물]]의 힘으로 [[altair|알타이어]]를 붙잡는다. 왜 이런 짓을 하느냐는 물음에 \"어느 것도 진실이 아니고, 모든 것은 허용된다는 증거를 찾았다\"고 답하고, 배신자를 처단하라고 명령한다. 알타이어는 알 무알림이 [[robert-de-sable|로베르]]의 목적을 역겹다고 했지만 자신도 마찬가지였다고 비난한다. 알 무알림은 알타이어에게서 하나를 빼앗으면 자신에게서 다른 하나를 빼앗는 셈이었기에 템플 기사단원들을 죽여야 했다고 말한다. 서재에서 유물을 보여 줬을 때 알타이어를 홀리려 했지만, 알타이어는 다른 이들처럼 되지 않고 환상을 꿰뚫어 봤다는 것이다. 그는 홍해가 갈라진 적도, 물이 와인으로 변한 적도 없으며 그 모든 것이 유물이 만든 환상이었다고 말한다. 사라센과 십자군이 따르는 신들도 유령이니, 자신은 피를 덜 흘리는 다른 환상을 주려는 것뿐이라고 한다.",
        links: ["templars"],
        sources: at(AC1_MB7, [466, 520], [678, 701], [763, 815], [824, 857], [861, 895], [897, 909])
      },
      {
        id: "ev-ac1-al-mualim-death", year: 1191, month: 9, game: "ac1",
        title: "알 무알림의 최후",
        brief: "유물이 만든 환영들과 싸운 끝에 [[altair|알타이어]]는 [[al-mualim|알 무알림]]을 쓰러뜨린다. 알 무알림은 '더 많은 지혜에는 더 많은 슬픔이 따른다'는 말을 남긴다.",
        summary: "유물로 만든 환영들과 싸운 끝에 [[altair|알타이어]]는 [[al-mualim|알 무알림]]을 쓰러뜨린다. 알 무알림이 \"제자는 스승을 이길 수 없다\"고 하자, 알타이어는 \"La shai'a waqe'on mutlak bal kollon mumkin(어느 것도 진실이 아니고, 모든 것은 허용된다)\"이라고 답한다. 알 무알림은 \"네가 이겼다\"며 전리품을 챙기라고 한다. 알타이어가 이것은 파괴되었어야 했다고 하자, 그는 십자군을 끝내고 진정한 평화를 불러올 유일한 물건을 파괴하라는 거냐고 되묻는다. \"더 많은 지혜를 위해서는 더 많은 슬픔이 따른다\"는 말을 남긴다.",
        links: ["temple-treasure", "assassins"],
        sources: at(AC1_MB7, [1051, 1060], [1066, 1077], [1087, 1105])
      },
      {
        id: "ev-ac1-map", year: 1191, month: 9, game: "ac1",
        title: "유물이 보여 준 지도",
        summary: "[[al-mualim|알 무알림]]은 숨을 거두기 전 \"파괴해라! 네가 하겠다고 말했으니 파괴해라!\"라고 하고, [[altair|알타이어]]는 \"난 못 하겠어\"라고 답한다. 알 무알림은 \"아니, 넌 할 수 있다. 하지만 그러지 않겠지\"라는 말을 남긴다. 알타이어가 [[temple-treasure|유물]]을 들자 정원 위로 빛나는 지구 모양의 지도가 떠오르고, [[malik|말릭]]과 암살자들이 다가온다.",
        links: [],
        sources: at(AC1_MB7, [1111, 1121], 1130, 1144)
      },
      {
        id: "ev-acr-mentors-wake", year: 1191, yearVerified: true, month: 9, dateGuess: true, game: "acr",
        title: "멘토의 경야",
        brief: "1191년 [[al-mualim|알 무알림]]을 쓰러뜨린 뒤, [[altair|알타이어]]는 그가 선악과로 [[masyaf|마시아프]]를 지배하려 했다고 밝힌다. 그의 시신을 태우려다 [[abbas|압바스]]와 맞서고, 압바스는 선악과에 손을 댔다가 그 힘에 휘말린다.",
        summary: "어쌔신 크리드: 레벨레이션에서 [[ezio|에지오]]가 두 번째 [[masyaf|마샤프]] 열쇠로 본 [[altair|알타이어]]의 기억이다. 화면에 '마시아프 1191년, 26세의 알타이어'가 나온다. [[al-mualim|알 무알림]]을 쓰러뜨린 뒤, 한 암살자가 주술사가 죽었느냐고 묻자 알타이어는 그는 주술사가 아니라 환영에 사로잡힌 평범한 사람이었다고 한다. 알타이어는 [[malik|말릭]]에게 알 무알림의 죽음을 [[jerusalem|예루살렘]]에 알리라 했다며 그 암살자에게는 [[acre|에이커]]에 알려 달라고 한다. 알타이어를 의심하는 [[abbas|압바스]]에게 그는 멘토가 [[templars|템플 기사단]]에게 오염되어 모두를 속였다며, [[robert-de-sable|로베르 드 사블레]]에게서 가져온 유물은 환영을 보여 주고 사람의 마음을 조종하는 템플 기사단의 도구 에덴의 선악과이고, 알 무알림이 오늘 그것으로 마시아프를 노예로 만들려 했다고 설명한다. 알타이어가 알 무알림의 시신을 화장하려 하자 압바스는 사람의 몸을 태우는 것은 금기라며 막고, 알타이어는 그 시신도 알 무알림의 환영일 수 있어 확실히 해야 한다고 맞선다. 압바스는 알타이어가 평생 신조를 조롱해 왔다고 비난하고, 알타이어는 압바스가 누구보다 알 무알림을 사랑하지 않았으며 아버지의 자살까지 그의 탓으로 돌렸다고 되받는다. 압바스는 그 유물을 쥘 자격이 알타이어에게 없다며 선악과에 손을 대지만, 그 힘에 휘말려 용서를 빈다. 알타이어는 선악과를 향해 우리를 가르칠 것인지 파멸로 이끌 것인지 묻는다. 기억이 끝난 뒤 에지오는 알타이어가 스물여섯에 분열된 조직의 그랜드마스터가 되었다며, 어떻게 혼자서 그런 막중한 책임과 절대적인 힘을 감당했는지 묻는다.",
        links: ["temple-treasure"],
        sources: at(ACR_P11, [1460, 1976])
      },
      {
        id: "ev-acr-new-regime", year: 1228, yearVerified: true, month: 9, day: 12, dateGuess: true, game: "acr",
        title: "새로운 체제",
        brief: "1228년 [[masyaf|마샤프]]로 돌아온 [[altair|알타이어]]는 막내아들을 처형한 [[abbas|압바스]]와 맞선다. 아내 [[maria|마리아]]가 칼에 찔려 숨지고, 알타이어는 큰아들 [[darim|다림]]과 함께 마샤프를 빠져나간다.",
        summary: "어쌔신 크리드: 레벨레이션에서 [[ezio|에지오]]가 세 번째 [[masyaf|마샤프]] 열쇠로 본 [[altair|알타이어]]의 기억이다. 화면에 '마샤프 1228년, 63세의 알타이어'가 나온다. 알타이어는 아내 [[maria|마리아]]에게 [[templars|템플 기사단]]이 키프로스의 보관소를 탈환했는데 [[abbas|압바스]]가 지원군을 보내지 않아 대학살이 벌어졌다고 한다. 그는 10년 전 두 사람이 마샤프를 떠날 때는 조직이 강했지만 그 뒤로 진보하지 못했다며, 압바스가 막내아들을 처형했으니 죽어 마땅하다고 한다. 마리아는 복수만이 답은 아니며 명예롭게 조직을 되찾지 못하면 모든 근간이 무너질 것이라고 말리고, 알타이어는 30년 전 열정이 과했던 탓에 생긴 불화가 사라지지 않았다며 그때 선악과를 훔치려 한 압바스를 쫓아냈어야 했다고 한다. 두 사람은 몽골의 위협에 맞서느라 오래 떠나 있었고, 알타이어는 큰아들 [[darim|다림]]에게 동생의 죽음을 알리는 편지를 4일 전에 보냈다. 마샤프에 돌아온 알타이어가 아들 세프가 왜 죽었는지 따지자, 압바스는 [[temple-treasure|선악과]]를 내놓으면 알려 주겠다고 하고, 30년 동안 그 유물을 쥐고 있던 알타이어가 타락했다고 한다. 알타이어가 선악과를 내주려는 순간, 한 남자가 세프를 처형하기 전에 그것이 알타이어의 명령이라고 말했으며 세프는 아버지에게 배신당했다고 믿으며 죽었다고 밝히고, 그 직후 마리아가 칼에 찔려 숨진다. 압바스는 알타이어가 조종당하고 있다며 죽이라고 하고, 달려온 다림과 함께 알타이어는 마샤프를 빠져나간다. 알타이어는 압바스가 다림의 동생과 [[malik|말릭]], 그리고 수많은 사람을 죽였다고 하고, 압바스는 선악과를 손에 넣고 가족에게 안겨 준 불명예를 갚기 위해 알타이어의 목을 치겠다고 외친다. 알타이어는 마리아를 부르며 슬퍼한다.",
        links: ["assassins"],
        sources: at(ACR_P13, [1214, 1841])
      },
      {
        id: "ev-acr-mentors-return", year: 1247, yearVerified: true, game: "acr",
        title: "멘토의 귀환",
        brief: "1247년 82세의 [[altair|알타이어]]가 [[masyaf|마샤프]]로 돌아와 충성스러운 암살자들을 모으고 [[abbas|압바스]]를 처단한다. 그는 압바스의 아버지가 스스로 목숨을 끊었다는 진실을 밝힌다.",
        summary: "어쌔신 크리드: 레벨레이션에서 [[ezio|에지오]]가 네 번째 [[masyaf|마샤프]] 열쇠로 본 [[altair|알타이어]]의 기억이다. 화면에 '마샤프 1247년, 82세의 알타이어'가 나온다. 마샤프의 암살자들은 [[abbas|압바스]]가 자면서 비명을 지르며 아버지를 부른다는 이야기를 나누고, 늙은 알타이어는 물을 얻어 마시며 압바스를 조롱하지 말라고 한다. 그는 오랫동안 고아로 살며 가족의 유산을 부끄러워했고, 나약하기 때문에 힘에 필사적이라는 것이다. 압바스가 [[al-mualim|알 무알림]]이나 알타이어와 달리 우리를 배신하지 않았다는 암살자에게, 다른 암살자는 알타이어는 배신자가 아니라 부당하게 추방되었을 뿐이라고 맞서고, 그가 알타이어임을 알아본다. 그들은 압바스가 사악한 페다이를 이용해 자신들을 성에서 떼어 놓고 있으며 진정한 암살자는 전사들의 절반도 안 된다고 한다. 알타이어는 죄 없는 자들에게 칼을 들이댄 자들은 신조를 어긴 대가로 죽음을 맞을 것이고, 여전히 신념 속에 사는 이들은 보호받아야 한다고 한다. 마을에는 늙은 암살자가 계곡에서 상인의 목숨을 살렸다는 소문이 돌고, 알타이어는 충성스러운 암살자들을 모아 압바스의 부하들을 물리치며 피를 흘리지 않도록 성으로 따라오라고 한다. 한 암살자는 20년 만에 다시 성벽 안에서 그를 본다며 그의 지혜가 필요하다고 한다. 압바스는 알타이어를 죽이라고 외치지만 암살자들은 '우리의 멘토가 돌아오셨다'며 따르지 않는다. 알타이어는 압바스가 우리가 얻은 모든 것을 자신의 악의에 바쳤다고 하고, 압바스는 알타이어가 선악과를 지켜보며 자신의 영광만 꿈꾸는 데 인생을 허비했다고 맞선다. 알타이어는 선악과로부터 삶과 죽음, 과거와 미래에 대해 많은 것을 배웠다며 그것을 보여 주고, 압바스는 알타이어가 자기 가족과 아버지에 대해 거짓말을 했다며 용서할 수 없다고 한다. 알타이어는 그것이 거짓말이 아니었다며, 열 살 때 압바스의 아버지가 찾아와 눈물을 흘리며 자기 가족을 배신한 것을 용서해 달라고 한 뒤 칼로 스스로 목을 그었다고 밝힌다. 그는 압바스의 아버지가 겁쟁이가 아니었고 자신의 명예를 되찾았다고 하고, 압바스는 다음 생이 있다면 그를 만나 진실을 알게 될 것이며 그때 알타이어를 찾아 빚을 청산하겠다고 말하고 숨을 거둔다. 기억이 끝난 뒤 에지오는 알타이어가 늙어서도 [[assassins|형제단]]을 위해 싸웠다며, 어릴 때라면 고집이라 했겠지만 이제는 그의 용기를 존경할 수 있다고, 암살자는 그의 삶의 모든 것이었다고 말한다.",
        links: ["temple-treasure"],
        sources: at(ACR_P15, [754, 1407])
      },
      {
        id: "ev-acr-passing-torch", year: 1257, yearVerified: true, month: 8, day: 12, dateGuess: true, game: "acr",
        title: "횃불 넘기기",
        brief: "1257년 [[altair|알타이어]]는 [[niccolo-polo|니콜로 폴로]]에게 [[codex|코덱스]]와 메시지가 담긴 열쇠들을 맡긴다. 몽골군의 습격을 물리친 뒤 그는 자신의 역할은 끝났다고 말한다.",
        summary: "어쌔신 크리드: 레벨레이션에서 [[ezio|에지오]]가 다섯 번째 [[masyaf|마샤프]] 열쇠로 본 [[altair|알타이어]]의 기억이다. 화면에 '마샤프 1257년, 92세의 알타이어'가 나온다. 알타이어는 [[niccolo-polo|니콜로 폴로]]에게 짧은 시간이나마 함께했다며, 이 암호([[codex|코덱스]])가 그가 묻고 싶은 많은 의문에 대한 답이 될 것이라며 건넨다. 니콜로는 [[constantinople|콘스탄티노폴리스]]로 돌아가 길드를 세운 뒤 [[venice|베네치아]]로 돌아가겠다고 하고, 알타이어는 그의 아들 마르코가 아버지의 모험 이야기를 기대하고 있겠다고 한다. 그때 [[darim|다림]]이 몽골군 선봉대가 침입해 마을이 습격받고 있다고 알리고, 알타이어는 니콜로를 마을 입구까지 데려다 주며 투석기를 준비시켜 몽골군을 물리친다. 다친 알타이어는 한 시대가 끝나는구나라고 하며, 아주 어렸을 때 우리 신념이 모든 갈등을 끝낼 수 있을 거라 믿었다고 돌아본다. 그는 이 생에서는 이걸로 충분하며 자신의 역할은 마쳤고, 진실을 찾기 위한 싸움보다 더 큰 영광은 없다고 말한다. 알타이어는 니콜로에게 마지막 부탁으로 각각 하나의 메시지가 담긴 열쇠들을 가져가 잘 지키고 필요하면 숨겨 달라고 하고, 누구에게 전하는 메시지냐는 물음에 자신도 알고 싶다고 답한다.",
        links: [],
        sources: at(ACR_P17, [1900, 2182])
      },
      {
        id: "ev-acr-lost-legacy", year: 1257, month: 8, day: 12, game: "acr",
        title: "잃어버린 유산",
        brief: "[[altair|알타이어]]는 책들을 폴로와 [[darim|다림]]에게 맡겨 내보내고, 도서관이 실은 선악과를 숨긴 피난처임을 알린다. 그리고 선악과는 때가 오기 전까지 절대 발견되어선 안 된다며 홀로 남는다.",
        summary: "어쌔신 크리드: 레벨레이션에서 [[ezio|에지오]]가 [[masyaf|마샤프]] 도서관에서 본 [[altair|알타이어]]의 마지막 기억이다. 알타이어가 책들을 어떻게 했느냐고 묻자, [[darim|다림]]은 일부는 폴로에게 보냈고 나머지는 자신이 알렉산드리아로 가져갈 것이라고 한다. 책을 보관하지 않을 거라면 왜 도서관을 지었느냐는 다림에게 알타이어는 몽골군이 돌아왔을 때 마샤프는 텅 비어 있어야 한다고 하고, 다림은 이곳이 도서관이 아니라 피난처라는 것을 깨닫는다. 알타이어는 이곳에 담긴 비밀이 전해질 때까지 이것을 강렬히 원하는 자들로부터 숨겨 두어야 한다며, 가족과 함께 잘 살라고 아들을 떠나보낸다. 홀로 남은 알타이어의 귀에 '큰 지혜는 큰 비탄이며, 지식이 늘어나면 슬픔도 늘어난다'는 [[al-mualim|알 무알림]]의 목소리와, 선악과가 무엇을 말하느냐며 그것을 내려놓으라고 애원하던 [[maria|마리아]]의 목소리가 되살아난다. 알타이어는 선악과에서 먼저 온 자들의 부흥과 몰락에 대한 환상과 메시지를 보았지만, 그들이 누구였고 무엇을 가져왔는지 묻는다. 그는 누가 묻거든 선악과를 키프로스나 일본, 혹은 바닷속에 버렸다고 말하라며, 선악과는 적절한 때가 되기 전에는 절대로 발견되어선 안 된다고 한다.",
        links: ["temple-treasure"],
        sources: at(ACR_P20, [494, 660])
      },
      {
        id: "ev-altair-codex-apple", year: 1191, game: "ac2",
        title: "유물과 씨름하는 알타이어",
        brief: "역사 자료 1쪽. [[al-mualim|알 무알림]]을 없앤 뒤 [[altair|알타이어]]는 유물을 파괴하려다 오히려 그것을 이해하려고 몇 주, 몇 달을 매달리며, 유물의 기능이 지배와 조종이라고 적는다.",
        summary: "어쌔신 크리드 II에서 모을 수 있는 [[altair|알타이어]]의 [[codex|역사 자료]] 1쪽에 적힌 이야기다. [[al-mualim|알 무알림]]을 없앤 뒤 알타이어는 유물과 함께 수일, 어쩌면 몇 주나 몇 달을 보내며 확신을 잃는다. 사람들이 음식을 가져다주거나 탐구를 멈추라고 했고, [[malik|말릭]]은 아예 모두 그만두라고까지 했지만, 그는 [[temple-treasure|에덴의 조각]]을 반드시 이해해야 한다며 멈추지 않는다. 그는 유물의 기능이 지배와 조종이고, 빛나는 모습에 눈이 먼 자들은 원하는 것을 모두 얻는 대신 절대적인 복종을 대가로 치른다고 적는다. 아버지 같던 알 무알림이 가장 큰 적이 되었지만 그의 환영을 없애고 자유로워졌다면서도, 파괴하기로 마음먹었던 유물을 이해하려고 앉아 있다고 쓴다.",
        links: [],
        sources: at(AC2_P33, [370, 492])
      },
      {
        id: "ev-altair-codex-reform", year: 1191, game: "ac2",
        title: "암살단을 다시 세우다",
        brief: "역사 자료 6쪽. [[altair|알타이어]]는 [[robert-de-sable|로베르]]가 죽어도 [[templars|템플 기사단]]은 건재하다며, 요새와 낡은 관습을 버리고 [[assassins|암살단]]이 새롭게 다시 태어나야 한다고 쓴다.",
        summary: "어쌔신 크리드 II에서 모을 수 있는 [[altair|알타이어]]의 [[codex|역사 자료]] 6쪽에 적힌 이야기다. [[robert-de-sable|로베르 드 사블레]]는 죽었을지 모르지만 그의 조직은 건재하며, 이제 그림자 속으로 숨어 추적하기 어려워졌고 키프로스에는 이미 소문이 무성하다고 쓴다. 알타이어는 [[assassins|암살단]]의 계획도 바뀌어야 한다며, 요새를 버리고 사람들 앞에서 화려하게 암살하지 않고 조심스레 덫을 놓아야 한다고 적는다. 손가락을 자르는 관습도, 지상낙원에 대한 소망도, 독을 금지하는 것도 의미가 없으며, 암살단의 검은 손가락을 자르지 않고도 쓸 수 있고 거짓말과 수도원으로 자신들을 감출 필요도 없다고 한다. '우리는 새롭게 다시 태어나야 한다'고 끝맺는다.",
        links: ["templars", "hidden-blade"],
        sources: at(AC2_P33, [526, 576])
      },
      {
        id: "ev-animus-memo-2008", year: 2008, yearVerified: true, month: 1, game: "acr",
        title: "애니머스 프로젝트 1분기 브리핑",
        brief: "'잃어버린 기록'의 2008년 [[animus|애니머스]] 프로젝트 1분기 브리핑. [[warren-vidic|워렌 비딕]]은 예산 증액과 새 지하 연구소, 더 작아진 애니머스와 86.7%의 기억 접속 성공률을 보고한다.",
        summary: "어쌔신 크리드: 레벨레이션의 '잃어버린 기록'에 나오는 [[animus|애니머스]] 메모에서 언급된다. 2008년 1월 바티칸 시의 [[abstergo|앱스테르고]] 연구 시설 '애니머스 프로젝트'에 대한 첫 분기 브리핑으로, [[warren-vidic|워렌 비딕]]이 쓴 것이다. 프로젝트를 위해 앱스테르고 연구 개발 연 예산 9억 6천만 달러의 25%를 할당해 달라는 요청이 승인되어 예산이 50% 늘었고, 최신 버전 장치에 앞서 새 지하 연구소 선정을 마쳤다. 장치 메인프레임은 이전보다 30% 작아져 이대로라면 휴대용 애니머스도 가능할 것이며, 시험에서 의도한 조상의 기억에 접속하는 성공률은 86.7%였다. 또 암살자 기술 전송을 계속하기 위해 준비하고 있으며, 단서 지도 작성을 위한 조상 DNA를 탐색하고 있다고 한다.",
        links: [],
        sources: at(ACR_P31, [255, 320])
      },
      {
        id: "ev-lucy-letter-2010", year: 2010, yearVerified: true, month: 7, game: "acr",
        title: "루시가 클레이에게 쓴 첫 편지",
        summary: "어쌔신 크리드: 레벨레이션의 '잃어버린 기록'에 나오는 편지에서 언급된다. 2010년 7월 [[lucy-stillman|루시]]가 [[subject-16|클레이]]에게 쓴 편지로, 일정대로 움직이고 있으며 자신이 실험체 15의 실험을 진행하는 동안 [[warren-vidic|비딕]]은 경영진과 바쁘게 움직이고 있다고 한다. 루시는 훈련하는 동안 [[animus|애니머스]] 코드베이스 안쪽을 조사하는 데 집중하라며 저장소는 이미 자신이 조사했다고 하고, 클레이가 들어오면 꼭 보호해 주겠다고 약속한다.",
        links: ["abstergo"],
        sources: at(ACR_P31, [320, 345])
      },
      {
        id: "ev-comstatic-call-2011", year: 2011, yearVerified: true, month: 4, game: "acb",
        title: "앱스테르고 통화 기록: 컴스태틱 고객 지원실",
        brief: "여덟 번째 클러스터의 2011년 통화 기록. 케이블 화면에서 가족의 개인 정보와 뇌파 관련 문구를 본 고객 제임슨에게 [[abstergo|앱스테르고]]가 '기술자'를 보낸다.",
        summary: "어쌔신 크리드: 브라더후드의 여덟 번째 클러스터에서 언급된다. '[[abstergo|앱스테르고]] 통화 기록 2011년 4월'이라는 기록으로, 케이블 회사 컴스태틱의 고객 지원실에 제임슨이라는 고객이 HD 케이블 서비스 때문에 전화한다. 그는 172번에서 173번으로 채널을 바꾸면 그 사이에 자신과 아들의 이름, 신용카드 구매와 이동 내역, 생체 인식 패턴과 'EEG 무선', 'ARAS' 같은 말이 나오는 화면이 보인다며 케이블이 가족의 몸에 영향을 주도록 프로그램된 것 같다고 한다. 전화를 넘겨받은 남자는 기술자가 가고 있다고 하고, 제임슨의 아들은 이상한 사람이 문을 부술 것 같다고 한다.",
        links: ["templars"],
        sources: at(ACB_MS, [4800, 4935])
      },
      {
        id: "ev-clay-infiltration", year: 2011, yearVerified: true, month: 2, day: 1, game: "acr",
        title: "실험체 16의 앱스테르고 잠입",
        brief: "'잃어버린 기록'에서 [[subject-16|클레이]]는 [[william-m|윌리엄]]의 계획에 따라 [[abstergo|앱스테르고]]에 붙잡혀 실험체 16이 된다. [[warren-vidic|비딕]]은 그를 [[animus|애니머스]]에 계속 들여보내며 선악과의 행방을 찾는다.",
        summary: "어쌔신 크리드: 레벨레이션의 '잃어버린 기록' 기억에서 [[subject-16|클레이 카츠마렉]]이 되짚는 일이다. [[william-m|윌리엄]]은 클레이의 팀이 이탈리아에 있는 [[abstergo|앱스테르고]]의 새 연구소로 가며, 그들이 [[animus|애니머스]] 장치로 무엇을 개발하는지 알고 싶다고 한다. 세 번째 팀원 [[lucy-stillman|루시 스틸먼]]은 앱스테르고에 잠입하도록 훈련받아 17살 때부터 [[assassins|암살단]] 외부에서 자랐고 기록도 모두 삭제되었다. 윌리엄은 작전을 2011년 2월 1일에 결행한다며, 클레이가 앱스테르고의 혈통 발견과 수집 부서에 붙잡혀 실험체가 될 것이고, 루시가 밤에 그를 애니머스에 직접 접속하게 해 주며 충분한 정보가 모이면 그를 빼낼 것이라고 한다. 앱스테르고에서 [[warren-vidic|비딕]]은 클레이를 '실험체 16'이라 부르며 애니머스로 역사의 영광을 되돌릴 수 있다고 하고, 쉬게 해 달라는 그를 계속 애니머스에 들여보낸다. 비딕은 선악과를 보면 즉시 알리라고 하고, 기억 속에서 [[ezio|에지오 아디토레]]라는 암살자의 이름이 나오자 그에 대한 보고서를 가져오라고 한다. 클레이가 찾는 선악과가 무엇이냐고 묻자 비딕은 대답하면 실험이 끝난 뒤에도 풀려날 수 없을 것이라고 하고, 시체를 어느 강에 던질 거냐는 물음에는 공포가 느껴진다며 그래야 한다고 답한다. 윌리엄은 임무에 집중하라며 루시가 그를 꺼내 줄 것이라고 한다.",
        links: ["temple-treasure"],
        sources: at(ACR_P28, [10, 1420])
      },
      {
        id: "ev-clay-juno", year: 2011, month: 2, monthTo: 12, game: "acr",
        title: "주노와 실험체 16",
        brief: "[[animus|애니머스]] 속에서 [[juno|주노]]가 클레이에게 나타나 에덴의 일을 보여 주며 [[desmond|데스몬드 마일즈]]를 도우라고 한다. 클레이는 거절한다.",
        summary: "어쌔신 크리드: 레벨레이션의 '잃어버린 기록' 기억에서 [[subject-16|클레이 카츠마렉]]이 되짚는 일이다. [[animus|애니머스]] 속에서 '비밀보다 부담스러운 것은 없다', '이런 친구가 있으면 누가 적을 원하겠나' 같은 목소리들이 이어지는 가운데, [[juno|주노]]가 나타나 한때 주노라고 불렸던 자신이 길을 보여 주겠다며 에덴의 일을 기억하라고 한다. 클레이는 [[adam|아담]]이 '이브, 이건 무슨 장치지?'라고 묻고 [[eve|이브]]가 '만져 봐요, 아담. 그럼 알 수 있을 거예요'라고 답하는 장면을 본다. 이어 그는 아버지에게 [[william-m|윌리엄]], [[rebecca-crane|레베카]]와 함께 가속기 때보다 훨씬 좋은 일을 하고 있어 행복하다고 했지만, 아버지는 이번 달 수표를 못 받았다며 가족을 도와야 한다고 했고, 클레이는 어머니에게도 그래서 떠났느냐고 되받았다. 무엇이 일어났고 일어날지 알겠다는 클레이에게 주노는 [[desmond|데스몬드 마일즈]]를 도우라고 하고, 클레이가 거절하자 이 메시지는 수천 년 동안 주인을 기다려 왔으며 곧 약속이 이루어질 것이라고 한다.",
        links: ["temple-treasure"],
        sources: at(ACR_P28, [1420, 2106])
      },
      {
        id: "ev-abstergo-heir-2012", year: 2012, yearVerified: true, month: 1, game: "acb",
        title: "앱스테르고 일급 비밀: 후계자에게 남긴 녹음",
        summary: "어쌔신 크리드: 브라더후드의 열 번째 클러스터에서 언급된다. '앱스테르고 일급 비밀 2012년 1월'이라는 녹음으로, 세상을 떠나는 남자가 [[abstergo|앱스테르고]]를 물려받을 사람에게 인류의 희망인 회사를 넘긴다며 주위의 고문들을 믿지 말라고 한다. 그는 자신들이 자본주의를 만들었지만 자본주의자는 아니며 목적은 고귀하다고 하고, 사람들이 경제학자와 엔터테인먼트에 면역이 되어 자유 시장이 죽으면 자신들에게 등을 돌릴 테니 지체하지 말라고 한다.",
        links: ["templars"],
        sources: at(ACB_MS, [5430, 5560])
      },
      {
        id: "ev-clay-truth", year: 2012, month: 2, monthTo: 7, game: "acr",
        title: "실험체 16이 알아낸 진실",
        brief: "[[abstergo|앱스테르고]] 메인프레임에 들어간 클레이는 [[warren-vidic|비딕]]이 [[desmond|데스몬드]]를 [[temple-treasure|에덴의 조각]]을 찾는 열쇠로 보고 있으며, [[lucy-stillman|루시]]를 이용해 그를 빼내려 한다는 것을 엿듣는다. 클레이는 '함정이야'라고 말한다.",
        summary: "어쌔신 크리드: 레벨레이션의 '잃어버린 기록' 기억에서 [[subject-16|클레이 카츠마렉]]이 되짚는 일이다. 의사가 클레이에게 팔리페리돈을 처방했다며 1년이 넘도록 그에게 실험을 하고 있으니 충분히 쉬어야 한다고 하자, [[warren-vidic|비딕]]은 그가 회복되면 다시 일을 해야 하니 알려 달라며 의사는 자신의 일에나 집중하라고 한다. 클레이는 아버지에게 어머니가 떠나 힘드시겠다며 수표를 보냈다고 한다. [[abstergo|앱스테르고]]의 메인프레임에 들어간 클레이는 비딕의 이야기를 엿듣는다. 비딕은 실험체 16에게서 모은 [[ezio|에지오 아디토레]]의 데이터와 조상 계보가 일치하는 완벽한 후보 [[desmond|데스몬드 마일즈]]를 찾았으며, 그가 순순히 세부 사항을 넘겨주지는 않겠지만 [[temple-treasure|에덴의 조각]]이 있는 곳을 알아내는 열쇠라고 한다. 비딕은 과학자들이 시험을 진행하고 있으며, 에덴의 조각 하나를 인공위성 안에 장착해 지구로 조준할 수 있다면 유토피아가 손에 들어오는 것이라고 한다. 이어 비딕은 [[lucy-stillman|루시]]에게, 데스몬드의 [[animus|애니머스]] 실험이 순조롭지 않으면 그를 앱스테르고에서 빼내 편하게 비밀을 털어놓을 곳으로 데려가라고 하며, 그녀의 암살자 신분은 속임수일 뿐이라고 한다. 데스몬드가 이메일을 읽은 뒤 루시가 암살자들 사이에서 자유롭게 비밀 연락을 할 수 있게 하고, 그녀가 침투하면 자신이 애니머스 테이프를 가지러 가겠다고 한다. 비딕은 데스몬드가 선악과로 인도하면 그것을 가져오라며, 루시가 [[templars|템플 기사단]]의 명령에 잘 따라 주었고 그 충성을 잊지 않겠다고 한다. 그리고 암살자들 사이에 잠입하면 그들에게 왜 그렇게 오랫동안 혼자 내버려 두었는지 물어봐도 되겠다고 덧붙인다. 이를 들은 클레이는 '함정이야'라고 한다.",
        links: [],
        sources: at(ACR_P29, [10, 802])
      },
      {
        id: "ev-lucy-letter-2012", year: 2012, yearVerified: true, month: 7, game: "acr",
        title: "루시가 클레이에게 쓴 두 번째 편지",
        brief: "2012년 7월 [[lucy-stillman|루시]]가 클레이에게 쓴 편지. [[william-m|윌리엄]]은 사람들을 이용할 뿐이고 [[abstergo|앱스테르고]]는 사람들을 도우려 한다며, 클레이를 놓아줄 수 없어 미안하다고 쓴다.",
        summary: "어쌔신 크리드: 레벨레이션의 '잃어버린 기록'에 나오는 편지에서 언급된다. 2012년 7월 [[lucy-stillman|루시]]가 [[subject-16|클레이]]에게 쓴 편지로, 어젯밤의 보안 기록을 봤다며 조금씩 말해 주면서 그를 자기 편으로 만들고 싶었지만 이제 너무 늦었다고 한다. 루시는 [[william-m|윌리엄]]이 [[templars|템플 기사단]]과의 전쟁에서 자신이 해치는 사람들의 인생을 생각하지 않고 우리를 이용하고 있다며, 그런 사람을 어떻게 믿겠느냐고 한다. 그녀는 [[abstergo|앱스테르고]]는 사람들을 돕고자 하며 세상의 현실과 그 한계를 알고 있다고 한다. 보안 기록은 지워서 [[warren-vidic|비딕]]은 침입 흔적을 찾지 못할 것이지만, 클레이를 떠나게 할 수는 없으며 윌리엄과 다른 사람들은 절대 알아선 안 된다며 미안하다고 한다.",
        links: [],
        sources: at(ACR_P31, [355, 410])
      },
      {
        id: "ev-clay-quarantine", year: 2012, month: 8, day: 9, monthTo: 9, game: "acr",
        title: "애니머스에 격리된 클레이 카츠마렉",
        summary: "어쌔신 크리드: 레벨레이션의 '잃어버린 기록' 마지막 기억 '여정의 끝'이다. [[juno|주노]]는 [[subject-16|클레이 카츠마렉]]에게 이제 눈이 열렸으니 [[desmond|데스몬드 마일즈]]를 도우라고 하고, 클레이는 알겠다고 답한다. 주노는 그들이 우리가 고통받은 만큼 고통받아야 한다고 말한다. 이어 [[animus|애니머스]]는 'DNA와 메모리 스캔됨. 업로드 완료. 클레이 카츠마렉 구조 격리 중.'이라고 알린다.",
        links: [],
        sources: at(ACR_P30, [11, 1610])
      },
      {
        id: "ev-clay-death", year: 2012, yearVerified: true, month: 8, day: 8, game: "acr",
        title: "클레이 카츠마렉의 장례",
        brief: "2012년 8월 8일 [[subject-16|클레이 카츠마렉]]의 장례가 치러진다. 데이터베이스에 따르면 그는 손목을 그어 죽기 전까지 벽에 그림을 그리며 계획을 세웠다.",
        summary: "어쌔신 크리드: 레벨레이션의 '잃어버린 기록' 기억에서 [[subject-16|실험체 16]] 클레이 카츠마렉이 [[animus|애니머스]] 속에서 되짚는 장면이다. 전도사가 '여호와는 나의 목자시니'로 시작하는 시편을 읊는 가운데 장례가 치러지고, 영정 사진 옆 묘비에는 'CLAY KACZMAREK August 8, 2012.'가 새겨져 있다. 애니머스 데이터베이스의 실험체 16 카드에 따르면, 소문으로는 [[lucy-stillman|루시]]의 파트너이자 암살자였던 진짜 클레이는 스스로 손목을 그어 죽었으며, 마지막 순간까지 기억들을 떠올리며 계획을 세우고 손가락으로 벽에 그림을 그렸다.",
        links: [],
        sources: at(ACR_P26, [130, 210])
      },
      {
        id: "ev-desmond-captured", year: 2012, month: 9, day: 1, game: "acr",
        title: "앱스테르고에 붙잡힌 데스몬드",
        brief: "농장을 떠나 9년 뒤 바텐더로 살던 [[desmond|데스몬드]]를 [[abstergo|앱스테르고]]가 찾아온다. [[warren-vidic|비딕]]은 그가 암살자이며 원하는 것이 그의 머릿속에 있다고 말한다.",
        summary: "어쌔신 크리드: 레벨레이션의 '데스몬드의 여행' 기억에서 [[desmond|데스몬드]]가 회상하는 일이다. 농장을 떠난 지 9년이 지나 도시의 광채는 사라지고 옛 친구나 가족 없이 느끼는 자유는 텅 빈 것이 되었을 때, [[abstergo|앱스테르고]]가 그를 찾아왔다. 정보가 필요하다는 [[warren-vidic|비딕]]에게 데스몬드는 자신은 바텐더일 뿐이라고 하지만, 비딕은 그가 누구이고 무엇인지 안다며 그는 암살자이고 고용주가 원하는 것이 그의 머릿속에 봉인되어 있다고 한다. 데스몬드는 가족이 가르친 것을 잊으려 인생의 반을 허비했지만 갑자기 모든 것을 되돌리고 싶어졌다고 돌아본다. 그는 몇 달 만에 삶이 송두리째 바뀌었으며, 이제는 '나의 이름은 데스몬드 마일즈, 나는 암살자다'라고 말한다.",
        links: [],
        sources: at(ACR_P24, [1464, 1922])
      },
      {
        id: "ev-first-session", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "첫 접속 실패",
        summary: "영어 음성에 따르면 처음 [[animus|애니머스]]에 접속했을 때 [[desmond|데스몬드]]는 기억에 고정되지 못한다. 심리적 충격이 너무 커서 거부 반응을 보인다는 말이 나오고, \"보이는 건 진짜가 아니라 과거의 영상일 뿐\"이라는 진정에도 효과가 없자 그를 끌어낸다.",
        links: ["warren-vidic", "lucy-stillman"],
        sources: at(AC1_MS, [0, 6], [20, 60])
      },
      {
        id: "ev-ac2-ezio-birth", year: 1459, yearVerified: true, month: 6, day: 24, dateGuess: true, game: "ac2",
        title: "에지오의 탄생",
        summary: "[[animus|애니머스]] 화면에 '[[subject-16|실험체 16]] · 비밀 정보'와 '[[desmond|실험체 17]] · 데스몬드 마일즈'가 나란히 뜨고, '관련 메모리 검색 중', '메모리 비교' 뒤에 기억에 접속한다. 한 여인이 아이를 낳고, \"도련님이십니다!\"라는 말에 일하다 소식을 듣고 달려온 남편이 아이를 안는다. 그는 \"너는 [[auditore-family|아디토레 가문]]의 사내란다. 너는 용사로 태어났어!\"라고 말하고, 아이의 이름을 \"[[ezio|에지오 아디토레 다 피렌체]]\"로 정한다.",
        links: [],
        sources: [...at(AC2_P1, [428, 449], [457, 465], [471, 531]), ...at(ACB_P1, [445, 465])]
      },
      {
        id: "ev-ac2-vieri-brawl", year: 1476, yearVerified: true, month: 12, day: 26, dateGuess: true, game: "ac2",
        title: "다리 위의 패싸움",
        summary: "[[ezio|에지오]]와 친구들이 [[vieri-de-pazzi|비에리 데 파치]] 일당과 맞붙는다. 비에리가 [[auditore-family|아디토레 가문]]을 모욕하고 불행을 떠넘겼다는 이유다. 비에리는 오히려 에지오의 여동생을 들먹이며 도발한다. 싸움 도중 형 [[federico|페데리코]]가 나타나 함께 싸우고, 파치 쪽이 물러난다. 입술을 다친 에지오는 돈이 없어, 쓰러진 상대들의 주머니를 뒤져 치료비를 마련한 뒤 의사에게 간다.",
        links: ["florence"],
        sources: at(AC2_P2, 10, [44, 98], [155, 175], [249, 274], [343, 350], [427, 454])
      },
      {
        id: "ev-ac2-race", year: 1476, yearVerified: true, month: 12, day: 26, dateGuess: true, game: "ac2",
        title: "형제의 지붕 달리기",
        summary: "집에 가기 전 [[federico|페데리코]]가 교회 지붕까지 달리기 시합을 제안한다. 지붕 위에서 둘은 좋은 삶을 살고 있다며, 이 삶도 자신들도 절대 변하지 않기를 바란다.",
        links: ["ezio"],
        sources: at(AC2_P2, [532, 552], [560, 577], [600, 607])
      },
      {
        id: "ev-acb-cristina-first", year: 1476, yearVerified: true, month: 12, dateGuess: true, game: "acb",
        title: "크리스티나와의 첫 만남",
        brief: "1476년 형 [[federico|페데리코]]의 부추김으로 [[cristina|크리스티나]]에게 말을 걸었다 퇴짜 맞은 [[ezio|에지오]]는, 그녀를 괴롭히던 [[vieri-de-pazzi|비에리]]를 쫓아내고 이름을 알게 된다.",
        summary: "어쌔신 크리드: 브라더후드의 크리스티나 기억이다. 화면에 '[[florence|피렌체]] 1476년'이 나온다. 형 [[federico|페데리코]]가 한 여자를 가리키며 가서 말을 걸어 보라고 하고, 남자들은 대부분 예쁜 여자 앞에서 주눅 들기 마련이니 용기를 내 말을 거는 사람이 미인을 차지한다고 부추긴다. [[ezio|에지오]]는 그녀 앞에서 얼어붙어 이름을 묻다가 퇴짜를 맞고, 한 번만 더 기회를 달라고 하지만 그녀는 웃으며 가 버린다. 에지오는 그녀를 뒤따라가 집 앞에서 [[vieri-de-pazzi|비에리 데 파치]]가 그녀를 괴롭히는 것을 보고 끼어든다. 비에리는 에지오에게 지고 달아나며 방해한 대가로 그의 가족 모두가 혹독히 치를 것이라고 한다. 그녀는 에지오에게 고맙다며 자신의 이름이 [[cristina|크리스티나]]라고 알려 주고, 결국 기회를 얻었다고 한다.",
        links: [],
        sources: at(ACB_P34, [8, 381])
      },
      {
        id: "ev-ac2-cristina", year: 1476, yearVerified: true, month: 12, day: 26, dateGuess: true, game: "ac2",
        title: "크리스티나의 집",
        summary: "[[ezio|에지오]]는 밤늦게 [[cristina|크리스티나]]를 찾아가 함께 밤을 보낸다. 아침에 크리스티나의 아버지가 둘을 발견하고 경비병을 부르자, 에지오는 지붕으로 달아난다.",
        links: [],
        sources: at(AC2_P2, [635, 637], [679, 745], [780, 819])
      },
      {
        id: "ev-ac2-medici-letter", year: 1476, yearVerified: true, month: 12, day: 27, dateGuess: true, game: "ac2",
        title: "메디치 은행 심부름",
        summary: "아버지 [[giovanni-auditore|지오반니]]는 파치와의 싸움과 [[cristina|크리스티나]] 일을 다 안다며, 젊을 때 자기 모습과 똑같다고 말한다. 그리고 [[lorenzo-medici|로렌조 메디치]]가 검토할 서류를 메디치 은행에 가져다 주라고 한다. 은행 사람은 로렌조가 카레지 빌라에 가서 내일이 지나야 돌아온다고 전한다. 돌아온 [[ezio|에지오]]는 아버지가 [[uberto-alberti|우베르토 알베르티]]와 이야기하는 것을 보는데, 우베르토는 \"프란체스코는 감옥에 있지 않나\"라며 지오반니를 안심시킨다.",
        links: ["francesco-de-pazzi"],
        sources: at(AC2_P2, [992, 1046], [1107, 1126], [1192, 1241])
      },
      {
        id: "ev-ac2-pazzi-trial", year: 1476, yearVerified: true, month: 12, day: 27, dateGuess: true, game: "ac2",
        title: "프란체스코 데 파치의 혐의",
        summary: "어머니 [[maria-auditore|마리아]]는 [[ezio|에지오]]가 [[vieri-de-pazzi|비에리]]와 싸운 일을 알고 있다. 비에리도 아버지 [[francesco-de-pazzi|프란체스코 데 파치]]의 일로 괴로울 것이라며, 프란체스코가 좋은 사람은 아니지만 사람을 죽일 만큼 나쁜 사람이었는지는 몰랐다고 한다. 에지오의 아버지가 증거를 가진 유일한 사람이라 증언하게 될 것이라고도 말한다.",
        links: ["giovanni-auditore"],
        sources: at(AC2_P2, [1317, 1393])
      },
      {
        id: "ev-ac2-leonardo", year: 1476, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "레오나르도와의 만남",
        summary: "어머니 [[maria-auditore|마리아]]를 따라 화가 [[leonardo|레오나르도]]의 작업실에 간 [[ezio|에지오]]는 그의 그림 옮기는 일을 돕는다. 레오나르도는 그림이 좋긴 하지만 건축이나 해부학처럼 좀 더 실체적이고 직접적인 일을 하고 싶다고 털어놓는다. 에지오는 아버지 일을 돕고 있다고 말한다.",
        links: [],
        sources: at(AC2_P2, [1484, 1525], [1525, 1550], [1612, 1621])
      },
      {
        id: "ev-ac2-duccio", year: 1476, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "두치오 혼내 주기",
        summary: "여동생 [[claudia|클라우디아]]가 결혼을 약속한 [[duccio|두치오]]가 바람을 피운다는 소문에 울고 있다. [[ezio|에지오]]는 다른 여자에게 반지를 선물하는 두치오를 찾아가 따지고, 혼내 준다.",
        links: [],
        sources: at(AC2_P2, [1674, 1699], [1768, 1829])
      },
      {
        id: "ev-ac2-petruccio", year: 1476, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "페트루치오의 깃털",
        summary: "몸이 아파 침대에서 쉬어야 할 막내 동생 [[petruccio|페트루치오]]가 밖에 나와 있다. [[ezio|에지오]]는 동생이 원하는 깃털을 지붕 위를 돌아다니며 모아다 준다. 왜 깃털이 필요한지는 때가 되면 말해 주겠다고 한다.",
        links: [],
        sources: at(AC2_P2, [1953, 1960], [2122, 2130])
      },
      {
        id: "ev-ac2-delivery", year: 1476, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "아버지의 특별한 배달",
        summary: "[[giovanni-auditore|지오반니]]는 [[ezio|에지오]]에게 시내의 협력자들에게 서류를 전하고, 근처 비둘기 우리에서 전갈을 가져오라고 한다. 서류를 받은 사람은 지오반니에게 \"그들이 오늘 저녁 이동할 것\"이라고 전하라며, 설명도 없이 떠난다.",
        links: [],
        sources: at(AC2_P3, [5, 26], [162, 178])
      },
      {
        id: "ev-ac2-arrest", year: 1476, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "아디토레 가문 체포",
        summary: "집에 돌아온 [[ezio|에지오]]에게 하녀 [[annetta|아네타]]가 경비들이 아버지와 형제들을 시뇨리아 광장의 베키오 궁전 감옥으로 끌고 갔다고 알린다. 어머니 [[maria-auditore|마리아]]는 저항하다 큰 충격을 받았다. 아네타는 어머니와 [[claudia|클라우디아]]를 자기 언니 집으로 데려가고, 경비들은 에지오도 찾고 있다.",
        links: ["giovanni-auditore", "federico", "petruccio", "auditore-family", "florence"],
        sources: at(AC2_P3, [281, 326])
      },
      {
        id: "ev-ac2-prison", year: 1476, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "감옥의 아버지",
        summary: "[[ezio|에지오]]는 벽을 타고 감옥 창가에 올라 아버지를 만난다. [[giovanni-auditore|지오반니]]는 이런 일이 벌어질 줄은 알았지만 이렇게 빨리일 줄은 몰랐다고 하며, 설명할 시간이 없다고 말한다. 집 사무실의 숨겨진 문 뒤에 있는 상자에서 모든 것을 챙기고, 그 안의 편지와 서류를 [[uberto-alberti|우베르토]]에게 가져다 주라고 한다.",
        links: [],
        sources: at(AC2_P3, [537, 594])
      },
      {
        id: "ev-ac2-chest", year: 1476, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "숨겨진 상자",
        summary: "[[ezio|에지오]]는 [[eagle-vision|매의 눈]]으로 아버지 사무실의 숨겨진 문을 찾는다. 그 뒤의 상자에서 하얀 로브와 검, 그리고 편지를 꺼내고 로브를 입는다. 편지는 '보낸 사람: [[giovanni-auditore|지오반니 아디토레]]'로 데이터베이스에 기록되지만, 화면의 손글씨는 읽을 수 없다.",
        links: ["hidden-blade"],
        sources: at(AC2_P3, [710, 770])
      },
      {
        id: "ev-ac2-uberto-night", year: 1476, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "우베르토의 약속",
        summary: "거리에서 경비들은 [[ezio|에지오]]를 반역자라 부르며 덤빈다. 에지오는 밤에 [[uberto-alberti|우베르토 알베르티]]를 찾아가 서류를 건넨다. 우베르토는 오해가 있었다며, 서류에 이 도시와 [[auditore-family|아디토레 가문]]에 대한 음모의 증거가 담겨 있으니 내일 아침 재판에서 보이기만 하면 아버지와 형제들이 풀려날 것이라고 한다.",
        links: [],
        sources: at(AC2_P3, [800, 813], [870, 942])
      },
      {
        id: "ev-ac2-execution", year: 1476, yearVerified: true, month: 12, day: 29, dateGuess: true, game: "ac2",
        title: "아디토레 처형",
        summary: "광장에서 [[uberto-alberti|우베르토]]는 [[giovanni-auditore|지오반니]]를 반역죄로 재판하고, 증거로 전달된 서류를 \"모르겠다\"고 잡아뗀다. 그는 무죄의 증거가 없다며 지오반니와 공범들에게 사형을 선고한다. 지오반니는 \"네가 바로 반역자\"라며 언젠가 갚아 주리라고 외치고, 지오반니와 [[federico|페데리코]], [[petruccio|페트루치오]]는 교수대에서 처형된다. [[ezio|에지오]]가 \"아버지!\"라고 외치자 우베르토는 그도 한패라며 잡으라고 한다. 에지오는 도망친다.",
        links: ["auditore-family", "florence"],
        sources: at(AC2_P3, [1053, 1101], [1106, 1131])
      },
      {
        id: "ev-acb-last-rites", year: 1476, yearVerified: true, month: 12, day: 29, dateGuess: true, game: "acb",
        title: "가족의 마지막 길",
        brief: "1476년 가족이 처형된 뒤 [[ezio|에지오]]는 [[cristina|크리스티나]]의 도움으로 시신들을 강가에서 수습해 장례를 치른다. 함께 떠나자는 말에 그녀는 거절하고, 에지오는 펜던트를 건넨다.",
        summary: "어쌔신 크리드: 브라더후드의 크리스티나 기억이다. 화면에 '[[florence|피렌체]] 1476년'이 나온다. [[ezio|에지오]]는 찾아온 [[cristina|크리스티나]]에게 가족을 저렇게 둘 수는 없다며 장례를 치러 편히 보내 주고 싶다고 한다. 교수대의 시신들이 이미 치워진 것을 본 에지오는 경비병에게 캐물어 시신들을 강으로 가져가 버릴 것이라는 말을 듣는다. 강가의 경비병들을 다 죽여야겠다는 에지오를 크리스티나는 그들이 뭘 잘못했느냐며 말리고, 에지오는 몰래 지나가 가족들을 한 명씩 강 쪽으로 데려온다. 에지오는 도시를 떠나야 할 것 같다며 함께 가자고 하지만, 크리스티나는 가족 때문에 그럴 수 없다고 한다. 에지오는 그녀에게 펜던트를 건네며 이제 우린 계속 함께하는 거라고 한다.",
        links: ["giovanni-auditore", "federico", "petruccio"],
        sources: at(ACB_P34, [381, 961])
      },
      {
        id: "ev-ac2-annetta-meet", year: 1476, yearVerified: true, month: 12, day: 29, dateGuess: true, game: "ac2",
        title: "아네타와의 재회",
        summary: "처형장에서 달아난 [[ezio|에지오]]를 [[annetta|아네타]]가 찾아낸다. 에지오는 막을 수 없었다며 괴로워하고, 아네타는 어머니와 누이가 무사하다며 두오모 북쪽에 있는 자기 언니 집에서 만나자고 한다.",
        links: ["florence"],
        sources: at(AC2_P4, 7, [35, 62])
      },
      {
        id: "ev-ac2-paola", year: 1476, yearVerified: true, month: 12, day: 29, dateGuess: true, game: "ac2",
        title: "파올라의 가르침",
        brief: "[[paola|파올라]]는 복수를 서두르는 [[ezio|에지오]]에게 살아남는 법부터 가르치며 군중 속에 섞이는 법과 소매치기를 익히게 하고, 고장 난 손목 장치는 [[leonardo|레오나르도]]에게 가져가 보라고 한다.",
        summary: "[[annetta|아네타]]의 언니 [[paola|파올라]]의 집에 도착한 [[ezio|에지오]]는 쉬지 않고 [[uberto-alberti|우베르토 알베르티]]를 죽이러 가겠다고 한다. 파올라는 우베르토가 쉬운 상대가 아니고 에지오는 살인자가 아니라며, 죽이는 법이 아니라 살아남는 법을 가르쳐 주겠다고 한다. 그녀의 사람들에게서 군중 속에 섞여드는 법과 소매치기를 배운 에지오에게, 파올라는 아버지의 검과 손목 보호구를 내준다. 감옥에서 가져온 방법을 묻자 방금 가르친 기술을 썼을 뿐이라며, 고장 난 손목 장치는 [[leonardo|레오나르도 다빈치]]에게 가져가 보라고 한다. 왜 생면부지의 자신을 돕느냐는 물음에는 동병상련이라고 답한다.",
        links: ["hidden-blade"],
        sources: at(AC2_P4, [645, 720], [1014, 1037], [1105, 1160])
      },
      {
        id: "ev-ac2-leonardo-blade", year: 1476, yearVerified: true, month: 12, day: 30, dateGuess: true, game: "ac2",
        title: "레오나르도가 고친 칼날",
        brief: "[[leonardo|레오나르도]]는 함께 온 암호 문서를 해독해 숨겨진 칼날을 고쳐 주고, 이런 문서를 더 찾으면 가져오라고 한다.",
        summary: "[[leonardo|레오나르도]]는 [[ezio|에지오]]가 가져온 장치가 오래됐지만 매우 진보된 기법으로 만들어졌다며, 도안 없이는 고칠 수 없다고 한다. 그러다 함께 온 암호화된 문서를 보고, 문자의 배열을 바꿔 세 번째 글자마다 뽑아내 해독한다. 문서대로 칼날을 고친 그는 착용자의 헌신을 위해 약지를 잘라야 한다고 겁을 주지만, 곧 예전엔 그랬지만 이제는 개선되어 그럴 필요가 없다고 웃는다. 이런 문서를 더 찾으면 가져와 달라고, 새 도안이 있으면 칼날도 더 좋게 만들어 주겠다고 한다.",
        links: ["hidden-blade"],
        sources: at(AC2_P4, [1211, 1278], [1281, 1343], [1350, 1365])
      },
      {
        id: "ev-ac2-leonardo-guards", year: 1476, yearVerified: true, month: 12, day: 30, dateGuess: true, game: "ac2",
        title: "레오나르도를 찾아온 경비",
        summary: "[[florence|피렌체]] 경비대가 [[leonardo|레오나르도]]의 작업실에 찾아와, 그가 죄인 [[ezio|에지오]] 아디토레를 만났다는 첩보가 있다며 그를 때린다. 에지오가 경비를 처리하자 레오나르도는 시체를 안으로 가져와 연구를 위해 시에서 받은 다른 시체들 옆에 두라고 한다.",
        links: [],
        sources: at(AC2_P4, [1364, 1430], [1441, 1455], [1493, 1512])
      },
      {
        id: "ev-ac2-santa-croce", year: 1476, yearVerified: true, month: 12, day: 31, dateGuess: true, game: "ac2",
        title: "산타 크로체로",
        summary: "[[paola|파올라]]는 [[ezio|에지오]]가 자신이 가르친 기술과 [[leonardo|레오나르도]]가 고친 칼날을 갖췄으니 이제 실행에 옮기는 일만 남았다고 한다. 그녀의 사람들에 따르면 오늘 저녁 산타 크로체 성당 회랑에서 베로키오의 작품을 공개하는 자리가 열리고, [[uberto-alberti|우베르토]]가 그곳에 온다. 에지오는 어머니와 누이를 파올라에게 부탁하고 떠난다.",
        links: ["florence"],
        sources: at(AC2_P5, [183, 213])
      },
      {
        id: "ev-ac2-uberto-lorenzo", year: 1476, yearVerified: true, month: 12, day: 31, dateGuess: true, game: "ac2",
        title: "우베르토와 로렌조",
        summary: "산타 크로체 앞에서 [[uberto-alberti|우베르토]]는 [[lorenzo-medici|로렌조 데 메디치]]에게, 스스로 [[florence|피렌체]]의 군주로 즉위하신 분에게 그런 소리를 들을 입장은 아니라고 비꼰다. 로렌조가 그런 적 없다고 하자, 우베르토는 이제 그렇게 유세를 부릴 수 없을 것이고 이번 일로 '저희 쪽'도 보고 배운 게 있다고 말한다. 로렌조가 파치를 뜻하느냐고 묻자, 우베르토는 쓸데없는 오해를 사지 말라며 말을 아낀다.",
        links: ["francesco-de-pazzi"],
        sources: at(AC2_P5, [339, 375])
      },
      {
        id: "ev-ac2-uberto", year: 1476, yearVerified: true, month: 12, day: 31, dateGuess: true, game: "ac2",
        title: "우베르토 알베르티 암살",
        summary: "회랑의 공개 행사에서 [[uberto-alberti|우베르토]]는 손님에게 [[auditore-family|아디토레 가문]] 일로 머리가 아팠는데 기분 전환으로 안성맞춤이라고 말한다. [[ezio|에지오]]가 군중 속에서 다가가 그를 찌르자, 우베르토는 \"결국 너도 똑같은 사람이 되고 말았군\"이라고 하고, 에지오는 그런지도 모른다고 답한다. 에지오는 아디토레 가문은 끝나지 않았다고 외치며 경비들을 피해 달아난다.",
        links: [],
        sources: at(AC2_P5, [581, 615], [722, 735])
      },
      {
        id: "ev-ac2-leave-florence", year: 1477, month: 1, game: "ac2",
        title: "피렌체를 떠나다",
        brief: "[[ezio|에지오]]는 수배령을 피해 어머니, [[claudia|클라우디아]]와 함께 [[florence|피렌체]]를 떠나 [[monteriggioni|몬테리지오니]]의 [[mario-auditore|마리오 삼촌]]에게 간다.",
        summary: "[[paola|파올라]]는 [[florence|피렌체]]를 떠나는 게 좋겠다고 한다. [[ezio|에지오]]는 [[monteriggioni|몬테리지오니]]에 빌라가 있는 [[mario-auditore|마리오 삼촌]]에게 가겠다고 한다. 파올라는 수배령이 내려져 벽보가 붙었으니 떼어 내고, 포고자에게 뇌물을 주거나 거짓 증언을 한 관리들을 없애면 자유롭게 떠날 수 있다고 알려 준다. 은신처에서 에지오는 [[claudia|클라우디아]]에게 아버지와 형제들이 죽었다고 털어놓고, 어머니를 잘 돌봐 달라고 부탁한다. 셋은 피렌체를 떠나며 집이 어떻게 됐는지, 제대로 장례를 치러 줬을지 이야기한다.",
        links: ["maria-auditore"],
        sources: at(AC2_P5, [967, 1000], [1233, 1305], [1454, 1495])
      },
      {
        id: "ev-ac2-vieri-ambush", year: 1477, month: 1, game: "ac2",
        title: "비에리의 매복과 마리오",
        summary: "[[monteriggioni|몬테리지오니]] 가까이에서 [[vieri-de-pazzi|비에리 데 파치]]가 부하들을 이끌고 [[ezio|에지오]] 가족을 막아선다. 비에리는 아비와 형제 일은 미안하게 됐다고 비웃으며 어미와 누이에게도 섭섭지 않게 대접하겠다고 위협한다. 그때 [[mario-auditore|마리오]]가 부하들과 나타나 비에리 일당을 쫓아낸다. 오랜만이라 에지오는 삼촌을 바로 알아보지 못한다.",
        links: ["claudia", "maria-auditore"],
        sources: at(AC2_P6, [29, 125], [181, 197])
      },
      {
        id: "ev-ac2-monteriggioni", year: 1477, month: 1, game: "ac2",
        title: "몬테리지오니와 빌라 아디토레",
        summary: "[[mario-auditore|마리오]]는 [[monteriggioni|몬테리지오니]]를 안내하며, 이곳 사람들은 근면 성실하다고 한다. 몬테리지오니는 [[florence|피렌체]]와 해마다 동맹과 원수를 오간다고 한다. [[villa-auditore|빌라 아디토레]]는 지어진 지 거의 200년이 된 집으로, 온갖 비밀을 간직한 별난 분이던 증조할아버지가 지었다고 한다. 오랜 세력 다툼으로 손볼 곳이 많지만 돈도 시간도 없다고 아쉬워한다. 마리오는 [[ezio|에지오]]가 훈련받으러 온 줄 알았다며, [[giovanni-auditore|지오반니]]가 아무 말도 안 해 주었다는 데 놀란다.",
        links: [],
        sources: at(AC2_P6, [237, 420])
      },
      {
        id: "ev-ac2-mario-training", year: 1477, month: 1, game: "ac2",
        title: "마리오의 훈련과 아버지의 비밀",
        brief: "[[mario-auditore|마리오]]는 가족을 지키려면 기술을 익히라며 [[ezio|에지오]]를 훈련시키고, 그의 아버지가 암살자였으며 [[templars|템플 기사단]]이 음지에서 활동하고 있다고 밝힌다.",
        summary: "[[ezio|에지오]]는 가족을 데리고 멀리 떠나겠다고 하지만, [[mario-auditore|마리오]]는 [[vieri-de-pazzi|비에리]]도 상대 못 했는데 이대로 떠나면 일주일도 못 버틸 거라며 어머니와 누이를 위해서라도 기술을 익히라고 한다. 훈련 중 마리오는 \"네 아버지는 암살자였단다\"라고 밝힌다. 에지오는 암살자니 [[templars|템플 기사단]]이니 하는 이야기가 소설 같다고 하지만, 마리오의 서재에 몰래 들어갔던 일을 들키고 결국 받아들인다. 마리오는 템플 기사단이 십자군 전쟁 때 만들어졌고 200년 전 프랑스에서 해체되었다고 역사에 기록되었지만, 사실은 사악한 일을 계속하려 음지로 숨어들었을 뿐이라고 설명한다. 훈련을 마친 에지오는 3일 안에 스페인으로 떠나겠다고 하고, 마리오는 실망한다.",
        links: ["giovanni-auditore", "assassins"],
        sources: at(AC2_P6, [739, 775], [775, 870], [954, 990])
      },
      {
        id: "ev-ac2-san-gimignano", year: 1478, month: 4, day: 14, game: "ac2",
        title: "산 지미냐노 공격",
        summary: "[[vieri-de-pazzi|비에리]]가 [[ezio|에지오]] 때문에 [[monteriggioni|몬테리지오니]]를 괴롭혀 왔다는 말에 에지오는 마리오를 따라나선다. [[mario-auditore|마리오]]는 비에리가 우리를 괴롭히는 건 그가 기사단이고 우리가 [[assassins|암살단]]이기 때문이라고 한다. 비에리가 성문을 닫고 경비를 세웠지만 남쪽 문이 허술해, 마리오의 부하들이 경비의 시선을 끄는 사이 에지오가 벽을 넘어 문을 연다. 이후 마리오가 습격을 받자 에지오에게 비에리를 찾아 정의를 보여 주라고 한다.",
        links: ["san-gimignano", "templars"],
        sources: at(AC2_P6, [995, 1000], [1192, 1265], [1356, 1367], [1588, 1653])
      },
      {
        id: "ev-ac2-templar-meeting", year: 1478, month: 4, day: 14, game: "ac2",
        title: "템플 기사단의 회합",
        brief: "[[san-gimignano|산 지미냐노]]에서 [[vieri-de-pazzi|비에리]]와 템플 기사단원들이 계획을 나누고, [[mario-auditore|마리오]]도 그 동생처럼 보내 주겠다고 한다.",
        summary: "[[san-gimignano|산 지미냐노]]에서 [[vieri-de-pazzi|비에리]]는 템플 기사단원들과 계획을 나눈다. 한 사람은 남아 용병을 관리하고, [[francesco-de-pazzi|프란체스코]]는 도시 안 병력을 정비해 공격 시점을 정하며, [[jacopo-de-pazzi|야코포]]는 일이 끝난 뒤 시민들이 동요하지 않게 하라는 것이다. [[mario-auditore|마리오]]가 군대를 교란한다는 걱정에 비에리의 아버지는 그놈은 늘 그랬다며 그 동생놈과 똑같다고 한다. 비에리는 그렇다면 마리오도 동생이 있는 곳으로 보내 주겠다고 한다. 회합은 \"이해의 아버지께서 당신을 인도하여 주시기를\"이라는 인사로 끝난다.",
        links: ["templars"],
        sources: at(AC2_P6, [1703, 1745])
      },
      {
        id: "ev-ac2-vieri", year: 1478, month: 4, day: 14, game: "ac2",
        title: "비에리 데 파치 암살",
        summary: "[[ezio|에지오]]는 [[vieri-de-pazzi|비에리]]를 찌르고, 너희들의 계획이 뭐냐, 아버지가 그걸 알아서 살해한 거냐고 따진다. 비에리는 고해 성사라도 하길 바라느냐며 비웃는다. 분노한 에지오가 시체를 욕하자 [[mario-auditore|마리오]]는 죽은 자에 대한 존중을 보이라며, 넌 비에리가 아니니 똑같은 놈이 될 필요 없다고 한다. 에지오는 결국 \"죽음이 네가 찾던 안식을 주기를\"이라고 말한다. 마리오는 비에리에게서 나온 편지를 에지오에게 주며 시간 있을 때 읽어 보라고 한다.",
        links: ["nine-targets"],
        sources: at(AC2_P6, [1875, 1921])
      },
      {
        id: "ev-ac2-rodrigo", year: 1478, month: 4, day: 19, game: "ac2",
        title: "로드리고 보르지아",
        summary: "빌라로 돌아온 [[ezio|에지오]]에게 [[mario-auditore|마리오]]는 파치를 부하로 두는 스페인 사람이 있다고 알려 준다. 유럽에서 손꼽히는 유력 인사이자 [[templars|템플 기사단]]의 수장인 [[rodrigo-borgia|로드리고 보르지아]]다. 에지오는 아버지와 형제가 죽은 것도 그 때문이라며, 자유로워지려면 그와 맞서야 하지만 먼저 다른 템플 기사단원들부터 처리하겠다고 한다. 아버지의 명단이 안내할 것이고, 다음으로 [[florence|피렌체]]에 가서 프란체스코를 잡겠다고 한다.",
        links: ["francesco-de-pazzi"],
        sources: at(AC2_P6, [2009, 2055])
      },
      {
        id: "ev-ac2-giocondo-letter", year: 1478, month: 4, day: 19, game: "ac2",
        title: "프라 지오콘도의 편지",
        brief: "프라 지오콘도가 프란체스코에게 쓴 편지. [[vieri-de-pazzi|비에리]]의 거친 행동은 아버지에게 인정받고 싶어서이니 아들에게 관심을 보여 주라고 권한다.",
        summary: "[[mario-auditore|마리오]]가 준 편지는 '프라 지오콘도'가 프란체스코에게 보낸 것이다. 요청대로 아드님([[vieri-de-pazzi|비에리]])과 이야기를 나누었다며, 비에리가 경솔하고 생각보다 행동이 앞서며 아랫사람을 장난감처럼 다뤄 보고서에도 최소 3명이 상해를 입었다고 쓴다. 다만 구제 불능은 아니라며, 아드님은 낮은 자존감 때문에 아버지에게 인정받고 관심받고 싶어 하는 것이고 거칠고 분노에 찬 행동도 아버지의 관심을 끌려는 것이라고 본다. 아드님에게 조금 더 관심을 보여 주라고 권하며, 이 편지가 오간 걸 아드님이 알면 무슨 일이 생길지 걱정된다고 덧붙인다.",
        links: ["francesco-de-pazzi"],
        sources: at(AC2_P6, [2068, 2108])
      },
      {
        id: "ev-ac2-codex-wall", year: 1478, month: 4, day: 19, game: "ac2",
        title: "코덱스 벽과 알타이어",
        brief: "[[mario-auditore|마리오]]는 서재 벽의 암호문들을 보여 주며, [[temple-treasure|에덴의 조각]]을 가졌던 [[altair|알타이어]]가 땅 아래 숨겨진 강력한 무언가를 알리려고 쓴 것이라고 한다. [[ezio|에지오]]는 아버지 대신 이를 모으기로 한다.",
        summary: "[[mario-auditore|마리오]]는 서재 벽에 붙인 암호문들을 보여 준다. [[ezio|에지오]]의 아버지가 그 사건 전까지 암호문 일부를 찾아 해독해 왔다는 것이다. 에지오는 그중 하나를 [[leonardo|레오나르도 다빈치]]가 해독했다고 알아본다. 암호문은 서로 이어지는 고리가 있어 지도처럼 보인다. 마리오는 [[giovanni-auditore|지오반니]]와 자신이 알아낸 바로는, 이 문서들이 [[temple-treasure|에덴의 조각]]을 가졌던 암살자 [[altair|알타이어]]가 쓴 것이고 땅 아래 숨겨진 아주 오래되고 강력한 무언가를 알려 주려 했다고 한다. 에지오는 아버지 대신 돕겠다며, [[vieri-de-pazzi|비에리]]에게 얻은 암호문부터 레오나르도에게 해독을 부탁하겠다고 한다.",
        links: ["codex", "villa-auditore"],
        sources: at(AC2_P6, [2132, 2205])
      },
      {
        id: "ev-ac2-villa-repair", year: 1478, month: 4, day: 19, game: "ac2",
        title: "빌라 재건",
        summary: "[[claudia|클라우디아]]는 삼촌이 빌라를 수리할 돈을 마련해 보라며 자신에게 장부 일을 시켰다고 투덜댄다. [[ezio|에지오]]가 돈을 구하겠다고 하자, 클라우디아는 수리비와 에지오가 가져오는 물건을 장부에 기록하고 수입은 금고에 보관하겠다고 한다. [[mario-auditore|마리오]]가 부른 건축가는 돈만 있으면 바로 시작하겠다며, 상점을 지으면 땅 주인으로서 물건을 싸게 살 수 있고 수리를 하면 찾는 사람이 늘어 수입도 오른다고 설명한다. 이곳이 마리오의 할아버지에게 매우 중요했다고도 한다.",
        links: ["villa-auditore", "monteriggioni"],
        sources: at(AC2_P7, [58, 115], [173, 233])
      },
      {
        id: "ev-ac2-sanctuary", year: 1478, month: 4, day: 19, game: "ac2",
        title: "성소와 알타이어의 갑옷",
        brief: "[[mario-auditore|마리오]]는 빌라 지하의 [[sanctuary|성소]]에서 선대 암살자들의 석상과 [[altair|알타이어]]의 갑옷을 보여 주며, 각지의 [[assassin-tombs|지하 무덤]]에 얽힌 보물 이야기를 들려준다.",
        summary: "[[mario-auditore|마리오]]는 빌라 지하의 [[sanctuary|성소]]를 보여 준다. 증조할아버지가 [[assassins|암살단]]을 기리고 그 비밀을 지키려 지은 곳으로, 자유가 위험에 처했을 때 목숨을 아끼지 않고 자유를 수호했던 선대 암살자들의 석상이 서 있다. 가운데에는 [[altair|알타이어]]의 갑옷이 있는데, 매우 가볍고 단단하다. 마리오는 주고 싶지만 방법을 모른다며, 증조할아버지는 '완전한 때'가 이르기 전까지 열지 못할 것이라 했다고 전한다. 이탈리아 전역에 흩어진 [[assassin-tombs|지하 무덤]]에 몇백 년 전 이 여섯 석상이 있었고, 그 무덤들에 관련된 보물이 있다는 소문이 있다고 한다. 마리오는 어릴 적 찾아다녔지만 소용없었다며, 에지오라면 운이 좋을지 모른다고 한다.",
        links: ["villa-auditore"],
        sources: at(AC2_P7, [345, 438])
      },
      {
        id: "ev-ac2-leonardo-2years", year: 1478, month: 4, game: "ac2",
        title: "2년 만의 레오나르도",
        brief: "2년 만에 만난 [[leonardo|레오나르도]]는 암호문의 스케치로 손목 보호구를 만들어 주고, 메르카토 근처 도둑굴에 가 보라고 한다.",
        summary: "[[leonardo|레오나르도]]는 2년 만에 다시 만난 [[ezio|에지오]]에게 살아 있었다며 반가워한다. 에지오가 가져온 [[codex|암호문]]은 고대 문자를 잘 활용해 해독이 어렵지만, 암살 기술에 관한 내용으로 보인다. 그중 도안이 아닌 스케치를 모아 보던 레오나르도는 대단한 생각이라며 손목 보호구를 손봐 주겠다고 한다. 조수 빈첸조에게 연습할 준비를 시키고, 완성된 손목 보호구로 검을 막아 보게 한다. 에지오가 꼭 만나야 할 사람이 있다고 하자, 레오나르도는 메르카토 근처 도둑굴에 가 보라고 한다.",
        links: ["hidden-blade", "la-volpe"],
        sources: at(AC2_P7, [589, 645], [726, 760])
      },
      {
        id: "ev-acb-best-man", year: 1478, yearVerified: true, month: 4, dateGuess: true, game: "acb",
        title: "크리스티나의 약혼자",
        brief: "1478년 [[florence|피렌체]]로 돌아온 [[ezio|에지오]]는 [[cristina|크리스티나]]가 [[manfredo|맨프레도]]와 약혼했다는 걸 알게 된다. 빚쟁이들에게서 맨프레도를 구하고 좋은 남편이 되라고 다짐을 받는다.",
        summary: "어쌔신 크리드: 브라더후드의 크리스티나 기억이다. 화면에 '[[florence|피렌체]] 1478년'이 나온다. 피렌체로 돌아온 [[ezio|에지오]]가 찾아오자 [[cristina|크리스티나]]는 벌써 2년이나 지났다며, 아버지가 자꾸 닦달해서 결혼을 약속한 사람이 생겼고 에지오를 다시 보게 될 줄은 몰랐다고 한다. 그때 약혼자 [[manfredo|맨프레도]]가 돈을 잃은 사람에게 새로 지은 다리 끝으로 끌려갔다는 소식이 들려온다. 에지오는 빚을 갚으라며 맨프레도를 죽이려던 자들을 처치한 뒤, 맨프레도를 붙잡고 크리스티나를 사랑하느냐고 다그친다. 맨프레도가 여기서 죽더라도 그녀를 사랑할 것이라고 하자, 에지오는 도박을 끊고 좋은 남편이 되지 않으면 직접 죽여 버리겠다고 한다. 에지오는 크리스티나에게 그가 좋은 남편이 될 것이라고, 확실히 해 두었다고 말한다.",
        links: [],
        sources: at(ACB_P34, [961, 1215])
      },
      {
        id: "ev-ac2-la-volpe", year: 1478, month: 4, day: 25, game: "ac2",
        title: "라 볼페",
        brief: "[[ezio|에지오]]의 주머니를 턴 [[la-volpe|라 볼페]]는 붙잡힌 뒤, 오늘 저녁 [[francesco-de-pazzi|프란체스코 데 파치]]의 비밀 모임이 있다며 엿들을 곳을 안내한다.",
        summary: "거리에서 누군가 [[ezio|에지오]]의 주머니를 털어 달아난다. 에지오가 쫓아가 붙잡자, 그는 살인자, 망나니, 도둑이라 불리지만 그냥 [[la-volpe|라 볼페]]라고 부르라고 한다. 이 도시에서 벌어지는 일을 다 아는 게 자기 일이라는 그는, [[rome|로마]]에서 방금 도착한 상인에게 들었다며 오늘 저녁 해 질 무렵 [[francesco-de-pazzi|프란체스코 데 파치]]의 비밀 모임이 있다고 알려 주고 돈을 돌려준다. 그리고 프란체스코가 성당 안에서 사람들을 만나고 있다며, 지하 납골당으로 가면 그 모임을 엿들을 수 있다고 안내한다.",
        links: ["florence"],
        sources: at(AC2_P7, [1011, 1095], [1220, 1241])
      },
      {
        id: "ev-ac2-novella-tomb", year: 1478, month: 4, day: 25, game: "ac2",
        title: "노벨라의 비밀",
        summary: "지하 납골당을 지나던 [[ezio|에지오]]는 경비들 사이를 빠져나가며 [[assassin-tombs|암살자의 무덤]]을 지난다. 업로더 챕터 제목에 따르면 이곳은 '노벨라의 비밀'로, 다리우스의 증표가 있는 무덤이다. [[templars|템플 기사단]] 회의를 엿들으라는 목표가 이어진다.",
        links: ["sanctuary"],
        sources: at(AC2_P7, [1252, 1260], [1436, 1450], [2150, 2160])
      },
      {
        id: "ev-ac2-pazzi-conspiracy", year: 1478, month: 4, day: 25, game: "ac2",
        title: "파치 음모의 회합",
        brief: "[[ezio|에지오]]는 성당 지하에서 파치 일당과 두건 쓴 [[rodrigo-borgia|로드리고 보르지아]]가 내일 두오모에서 메디치 형제를 칠 계획을 세우는 것을 엿듣는다.",
        summary: "성당 안에서 사제가 축복한 뒤, [[baroncelli|베르나르도]]는 검, 몽둥이, 도끼, 갑옷, 활까지 다 준비됐다고 보고한다. 교황도 허락했느냐는 물음에 두건 쓴 인물([[rodrigo-borgia|로드리고 보르지아]])은 피를 흘리지 않는 한이라는 조건으로 교황이 계획에 은총까지 기원해 주었다고 답한다. 프란체스코는 두오모에서 거사를 치를 준비는 끝났지만 그 멍청한 동생이 자꾸 계획을 바꾼다고 하고, 베르나르도는 [[giuliano-medici|줄리아노]]가 미사에 빠지지 않게 해야 한다고 한다. 메디치 놈들은 너무 멍청하고 거만해 눈치채지 못할 거라는 프란체스코에게, [[jacopo-de-pazzi|야코포]]는 적을 얕보지 말라며 아들이 어떻게 살해당했는지 벌써 잊었느냐고 꾸짖는다. 두건 쓴 인물은 [[rome|로마]]로 돌아가기 전 처리할 일이 있다며 떠나고, \"내일 새로운 해가 [[florence|피렌체]]에 뜨겠구먼\"이라고 한다.",
        links: ["francesco-de-pazzi", "lorenzo-medici", "templars"],
        sources: at(AC2_P7, [2153, 2232])
      },
      {
        id: "ev-ac2-duomo-plan", year: 1478, month: 4, day: 25, game: "ac2",
        title: "두오모에서의 내일",
        brief: "[[ezio|에지오]]는 [[la-volpe|라 볼페]]에게 음모를 알리고, 주일 미사 중 두오모에서 일이 벌어질 테니 막아 내겠다고 다짐한다.",
        summary: "[[ezio|에지오]]는 [[la-volpe|라 볼페]]에게 엄청난 양의 무기와 교황의 지지까지 얻은 것 같다고 전한다. 메디치 가문과 관련이 있고 내일 아침 두오모에서 시작된다는 것이다. 메디치 가족은 주일 미사를 위해 두오모에 나타날 것이고 [[florence|피렌체]] 사람 모두가 모일 테니, 대미사 중에 일을 벌일 모양이다. 에지오는 사람이 많으면 몰래 숨어 있다가 작전을 막을 수 있다고 한다. 그들이 성공하면 [[lorenzo-medici|로렌조]]를 잃고 피렌체는 파치의 손에 넘어갈 거라는 말에, 에지오는 그런 일은 절대 없을 거라고 다짐한다.",
        links: ["francesco-de-pazzi"],
        sources: at(AC2_P7, [2356, 2405])
      },
      {
        id: "ev-ac2-duomo-attack", year: 1478, month: 4, day: 26, game: "ac2",
        title: "두오모의 습격",
        summary: "두오모 앞에서 [[ezio|에지오]]는 로렌조의 동생 [[giuliano-medici|줄리아노]]와 [[francesco-de-pazzi|프란체스코]]를 찾아낸다. 프란체스코는 \"이걸 받아라, 배신자 놈!\"이라며 줄리아노를 공격하고, 살려 달라는 그를 \"너 같은 놈에게 자비란 없다\"며 찔러 죽인다. 프란체스코는 [[lorenzo-medici|로렌조]]에게도 네 가족 모두 내 칼에 죽으리라고 외친다. 에지오는 부상한 로렌조를 노리는 자들을 처치한다.",
        links: ["florence"],
        sources: at(AC2_P8, [170, 235])
      },
      {
        id: "ev-ac2-lorenzo-rescue", year: 1478, month: 4, day: 26, game: "ac2",
        title: "로렌조를 구하다",
        brief: "두오모 습격에서 살아남은 [[lorenzo-medici|로렌조]]를 [[ezio|에지오]]가 저택까지 데려간다. 로렌조는 에지오의 아버지를 기리며 파치를 처단해 달라고 부탁한다.",
        summary: "부상한 [[lorenzo-medici|로렌조]]는 지금은 복수보다 믿을 수 있는 사람들이 있는 집으로 데려가 달라고 한다. 그는 [[francesco-de-pazzi|프란체스코 데 파치]]와 그 가족을 모두 멸하리라고 다짐한다. 저택에 도착해 \"[[poliziano|폴리찌아노]]! 문을 열란 말이다!\"라고 외쳐 들어간다. 로렌조가 왜 자신을 도왔냐고 묻자, [[ezio|에지오]]는 어르신만 파치에게 형제를 잃은 게 아니라며 자신을 소개한다. 로렌조는 [[giovanni-auditore|지오반니]]가 명예와 신의를 아는 좋은 사람이었다고 말한다. 파치 무리가 공격해 오자 로렌조는 에지오에게 도시를 구하고 파치의 목을 없애 달라고 부탁한다.",
        links: [],
        sources: at(AC2_P8, [503, 645])
      },
      {
        id: "ev-ac2-francesco", year: 1478, month: 4, day: 26, game: "ac2",
        title: "프란체스코 데 파치 암살",
        brief: "[[ezio|에지오]]는 베키오 궁전까지 [[francesco-de-pazzi|프란체스코 데 파치]]를 쫓아가 처단하고, 그의 시신을 궁전에 매단다.",
        summary: "프란체스코가 군대를 이끌고 후방을 공격해 들어오려 하자, [[ezio|에지오]]는 그를 쫓아 베키오 궁전까지 간다. 프란체스코는 검술을 좀 배워 온 모양이지만 딱 거기까지라며 맞서다가, 경비병을 불러도 아무도 오지 않는다. 에지오는 그를 찔러 \"네놈이 한 짓을 [[florence|피렌체]]가 기억할 것이다\"라고 말하고, \"이 세상에서 자족하는 법을 배우는 것이 다음 생을 동경하는 것보다 나은 것임을\"이라며 보낸다. 이후 프란체스코의 시신을 궁전에 매달고, 사람들은 \"자유를 위하여! 시민을 위하여!\"를 외친다.",
        links: ["francesco-de-pazzi", "auditore-family"],
        sources: at(AC2_P8, [718, 727], [1196, 1330])
      },
      {
        id: "ev-ac2-lorenzo-names", year: 1478, yearVerified: true, month: 4, day: 26, dateGuess: true, game: "ac2",
        title: "로렌조가 알려 준 음모자들",
        brief: "1478년 [[lorenzo-medici|로렌조]]는 달아난 [[jacopo-de-pazzi|야코포]] 말고도 음모자 네 명의 이름을 알려 주고, 프란체스코가 가지고 있던 [[codex|코덱스 페이지]]를 [[ezio|에지오]]에게 준다.",
        summary: "시퀀스 5 시작 화면에 '[[florence|피렌체 공화국]] 1478년'이 나온다. [[lorenzo-medici|로렌조]]는 여섯 살 때 아르노 강에 빠졌다가 구해진 일이 두 집안의 좋은 인연의 시작이었다고 회상하며, [[ezio|에지오]]의 가족 일을 유감스러워한다. 에지오는 모든 게 [[jacopo-de-pazzi|야코포 데 파치]]의 짓이라고 하지만, 야코포는 체포되기 전에 달아났다. 로렌조는 야코포 혼자 꾸민 일이 아니라며 [[antonio-maffei|안토니오 마페이]], [[francesco-salviati|대주교 프란체스코 살비아티]], [[stefano-da-bagnone|스테파노 다 바뇨네]], [[baroncelli|베르나르도 바론첼리]]의 이름을 알려 준다. 에지오가 삼촌을 만나러 가겠다고 하자, 로렌조는 [[francesco-de-pazzi|프란체스코 데 파치]]가 갖고 있던 [[codex|코덱스]] 페이지를 선물로 준다.",
        links: [],
        sources: at(AC2_P9, [6, 10], [20, 142])
      },
      {
        id: "ev-ac2-poison-blade", year: 1478, yearVerified: true, month: 4, monthTo: 12, dateGuess: true, game: "ac2",
        title: "독 칼날",
        summary: "[[leonardo|레오나르도]]는 메디치와 파치의 싸움 속에 [[ezio|에지오]]가 무사해 다행이라며, 도시가 다시 평화를 찾은 게 에지오 덕분이라고 한다. 에지오가 가져온 새 [[codex|코덱스]] 페이지는 지난번과 비슷한 방법으로 해독되었고, 독을 쓸 수 있는 검의 도안이었다. 레오나르도는 칼날에 독을 넣어 주며, 독이 떨어지면 의사를 찾아가라고 한다. 약도 세게 쓰면 독이 된다는 것이다.",
        links: ["hidden-blade"],
        sources: at(AC2_P9, [1647, 1715])
      },
      {
        id: "ev-ac2-mario-prophet", year: 1478, yearVerified: true, month: 4, monthTo: 12, dateGuess: true, game: "ac2",
        title: "선지자만 열 수 있다",
        brief: "[[ezio|에지오]]는 [[mario-auditore|마리오]]에게 음모자 명단을 건넨다. [[codex|코덱스 페이지]]에는 '오직 선지자만이 그것을 열 수 있다'는 말이 적혀 있었다.",
        summary: "[[monteriggioni|몬테리지오니]]로 돌아온 [[ezio|에지오]]는 [[mario-auditore|마리오]]에게 [[jacopo-de-pazzi|야코포 데 파치]] 일당의 명단을 건넨다. 마리오는 이들이 야코포만큼 이 동네에 익숙하지 않아 찾기 쉬울 거라며 사람을 풀기로 한다. 에지오가 가져온 [[codex|코덱스]] 페이지에는 '오직 선지자만이 그것을 열 수 있다'는 말과 두 개의 [[temple-treasure|에덴의 조각]]에 대한 이야기가 있었지만, 뜻은 알 수 없었다. 마리오는 반격에 익숙한 [[templars|템플 기사단]]을 상대하려면 회피를 배워야 한다며 훈련장에서 가르친다. 부하가 야코포의 부하들 위치를 찾았다고 하자, 마리오는 에지오가 직접 처리할 때까지 아무것도 하지 말라고 명령한다.",
        links: [],
        sources: at(AC2_P9, [1824, 1932], [2017, 2048])
      },
      {
        id: "ev-ac2-salviati", year: 1479, month: 4, day: 12, game: "ac2",
        title: "프란체스코 살비아티 암살",
        summary: "[[san-gimignano|산 지미냐노]]에서 [[mario-auditore|마리오]]의 부하가 대주교 [[francesco-salviati|살비아티]]가 빌라 안에 숨어 있다고 알린다. [[ezio|에지오]]는 용병들을 지휘해 밤중에 빌라를 공격하고, 문을 열어 용병들을 들여보낸다. 살비아티는 항복하면 목숨은 살려 주겠다며 경비병을 부르지만, 에지오에게 죽는다. 에지오가 [[jacopo-de-pazzi|야코포]]가 어디 있는지 묻자 그분은 네가 올 걸 이미 알고 있고 절대 모습을 드러내지 않는다고 답한다. 에지오는 \"믿음은 고통이 아닌 위로를 주니, 편히 잠드시게\"라고 말한다.",
        links: [],
        sources: at(AC2_P10, [70, 95], [121, 300])
      },
      {
        id: "ev-ac2-bagnone", year: 1479, game: "ac2",
        title: "스테파노 다 바뇨네 암살",
        summary: "수도원에서 [[stefano-da-bagnone|스테파노 다 바뇨네]]는 기도하자는 수도사에게 하느님이 우리 일에 관심이나 있겠냐며, 성경대로라면 위에 계신 분은 제정신이 아닌 것 같다고 말한다. 지금 입은 게 제의가 아니냐는 물음에는 이걸 입어야 메디치에게 접근할 수 있었기 때문이라고 답한다. 화면 목표에는 '스테파노 다 바뇨네를 암살하십시오'라고 나온다. [[ezio|에지오]]에게 찔린 그는 [[jacopo-de-pazzi|야코포]]의 행방을 묻자 \"[[rome|로마]]의 신들의 그림자가 드리운 곳에서 만난다네\"라고 답한다.",
        links: ["lorenzo-medici"],
        sources: at(AC2_P10, [952, 1042])
      },
      {
        id: "ev-ac2-baroncelli", year: 1479, month: 5, day: 3, game: "ac2",
        title: "베르나르도 바론첼리 암살",
        summary: "한 남자가 [[ezio|에지오]]에게 [[baroncelli|베르나르도 바론첼리]]를 찾았다고 알린다. 메디치가 그를 체포했지만 자막에 따르면 '콘스탄티노플레에서 이송 도중에' 탈출해, [[san-gimignano|산 지미냐노]] 어딘가에 있다는 것밖에 모른다. 바론첼리는 계속 도망치면 된다며 잠은 어디서 자야 안전하냐고 중얼거린다. 에지오가 [[jacopo-de-pazzi|야코포]]의 행방을 묻자 그는 모임이 소집되면 성당에서 모인다고 답하고 숨진다.",
        links: [],
        sources: at(AC2_P10, [1294, 1320], [1365, 1440])
      },
      {
        id: "ev-ac2-maffei", year: 1478, yearVerified: true, month: 4, monthTo: 12, dateGuess: true, game: "ac2",
        title: "안토니오 마페이 암살",
        brief: "[[ezio|에지오]]는 [[san-gimignano|산 지미냐노]]의 탑 위에서 성경 구절을 외치며 화살을 쏘던 [[antonio-maffei|안토니오 마페이]]를 처치한다.",
        summary: "[[mario-auditore|마리오]]의 부하가 [[antonio-maffei|안토니오 마페이]]가 이 지역에서 가장 높은 요새 위에서 정신 나간 놈처럼 성경 구절을 외치며 화살을 쏘고 있다고 알린다. 주변에 궁병들이 있어 먼저 없애야 한다. 마페이는 \"[[san-gimignano|산 지미냐노]]의 시민들이여! 회개하라!\"라며, 자유를 [[lorenzo-medici|로렌조 데 메디치]]에게 바치지 않았느냐고 외치고 성경 구절을 읊는다. [[ezio|에지오]]가 다가가자 그는 물러가라 악마야라고 외치고, 에지오는 죽는 게 두렵냐고 묻는다. 에지오는 \"육체와 영혼의 영원한 안식이 있기를\"이라며 그를 보낸다.",
        links: [],
        sources: at(AC2_P11, [479, 497], [544, 690])
      },
      {
        id: "ev-ac2-jacopo-tail", year: 1480, month: 1, day: 3, game: "ac2",
        title: "야코포를 미행하다",
        summary: "[[ezio|에지오]]는 놓치지만 않으면 [[jacopo-de-pazzi|야코포]]가 [[templars|템플 기사단]]이 있는 곳으로 인도해 더 많은 이름을 알아낼 수 있을 거라며 그를 뒤쫓는다. 야코포가 멈칫하자 눈치챘는지 살피며 지붕과 골목을 따라간다. 에지오는 \"네놈이 쓴 편지에 적힌 [[venice|베네치아]]는 무슨 의미지? 그곳에도 템플 기사단이 있는 건가?\"라고 혼잣말하고, 아버지의 죽음에 관련된 자들이 대체 몇 명이냐고 탄식한다.",
        links: ["giovanni-auditore"],
        sources: at(AC2_P11, [960, 1190], [1275, 1285])
      },
      {
        id: "ev-ac2-jacopo-death", year: 1480, month: 1, day: 3, game: "ac2",
        title: "야코포 데 파치의 최후",
        brief: "[[jacopo-de-pazzi|야코포 데 파치]]는 두건 쓴 주군 [[rodrigo-borgia|로드리고 보르지아]]에게 용서를 빌다 찔린다. 숨어 있던 [[ezio|에지오]]는 흰 옷의 사람들과 함께 병사들을 물리치고 야코포의 최후를 맞이해 준다.",
        summary: "옛 기둥들이 선 곳에서 [[jacopo-de-pazzi|야코포]]는 두건을 쓴 인물을 '주군'이라 부르며, 암살자가 생각보다 강했다고 용서를 빈다. 이 인물은 [[rodrigo-borgia|로드리고 보르지아]]다. 두건 쓴 인물은 [[florence|피렌체]]가 여전히 메디치 영향 아래 있다며, 우리의 운명을 자네 가문에 맡겼는데 핑계만 늘어놓는다고 꾸짖는다. 야코포가 살려 달라고 빌자 \"아니. 너무 지저분해졌군\"이라며 그를 찌른다. 그는 숨어 있던 [[ezio|에지오]]에게 미행할 것을 몰랐겠냐며 병사들을 시킨다. 병사들에게 붙잡힌 에지오는 풀려나 싸우고, 화면 목표에 따라 암살검으로 야코포 데 파치의 최후를 맞이해 준다. 에지오는 \"걱정도 두려움도 없는 곳으로 가시게\"라고 말한다. 싸움 도중 흰 옷을 입은 사람들이 나타나 에지오와 함께 싸우는데, 이들이 누구인지는 어쌔신 크리드 II 영상에서 아직 밝혀지지 않았다.",
        links: ["templars", "francesco-de-pazzi", "assassins"],
        sources: at(AC2_P11, [1300, 1585])
      },
      {
        id: "ev-ac2-medici-cape", year: 1480, yearVerified: true, game: "ac2",
        title: "메디치의 망토",
        brief: "1480년 파치 일당을 모두 처리했다는 [[ezio|에지오]]에게 [[lorenzo-medici|로렌조]]는 메디치 가문의 망토를 선물한다. 남은 적들은 [[venice|베네치아]]에 있었다.",
        summary: "시퀀스 6 시작 화면에 '[[florence|피렌체 공화국]] 1480년'이 나온다. [[ezio|에지오]]는 [[lorenzo-medici|로렌조]]에게 파치는 마지막 한 놈까지 모두 처리했다고 알린다. 로렌조는 살면서 누군가의 죽음을 이토록 바란 적이 있었나 싶다며, 자신의 꿈을 지켜 준 에지오에게 고마워한다. 에지오는 처리해야 할 자들이 남았고 이미 [[venice|베네치아]] 깊숙한 곳까지 들어와 있다고 한다. 로렌조는 메디치 가문과 신실한 사이임을 증명하는 망토를 선물하며, 이걸 입고 있는 한 도시경비대가 협조적일 거라고 말한다.",
        links: ["templars"],
        sources: at(AC2_P12, [6, 10], [110, 180])
      },
      {
        id: "ev-ac2-leonardo-left", year: 1480, yearVerified: true, game: "ac2",
        title: "베네치아로 떠난 레오나르도",
        summary: "[[ezio|에지오]]가 [[leonardo|레오나르도]]의 작업실을 찾아가자, 조수는 다빈치 선생이 [[venice|베네치아]] 귀족의 부탁으로 초상화를 그리러 갔고 작업실도 전부 베네치아로 옮기기로 했다고 알려 준다.",
        links: ["florence"],
        sources: at(AC2_P12, [240, 265])
      },
      {
        id: "ev-ac2-road-trip", year: 1480, yearVerified: true, game: "ac2",
        title: "베네치아로 가는 길",
        brief: "[[venice|베네치아]]로 가는 길에 [[ezio|에지오]]는 [[leonardo|레오나르도]]를 만나 그의 비행 기구 이야기를 듣고, 마차를 습격한 보르지아의 부하들을 떨쳐 낸다.",
        summary: "길에서 마차 바퀴가 고장 난 [[leonardo|레오나르도]]를 만난 [[ezio|에지오]]는 수리를 돕는다. 마차에 실린 거대한 박쥐 같은 물건에 대해 묻자, 레오나르도는 결국 참지 못하고 사람이 날 수 있는 기구를 만들고 있다고 털어놓는다. 에지오가 마차를 몰고, 레오나르도는 [[venice|베네치아]]가 리알토, 산 마르코, 아르세날레가 있는 아름다운 곳이라며 들뜬다. 그때 [[rodrigo-borgia|로드리고 보르지아]]의 부하들로 보이는 자들이 목숨을 노리고 마차를 습격한다. 에지오는 마차를 몰며 기어오르는 적을 떨쳐 내다가, 레오나르도에게 저놈들의 목표는 자신이니 먼저 피하라고 한다.",
        links: [],
        sources: at(AC2_P12, [813, 900], [908, 920], [1044, 1045], [1132, 1155])
      },
      {
        id: "ev-ac2-romagna", year: 1480, yearVerified: true, game: "ac2",
        title: "로마냐의 습격을 뚫다",
        summary: "[[leonardo|레오나르도]]를 먼저 보낸 [[ezio|에지오]]는 혼자 남아 습격자들과 싸워 이긴다. 업로더 챕터 제목과 같은 '로마냐의 휴일' 동기화 완료가 뜨고, 이어 에지오는 지도에 '[[forli|포를리]]'로 나오는 도시에 들어선다.",
        links: [],
        sources: at(AC2_P12, [1150, 1300])
      },
      {
        id: "ev-ac2-no-pass", year: 1481, month: 3, day: 3, game: "ac2",
        title: "통행권이 없다",
        summary: "부두에서 다시 만난 [[leonardo|레오나르도]]는 자네밖에 없다며 [[ezio|에지오]]에게 큰 빚을 졌다고 고마워한다. 둘은 [[venice|베네치아]]로 가는 배에 오르려 하지만, 관리가 통행권을 보여 달라고 한다. 통행권 없이는 베네치아에 들어갈 수 없고 누구의 초청으로 가느냐는 물음에, 아무도 초청하지 않았다고 하자 탑승을 막는다. 에지오는 레오나르도에게 방법을 찾아보겠다고 한다.",
        links: [],
        sources: at(AC2_P13, [646, 695])
      },
      {
        id: "ev-ac2-caterina", year: 1481, month: 3, day: 3, game: "ac2",
        title: "카테리나를 돕다",
        brief: "[[ezio|에지오]]는 강둑에 고립된 [[caterina|카테리나]]를 보트로 구해 주고, 그녀의 도움으로 [[venice|베네치아]]로 가는 길을 얻는다.",
        summary: "물 건너편 강둑에 고립된 한 여인이 서 있지 말고 도와 달라며 사람 살려 달라고 외친다. [[ezio|에지오]]는 화면 목표대로 보트를 타고, 몇 번 물에 빠지면서도 노를 저어 그녀에게 간다. 그녀를 태우자 \"카테리나와 선착장으로 가십시오\"라는 목표가 뜨고, 돌아가는 동안 그녀는 보통이 아니라며 이름을 묻는다. 에지오는 \"아디토레, 에지오 아디토레입니다\"라고 답하고, 그녀는 자신을 [[caterina|카테리나]]라고 소개한다. 에지오가 [[venice|베네치아]]로 가야 한다며 도움을 청하자, 카테리나는 편안히 가실 수 있게 말해 두었다며 [[forli|포를리]]에 들르면 꼭 대접하고 싶다고 한다. 앞서 막았던 관리는 에지오에게 아까는 죄송했다고 사과한다.",
        links: ["leonardo"],
        sources: at(AC2_P13, [695, 885])
      },
      {
        id: "ev-ac2-caterina-sforza", year: 1481, month: 3, day: 3, game: "ac2",
        title: "카테리나 스포르차의 정체",
        summary: "배 위에서 [[leonardo|레오나르도]]는 [[ezio|에지오]]에게 몸을 사리라며, 방금 도와준 여인이 누구인지 아느냐고 묻는다. 그녀는 [[caterina|카테리나 스포르차]]로, 밀라노 공작의 딸이고 남편은 [[forli|포를리]]의 성주라고 한다. 레오나르도는 젊고 아름다운 외모만큼이나 힘 있고 위험한 여인이라고 하고, 에지오는 딱 내 취향의 여자인 것 같다고 답한다.",
        links: [],
        sources: at(AC2_P14, [10, 35])
      },
      {
        id: "ev-ac2-venice-arrival", year: 1481, yearVerified: true, game: "ac2",
        title: "베네치아 도착",
        brief: "1481년 [[venice|베네치아]]에 도착한 [[ezio|에지오]]와 [[leonardo|레오나르도]]는 알비세의 안내로 도시를 둘러본다. 에지오는 상인들을 하나로 묶으려 한 [[emilio|에밀리오]]를 만나 보기로 한다.",
        summary: "화면에 '베네치아 공화국 1481년'이 나온다. 다빈치 선생의 안내를 맡은 알비세가 [[ezio|에지오]]와 [[leonardo|레오나르도]]를 작업실까지 데려가며 [[venice|베네치아]]를 소개한다. 리알토 다리, 가장 오래된 교회인 산 지아코모 디 리알토, 시장을 지나고, 세타 궁전이 [[emilio|에밀리오 디 파르마]]의 집이라고 알려 준다. 알비세에 따르면 에밀리오는 이곳 상인들을 하나로 연합시키려 했지만 저항하는 세력과 충돌이 있었다. 시장에서는 자릿세를 냈다고 항의하던 상인이 경비병에게 끌려가고, 도제와 원로회에 알리겠다는 말에 경비병은 내 말이 법이라고 답한다. 작업실에 도착한 에지오는 세타 궁전에 가서 에밀리오를 만나 보겠다고 한다.",
        links: [],
        sources: at(AC2_P15, [8, 12], [108, 383])
      },
      {
        id: "ev-ac2-rosa-arrow", year: 1481, game: "ac2",
        title: "화살 맞은 로사",
        summary: "세타 궁전에 들어갈 방법을 찾던 [[ezio|에지오]]는 도둑들이 궁전 벽을 넘으려는 모습을 본다. 그중 [[rosa|로사]]가 경비병의 화살에 허벅지를 맞고 떨어진다. 로사는 아까 자기를 치고 지나가고 사과도 안 했다고 투덜대면서도 에지오와 함께 달아난다. 다친 로사를 데리고 쫓아오는 경비병들을 피해, 동료 도둑 우고의 배를 타고 수로로 빠져나간다. 강가의 궁수들을 처리하며 [[antonio|안토니오]]에게 간다.",
        links: ["venice"],
        sources: at(AC2_P15, [549, 625], [660, 1150])
      },
      {
        id: "ev-ac2-antonio", year: 1481, game: "ac2",
        title: "도둑 길드의 안토니오",
        brief: "도둑 길드의 [[antonio|안토니오]]는 다친 [[rosa|로사]]를 구해 준 [[ezio|에지오]]에게 고마워하며, [[emilio|에밀리오]]에 맞서 함께 싸우자고 제안한다.",
        summary: "도둑들의 은신처에서 [[antonio|안토니오]]는 [[rosa|로사]]의 허벅지를 관통한 화살을 뽑고, 비앙카에게 상처를 마무리하게 한다. 안토니오는 로사가 딸보다 소중한 아이라며 [[ezio|에지오]]에게 고마워하고, [[florence|피렌체]]와 토스카나에서부터 에지오에 대한 소문을 들었다고 한다. 에지오가 [[venice|베네치아]]에 온 이유도 짐작한다며 안으로 들어와 상의하자고 한다. 안토니오는 터키 상인들이 가져온 커피를 권하고, 궁전 일을 망쳐 입은 손해가 크고 [[emilio|에밀리오]]가 경비를 더 강화할 거라고 한다. 같은 목적을 가진 에지오에게 부하들을 도와 달라고 하고, 에지오는 제안을 받아들인다.",
        links: [],
        sources: at(AC2_P15, [1140, 1310], [1669, 1762])
      },
      {
        id: "ev-ac2-rosa-climb", year: 1481, game: "ac2",
        title: "로사의 벽타기",
        summary: "회복한 [[rosa|로사]]를 찾아간 [[ezio|에지오]]는 그녀처럼 벽을 타는 법을 배우고 싶다고 한다. 로사는 지금은 다쳐서 못 하지만 프랑코가 가르쳐 줄 수 있다며, 매달린 자세에서 튀어나온 곳을 향해 뛰어 잡고 올라가는 법을 보여 주게 한다. 에지오는 직접 해 보며 높이 뛰어오르는 법을 익히고, 로사는 실력을 시험해 보자며 프라리 앞에 있는 정원에서 만나자고 한다.",
        links: [],
        sources: at(AC2_P15, [1782, 1897])
      },
      {
        id: "ev-ac2-high-jump", year: 1481, game: "ac2",
        title: "탑 꼭대기 경주",
        summary: "프라리 앞 정원에서 만난 [[rosa|로사]]는 사형대 위를 오르는 것과 실전은 다르다며, 높이 뛰어오르는 기술을 써서 탑 꼭대기까지 올라가는 경주로 [[ezio|에지오]]를 시험한다. 에지오가 해내자 로사는 가르쳐 줄 수 있는 건 다 가르쳤다며 [[antonio|안토니오]]에게 말해 주겠다고 한다.",
        links: [],
        sources: at(AC2_P16, [723, 855])
      },
      {
        id: "ev-ac2-traitors", year: 1481, game: "ac2",
        title: "집안 청소",
        summary: "[[antonio|안토니오]]는 [[emilio|에밀리오]]가 부하 몇몇을 뇌물과 협박으로 끌어들였고, 그들이 계획을 몰래 전하고 있어 공격할 수 없다고 한다. [[ezio|에지오]]는 그런 쥐새끼 같은 놈들은 없애야 한다며, [[venice|베네치아]] 곳곳에 숨은 배신자들을 찾아 처치한다.",
        links: [],
        sources: at(AC2_P15, [1897, 1930], [2030, 2384])
      },
      {
        id: "ev-ac2-thieves-rescue", year: 1485, game: "ac2",
        title: "붙잡힌 도둑들",
        brief: "[[emilio|에밀리오]]에게 붙잡힌 도둑들이 처형당할 위기에 처하자, [[ezio|에지오]]는 밤의 [[venice|베네치아]]를 돌며 그들을 구출한다.",
        summary: "우고는 [[rosa|로사]]와 [[ezio|에지오]]는 빠져나왔지만 동료 몇 명이 붙잡혔고, [[emilio|에밀리오]]가 조만간 그들을 처형할 것 같다고 알린다. 정확한 위치는 모른다는 말에 에지오는 직접 찾아 구출하겠다고 한다. 에지오는 밤의 [[venice|베네치아]] 곳곳에서 경비병들이 지키는 철창을 찾아, 경비병을 처치하고 갇힌 도둑들을 풀어 준다. 경비병들은 에밀리오 어르신이 어디 있느냐, 궁전 창문에 몸뚱이를 걸어 두자는 말을 하고, 붙잡힌 도둑들은 시장은 우리 모두의 것이라며 에밀리오가 말하는 단결은 거짓말이라고 외친다.",
        links: [],
        sources: at(AC2_P16, [90, 125], [135, 720])
      },
      {
        id: "ev-ac2-disguise", year: 1485, game: "ac2",
        title: "궁수로 변장할 준비",
        summary: "우고는 형제들을 구해 준 [[ezio|에지오]]에게 고마워하며, 구출한 이들이 경비병의 시선을 끌어 줄 수 있다고 한다. [[antonio|안토니오]]의 계획은 [[emilio|에밀리오]]의 궁수들로 변장하는 것이라, 마침 세타로 보낼 물품이 선적을 기다리고 있으니 그걸 빼앗고 곤돌라를 구해 오라고 한다. 에지오는 도둑들을 데리고 다니며 경비병의 시선을 돌리게 한 뒤 화물 세 개를 훔치고, 곤돌라를 몰아 항구로 가져온다. 우고는 안토니오에게 임무를 모두 마쳤다고 보고하겠다고 한다.",
        links: [],
        sources: at(AC2_P16, [882, 940], [945, 1120])
      },
      {
        id: "ev-ac2-palazzo-seta", year: 1485, month: 9, day: 11, game: "ac2",
        title: "세타 궁전 습격",
        summary: "[[antonio|안토니오]]는 [[ezio|에지오]] 덕분에 세력을 회복했다며, 에지오는 어두울 때 위로 들어가 [[emilio|에밀리오]]가 궁전 근처에 배치한 궁병들을 조용히 없애라고 한다. 하나씩 제거할 때마다 변장한 자기 사람을 세워 두겠다고 한다. 에지오가 궁병들을 처리하자 안토니오는 궁전까지 가는 길을 확보했다고 하고, 경비가 여전히 삼엄하니 기녀들을 써서 경비병의 시선을 끌고 들어가라고 한다. 에지오는 기녀들 사이에 섞여 들어간 뒤 궁전 벽을 오른다.",
        links: ["venice"],
        sources: at(AC2_P16, [1165, 1215], [1420, 1460])
      },
      {
        id: "ev-ac2-emilio-death", year: 1485, month: 9, day: 11, game: "ac2",
        title: "에밀리오 디 파르마 암살",
        brief: "[[ezio|에지오]]는 달아나려던 [[emilio|에밀리오]]를 처치하고, [[antonio|안토니오]]의 도둑들은 세타 궁전을 차지한다. 그 직전 [[carlo-grimaldi|카를로]]는 '주군'이 사흘 뒤 모임을 소집했다고 전했다.",
        summary: "궁전 안에서 [[emilio|에밀리오]]는 [[carlo-grimaldi|카를로]]에게 일이 꼬여 간다는 말을 듣는다. 카를로는 도둑들보다 암살자가 [[venice|베네치아]]에 와 있다는 게 문제라고 하고, 에밀리오는 [[florence|피렌체]]의 형제들에게 무기를 대는 일로 바쁘다고 투덜댄다. 카를로는 \"주군께서 모임을 소집하셨네\"라며 오늘부터 사흘 후 산토 스테파노에서 모일 거라고 전하고, 그놈들이 세타를 노리고 있다고 경고한 뒤 떠난다. 에밀리오는 보트를 준비시키고 숨을 곳을 찾으려 하지만, [[ezio|에지오]]가 지붕을 타고 쫓아가 그를 처치한다. 에밀리오는 자신이 원한 건 단결, 안정, 치안뿐이었다고 하고, 에지오는 너무 큰 희생을 요구한 게 문제라고 답한다. [[rosa|로사]]가 문을 열어 [[antonio|안토니오]]가 들어오고, 안토니오는 세타를 점령했다며 에밀리오가 빼앗은 것을 사람들에게 돌려주자고 한다.",
        links: ["rodrigo-borgia", "templars"],
        sources: at(AC2_P16, [1540, 1615], [1640, 1660], [1685, 1725])
      },
      {
        id: "ev-ac2-carlo-name", year: 1485, month: 9, day: 14, game: "ac2",
        title: "카를로 그리말디",
        summary: "[[antonio|안토니오]]가 보답으로 무엇을 원하느냐고 묻자, [[ezio|에지오]]는 현금이 최고라고 답한다. 이어 [[emilio|에밀리오]]가 카를로라는 정부 관련 인물과 함께 있었다고 하자, 안토니오는 [[carlo-grimaldi|카를로 그리말디]]가 원로회 중 한 명이라고 알려 준다. 에지오는 가 봐야 할 곳이 있다고 한다.",
        links: [],
        sources: at(AC2_P16, [1726, 1760])
      },
      {
        id: "ev-ac2-carlo-silvio", year: 1485, month: 9, day: 14, game: "ac2",
        title: "카를로와 실비오를 미행하다",
        brief: "[[ezio|에지오]]는 [[carlo-grimaldi|카를로]]와 [[silvio-barbarigo|실비오]]를 미행하며, 그들이 [[mocenigo|몬체니고]] 도제에게 접근하려고 공을 들이고 있다는 걸 알게 된다.",
        summary: "[[ezio|에지오]]는 [[carlo-grimaldi|카를로 그리말디]]와 [[silvio-barbarigo|실비오]]의 뒤를 밟으며 대화를 엿듣는다. 두 사람은 [[emilio|에밀리오]]가 나타나지 않자 그를 기다린다. [[mocenigo|몬체니고]] 도제와 가까워지는 일이 쉽지 않다는 이야기가 오가고, 도제가 주변 사람들 말만 듣는다는 말에 '자네가 그 주변 사람 중 하나가 되면 되겠군'이라는 답이 나온다. 도제의 비위를 맞추려 사르디냐 과수원 잼, 밀라노 명품 옷까지 바치고 있다며, 아첨꾼이라는 말에 다투기도 한다. 조만간 도제를 끌어들일 수 있다는 말에 시간이 그리 많지 않다는 경고가 돌아온다.",
        links: ["venice"],
        sources: at(AC2_P17, [373, 530])
      },
      {
        id: "ev-ac2-barbarigo-brothers", year: 1485, month: 9, day: 14, game: "ac2",
        title: "바바리고 사촌 형제",
        brief: "[[marco-barbarigo|마르코]]가 나타나 [[emilio|에밀리오]]가 당했다며 계획을 서두르자고 하고, 바바리고 사촌 형제는 누가 도제가 될지 다툰다.",
        summary: "[[marco-barbarigo|마르코]]가 나타나 [[silvio-barbarigo|실비오]]와 [[carlo-grimaldi|카를로]]에게 인사하고, 파치를 죽인 암살자가 [[venice|베네치아]]에 와 있으며 [[emilio|에밀리오]]가 자기 집에서 당했다고 알린다. 마르코는 더 숨길 필요 없이 이번 주 안으로 실행에 옮겨야 한다고 하고, 며칠만 더 달라는 카를로를 거절한다. 실비오가 그 스페인 분께서는 계획 변경을 어떻게 생각하겠느냐고 묻자, 마르코는 직접 물어보라고 한다. 사촌인 마르코와 실비오는 서로를 '형님', '동생'이라 부르며 누가 도제 자리를 맡을지 다투고, 바바리고 가문에서 다음 도제가 나오지 않을 수도 있다는 말에 진정한다. 마르코의 경호원 [[dante|단테]]가 누군가 쫓고 있다고 알리자 일행은 자리를 옮긴다.",
        links: ["ezio"],
        sources: at(AC2_P17, [557, 720])
      },
      {
        id: "ev-ac2-doge-plot", year: 1485, month: 9, day: 14, game: "ac2",
        title: "도제 독살 계획",
        brief: "[[rome|로마]]에서 온 '주군' [[rodrigo-borgia|로드리고 보르지아]]가 오늘 밤 [[carlo-grimaldi|카를로]]를 시켜 [[mocenigo|몬체니고 도제]]를 독살하고 [[marco-barbarigo|마르코]]를 도제로 세우겠다는 계획을 알린다. [[ezio|에지오]]는 이를 엿듣는다.",
        summary: "두건을 쓴 '주군'이 [[rome|로마]]에서 돌아와 바바리고 사촌 형제와 [[carlo-grimaldi|카를로]]를 만난다. 그는 도제 자리는 너희들을 위한 자리가 아니라며, [[mocenigo|몬체니고]] 도제를 오늘 밤 없애고 [[marco-barbarigo|마르코]]가 그 자리를 차지하게 하라고 계획을 알린다. 몬체니고와 가장 가까운 카를로가 중요한 역할을 맡아, 도제의 음식에 독을 타기로 한다. 마르코는 무색무취의 가장 강력한 독인 칸타렐라를 구하겠다고 한다. 주군은 파치가 [[florence|피렌체]] 일을 망쳤듯 실수가 없게 직접 나섰다며, 애송이 암살자 녀석 하나에게 파치 가문이 콩가루가 되었으니 그를 만만히 보지 말라고 한다. 그는 다시 로마로 돌아간다. 이를 엿들은 [[ezio|에지오]]는 저놈들이 몸통이었다며, [[antonio|안토니오]]의 도움이 필요하겠다고 한다. [[silvio-barbarigo|실비오]]가 '그 스페인 분'이라 부르며 기다리던 이 '주군'은 [[rodrigo-borgia|로드리고 보르지아]]다.",
        links: ["templars"],
        sources: at(AC2_P17, [720, 975])
      },
      {
        id: "ev-ac2-antonio-help", year: 1485, month: 9, day: 14, game: "ac2",
        title: "두칼레 궁전으로",
        brief: "[[ezio|에지오]]의 부탁에 [[antonio|안토니오]]와 [[rosa|로사]]는 경비가 삼엄한 두칼레 궁전 잠입을 돕기로 한다. 안토니오는 진짜 [[venice|베네치아]]의 귀족은 자기들 같은 사람이라고 말한다.",
        summary: "[[ezio|에지오]]는 [[antonio|안토니오]]에게 [[carlo-grimaldi|카를로 그리말디]]와 바바리고 일당이 스페인 사람이라 불리는 자와 함께 오늘 저녁 도제를 제거하고 자기 쪽 사람을 심으려 한다고 알린다. 안토니오와 [[rosa|로사]]는 돕겠다고 하고, 안토니오는 두칼레 궁전이 [[venice|베네치아]]에서 가장 경비가 삼엄한 곳이라고 경고한다. 궁전으로 가는 길에 안토니오는 아버지는 구두 수선공, 어머니는 접시나 닦는 시녀였다며, 귀족들은 출신 성분으로 사람을 판단하더라고 털어놓는다. 진짜 베네치아의 귀족은 카를로나 [[marco-barbarigo|마르코]] 같은 자들이 아니라 좀도둑, 용병, 창녀인 자기들이라고 말한다.",
        links: ["mocenigo"],
        sources: at(AC2_P19, [43, 175])
      },
      {
        id: "ev-ac2-palazzo-ducale", year: 1485, month: 9, day: 14, game: "ac2",
        title: "들어갈 수 없는 궁전",
        summary: "[[ezio|에지오]]와 [[antonio|안토니오]]는 두칼레 궁전 주변을 살피며 들어갈 길을 찾는다. 경비가 너무 삼엄해 정문으로는 안 되고, 성당 위로 올라가 보지만 궁전 쪽 벽은 넘을 수 없다. 담장 너머에서 [[carlo-grimaldi|카를로]]가 [[mocenigo|몬체니고]] 도제에게 제안을 들어 달라고 매달리다가, 말이 헛나왔다며 도제 어르신의 안위를 위해서였다고 둘러댄다. 안토니오가 새가 아니고서는 여기에 들어가거나 나오는 건 불가능하다고 하자, 에지오는 무언가를 떠올리고 자리를 뜬다.",
        links: [],
        sources: at(AC2_P19, [224, 265], [518, 612])
      },
      {
        id: "ev-ac2-flying-machine", year: 1485, month: 9, day: 14, game: "ac2",
        title: "비행 기계",
        brief: "[[ezio|에지오]]는 [[leonardo|레오나르도]]의 비행 기계를 시험하고, 도시 곳곳에 피운 불의 열기를 타고 두칼레 궁전까지 날아가기로 한다.",
        summary: "[[ezio|에지오]]는 [[leonardo|레오나르도]]에게 그 비행 기계가 정말 날 수 있느냐고 묻는다. 레오나르도는 모형에 불과하고 탑 꼭대기에서 뛰어내려야 해 실험해 본 적이 없다고 하고, 에지오는 그 미친놈이 여기 있다고 나선다. 레오나르도는 공기보다 가벼워서가 아니라 균형으로 나는 것이라며, 몸의 체중으로 고도와 방향을 잡으라고 한다. 에지오는 실제로 날지만 멀리는 못 간다. [[antonio|안토니오]]가 [[carlo-grimaldi|카를로]]가 독을 손에 넣었다고 알리자, 레오나르도는 날개 아래 공기를 데우면 된다며 도시 곳곳에 불을 피우면 두칼레 궁전까지 갈 수 있다고 한다. 안토니오는 부하들에게 해가 지는 대로 불을 붙이게 하고, 에지오는 경비병들을 처리하기로 한다.",
        links: [],
        sources: at(AC2_P19, [765, 915])
      },
      {
        id: "ev-ac2-doge-death", year: 1485, month: 9, day: 14, game: "ac2",
        title: "몬체니고 도제의 죽음",
        summary: "밤이 되자 [[leonardo|레오나르도]]는 불에서 불로 날아가라며 지붕의 궁수들을 조심하라고 하고, 날아가는 동안 손은 묶여도 두 다리로 궁수를 차 버리라고 한다. [[ezio|에지오]]는 불길을 따라 날아 두칼레 궁전에 내린다. 에지오가 도착했을 때 [[mocenigo|몬체니고]] 도제는 이미 독이 든 잔을 마신 뒤였고, 에지오가 마시지 말라고 외쳤지만 [[carlo-grimaldi|카를로]]는 너무 늦었다며 이미 도제는 죽었다고 한다. 카를로는 제 말에도 귀를 기울이셨어야 했다고 하고, 경비병들은 에지오가 도제를 살해했다고 외친다.",
        links: ["venice"],
        sources: at(AC2_P19, [1420, 1460], [1590, 1640])
      },
      {
        id: "ev-ac2-carlo-death", year: 1485, month: 9, day: 14, game: "ac2",
        title: "카를로 그리말디 암살",
        summary: "[[ezio|에지오]]는 달아나는 [[carlo-grimaldi|카를로 그리말디]]를 쫓아가 쓰러뜨린다. 카를로는 암살자가 다른 암살자를 죽이려는 거냐며, 우리 같은 사람들은 자신을 위한 최선을 선택할 뿐이지 않았느냐고 묻는다. 에지오는 이번 일은 자신을 위한 게 아니라며 \"더 큰 유익을 위해 바치는 생명이니, 편히 잠드시게\"라고 말한다. 이후 경비병들을 피해 수로로 뛰어들어 달아난다.",
        links: ["mocenigo"],
        sources: at(AC2_P19, [1640, 1700], [1715, 1751])
      },
      {
        id: "ev-ac2-carnevale", year: 1486, yearVerified: true, month: 2, dateGuess: true, game: "ac2",
        title: "카니발의 베네치아",
        brief: "1486년 도제 살해 누명을 쓴 [[ezio|에지오]]는 축제 기간의 [[venice|베네치아]]로 돌아온다. 새 도제가 [[marco-barbarigo|마르코 바바리고]]라는 말에 [[leonardo|레오나르도]]는 [[teodora|테오도라]]를 찾아가 보라고 한다.",
        summary: "시퀀스 9 시작 화면에 '[[venice|베네치아 공화국]] 1486년'이 나온다. [[leonardo|레오나르도]]는 살아 있던 [[ezio|에지오]]를 반기며 도제를 죽였다는 소문이 사실이냐고 묻는다. 에지오는 모든 베네치아 사람이 자신을 찾고 있다고 하고, 레오나르도는 지금 베네치아가 축제 기간이라 다들 가면을 쓰고 다니니 운이 좋을지도 모른다고 한다. 에지오가 가져온 새 도안은 손목에 다는 총기류에 가까운 장치였고, 레오나르도는 크기가 정말 작다며 만들어 본다. 새로 선출된 도제가 [[marco-barbarigo|마르코 바바리고]]라는 이야기에, 레오나르도는 도르소두로 구에 가면 [[teodora|테오도라]] 수녀를 통해 [[antonio|안토니오]]를 찾을 수 있다고 알려 준다.",
        links: [],
        sources: at(AC2_P20, [8, 12], [37, 220])
      },
      {
        id: "ev-ac2-teodora", year: 1486, yearVerified: true, month: 2, day: 15, dateGuess: true, game: "ac2",
        title: "테오도라 수녀",
        brief: "기녀 집을 운영하는 수녀 [[teodora|테오도라]]는 [[marco-barbarigo|마르코]]의 축제 파티에 들어가려면 숫자가 새겨진 황금 가면이 필요하다고 알려 준다.",
        summary: "[[ezio|에지오]]는 도르소두로의 기녀 집에서 [[antonio|안토니오]]를 만나고, 안토니오는 [[teodora|테오도라]]에게 그를 소개한다. 그때 루시아를 칼로 찌르고 언니의 돈을 훔쳐 간 살인마가 있다는 외침이 들리고, 테오도라는 에지오에게 그를 쫓게 한다. 에지오가 범인을 처리하고 돌아오자, 에지오는 [[marco-barbarigo|마르코 바바리고]] 때문에 왔다고 한다. 안토니오는 새 [[templars|템플 기사단]] 수장은 지난번보다 훨씬 강한 상대이고 절대 궁전을 떠나지 않는다고 한다. 테오도라는 마르코가 오늘 밤 축제를 그냥 넘길 리 없다며, 금으로 된 가면이 있어야 그의 파티에 들어갈 수 있고 가면마다 숫자가 적혀 있어 위조할 수 없다고 알려 준다. 테오도라는 수녀이면서 기녀 집을 운영하는 이유를 묻는 에지오에게, 교회 사람들에게 환멸을 느껴 자신만의 교회를 만들었다고 답한다.",
        links: [],
        sources: at(AC2_P20, [366, 550], [594, 670])
      },
      {
        id: "ev-ac2-carnival-games", year: 1486, yearVerified: true, month: 2, day: 15, dateGuess: true, game: "ac2",
        title: "축제의 경기",
        brief: "[[ezio|에지오]]는 축제의 네 경기에서 모두 이기지만, [[silvio-barbarigo|실비오]]의 손이 미친 진행자는 황금 가면을 [[dante|단테]]에게 준다.",
        summary: "축제 진행자는 네 개의 경기에서 모두 승리하는 사람이 도제의 파티에 들어갈 수 있는 황금 가면을 받는다고 알린다. [[ezio|에지오]]는 여인들의 리본을 가장 많이 모으는 경기, 깃발을 세 번 먼저 가져오는 깃발 뺏기, 장애물을 넘어 기록을 깨는 달리기, 무기 없이 링에서 마지막까지 버티는 결투에서 차례로 승리한다. 결투 도중 [[silvio-barbarigo|실비오]]가 [[dante|단테]]를 보내 에지오를 쓰러뜨리게 하지만, 에지오는 끝까지 남는다. 그런데 진행자는 황금 가면의 주인으로 단테 모로를 발표하고, 실비오는 단테에게 오늘 저녁에 보자고 한다. [[teodora|테오도라]]는 실비오가 미리 손을 써 두었을 줄 몰랐다고 사과한다.",
        links: [],
        sources: at(AC2_P20, [670, 1680])
      },
      {
        id: "ev-ac2-golden-mask", year: 1486, yearVerified: true, month: 2, day: 15, dateGuess: true, game: "ac2",
        title: "황금 가면을 훔치다",
        summary: "[[teodora|테오도라]]의 사람이 황금 가면을 차지한 자가 도제의 파티로 가고 있다고 알린다. [[ezio|에지오]]는 그를 잡아 가면을 빼앗겠다고 하지만, [[antonio|안토니오]]는 그를 죽이면 파티가 취소되고 [[marco-barbarigo|마르코]]가 또 궁전 안에 숨을 거라며 몰래 훔치라고 한다. 테오도라의 기녀들이 길을 따라 [[dante|단테]]의 시선을 끄는 사이, 에지오는 그에게서 황금 가면을 훔친다.",
        links: [],
        sources: at(AC2_P20, [1680, 1730], [1730, 2045])
      },
      {
        id: "ev-acb-persona-non-grata", year: 1486, yearVerified: true, month: 2, day: 15, dateGuess: true, game: "acb",
        title: "가면 속의 재회",
        brief: "1486년 [[venice|베네치아]] 축제에서 [[ezio|에지오]]는 가면을 쓰고 [[cristina|크리스티나]]를 불러낸다. 그녀는 자신은 에지오밖에 없었지만 이제 기회는 지나갔다며 다시는 찾지 말라고 한다.",
        summary: "어쌔신 크리드: 브라더후드의 크리스티나 기억이다. 화면에 '[[venice|베네치아]] 1486년'이 나온다. [[leonardo|레오나르도]]는 도제의 파티가 곧 시작된다는 [[ezio|에지오]]에게 크리스티나 베스푸치가 축제에 맞춰 남편과 함께 베네치아에 왔다고 알려 준다. 에지오는 가면을 쓰고 있으면 알아볼 필요도 없다며 그녀를 불러내고, [[cristina|크리스티나]]는 [[manfredo|맨프레도]]가 부른 줄 알고 왔다가 에지오임을 알고 화를 낸다. 8년 만에 보고 하는 소리가 그거냐는 크리스티나에게 에지오는 자신이 부르면 오지 않을 것 같았다고 하고, 크리스티나는 마지막으로 만났을 때 골목에서 키스하고 자신을 두고 떠나지 않았느냐고 따진다. 그 남자가 그녀를 사랑했기 때문이라는 에지오에게 크리스티나는 자신은 에지오밖에 없었다며, 이제 기회는 지나갔으니 다시는 자신을 찾지 말라고 한다.",
        links: ["marco-barbarigo"],
        sources: at(ACB_P34, [1215, 1465])
      },
      {
        id: "ev-ac2-marco-death", year: 1486, yearVerified: true, month: 2, dateGuess: true, game: "ac2",
        title: "마르코 바바리고 암살",
        brief: "황금 가면으로 파티에 들어간 [[ezio|에지오]]는 폭죽 소리 속에서 도제 [[marco-barbarigo|마르코]]를 처치하고 물속으로 달아난다.",
        summary: "황금 가면으로 파티에 들어간 [[ezio|에지오]]는 기녀들 사이에 숨어 다닌다. 도제 [[marco-barbarigo|마르코]]는 전쟁이 찾아와도 [[venice|베네치아]]의 축제는 계속될 것이라며, 오늘 밤 베네치아의 위대한 빛이 임할 거라고 연설한다. 마르코가 배에서 내려오지 않자, 에지오는 폭죽 소리에 묻혀 들리지 않을 테니 살인마를 잡을 때 쓴 무기를 써 보라는 말을 듣는다. 에지오가 그를 덮치자 마르코는 아직 때가 이르지 않았다고 외치고, 에지오는 \"죽음 앞에 겸허하게 하시옵소서. 편히 잠드시게\"라고 말한다. 에지오는 경비병들을 피해 물로 뛰어들어 달아난다. 돌아온 에지오를 기녀들과 [[teodora|테오도라]]가 베네치아의 구세주라며 반긴다.",
        links: ["antonio"],
        sources: at(AC2_P20, [2045, 2070], [2230, 2400], [2500, 2575])
      },
      {
        id: "ev-ac2-agostino", year: 1486, yearVerified: true, month: 2, monthTo: 7, dateGuess: true, game: "ac2",
        title: "아고스티노 바바리고",
        brief: "[[antonio|안토니오]]는 곧 도제가 될 [[agostino-barbarigo|아고스티노]]를 소개한다. [[silvio-barbarigo|실비오]]가 용병을 끌고 아르세날레를 차지하자, 아고스티노는 [[bartolomeo|바르톨로메오]]를 찾아가 보라고 한다.",
        summary: "시퀀스 10 시작 화면에도 '[[venice|베네치아 공화국]] 1486년'이 나온다. [[antonio|안토니오]]는 [[ezio|에지오]] 덕분에 곧 베네치아의 도제가 될 [[agostino-barbarigo|아고스티노 바바리고]]를 소개한다. 에지오가 형님 일은 유감이라고 하자, 아고스티노는 보르지아 놈들에게 놀아나더니 자초한 일이라고 답한다. 안토니오는 [[silvio-barbarigo|실비오 바바리고]]가 적어도 200명이 넘는 용병을 끌고 아르세날레로 쳐들어갔다고 알린다. 아고스티노는 40인회가 아직 자신의 승계를 인정하지 않았고, 실비오가 전체 군대를 주무를 권력을 갖고 있다고 한다. 에지오가 군대를 모으게 도와 달라고 하자, 아고스티노는 실비오에게 쌓인 게 많은 [[bartolomeo|바르톨로메오 드 알비아노]]를 아르세날레 남쪽 군사 지역에서 만나 보라고 한다.",
        links: ["marco-barbarigo"],
        sources: at(AC2_P21, [12, 18], [38, 42], [155, 225])
      },
      {
        id: "ev-ac2-bartolomeo", year: 1486, yearVerified: true, month: 2, monthTo: 7, dateGuess: true, game: "ac2",
        title: "갇힌 전사",
        brief: "[[ezio|에지오]]는 [[silvio-barbarigo|실비오]]의 부하들에게 붙잡혀 철창에 갇힌 [[bartolomeo|바르톨로메오]]를 구해 내고, 함께 막사로 돌아온다.",
        summary: "[[ezio|에지오]]가 [[alviano-barracks|바르톨로메오의 막사]]에 이르자, 남아 있던 부하가 [[silvio-barbarigo|실비오]]의 부하들이 와서 바르톨로메오를 잡아가 시내 깊숙한 곳으로 끌고 갔다고 알린다. 에지오는 철창 안에 갇혀 병사들에게 욕설을 퍼붓고 있는 [[bartolomeo|바르톨로메오]]를 찾아낸다. 그는 손을 묶어도 너희쯤은 문제없다고 외치고, 실비오를 조종하는 놈이 누군지 안다며 풀어 달라고 소리친다. 에지오가 철창을 열어 그를 풀어 주자, 바르톨로메오는 자유의 몸이 되었다고 기뻐한다. 둘은 실비오의 병사들을 뚫고 나아가며, 에지오는 덩치 큰 [[dante|단테]]를 조심하라는 말을 듣는다. 바르톨로메오는 막사에 이르자 '비앙카는 아무 일 없겠지?'라고 걱정한다.",
        links: [],
        sources: at(AC2_P21, [1400, 1832])
      },
      {
        id: "ev-ac2-bianca", year: 1486, yearVerified: true, month: 2, monthTo: 7, dateGuess: true, game: "ac2",
        title: "낙오자는 없다",
        brief: "[[bartolomeo|바르톨로메오]]는 아끼는 검 '비앙카'를 되찾고, [[ezio|에지오]]는 [[silvio-barbarigo|실비오]]에게 붙잡힌 그의 부하들을 구해 합류시킨다.",
        summary: "막사로 돌아온 [[bartolomeo|바르톨로메오]]는 '비앙카'를 찾다가 그것이 자신의 검임을 보여 주며, 아무 일 없어서 다행이라고 반긴다. [[ezio|에지오]]는 [[silvio-barbarigo|실비오 바바리고]]에게 볼 일이 있다며 도움을 청하고, 바르톨로메오는 자기 부하들을 준비시키는 동안 실비오의 습격으로 잡혀간 자들을 구출해 오라고 한다. 에지오는 [[venice|베네치아]] 곳곳에서 붙잡힌 바르톨로메오의 부하들을 구해 낸다. 한 곳에서는 병사들이 갇힌 자들을 물에 빠뜨려 죽이려 하지만, 실비오가 그들을 살려 두어 자기 군대에 합류시키려 한다는 말이 나온다. 구출된 부하들은 함께 싸우겠다며 바르톨로메오에게 합류한다.",
        links: [],
        sources: at(AC2_P22, [4, 75], [130, 180], [600, 915])
      },
      {
        id: "ev-ac2-arsenale-plan", year: 1486, yearVerified: true, month: 2, monthTo: 7, dateGuess: true, game: "ac2",
        title: "아르세날레 작전",
        summary: "[[bartolomeo|바르톨로메오]]는 군대가 옛 모습을 찾아가고 있다며 이제 [[silvio-barbarigo|실비오]]에게 따끔한 맛을 보여 줄 차례라고 한다. 아르세날레를 직접 치면 성문도 못 넘고 죽을 테니, 부하들을 근처에 미리 배치해 두고 소동을 벌여 실비오가 병력을 풀게 한 뒤 들어가 처치하자는 계획이다. [[ezio|에지오]]는 바르톨로메오의 부하들을 각자 위치에 배치하고, 바르톨로메오는 구내에서 가장 높은 곳에서 신호탄을 쏘면 부하들이 소란을 일으킬 거라며 신호탄을 건넨다.",
        links: [],
        sources: at(AC2_P22, [915, 965], [1100, 1460])
      },
      {
        id: "ev-ac2-silvio-death", year: 1486, yearVerified: true, month: 7, day: 11, dateGuess: true, game: "ac2",
        title: "실비오 바바리고 암살",
        brief: "아르세날레 싸움 도중 [[ezio|에지오]]는 배를 타고 달아나려던 [[silvio-barbarigo|실비오]]를 처치한다. 실비오는 진짜 목적지가 사이프러스였다는 말을 남긴다.",
        summary: "아르세날레 싸움 도중 [[dante|단테]]가 [[ezio|에지오]]를 막아서고, [[silvio-barbarigo|실비오]]는 에지오의 아버지를 직접 매달지 못한 게 아쉽다며 삼촌, 어머니, 여동생까지 처리하겠다고 조롱한다. 실비오가 배를 타고 떠나려 하자, [[bartolomeo|바르톨로메오]]는 저놈을 따라가면 실비오를 만날 수 있다며 자신과 부하들이 여기를 맡겠다고 한다. 에지오는 배 위에서 실비오를 쓰러뜨린다. 실비오는 도제 자리를 노린 건 위장일 뿐이었고 이게 원래 계획이라며, 사이프러스가 목적지였고 그들이 노린 것은… 이라 말하다 숨진다. 에지오는 \"어둠 속에 두려워 말며 겸허히 받아들이게 하옵소서. 편히 잠드시게\"라고 말한다.",
        links: [],
        sources: at(AC2_P22, [1560, 1720], [1720, 1860])
      },
      {
        id: "ev-ac2-dante-death", year: 1486, yearVerified: true, month: 7, day: 11, dateGuess: true, game: "ac2",
        title: "단테 모로의 최후",
        summary: "[[silvio-barbarigo|실비오]]를 처단한 장면에 이어 [[dante|단테 모로]]도 [[ezio|에지오]]의 칼에 쓰러진 모습이 나온다. [[bartolomeo|바르톨로메오]]는 실비오를 해치웠으니 군사 지역은 우리 차지가 되었고 [[venice|베네치아]]도 평화를 누릴 수 있겠다며 기뻐한다. 그러나 에지오는 실비오가 [[marco-barbarigo|마르코]]를 제거하고 도제가 되려던 게 아니라 베네치아를 떠나려 했던 것이며, 이 모든 게 속임수였다고 말한다.",
        links: [],
        sources: at(AC2_P22, [1840, 1931])
      },
      {
        id: "ev-ac2-prophecy", year: 1488, yearVerified: true, month: 6, day: 24, dateGuess: true, game: "ac2",
        title: "떠다니는 도시의 예언",
        brief: "1488년 [[leonardo|레오나르도]]가 두 장의 문서를 맞대어 '두 번째 조각을 떠다니는 도시에 가져오면 선지자가 나타난다'는 예언을 찾아낸다. [[ezio|에지오]]는 가족의 죽음이 [[vault|지하금고]]를 노린 [[rodrigo-borgia|로드리고]]의 음모였음을 깨닫는다.",
        summary: "시퀀스 11 시작 화면에 '[[venice|베네치아 공화국]] 1488년'이 나온다. 생일을 맞은 [[ezio|에지오]]는 [[rosa|로사]]에게 아버지와 형제들이 죽은 걸 본 지 딱 10년이 되었다며 아직 그 이유를 모르겠다고 털어놓는다. 로사는 생일 선물로 사이프러스로 떠났던 배가 기록된 아르세날레 운송 목록을 건네고, 그 배가 내일 돌아온다고 알려 준다. 이어 [[leonardo|레오나르도]]가 두 장의 [[codex|역사 자료 문서]]를 맞대어 보면 '두 번째 조각을 떠다니는 도시에 가져오면 선지자가 나타날 것이다'라는 문구가 보인다고 알려 준다. 에지오는 [[mario-auditore|마리오]]에게 들은 오랜 [[vault|지하금고]] 속의 강력한 무언가를 떠올리고, 바바리고가 사이프러스로 배를 보낸 것도 [[temple-treasure|에덴의 조각]]을 찾아 베네치아로 가져오기 위해서였다고 깨닫는다. [[mocenigo|몬체니고]]의 죽음, 메디치, 그리고 자기 아버지와 형제들의 죽음까지 모두 지하금고를 찾기 위한 [[rodrigo-borgia|로드리고 보르지아]]의 음모였다는 것이다.",
        links: ["giovanni-auditore"],
        sources: at(AC2_P23, [10, 14], [28, 200])
      },
      {
        id: "ev-ac2-box-courier", year: 1488, yearVerified: true, month: 6, day: 25, dateGuess: true, game: "ac2",
        title: "상자를 나르는 배달부",
        summary: "사이프러스에서 온 배가 도착하자, [[ezio|에지오]]는 상자를 운반하는 자들을 뒤쫓는다. 경비병은 주군께서 기다리고 계시니 실수 없이 단단히 포장하라고 하고, 에지오는 그 스페인 놈이 여기 있다는 말에 배달부인 척 숨어들어 그를 만나기로 한다. 에지오는 배달부로 변장해 상자를 들고 약속 장소로 간다.",
        links: ["rodrigo-borgia"],
        sources: at(AC2_P23, [480, 520], [955, 975], [1060, 1215])
      },
      {
        id: "ev-ac2-rodrigo-venice", year: 1488, yearVerified: true, month: 6, day: 25, dateGuess: true, game: "ac2",
        title: "로드리고 보르지아와의 대면",
        brief: "[[ezio|에지오]]는 배달부로 변장해 [[rodrigo-borgia|로드리고]]와 마주한다. [[mario-auditore|마리오]]와 동료들이 나타나 함께 싸우지만, 로드리고는 [[temple-treasure|에덴의 조각]]을 손에 넣고 달아난다.",
        summary: "[[rodrigo-borgia|로드리고 보르지아]]는 정말 가져온 거냐, 미행하는 자는 없었냐고 묻는다. 배달부로 변장한 [[ezio|에지오]]가 상자를 건넨 뒤 정체를 드러내고, 두 사람은 \"에지오, 오랜만이로군\", \"로드리고\"라고 서로를 부른다. 에지오는 선지자는 아무도 나타나지 않았다며, 이 상자 안의 물건 때문에 몇 명이 죽어야 했냐고 따진다. 로드리고는 선지자는 이미 이곳에 와 있다고 하고, 경비병들을 부른다. 위기에 처한 에지오 앞에 [[mario-auditore|마리오]]가 \"걱정 말아라, 조카야! 삼촌이 왔다!\"며 나타나고, [[la-volpe|라 볼페]], [[bartolomeo|바르톨로메오]] 등이 함께 싸운다. 로드리고는 네 아비처럼 너도 내 손에 죽어나갈 거라며, 네 형제들은 사실 죽을 필요도 없었고 [[templars|템플 기사단]]을 방해하는 자에게 경고를 하려던 것뿐이었다고 말한다. 에지오가 \"이건 내 아버지를 위한 것이다\"라며 덤비지만, 로드리고는 달아난다. [[paola|파올라]]는 그가 도망쳤지만 원했던 것은 손에 넣었다고 한다.",
        links: [],
        sources: at(AC2_P23, [1196, 1360], [1460, 1600])
      },
      {
        id: "ev-ac2-initiation", year: 1488, yearVerified: true, month: 6, day: 25, dateGuess: true, game: "ac2",
        title: "암살단 입단",
        brief: "[[machiavelli|마키아벨리]]를 비롯한 동료들이 모두 암살자였음이 드러나고, [[mario-auditore|마리오]]는 [[ezio|에지오]]가 선지자일지도 모른다고 한다. 에지오는 신조를 함께 외우며 [[assassins|암살단]]에 정식으로 들어온다.",
        summary: "[[teodora|테오도라]]까지 모인 자리에서 [[ezio|에지오]]는 다들 여기서 뭘 하느냐고 묻는다. [[mario-auditore|마리오]]는 선지자가 나타나기를 바랐다며, 예언은 있었지만 선지자가 누구인지는 몰랐고 어쩌면 우리가 쫓던 선지자가 바로 에지오일지도 모른다고 한다. 한 남자가 자신을 [[machiavelli|니콜로 디 베르나르도 데이 마키아벨리]]라 소개하며, 자신도 인류의 발전을 수호하도록 훈련받은 [[assassins|암살단]]의 일원이라고 밝힌다. [[paola|파올라]]와 [[la-volpe|볼페]]까지 모두 암살자였다는 데 놀란 에지오에게, 마리오는 지난 수년간 모두가 그를 인도해 왔다고 말한다. 그날 해 질 녘, 에지오의 입단식이 열린다. 마리오는 'Laa shay'a waqi'un moutlaq bale kouloun moumkine'가 조상들이 쓰던 말로 '어느 것도 진실이 아니며, 모든 것이 허용된다'는 뜻이라고 하고, 모두가 이 신조를 함께 외운다. 마리오는 이제 조상들처럼 활동할 수는 없지만 암살단의 증표는 변함이 없다며 에지오에게 준비가 되었는지 묻는다. 에지오는 증표를 받고, 진정한 한 식구로 환영받는다.",
        links: [],
        sources: at(AC2_P23, [1596, 1787])
      },
      {
        id: "ev-ac2-apple", year: 1488, yearVerified: true, month: 6, monthTo: 7, dateGuess: true, game: "ac2",
        title: "선악과",
        brief: "[[leonardo|레오나르도]]는 [[rodrigo-borgia|로드리고]]에게서 빼앗은 선악과를 살펴보고, [[machiavelli|마키아벨리]]는 [[ezio|에지오]]에게 이를 [[forli|포를리]] 요새의 [[caterina|카테리나]]에게 가져가 지키라고 한다.",
        summary: "[[leonardo|레오나르도]]는 [[rodrigo-borgia|로드리고]]에게서 빼앗은 물건을 살펴보며, 지구가 태양 주변을 공전하는 이유를 이것보다 더 적절하게 설명할 방법은 없을 것 같다고 한다. 물건이 빛나며 주변에 환영 같은 빛이 펼쳐진다. 역사 자료에서는 이것을 [[temple-treasure|에덴의 조각]]이라 부르고, [[ezio|에지오]]는 그 스페인 놈이 '선악과'라고 부르더라고 한다. [[eve|이브]]의 선악과, 허락되지 않은 지식에 관한 것이냐는 물음이 이어진다. 이것이 악한 자들에게 넘어가서는 안 되고, 신념이 강하지 않은 이들을 미치게 만들 수도 있다는 말에, [[machiavelli|마키아벨리]]는 에지오에게 지금껏 배운 모든 기술을 동원해 반드시 지켜 내라고 한다. 성벽과 대포로 무장한 [[forli|포를리 요새]]로 가져가라며, 그곳에 동맹 [[caterina|카테리나 스포르차]]가 있다고 알려 준다.",
        links: [],
        sources: at(AC2_P25, [16, 105])
      },
      {
        id: "ev-ac2-forli-arrival", year: 1488, yearVerified: true, month: 7, day: 7, dateGuess: true, game: "ac2",
        title: "포를리에 도착하다",
        brief: "1488년 [[forli|포를리]]에 도착한 [[ezio|에지오]]를 [[caterina|카테리나]]가 맞이한다. 곧 [[orsi|오르시]] 일당이 [[girolamo-riario|리아리오]]의 지도를 노리고 도시를 공격하고, 카테리나는 아이들을 걱정한다.",
        summary: "시퀀스 12 시작 화면에 '로마냐 1488년'이 나온다. [[forli|포를리]]에 도착한 [[ezio|에지오]]를 [[caterina|카테리나]]가 맞이하며, 예전에 만났을 때 뭔가 특별한 게 느껴졌는데 [[assassins|암살단]]이었냐고 묻는다. 그녀는 백 년 전부터 있던 대포를 보여 주며 포를리를 안내한다. 남편이 다스리던 도시지만 남편은 이제 이 세상 사람이 아니라고 하고, 에지오가 유감이라고 하자 그럴 필요 없다며 처음부터 그 인간은 별로였다고 말한다. [[machiavelli|마키아벨리]]는 [[girolamo-riario|지롤라모 리아리오]]가 [[templars|템플 기사단]]에 협조해 나머지 역사 자료 문서들이 있는 곳을 지도로 만들고 있었다고 알린다. 그때 성벽 바깥에서 [[orsi|오르시]] 일당이 쳐들어와 도시 전체가 공격당한다. 카테리나는 남편을 죽이는 일을 맡았던 놈들이라고 하고, 에지오는 오르시 같은 소인배들 배후에 스페인 놈이 있다고 본다. 마키아벨리는 놈들이 노리는 것이 선악과가 아니라 리아리오의 지도일 거라고 한다. 카테리나는 지도보다 도시 안에 있는 자기 아이들이 걱정이라고 외친다.",
        links: ["rodrigo-borgia", "codex"],
        sources: at(AC2_P25, [112, 124], [140, 290])
      },
      {
        id: "ev-ac2-forli-bodyguard", year: 1488, yearVerified: true, month: 7, day: 7, dateGuess: true, game: "ac2",
        title: "카테리나의 호위",
        summary: "적이 이미 진입한 [[forli|포를리]]에서 [[ezio|에지오]]는 [[caterina|카테리나]]를 지키며 함께 나아간다. 카테리나는 성벽 위에서 적들에게 여긴 내 도시, 우리 집이라며 거침없이 욕설을 퍼붓는다. 에지오가 적들을 물리치자 카테리나는 잘했다며 자신을 따라오라고 한다.",
        links: ["orsi"],
        sources: at(AC2_P25, [340, 540])
      },
      {
        id: "ev-ac2-forli-defense", year: 1488, yearVerified: true, month: 7, day: 7, dateGuess: true, game: "ac2",
        title: "요새를 지켜라",
        summary: "요새 문 앞에서 매복을 뚫고 들어간 [[ezio|에지오]]와 [[machiavelli|마키아벨리]]를 [[caterina|카테리나]]가 부른다. 카테리나가 아이들 [[bianca-sforza|비앙카]]와 [[octaviano|옥타비아노]]를 찾자, 하녀는 공습이 시작됐을 때 바깥에서 놀고 있어 지금은 어디 있는지 모른다고 답한다. 산 쪽에서 적군이 더 들어와 요새가 곧 함락될 거라는 외침이 들리고, 카테리나는 저놈들이 여기 들어오게 해선 안 된다고 한다. 에지오는 요새 곳곳에서 적들을 막아 싸운다.",
        links: ["orsi"],
        sources: at(AC2_P25, [1095, 1160], [1160, 1466])
      },
      {
        id: "ev-ac2-lorenzo-born", year: 1449, yearVerified: true, game: "ac2",
        title: "로렌조 데 메디치 출생",
        summary: "어쌔신 크리드 II의 데이터베이스 카드에서 언급된다. [[lorenzo-medici|로렌조 데 메디치]]는 1449년에 태어났다.",
        links: [],
        sources: at(AC2_P9, [150, 162])
      },
      {
        id: "ev-ac2-lorenzo-head", year: 1469, yearVerified: true, game: "ac2",
        title: "로렌조, 메디치 가문을 이끌다",
        summary: "어쌔신 크리드 II의 데이터베이스 카드에서 언급된다. [[lorenzo-medici|로렌조]]는 1469년 20살에 메디치 가문을 이끌게 되어 빠르게 [[florence|피렌체]] 정부를 장악했다.",
        links: [],
        sources: at(AC2_P9, [150, 162])
      },
      {
        id: "ev-ac2-lorenzo-death", year: 1492, yearVerified: true, game: "ac2",
        title: "로렌조 데 메디치 사망",
        summary: "어쌔신 크리드 II의 데이터베이스 카드에서 언급된다. [[lorenzo-medici|로렌조]]는 1492년에 사망했고, 그때는 거의 빈털터리였다. 결국 수도승 [[savonarola|사보나롤라]]가 권력을 차지했다.",
        links: ["florence"],
        sources: at(AC2_P9, [150, 162])
      },
      {
        id: "ev-ac2-rodrigo-pope", year: 1492, yearVerified: true, game: "ac2",
        title: "로드리고 보르지아, 교황이 되다",
        summary: "어쌔신 크리드 II 현대 파트에서 언급된다. [[rodrigo-borgia|로드리고 보르지아]]가 1492년에 교황으로 선출되어, [[ezio|에지오]]의 가장 큰 적수가 이탈리아에서 가장 강력한 인물이 되었다.",
        links: [],
        sources: at(AC2_P24, [29, 45])
      },
      {
        id: "ev-desmond-escape", year: 2003, month: 3, day: 13, game: "acr",
        title: "데스몬드의 농장 탈출",
        brief: "열여섯 살의 [[desmond|데스몬드]]는 아무 계획도 없이 농장을 떠난다. 수련 덕에 붙잡히지 않고 길을 걸어, 차를 얻어 타며 뉴욕까지 간다.",
        summary: "어쌔신 크리드: 레벨레이션의 '데스몬드의 여행' 기억에서 [[desmond|데스몬드]]가 회상하는 일이다. 열여섯 살의 데스몬드는 자기 삶을 원해 아무 계획도 없이 농장을 걸어 나갔다. 누군가 그가 사라진 것을 알아채고 '데스몬드!'라고 외치자 그는 달리기 시작했고, 그동안의 수련이 큰 도움이 되었다. 어머니가 남아 있으라고 애원했지만 그는 언덕을 내려가 개울과 강을 따라 옛 도로에 이르렀고, 어둠이 찾아오자 별을 이불 삼아 누워 잤다. 태워 달라고 하기에는 무서워 걸었고, 황무지에서 하루를 헤매기도 했다. 일리노이에서 온 소녀들을 만나 오마하와 시카고로 차를 얻어 탔고, 누군가 아무것도 없으면 뉴욕으로 가라고 해서 뉴욕으로 갔다.",
        links: ["william-m"],
        sources: at(ACR_P24, [23, 786])
      },
      {
        id: "ev-gary-record-2004", year: 2004, yearVerified: true, month: 11, game: "acb",
        title: "앱스테르고 현장 기록: 게리의 통화",
        brief: "아홉 번째 클러스터의 2004년 기록. [[abstergo|앱스테르고]]의 정체를 폭로하려던 작가 게리의 통화가 차량 감시 시스템과 함께 끊긴다.",
        summary: "어쌔신 크리드: 브라더후드의 아홉 번째 클러스터에서 언급된다. '앱스테르고 현장 기록 2004년 11월'이라는 기록으로, 게리라는 남자가 차 안에서 통화하며 새 책에서 CIA를 다루다가 빌더버그는 눈속임일 뿐이라며 [[abstergo|앱스테르고]]라는 이름을 기억하라고 한다. 어디에도 등록되지 않은 앱스테르고가 여러 업계의 주식을 통해 어느 정도 규모가 있는 회사와 모두 연관되어 있고 정계에도 진출해 있다는 것이다. 게리가 책을 내면 모두가 알게 될 거라고 하자 차량 감시 시스템이 종료되었다는 소리가 나고, 한 남자가 'D'에게 본부에 보안 문제를 담당할 사람이 필요하다고 전해 달라고 한다.",
        links: ["templars"],
        sources: at(ACB_MS, [5068, 5130])
      },
      {
        id: "ev-clay-quits-2007", year: 2007, yearVerified: true, month: 9, game: "acr",
        title: "클레이 카츠마렉, 직장을 그만두다",
        brief: "정신과 의사의 노트에 따르면 2007년 클레이는 갑자기 자신감을 되찾고 직장을 그만두었으며, 새 직장의 훈련 덕에 나았다고 믿었다.",
        summary: "어쌔신 크리드: 레벨레이션의 '잃어버린 기록'에 나오는 정신과 의사의 노트에서 언급된다. 노트에 이름은 적혀 있지 않지만, 이 환자는 정황상 [[subject-16|클레이 카츠마렉]]이다. 2007년 8월 환자는 예기치 않게 행동 양식이 완전히 바뀌어 자기 확신과 자신감을 보였고, 의사는 새로운 지원 방식이 생겼는지, 무언가를 숨기는지 의심했다. 9월에 환자는 '개인적인 이유'로 직장을 그만두고 놀라운 진전을 보였다. 2008년 3월에는 스스로 치료되었다고 믿으며 새로운 직장에서 받은 훈련이 핵심이라고 주장했지만, 업무의 세부 내용은 공개하기를 꺼렸다.",
        links: ["assassins"],
        sources: at(ACR_P31, [175, 230])
      },
      {
        id: "ev-leila-death", year: 2007, yearVerified: true, month: 9, game: "ac1",
        title: "레일라 마리노의 죽음",
        summary: "어쌔신 크리드 1편의 이메일에서 언급된다. [[abstergo|앱스테르고]]의 전 직원 [[leila-marino|레일라 마리노]]는 2007년 9월에 죽었다. 사고였다고 알려졌지만 검시관 기록은 봉인되어 있다.",
        links: ["lucy-stillman"],
        sources: [...at(AC1_MB3B, 2780, 2835, 2865, 2925, 2940, 2970), ...at(AC1_MS, [1748, 1890])]
      },
      {
        id: "ev-ac2-orsi-threat", year: 1488, yearVerified: true, month: 7, day: 7, dateGuess: true, game: "ac2",
        title: "오르시 형제의 협박",
        brief: "[[orsi|오르시 형제]]가 [[caterina|카테리나]]의 아이들을 붙잡고 [[girolamo-riario|리아리오]]의 지도와 선악과를 내놓으라고 협박한다. 카테리나는 [[ezio|에지오]]에게 아이들을 구해 달라고 한다.",
        summary: "요새 밖에서 [[orsi|오르시 형제]]가 [[caterina|카테리나]]를 부르며, 그녀의 딸을 붙잡고 있다고 협박한다. [[ezio|에지오]]를 보자 이건 생각지도 못했다며 놀라고, 자신들을 체코와 '대령'이라 소개한다. 아이들을 돌려주는 대가로 [[girolamo-riario|리아리오]]의 지도와 [[temple-treasure|선악과]]를 내놓으라고 하고, 그렇지 않으면 아이들의 목을 베겠다고 위협한다. 카테리나는 아무것도 못 준다며 애는 더 낳으면 된다고 맞받아치고, 오르시 형제는 마음이 바뀌면 한 시간 안에 도시 바깥 마을로 오라고 한다. 카테리나는 누구도 희생시키지 않겠다며 에지오에게 아이들을 데려와 달라고 하고, 선악과는 요새에 안전하게 두자고 한다.",
        links: [],
        sources: at(AC2_P26, [6, 100])
      },
      {
        id: "ev-ac2-forli-children", year: 1488, yearVerified: true, month: 7, day: 7, dateGuess: true, game: "ac2",
        title: "카테리나의 아이들과 루도비코 오르시",
        summary: "[[ezio|에지오]]는 도시 바깥 마을을 뒤져 [[caterina|카테리나]]의 딸 [[bianca-sforza|비앙카]]를 구한다. 비앙카는 고맙다면서도 동생 [[octaviano|옥타비아노]]가 등대에 갇혀 있다고 알린다. 등대 위에서 [[orsi|루도비코 오르시]]가 아이를 밀어 버리겠다며 카테리나에게 선악과와 지도를 가져오라고 외친다. 에지오는 등대를 올라가 그를 쓰러뜨리고 옥타비아노를 구한다. 그는 푼돈에 목숨을 내놓은 게 아니라, 주군께서 자신 덕분에 소중한 걸 얻으신다고 말하며 숨진다.",
        links: ["rodrigo-borgia"],
        sources: at(AC2_P26, [160, 685])
      },
      {
        id: "ev-ac2-checco", year: 1488, yearVerified: true, month: 7, day: 9, dateGuess: true, game: "ac2",
        title: "체코 오르시 암살",
        brief: "그 사이 체코 [[orsi|오르시]]가 선악과를 빼앗아 달아나고, [[ezio|에지오]]는 그를 처치한다. 그러나 [[savonarola|검은 옷의 인물]]이 나타나 에지오를 쓰러뜨리고 선악과를 가져간다.",
        summary: "아이들을 데리고 돌아온 [[ezio|에지오]]에게 [[caterina|카테리나]]와 [[machiavelli|마키아벨리]]는 모두 방심하게 만들려는 함정이었다고 알린다. 에지오가 떠난 직후 다시 공격해 와 [[orsi|체코 오르시]]가 선악과를 가져갔고, 산으로 숨어 버렸다는 것이다. 에지오는 그를 쫓아가 쓰러뜨린다. 에지오가 그 정도의 물건이라면 오래 잡고 있지 못할 거라고 하자, 체코는 시간이 지나 보면 알게 될 거라고 답한다. 에지오는 \"덧없는 것들을 향한 탐욕의 끝이여, 편히 잠들거라\"라고 말한다. 그 순간 [[savonarola|검은 옷을 입은 인물]]이 나타나 에지오를 쓰러뜨리고 [[temple-treasure|선악과]]를 가져간다.",
        links: [],
        sources: at(AC2_P26, [685, 870])
      },
      {
        id: "ev-ac2-riario-map", year: 1488, yearVerified: true, month: 7, day: 9, dateGuess: true, game: "ac2",
        title: "리아리오의 지도",
        brief: "깨어난 [[ezio|에지오]]에게 [[caterina|카테리나]]는 [[vault|지하금고]]로 가는 데 꼭 필요한 [[girolamo-riario|리아리오]]의 지도를 건네고, 검은 옷의 수도사들이 있는 수도원부터 가 보라고 한다.",
        summary: "깨어난 [[ezio|에지오]]에게 [[caterina|카테리나]]는 경비병이 언덕 위 체코 [[orsi|오르시]]의 시체 옆에 쓰러진 그를 발견했다고 말한다. 에지오는 [[savonarola|또 다른 사람]]이 있었고 그가 선악과를 가져갔다고 한다. 카테리나는 [[machiavelli|니콜로]]가 말했던 지도를 건네며, 전 남편이 역사 자료의 일부분이 있는 모든 위치를 알아냈다고 자신에 차 있었다고 한다. 선악과는 찾아낼 수 있겠지만 [[vault|지하금고]]에는 이것 없이 갈 수 없다는 것이다. 그녀는 근처 습지대의 수도원 수도사들이 검은 옷을 입고 다닌다며 그곳부터 가 보라고 한다.",
        links: ["codex", "temple-treasure"],
        sources: at(AC2_P26, [863, 935])
      },
      {
        id: "ev-ac2-savonarola-trail", year: 1488, yearVerified: true, month: 7, day: 9, dateGuess: true, game: "ac2",
        title: "손가락이 없는 수도사",
        summary: "[[ezio|에지오]]는 습지대 수도원에서 손가락이 하나 없는 검은 옷의 수도사를 찾아 묻고 다닌다. 한 수도사는 에지오를 스테파노 형제를 죽인 자라며 겁을 내고, 에지오는 다른 이의 목숨을 앗아 간 자들만 처치할 뿐이라고 답한다. 수도사는 손가락이 하나 없다면 프라 [[savonarola|사보나롤라]]처럼 말이냐며, 한때 자신들과 함께 있었지만 오래전 암자로 가서 쉬라고 권했다고 한다. [[florence|피렌체]]의 산토 스피리토에서 공부했으니 아마 거기로 돌아갔을 거라고 알려 준다.",
        links: ["stefano-da-bagnone"],
        sources: at(AC2_P26, [985, 1310])
      },
      {
        id: "ev-ac2-florence-1497", year: 1497, yearVerified: true, month: 2, day: 7, dateGuess: true, game: "ac2",
        title: "사보나롤라의 피렌체",
        brief: "1497년 [[florence|피렌체]]로 돌아온 [[ezio|에지오]]에게 [[machiavelli|마키아벨리]]는 [[savonarola|사보나롤라]]가 선악과로 도시의 지도층을 사로잡아 피렌체를 장악했다고 알린다.",
        summary: "시퀀스 13 시작 화면에 '[[florence|피렌체 공화국]] 1497년'이 나온다. 피렌체 거리에서는 암살자가 돌아와 독재자의 사슬에서 벗어나게 해 주면 좋겠다는 말과, 그건 동화 속 이야기일 뿐이라는 말이 오간다. [[machiavelli|마키아벨리]]는 마침 잘 돌아왔다며, 그 유물의 도움을 받은 게 틀림없다고 한다. 불과 몇 주 만에 모두가 욕하던 [[savonarola|사보나롤라]]가 하루아침에 모두가 숭배하는 사람이 되었다는 것이다. 그는 도시 전체가 아니라 영향력과 권력을 가진 지도층을 [[temple-treasure|선악과]]로 사로잡았고, 그 지도층이 사람들을 압박하고 있다. 거리에는 보르지아의 문장을 단 병사들의 시체가 있어, 스페인 놈도 자기 병사들을 피렌체로 보내고 있었다.",
        links: ["rodrigo-borgia", "ezio"],
        sources: at(AC2_P27, [110, 118], [124, 215])
      },
      {
        id: "ev-ac2-instigators-plan", year: 1497, yearVerified: true, game: "ac2",
        title: "선동자들을 처치하라",
        summary: "[[machiavelli|마키아벨리]]와 [[ezio|에지오]]는 직접 공격하기에는 너무 위험하다고 본다. 시의 지도층을 빼면 사람들은 아직 제정신이고, 힘과 두려움 때문에 [[savonarola|사보나롤라]]를 따르고 있을 뿐이다. 에지오는 지도자들의 입을 막고 분열을 조장하면 사보나롤라가 신경을 쓰게 될 것이고, 그때가 공격할 기회라고 한다. 마키아벨리는 그사이 [[la-volpe|라 볼페]]와 [[paola|파올라]]를 만나 시민운동을 조직하겠다고 한다. 화면 목표는 아홉 명의 선동자를 처치하는 것이다.",
        links: [],
        sources: at(AC2_P27, [297, 335], [440, 460])
      },
      {
        id: "ev-ac2-instigator-merchant", year: 1497, yearVerified: true, game: "ac2",
        title: "다리를 막은 선동자",
        summary: "다리를 막은 선동자는 참선지자인 [[savonarola|사보나롤라]]에게 충성을 맹세하기 전까지 아무도 못 지나간다고 외친다. 그는 메디치 가문은 자기 혼자 살겠다고 내뺐다며, 사보나롤라께서 유혹도 더러움도 없는, 모두가 평등한 도시를 주실 것이라고 한다. [[ezio|에지오]]에게 쓰러진 그는 재와 부로는 채워지지 않는 게 있어 더 많이 손에 넣고 싶었다고 털어놓고, 에지오는 \"빈손으로 오셨으니 빈손으로 보내드리지\"라고 말한다.",
        links: ["lorenzo-medici", "florence"],
        sources: at(AC2_P27, [476, 560], [600, 625])
      },
      {
        id: "ev-ac2-bonfire", year: 1497, yearVerified: true, game: "ac2",
        title: "허영의 불꽃",
        summary: "[[florence|피렌체]] 곳곳에서 사람들이 물건을 불에 던진다. 한 선동자는 붓과 펜, 찰흙 같은 것들은 악마의 잔재라며 불에 던져 버리라고 외친다. 다른 선동자는 자신도 처음 화가가 됐을 때 주님께 헌신하려 했지만, 자기 작품이 사람들을 오히려 더 악하게 만들었다며 이제 그것들을 바로잡을 기회가 왔다고 말한다. [[ezio|에지오]]에게 쓰러진 그는 정신이 돌아온 듯 내가 대체 뭘 한 거냐며, 자신에게 가졌던 의문을 틈타 놈이 자신을 사로잡았다고 사과한다.",
        links: ["savonarola", "temple-treasure"],
        sources: at(AC2_P27, [800, 970])
      },
      {
        id: "ev-ac2-instigator-preacher", year: 1497, yearVerified: true, game: "ac2",
        title: "종말을 외치는 설교자",
        summary: "광장에서 한 설교자가 [[florence|피렌체]] 시민들에게 마지막 날이 다가오고 있으니 회개하라고 외친다. 온 사방에 다툼과 배고픔, 전염병 같은 종말의 징후가 나타나고 있으며, 자신도 [[savonarola|사보나롤라]]가 나타나기 전에는 불신에 차 있었지만 그분을 통해 진리를 보았다고 한다. [[ezio|에지오]]에게 쓰러진 그는 자신은 이미 진리를 믿는다며, 자신이 말한 것은 모두 진실이라고 말한다. 화면에 '3/9 명의 선동자 처치'가 표시된다.",
        links: [],
        sources: at(AC2_P27, [1135, 1300], [1355, 1364])
      },
      {
        id: "ev-ac2-instigator-docks", year: 1497, yearVerified: true, game: "ac2",
        title: "항구의 선동자",
        brief: "[[ezio|에지오]]는 항구에서 [[savonarola|사보나롤라]]를 따르며 사람들을 굶기던 선동자를 처치한다. 쓰러진 그는 정신이 돌아온 듯 자신이 무슨 짓을 했느냐고 묻는다.",
        summary: "항구에서 수레를 지키게 하는 선동자는 배를 굶겨도 얼마나 버티는지 보겠다며, 먹고 싶다면 [[savonarola|사보나롤라]]의 뜻에 따라야 한다고 외친다. 한때 메디치 가문을 소중한 고객으로 여겼지만, 선지자가 눈을 뜨게 해 준 뒤로 경제 논리의 더러움을 보게 되었다고 한다. 사보나롤라가 하나의 핏줄로 이루어진 평등과 정의의 세상으로 이끌 거라는 것이다. [[ezio|에지오]]에게 쓰러진 그는 정신이 돌아온 듯 자신이 무슨 짓을 한 거냐고 묻는다. 헌신은 억지로 되는 게 아니라는 에지오에게 어느 정도의 강요는 필요하다고 하자, 에지오는 결코 억지로 되는 건 없다고 답한다.",
        links: ["lorenzo-medici", "florence"],
        sources: at(AC2_P28, [130, 420])
      },
      {
        id: "ev-ac2-instigator-hay", year: 1497, yearVerified: true, game: "ac2",
        title: "건초를 지키는 선동자",
        summary: "논밭을 지키게 하는 선동자는 가장 중요한 자원이 없으면 결국 무릎을 꿇게 될 거라며, 이미 여러 명이 굶주림과 추위를 못 이겨 넘어왔다고 한다. 건초는 말의 먹이이자 수레를 끌어 물건을 다른 도시로 나르게 하고, 소와 양에게도 꼭 필요하다며, 이 건초가 적에게 넘어가서는 안 된다고 경비병들에게 이른다. [[ezio|에지오]]에게 쓰러진 그는 너무 오랜 시간 무식하고 저급한 사람이라는 조롱거리가 되었고, 그저 존경을 받고 싶었다고 털어놓는다.",
        links: ["savonarola", "florence"],
        sources: at(AC2_P28, [576, 1215])
      },
      {
        id: "ev-ac2-instigator-noble", year: 1497, yearVerified: true, game: "ac2",
        title: "계획을 지키려는 선동자",
        summary: "한 선동자는 [[florence|피렌체]]가 미쳐 버렸다며, 이곳을 고치는 것이 자기 의무라고 외친다. 미치광이를 따르라고 강요해서냐는 [[ezio|에지오]]에게 힘 있는 자들에게 대항하는 건 현명하지 않다고 하자, 에지오는 권력은 돌고 도는 법이라고 답한다. 그는 [[savonarola|사보나롤라]]에게 반역죄를 알려야 한다며 경비병을 부르지만 에지오에게 쓰러진다. 죽어 가며 그가 이상한 물건으로 자신에게 마법을 걸었을 거라고 하자, 에지오는 그렇게 되도록 놔둔 것은 자신이었을 거라고 말한다.",
        links: ["temple-treasure"],
        sources: at(AC2_P28, [1292, 1360])
      },
      {
        id: "ev-ac2-instigator-fighter", year: 1497, yearVerified: true, game: "ac2",
        title: "싸움꾼 선동자",
        summary: "또 다른 도전자가 나섰다며 반기는 선동자는, [[savonarola|사보나롤라]]께서 교리를 반대하는 자들이 있다고 해서 나름대로 준비를 했다고 한다. 며칠 전에는 서른 명이 넘는 부하를 쓰러뜨린 자도 결국 지쳐 뻗었다며 [[ezio|에지오]]와 맞붙는다. 에지오에게 쓰러진 그는 이것이 정말 교만하고 잔인한 자신의 모습이었냐고 묻고, 에지오는 사보나롤라가 그를 사주한 것뿐이라고 답한다. 그는 권력의 달콤함에 중독된 것은 아닐까, 조금 더 지혜롭지 못했던 게 후회된다고 말한다.",
        links: ["florence"],
        sources: at(AC2_P28, [1546, 1790])
      },
      {
        id: "ev-ac2-instigator-priest", year: 1497, yearVerified: true, game: "ac2",
        title: "라틴어로 기도하는 선동자",
        summary: "라틴어 기도문을 외며 돌아다니는 선동자를 [[ezio|에지오]]가 쓰러뜨린다. 그는 주의 말씀을 나누는 사람인 줄 알았는데 자신의 양 떼를 늑대의 굴로 인도했다며, 그저 자신의 어리석은 믿음 때문이었다고 후회한다.",
        links: ["savonarola", "florence"],
        sources: at(AC2_P29, [113, 380])
      },
      {
        id: "ev-ac2-instigator-preacher2", year: 1497, yearVerified: true, game: "ac2",
        title: "돌을 던지라는 선동자",
        summary: "한 선동자는 군중에게 [[florence|피렌체]]를 오래전에 떠난 메디치 가문을 감싸고 돌을 던지든지, 아니면 [[savonarola|사보나롤라]]를 받아들이라고 외친다. 사보나롤라가 오기 전 사람들은 정욕과 탐욕, 교만 속에 허덕였고, 그 때문에 하늘의 징벌을 받았다고 한다. [[ezio|에지오]]는 그를 처치한다.",
        links: ["lorenzo-medici"],
        sources: at(AC2_P29, [454, 760])
      },
      {
        id: "ev-ac2-instigator-doctor", year: 1497, yearVerified: true, game: "ac2",
        title: "치료자 선동자",
        summary: "마지막 선동자는 의사로, 같은 말로 군중을 몰아세우다 [[ezio|에지오]]에게 쓰러진다. 치료자의 피를 흘리게 하다니라고 하자, 에지오는 독재자의 피를 흘리게 한 것이라고 답한다. 그는 생명을 다루는 기술을 배운 뒤로 자신이 정신이 나갔던 모양이라고 말한다. 화면에 '9/9 명의 선동자 처치'가 표시된다.",
        links: ["savonarola", "florence"],
        sources: at(AC2_P29, [720, 780], [930, 940])
      },
      {
        id: "ev-ac2-savonarola-fall", year: 1498, month: 4, day: 8, game: "ac2",
        title: "사보나롤라의 몰락",
        summary: "선동자들이 모두 사라지자 시민들이 [[savonarola|사보나롤라]]의 수도원 앞으로 몰려든다. 동료들은 [[ezio|에지오]]에게 잘했다며 이제 잘 봐 두라고 한다. 사보나롤라는 집을 치우고 기도하며 회개하라고 하지 않았냐며 내 말에 복종하라고 외치지만, 성난 시민들에게 끌려 나간다. 그 소란 속에 [[temple-treasure|선악과]]가 사라지고, 에지오는 멀리 가지 못했을 거라는 말에 선악과를 되찾으러 쫓아간다.",
        links: ["florence"],
        sources: at(AC2_P29, [934, 1100])
      },
      {
        id: "ev-acb-cristina-death", year: 1498, yearVerified: true, game: "acb",
        title: "크리스티나의 죽음",
        brief: "1498년 [[savonarola|사보나롤라]]의 부하들에게 쫓기던 [[cristina|크리스티나]]가 치명상을 입는다. 그녀는 [[ezio|에지오]]의 품에서 펜던트를 보이며 숨을 거둔다.",
        summary: "어쌔신 크리드: 브라더후드의 크리스티나 기억이다. 화면에 '[[florence|피렌체]] 1498년'이 나온다. [[ezio|에지오]]는 [[savonarola|사보나롤라]]의 부하들이 와서 모든 것을 부숴 버렸다는 [[manfredo|맨프레도]]에게서 [[cristina|크리스티나]]가 도망쳤고 놈들이 그녀를 뒤쫓고 있다는 말을 듣는다. 사보나롤라의 부하들은 크리스티나를 매춘부라 부르며 화려한 집과 비싼 옷이 주님께 죄라고 몰아세운다. 에지오는 그들을 처치하지만 크리스티나는 이미 치명상을 입었다. 의사에게 데려가겠다는 에지오에게 크리스티나는 자신은 항상 그와 함께였다며 펜던트를 꺼내 보이고, 딱 한 번만 더 기회가 있었더라면 하고 숨을 거둔다. 에지오는 편히 잠들라고 한다.",
        links: [],
        sources: at(ACB_P34, [1465, 1651])
      },
      {
        id: "ev-ac2-savonarola-death", year: 1498, month: 5, day: 23, game: "ac2",
        title: "사보나롤라의 최후",
        brief: "화형대에서 불타는 [[savonarola|사보나롤라]]를 [[ezio|에지오]]가 직접 보내 준다. 그리고 군중에게 누구도 따를 필요 없이 스스로의 길을 찾으라고 연설한다.",
        summary: "광장에서 [[savonarola|사보나롤라]]가 화형대에 묶여 불타는 가운데, 그를 따르던 자는 주께서 이교도들을 불의 심판으로 벌하실 것이라고 외친다. 사보나롤라는 주께 자비를 구하고, [[ezio|에지오]]는 그 누구도 그런 고통 속에 죽어야 할 이유는 없다며 화형대로 다가간다. 사보나롤라는 이 날이 올 줄 알았다며 자비를 베풀어 달라고 하고, 에지오는 \"어서 가라. 너의 그 신 앞에서 심판을 받을 것이니. 편히 쉬게 하소서\"라며 그를 보낸다. 이어 에지오는 군중 앞에서 딱 22년 전 바로 이 자리에서 가족들이 죽는 것을 봐야 했다며, 사보나롤라도 메디치도 아닌 스스로의 길을 찾아야 한다고, 누구도 따라갈 필요가 없다고 연설한다.",
        links: ["auditore-family", "giovanni-auditore", "florence"],
        sources: at(AC2_P29, [1254, 1463])
      },
      {
        id: "ev-bunker-double", year: 1945, yearVerified: true, game: "ac2",
        title: "벙커의 대역",
        brief: "열일곱 번째 문양의 [[abstergo|앱스테르고]] 문서. 1945년 H가 베를린 벙커에서 대역을 죽이고 [[temple-treasure|에덴의 조각]]을 들고 사라졌다는 내용으로, H는 히틀러로 추정된다.",
        summary: "어쌔신 크리드 II의 열일곱 번째 [[glyphs|문양]]에서 언급된다. [[abstergo|앱스테르고]] 코퍼레이션 문서에 따르면 1945년 전쟁이 끝난 뒤, H는 베를린의 벙커 안에서 자신의 대역을 죽이고 [[temple-treasure|에덴의 조각]]을 가지고 C와 접선 장소에서 만나기로 되어 있었지만, 사흘이 지나도 나타나지 않았다. 함께 나오는 문장과 암호문은 위쪽에서 출구를 감시하던 이들이 그를 덮쳤고, 대역은 벙커 안에서 살해당했다고 말한다. H는 상황상 아돌프 히틀러로 추정되며, C가 누구인지는 확실하지 않다.",
        links: ["templars", "assassins"],
        sources: at(AC2_P30, [1428, 1560])
      },
      {
        id: "ev-fake-bones", year: 1997, yearVerified: true, game: "ac2",
        title: "인공 뼈로 꾸민 연결고리",
        summary: "어쌔신 크리드 II의 스무 번째 [[glyphs|문양]]에서 언급된다. 1997년 [[abstergo|앱스테르고]] 코퍼레이션 편지에 따르면, 원시인과 현대 인류 사이에 빠진 연결고리가 더 이상 안전하지 않다는 경고가 커지자, 그들이 진실을 알게 하지 않으려고 이디오피아의 팀 화이트 원정지 근처에 인공 뼈를 묻어 진화 단계의 연결고리를 꾸미기로 한다. 편지는 '인류의 탄생 말입니다. 진실은 저를 신물나게 만듭니다'로 끝난다.",
        links: ["templars"],
        sources: at(AC2_P31, [818, 845])
      },
      {
        id: "ev-ac2-vault-in-rome", year: 1499, yearVerified: true, month: 12, dateGuess: true, game: "ac2",
        title: "지하금고는 로마에",
        brief: "역사 자료를 모두 모아 맞추자 세계 지도가 드러나고, [[ezio|에지오]]는 [[vault|지하금고]]가 [[rome|로마]]에 있으며 선악과와 교황의 지팡이가 두 열쇠라는 걸 깨닫는다.",
        summary: "[[codex|역사 자료]]를 모두 모은 [[ezio|에지오]]는 [[mario-auditore|마리오]]에게 아버지가 오래전 시작한 일을 마무리할 때가 됐다고 한다. 서재 벽의 문서들을 맞추자 세계 지도가 드러나고, 지도에는 지금 알려지지 않은 땅들까지 그려져 있다. 에지오는 [[vault|지하금고]]가 [[rome|로마]]에 있다고 깨닫고, 스페인 놈이 교황 자리를 노린 이유가 그것이었다고 한다. 역사 자료는 늘 두 개의 열쇠, 곧 두 개의 [[temple-treasure|에덴의 조각]]이 있어야 금고를 열 수 있다고 했는데, 하나는 선악과이고 다른 하나는 교황의 지팡이였다. 에지오는 로마로 가서 당장 지하금고를 찾겠다고 하고, 마리오는 소란을 피워 에지오가 편하게 움직일 수 있게 돕겠다고 한다.",
        links: ["rodrigo-borgia", "giovanni-auditore"],
        sources: at(AC2_P32, [229, 430])
      },
      {
        id: "ev-ac2-vatican-infiltration", year: 1499, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "바티칸 잠입",
        summary: "[[mario-auditore|마리오]]와 용병들이 [[rome|로마]]에서 소란을 일으키는 사이, [[ezio|에지오]]는 바티칸으로 숨어든다. 경비병들이 성문을 닫고 침입자를 막으라고 외치지만, 에지오는 경비를 뚫고 미사가 열리고 있는 시스티나 예배당까지 들어간다.",
        links: ["rodrigo-borgia"],
        sources: at(AC2_P32, [471, 830], [1500, 1570])
      },
      {
        id: "ev-ac2-sistine-fight", year: 1499, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "시스티나 예배당의 결투",
        brief: "시스티나 예배당에서 [[ezio|에지오]]는 교황의 지팡이를 쓰는 [[rodrigo-borgia|로드리고]]와 맞서, 선악과로 그를 꺾고 지팡이를 빼앗는다.",
        summary: "[[ezio|에지오]]는 미사를 집전하던 [[rodrigo-borgia|로드리고]]를 덮치지만, 로드리고가 먼저 에지오를 찌르고 \"편히 잠들어라, 개자식아\"라고 말한다. 쓰러진 줄 알았던 에지오가 다시 일어나자, 로드리고는 [[temple-treasure|교황의 지팡이]]를 휘두르며 네 아비를 쏙 빼닮았다고, 네 아비를 직접 만나게 해 주겠다고 한다. 에지오는 [[temple-treasure|선악과]]를 써서 맞서고, 마침내 로드리고를 꺾고 지팡이를 빼앗는다. 에지오가 다 끝났다며 순순히 항복하라고 하자, 로드리고는 네가 내 입장이었다면 그렇게 쉽게 포기할 수 있겠냐고 맞받는다.",
        links: ["giovanni-auditore"],
        sources: at(AC2_P32, [1570, 1720])
      },
      {
        id: "ev-ac2-vault-door", year: 1499, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "지하금고 앞의 결투",
        brief: "[[vault|지하금고]] 앞에서 [[ezio|에지오]]는 맨손으로 [[rodrigo-borgia|로드리고]]를 쓰러뜨리지만, 그를 죽여도 가족이 돌아오지 않는다며 목숨을 거두지 않는다.",
        summary: "[[ezio|에지오]]는 [[vault|지하금고]] 입구에서 문을 열려고 애쓰는 [[rodrigo-borgia|로드리고]]를 따라잡는다. 에지오는 속임수도 유물도 무기도 쓰지 말자며 맨손으로 맞선다. 싸우는 동안 로드리고는 금고 안에 신이 있다며, 구원에는 관심이 없고 그 힘을 차지하고 싶을 뿐이라고 말한다. 지팡이와 선악과는 신을 쓰러뜨리려고 만들어진 것이라고 하고, 자신이 교황이 된 것도 금고에 접근할 핑계와 권력을 얻기 위해서였다며 책에 쓰인 말은 구닥다리라고 한다. 에지오는 로드리고를 쓰러뜨리지만, 그를 죽인다고 가족이 돌아오는 것도 아니라며 \"나는 이걸로 끝났다\"고 하고 목숨을 거두지 않는다. 쓰러진 로드리고를 두고 에지오는 \"아무 것도 진실이 아니며, 모든 것이 허용된다. 편히 잠들어라\"라고 말한다.",
        links: ["temple-treasure", "auditore-family"],
        sources: at(AC2_P32, [1829, 2005])
      },
      {
        id: "ev-ac2-minerva", year: 1499, yearVerified: true, month: 12, day: 28, dateGuess: true, game: "ac2",
        title: "미네르바의 메시지",
        brief: "[[ezio|에지오]]가 [[vault|지하금고]]를 열자 [[minerva|미네르바]]가 나타나, 먼저 온 자들이 재앙으로 몰락한 이야기와 다른 신전들을 찾으라는 경고를 전한다. 마지막에 그녀가 '[[desmond|데스몬드]]'를 부르자 에지오와 데스몬드 모두 놀란다.",
        summary: "[[ezio|에지오]]가 지팡이와 선악과로 [[vault|지하금고]]를 열자, 빛으로 된 여인이 나타나 \"선지자여, 이렇게 만나는군요\"라고 맞이한다. 그녀는 자신이 죽었을 때는 [[minerva|미네르바]]라고 불렸고, 그 전에는 메르바와 메라였다고 한다. 다른 이들도 마찬가지로 [[juno|주노]]와 유니, [[jupiter|주피터]]와 티니아로 불렸다고 한다. 그녀는 자신들이 신이 아니라 먼저 왔던 자들일 뿐이라고 하고, 에지오에게 말하는 것이 아니라 에지오를 통해 대화하려는 것이라며, 에지오는 그와 자신들을 잇는 고리에 불과하다고 한다. 그녀에 따르면 자신들에게도 육신과 온전한 거처가 있었지만, 그들이 만든 인류가 그들을 배반했다. 땅의 일에 신경 쓰느라 하늘의 일을 돌보지 못해, 늦게 하늘에 집중했을 때는 이미 모든 것이 재만 남기고 타 버린 뒤였다. 그래도 그들은 살아남을 수 있는 모습으로 인간을 만들었고, 희생과 힘과 은혜로 세상에 다시 생명이 태어나게 했으며, 이런 비극이 반복되지 않도록 노력했다. 하지만 그들은 이제 죽어 가고, 진실은 신화와 전설로 바뀌었다. 그녀는 다른 신전들을 찾으라고 한다. 전쟁을 피하는 지혜를 가졌던 자들이 불로부터 세상을 지키려고 준비해 둔 곳으로, 그곳을 찾아 그들의 수고를 지켜 내면 이 세상도 지켜 낼 수 있다는 것이다. 서둘러야 하며 십자가의 공격에 대비하라고 경고한 뒤, \"나머지는 당신에게 맡기도록 하죠, 데스몬드\"라고 말하고 사라진다. 에지오는 데스몬드가 누구냐며 물어볼 게 많다고 외친다. 이 모든 것을 [[animus|애니머스]]로 지켜본 [[desmond|데스몬드]]는 \"이건 또 뭐야, 젠장\"이라고 내뱉는다.",
        links: ["temple-treasure"],
        sources: at(AC2_P32, [2040, 2325])
      },
      {
        id: "ev-acb-leave-vault", year: 1499, yearVerified: true, month: 12, day: 28, game: "acb",
        title: "지하금고를 나서다",
        brief: "1499년 12월, [[minerva|미네르바]]가 사라진 [[vault|지하금고]]를 빠져나온 [[ezio|에지오]]를 [[mario-auditore|마리오]]가 맞이하며 서둘러 바티칸을 떠나자고 한다.",
        summary: "어쌔신 크리드: 브라더후드는 [[minerva|미네르바]]가 사라진 직후의 [[vault|지하금고]]에서 시작하고, 화면에 '바티칸 1499년 12월'이 나온다. 금고를 빠져나온 [[ezio|에지오]]에게 [[mario-auditore|마리오]]가 위에서 \"인간의 손에 있는 것보다 땅속에 있는 것이 훨씬 낫지\"라고 말한다. 마리오는 군대를 상대로 에지오 한 명만 보내 많이 걱정했다며 서둘러 올라오라고 한다. 에지오가 자신이 본 것을 믿지 못할 거라고 하자, 마리오는 그 이야기를 들을 수 있게 꼭 살아남으라고 하고, 오늘 밤 [[rodrigo-borgia|보르지아]]는 목숨을 잃은 수많은 사람 때문에 슬퍼하게 될 거라고 말한다.",
        links: [],
        sources: at(ACB_P1, [420, 436], [540, 560], [600, 620])
      },
      {
        id: "ev-acb-sistine-escape", year: 1499, yearVerified: true, month: 12, day: 28, game: "acb",
        title: "시스티나 예배당 탈출",
        summary: "[[ezio|에지오]]와 [[mario-auditore|마리오]]는 사제들이 모인 시스티나 예배당을 지나 빠져나간다. 사제들은 암살자가 신성한 장소를 모독하고 있다며 신께서 죄의 대가를 내리실 거라고 외친다. 마리오가 [[rodrigo-borgia|로드리고]]가 이렇게 만들었냐고 묻자, 에지오는 그가 복부에 칼을 찔렀지만 갑옷이 막아 줬다고 답한다. 둘은 경비병들과 싸우며 지붕으로 올라가고, 에지오가 노인치고는 제법이라고 하자 마리오도 너도 제법이라고 받아친다.",
        links: [],
        sources: at(ACB_P1, [630, 720])
      },
      {
        id: "ev-acb-apple-to-mario", year: 1499, yearVerified: true, month: 12, day: 28, game: "acb",
        title: "선악과를 마리오에게",
        summary: "바티칸을 빠져나와 [[rome|로마]]의 지붕 위에 선 [[ezio|에지오]]가 빛나는 [[temple-treasure|선악과]]를 들고 있자, [[mario-auditore|마리오]]는 이 결정은 에지오 스스로 내려야 하니 어서 결정하라고 한다. 그리고 자신에게 달라며, 나중에 다시 기회가 있을 거라고 한다. 에지오는 선악과를 마리오에게 건네고, 두 사람은 지붕에서 뛰어내린다.",
        links: [],
        sources: at(ACB_P1, [875, 905])
      },
      {
        id: "ev-acb-claudia-born", year: 1461, yearVerified: true, month: 1, day: 2, game: "acb",
        title: "클라우디아 아디토레 출생",
        summary: "어쌔신 크리드: 브라더후드의 데이터베이스 카드에서 언급된다. [[giovanni-auditore|지오반니]]와 [[maria-auditore|마리아 아디토레]]의 셋째 아이이자 장녀인 [[claudia|클라우디아]]는 1461년에 태어났다.",
        links: ["auditore-family"],
        sources: at(ACB_P2, [150, 156])
      },
      {
        id: "ev-acb-caterina-born", year: 1463, yearVerified: true, game: "acb",
        title: "카테리나 스포르차 출생",
        summary: "어쌔신 크리드: 브라더후드의 데이터베이스 카드에서 언급된다. [[caterina|카테리나 스포르차]]는 1463년에 태어나 밀라노의 궁에서 자랐고, 군주였던 아버지에게서 전쟁의 기술을 배웠다.",
        links: [],
        sources: at(ACB_P2, [1020, 1025])
      },
      {
        id: "ev-acb-caterina-betrothal", year: 1473, yearVerified: true, game: "acb",
        title: "카테리나와 지롤라모 리아리오의 약혼",
        summary: "어쌔신 크리드: 브라더후드의 데이터베이스 카드에서 언급된다. 10살이 되던 1473년, [[caterina|카테리나]]는 교황의 조카 [[girolamo-riario|지롤라모 리아리오]]와 약혼하고, 14살이 되던 해에 결혼한다.",
        links: [],
        sources: at(ACB_P2, [1022, 1026])
      },
      {
        id: "ev-acb-caterina-forli", year: 1484, yearVerified: true, game: "acb",
        title: "카테리나, 포를리로 옮기다",
        summary: "어쌔신 크리드: 브라더후드의 데이터베이스 카드에서 언급된다. 1484년 [[caterina|카테리나]]는 가족과 함께 [[forli|포를리]]로 이사한다. 그전에 교황이 죽고 [[rome|로마]]가 약탈자들의 손에 넘어갔을 때, 임신 7개월의 몸으로 말을 타고 [[castel-sant-angelo|산탄젤로 성]]으로 피신해 바티칸을 지켜 냈다.",
        links: [],
        sources: at(ACB_P2, [1026, 1029])
      },
      {
        id: "ev-acb-girolamo-killed", year: 1488, yearVerified: true, month: 4, day: 14, game: "acb",
        title: "지롤라모 리아리오 피살",
        summary: "어쌔신 크리드: 브라더후드의 데이터베이스 카드에서 언급된다. 남편에게 원한을 품은 누군가의 사주로 [[orsi|오르시 형제]]가 1488년 [[caterina|카테리나]]의 남편 [[girolamo-riario|지롤라모 리아리오]]를 청부살인한다. 그 뒤 카테리나는 [[forli|포를리]]와 이몰라의 최고 권력자가 된다.",
        links: [],
        sources: at(ACB_P2, [1028, 1030])
      },
      {
        id: "ev-acb-cesare-forli", year: 1499, yearVerified: true, month: 12, dateGuess: true, game: "acb",
        title: "체자레의 포를리 정복전",
        summary: "어쌔신 크리드: 브라더후드의 데이터베이스 카드에서 언급된다. 1499년, [[cesare-borgia|체자레]]가 [[forli|포를리]]를 교황령으로 복속시키려고 정복전을 일으킨다.",
        links: ["caterina"],
        sources: at(ACB_P2, [1029, 1030])
      },
      {
        id: "ev-acb-monteriggioni-return", year: 1500, yearVerified: true, month: 1, day: 1, dateGuess: true, game: "acb",
        title: "몬테리지오니로 돌아오다",
        brief: "[[ezio|에지오]]와 [[mario-auditore|마리오]]는 [[monteriggioni|몬테리지오니]]로 돌아온다. 에지오는 [[minerva|미네르바]]가 다가올 재앙에 대해 말했다고 전하고, [[caterina|카테리나 스포르차]]가 그를 맞으러 와 있다.",
        summary: "바티칸을 빠져나온 [[ezio|에지오]]와 [[mario-auditore|마리오]]는 말을 타고 [[monteriggioni|몬테리지오니]]로 돌아온다. 에지오는 [[minerva|미네르바]]가 태양에 대해, 오래전에 일어났던 재앙과 곧 닥쳐올 또 다른 재앙에 대해 말했다고 전한다. 마리오는 먼 미래의 일이니 걱정할 필요가 없겠다고 하고, 에지오는 아무래도 자신들의 임무는 끝난 것 같다고 말한다. 마을에 들어서자 대포가 그들을 맞고, 마리오는 에지오가 떠나 있는 동안 무기를 새로 들였다고 사과한다. [[claudia|클라우디아]]는 오빠의 귀환을 축하하러 [[forli|포를리]] 백작 부인 [[caterina|카테리나 스포르차]]가 와 있다고 알린다. 에지오는 오늘 밤 모두를 삼촌의 서재에 모아 달라며 그곳에서 설명하겠다고 한다.",
        links: [],
        sources: at(ACB_P2, [13, 145])
      },
      {
        id: "ev-acb-study-meeting", year: 1500, yearVerified: true, month: 1, day: 1, dateGuess: true, game: "acb",
        title: "서재의 모임",
        brief: "[[ezio|에지오]]는 서재에서 가족과 동료들에게 [[vault|지하금고]]와 [[minerva|미네르바]]의 이야기를 들려준다. [[rodrigo-borgia|로드리고]]를 살려 두었다는 말에 [[machiavelli|마키아벨리]]는 화를 내며 [[rome|로마]]로 떠난다.",
        summary: "마리오의 서재에서 [[caterina|카테리나]]는 교황의 군대가 다시 [[forli|포를리]]로 진군하고 있다며 [[ezio|에지오]]의 용병들에게 도움을 청하고, 에지오는 나중에 이야기하자고 한다. 에지오는 [[machiavelli|마키아벨리]], [[mario-auditore|마리오]], [[claudia|클라우디아]], [[maria-auditore|어머니]]에게 바티칸에 들어가 지팡이를 쓴 [[rodrigo-borgia|로드리고]]를 물리치고, 지팡이와 선악과를 결합해 [[vault|지하금고]]에 들어갔으며, [[minerva|미네르바]]가 인류의 끔찍한 비극과 인류를 도울 잃어버린 신전들에 대해 말한 뒤 [[desmond|데스몬드]]를 부르고 사라졌다고 이야기한다. 지하금고가 두려워하던 무기의 창고가 아니었다는 데 모두 안도하지만, 에지오가 로드리고를 죽이지 않았다고 하자 마키아벨리는 놈을 죽였어야 했다며 우리는 화를 당하게 될 거라고 하고, 당장 [[rome|로마]]로 떠나겠다고 한다. 마리오는 왜 살려 두었는지 모르겠지만 에지오의 판단을 믿는다고 말한다.",
        links: [],
        sources: at(ACB_P2, [842, 995])
      },
      {
        id: "ev-acb-monteriggioni-siege", year: 1500, yearVerified: true, month: 1, day: 2, dateGuess: true, game: "acb",
        title: "몬테리지오니 습격",
        brief: "보르지아 군대가 한밤중에 [[monteriggioni|몬테리지오니]]를 습격한다. [[cesare-borgia|체자레 보르지아]]는 선악과를 빼앗고 붙잡은 [[mario-auditore|마리오]]를 쏘아 죽이며, [[ezio|에지오]]도 총에 맞는다.",
        summary: "그날 밤 [[caterina|카테리나]]와 함께 보낸 [[ezio|에지오]]는 새벽에 대포 소리를 듣는다. 보르지아의 군대가 한밤중에 동쪽에서 집결해 [[monteriggioni|몬테리지오니]]를 공격한 것이다. 카테리나는 자기 병사들로 적을 포위하겠다고 하고, [[mario-auditore|마리오]]는 정면 공격을 지휘하며 에지오에게 누벽 위의 대포로 마을 사람들이 빠져나갈 때까지 적을 막으라고 한다. 선악과는 마리오가 안전하게 보관하고 있다. 에지오는 대포를 쏘며 적을 막고 마을 사람들은 대부분 대피하지만, 적들이 정문을 뚫는다. 갑옷을 입은 [[cesare-borgia|체자레 보르지아]]가 선악과를 손에 든 채 붙잡힌 마리오와 함께 나타나, 교황이 에지오와 [[assassins|암살단]]에 대해 알려 주었다고 하고 [[leonardo|레오나르도]]가 만들어 준 총으로 마리오를 쏜다. 그는 너무 많은 피가 뿌려졌으니 이제는 청소할 순서라며, 이건 우리 가문이 보내는 초대장이라고 말한다. 에지오도 총에 맞아 다친다.",
        links: ["temple-treasure", "rodrigo-borgia"],
        sources: at(ACB_P2, [1077, 1145], [1153, 1222], [1550, 1625])
      },
      {
        id: "ev-acb-monteriggioni-fall", year: 1500, yearVerified: true, month: 1, day: 2, dateGuess: true, game: "acb",
        title: "몬테리지오니를 떠나다",
        summary: "다친 [[ezio|에지오]]는 병사들과 함께 빌라로 물러나 [[sanctuary|성소]] 안의 통로를 지난다. 통로는 북쪽 성벽 밖으로 이어져 있다. 밖에서 만난 [[claudia|클라우디아]]가 [[mario-auditore|마리오 삼촌]]은 어디 있냐고 묻자, 에지오는 삼촌이 돌아가셨다며 어머니를 [[florence|피렌체]]로 모시라고 한다. 에지오는 [[rome|로마]]로 가겠다며 말을 타고, [[maria-auditore|어머니]]는 적들을 물리치되 우리 [[assassins|암살단]]이 누구를 위해 싸우는지 잊지 말라고 당부한다.",
        links: ["monteriggioni"],
        sources: at(ACB_P2, [1620, 1913])
      },
      {
        id: "ev-acb-rome-arrival", year: 1500, yearVerified: true, month: 1, game: "acb",
        title: "로마에 도착하다",
        summary: "다친 [[ezio|에지오]]는 낯선 방에서 깨어난다. 그를 돌본 사람은 어떤 사람이 에지오를 이곳에 두고 갔다며, 마우솔레오 디 아우구스토 앞에서 [[machiavelli|마키아벨리]]라는 사람을 찾으라는 말만 남겼다고 한다. 화면에 '[[rome|로마]] 1500년 1월'이 나온다. 에지오는 로마가 보르지아가 권력을 잡고 남은 잔재 같다는 말을 듣고, 다친 팔을 치료하러 의사를 찾아간다. 의사는 에지오 정도 나이라면 약으로 이런 상처를 낫게 하기 어렵다며 통증을 덜어 줄 약을 건넨다.",
        links: ["rodrigo-borgia"],
        sources: at(ACB_P4, [15, 200])
      },
      {
        id: "ev-acb-livia", year: 1500, yearVerified: true, month: 1, game: "acb",
        title: "교수대의 리비아",
        summary: "농부 하나가 체포에 저항한다는 말을 들은 [[ezio|에지오]]는 교수대 앞에서 한 남자를 만난다. 그의 아내 리비아는 한 돼지에게 욕보임을 당한 뒤 목이 매달렸고, 그녀가 자라는 걸 지켜본 사람들이 그 모습을 보며 환호했다고 한다. 에지오는 자신도 그 밧줄과 배신에 가족을 잃었다고 하고, 남자가 밧줄을 잘라 그녀를 끌어내리는 동안 언덕 위의 집에서 지켜보던 집행자를 처리한다.",
        links: ["rome"],
        sources: at(ACB_P4, [488, 610])
      },
      {
        id: "ev-acb-machiavelli-rome", year: 1500, yearVerified: true, month: 1, game: "acb",
        title: "로마의 마키아벨리",
        brief: "[[rome|로마]]에서 [[machiavelli|마키아벨리]]는 모두 [[ezio|에지오]]가 죽은 줄 안다며, 빌라 공격을 이끈 교황군 수장 [[cesare-borgia|체자레]]가 이탈리아 전체를 노린다고 알려 준다.",
        summary: "마우솔레오 디 아우구스토 앞에서 [[machiavelli|마키아벨리]]는 빌라 공격 소식이 도시 전체에 퍼져 모두 [[ezio|에지오]]가 죽은 줄 알았다며, 보르지아 가문이 그가 살아남았다는 걸 알아서는 안 된다고 한다. 에지오가 [[florence|피렌체]]로 돌아가지 않겠다며 보르지아 가문과 그들을 섬기는 [[templars|템플 기사단]]에 맞서 일어날 때까지 평화는 없다고 하자, 마키아벨리는 [[rodrigo-borgia|로드리고]] 주위에는 뱀 같은 자들이 가득하고 딸 [[lucrezia-borgia|루크레치아]]조차 뛰어난 무기로 만들어 버렸지만, 빌라 공격을 이끈 남자에 비하면 약과라고 한다. 그 남자는 야망이 넘치고 무자비하며 권력을 위해 형제까지 죽였고, 강력한 오르시니와 콜로나 가문이 그의 발아래 굴복했으며 프랑스 왕도 그의 편이다. 그 이름은 교황군의 수장 [[cesare-borgia|체자레]]이며, 체자레가 이탈리아 전체를 노리고 있다고 한다. 체자레의 로마냐 정복이 성공을 거두고 보르지아 가문의 권력이 커지면서, 그들은 도시에서 원하는 곳을 자기 소유로 만들었다.",
        links: ["rome"],
        sources: at(ACB_P4, [792, 1110])
      },
      {
        id: "ev-acb-borgia-rome", year: 1500, yearVerified: true, month: 1, game: "acb",
        title: "보르지아의 중심에서",
        summary: "[[machiavelli|마키아벨리]]는 [[rodrigo-borgia|로드리고 보르지아]]의 죽음으로는 아무것도 해결되지 않을 거라며, [[rome|로마]]는 보르지아와 [[templars|템플 기사단]]의 중심이라 한 명을 죽인다고 변하는 건 없다고 한다. [[ezio|에지오]]는 인간에 대한 믿음이 [[assassins|암살단]] 형제들의 마음속에 숨 쉬고 있다고 반박한다. 이때 누군가 돈을 훔쳐 달아나자, 마키아벨리는 저자가 에지오의 일원 중 하나일지도 모른다며 그가 훔쳐 간 걸 찾아오라고 하고, 자신은 캄피돌리오에서 만날 사람이 있다며 그곳에서 기다리겠다고 한다.",
        links: [],
        sources: at(ACB_P4, [1527, 1650])
      },
      {
        id: "ev-acb-vatican-seal", year: 1500, month: 1, game: "acb",
        title: "바티칸의 공식 서신",
        brief: "[[machiavelli|마키아벨리]]는 작은 승리가 쌓이면 [[cesare-borgia|체자레]]가 눈치챌 거라고 걱정한다. 바티칸 서신을 훔치려던 남자가 붙잡히자 [[ezio|에지오]]에게 그를 쫓게 한다.",
        summary: "돈을 되찾아 온 [[ezio|에지오]]에게 [[machiavelli|마키아벨리]]는 작은 승리도 쌓이면 커진다면서도, 그러다 보면 [[cesare-borgia|체자레]]가 다시 자신들을 주목하게 될 거라고 한다. 그의 정보원 비니치오가 편지를 가로챘어야 하는데 보이지 않는다. 마키아벨리는 교황이 통치자인 척하며 교활하게 돈벌이를 이어 가고 사람들을 속이고 있다고 하고, 그래도 도시 안에 협력자들이 있다는 게 좋은 소식이라고 말한다. 그때 경비병들이 바티칸의 공식 서신을 훔치려 했다며 한 남자를 붙잡는다. 남자는 누구를 위해 그랬냐는 물음에 그런 사람은 없다고 답하고, 마키아벨리는 에지오에게 저자를 잡으라며 목욕탕에서 만나자고 한다.",
        links: ["rodrigo-borgia", "rome"],
        sources: at(ACB_P5, [248, 440])
      },
      {
        id: "ev-abstergo-founded", year: 1937, yearVerified: true, game: "acb",
        title: "앱스테르고 설립",
        summary: "어쌔신 크리드: 브라더후드의 세 번째 클러스터에서 언급된다. 1944년 7월 22일 [[abstergo|앱스테르고]] 인더스트리 연설문에 따르면, 그들은 1937년 한 가지 목적을 가지고 이 회사를 설립했다. 그보다 앞선 1910년에 창립주가 계획을 세웠다고도 한다.",
        links: ["templars"],
        sources: [...at(ACB_P5, [1660, 1680]), ...at(AC4_P2, [275, 285])]
      },
      {
        id: "ev-villa-built", year: 1290, yearVerified: true, game: "acb",
        title: "빌라 아디토레 건립",
        summary: "어쌔신 크리드: 브라더후드의 현대 [[monteriggioni|몬테리지오니]] 안내판에서 언급된다. [[villa-auditore|빌라 아디토레]]는 1290년에 지어졌다.",
        links: ["auditore-family"],
        sources: at(ACB_P6, [383, 390])
      },
      {
        id: "ev-acb-romulus-ambush", year: 1500, month: 1, game: "acb",
        title: "로물루스 추종자들의 습격",
        summary: "[[ezio|에지오]]는 트라얀의 목욕탕 근처에 있는 [[machiavelli|마키아벨리]]에게 편지를 전하러 가다가 늑대 가죽을 두른 [[followers-of-romulus|로물루스의 추종자]] 무리에게 습격을 받는다. 에지오는 습격자 13명을 모두 쓰러뜨리고, 이 살인자들이 어디서 왔는지 궁금해하며 놈들의 본거지가 근처 건물 안에 있을 거라고 짐작한다.",
        links: ["rome"],
        sources: at(ACB_P7, [138, 290])
      },
      {
        id: "ev-acb-cipher-letter", year: 1500, month: 1, game: "acb",
        title: "암호로 된 편지",
        brief: "[[machiavelli|마키아벨리]]는 [[ezio|에지오]]를 습격한 이교도 무리가 [[followers-of-romulus|로물루스의 추종자]]이며 보르지아가 뒤에 있을 거라고 한다. 되찾은 편지는 암호표 없이는 읽을 수 없다.",
        summary: "[[machiavelli|마키아벨리]]는 [[ezio|에지오]]를 습격한 자들이 [[followers-of-romulus|로물루스의 추종자]]라고 알려 준다. 이 이교도 무리가 한 달째 도시에서 횡포를 일삼고 있고, 그들 때문에 사람들이 교황의 군대에 지원하고 있다. 마키아벨리는 분명히 [[rodrigo-borgia|보르지아]]가 이들을 지원하고 있을 텐데 증거가 부족해서 그 편지가 중요하다고 한다. 에지오가 해독을 바라며 편지를 건네지만, 편지는 암호표로 쓰여 있어 암호표가 없으면 읽을 수 없다. 에지오는 논리만으로는 전쟁에서 이길 수 없다며 도시 안의 협력자에게 데려다 달라고 하고, 마키아벨리는 그를 데리고 간다.",
        links: ["rome"],
        sources: at(ACB_P7, [1559, 1606])
      },
      {
        id: "ev-acb-fabio-orsini", year: 1500, month: 1, game: "acb",
        title: "파비오 오르시니와 티베르 섬의 창고",
        brief: "[[machiavelli|마키아벨리]]의 안내로 [[ezio|에지오]]는 [[fabio-orsini|파비오 오르시니]]를 만나 [[tiber-island|티베르 섬]]의 창고를 은신처로 빌린다.",
        summary: "[[machiavelli|마키아벨리]]는 최근 경비를 피하려고 터널로 다니기 시작했지만 도시 쪽 출입구가 대부분 파괴되었다고 하며, 터널을 쓰면 적의 저항 없이 목적지까지 빠르게 갈 수 있다고 알려 준다. 두 사람은 [[fabio-orsini|파비오 오르시니]]를 만난다. 파비오는 마키아벨리에게 인사한 뒤, 사촌 [[bartolomeo|바르톨로메오]]에게서 [[ezio|에지오]]의 이야기를 많이 들었다며 자신을 소개한다. 에지오는 바르톨로메오를 훌륭한 전사라고 한다. 파비오는 이들에게 [[tiber-island|티베르 섬]]의 빈 창고를 빌려주었고, 토스카나의 훨씬 좋은 숙소에 익숙했을 거라는 파비오의 말에 에지오는 이 정도면 완벽하다고 답한다. 파비오는 로마냐로 떠날 준비를 하겠다며 지금은 [[cesare-borgia|체자레]]가 자신들을 통제하고 있지만 곧 자유를 찾게 될 거라고 말한다.",
        links: ["rome"],
        sources: at(ACB_P7, [1662, 1675], [1724, 1758])
      },
      {
        id: "ev-acb-allies-in-rome", year: 1500, month: 1, game: "acb",
        title: "로마의 협력자들",
        brief: "[[ezio|에지오]]는 보르지아가 선악과와 [[caterina|카테리나 스포르차]]를 가져갔다고 알리지만, [[machiavelli|마키아벨리]]는 [[rome|로마]]에 기댈 동료가 거의 없다고 한다. 에지오는 먼저 친구를 사귀기로 한다.",
        summary: "[[machiavelli|마키아벨리]]가 이제 [[rodrigo-borgia|보르지아]]를 공격할 계획을 세우자고 하자, [[ezio|에지오]]는 그런 공격에 나설 준비가 된 것 같으냐고 되묻는다. 에지오는 보르지아가 [[caterina|카테리나 스포르차]]를 어디로 데려갔는지 아느냐고 묻고, 놀란 마키아벨리에게 보르지아가 [[temple-treasure|선악과]]를 가져간 것도 모르느냐고 한다. 이를 몰랐던 마키아벨리는 어떻게 선악과를 빼앗길 수 있느냐고 한다. 에지오는 적이 무엇을 하는지도 모르는 셈이라며, 적어도 자신들 편에 설 지하 조직이 있느냐고 묻는다. 마키아벨리에 따르면 거의 없다. 용병들은 [[cesare-borgia|체자레]]의 프랑스 동맹군을 상대로 열세인 전투에 발이 묶여 있고, 추기경이나 지체 높은 [[rome|로마]] 사람들이 자주 찾는 매음굴의 매춘부들은 같은 편이지만 그곳의 마담은 게을러서 부탁을 들어주기보다 파티에나 쫓아다닐 것이다. 도둑 길드도 있지만 이유는 모르게 이야기를 나누려 하지 않는다. 어떻게 하려느냐는 마키아벨리의 물음에 에지오는 친구를 좀 사귀어야겠다고 답한다.",
        links: [],
        sources: at(ACB_P7, [1759, 1815])
      },
      {
        id: "ev-acb-madam-solari", year: 1500, game: "acb",
        title: "솔라리 마담의 죽음",
        brief: "매음굴 [[rosa-in-fiore|피어나는 장미]]의 [[madam-solari|솔라리 마담]]이 노예상인들에게 납치된다. [[ezio|에지오]]가 몸값을 가져가지만 노예상인은 마담을 죽이고, 에지오는 그들을 처치한다.",
        summary: "[[ezio|에지오]]는 매음굴 [[rosa-in-fiore|피어나는 장미]]를 찾아가 주인을 불러 달라고 하지만, [[madam-solari|솔라리 마담]]은 자리에 없다. 그때 루치아가 달려와 어떤 남자들이 자신들을 배로 납치했다며, 자신은 풀려났지만 마담은 아직 붙잡혀 있다고 알린다. 납치한 자들은 [[tiber-island|티베르 섬]] 근처의 노예상인들로, 마담의 몸값을 요구하고 있다. 에지오는 몸값 2500플로린을 모아 부두의 노예상인을 찾아가지만, 노예상인은 [[cesare-borgia|체자레]]에게나 말해 보라며 거절하고 마담을 죽인다. 에지오는 노예상인 일당을 모두 처치한다.",
        links: ["rome"],
        sources: at(ACB_P8, [326, 716])
      },
      {
        id: "ev-acb-claudia-brothel", year: 1500, game: "acb",
        title: "클라우디아, 피어나는 장미를 맡다",
        brief: "[[rome|로마]]에 온 [[claudia|클라우디아]]가 [[rosa-in-fiore|피어나는 장미]]를 맡겠다고 나서고, [[ezio|에지오]]는 마지못해 허락한다. 매음굴은 로마에서 가장 인기 있는 곳이 되고, 클라우디아는 [[caterina|카테리나]]를 찾기 시작한다.",
        summary: "피어나는 장미로 돌아온 [[ezio|에지오]]는 그곳에서 [[maria-auditore|어머니]]와 [[claudia|클라우디아]]를 만난다. [[machiavelli|마키아벨리]]가 에지오가 여기 있을 거라고 알려 주었고, 두 사람은 [[florence|피렌체]]에 가지 않고 에지오를 돕겠다며 [[rome|로마]]로 왔다. 에지오가 [[madam-solari|솔라리 마담]]의 죽음을 알리자 매춘부들은 운영할 사람이 없으면 끝장이라며 걱정하고, 클라우디아는 [[mario-auditore|마리오]] 삼촌의 가게를 몇 년이나 운영했다며 자신이 맡겠다고 나선다. 에지오는 반대하지만 다른 방법이 있느냐는 어머니의 말에 결국 알아서 하라고 하고, 매음굴을 수리하고 매춘부들을 시켜 [[caterina|카테리나 스포르차]]를 찾아 달라고 한다. 수리를 마친 [[rosa-in-fiore|피어나는 장미]]는 로마에서 가장 인기 있는 매음굴이 되고, 클라우디아는 카테리나를 찾고 있다며 위치를 찾으면 [[tiber-island|티베르 섬]]으로 오기로 한다.",
        links: [],
        sources: at(ACB_P8, [803, 862], [941, 982])
      },
      {
        id: "ev-acb-alviano-barracks", year: 1500, game: "acb",
        title: "바르톨로메오의 막사",
        summary: "[[ezio|에지오]]는 [[alviano-barracks|알비아노 막사]]에서 [[bartolomeo|바르톨로메오]]를 만나고, 그의 아내 [[pantasilea|판타실레아]]를 소개받는다. 바르톨로메오는 프랑스와의 전투에서 부하들이 잘 버티고 있다고 하지만, 용병 한 명이 도움을 청하자 자리를 뜬다. 판타실레아는 에지오에게 막사가 [[rodrigo-borgia|보르지아]]와 프랑스 양쪽에서 공격받아 상황이 어려워지고 있지만, 보르지아 진영이 약해서 그들을 물리치면 프랑스 쪽으로 온 힘을 기울일 수 있다고 털어놓는다.",
        links: [],
        sources: at(ACB_P8, [1137, 1212])
      },
      {
        id: "ev-acb-battista-borgia", year: 1500, game: "acb",
        title: "바티스타 보르지아와 보르지아 탑",
        summary: "막사 마당에서 보르지아 경비병과 [[bartolomeo|바르톨로메오]]의 용병들이 싸우는 가운데, [[ezio|에지오]]를 본 보르지아 대장이 탑으로 달아난다. 에지오는 대장 [[battista-borgia|바티스타 보르지아]]를 쓰러뜨리고 보르지아 탑을 불태워 이 지역에서 보르지아의 영향력을 없앤다.",
        links: ["alviano-barracks", "rodrigo-borgia"],
        sources: at(ACB_P8, [1212, 1440])
      },
      {
        id: "ev-acb-barracks-renovation", year: 1500, game: "acb",
        title: "막사 보강과 전서구",
        brief: "보르지아 군을 몰아낸 [[bartolomeo|바르톨로메오]]의 막사가 보강되고 입대자가 늘어난다. [[pantasilea|판타실레아]]는 [[machiavelli|마키아벨리]]의 전서구로 템플 기사단원들의 이름이 들어온다고 알려 준다.",
        summary: "보르지아 군을 몰아낸 [[bartolomeo|바르톨로메오]]는 교황의 개들이 도망쳤으니 더 많은 부하를 전투에 투입할 수 있겠다며, 먼저 막사를 보강하고 싶다고 한다. [[ezio|에지오]]는 계획을 맡는 대신 바르톨로메오의 부하들을 시켜 [[cesare-borgia|체자레]]와 [[rodrigo-borgia|로드리고]]의 움직임을 감시하게 한다. 보강을 마친 [[alviano-barracks|알비아노 막사]]에는 날마다 사람들이 입대한다. [[pantasilea|판타실레아]]는 [[machiavelli|마키아벨리]]가 보내는 전서구 한 마리 한 마리에 [[rome|로마]]의 중요한 [[templars|템플 기사단]]원의 이름이 매달려 있다며, 그들을 제거하면 한 번의 전투보다 훨씬 큰 효과를 얻을 거라고 알려 준다. 에지오는 바르톨로메오에게 체자레와 로드리고에 대한 정보를 가지고 [[tiber-island|티베르 섬]]으로 오라고 전해 달라고 한다.",
        links: [],
        sources: at(ACB_P8, [1532, 1560], [1585, 1653])
      },
      {
        id: "ev-turing-call", year: 1954, yearVerified: true, month: 6, game: "acb",
        title: "앱스테르고 통화 기록: 튜링",
        brief: "네 번째 클러스터의 1954년 통화 기록. [[abstergo|앱스테르고]] 쪽 인물들이 진짜 기계를 만들려는 앨런 튜링을 오늘 처리해야 한다고 의논한다.",
        summary: "어쌔신 크리드: 브라더후드의 네 번째 클러스터에서 언급된다. 1954년 6월 [[abstergo|앱스테르고]] 통화 기록에서 N은 V에게 앨런 튜링을 오늘 끝내야 한다고 말한다. V가 이미 체포해 진정제를 맞게 하지 않았느냐고 하자, N은 튜링이 아직도 N.W.O.의 명령을 따르지 않고 언론용으로 꾸며내는 것이 아니라 정말로 기계를 만들려 한다며, 그가 성공하면 로봇 때문에 대량 해고가 일어날 거라고 한다. V는 케인스가 튜링을 믿었다고 하지만 결국 N에게 맡기고, N은 해리 덱스터 화이트가 소련에 경고하려 했을 때 처리한 식으로 하되 성경에서 뭔가 따와 시적으로 하라고 말한다.",
        links: ["templars"],
        sources: at(ACB_P8, [1975, 2025])
      },
      {
        id: "ev-acb-volpe-doubt", year: 1500, game: "acb",
        title: "라 볼페의 의심",
        brief: "[[la-volpe|라 볼페]]는 [[machiavelli|마키아벨리]]가 [[assassins|암살단]]을 배신했다며 협조를 거절한다. 두 사람은 마키아벨리가 보르지아 경비병과 만나는 장면을 지켜본다.",
        summary: "[[ezio|에지오]]가 찾아오자 [[la-volpe|라 볼페]]는 에지오가 자신의 첩자들을 동원하고 싶어 한다는 것을 알아채지만, [[machiavelli|마키아벨리]]를 돕는 일이라면 사양하겠다며 그가 [[assassins|암살단]]의 규율을 배반했다고 말한다. 증거를 묻는 에지오에게 라 볼페는 마키아벨리가 교황 진영의 대사였고 [[cesare-borgia|체자레]]의 개인 손님 자격으로 여행했으며, 빌라 공격 바로 전에 에지오를 버렸다고 한다. 에지오는 마키아벨리가 모두에게 사랑받는 사람은 아니지만 배신자가 아닌 암살단이라고 하지만, 라 볼페는 확신할 수 없다고 한다. 마침 마키아벨리가 트라스테베레 지구에서 누군가를 만나고 있다는 소식이 들어오고, 두 사람은 함께 가서 마키아벨리가 보르지아 경비병과 만나는 장면을 지켜본다.",
        links: ["rome"],
        sources: at(ACB_P10, [931, 1085])
      },
      {
        id: "ev-acb-claudio", year: 1500, game: "acb",
        title: "클라우디오 구출",
        brief: "도둑들과 경비병의 싸움에서 [[la-volpe|라 볼페]]의 아들 [[claudio|클라우디오]]가 다친다. [[ezio|에지오]]는 그를 군중 속에 숨겨 아버지에게 데려다준다.",
        summary: "[[machiavelli|마키아벨리]]가 떠난 뒤 도둑들이 경비병을 덮쳤다가 [[claudio|클라우디오]]가 다친다. 한 도둑이 [[la-volpe|라 볼페]]에게 자기 아들이 다쳤다고 외치고, 경비병들이 클라우디오를 쏘려 하자 라 볼페는 자신이 이쪽을 처리할 테니 [[ezio|에지오]]에게 다른 녀석들을 맡으라고 한다. 경비병들을 처치한 에지오는 겁에 질린 클라우디오에게 자신을 따라 하라며 군중 속에 섞여 경비를 피해 데려가고, 클라우디오는 부두에서 라 볼페와 함께 기다리던 아버지와 다시 만난다. 에지오는 그에게 한동안 눈에 띄지 않게 숨어 지내라고 한다.",
        links: ["rome"],
        sources: at(ACB_P10, [1085, 1290])
      },
      {
        id: "ev-acb-sleeping-fox", year: 1500, game: "acb",
        title: "잠자는 여우 여관",
        brief: "아들을 구해 준 [[ezio|에지오]]를 믿고 [[la-volpe|라 볼페]]는 [[machiavelli|마키아벨리]]도 믿어 보기로 한다. 도둑 길드의 본거지 '잠자는 여우 여관'이 문을 열고, 라 볼페는 선악과를 찾아 나선다.",
        summary: "경비들의 추적을 따돌린 [[ezio|에지오]]는 [[la-volpe|라 볼페]]에게 아까 그 장면을 보았지만 [[machiavelli|마키아벨리]]를 걱정할 필요는 없다며 자신이 보증한다고 말한다. [[claudio|클라우디오]]의 목숨을 구해 준 것에 고마워한 라 볼페는 에지오가 여전히 마키아벨리를 같은 편이라고 생각한다면 자신도 그를 믿어 보겠다고 한다. 도둑들이 수리하려던 낡은 건물은 보르지아가 알아차리지 못하도록 여관처럼 꾸미기로 하고, 수리를 마친 '잠자는 여우 여관'은 도둑 길드의 본거지가 된다. 에지오는 라 볼페의 첩자들에게 빼앗긴 [[temple-treasure|선악과]]를 찾아 달라고 부탁하고, 라 볼페는 벌써 도시를 뒤지고 있다며 무언가 발견하면 [[tiber-island|티베르 섬]]으로 가기로 한다.",
        links: ["rome"],
        sources: at(ACB_P10, [1395, 1525])
      },
      {
        id: "ev-acb-templar-agents", year: 1501, month: 6, game: "acb",
        title: "템플 기사단원들의 이름",
        brief: "[[machiavelli|마키아벨리]]는 [[cesare-borgia|체자레]]가 [[rome|로마]]를 탄압하려고 데려온 템플 기사단원들의 이름을 알려 준다. 은신처에는 [[claudia|클라우디아]], [[bartolomeo|바르톨로메오]], [[la-volpe|라 볼페]]가 함께 모인다.",
        summary: "[[ezio|에지오]]가 이야기를 청하자 [[machiavelli|마키아벨리]]는 정보원에게서 [[cesare-borgia|체자레]]가 [[rome|로마]]를 탄압하려고 데려온 [[templars|템플 기사단]]원 몇 명의 이름을 얻었다고 한다. 대략적인 위치는 알려 줄 수 있으니 근처에서 곤란해하는 시민을 찾으면 올바른 방향을 알려 줄 것이고, 접선책이 다른 단원들의 이름도 계속 찾아볼 거라고 한다. 에지오가 이 정보가 도시 경비병에게서 나온 것이냐고 묻자 마키아벨리는 어떻게 알았느냐고 되묻고, 에지오는 그냥 말해 본 것이라고 답한다. 마키아벨리는 [[claudia|클라우디아]], [[bartolomeo|바르톨로메오]], [[la-volpe|라 볼페]]가 안에서 기다리고 있다며 에지오가 어떻게 해냈는지 믿을 수가 없다고 하고, 에지오는 선행 덕이라고 답한다.",
        links: [],
        sources: at(ACB_P12, [67, 115])
      },
      {
        id: "ev-acb-allies-council", year: 1501, month: 6, game: "acb",
        title: "협력자들의 보고",
        brief: "동료들은 [[cesare-borgia|체자레]]가 [[castel-sant-angelo|산탄젤로 성]]에 있고, 선악과는 누군가에게 연구용으로 맡겨졌으며, [[caterina|카테리나]]가 카스텔로 감옥으로 옮겨진다고 보고한다. [[machiavelli|마키아벨리]]는 이번에는 반드시 보르지아를 죽이라고 한다.",
        summary: "[[ezio|에지오]]가 무엇을 알아냈느냐고 묻자, [[bartolomeo|바르톨로메오]]는 [[cesare-borgia|체자레]]가 교황과 함께 [[castel-sant-angelo|산탄젤로 성]]에 있다고 한다. [[la-volpe|라 볼페]]는 첩자들에 따르면 [[temple-treasure|선악과]]가 연구를 위해 비밀리에 누군가에게 맡겨졌으며 그자의 신원을 파악하고 있다고 하고, [[claudia|클라우디아]]는 [[caterina|카테리나]]가 다음 주에 카스텔로에 있는 감옥으로 옮겨질 거라고 한다. [[machiavelli|마키아벨리]]는 체자레와 [[rodrigo-borgia|로드리고]]가 사라지면 [[rome|로마]]가 빠르게 회복될 거라고 하지만, 에지오는 그들을 암살할 기회가 있을 때만 처리하겠다고 한다. 마키아벨리는 [[vault|지하금고]]에서의 실수를 반복하지 말고 이번에는 반드시 죽여야 한다고 하고, 바르톨로메오와 라 볼페도 지체해서는 안 된다며 이에 동의한다. 클라우디아가 그들이 [[mario-auditore|마리오]] 삼촌의 죽음에 대가를 치러야 한다고 하자, 에지오는 그들이 죽게 될 거라고 약속한다.",
        links: [],
        sources: at(ACB_P12, [116, 170])
      },
      {
        id: "ev-acb-caterina-paraded", year: 1501, month: 6, day: 30, game: "acb",
        title: "끌려온 카테리나",
        brief: "[[lucrezia-borgia|루크레치아]]가 붙잡은 [[caterina|카테리나 스포르차]]를 [[rome|로마]] 시민들 앞에 끌고 나온다. [[ezio|에지오]]는 그녀를 도우려 하지만, [[machiavelli|마키아벨리]]는 [[cesare-borgia|체자레]]와 [[rodrigo-borgia|로드리고]]부터 죽이라고 한다.",
        summary: "[[lucrezia-borgia|루크레치아 보르지아]]는 [[rome|로마]] 시민들 앞에서 '[[forli|포를리]]의 창녀' [[caterina|카테리나 스포르차]]가 마침내 자신의 발아래 끌려왔다고 외친다. 카테리나가 루크레치아보다 더 비열한 자는 없을 거라며 누가 이런 짓을 시켰느냐고, 오빠냐 아버지냐, 혹은 둘 다냐고 조롱하자, 루크레치아는 누구도 보르지아를 욕되게 할 수 없다며 보르지아에게 도전하는 자는 모두 똑같은 꼴을 당할 거라고 한다. 카테리나는 끌려가면서도 로마 시민들에게 힘을 내라며 자유를 맞이할 때가 올 거라고 외친다. 이를 지켜보던 [[ezio|에지오]]가 그들이 카테리나를 고문할 거라고 하자, [[machiavelli|마키아벨리]]는 에지오가 [[cesare-borgia|체자레]]와 [[rodrigo-borgia|로드리고]] 때문에 여기 온 것이라고 일깨운다. 에지오는 카테리나가 강력한 아군이니 약해졌을 때 도와주면 그 대가로 자신들을 도울 거라고 하고, 마키아벨리는 그렇겠지만 먼저 체자레와 로드리고를 죽이라고 한다.",
        links: ["castel-sant-angelo"],
        sources: at(ACB_P13, [290, 345])
      },
      {
        id: "ev-acb-cesare-castello", year: 1501, month: 6, day: 30, game: "acb",
        title: "카스텔로의 체자레",
        brief: "[[castel-sant-angelo|산탄젤로 성]]에 숨어든 [[ezio|에지오]]는 [[cesare-borgia|체자레]]가 교황 대신 자신에게 복종하라고 하는 것을 엿듣는다. 체자레는 [[lucrezia-borgia|루크레치아]]를 왕비로 삼겠다고 하고 우르비노로 떠난다.",
        summary: "[[castel-sant-angelo|산탄젤로 성]]에 숨어든 [[ezio|에지오]]는 [[cesare-borgia|체자레]]가 부하들에게 교황은 잊고 자신에게 복종하라며, [[rome|로마]]야말로 계획 전체를 떠받치는 기둥이라고 말하는 것을 엿듣는다. 바티칸은 어떻게 하느냐는 물음에 체자레는 지친 노인들의 모임이라며 지금은 장단을 맞춰 주되 곧 그들도 쓸모없어질 거라고 한다. 이어 체자레는 [[lucrezia-borgia|루크레치아]]를 만나 손님을 친절하게 대해 주었느냐고 묻고, 자신의 [[juan-borgia|물주]]가 요청한 자금에 대해 교황과 이야기해 보았느냐고 한다. 루크레치아는 교황이 카스텔로에 없으며 돌아오면 설득해야 할 거라고 하고, 요새 함께 보내는 시간이 너무 적어 외롭다고 털어놓는다. 체자레는 자신이 이탈리아의 왕좌를 차지하면 루크레치아가 왕비가 될 거라며, 없는 동안 얌전히 있으라고 한다. 곧 총사령관이 우르비노로 떠난다며 성문이 열리고, 에지오는 [[machiavelli|마키아벨리]]가 크게 실망하겠다고 중얼거린다.",
        links: ["rodrigo-borgia"],
        sources: at(ACB_P13, [640, 662], [841, 900], [977, 990])
      },
      {
        id: "ev-acb-lucrezia-torture", year: 1501, month: 6, day: 30, game: "acb",
        title: "감옥의 카테리나",
        brief: "카스텔로 감옥에서 [[lucrezia-borgia|루크레치아]]가 [[cesare-borgia|체자레]]와의 일을 캐물으며 [[caterina|카테리나]]를 때린다. [[ezio|에지오]]가 경비병들을 쓰러뜨리지만 열쇠는 루크레치아에게 있다.",
        summary: "[[lucrezia-borgia|루크레치아]]는 감옥 문을 열게 하고 [[caterina|카테리나]]에게 [[rome|로마]]까지 [[cesare-borgia|체자레]]의 개인 마차를 타고 왔느냐, 그가 나폴리에 대한 전술을 이야기했느냐고 따진다. 카테리나가 한심하다며 기억나지 않는다고 하자, 루크레치아는 쇠막대로 카테리나를 때린 뒤 문을 잠그고 열쇠를 가져간다. 카테리나는 경비병들을 꾀어 물주전자를 건네받고, 그사이 [[ezio|에지오]]가 다가와 경비병들을 쓰러뜨린다. 카테리나는 자신을 구하면 체자레의 분노를 살 뿐이라고 하지만, 에지오는 다행히 그가 여기 없다고 한다. 경비병이 열쇠를 루크레치아에게 주었고, 루크레치아의 방은 카스텔로 꼭대기에 있다.",
        links: ["castel-sant-angelo"],
        sources: at(ACB_P13, [1020, 1045], [1145, 1185])
      },
      {
        id: "ev-acb-lucrezia-hostage", year: 1501, month: 6, day: 30, game: "acb",
        title: "인질이 된 루크레치아",
        brief: "카스텔로 꼭대기에서 [[ezio|에지오]]는 [[caterina|카테리나]]를 풀어 주지 않는 [[lucrezia-borgia|루크레치아]]를 붙잡아 인질로 삼는다. 루크레치아는 파치 가문이 [[lorenzo-medici|로렌조]]에게 당한 일을 들먹이며 에지오를 비난한다.",
        summary: "카스텔로 꼭대기에서 [[ezio|에지오]]는 [[lucrezia-borgia|루크레치아]]가 [[pietro|한 남자]]와 밀회하는 것을 엿듣는다. 루크레치아는 [[cesare-borgia|체자레]]가 자신의 남편을 죽였고 늘 자신의 관심을 독차지하고 싶어 했지만 둘을 막지는 못할 거라고 한다. 남자가 리허설에 늦었다며 떠나자, 대화를 모두 들었다는 경비병에게 루크레치아는 체자레에게 전하라며 상황이 역전되면 기분이 어떨지 두고 보자고 한다. 에지오는 꽃잎을 떼며 '날 사랑해, 사랑하지 않아'를 되뇌는 루크레치아 앞에 나타나 [[caterina|카테리나]]를 풀어 주면 물러가겠다고 하지만, 루크레치아는 거절하고 경비병들을 부른다. 경비병들을 쓰러뜨린 에지오는 루크레치아를 붙잡아 감옥으로 끌고 간다. 루크레치아는 에지오의 사냥이 끝났을 때 파치 가문이 어떻게 되었는지 아느냐며, 그의 친구 [[lorenzo-medici|로렌초]]가 음모에 가담하지 않은 사람들까지 재산을 빼앗고 감방에 처넣었으며, 여자들은 결혼을 금지당하고 가족의 비문은 지워져 역사책에서도 사라졌다고 한다. 에지오는 사건을 일으키기만 하고 책임을 지지 않지만, 체자레는 자신이 시작한 일을 마무리 지어 이탈리아에 평화를 가져올 것이며 큰 목적을 가지고 살인을 한다고 말한다. 에지오는 무지한 자는 쉬운 표적이 되는 법이라고 답한다.",
        links: ["castel-sant-angelo"],
        sources: at(ACB_P13, [1218, 1265], [1266, 1515])
      },
      {
        id: "ev-acb-caterina-rescue", year: 1501, month: 6, day: 30, game: "acb",
        title: "카테리나 구출",
        brief: "[[caterina|카테리나]]는 [[lucrezia-borgia|루크레치아]]를 감방에 가두고 풀려난다. [[ezio|에지오]]는 걷지 못하는 그녀를 안고 카스텔로를 빠져나온다.",
        summary: "[[caterina|카테리나]]는 [[lucrezia-borgia|루크레치아]]에게서 열쇠를 꺼내 감옥 문을 열고, 루크레치아를 감방에 밀어 넣어 기절시킨다. 걸을 수 없는 카테리나를 안고 성을 빠져나가던 중, 카테리나는 [[forli|포를리]]를 빼앗긴 자신은 쓸모가 없는데 왜 구했느냐고 묻고, [[ezio|에지오]]는 그녀에게 가족이 있다고 답한다. 카테리나는 [[villa-auditore|빌라]]에서의 그날 밤에는 포를리를 지키기 위해 관계를 유지해야 했다고 털어놓고, 에지오는 정치일 뿐이니 설명할 필요 없다고 한다. 에지오가 [[cesare-borgia|체자레]]에게 해를 입지 않았느냐고 묻자, 카테리나는 자신의 이름에 아직 약간의 가치가 있는지 아무 일도 당하지 않았다고 답한다. 에지오는 카테리나를 건초 더미 위로 떨어뜨려 빠져나가고, 카테리나는 다시는 이런 짓을 하지 말라고 한다.",
        links: ["castel-sant-angelo"],
        sources: at(ACB_P13, [1637, 1660], [1693, 1760], [1795, 1820])
      },
      {
        id: "ev-acb-guardian-forli", year: 1501, month: 6, day: 30, game: "acb",
        title: "포를리의 수호자",
        summary: "말을 탄 [[ezio|에지오]]와 [[caterina|카테리나]]는 다리를 건너 달아난다. 에지오는 카테리나에게 [[tiber-island|티베르 섬]]으로 가서 [[machiavelli|마키아벨리]]를 찾으라고 하고, 누군가 남아 경비병을 유인해야 한다며 홀로 남는다. 카테리나는 무사히 돌아오지 않으면 스스로를 용서하지 못할 거라며 떠나고, 에지오는 쫓아온 경비병들과 싸운다. 그때 [[castel-sant-angelo|산탄젤로 성]] 쪽에서 연기가 솟고, 경비병들은 서둘러 카스텔로로 돌아간다.",
        links: [],
        sources: at(ACB_P13, [1964, 2015], [2105, 2135])
      },
      {
        id: "ev-acb-tiber-regroup", year: 1501, month: 6, day: 30, game: "acb",
        title: "티베르 섬의 재회",
        brief: "[[tiber-island|티베르 섬]]에서 [[ezio|에지오]]는 구출한 [[caterina|카테리나]]와 동료들을 만난다. [[cesare-borgia|체자레]]가 로마냐로 떠난 걸 알고, [[rome|로마]]에서 힘을 키우며 보르지아의 영향력을 줄여 나가기로 한다.",
        summary: "[[tiber-island|티베르 섬]]으로 돌아온 [[ezio|에지오]]는 치료를 받고 있는 [[caterina|카테리나]]를 만나고, 카테리나는 [[machiavelli|마키아벨리]]를 찾지 못했다고 한다. [[la-volpe|라 볼페]]는 자신이 백작 부인을 이곳으로 모셔 왔다고 하고, 뒤늦게 나타난 마키아벨리에게 어디 갔다 왔느냐고 묻는다. 마키아벨리는 에지오를 찾으러 다녀왔다며 [[cesare-borgia|체자레]]와 [[rodrigo-borgia|로드리고]]는 어떻게 되었느냐고 묻는다. 에지오는 체자레가 접근하기 전에 말을 달려 떠났고 로드리고는 아예 다른 곳에 있었다고 답한다. 마키아벨리가 로드리고는 보통 카스텔로에 있는데 이상하다고 하자, 라 볼페도 정말 이상하다고 한다. 에지오는 체자레가 우르비노로 떠났으니 병력을 늘려야 한다고 하고, 지금 당장 공격하는 줄 알았다는 마키아벨리에게 카테리나는 체자레가 로마냐에서 대군을 지휘하고 있어 접근할 수 없을 거라고 한다. 에지오는 [[rome|로마]]에서 싸우며 자신들의 힘을 재건하는 한편 보르지아의 영향력을 갉아먹겠다고 하고, 라 볼페에게 [[claudia|클라우디아]]와 [[bartolomeo|바르톨로메오]]를 데려와 달라고 한다.",
        links: [],
        sources: at(ACB_P15, [1066, 1132])
      },
      {
        id: "ev-acb-first-recruits", year: 1501, month: 6, day: 30, game: "acb",
        title: "첫 신참 모집",
        brief: "[[ezio|에지오]]는 보르지아에게 모든 것을 빼앗긴 시민들을 암살자로 키우기로 하고, 경비병에게 시달리던 시민을 구해 첫 신참으로 받아들인다.",
        summary: "[[ezio|에지오]]는 다리를 건너며 [[machiavelli|마키아벨리]]에게 보르지아 가문이 권력을 유지하려고 사람들에게서 모든 것을 앗아 가고 있다며, 그들을 자신들 편으로 만들겠다고 한다. 진심이냐는 마키아벨리에게 에지오는 전쟁에서 이기려면 충성스러운 병사가 필요하며, 나라의 적을 고용하면 보르지아가 무장을 해제시킨 사람들에게 무기를 쥐여 주는 셈이라고 한다. 마키아벨리는 첫 신참을 모집해 보라고 한다. 에지오는 보르지아 경비병에게 시달리던 시민과 함께 경비병들을 물리치고 '[[rome|로마]]의 해방이 시작되었다'고 말하고, 그 시민은 에지오의 대의가 곧 자신의 대의라며 목숨을 바쳐 섬기겠다고 한다.",
        links: ["rodrigo-borgia"],
        sources: at(ACB_P15, [1135, 1206])
      },
      {
        id: "ev-call-1992", year: 1992, yearVerified: true, game: "acb",
        title: "앱스테르고 통화 기록: 러시아의 석유 회사",
        brief: "여섯 번째 클러스터의 1992년 통화 기록. 러시아 석유 회사 인수를 위한 거래가 오가고, 통화를 마친 남자가 [[abstergo|앱스테르고]]에 보고한다.",
        summary: "어쌔신 크리드: 브라더후드의 여섯 번째 클러스터에서 언급된다. 1992년 [[abstergo|앱스테르고]] 통화 기록에서 브리티시 페트롤륨을 대신해 전화한 남자는 알파 뱅크에 시단코 오일 인수에 큰 관심이 있다고 하고, 알파 뱅크 측은 그러려면 먼저 자신들의 은행과 합병해야 한다고 한다. 알파 뱅크 측은 거래 가격이 낮은 데 놀라지 않았느냐며, 정부가 회사를 모조리 사들이는 데 필요한 돈을 세금으로 지원하고 있다고 말한다. 통화가 끝난 뒤 남자는 앱스테르고 인더스트리에 전화를 걸어 다음 주에 러시아로 가서 거래를 성사하기로 했다고 알린다.",
        links: ["templars"],
        sources: at(ACB_P15, [836, 892])
      },
      {
        id: "ev-acb-malfatto", year: 1502, game: "acb",
        title: "말파토",
        summary: "말파토가 티베르 근방에서 여자들을 사냥하고 있다. 핏자국을 따라간 [[ezio|에지오]]는 한 매춘부가 죽은 동료 미나 곁에서 '그 괴물, 말파토'의 짓이라며 그가 간 쪽을 가리키는 것을 본다. 매춘부들의 신호를 따라 말파토를 찾아낸 에지오는 짐승 같은 놈이라며, [[assassins|암살단]] 신참을 시켜 그를 처치한다.",
        links: ["rome"],
        sources: at(ACB_P16, [535, 679])
      },
      {
        id: "ev-acb-silvestro", year: 1502, game: "acb",
        title: "실베스트로와 납치된 사람들",
        summary: "부두에서 울고 있던 아이는 [[ezio|에지오]]에게 성에서 온 남자가 경비병들과 함께 와서 엄마를 끌고 갔다며 엄마를 데려와 달라고 한다. 에지오는 아이를 삼촌 집으로 보내고, 실베스트로를 몰래 따라가 잡혀 있는 사람들을 찾는다. 실베스트로는 한 여자에게 납치를 계속해야 한다고 하고, 여자가 아이들까지 납치하느냐고 하자 [[cesare-borgia|체자레]]가 권력을 확립하려면 사람들을 억눌러야 하며 두려움이 입을 다물게 한다고 말한다. 에지오는 [[assassins|암살단]] 신참들을 불러 실베스트로를 처치한다.",
        links: ["rome"],
        sources: at(ACB_P16, [690, 1060])
      },
      {
        id: "ev-acb-leonardo-rome", year: 1502, game: "acb",
        title: "로마의 레오나르도",
        brief: "보르지아에게 강제로 징집되었던 [[leonardo|레오나르도]]와 재회한다. 그는 자신이 만든 전투 기계를 감시하는 템플 기사단원들의 이름을 알려 주고, [[ezio|에지오]]에게 두 번째 숨겨진 칼날을 만들어 준다.",
        summary: "누군가 [[ezio|에지오]]를 부르고, 에지오는 [[leonardo|레오나르도]]와 다시 만난다. 레오나르도는 [[castel-sant-angelo|산탄젤로]]에 잠입한 게 에지오라는 걸 알고 있었다며 반가워하고, 보르지아가 자신을 강제로 징집했으며 말을 듣지 않았다면 죽였을 거라고 털어놓는다. 그는 보르지아 경비병을 위한 무기와 끔찍한 전투 기계를 만들었다며, 이를 감시하는 [[templars|템플 기사단]]원들의 이름을 에지오에게 건넨다. [[cesare-borgia|체자레]]가 이 발명품들을 자기 군대에 보급하려 하니 해체해야 한다는 것이다. 레오나르도는 보르지아가 [[temple-treasure|선악과]]를 가지고 있다며, 체자레가 작동법을 연구하라며 맡겼다가 [[rodrigo-borgia|로드리고]]가 빼앗아 가 지금은 어디 있는지 모른다고 한다. 에지오가 예전에 만들어 준 발명품들을 모두 잃어버렸다고 하자, 레오나르도는 설계는 잊지 않으니 다시 만드는 건 어렵지 않다며 재료비만 대 달라고 하고, 바티칸에서는 아주 조금밖에 받지 못한다고 한다. 두 사람은 만난 적이 없는 척하기로 하고, 레오나르도는 공방에서 [[hidden-blade|두 번째 숨겨진 칼날]]을 만들어 온다.",
        links: ["mario-auditore", "codex"],
        sources: at(ACB_P16, [1196, 1380])
      },
      {
        id: "ev-acb-machine-gun", year: 1502, game: "acb",
        title: "레오나르도의 기관총",
        brief: "[[ezio|에지오]]는 [[leonardo|레오나르도]]가 만든 전투 기계를 감시하던 감독관을 처치하고, 기관총 설계도를 불태운 뒤 기관총들을 부순다.",
        summary: "[[ezio|에지오]]는 [[leonardo|레오나르도]]가 넘겨준 이름을 따라 전투 기계를 감시하는 감독관을 처치하고, 그에게서 기계의 위치가 담긴 지도를 되찾는다. 지도를 따라간 곳에서는 경비병들이 무기를 잘 지키고 무슨 일이 생기면 안전한 곳으로 옮길 준비를 하라는 명령을 받고 있다. 에지오는 몸을 숨긴 채 기관총 설계도를 찾아 불태우고, 화약통을 터뜨려 기관총을 부순다. 경비병들이 말이 끄는 또 다른 기관총을 끌고 달아나자, 에지오는 말을 타고 쫓아가 수레를 빼앗고 뒤쫓는 기병들을 기관총으로 물리친다. 추격을 따돌린 에지오는 말을 풀어 올라탄 뒤 화약을 실은 수레를 쏘아 터뜨리며, 이런 물건은 없는 게 세상에 더 이로울 거라고 말한다.",
        links: ["rodrigo-borgia"],
        sources: at(ACB_P17, [362, 435], [435, 960])
      },
      {
        id: "ev-acb-the-plan", year: 1503, month: 1, monthTo: 8, game: "acb",
        title: "보르지아를 상대할 계획",
        brief: "[[ezio|에지오]]와 동료들은 [[cesare-borgia|체자레]]의 돈줄인 '[[juan-borgia|물주]]'와 프랑스군을 쳐서 그를 고립시키고, [[lucrezia-borgia|루크레치아]]의 연인 [[pietro|피에트로]]에게서 카스텔로의 열쇠를 얻기로 한다.",
        summary: "[[tiber-island|티베르 섬]]으로 돌아온 [[ezio|에지오]]에게 [[machiavelli|마키아벨리]]는 어디 다녀왔느냐고 묻고, 에지오는 누구나 자기만의 비밀이 있다고 답한다. 마키아벨리는 신참 암살자들과 전서구로 명령을 주고받을 수단을 마련해 두었다고 한다. [[la-volpe|라 볼페]]는 프랑스군이 공세를 두 배로 늘려 [[bartolomeo|바르톨로메오]]가 오지 못한다고 전한다. 마키아벨리가 보급을 끊거나 [[cesare-borgia|체자레]]의 추종자를 노리자고 하자, 에지오는 둘 다 공격해 그의 돈줄을 끊으면 체자레가 병권을 잃고 병사 없이 돌아오게 될 거라고 한다. 라 볼페는 아고스티노 치기가 교황의 대금업자지만 체자레는 '[[juan-borgia|물주]]'라고만 알려진 다른 사람과 거래한다고 하고, [[claudia|클라우디아]]는 물주에게 돈을 빌린 평의원 [[egidio-troche|에지디오 트로케]]가 올 때마다 불평한다고 알린다. 마키아벨리가 프랑스 군인들이 카스텔로로 들어가는 길을 지키고 있어 체자레가 성에 들어가면 접근할 수 없을 거라고 하자, 에지오는 프랑스 장군을 죽이면 바르톨로메오가 프랑스군을 몰아세워 다리에서 물러나게 할 수 있을 거라고 한다. [[caterina|카테리나]]가 프랑스군이 물러나도 교황 경비병이 내문을 지킬 거라고 하자, 라 볼페는 [[lucrezia-borgia|루크레치아]]가 요새 가까이하는 [[pietro|피에트로]]가 옆문 열쇠를 가지고 있다며 도둑들을 풀어 그의 위치를 알아봐 주겠다고 한다.",
        links: ["castel-sant-angelo"],
        sources: at(ACB_P17, [1085, 1172])
      },
      {
        id: "ev-acb-caterina-leaves", year: 1503, month: 1, monthTo: 8, game: "acb",
        title: "카테리나의 작별",
        summary: "회의가 끝난 뒤 말에 오른 [[caterina|카테리나]]는 [[forli|포를리]]가 없으면 자신은 아무 쓸모가 없다며, [[florence|피렌체]]로 가서 아이들과 함께 자신의 땅이 수복되기를 기다리겠다고 한다. 머물러 주기를 바라는 [[ezio|에지오]]에게 카테리나는 이제 그가 암살자들의 지도자라며 그들을 단결시켜 [[rome|로마]]를 되찾으라고 하고, '암살자들에게 승리를!'이라고 외치며 떠난다. 에지오도 같은 말로 답한다.",
        links: [],
        sources: at(ACB_P17, [1200, 1240])
      },
      {
        id: "ev-acb-egidio-rescue", year: 1503, month: 8, day: 1, game: "acb",
        title: "에지디오 트로케",
        brief: "[[ezio|에지오]]는 [[juan-borgia|물주]]에게 빚을 진 평의원 [[egidio-troche|에지디오 트로케]]를 경비병들에게서 구하고, 빚을 대신 갚아 주는 대가로 물주에게 가는 길을 알아낸다.",
        summary: "[[ezio|에지오]]가 회의에서 말한 평의원에 대해 묻자, [[claudia|클라우디아]]는 캄피돌리오에서 찾아보라고 하고, 에지오는 [[juan-borgia|물주]]를 죽이면 매춘부들이 그의 돈을 조직으로 가져와야 한다고 이른다. 캄피돌리오에서 에지오는 빚을 갚을 때가 됐다며 물주가 돈을 받아 오라 했다는 경비병들에게 시달리는 [[egidio-troche|에지디오 트로케]]를 구해 낸다. 에지오가 [[cesare-borgia|체자레]]에게 돈을 대는 물주를 찾고 있다며 돈을 대신 갚아 주겠다고 하자, 에지디오는 그를 안전한 곳으로 이끌며 사정을 털어놓는다. 교황의 궁무처장인 형 프란체스코가 체자레가 로마냐에서 꾸미는 계획을 이야기해 주었고, 에지디오는 [[venice|베네치아]] 대사에게 편지를 써서 경고했지만 그중 한 통을 체자레가 가로챈 모양이다. 체자레가 권력을 거머쥔 뒤로 평의회는 할 일이 없어 도박과 술, 여자에 빠졌으며, 예전에는 불법 학대나 아동 유기 같은 문제를 청원했지만 이제는 여자옷 소매 폭이나 정한다고 한다. 에지오는 그가 도박 빚을 갚으려고 거짓된 이유로 모금을 한다고 지적한다. 두 사람은 형 프란체스코의 집에 숨고, 에지디오는 물주에게 갈 때마다 세 장소 중 한 곳에 가면 물주의 사람들이 데리고 간다고 알려 준다. 에지오는 그가 빚진 돈을 모두 가져오겠다고 한다.",
        links: ["rosa-in-fiore", "rome"],
        sources: at(ACB_P18, [105, 135], [230, 757])
      },
      {
        id: "ev-acb-follow-money", year: 1503, month: 8, day: 1, game: "acb",
        title: "돈을 쫓아서",
        brief: "[[ezio|에지오]]는 [[egidio-troche|에지디오]]를 따라 [[pantheon|판테온]]으로 가서 [[juan-borgia|물주]]의 부하 [[luigi|루이지]]를 처치하고, 그로 변장해 돈을 물주의 파티장으로 옮긴다.",
        summary: "[[ezio|에지오]]는 [[egidio-troche|에지디오]]에게 돈을 건네며, [[rome|로마]]의 정치판을 지켜보다가 보르지아를 돕는 자들에 대해 알게 되면 [[rosa-in-fiore|피어나는 장미]]의 [[claudia|클라우디아]]에게 알려 달라는 조건을 건다. 에지디오는 형이 자신을 끔찍이 싫어할지는 몰라도 가족이라며 받아들이고, 에지오는 그의 뒤를 밟는다. 에지디오가 형 프란체스코의 소식을 묻자 [[juan-borgia|물주]]의 부하는 [[cesare-borgia|체자레]]가 그를 처리하고 있다고 답한다. 부하들은 에지디오를 [[pantheon|판테온]]으로 데려가고, [[luigi|루이지]]는 물주가 특별한 저녁을 준비했다며 자신이 돈을 전달하겠다고 돈을 받아 간다. 에지오는 판테온 지붕의 구멍으로 들어가 모든 고객의 돈을 세던 루이지가 평의원을 없애 버리러 가려는 순간 그를 처치하고, 그의 갑옷으로 갈아입는다. 루이지로 변장한 에지오는 에지디오를 죽이라는 경비병을 막아 그를 살려 보내고, 경비병들을 이끌고 돈을 물주의 파티로 옮긴다.",
        links: [],
        sources: at(ACB_P18, [757, 1324], [1324, 1870])
      },
      {
        id: "ev-acb-banker-party", year: 1503, month: 8, day: 1, game: "acb",
        title: "물주의 파티",
        brief: "[[luigi|루이지]]로 변장해 파티에 들어간 [[ezio|에지오]]의 정체가 들통나려 할 때, 매춘부들이 돈 상자를 빼돌린다. 물주의 정체는 [[juan-borgia|후안 보르지아]]였다.",
        summary: "[[luigi|루이지]]로 변장한 [[ezio|에지오]]는 물주의 파티장에 들어가지만, 곧 루이지가 [[pantheon|판테온]]에서 시신으로 발견되었다는 소식이 전해진다. 에지오는 매춘부들에게 [[claudia|클라우디아]]에게 물주가 여기 있다고 전해 달라고 한다. 돈 상자를 옮기던 경비병은 트라스테베레 지구가 처음이라는 매춘부와 함께 걷다가 물주에게 돈을 건네고, 물주는 돈과 함께 매춘부도 데려간 뒤 자신을 [[juan-borgia|후안 보르지아]]라고 소개한다. 그사이 다른 매춘부들은 돈 상자를 빼돌린다. 후안은 권력이 좋은 건 사과를 보면 따면 되고 말릴 사람도 없기 때문이라며 나무는 다 자기 것이라고 하고, 매춘부가 경비병의 돈을 훔치는 걸 봤으니 그 대가로 밤새 곁에 있으라고 한다.",
        links: ["rosa-in-fiore"],
        sources: at(ACB_P19, [0, 45], [140, 560])
      },
      {
        id: "ev-acb-cesare-speech", year: 1503, month: 8, day: 1, game: "acb",
        title: "체자레의 연설",
        brief: "파티에서 [[cesare-borgia|체자레]]는 곧 이탈리아 통일을 축하하게 될 거라고 연설하고, 이를 걱정하는 [[rodrigo-borgia|로드리고]]에게 군대는 자기 관할이라고 맞선다.",
        summary: "[[cesare-borgia|체자레]]는 파티에 온 이들에게 감사하며, 곧 이탈리아 통일을 축하하며 이 자리에 다시 서게 될 것이고 그날이 오면 파티가 40일 낮 40일 밤 동안 계속될 거라고 연설한다. [[rodrigo-borgia|로드리고]]는 이탈리아 정복에 대해서는 아직 합의가 안 된 것으로 아는데, 자칫 자신들이 그렇게 힘들게 굳혀 놓은 미묘한 힘의 균형이 흐트러질 위험이 있다고 한다. 체자레는 아버지가 해 준 모든 일에 감사하지만 군대는 자기 관할이니 자기가 결정하겠다며, 그렇게 무뚝뚝하게 있지 말고 즐기라고 한다.",
        links: ["templars"],
        sources: at(ACB_P19, [650, 710])
      },
      {
        id: "ev-acb-juan-killed", year: 1503, month: 8, day: 1, game: "acb",
        title: "후안 보르지아 암살",
        summary: "[[ezio|에지오]]는 들키지 않고 파티장의 [[juan-borgia|후안 보르지아]]에게 다가가 그를 처치한다. 후안은 자신이 느끼고 보고 맛본 것에 한 치의 후회도 없으며 사람들에게 원하는 걸 줬을 뿐이라고 하고, 에지오는 이제 그 대가를 치를 때라며 대가 없이 얻은 즐거움은 스스로 소멸하는 법이라고 답한다.",
        links: ["cesare-borgia"],
        sources: at(ACB_P19, [710, 1060])
      },
      {
        id: "ev-acb-claudia-blade", year: 1503, month: 8, day: 1, game: "acb",
        title: "칼을 든 클라우디아",
        brief: "[[juan-borgia|물주]]의 부하들이 [[rosa-in-fiore|피어나는 장미]]를 덮치지만, [[claudia|클라우디아]]가 단검으로 그들을 쓰러뜨린다. 어머니는 두 남매가 정신을 차렸다며 때가 되었다고 한다.",
        summary: "[[claudia|클라우디아]]의 매춘부들이 [[juan-borgia|물주]]의 돈을 훔쳤지만 [[rosa-in-fiore|피어나는 장미]]에 문제가 생긴다. 서둘러 돌아온 [[ezio|에지오]]가 클라우디아와 어머니가 어디 있느냐고 묻자, 매춘부들은 돈을 가지고 왔는데 그자들이 뒤를 밟았다고 한다. 안으로 들어간 에지오는 보르지아 경비병들의 시체 사이에 피 묻은 단검을 든 클라우디아를 발견하고, 여동생이 칼깨나 쓴다고 한다. 클라우디아가 다시 하라고 해도 할 수 있다고 하자 에지오는 말하는 게 제법 아디토레 가문답다고 하고, [[maria-auditore|어머니]]는 결국 둘 다 정신을 차렸다며 때가 되었다고 한다.",
        links: [],
        sources: at(ACB_P21, [34, 105])
      },
      {
        id: "ev-acb-barracks-siege", year: 1503, month: 8, game: "acb",
        title: "포위된 막사",
        brief: "프랑스군이 [[alviano-barracks|알비아노 막사]]를 공격하고, [[baron-de-valois|발루아 남작]]은 [[bartolomeo|바르톨로메오]]의 아내 [[pantasilea|판타실레아]]를 인질로 잡아 항복을 요구한다.",
        summary: "[[alviano-barracks|알비아노 막사]]에 들어선 [[ezio|에지오]]에게 [[bartolomeo|바르톨로메오]]는 아내를 기다리고 있었다며, 프랑스군이 자신들을 압박하고 있다고 한다. [[cesare-borgia|체자레]]가 루이 왕을 설득해 전군을 파견해 자신을 상대하게 했다는 것이다. 에지오가 프랑스군 사령관 [[baron-de-valois|발루아 남작]]이 어디 있느냐고 묻자 바르톨로메오는 곧 퇴각하게 만들어 주겠다고 장담하지만, 곧 프랑스군이 막사로 쳐들어온다. 에지오는 바르톨로메오의 용병들과 함께 싸우며 막사의 성문을 모두 닫는다. 이어 발루아 남작이 전장에서 신호를 보내, 해 뜨기 전에 무조건 항복하라고 요구한다. 바르톨로메오가 거절하자 남작은 붙잡아 둔 [[pantasilea|판타실레아]]를 보여 주고, 아내를 위해서라도 새벽에 무기를 버리고 진지로 오라며 곧 이탈리아 전체가 프랑스어를 하게 될 거라고 한다. 에지오와 바르톨로메오는 남작을 쫓아 프랑스군 진지에 이르지만, 입구는 프랑스 병사들로 가득하고 성벽은 오를 수 없다. 바르톨로메오가 선물이라도 들고 가서 아내의 목숨만은 구해 주기를 바라야겠다고 하자, 에지오는 그 말에서 계획을 떠올린다.",
        links: [],
        sources: at(ACB_P22, [78, 380])
      },
      {
        id: "ev-acb-french-armor", year: 1503, month: 8, game: "acb",
        title: "프랑스군의 갑옷",
        summary: "막사로 돌아온 [[ezio|에지오]]는 [[bartolomeo|바르톨로메오]]에게 프랑스군 갑옷을 몇 벌 훔쳐 와 새벽에 당당히 진지로 걸어 들어가자는 계획을 밝힌다. 바르톨로메오는 에지오가 정말 마음에 쏙 든다며, 부하들이 시체에서 갑옷을 벗겨 올 테니 갑옷이 깨끗하도록 싸우지 말고 죽이라고 한다. 에지오는 프랑스 병사들을 몰래 처치해 갑옷을 모은다.",
        links: ["alviano-barracks"],
        sources: at(ACB_P22, [458, 946])
      },
      {
        id: "ev-acb-trojan-horse", year: 1503, month: 8, game: "acb",
        title: "트로이의 목마",
        brief: "[[bartolomeo|바르톨로메오]]의 용병들이 프랑스군으로 변장하고 그를 항복한 포로로 꾸며 프랑스 진지에 들어간다. 남작은 [[pantasilea|판타실레아]]를 끌고 달아난다.",
        summary: "[[bartolomeo|바르톨로메오]]의 용병들은 프랑스군 갑옷을 입고, 바르톨로메오는 항복한 포로로 꾸민다. 진지로 가는 길에 바르톨로메오는 [[baron-de-valois|남작]]은 [[cesare-borgia|체자레]]가 프랑스가 이탈리아를 지배하는 걸 구경만 할 거라 생각하지만, 체자레는 스스로 왕이 되려 한다고 말한다. 그는 이런 속임수는 마음에 들지 않는다며, [[ezio|에지오]]의 [[giovanni-auditore|아버지]]가 쓴 '사람들이 서로 속이지 않는 날이 올 것이다. 강한 자가 자기 능력으로 약한 자를 돕는 날이 올 것이다'라는 말을 떠올린다. 에지오가 프랑스어로 항복하러 온 이탈리아군 사령관을 데려간다고 하자 성문이 열리고, 진지 안에서 남작은 바르톨로메오를 맞는다. 바르톨로메오는 군을 이끌고 돈으로 작위를 산다고 고귀해지는 게 아니라 병사들과 나란히 싸우는 것이 고귀한 것이라며 아내를 놓아 달라고 하고, 남작은 [[pantasilea|판타실레아]]를 끌고 달아난다.",
        links: [],
        sources: at(ACB_P22, [946, 1497])
      },
      {
        id: "ev-acb-valois-killed", year: 1503, month: 8, game: "acb",
        title: "발루아 남작의 죽음",
        brief: "[[ezio|에지오]]는 프랑스 진지에서 [[baron-de-valois|발루아 남작]]을 처치하고, [[bartolomeo|바르톨로메오]]는 아내 [[pantasilea|판타실레아]]를 되찾는다.",
        summary: "[[bartolomeo|바르톨로메오]]는 [[ezio|에지오]]에게 지붕을 맡아 꼭 아내를 구해 달라고 한다. 에지오는 들키지 않고 [[baron-de-valois|발루아 남작]]에게 다가가 그를 처치하고, 존경은 물려받거나 돈으로 사는 것이 아니라 스스로 얻는 것이라고 말한다. 풀려난 [[pantasilea|판타실레아]]를 바르톨로메오가 끌어안고 다시는 사라지지 말라고 하자, 판타실레아는 남편이 자신을 구했다고 한다. 바르톨로메오가 에지오가 계획을 생각해 냈다고 하자, 에지오는 다 부군의 생각이었다고 한다. 판타실레아는 바르톨로메오를 자신의 왕자님이라 부르고, 바르톨로메오는 이제 왕자다워져야겠다고 한다.",
        links: [],
        sources: at(ACB_P22, [1497, 1712])
      },
      {
        id: "ev-acb-leak", year: 1503, month: 8, game: "acb",
        title: "새는 곳 막기",
        brief: "[[la-volpe|라 볼페]]는 정보를 흘리는 배신자로 [[machiavelli|마키아벨리]]를 의심한다. [[ezio|에지오]]는 습격당한 첩자들을 구하고, [[cesare-borgia|체자레]]가 [[micheletto|미켈레토]]를 보내 [[pietro|피에트로]]를 죽이려 한다는 걸 알아낸다.",
        summary: "[[ezio|에지오]]가 [[lucrezia-borgia|루크레치아]]의 연인 [[pietro|피에트로]]를 찾아갈 때라고 하자, [[la-volpe|라 볼페]]는 벌써 사람을 풀어 찾게 했다고 한다. 라 볼페는 누군가 [[rodrigo-borgia|로드리고]]에게 카스텔로에 가지 말라고 경고했다며 [[machiavelli|마키아벨리]]를 의심하지만 증거는 없고, 에지오는 의심만으로 갈라서서는 안 된다고 한다. 그때 한 도둑이 들어와 보르지아 가문이 첩자들의 위치를 알고 있다고 알리고, 마키아벨리가 오늘 아침 피에트로를 찾는 일이 어떻게 되어 가느냐고 물었다고 한다. 에지오와 라 볼페는 보르지아 경비병들에게 습격당한 첩자들을 구하러 나선다. 에지오는 그래도 마키아벨리가 배신했다고는 생각하지 않는다고 하지만, 라 볼페는 빌라 습격과 카스텔로 일에 이어 이 지경까지 왔다며 다 그가 뒤에서 꾸민 일이라고 한다. 살아남은 첩자들에 따르면, [[cesare-borgia|체자레]]가 피에트로를 오늘 저녁 암살하려고 [[rome|로마]] 최고의 살인자 [[micheletto|미켈레토]]를 보냈으며, 연극배우인 피에트로는 오늘 연극에서 십자가에 매달릴 때 창을 든 미켈레토에게 당할 것이라고 한다.",
        links: ["castel-sant-angelo", "villa-auditore"],
        sources: at(ACB_P24, [73, 660])
      },
      {
        id: "ev-acb-francesco-troche", year: 1503, month: 8, game: "acb",
        title: "프란체스코 트로케의 죽음",
        brief: "[[micheletto|미켈레토]]를 쫓던 [[ezio|에지오]]는 [[cesare-borgia|체자레]]가 전쟁 계획을 흘린 프란체스코 트로케를 죽이는 장면을 엿본다. 체자레는 미켈레토에게 [[pietro|피에트로]]를 확실히 처리하라고 명한다.",
        summary: "라 볼페의 첩자는 [[pietro|피에트로]]의 행방은 모르지만 [[micheletto|미켈레토]]가 트라얀의 목욕탕에서 기다리고 있으며, 부하들을 변장시켜 살인을 사고로 위장하려 한다고 알린다. [[la-volpe|라 볼페]]는 [[machiavelli|마키아벨리]]가 자신들을 배신한 게 분명하다며 [[ezio|에지오]]가 하지 않으면 자신이 하겠다고 하고 떠난다. 미켈레토를 쫓던 에지오는 [[cesare-borgia|체자레]]가 붙잡혀 온 프란체스코 트로케를 추궁하는 것을 엿듣는다. 체자레는 프란체스코가 동생 [[egidio-troche|에지디오]]에게 로마냐 전쟁 계획을 흘려 동생이 [[venice|베네치아]] 대사에게 연락했다고 따지고, 이탈리아를 통일하려면 모든 기관이 자신의 손안에 있어야 하며 교회가 협조하지 않으면 통째로 없애 버리겠다고 한다. 프란체스코가 놓아주는 줄 알고 고마워하는 순간 미켈레토가 그를 목 졸라 죽인다. 체자레는 미켈레토에게 연극 의상을 내주며 [[lucrezia-borgia|루크레치아]]는 자기 것이니 아무도 가질 수 없다고, 평소보다 두 배는 신경 써서 확실히 처리하라고 하고, 프란체스코의 시체는 티베르 강에 버리게 한다.",
        links: [],
        sources: at(ACB_P26, [3, 150])
      },
      {
        id: "ev-acb-passion-play", year: 1503, month: 8, game: "acb",
        title: "콜로세움의 수난극",
        brief: "[[colosseum|콜로세움]]의 수난극에서 [[ezio|에지오]]와 신참들이 배우로 변장해 [[micheletto|미켈레토]]를 쓰러뜨린다. 하지만 예수 역의 [[pietro|피에트로]]는 이미 독이 든 포도주를 마신 뒤였다.",
        summary: "[[micheletto|미켈레토]]는 부하들에게 연극 의상을 나눠 주지만, 그중 여럿은 이미 [[ezio|에지오]]의 신참 암살자들로 바뀌어 있다. [[colosseum|콜로세움]]에 도착한 미켈레토는 경비병들에게 자신이 검은 셔츠를 입고 있을 것이니, 자신을 보호하다가 빌라도가 백부장을 부를 때를 기다려 치라고 한다. 에지오는 미켈레토보다 먼저 [[pietro|피에트로]]를 찾으려고 콜로세움에 숨어들고, 무대에서는 십자가에 매달린 예수 역의 피에트로가 목이 탄다며 포도주를 받아 마신다. 에지오는 신참들과 함께 배우로 변장해 무대에 오르고, 빌라도가 백부장을 부르자 백부장으로 분장한 미켈레토를 쓰러뜨린다. 미켈레토는 피에트로가 마신 포도주에 독이 들어 있어 그를 살릴 수 없다며 [[cesare-borgia|체자레]]에게 약속한 대로 두 배로 신경 써서 처리했다고 한다. 아직 자신은 죽지 않았다는 미켈레토에게 에지오는 그를 죽이러 온 것이 아니라며, 다른 자가 권력을 얻도록 돕는 자는 자기 자신을 파멸시키는 법이라고 말한다.",
        links: [],
        sources: at(ACB_P26, [600, 960], [1100, 1573])
      },
      {
        id: "ev-acb-traitor-found", year: 1503, month: 8, game: "acb",
        title: "배신자",
        brief: "[[ezio|에지오]]는 [[pietro|피에트로]]를 구해 카스텔로 열쇠를 받고, 빌라 습격 때 있던 도둑이 진짜 배신자였음을 밝혀낸다. 그리고 [[machiavelli|마키아벨리]]를 노리던 [[la-volpe|라 볼페]]를 막는다.",
        summary: "[[ezio|에지오]]는 신참들에게 [[pietro|피에트로]]를 십자가에서 내리게 하고, 경비병들을 막는 사이 용병들의 도움을 받아 그를 안고 [[colosseum|콜로세움]]을 빠져나온다. 의사는 피에트로의 창백한 얼굴을 보고 칸타렐라라며 해독제를 먹이고, 거머리를 쓰면 다 나을 거라고 한다. 에지오가 [[cesare-borgia|체자레]]가 그와 [[lucrezia-borgia|루크레치아]] 사이를 알고 있다고 하자, 피에트로는 [[castel-sant-angelo|카스텔로]]의 열쇠를 넘긴다. 그때 에지오는 습격 때 [[villa-auditore|빌라 아디토레]]에 있던 도둑을 알아보고 쫓아가 붙잡는다. 그가 지닌 편지에 보르지아의 인장이 찍혀 있자, 에지오는 배신자는 [[machiavelli|마키아벨리]]가 아니라 그였다고 깨닫는다. 도둑이 스스로 목숨을 끊자, 에지오는 [[la-volpe|라 볼페]]가 마키아벨리에게 가기 전에 막아야 한다며 [[tiber-island|티베르 섬]]으로 달려간다. 에지오는 마키아벨리를 노리던 라 볼페를 막아 세우고 배신자를 찾아냈다며 편지를 보여 준다. 라 볼페는 또 에지오에게 신세를 졌다고 하고, 에지오는 서로 신뢰하는 친구 사이에 무슨 빚이 있겠느냐고 한다. 라 볼페는 마키아벨리에게 제대로 이야기해 본 지 오래됐다며 그를 데려가고, 마키아벨리는 콜로세움의 수난극에서 예수 그리스도가 사흘 먼저 부활했다는 모양이라고 농담한다.",
        links: [],
        sources: at(ACB_P26, [1573, 1929])
      },
      {
        id: "ev-acb-ezio-mentor", year: 1503, month: 8, day: 16, game: "acb",
        title: "멘토 에지오",
        brief: "[[claudia|클라우디아]]가 [[assassins|암살단]]에 들어오고, [[machiavelli|마키아벨리]]는 [[ezio|에지오]]를 형제단의 멘토로 세운다. 마키아벨리는 자신은 늘 에지오의 편이었다고 밝힌다.",
        summary: "[[la-volpe|라 볼페]]가 프랑스군과 교황군이 혼란에 빠져 있다고 전하자, [[ezio|에지오]]는 때가 다 됐다며 [[assassins|암살자]]들을 모으고 [[claudia|클라우디아]]를 데려오게 한다. [[tiber-island|티베르 섬]]의 은신처에서 [[machiavelli|마키아벨리]]가 '아무것도 진실이 아니며, 모든 것이 허용된다'는 아랍어 구절이 암살단의 신조라고 하자, 에지오는 클라우디아에게 [[mario-auditore|마리오]] 삼촌과 아버지, 형도 한때 이 불 곁에서 어둠과 맞서 싸웠다며 함께하자고 하고, 클라우디아는 암살단에 들어온다. 이어 마키아벨리는 둘이 아직도 의견이 맞지 않는 부분이 많지만, 에지오는 [[templars|템플 기사단]]에 대한 공격을 지휘하고 형제단을 재건했으니 암살단의 우두머리가 되어야 한다며 그를 멘토이자 암살단과 그 비밀의 수호자로 세운다. 왜 갑자기 마음을 바꿨느냐는 에지오에게, 마키아벨리는 자신은 늘 그의 편이었다며 에지오를 [[rome|로마]]로 데려온 것도, [[caterina|카테리나]]를 데리고 카스텔로에서 도망칠 때 폭발을 일으킨 것도, [[colosseum|콜로세움]]에서 그를 지켜 준 용병들도 자신이었다고 밝힌다. [[cesare-borgia|체자레]]가 혼자 로마로 돌아와 [[castel-sant-angelo|산탄젤로 성]]으로 향하고 있다는 소식이 들어오자, 마키아벨리는 결정은 우두머리가 내리는 것이라고 하고, 에지오가 가장 신뢰하는 참모의 의견을 묻자 가서 그들을 죽여 이왕 시작한 일을 끝내라고 한다. 마키아벨리가 언젠가 에지오에 대한 책을 쓸 생각이라고 하자, 에지오는 쓰더라도 짧게 써 달라고 한다.",
        links: ["giovanni-auditore", "federico", "bartolomeo"],
        sources: at(ACB_P26, [1929, 2152])
      },
      {
        id: "ev-acb-cesare-returns", year: 1503, month: 8, day: 18, game: "acb",
        title: "카스텔로로 돌아온 체자레",
        summary: "[[ezio|에지오]]는 [[pietro|피에트로]]에게서 받은 열쇠로 [[castel-sant-angelo|산탄젤로 성]]에 숨어든다. 홀로 말을 타고 돌아온 [[cesare-borgia|체자레]]는 교황을 만나야겠다고 외치고, 경비병은 교황이 카스텔 꼭대기의 집무실에서 기다리고 있다고 답한다. 성 안에서 [[lucrezia-borgia|루크레치아]]는 하녀에게 간밤에 새로 만든 칸타렐라를 가져다 달라고 하지 않았느냐고 따지고, 하녀는 [[rodrigo-borgia|교황]]이 모두 가져갔다고 답한다. 교황이 체자레와 함께 있다는 말에 루크레치아는 체자레가 돌아왔다는 말을 듣지 못했다며 이상하게 여긴다.",
        links: [],
        sources: at(ACB_P27, [296, 960])
      },
      {
        id: "ev-acb-rodrigo-death", year: 1503, month: 8, day: 18, game: "acb",
        title: "로드리고 보르지아의 죽음",
        brief: "돈과 군대를 잃은 [[cesare-borgia|체자레]]가 아버지와 다투다, 자신을 독살하려던 [[rodrigo-borgia|로드리고]]에게 독이 든 사과를 먹여 죽인다. 체자레는 [[lucrezia-borgia|루크레치아]]를 다그쳐 선악과의 위치를 알아낸다.",
        summary: "[[cesare-borgia|체자레]]는 [[rodrigo-borgia|로드리고]]에게 자신의 돈과 군대가 다 없어졌다고 따지고, 돈을 줄 생각이 없다는 로드리고에게 그럼 [[temple-treasure|에덴의 조각]]을 써서 원하는 걸 손에 넣겠다며 그릇에 담긴 사과를 베어 문다. 로드리고는 [[baron-de-valois|발루아 남작]]이 죽은 것을 아느냐며, 그가 배신한 '유능한' 사령관과 음모라도 꾸미고 있었느냐고 비꼰다. 왜 암살자들을 막지 않았느냐는 체자레에게 로드리고는 [[monteriggioni|몬테리지오니]] 공격은 자신이 아니라 체자레가 내린 결정이었다며 이제 자기 행동에 책임을 지라고 하고, 체자레는 당신 같은 실패자가 계속 방해했는데도 성공해 냈다고 맞선다. 떠나려는 체자레를 로드리고는 에덴의 조각은 자신이 갖고 있다며 막아서고, 모든 걸 다 줬는데도 만족할 줄 모른다고 소리친다. 그때 [[lucrezia-borgia|루크레치아]]가 뛰어들어 아버지가 체자레를 독살하려 한다고 외친다. 체자레는 모든 게 자기 손안에 있다며 독이 든 사과를 로드리고의 입에 밀어 넣어 그를 죽인다. 체자레는 아버지가 에덴의 조각을 가져간 걸 알면서도 말하지 않은 루크레치아의 목을 조르고, 자신이 체자레의 왕비라는 루크레치아에게 너는 내 여동생에 지나지 않는다며 선악과가 어디 있는지 말하라고 다그친다. 결국 위치를 알아낸 체자레가 떠난 뒤, 창문으로 들어온 [[ezio|에지오]]에게 루크레치아는 그가 산 피에트로의 안뜰로 갔다고 알려 준다. 에지오는 성을 빠져나가다 체자레와 마주치지만, 체자레는 문을 잠그고 나중에 처치해 주겠다며 떠난다.",
        links: ["castel-sant-angelo"],
        sources: at(ACB_P27, [960, 1330])
      },
      {
        id: "ev-acb-apple-recovered", year: 1503, month: 8, day: 18, game: "acb",
        title: "되찾은 선악과",
        summary: "[[ezio|에지오]]는 [[cesare-borgia|체자레]]보다 먼저 산 피에트로 안뜰에 숨겨진 [[temple-treasure|선악과]]를 찾아낸다. 뒤늦게 도착한 체자레는 이제 끝이라며 자신의 칼로 에지오의 목숨을 빼앗겠다고 하지만, [[rodrigo-borgia|로드리고]]의 독 때문에 가슴을 움켜쥐고 경비병들을 대신 보낸다. 에지오가 선악과를 들어 올리자 빛이 뿜어져 나오고 경비병들은 서로를 죽인다. 에지오는 선악과의 힘으로 뒤쫓는 경비병들을 물리치며 바티칸을 빠져나간다.",
        links: [],
        sources: at(ACB_P27, [1904, 2063])
      },
      {
        id: "ev-acb-cesare-hunted", year: 1503, yearVerified: true, month: 8, game: "acb",
        title: "쫓기는 체자레",
        brief: "1503년 8월 [[rodrigo-borgia|로드리고]]가 죽고 독을 먹은 [[cesare-borgia|체자레]]는 살아남는다. [[ezio|에지오]]는 선악과의 힘으로 체자레의 경비병들을 물리치지만 체자레는 달아난다.",
        summary: "화면에 '[[rome|로마]] 1503년 8월'이 나온다. [[ezio|에지오]]는 [[machiavelli|마키아벨리]]에게 [[rodrigo-borgia|로드리고 보르지아]]가 죽었고 [[cesare-borgia|체자레]]는 독을 먹었지만 살아 있다고 알린다. 마키아벨리는 체자레가 남은 하수인들을 집결시킬 여유를 줘서는 안 되며 앞으로 몇 주가 결정적이라고 한다. 에지오는 경비대장들에게 암살자들을 찾아내라고 다그치는 체자레를 찾아낸다. 경비대장들은 신출귀몰한 암살자들을 자신들만으로는 찾을 수 없다고 하고, 체자레는 자신은 환자라며 [[micheletto|미켈레토]]가 곧 군대를 이끌고 도착하면 암살자들이 순식간에 무너질 거라고 한다. 아직도 자기기만에 빠져 있다는 에지오의 말에 체자레는 경비병들을 남겨 두고 달아나고, 에지오는 [[temple-treasure|선악과]]의 힘으로 경비병들을 물리친다. 이를 본 사람들은 무슨 마술이냐, 하나님이 저자의 편에 계신다고 놀란다.",
        links: [],
        sources: at(ACB_P28, [3, 226])
      },
      {
        id: "ev-acb-della-rovere", year: 1503, yearVerified: true, month: 9, game: "acb",
        title: "등을 돌린 추기경들",
        brief: "1503년 9월 [[cesare-borgia|체자레]]는 시골에서 [[templars|템플 기사단]] 추기경들을 만나지만, 그들은 델라 로베레를 새 교황으로 정했다며 체자레에게 등을 돌린다.",
        summary: "화면에 '[[rome|로마]] 1503년 9월'이 나온다. [[claudia|클라우디아]]는 추기경 한 명에게 '압력'을 넣었더니 [[cesare-borgia|체자레]]가 시골에서 [[templars|템플 기사단]] 추기경들을 만날 계획을 세웠다고 실토했다며, 그 추기경이 오늘 밤 모임에 가려고 출발한다고 알린다. [[ezio|에지오]]는 그의 뒤를 밟아 모임 장소에 이른다. 체자레는 추기경들에게 자신을 따르라며 로마를 수복하겠다고 하지만, 추기경들은 델라 로베레를 교황으로 선출하기로 정했다고 알린다. 체자레가 네놈들은 내 돈으로 추기경이 되지 않았느냐고 하자, 추기경들은 로마는 예전의 로마가 아니며 보르지아의 돈은 더러운 돈이 되었다고 답한다. 체자레가 이 결정을 후회하게 해 주겠다고 하는 순간 에지오가 나타나 그들과 싸운다.",
        links: [],
        sources: at(ACB_P28, [226, 513])
      },
      {
        id: "ev-acb-cesare-arrested", year: 1503, yearVerified: true, month: 12, game: "acb",
        title: "체자레의 체포",
        brief: "1503년 12월 [[rome|로마]]의 정문에서 [[ezio|에지오]]와 암살자들이 [[cesare-borgia|체자레]]의 군대를 물리친다. 체자레는 교황 율리우스 2세의 명으로 체포되지만, 사람의 손으로는 자신을 죽일 수 없다고 외친다.",
        summary: "화면에 '[[rome|로마]] 1503년 12월'이 나온다. [[bartolomeo|바르톨로메오]]는 부하들에 따르면 [[cesare-borgia|체자레]]가 로마의 정문 앞에 정예 병력을 다시 모았다고 알리고, [[ezio|에지오]]는 암살자들을 모아 함께 그를 상대하겠다고 한다. 체자레는 병사들에게 그들이 자신과 나란히 통일 이탈리아를 다스리게 될 거라고 연설하다가 에지오를 보고, 곧 [[micheletto|미켈레토]]가 병력을 거느리고 올 테지만 그 전에 너희는 죽을 거라고 한다. 에지오와 암살자들은 '우리는 하나다', '암살자들에게 승리를!'을 외치며 체자레의 병사들을 물리친다. 무기를 버리라는 에지오에게 체자레는 미켈레토의 군대가 등 뒤에 모여 있다며 이제 자신의 도시를 되찾겠다고 하지만, 다가온 병력은 교황 율리우스 2세의 명으로 살인, 내통, 근친상간, 학대의 죄목으로 체자레를 체포한다. 체자레는 이렇게 끝나지는 않을 거라며, 쇠사슬로는 자신을 속박할 수 없고 사람의 손으로는 자신을 죽일 수 없다고 외친다.",
        links: ["assassins"],
        sources: at(ACB_P28, [513, 728])
      },
      {
        id: "ev-acb-ezio-leaves", year: 1506, game: "acb",
        title: "씨앗을 심다",
        brief: "[[cesare-borgia|체자레]]의 말이 마음에 걸린 [[ezio|에지오]]는 선악과로 그의 행방을 확인한 뒤, [[assassins|형제단]]은 자신이 없어도 살아남을 것이라며 [[leonardo|레오나르도]]와 작별한다.",
        summary: "[[ezio|에지오]]는 [[leonardo|레오나르도]]에게 '쇠사슬로는 나를 속박할 수 없다'는 체자레의 말이 심상치 않았다고 한다. 레오나르도가 그렇게 걱정된다면 알아낼 방법이 있다며 [[temple-treasure|선악과]]를 건네자, 에지오는 너무 강력하니 사람의 손에 닿지 않는 곳에 숨겨야 한다고 하고, 레오나르도는 이런 걸작을 아무도 못 보는 곳에 숨기는 게 안타깝다고 한다. 선악과를 사용한 에지오는 [[cesare-borgia|체자레]]가 헛소리를 한 게 아니었다며 가 봐야겠다고 한다. 친구들은 어쩌냐는 물음에 에지오는 [[assassins|형제단]]은 자신이 있든 없든 살아남을 수 있는 조직이라며 씨앗을 심어야 한다고 하고, 레오나르도에게 돈을 선물로 건넨다. 작별 인사라면 돈은 필요 없다는 레오나르도에게 에지오는 다시 볼 수 있을 거라고 약속하고, 급료가 짜니 돈은 가져가라고 한다. 레오나르도는 하긴 후원자가 체포되긴 했다고 답한다.",
        links: [],
        sources: at(ACB_P28, [728, 836])
      },
      {
        id: "ev-acb-cesare-death", year: 1507, yearVerified: true, month: 3, day: 12, dateGuess: true, game: "acb",
        title: "체자레 보르지아의 최후",
        brief: "1507년 [[viana|비아나]]의 성벽 위에서 [[ezio|에지오]]는 [[cesare-borgia|체자레]]를 쓰러뜨리고 '운명의 손에 맡기겠다'며 성벽 아래로 던진다. 이후 선악과를 고대 통로 안에 숨긴다.",
        summary: "화면에 '[[viana|비아나]] 1507년 3월'이 나온다. 불타는 전장에서 [[ezio|에지오]]는 [[cesare-borgia|체자레]]에게 달려든다. 어떻게 자신을 찾아냈느냐는 체자레에게 에지오는 그가 [[mario-auditore|마리오 아디토레]]에게서 훔친 [[temple-treasure|선악과]]가 보여 주었다고 답하고, 체자레는 병사들에게 암살자를 죽이라고 외친다. 비아나의 병사들 사이에서는 체자레 보르지아가 나바라군을 통솔한다는 말이 오간다. 에지오는 체자레의 병사들이 마을 사람들을 해치는 폐허를 지나 성벽 위에서 체자레를 따라잡고, 사방이 벽이라 더는 달아날 곳이 없다고 한다. 체자레는 자신은 죽을 수 없으며 행운의 여신이 자신을 버리지 않을 거라고, [[rome|로마]]와 이탈리아, 스페인이 모조리 자기 것이라고 외치며 맞서지만 에지오에게 쓰러진다. 왕좌는 자기 것이었다는 체자레에게 에지오는 원한다고 해서 자격이 생기는 건 아니며, 진정한 지도자는 자기가 다스리는 백성에게 힘을 실어 준다고 한다. 인류를 새 세상으로 인도할 것이라는 체자레에게 에지오는 후세에 그의 이름을 누구도 기억하지 못하기를 바란다고 하고, 인간은 자신을 죽일 수 없다는 체자레의 말에 그렇다면 운명의 손에 맡기겠다며 그를 성벽 아래로 던진다. 이어 에지오는 선악과를 들고 빛나는 고대 통로로 들어가 그것을 두고 나오고, 통로는 닫힌다. 에지오는 [[colosseum|콜로세움]]에 서 있다.",
        links: [],
        sources: at(ACB_P29, [7, 850])
      },
      {
        id: "ev-supreme-court-letter", year: 2000, yearVerified: true, month: 12, game: "acb",
        title: "미국 연방 대법원의 편지",
        brief: "일곱 번째 클러스터의 2000년 12월 편지. [[templars|템플 기사단]]이 대법관 교체와 선거자금법 파기를 통해 정부가 국민이 아니라 자신들에게서 권력을 구하게 만들려 한다는 내용이다.",
        summary: "어쌔신 크리드: 브라더후드의 일곱 번째 클러스터에서 언급된다. 'Supreme Court of the United States, Washington, D.C.'가 찍힌 2000년 12월의 편지로, 제목은 '민영화'이며 'S.'에게 보낸 것이다. 쓴 사람은 산드라를 설득해 다수의 의견을 따르게 했으며, 공화당 대통령 밑으로 은퇴시켜 주겠다고 꾀었더니 넘어갔다고 한다. 이번 판결은 지난번의 평등 보호에 대한 판결과는 차이가 있겠지만 자신들의 본래 목적이 드러날 일은 없을 것이고, 산드라가 사라졌으니 [[templars|기사단]]의 핵심 구성원이 의석을 얻을 수 있는 초석을 마련할 수 있다고 한다. W.가 완벽하게 주의를 분산시켜 줄 것이며 분명 이라크와 분란을 일으킬 테니 C의 하청업자들도 할 일이 많아질 것이고, 때가 되면 W.가 로버츠의 이름을 얻을 수 있도록 손을 쓰겠다고 한다. 로버츠가 법정에 들어가면 알맞은 소송이 들어올 때까지 기다리기만 하면 되며, 선거자금법이 파기되고 나면 회사는 아무나 마음대로 상원과 하원에 앉힐 수 있고 대통령도 마음대로 뽑을 수 있게 될 것이라고 한다. 편지는 정부가 국민에게서가 아니라 보호자인 '우리'에게서 권력을 구하게 될 것이라는 말과 서명으로 끝난다.",
        links: ["abstergo"],
        sources: at(ACB_P32, [878, 925])
      },
      {
        id: "ev-abstergo-research-1985", year: 1985, yearVerified: true, month: 9, game: "acb",
        title: "앱스테르고 연구부의 편지",
        brief: "여덟 번째 클러스터의 1985년 편지. [[abstergo|앱스테르고]]가 네트워크로 [[temple-treasure|에덴의 조각]]의 기능을 흉내 내는 시제품을 만들었으며, 실험 뒤 전 세계에 배치할 계획이라고 한다.",
        summary: "어쌔신 크리드: 브라더후드의 여덟 번째 클러스터에서 언급된다. [[abstergo|앱스테르고]] 인더스트리 연구부의 1985년 9월 편지로, 'W. V.'가 'S.'에게 보낸 것이다. 연구가 생각보다 훨씬 빨리 진척되어, 강도는 훨씬 약하지만 네트워크를 통해 P.O.E.([[temple-treasure|에덴의 조각]])의 기능을 모방할 수 있는 동작 시제품이 벌써 완성되었다고 한다. 계획에 따르면 워싱턴 D.C.에서 실험체 4의 [[animus|애니머스]] 세션 사이사이에 시험이 진행될 것이며, 별 문제가 없으면 전 세계적인 배치가 있을 것이라고 한다. 머지않아 자본가와 노동자는 닫힌 고리 안에 갇혀서 인류에 해를 끼치지 못하게 될 것이며, '우리'가 그들을 영원히 안전하게 보호하는 것이라고 한다.",
        links: ["templars"],
        sources: at(ACB_P32, [1388, 1400])
      },
      {
        id: "ev-acb-salai", year: 1506, yearVerified: true, month: 1, monthTo: 6, dateGuess: true, game: "acb",
        title: "살라이와 사라진 레오나르도",
        brief: "1506년 사과를 연구한 뒤 기호에 사로잡힌 [[leonardo|레오나르도]]가 사라진다. 조수 [[salai|살라이]]는 그가 피타고라스의 신전 입구를 찾았으며, 단서인 빌라의 그림들은 [[lucrezia-borgia|루크레치아]]가 가지고 있다고 알려 준다.",
        summary: "어쌔신 크리드: 브라더후드의 '다 빈치의 행방불명' 기억이다. 화면에 '[[rome|로마]] 1506년'이 나온다. 배를 빌리러 온 [[ezio|에지오]]를 [[leonardo|레오나르도]]가 반기며 아는 선장을 소개해 주겠다고 한다. 레오나르도는 묘한 [[temple-treasure|사과]]를 연구한 뒤로 기호들이 뇌리에 박혔는데 피타고라스의 제자가 쓴 글에서 비슷한 기호를 발견했다며, 며칠 전 연구에 엄청난 발견이 있었다고 한다. 에지오는 레오나르도의 조수 [[salai|살라이]]를 데리러 '잠자는 여우'에 가고, 주사위 게임을 하던 살라이를 데리고 나온다. 주사위 게임을 하던 자들을 비롯해 비슷한 법의를 입은 신도들이 계속 두 사람을 공격하고, 에지오는 그들이 전에도 자신이 가진 물건을 노렸다고 한다. 살라이는 레오나르도가 몇 년째 비밀 지하묘지를 탐험하다 책에 나온 신전 입구를 발견했으며, 신전에는 그리스의 한 학자가 발견한 완전수가 있다고 했다고 알려 준다. 공방에 돌아오자 레오나르도는 사라졌고, 바닥에 '빌라. 그림'이라는 글이 남아 있다. 살라이는 레오나르도가 [[villa-auditore|빌라]]에 살 때 지하묘지 위치를 연구했다며, 빌라의 그림들 가운데 레다와 성 요한만 불탔고 나머지는 보르지아가 가져가 지금은 [[lucrezia-borgia|루크레치아 보르지아]]가 페라라 밖 남편의 저택에 가지고 있다고 한다.",
        links: [],
        sources: at(ACB_P35, [18, 894])
      },
      {
        id: "ev-acb-lucrezia-ferrara", year: 1506, month: 1, monthTo: 6, game: "acb",
        title: "페라라의 루크레치아",
        brief: "[[ezio|에지오]]는 페라라 밖 저택에 숨어들어 [[lucrezia-borgia|루크레치아]]에게서 [[leonardo|레오나르도]] 그림들의 행방을 알아내고, 그중 수태고지를 되찾는다.",
        summary: "어쌔신 크리드: 브라더후드의 '다 빈치의 행방불명' 기억이다. 페라라 밖 저택으로 돌아온 공작부인 [[lucrezia-borgia|루크레치아]]는 아버지가 막아 주던 자들이 이제 자신의 목을 노린다며 순찰을 강화하게 하고, 경비병들은 아내가 미쳐 버리다니 알폰소님도 안됐다고 수군거린다. 경비병들 사이에서는 율리오 교황이 라벤나에 맞서 교황 편을 들어 주는 대가로 알폰소에게 경비병을 빌려주었다는 말도 오간다. 저택에 숨어든 [[ezio|에지오]]가 그녀가 훔쳐 간 [[leonardo|레오나르도]] 다 빈치의 그림 다섯 점을 돌려받으러 왔다고 하자, 루크레치아는 고향과 가족을 모두 빼앗기고 따돌림당하는 외부인이자 고아라며 그림은 여기 없다고 한다. 에지오에게 유혹당한 루크레치아는 그림을 프란체스코 콜로나에게, 그리고 하나는 특별한 사람이었던 [[patrizio|파트리치오]]에게 팔았고 하나는 자신이 가졌다고 털어놓고, 다 빈치의 수태고지를 수레에 실어 성벽 밖에 두게 한다. 에지오는 그녀의 손을 묶고 아픔은 스스로 치유해야 한다며 떠나고, 그림이 실린 수레에 이른다.",
        links: ["rodrigo-borgia"],
        sources: at(ACB_P35, [894, 1564])
      },
      {
        id: "ev-acb-patrizio", year: 1506, month: 1, monthTo: 6, game: "acb",
        title: "파트리치오의 그림",
        brief: "[[patrizio|파트리치오]]가 [[lucrezia-borgia|루크레치아]]에게 받은 [[leonardo|레오나르도]]의 그림을 [[hermeticists|헤르메스교]] 신도들에게 넘기려다 마음을 바꾸고 살해된다. [[ezio|에지오]]는 그림을 가져가던 신도를 처치한다.",
        summary: "어쌔신 크리드: 브라더후드의 '다 빈치의 행방불명' 기억이다. 바티칸 근처에서 [[ezio|에지오]]는 [[patrizio|파트리치오]]가 법의를 입은 신도에게 [[lucrezia-borgia|루크레치아]]가 선물한 그림을 넘기려는 것을 지켜본다. 파트리치오는 다른 남자와 결혼하고도 그런 선물을 한 그녀를 욕하고, 신도는 헤르메스께서 면밀한 연구로 남녀가 조화를 이룰 수 있다고 가르치신다고 한다. 저택에서 기다리던 신도들의 주인 앞에서 파트리치오가 그녀의 스페인 핏줄이 문제라고 하자, 주인은 이름만을 근거로 한 거짓부렁이라고 나무란다. 마음을 바꾼 파트리치오가 그림을 바닥에 내던지자 신도가 그를 찔러 죽이고, 주인은 대단한 지성이 깃든 손으로 그려진 그림이니 소중히 다뤄 실마리를 찾으라고 한다. 에지오는 그림을 가져가던 신도를 쫓아가 처치한다.",
        links: ["leonardo"],
        sources: at(ACB_P35, [1564, 2043])
      },
      {
        id: "ev-acb-duccio-paintings", year: 1506, month: 1, monthTo: 6, game: "acb",
        title: "두치오와 다 빈치의 그림",
        brief: "[[ezio|에지오]]와 [[claudia|클라우디아]]는 부두에서 [[duccio|두치오]]를 쓰러뜨리고 다 빈치 그림들의 행방을 알아낸다. [[hermeticists|헤르메스교]] 신도들은 신전 문을 열려 하고 있었다.",
        summary: "어쌔신 크리드: 브라더후드의 '다 빈치의 행방불명' 기억이다. 프란체스코 콜로나의 집은 은행 소유가 되었고, 다 빈치 그림 세 점은 경매에서 [[florence|피렌체]] 상인에게 팔려 그가 곧 부두에서 출항한다는 말을 듣는다. 부두의 상인은 [[duccio|두치오]]로, 이번엔 자기 편이 있다며 [[ezio|에지오]]와 [[claudia|클라우디아]]를 모욕하다 에지오에게 쓰러진다. 두치오는 그림 하나는 배에 있고 나머지 두 점은 추기경에게 팔려 교회의 높은 사람들이 볼 수 있도록 전시되어 있다고 털어놓는다. 배를 지키던 신도들은 신전 문을 열기만 하면 진정한 르네상스가 일어나 헤르메스의 가르침이 온 세상에 알려질 것이라고 한다.",
        links: ["leonardo"],
        sources: at(ACB_P35, [2043, 2459])
      },
      {
        id: "ev-acb-last-invite", year: 1506, month: 1, monthTo: 6, game: "acb",
        title: "마지막 남은 초대장",
        summary: "어쌔신 크리드: 브라더후드의 '다 빈치의 행방불명' 기억이다. [[claudia|클라우디아]]는 [[ezio|에지오]]에게 오늘 이따가 [[castel-sant-angelo|산탄젤로 성]]에서 다 빈치 그림의 비공개 전시회가 열린다고 알려 준다. 초대장이 있으면 아래층에 들어갈 수 있고 높은 층에는 추기경만 올라갈 수 있다며, 아가씨들 몇 명이 같이 가 줄 것이라고 한다. 초대장이 있다는 곳에서 초대장을 찾지 못한 에지오는 초대장을 배달하러 가던 사람에게서 그것을 빼앗는다.",
        links: ["leonardo"],
        sources: at(ACB_P36, [17, 406])
      },
      {
        id: "ev-acb-exhibition", year: 1506, month: 1, monthTo: 6, game: "acb",
        title: "산탄젤로 성의 전시회",
        summary: "어쌔신 크리드: 브라더후드의 '다 빈치의 행방불명' 기억이다. [[ezio|에지오]]는 함께 온 아가씨들에게 안에 들어가면 훔칠 그림에 표시를 해 줄 테니 [[leonardo|레오나르도]]의 공방으로 가져오라고 하고, 초대장을 보여 주고 [[castel-sant-angelo|산탄젤로 성]]의 전시회에 들어간다. 전시 도중 추기경들을 위한 위층도 열린다. 에지오가 그림에 표시를 하자 아가씨들이 그림을 빼돌리고, 경비병들은 그림 두 점이 없어졌다며 도둑을 찾는다.",
        links: [],
        sources: at(ACB_P36, [406, 914])
      },
      {
        id: "ev-acb-decoding", year: 1506, month: 6, day: 22, game: "acb",
        title: "다 빈치의 그림 해독",
        brief: "[[salai|살라이]]의 조언으로 [[ezio|에지오]]는 [[eagle-vision|독수리의 눈]]으로 그림 속에 숨겨진 스케치들을 찾아 맞추고, 지하묘지 입구를 찾아낸다.",
        summary: "어쌔신 크리드: 브라더후드의 '다 빈치의 행방불명' 기억이다. 레오나르도의 공방에서 그림들을 살펴본 [[salai|살라이]]는 종이 한 장 없이 백지나 마찬가지라고 한다. [[leonardo|레오나르도]]가 연구 결과를 숨기지 않았느냐는 [[ezio|에지오]]의 물음에, 살라이는 그가 글씨를 거꾸로 쓸 때가 많았고 사라지는 잉크로도 실험을 했다며 에지오에게 그 힘을 쓰라고 한다. 에지오는 [[eagle-vision|독수리의 눈]]으로 그림마다 숨겨진 스케치를 찾아내고, 서로 이어지는 스케치들을 종이에 옮겨 맞춘다. 에지오는 불탄 그림들의 부분은 꼭 필요하지 않을 것 같다고 하고, 맞춘 지도에서 지하묘지 입구가 드러난다. 살라이는 레오나르도를 구해 달라고 하고, 에지오는 지하묘지로 향한다.",
        links: [],
        sources: at(ACB_P36, [914, 1396])
      },
      {
        id: "ev-acb-massimo", year: 1506, month: 6, day: 22, game: "acb",
        title: "마시모의 최후",
        brief: "지하묘지에서 [[hermeticists|헤르메스교]]의 [[massimo|마시모]]가 [[leonardo|레오나르도]]를 고문하며 신전 입구를 묻는다. [[ezio|에지오]]는 진리는 강요할 수 없다며 마시모를 처단한다.",
        summary: "어쌔신 크리드: 브라더후드의 '다 빈치의 행방불명' 기억이다. 지하묘지에서 [[massimo|마시모]]는 늘 소중히 여기던 이상에 왜 등을 돌렸느냐며 부하를 시켜 [[leonardo|레오나르도]]를 때리고 신전 입구의 위치를 묻는다. 마시모는 지식을 추구하기만 하고 이용하지 않으면 무슨 의미가 있느냐며, 사람들을 사회 계급과 왕국, 동물적 감정에서 해방해 모두가 진리를 얻게 하겠다고 한다. 그는 피타고라스의 단일자가 그 신전에 있으며, 모든 자연과 사물에 연결된 근원인 그 수로 인류의 마음과 영혼을 열어 지식으로 채울 수 있다고 한다. 레오나르도가 '하늘에서 이루어지듯, 지상에서도 이루어지리라'라고 하자 마시모는 [[hermeticists|헤르메스교]]의 선서라며 함께하면 인류를 신으로 만들 수 있다고 하지만, 레오나르도는 끝내 입구를 알려 주지 않는다. 나타난 [[ezio|에지오]]에게 마시모는 [[cesare-borgia|체자레 보르지아]]를 사로잡은 그가 레오나르도를 설득해 신전을 열게 하라고 하지만, 에지오는 자신의 신조에 따르면 그럴 수 없다고 한다. 에지오는 부하들을 쓰러뜨리고 마시모를 처단한다. 암살자는 지식의 적이냐는 마시모에게 에지오는 진리를 구하는 것은 자신의 선택에 의한 것이며 다른 사람들에게 강요한다고 되는 것이 아니라고 한다.",
        links: [],
        sources: at(ACB_P36, [1396, 1880])
      },
      {
        id: "ev-acb-pythagoras-temple", year: 1506, month: 6, day: 22, game: "acb",
        title: "피타고라스의 신전",
        brief: "[[ezio|에지오]]와 [[leonardo|레오나르도]]는 피타고라스 신전의 세 방을 지나 마지막 문을 연다. 벽에 떠오른 것은 좌표 '43 39 19 N 75 27 42 W'였고, 에지오는 [[cesare-borgia|체자레]]를 쫓아 나바라로 떠나기로 한다.",
        summary: "어쌔신 크리드: 브라더후드의 '다 빈치의 행방불명' 기억이다. 다친 [[leonardo|레오나르도]]는 그 수를 그냥 두면 또 다른 미친놈이 발견할 수 있다며 신전의 마지막 방에 이르기 전에는 나갈 수 없다고 하고, [[massimo|마시모]]를 보내 그림을 찾게 한 덕분에 그들의 진도를 많이 늦췄다고 한다. 두 사람은 피타고라스 학파의 사상을 따라 만든 세 개의 방을 지난다. 그 사이 [[ezio|에지오]]는 [[salai|살라이]]가 레오나르도의 조수로 적격이라며 인정한다고 하고, 레오나르도는 할 말을 잃는다. 마지막 방에서 나타난 받침대의 기호를 본 레오나르도는 [[temple-treasure|선악과]]가 자신에게 보여 준 기호라며 순서를 바로잡고, 문이 열린다. 안으로 들어간 에지오는 이 구조를 알 것 같다고 하고, 그가 받침대에 손을 대자 벽에 빛나는 기호들이 떠오른다. 레오나르도는 이것이 피타고라스 기호가 아니라며 '43 39 19 N 75 27 42 W'를 읽고, [[hermeticists|헤르메스교]] 놈들이 틀렸으며 이 숫자는 아무 의미가 없다고 한다. 에지오는 숫자만으로 세상을 바꿀 수는 없다며 [[cesare-borgia|체자레 보르지아]]와 해결할 일이 남았으니 나바레행 배를 빌리는 것을 도와 달라고 하고, 그것은 우리 것이 아니라고 한다. 무엇을 숨기느냐는 레오나르도에게 에지오는 요즘 무엇을 연구하느냐고 묻는다. 레오나르도는 해부 연구를 시작했고, 루이 12세가 자신을 기술자로 고용하려는 것 같으며, [[villa-auditore|빌라]] 화재로 잃은 성 요한을 살라이를 모델로 다시 그릴 생각이라고 한다.",
        links: ["vault"],
        sources: at(ACB_P36, [1876, 2945])
      },
      {
        id: "ev-acr-letter", year: 1511, month: 3, game: "acr",
        title: "클라우디아에게 보내는 편지",
        brief: "1511년 [[ezio|에지오]]는 [[claudia|클라우디아]]에게 [[altair|알타이어]]가 남긴 [[masyaf|마샤프]]의 도서관을 찾으러 왔다는 편지를 쓴다. 마샤프에서 [[templars|템플 기사단]]에게 붙잡혀 목이 매달릴 뻔하지만 빠져나온다.",
        summary: "어쌔신 크리드: 레벨레이션의 첫 기억이다. [[ezio|에지오]]는 여동생 [[claudia|클라우디아]]에게 보내는 편지에서, [[acre|에이커]]에서 일주일째 안전하게 머물고 있지만 마샤프로 가는 길에 외지에서 온 용병과 도적들이 넘친다는 경고를 들었다고 쓴다. 10개월 전 아버지가 찾지 못했던 것을 찾으려 [[rome|로마]]를 떠났으며, 자신이 태어나기도 전에 쓰인 편지에는 [[masyaf|마샤프]] 성벽 아래에 숨겨진 도서관, 지혜로 가득 찬 성소의 기록이 있다는 것이다. 그는 그곳에서 무엇을 찾을지, 열성 [[templars|템플 기사단]]이 기다릴지 두려워하며, 마샤프가 암살자들의 고향이 아니게 된 지도 거의 300년이 지났다고 한다. 우리의 투쟁이 혼돈을 향해 가는 것 같아 두렵고 이제는 해답보다 의문이 더 많다며, 위대한 [[altair|알타이어]]가 남긴 지혜에서 대답을 찾으려 왔다고 쓴다. 자신에게 무슨 일이 생기면 복수나 보복이 아니라 진실을 찾기 위한 싸움을 계속하라고 당부한다. 마샤프에 이른 에지오는 템플 기사단과 싸우다 붙잡혀 요새의 탑에서 목이 매달릴 뻔하지만 빠져나온다.",
        links: [],
        sources: at(ACR_P2, [53, 225])
      },
      {
        id: "ev-acr-narrow-escape", year: 1511, yearVerified: true, month: 3, game: "acr",
        title: "아슬아슬한 탈출",
        summary: "화면에 '마샤프 1511년 3월'이 나온다. 교수대에서 빠져나온 [[ezio|에지오]]는 검을 되찾고 [[templars|템플 기사단]] 병사들과 싸우며, [[altair|알타이어]]의 환영을 따라 [[masyaf|마샤프]] 요새를 오른다. 꼭대기에서 아래로 뛰어내린 그는 요새 아래의 통로로 들어간다.",
        links: [],
        sources: at(ACR_P2, [226, 597])
      },
      {
        id: "ev-acr-masyaf-door", year: 1511, yearVerified: true, month: 3, game: "acr",
        title: "마샤프 지하의 문",
        brief: "[[masyaf|마샤프]] 지하에서 [[ezio|에지오]]는 [[templars|템플 기사단]]이 열지 못한 거대한 문과 열쇠 구멍을 찾는다. 나머지 열쇠의 단서는 대장 [[leandros|레안드로스]]가 가진 일지에 있었다.",
        summary: "[[masyaf|마샤프]] 요새 아래에서 [[ezio|에지오]]는 거대한 문을 부수려던 경비병들을 처치하고, 문 앞에 남은 일꾼에게 무슨 일을 하느냐고 묻는다. 일꾼은 가족이 있는 노동자일 뿐이라며 자비를 빌고, 이 방을 찾는 데 1년, 문을 여는 데 석 달을 보냈지만 이 돌은 강철보다 단단해 작은 틈도 못 냈다고 한다. 에지오는 이 문이 세상의 모든 금보다 더 가치 있는 것을 지키고 있다고 하고, 문에서 열쇠 구멍을 찾아낸다. 일꾼은 [[templars|템플 기사단]]이 오스만 술탄의 궁전 아래에서 열쇠 하나를 찾았고, 나머지는 그 멍청한 대장이 늘 가지고 다니는 무언가의 일지에 나와 있을 거라고 한다. 에지오는 그에게 집에 가서 정직한 사람과 일하라고 한다. 밖으로 나온 에지오는 암살자에게 절대 책을 넘겨서는 안 되며 [[leandros|레안드로스]] 대장을 마을까지 호위해야 한다는 경비병들의 말을 엿듣고 뒤를 밟는다. 레안드로스는 암살자를 죽이기 전에는 아무도 떠날 수 없다고 외치지만, 에지오가 따라붙자 달아난다.",
        links: [],
        sources: at(ACR_P2, [597, 960])
      },
      {
        id: "ev-acr-hard-ride", year: 1511, yearVerified: true, month: 3, game: "acr",
        title: "험난한 경주",
        summary: "[[ezio|에지오]]는 달아나는 [[leandros|레안드로스]]의 마차에 매달려 쫓아가다가, 다른 마차를 빼앗아 그를 뒤쫓는다. 레안드로스는 마차를 바짝 붙이며 에지오를 떨쳐 내려 하고, 추격 끝에 일어난 폭발로 에지오는 절벽 아래로 떨어진다.",
        links: [],
        sources: at(ACR_P2, [960, 1317])
      },
      {
        id: "ev-acr-leandros", year: 1511, yearVerified: true, month: 3, game: "acr",
        title: "상처받은 독수리",
        brief: "[[ezio|에지오]]는 [[leandros|레안드로스]]를 쫓아가 처단하고 [[niccolo-polo|니콜로 폴로]]의 일지를 손에 넣는다. 레안드로스는 [[templars|템플 기사단]]이 '대신전'으로 가는 길을 찾고 있다는 말을 남긴다.",
        summary: "절벽을 기어오른 [[ezio|에지오]]를 본 [[leandros|레안드로스]]는 다 죽어 가는 것처럼 보인다며, 그의 목을 가져오지 않으면 부하들을 계곡에 던져 버리겠다고 한다. 에지오는 병사들이 지키는 마을을 지나 레안드로스를 따라잡고, 레안드로스는 에지오가 전설처럼 강한 것인지 자신이 술주정뱅이 군대를 이끄는 것인지 모르겠다고 외친다. 탑 꼭대기에서 에지오는 레안드로스를 찌르고, 그가 가진 책이 어디 있느냐고 묻는다. 레안드로스는 [[niccolo-polo|니콜로 폴로]]의 일지를 가져가 봤자 소용없다며, 이미 [[masyaf|마샤프]] 열쇠 하나를 찾았고 본거지에 거의 도착했을 것이라고 한다. 에지오가 도서관에 있는 것은 레안드로스의 것도 [[templars|템플 기사단]]의 것도 아니라고 하자, 레안드로스는 [[altair|알타이어]]의 책은 가져도 좋다며 자신들은 대신전으로 가는 방향만 필요할 뿐이라고 한다. 대신전에 대해 자세히 말하라는 에지오의 다그침에도 그는 숨을 거두고, 에지오는 그의 시신에서 일지를 거둔다.",
        links: [],
        sources: at(ACR_P2, [1317, 2111])
      },
      {
        id: "ev-acr-letter2", year: 1511, month: 5, game: "acr",
        title: "다섯 개의 열쇠",
        brief: "[[ezio|에지오]]는 [[claudia|클라우디아]]에게 [[masyaf|마샤프]]가 [[templars|템플 기사단]]에게 점령되었으며, [[altair|알타이어]]의 도서관에 들어가려면 [[niccolo-polo|니콜로 폴로]]가 숨긴 다섯 열쇠가 필요하다고 쓴다.",
        summary: "어쌔신 크리드: 레벨레이션의 기억이다. [[ezio|에지오]]는 [[claudia|클라우디아]]에게 보내는 편지에서, [[masyaf|마샤프]]는 이미 [[templars|템플 기사단]]에게 점령당했고 그들은 [[altair|알타이어]]의 도서관에 감춰진 비밀, 그들이 대신전이라 부르는 곳으로 인도할 것이라 믿는 비밀을 찾으려 한다고 쓴다. 맞든 아니든 도서관은 실재하며, 직접 문을 확인했지만 들어갈 수 없었다고 한다. 들어가려면 300년 전 [[niccolo-polo|니콜로 폴로]]가 [[constantinople|콘스탄티노플]]에 숨긴 다섯 개의 열쇠가 반드시 필요하며, 템플 기사단은 이미 하나를 가지고 있다고 쓴다.",
        links: [],
        sources: at(ACR_P4, [12, 63])
      },
      {
        id: "ev-acr-constantinople", year: 1511, yearVerified: true, month: 5, game: "acr",
        title: "콘스탄티노플 도착",
        brief: "1511년 5월 [[constantinople|콘스탄티노플]]에 도착한 [[ezio|에지오]]는 배에서 [[suleiman|쉴레이만]] 왕자와 이야기를 나누고, [[yusuf-tazim|유수프 타짐]]의 안내를 받는다. 비잔티움 [[templars|템플 기사단]]의 세력이 커지고 있었다.",
        summary: "화면에 '콘스탄티노플 1511년 5월'이 나온다. 배를 타고 [[constantinople|콘스탄티노플]]에 도착한 [[ezio|에지오]]는 한 젊은 학생과 이야기를 나눈다. 이 학생은 뒤에 [[suleiman|쉴레이만 왕자]]로 밝혀진다. 에지오는 1년 전 영감을 찾아 [[rome|로마]]를 떠났으며, 어릴 적 아버지가 콘스탄티노플의 몰락에 대해 이야기해 준 적이 있다고 하고, 학생은 콘스탄티노폴리스 점령을 말하는 것이냐며 이야기의 교훈은 말하는 사람의 성격을 닮는다고 답한다. 배에서 내린 에지오를 [[yusuf-tazim|유수프 타짐]]이 '마스터이자 멘토' 에지오라 부르며 맞이하고, 갈라타 지구를 안내한다. 유수프는 이곳이 유럽과 아시아 고아들의 집이었고 그 다양함 덕분에 암살자들이 본거지로 삼고 있다고 한다. 그는 5년 전만 해도 [[templars|템플 기사단]]은 비잔티움 제국의 부활을 꿈꾸는 소수에 불과했지만 날로 늘어나고 있으며, [[bayezid|술탄 베야지트]]가 물러나면 극단적인 행동을 할지도 모른다고 한다. 술탄에게는 분노에 찬 왕자가 둘이나 있다고도 한다. 템플 기사단이 습격해 오자 두 사람은 함께 싸우고, 오스만 병사들도 비잔티움 깡패들을 공격한다. 유수프에 따르면 비잔티움 제국 시절에는 암살자들이 발견되는 즉시 처형되었지만, 이제는 오랜만에 이곳에서 힘을 갖게 되었다.",
        links: [],
        sources: at(ACR_P4, [64, 553])
      },
      {
        id: "ev-acr-hookblade", year: 1511, yearVerified: true, month: 5, game: "acr",
        title: "갈고리 암살검",
        brief: "[[yusuf-tazim|유수프]]는 [[ezio|에지오]]를 갈라타의 암살자들에게 소개하고, 비잔티움 [[templars|템플 기사단]]의 내력을 들려주며 갈고리 암살검 쓰는 법을 가르친다.",
        summary: "갈라타의 [[assassins|암살단]] 본거지에서 [[yusuf-tazim|유수프]]는 [[ezio|에지오]]를 '또 다른 가족'인 암살자들에게 소개하고, 오는 길에 습격당한 현장을 정리하게 한다. 그는 에지오의 무기와 갑옷 상태가 안쓰럽다며 근처의 친구 대장간을 알려 준다. 장비를 손보고 돌아온 에지오가 [[templars|템플 기사단]]에 대해 묻자, 유수프는 그들이 60년 전 멸망한 비잔티움 제국의 마지막 황제 콘스탄티누스 11세를 따르던 자들의 남은 핏줄이지만 지금 누가 이끄는지는 모른다고 한다. 유수프는 에지오에게 갈고리 암살검을 건네며 지붕 위에서 쓰는 법과 '걸고 달리기'를 가르친다. 이어 [[constantinople|콘스탄티노플]]이 내려다보이는 곳에서 유수프는 이 도시가 세계의 교차점이며 여러 시대에 걸쳐 많은 이들이 다스렸지만 완전히 정복된 적은 없다고 하고, 에지오는 집이라 부를 만한 곳이라고 한다.",
        links: [],
        sources: at(ACR_P4, [553, 1175])
      },
      {
        id: "ev-acr-den-defense", year: 1511, month: 5, game: "acr",
        title: "갈라타 은신처 방어",
        brief: "갈라타와 그랜드 바자 은신처가 동시에 공격받자, [[ezio|에지오]]는 갈라타를 맡아 [[templars|템플 기사단]]을 막아 낸다.",
        summary: "[[ezio|에지오]]가 갈고리 암살검에 감탄하는 사이, 한 암살자가 [[yusuf-tazim|유수프]]에게 갈라타와 그랜드 바자 두 곳이 공격받고 있다고 알린다. 유수프는 지붕 위 줄을 타는 법과 [[templars|템플 기사단]] 정찰병을 처치하는 법을 보여 준 뒤, 자신은 바자로 갈 테니 에지오에게 갈라타 은신처를 맡아 달라고 한다. 에지오는 은신처의 암살자들에게 선봉대는 물리쳤지만 증원 부대가 몰려온다는 말을 듣고, 지붕 위에 암살자들을 배치해 템플 기사단의 공격을 막아 낸다. 그는 템플 기사단이 다시 오면 알려 달라며, 자신은 그랜드 바자 은신처에서 유수프와 함께 있겠다고 한다.",
        links: ["constantinople"],
        sources: at(ACR_P5, [8, 690])
      },
      {
        id: "ev-acr-den-assault", year: 1511, month: 5, game: "acr",
        title: "그랜드 바자 은신처 탈환",
        brief: "[[ezio|에지오]]와 [[yusuf-tazim|유수프]]는 빼앗긴 그랜드 바자 은신처를 함께 되찾는다. 유수프는 [[bayezid|술탄 베야지트]]가 아들 [[selim|셀림]]과 전쟁 중이라고 알려 준다.",
        summary: "새 친구들과 함께 있던 [[yusuf-tazim|유수프]]는 [[ezio|에지오]]에게 결혼식에 늦은 신랑처럼 싸운다고 하고, 에지오는 벌써 25년째 싸우고 있다고 답한다. 유수프는 바자의 은신처를 지키기엔 늦었지만 군세가 두 배가 되었으니 함께 되찾자고 한다. 그는 [[templars|템플 기사단]]이 구역을 장악하면 배너를 걸고 상인들을 갈취한다고 하고, [[bayezid|술탄 베야지트]]는 도시 북서쪽 멀리서 아들 [[selim|셀림]]과 전쟁 중이며 지진이 일어난 뒤로 몇 년째 이곳을 떠나 있다고 한다. 유수프는 중국인에게서 배운 폭탄으로 적의 주의를 흩뜨리는 법을 보여 주고, 템플 기사단은 [[assassins|암살단]] 은신처를 빼앗으면 늘 담당 지휘관을 남겨 둔다고 알려 준다. 에지오는 템플 기사단 대장을 찾아 처치하고 탑에 올라 신호탄을 밝혀, 은신처를 되찾는다.",
        links: ["constantinople"],
        sources: at(ACR_P5, [760, 1294])
      },
      {
        id: "ev-acr-letter3", year: 1511, month: 5, game: "acr",
        title: "이스탄불의 유수프",
        summary: "어쌔신 크리드: 레벨레이션의 기억이다. [[ezio|에지오]]는 [[claudia|클라우디아]]에게 보내는 편지에서, 투르크인들이 이스탄불이라 부르는 [[constantinople|콘스탄티노폴리스]]는 자신 같은 사람도 환영해 주는 다양하고 화려한 도시이며 유능한 [[yusuf-tazim|유수프]]라는 전사가 이곳 암살자들을 이끌고 있다고 쓴다. 하지만 비잔티움 [[templars|템플 기사단]]의 반란 조직이 남아 있어 [[masyaf|마샤프]] 열쇠를 찾는 일이 늦어지고 있다며, 힘이 닿는 데까지 [[niccolo-polo|니콜로 폴로]]의 교역소를 찾아 열쇠의 단서를 잡겠다고 한다.",
        links: [],
        sources: at(ACR_P7, [13, 62])
      },
      {
        id: "ev-acr-prisoner", year: 1511, month: 5, game: "acr",
        title: "죄수와 새 암살자",
        brief: "은신처를 되찾은 뒤 [[ezio|에지오]]는 굶주려 과일을 훔쳤다 갇힌 사람을 풀어 주고, 그를 첫 신병으로 받아들인다.",
        summary: "은신처를 되찾은 [[yusuf-tazim|유수프]]는 [[ezio|에지오]]에게 승리했지만 동료 몇을 잃었다고 하고, 에지오는 작은 이득에 비해 너무 큰 희생이라고 한다. 유수프는 [[templars|템플 기사단]]의 공격에 시달리는 사람들을 설득해 새 암살자로 들일 수 있겠느냐고 묻고, 에지오는 이 은신처는 훈련에 적당하지 않다고 한다. 에지오는 굶주려 과일을 훔쳤다가 갇힌 사람의 부탁으로 감옥 열쇠를 가져다 풀어 주고, 그는 자신이 등쳐먹은 상인에게 같은 친절을 베풀겠다고 한다. 에지오는 양심의 가책을 덜고 나면 조직에 들어오라고 하고, 그는 첫 신병이 된다.",
        links: [],
        sources: at(ACR_P7, [83, 601])
      },
      {
        id: "ev-acr-vali", year: 1511, month: 5, game: "acr",
        title: "감시병",
        brief: "사라지는 암살자들을 조사하던 [[ezio|에지오]]는 수상한 남자를 쫓는다. 그는 한때 암살자였던 [[vali|발리]]였다.",
        summary: "한 견습 암살자가 [[ezio|에지오]]에게 지난 달 많은 암살자가 사라졌다며, 서쪽 공원에 숨어 기다리면 직접 확인할 수 있을 거라고 한다. 에지오는 견습생들에게 주변을 잘 살피라고 하고, 수상한 남자를 쫓아가지만 그는 '오직 바보만이 싸우지 않는다'며 맞서다 달아난다. 견습생은 자존심이 상했다며 그의 이름이 [[vali|발리]]이고 한때 암살자였다고 알려 주고, 그가 잡히거나 죽을 때까지 이 도시에서 누구도 안전하지 않을 거라고 한다. 에지오는 충분히 훈련받을 때까지 그와 정면으로 맞서지 말고 기술을 향상시키는 데 집중하라고 한다.",
        links: [],
        sources: at(ACR_P7, [601, 1058])
      },
      {
        id: "ev-acr-bomb-crafting", year: 1511, month: 5, game: "acr",
        title: "폭탄 제조와 니콜로 폴로의 일지",
        brief: "[[yusuf-tazim|유수프]]에게 폭탄 만드는 법을 배운 [[ezio|에지오]]는 [[niccolo-polo|니콜로 폴로]]의 일지에 [[altair|알타이어]]의 열쇠 다섯 개가 나온다고 알린다. [[piri-reis|피리 레이스]]는 폴로의 옛 교역소 위치를 알려 준다.",
        summary: "피해를 묻는 [[ezio|에지오]]에게 [[yusuf-tazim|유수프]]는 비잔티움 [[templars|템플 기사단]]은 불청객이지만 점거한 곳을 온전히 보존하려 하는 괜찮은 임차인이라고 한다. 유수프는 약속대로 폭탄 만드는 법을 가르쳐 주고, 폭탄 재료를 도시 곳곳에서 찾을 수 있다고 한다. 에지오가 [[niccolo-polo|니콜로 폴로]]의 '비밀 십자군'이라는 일지를 보여 주자, 유수프는 마르코 폴로의 아버지냐고 묻는다. 에지오는 [[masyaf|마샤프]]의 템플 기사단에게서 찾은 이 일지에 [[altair|알타이어]]의 도서관 열쇠 다섯 개가 나오며, 니콜로가 그것을 가져가 어딘가에 숨겼다고 한다. 템플 기사단은 이미 하나를 [[topkapi|톱카프 궁전]]에서 찾았고, 에지오는 그것을 되찾고 나머지 넷도 찾아야 한다고 한다. 에지오가 옛 폴로 교역소부터 찾겠다고 하자, 유수프는 바자의 [[piri-reis|피리 레이스]]가 방향을 알려 주고 폭탄 제조법도 가르쳐 줄 거라고 한다. 피리 레이스는 에지오를 유수프가 시끄럽게 떠들던 [[florence|피렌체]] 사람이라며 알아보고, 폴로의 옛 교역소가 [[hagia-sophia|아야소피아]] 서쪽에 있다고 지도에 짚어 준다. 그는 해군 항해사였고 지금은 지도 제작을 위해 잠시 나와 있으며, 군에서 포격과 폭발물을 배웠고 암살자들을 돕고 있다고 한다.",
        links: [],
        sources: at(ACR_P7, [1058, 1465])
      },
      {
        id: "ev-acr-sofia", year: 1511, month: 6, day: 22, game: "acr",
        title: "소피아 사르토",
        brief: "[[ezio|에지오]]는 [[niccolo-polo|니콜로 폴로]]의 옛 교역소에서 책방을 하는 [[sofia-sartor|소피아 사르토]]를 만나고, 가게 안에서 드러난 숨겨진 통로로 내려간다.",
        summary: "[[niccolo-polo|니콜로 폴로]]의 옛 교역소를 찾아간 [[ezio|에지오]]는 그곳에서 책방을 하는 [[sofia-sartor|소피아 사르토]]를 만난다. 에지오는 로도스 섬에서 같은 배를 타고 왔다며 자신을 소개한다. 소피아는 어릴 때 부모와 함께 이곳에 살다가 [[venice|베네치아]]와 오스만의 전쟁으로 떠났지만 언젠가 돌아올 줄 알았다고 한다. 가게 안에서 숨겨진 통로가 드러나자 소피아는 누가 이런 걸 두었느냐며 놀라고, 에지오는 자신이 누구냐는 물음에 그녀의 삶에서 가장 흥미로운 남자일 뿐이라고 답한 뒤 통로로 내려간다.",
        links: [],
        sources: at(ACR_P8, [45, 150])
      },
      {
        id: "ev-acr-cistern-key", year: 1511, month: 6, day: 22, game: "acr",
        title: "예레바탄 저수지와 첫 마샤프 열쇠",
        summary: "통로는 예레바탄 저수지로 이어진다. 그곳을 뒤지던 [[templars|템플 기사단]] 병사들은 그랜드마스터가 열쇠를 찾은 뒤로 열세 달째 하수도를 뒤지고 있으며, 그랜드마스터도 열쇠들이 이 도시 어딘가에 있다는 것밖에 모른다고 투덜댄다. [[ezio|에지오]]는 병사들을 피해 저수지 깊숙이 들어가, [[niccolo-polo|니콜로 폴로]]가 숨겨 둔 [[masyaf|마샤프]] 열쇠 하나를 손에 넣는다.",
        links: [],
        sources: at(ACR_P8, [150, 1211])
      },
      {
        id: "ev-acr-sofia-map", year: 1511, month: 6, day: 22, game: "acr",
        title: "니콜로 폴로의 지도",
        brief: "[[ezio|에지오]]는 저수지에서 찾은 [[niccolo-polo|니콜로 폴로]]의 지도를 [[sofia-sartor|소피아]]에게 보여 주고, 숨겨진 책들을 찾도록 해독을 부탁한다. 찾은 열쇠 하나는 [[assassins|암살단]] 본부에 보관한다.",
        summary: "돌아온 [[ezio|에지오]]는 [[sofia-sartor|소피아]]에게 저수지에서 찾은 지도를 보여 준다. 소피아는 여백의 낯선 문양과 책 제목들을 보고, 천 년이 넘도록 보기 어려웠던 희귀한 책들이라며 놀란다. 에지오는 [[niccolo-polo|니콜로 폴로]]가 책들을 도시 곳곳에 숨겼고 지도가 그 위치를 알려 줄 것이라며, 먼저 세 권을 찾아야 나머지의 단서가 나올 거라고 한다. 다른 열쇠는 [[topkapi|톱카프 궁전]] 아래에서 이걸 읽을 수 없는 자들이 찾았다고 하고, 지도를 해독해 책을 찾게 도와 달라고 부탁한다. 소피아는 일이 끝나면 책을 빌려 달라며 함께하기로 한다. 이어 [[yusuf-tazim|유수프]]에게 에지오는 이것이 [[altair|알타이어]]의 다섯 열쇠 중 하나라고 보여 주고, [[assassins|암살단]] 본부에 보관하기로 한다. 유수프는 바자의 도둑들, 무기고 근처의 용병들, 콘스탄틴 구역의 로마니들을 아군으로 끌어모으고 있다고 하고, 에지오는 예전에 계약을 맺은 적이 있다며 로마니들과는 자신이 이야기해 보겠다고 한다. 유수프는 바쁠 때는 암살단의 터널 네트워크를 이용하라고 알려 준다.",
        links: ["masyaf"],
        sources: at(ACR_P8, [1211, 1365])
      },
      {
        id: "ev-acr-romani-curse", year: 1511, month: 6, monthTo: 8, game: "acr",
        title: "로마니의 저주",
        brief: "[[ezio|에지오]]는 비잔티움에게 돈을 빼앗긴 로마니를 도와 병사들을 처치하고 돈을 되찾아 준다. 로마니는 앞으로 에지오를 돕기로 한다.",
        summary: "[[ezio|에지오]]는 콘스탄틴 구역의 로마니를 찾아간다. 로마니의 우두머리는 오늘 비잔티움 놈들이 일 년 수입의 절반을 가져갔다며, 수 세기 동안 마녀와 마법사라는 딱지가 붙어 모략을 당해 왔지만 이제는 그 거짓말을 받아들이겠다고 한다. 그녀의 계획은 동전 상자에 손댄 자들을 이교도의 저주에 걸린 것처럼 하나씩 죽이는 것으로, 로마니의 저주가 오히려 축복이 되어 사람들이 자신들을 내버려 둘 것이라는 생각이다. 에지오는 로마니들과 함께 상자를 옮기는 [[templars|템플 기사단]] 병사들을 처치하고 돈을 되찾아 주고, 로마니는 앞으로 필요한 게 있으면 언제든 말하라고 한다.",
        links: ["constantinople"],
        sources: at(ACR_P9, [133, 906])
      },
      {
        id: "ev-acr-vali-death", year: 1511, month: 6, monthTo: 8, game: "acr",
        title: "발리의 최후",
        brief: "[[vali|발리]]가 암살자들을 납치해 [[assassins|암살단]]의 자산을 넘기라고 요구한다. [[ezio|에지오]]는 인질들을 구하고, 발리는 암살단이 자신의 고향 왈라키아를 지켜 주지 않았다며 숨진다.",
        summary: "견습 암살자는 [[ezio|에지오]]에게 [[vali|발리]]가 아침에 은신처에서 형제 두 명을 납치했으며, 이제 [[assassins|암살단]]의 자산을 [[templars|템플 기사단]]에게 넘기라고 요구하고 있다고 알린다. 에지오는 인질을 무기로 쓰는 자와는 협상하지 않는다며 그들을 찾아 처단하겠다고 하고, 갈라타 곳곳에서 납치된 암살자들을 구한다. 구출된 암살자는 이것이 암살자들을 본부에서 끌어내려는 계략이었고 발리가 지금 본부로 가고 있다고 알린다. 본부에 나타난 발리는 에지오 혼자서는 이 도시를 구할 수 없다며 달아나고, 지붕 위에서 뒤따르던 견습생이 그를 처치한다. 발리는 한때 암살단의 신념이 자신에게 전부였지만, 투르크가 왈라키아로 진군했을 때 암살단은 침략을 막기 위해 아무것도 하지 않았다며, 사람의 철학이 그의 집과 가족을 지켜 줄 수 없다면 무엇 때문에 믿어야 하느냐고 말하고 숨진다.",
        links: ["constantinople"],
        sources: at(ACR_P9, [1426, 1950])
      },
      {
        id: "ev-acr-letter4", year: 1511, month: 6, monthTo: 8, game: "acr",
        title: "열쇠 하나와 지도",
        summary: "어쌔신 크리드: 레벨레이션의 기억이다. [[ezio|에지오]]는 [[claudia|클라우디아]]에게 보내는 편지에서, 드디어 [[masyaf|마샤프]] 열쇠 하나를 찾았고 다른 열쇠의 소재를 알려 줄 신호와 문양으로 암호화된 지도도 찾았다고 쓴다. 자신은 풀 수 없지만 해독을 도와줄 [[venice|베네치아]] 여성을 만났다고 한다. [[templars|템플 기사단]]이 열쇠 하나를 가지고 있어 되찾으려면 암살자들 이상의 도움이 필요하며, 오스만 정부에 친구를 만들 수 있다면 이 도시의 비밀에 더 가까이 갈 수 있을 것이라고 쓴다.",
        links: ["sofia-sartor"],
        sources: at(ACR_P10, [17, 60])
      },
      {
        id: "ev-acr-princes-banquet", year: 1511, month: 8, day: 4, game: "acr",
        title: "왕자의 연회",
        brief: "[[ezio|에지오]]와 [[yusuf-tazim|유수프]]는 악사로 변장해 [[topkapi|톱카프 궁전]] 연회를 습격한 비잔티움 무리를 막고, 배에서 만났던 학생이 [[suleiman|쉴레이만]] 왕자였음을 알게 된다.",
        summary: "[[yusuf-tazim|유수프]]는 [[suleiman|쉴레이만]] 왕자가 순례에서 돌아오자 비잔티움 [[templars|템플 기사단]]이 [[topkapi|톱카프 궁전]]에 침입하려 하며, 습격한다면 오늘 밤 왕자가 연 문화 전시회를 노릴 것이라고 알린다. 유수프는 오스만의 일에 끼어들 필요가 없다고 하지만, [[ezio|에지오]]는 비잔티움이 톱카프 궁전 아래에서 열쇠를 찾았으니 어떻게 찾았는지 알고 싶다며 함께 간다. 두 사람은 악사로 변장해 궁전에 들어가 정원 곳곳의 비잔티움 무리를 처치한다. 유수프는 술탄의 손자이자 케페의 수장인 열일곱 살의 쉴레이만과, 술탄의 총애를 받으며 술탄이 되려고 준비하는 그의 삼촌 [[ahmet|아메드]] 왕자를 알려 주고, 에지오는 쉴레이만이 배에서 만난 학생이었음을 알아본다. 쉴레이만이 습격을 받자 에지오가 구하고, 쉴레이만은 그를 '잘생긴 음악가'라 부르며 자신을 소개한다. 쉴레이만은 [[janissaries|예니체리]] 병사에게 대장이 누구냐고 묻고, 대장 [[tarik-barleti|타릭 바레티]]가 자리를 비웠다는 말에 그를 디반으로 불러오게 한다. 그는 타릭이 술탄의 정예 부대 예니체리의 대장이라고 알려 주고, 에지오에게 의견을 듣고 싶다며 다시 만나자고 한다.",
        links: ["constantinople"],
        sources: at(ACR_P10, [123, 1167])
      },
      {
        id: "ev-acr-uneasy-meeting", year: 1511, month: 8, day: 4, game: "acr",
        title: "쉽지 않은 만남",
        brief: "[[suleiman|쉴레이만]]의 주선으로 [[ezio|에지오]]는 [[ahmet|아메드]] 왕자와 [[janissaries|예니체리]] 대장 [[tarik-barleti|타릭]]의 만남을 엿본다. 아메드는 습격을 막지 못한 타릭을 반역자로 의심한다.",
        summary: "[[suleiman|쉴레이만]]은 [[ezio|에지오]]에게 삼촌 [[ahmet|아메드]]와 [[janissaries|예니체리]] 대장 [[tarik-barleti|타릭 바레티]]의 만남을 준비했다며, 예니체리는 할아버지 술탄에게 충성하지만 다음 술탄으로 아메드를 정한 것에 불만이 있고 아버지 [[selim|셀림]]을 지지한다고 한다. 비잔티움을 찾는 것을 도와 달라는 부탁에 에지오는 목적이 같은 한 돕겠다고 하고, 탑 꼭대기의 비밀 방에서 만남을 지켜본다. 아메드는 타릭의 무능함이 반역에 가깝다며 오늘 예니체리가 이탈리아 류트 악사에게 밀렸다고 꾸짖고, 쉴레이만은 자신이 직접 조사하겠다고 한다. 아메드는 이 공격이 자신을 무능해 보이게 하려는 것이냐며 타릭을 의심하고, 아버지가 형이 아니라 자신을 다음 술탄으로 지목했다고 한다. 타릭은 반역자로 고발당할 만큼 타락하지 않았다며, 아메드는 전쟁 때는 근심만 하고 신앙 없는 자들과는 형제애를 운운하는 약한 사람이라 철학자로는 괜찮을지 몰라도 술탄의 그릇은 아니라고 답한다. 쉴레이만은 타릭이 강하고 명예롭지만 야망이 있으며 아버지에게 충성한다고 하고, 에지오는 그가 궁전을 비잔티움의 습격에서 지키지 못한 것이 주목할 부분이라고 한다. 쉴레이만은 바자 주변에서 지내는 타릭과 예니체리를 지켜보라고 한다.",
        links: [],
        sources: at(ACR_P10, [1167, 1409])
      },
      {
        id: "ev-acr-fourth-part", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "세상의 네 번째 부분",
        brief: "[[ezio|에지오]]는 [[duccio|두치오]]를 쫓아내고 [[sofia-sartor|소피아]]의 소포를 찾아 준다. 소포는 신대륙이 그려진 발트제뮐러 지도였고, 소피아는 첫 번째 책의 위치를 알려 준다.",
        summary: "부두에서 [[duccio|두치오]]가 [[sofia-sartor|소피아]]에게 수작을 걸다가 [[ezio|에지오]]를 보고 달아난다. 에지오는 그가 몇 년 전 여동생에게 집적댔던 개 같은 놈이라고 소개한다. 소피아는 소포를 받으러 왔지만 선장의 서류가 제대로 되지 않아 하루 종일 기다리고 있다고 하고, 에지오는 규칙을 우회할 방법을 안다며 소포를 찾아다 그녀의 가게로 가져간다. 소포는 마르틴 발트제뮐러의 지도 인쇄본으로, 소피아는 아메리고 베스푸치가 기록한 새로운 땅을 보여 주고 에지오는 불쌍한 크리스토퍼 콜럼버스라며 역사는 엉뚱하게 흘러간다고 한다. 소피아는 약속대로 해독한 지도로 첫 번째 책의 위치를 알려 주며, 세상이 잃어버린 지식인 이 책들을 꼭 다시 찾아야 하고 사본을 만들고 싶다고 한다.",
        links: [],
        sources: at(ACR_P11, [63, 564])
      },
      {
        id: "ev-acr-galata-key", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "신호와 문양, 그리고 갈라타 탑",
        summary: "[[ezio|에지오]]는 [[sofia-sartor|소피아]]가 알려 준 곳에서 [[niccolo-polo|니콜로 폴로]]가 숨긴 첫 번째 책을 찾고, 그 단서를 따라 갈라타 탑의 비밀 통로로 들어간다. 탑 아래 지하를 지난 에지오는 두 번째 [[masyaf|마샤프]] 열쇠를 손에 넣는다.",
        links: ["constantinople"],
        sources: at(ACR_P11, [564, 1460])
      },
      {
        id: "ev-acr-letter5", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "쉴레이만과의 친분",
        brief: "[[ezio|에지오]]는 [[claudia|클라우디아]]에게 [[suleiman|쉴레이만]] 왕자와 친분을 맺고 [[janissaries|예니체리]] 안의 [[templars|템플 기사단]]을 조사하고 있으며, [[sofia-sartor|소피아]]와 함께하는 게 행복하다고 쓴다.",
        summary: "어쌔신 크리드: 레벨레이션의 기억이다. [[ezio|에지오]]는 [[claudia|클라우디아]]에게 보내는 편지에서, 나이에 걸맞지 않게 강하고 명석한 오스만 왕자 [[suleiman|쉴레이만]]과 친분을 맺었으며 그의 제안에 따라 [[janissaries|예니체리]] 안에 숨어 있을지 모르는 [[templars|템플 기사단]]을 조사하고 있다고 쓴다. 운이 따른다면 그들이 템플 기사단의 핵심 지도층에게 자신을 인도할 것이라고 한다. 그동안 [[venice|베네치아]] 여인 [[sofia-sartor|소피아 사르토]]가 숨겨진 [[masyaf|마샤프]] 열쇠를 찾는 것을 돕고 있으며, 열정과 활력이 넘치는 그녀와 함께 일하는 게 행복하지만 아직 자신이 여기 머무는 이유와 진짜 소명은 말하지 않았다고 쓴다. 우리의 투쟁에 스스로 끼어들지 않는다면 그녀가 싸움에 휘말릴 일은 없을 것이라고 한다.",
        links: [],
        sources: at(ACR_P12, [12, 63])
      },
      {
        id: "ev-acr-janissaries", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "예니체리",
        brief: "[[ezio|에지오]]는 상인들의 물건을 빼앗는 [[janissaries|예니체리]]의 대장 [[tarik-barleti|타릭]]을 미행하고, 그가 [[manuel-palaiologos|마누엘]]을 만나러 가는 것을 알아낸다.",
        summary: "바자에서 [[ezio|에지오]]는 [[janissaries|예니체리]]가 수입품이라는 이유만으로 상품 대부분을 가져가 버렸다는 상인의 불평을 듣고, 예니체리 대장 [[tarik-barleti|타릭 바레티]]를 찾아 뒤를 밟는다. 타릭은 [[selim|셀림]]이 곧 선한 영혼과 강한 힘으로 이 도시에 돌아오기를 기도한다고 하고, 메흐메드의 업적 중 이 바자가 가장 훌륭하다고 생각한다고 말한다. 그는 제국이 병들었고 [[bayezid|베야지트]]는 늙었다며 가슴 아파한다. 예니체리 한 명이 [[manuel-palaiologos|마누엘]]이 만남을 허락해 무기고 문에서 기다린다고 알리자, 타릭은 너구리 같은 노인이라며 그를 만나러 간다.",
        links: [],
        sources: at(ACR_P12, [110, 843])
      },
      {
        id: "ev-acr-arsenal-gates", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "무기고의 문",
        brief: "[[tarik-barleti|타릭]]이 [[manuel-palaiologos|마누엘]]에게 무기를 넘기려 하자, [[ezio|에지오]]와 [[yusuf-tazim|유수프]]는 [[janissaries|예니체리]]에 대한 시민들의 분노를 부추겨 무기고 문을 연다.",
        summary: "무기고 문에서 [[manuel-palaiologos|마누엘]]은 [[tarik-barleti|타릭]]에게 수량은 확인해도 좋지만 자신이 직접 물건을 보고 품질을 확인하기 전에는 돈을 내주지 않겠다고 하고, 냉소적이지 않은 믿음은 빈 허울일 뿐이라고 한다. 타릭은 마누엘이 무기고를 둘러보고 만족하면 화물을 원하는 곳으로 운반해 주겠다고 하고, 마누엘은 이번 주 안에 지도를 그려 주겠다고 한다. 무기를 실은 배가 무기고에 들어왔다는 소식을 듣고 온 [[yusuf-tazim|유수프]]와 만난 [[ezio|에지오]]는 무기를 직접 보고 싶다며, [[janissaries|예니체리]]에게 시달리는 상인과 시민들의 분노를 부추겨 무기고 문을 열 계획을 세운다. 유수프는 동의하는 척 자기 의도를 밀어붙이는 게 신사적이라고 비꼬고, 에지오는 깔끔하지는 않지만 통할 거라고 한다. 포고자들을 매수해 예니체리가 타락했다고 외치게 하자 시민들이 들고일어나 무기고 문으로 밀려든다. 유수프는 사람들이 에지오를 돕고 있으니 그들을 지켜 주라고 한다.",
        links: [],
        sources: at(ACR_P12, [843, 1173])
      },
      {
        id: "ev-acr-arsenal-infiltration", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "무기고 잠입",
        brief: "무기고에 숨어든 [[ezio|에지오]]는 [[manuel-palaiologos|마누엘]]이 팔라이올로고스 혈통의 부활을 꿈꾸며 무기를 사들이는 것을 엿듣는다.",
        summary: "무기고에 숨어든 [[ezio|에지오]]는 [[manuel-palaiologos|마누엘]]이 이 도시에서 20년을 하찮은 취급을 받으며 살았지만 드디어 제자리를 찾을 때가 온다고 말하는 것을 엿듣는다. 함께 있던 남자는 팔라이올로고스의 혈통이 회복되면 누가 그 자리에 올려 주었는지 잊지 말라고 하고, 마누엘은 그를 배반할 리 없다며 대 로마 제국은 하루아침에 이루어지지 않았으니 인내심을 가지라고 한다. 마누엘은 물건에 만족한다며 배로 데려다 달라고 하고, 하나라도 불량이 나오면 돈을 주지 않겠다고 한다.",
        links: ["templars"],
        sources: at(ACR_P12, [1173, 1608])
      },
      {
        id: "ev-acr-portrait", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "여인의 초상",
        brief: "[[sofia-sartor|소피아]]는 남은 책이 두 권이라고 알려 주고, [[ezio|에지오]]는 도둑맞은 그녀의 초상화를 되찾아 준다. 소피아는 에지오가 학자가 아니라는 걸 눈치챈다.",
        summary: "[[sofia-sartor|소피아]]는 [[ezio|에지오]]에게 책 두 권만 더 찾으면 된다며, 하나는 [[topkapi|톱카프]]에, 하나는 베야지트 지구에 있다고 한다. 에지오가 가져온 책을 보고 소피아는 초기 콥틱 표지가 잘 남은 3세기경의 사본이라며 놀란다. 소피아는 가게에 도둑이 들어 아끼던 초상화를 가져갔다고 하고, 에지오는 그림을 찾아오겠다고 한다. 에지오는 도둑을 붙잡아 그림을 바자의 상인에게 팔았다는 말을 듣고, 상인에게서 초상화를 되찾는다. 소피아는 그 그림이 아버지가 스물여덟 번째 생일에 선물해 준 것으로, 알브레히트 뒤러의 작업실에서 일주일 내내 서 있으며 그려진 것이라고 한다. 소피아는 다른 책의 위치를 알려 주며, 학자가 아닌 것이 분명한 에지오에게 교회를 위해 일하느냐고 묻는다. 에지오는 교회를 위해서는 아니지만 무언가를 가르치고 있다며, 언젠가 말해 주겠다고 한다.",
        links: [],
        sources: at(ACR_P13, [172, 508])
      },
      {
        id: "ev-acr-forum-key", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "황소의 포럼과 세 번째 열쇠",
        summary: "[[ezio|에지오]]는 [[sofia-sartor|소피아]]가 알려 준 책을 찾고, 그 단서를 따라 황소의 포럼 아래로 들어간다. 그곳의 비잔티움 [[templars|템플 기사단]] 병사들은 단단한 돌로 된 문을 찾았다며, 첫 번째 열쇠도 비슷한 문 너머에서 찾았지만 그 문은 직접 연 게 아니라 지진 때문에 열렸다고 이야기한다. 화약통으로 문을 열려던 병사들을 피해 깊이 들어간 에지오는 세 번째 [[masyaf|마샤프]] 열쇠를 손에 넣는다.",
        links: ["constantinople"],
        sources: at(ACR_P13, [508, 1214])
      },
      {
        id: "ev-acr-letter6", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "마누엘 팔라이올로고스",
        brief: "[[ezio|에지오]]는 [[claudia|클라우디아]]에게 몰락한 비잔티움 황제의 조카 [[manuel-palaiologos|마누엘]]이 [[templars|템플 기사단]]의 우두머리 같다고 쓰고, [[sofia-sartor|소피아]]와 더 시간을 보내고 싶다고 털어놓는다.",
        summary: "어쌔신 크리드: 레벨레이션의 기억이다. [[ezio|에지오]]는 [[claudia|클라우디아]]에게 보내는 편지에서, 몰락한 비잔티움 황제의 조카인 [[manuel-palaiologos|마누엘 팔라이올로고스]]를 알게 되었고 그가 [[templars|템플 기사단]]의 리더일 것이라고 의심한다고 쓴다. 배반의 기미가 보이는 [[janissaries|예니체리]] [[tarik-barleti|타릭 바레티]]를 심문해 템플 기사단의 군대가 있는 곳을 알아내야 하며, 그때까지 [[sofia-sartor|소피아]]와 함께 숨겨진 열쇠를 찾겠다고 한다. 매 순간 기회가 줄어든다는 걸 알지만 며칠이라도 그녀와 더 시간을 보내고 싶다며, 마지막 열쇠를 찾는 날이 오면 너무 섭섭할 것 같다고 쓴다.",
        links: [],
        sources: at(ACR_P14, [14, 63])
      },
      {
        id: "ev-acr-into-shadows", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "그림자 속으로",
        brief: "[[ezio|에지오]]는 [[suleiman|쉴레이만]]에게 [[tarik-barleti|타릭]]이 [[manuel-palaiologos|마누엘]]에게 총을 팔았다고 알린다. 쉴레이만은 [[janissaries|예니체리]]로 변장해 타릭에게 정보를 얻은 뒤 그를 죽이라고 한다.",
        summary: "[[suleiman|쉴레이만]]과 체스를 두던 [[ahmet|아메드]]는 [[bayezid|베야지트]]의 왕관을 둘러싼 자신과 형 [[selim|셀림]]의 다툼을 쉴레이만이 받아들이기 힘들 것이라고 하고, 쉴레이만은 할아버지가 삼촌을 선택했으니 그의 말이 곧 법이라고 한다. 아메드가 떠난 뒤 [[ezio|에지오]]는 [[tarik-barleti|타릭]]이 [[manuel-palaiologos|마누엘 팔라이올로고스]]라는 수전노에게 총을 팔았다고 알린다. 쉴레이만은 비잔티움의 마지막 황제가 콘스탄티누스 팔라이올로고스였다며, 그 계승자가 군대를 무장시킨다면 갈등이 커질 것이라고 한다. 에지오가 타릭을 찾아 무기를 쫓겠다고 하자, 쉴레이만은 타릭이 [[janissaries|예니체리]] 병영에 있으니 예니체리로 변장하라고 하고, 할아버지에 대한 노골적인 반역은 곧 죽음이라며 정보를 얻은 뒤 그를 죽이라고 한다.",
        links: ["constantinople"],
        sources: at(ACR_P14, [112, 595])
      },
      {
        id: "ev-acr-tarik-death", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "명예, 상실, 그리고 획득",
        brief: "[[janissaries|예니체리]]로 변장한 [[ezio|에지오]]가 [[tarik-barleti|타릭]]을 처단한다. 타릭은 반역이 아니라 [[cappadocia|카파도키아]]의 비잔티움을 치려 했다고 밝히며 증거를 넘기고 숨진다.",
        summary: "[[janissaries|예니체리]]로 변장한 [[ezio|에지오]]는 병영을 지나며 예니체리들의 이야기를 엿듣는다. 그들은 [[selim|셀림]]만이 비잔티움, 맘루크, 사파위의 위협에 맞설 용기가 있는 전사인데 술탄이 사자가 아닌 고양이 [[ahmet|아메드]]를 골랐다고 하고, 아메드가 [[tarik-barleti|타릭]]에게 돈을 주며 자기 편에 붙으라고 했다는 소문을 나눈다. 셀림이 술탄을 공격했다는 이야기와, 셀림의 아들 [[suleiman|쉴레이만]]은 아직 어리지만 아름다운 마음을 가진 지금까지의 술탄과는 다른 사람이라는 이야기도 오간다. 타릭은 총들이 [[manuel-palaiologos|마누엘]]의 군대가 주둔한 [[cappadocia|카파도키아]]에 도착했고, 비잔티움이 움직이면 부르사에서 만나기로 했다고 한다. 에지오가 그를 찌르자, 타릭은 이것이 쉴레이만의 조사 결과냐며, 반역이 아니라 비잔티움 [[templars|템플 기사단]]이 안전하다고 여길 때 칠 매복을 준비하던 자만의 결과였다고 한다. 그는 카파도키아의 비잔티움을 찾을 수 있는 증거를 넘기며 고향을 지켜 달라고, 이 전쟁에서 잃어버린 명예를 되찾게 해 달라고 하고 숨진다. 에지오는 예니체리들에게 쫓기며 빠져나간다.",
        links: [],
        sources: at(ACR_P14, [595, 1309])
      },
      {
        id: "ev-acr-tulips", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "작은 심부름",
        brief: "[[sofia-sartor|소피아]]는 마지막 암호를 풀려면 흰 튤립이 필요하다고 하고, [[ezio|에지오]]는 직접 튤립을 구해 [[hagia-sophia|아야소피아]] 동쪽 공원에서 그녀를 만난다.",
        summary: "[[sofia-sartor|소피아]]는 [[ezio|에지오]]에게 알리기에리 단테의 작품을 읽고 있다며, 새로운 인쇄소를 알아보러 아드리아노플에 5~6일 다녀와야 하는데 에스코트가 필요하다고 한다. 에지오가 시간이 별로 없다고 하자 소피아는 마지막 암호를 풀어 보겠다며, 해가 질 때까지 싱싱한 흰 튤립 꽃다발이 필요하다고 한다. 에지오는 상인에게 튤립이 다 떨어졌다는 말을 듣고 직접 튤립을 구해 [[hagia-sophia|아야소피아]] 동쪽 공원에서 소피아를 만난다. 꽃을 받은 소피아는 에지오가 참 신비스럽다고 하고, 마지막 암호는 시간이 걸렸지만 풀었다고 한다.",
        links: [],
        sources: at(ACR_P14, [1475, 1995])
      },
      {
        id: "ev-acr-maiden-key", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "처녀의 탑과 네 번째 열쇠",
        summary: "[[ezio|에지오]]는 [[sofia-sartor|소피아]]가 해독한 마지막 단서를 따라 처녀의 탑으로 가서, 네 번째 [[masyaf|마샤프]] 열쇠를 손에 넣는다.",
        links: ["constantinople"],
        sources: at(ACR_P15, [101, 754])
      },
      {
        id: "ev-acr-mixed-tidings", year: 1511, month: 8, monthTo: 12, game: "acr",
        title: "많은 사건의 운반자",
        brief: "[[tarik-barleti|타릭]]이 배신자가 아니었다는 말에 [[suleiman|쉴레이만]]은 자책하고, [[ezio|에지오]]에게 카파도키아행 배편을 마련해 준다. [[ahmet|아메드]]는 타릭의 죽음이 자신에게 덮어씌워질까 걱정한다.",
        summary: "[[ezio|에지오]]는 [[suleiman|쉴레이만]]에게 [[tarik-barleti|타릭]]이 배신자가 아니었고 그 역시 비잔티움을 추적하고 있었다고 알린다. 쉴레이만은 너무 빠른 결단을 내렸다며 자책하고, 에지오는 타릭이 끝까지 할아버지에게 충성했으며 그의 바람대로 이 도시를 지켜야 한다고 한다. 쉴레이만은 선의의 결과가 너무 끔찍하다며 타릭을 안타까워하고, 무기가 도착한 [[cappadocia|카파도키아]]로 가는 배편을 마련해 주겠다고 한다. 그때 [[ahmet|아메드]]가 들이닥쳐 타릭이 살해당했으며, 자신과 그의 다툼이 알려져 있어 [[janissaries|예니체리]]가 자신을 이 범죄의 배후로 몰 것이고 이 소식이 아버지에게 들어가면 도시에서 추방당할 것이라고 한다. 쉴레이만은 에지오를 자신의 유럽인 조언자 마르첼로라고 소개하고, 아메드에게 범인을 추적할 테니 참으라고 한다.",
        links: [],
        sources: at(ACR_P15, [1407, 1762])
      },
      {
        id: "ev-acr-setting-sail", year: 1512, month: 1, monthTo: 3, game: "acr",
        title: "항해 준비",
        brief: "[[janissaries|예니체리]]가 항구를 봉쇄하자, [[ezio|에지오]]는 [[yusuf-tazim|유수프]]가 준 폭탄과 그리스의 불로 길을 뚫고 [[piri-reis|피리 레이스]]의 배에 오른다. 떠나기 전 유수프에게 [[sofia-sartor|소피아]]를 부탁한다.",
        summary: "[[yusuf-tazim|유수프]]는 [[ezio|에지오]]가 떠난다는 소문이 파다하다며, 선장은 자신의 친구지만 [[janissaries|예니체리]]가 골든 혼 입구에 사슬을 쳐 에지오가 잡히기 전에는 항구 봉쇄를 풀지 않을 것이라고 한다. 유수프는 다른 것보다 50배나 강력한 폭탄을 건네고, 에지오는 옛 폴로 교역소에서 책방을 하는 [[sofia-sartor|소피아]]를 보살펴 달라고 부탁한다. 유수프와 암살자들이 부두를 정리하는 사이, 에지오는 에지오의 배를 멈추려고 기다리던 무장 선박들을 그리스의 불로 불태우고 사슬을 끊는다. 배에 오른 에지오를 [[piri-reis|피리 레이스]]가 맞이하며 그다지 영리한 접근 방법은 아니라고 하고, 에지오는 늦어서 미안하다고 한다.",
        links: ["constantinople"],
        sources: at(ACR_P15, [1762, 2276])
      },
      {
        id: "ev-acr-letter7", year: 1512, month: 3, game: "acr",
        title: "소피아의 기억을 가슴에 묻고",
        brief: "[[cappadocia|카파도키아]]로 가며 [[ezio|에지오]]는 [[claudia|클라우디아]]에게 [[cristina|크리스티나]] 이후 메말랐던 마음에 [[sofia-sartor|소피아]]에 대한 사랑이 돌아왔다고 고백한다.",
        summary: "어쌔신 크리드: 레벨레이션의 기억이다. [[ezio|에지오]]는 [[claudia|클라우디아]]에게 보내는 편지에서, [[constantinople|콘스탄티노폴리스]]를 떠나 [[manuel-palaiologos|마누엘]]의 군대가 주둔한 아나톨리아 내륙의 [[cappadocia|카파도키아]]로 가고 있다고 쓴다. 운이 좋다면 먼저 잠입한 오스만 스파이와 함께 움직일 수 있을 것이라고 한다. 그는 사랑하는 [[sofia-sartor|소피아]]의 기억을 가슴에 묻은 채 단신으로 가고 있다며, [[cristina|크리스티나]]가 죽고 나서 마음 어딘가가 메말라 있었지만 이제 사랑이 돌아온 것 같다고 고백한다. 소피아를 사랑하지만 그녀를 자신의 인생에 끌어들이면 상처 입히거나 떠나보내게 될까 두렵다고 쓴다.",
        links: [],
        sources: at(ACR_P17, [12, 76])
      },
      {
        id: "ev-acr-dilara", year: 1512, yearVerified: true, month: 3, game: "acr",
        title: "비밀 도시",
        summary: "화면에 '[[cappadocia|카파도키아]] 1512년 3월'이 나온다. 지하 도시에 도착한 [[ezio|에지오]]는 군대가 있었다는 증거도, [[tarik-barleti|타릭]]의 부하들의 신호도 찾지 못한다. 그는 타릭이 보냈다며 [[dilara|한 여자]]를 만나고, 그녀는 동료들이 지난주 비잔티움 놈들에게 붙잡혔으며 자신은 노예 옷을 입고 탈출했다고 한다. 그녀는 에지오에게 잘 싸우느냐고 묻고, 그렇다면 따라오라고 한다.",
        links: [],
        sources: at(ACR_P17, [76, 516])
      },
      {
        id: "ev-acr-shahkulu", year: 1512, yearVerified: true, month: 3, game: "acr",
        title: "나를 거부하는 스파이와 변절자",
        brief: "[[cappadocia|카파도키아]]의 지하 도시에서 [[ezio|에지오]]는 붙잡힌 술탄의 스파이 [[dilara|딜라라]]를 구하고, 투르크 변절자 [[shahkulu|샤쿨루]]를 처치한다.",
        summary: "비잔티움 병사들은 매춘부로 위장한 술탄의 스파이를 또 잡아 [[shahkulu|샤쿨루]]가 맡은 감옥에 가두었다고 이야기한다. [[manuel-palaiologos|마누엘]]은 샤쿨루에게 병사들이 총을 다루는 훈련에 얼마나 걸리느냐고 묻고, 샤쿨루는 몇 주면 되며 술탄의 군대는 [[selim|셀림]]과의 전쟁 때문에 [[janissaries|예니체리]]가 복수할 여력이 없을 것이라고 한다. 마누엘은 망가진 오스만 포로들을 보고, 술탄이 샤쿨루의 사람들에게 굴욕을 준 건 알지만 분노를 절제하라고 한다. [[ezio|에지오]]는 감옥 열쇠를 찾아 [[dilara|딜라라]]를 구해 내고, 딜라라는 동료들을 고문한 투르크 변절자 샤쿨루를 죽이겠다고 나선다. 에지오는 총탄이 뚫지 못할 만큼 두꺼운 갑옷을 입은 샤쿨루에게 가까이 다가가 그를 처치하고, 살인에 집착하는 놈에게는 동정의 여지가 없다고 한다. 동료 야노스를 구한 딜라라는 자신들이 가져온 총은 대부분 고장 난 것이지만 화약은 진짜라고 하고, 에지오는 화약으로 도시 전체를 혼란에 빠뜨린 뒤 [[manuel-palaiologos|마누엘 팔라이올로고스]]를 찾겠다고 한다.",
        links: ["templars"],
        sources: at(ACR_P17, [516, 1105])
      },
      {
        id: "ev-acr-manuel-death", year: 1512, yearVerified: true, month: 3, game: "acr",
        title: "팔라이올로고스의 말로",
        brief: "[[ezio|에지오]]는 화약으로 지하 도시를 혼란에 빠뜨리고 [[manuel-palaiologos|마누엘 팔라이올로고스]]를 처단한다. 마누엘은 모든 [[templars|템플 기사단]]은 하나라는 말을 남기고, 에지오는 다섯 번째 열쇠를 얻는다.",
        summary: "[[ezio|에지오]]가 화약을 터뜨리자 [[manuel-palaiologos|마누엘]]은 사보타주라는 말에 시민과 병사들에게 공포에 빠지지 말라며, 우리는 [[constantinople|콘스탄티노폴리스]]의 진정한 양치기이자 이 땅의 주인인 비잔티움인이라고 외친다. 에지오에게 쫓기던 마누엘은 에지오가 가난하고 불쌍한 사람들을 이용해 허영심 가득한 목적을 이루려 한다며, 자신들은 이 고난의 땅에 평화를 되찾기 위해 싸운다고 한다. 에지오가 [[templars|템플 기사단]]은 늘 앞장서서 평화를 외치지만 권력을 이양하는 것은 늘 뒷전이라고 하자, 마누엘은 힘이 평화를 만드는 것이지 그 반대가 아니며 민중은 엄하게 다스려야 한다고 맞선다. 에지오에게 쓰러진 마누엘은 자신이 콘스탄틴의 계승자가 될 것이었다며, 이 비전은 자신만의 것이 아니고 오스만이든 비잔티움이든 껍데기일 뿐 모든 템플 기사단은 하나라고 한다. [[masyaf|마샤프]]의 열쇠를 가지러 왔다는 에지오에게 그는 열쇠를 가져가라며, 연맹 속에 숨겨진 도서관을 잡혀 죽지 않고 찾아낼 수 있는지 두고 보겠다고 한다.",
        links: [],
        sources: at(ACR_P17, [1382, 1615])
      },
      {
        id: "ev-acr-ahmet-templar", year: 1512, yearVerified: true, month: 3, game: "acr",
        title: "아메드의 정체",
        brief: "열쇠를 얻은 [[ezio|에지오]] 앞에 [[ahmet|아메드]]가 나타나 자신이 템플 기사단임을 드러낸다. 그는 대신전의 비밀로 인류를 하나로 만들겠다며 [[sofia-sartor|소피아]]를 노린다.",
        summary: "다섯 번째 [[masyaf|마샤프]] 열쇠를 손에 넣은 [[ezio|에지오]] 앞에 [[ahmet|아메드]]가 나타나, 불쌍한 [[manuel-palaiologos|마누엘]]이 팔라이올로고스의 마지막 후예였지만 워낙 오만방자해 마샤프 원정을 맡길 사람이 아니었다고 한다. 에지오가 왜 [[templars|템플 기사단]]이 되었느냐고 묻자, 아메드는 아버지와 아들, 형제들이 서로 의미 없이 피를 흘리는 것에 지쳤다며 진정한 평화를 위해 인류는 하나의 몸, 하나의 정신처럼 생각하고 행동해야 한다고 한다. 그는 대신전의 비밀이 그렇게 가르쳤으며 [[altair|알타이어]]가 자신들을 그곳으로 이끌 것이라고 하고, 에지오는 알타이어의 비밀은 그를 위한 것이 아니라고 맞선다. 아메드는 마샤프의 열쇠에만 관심이 있다며, 더 잘 아는 [[sofia-sartor|소피아 사르토]]에게 물어보겠다고 한다. 에지오는 그녀는 아무것도 모른다며 손끝이라도 대면 죽이겠다고 하고, 아메드는 그럴 거라는 건 안다고 답한다.",
        links: [],
        sources: at(ACR_P17, [1615, 1900])
      },
      {
        id: "ev-acr-letter8", year: 1512, month: 4, game: "acr",
        title: "흑막 아메드",
        brief: "[[constantinople|콘스탄티노폴리스]]로 돌아가는 배에서 [[ezio|에지오]]는 [[ahmet|아메드]] 왕자가 흑막이며 그가 [[sofia-sartor|소피아]]를 노리고 있다고 [[claudia|클라우디아]]에게 쓴다.",
        summary: "어쌔신 크리드: 레벨레이션의 기억이다. [[ezio|에지오]]는 [[claudia|클라우디아]]에게 보내는 편지에서, [[constantinople|콘스탄티노폴리스]]로 돌아가는 배 안이며 지금까지 자신을 교묘하게 배반해 온 자를 쫓고 있다고 쓴다. [[suleiman|쉴레이만]]의 삼촌 [[ahmet|아메드]] 왕자가 흑막이었고, 그가 [[templars|템플 기사단]]의 [[masyaf|마샤프]] 탐험을 조종했으며 이제 암살자가 가진 열쇠를 찾으려 뭐든 할 것이라고 한다. 그들이 [[sofia-sartor|소피아]]에 대해 알아내고 그녀를 찾고 있다며, 아무것도 모르는 그녀를 이 전쟁에 끌어들였으니 그녀가 해를 입는다면 모두 자신의 책임이라고 쓴다.",
        links: [],
        sources: at(ACR_P18, [17, 76])
      },
      {
        id: "ev-acr-yusuf-death", year: 1512, month: 4, game: "acr",
        title: "유수프의 죽음",
        brief: "[[constantinople|콘스탄티노플]]에 돌아온 [[ezio|에지오]]는 [[sofia-sartor|소피아]]의 책방에서 칼에 꽂힌 채 숨진 [[yusuf-tazim|유수프]]를 발견하고, 암살자들을 이끌고 무기고로 향한다.",
        summary: "[[constantinople|콘스탄티노플]]에 돌아온 [[ezio|에지오]]에게 포고자는 암살자 에지오 아디토레를 체포할 정보를 주면 1만 아케를 주겠다는 [[janissaries|예니체리]]의 포고를 알린다. 화면에는 [[ahmet|아메드]] 왕자가 [[sofia-sartor|소피아]]에게 위해를 가하겠다고 협박하고 있으니 그녀를 찾아서 지키라는 목표가 뜬다. 소피아의 책방에는 쓰러진 사람들이 널려 있고, 에지오는 그 안에서 칼에 꽂힌 채 숨진 [[yusuf-tazim|유수프]]를 발견한다. 에지오는 그에게 안식을 얻었다며 편히 잠들라고 한 뒤, 형제 자매들에게 유수프를 죽인 자가 무기고에서 우리를 비웃으며 지켜보고 있다며 함께 싸워 암살자란 무엇인지 보여 주자고 한다.",
        links: [],
        sources: at(ACR_P18, [76, 470])
      },
      {
        id: "ev-acr-ahmet-arsenal", year: 1512, month: 4, game: "acr",
        title: "무기고의 아메드",
        brief: "[[ahmet|아메드]]는 [[sofia-sartor|소피아]]를 인질로 잡고 갈라타 탑에서 열쇠와 맞바꾸자고 한다. [[suleiman|쉴레이만]]은 삼촌의 이상이 위험하다며, 가능하면 그를 살려 달라고 부탁한다.",
        summary: "암살자들과 함께 무기고를 친 [[ezio|에지오]]는 [[ahmet|아메드]]를 쓰러뜨리고 [[sofia-sartor|소피아]]가 어디 있느냐고 다그친다. 아메드는 협상할 위치라고 생각한다면 자신을 죽여서 끝내 보라고 하며, 두 친구가 도서관 열쇠를 두고 싸우게 되어 유감이라고 한다. 그는 두 사람이 같은 목표를 향해 달리고 있으며 다른 것은 방법뿐이라고, 사람들은 진실을 원하지만 막상 그것을 가지면 보기를 거부하니 무지에 맞서 싸워야 한다고 한다. 에지오가 자유는 혼란스러울 수 있지만 귀중하다고 하자, 아메드는 모든 것이 산산이 부서질 때 에지오는 '나는 내 신념을 지켰다'고 자랑스럽게 말하겠지만, 자신은 도서관을 열고 대신전을 찾아 거기 숨겨진 힘으로 인간을 분열시키는 미신들을 없애겠다고 한다. 그는 준비가 되면 갈라타 탑으로 봉인을 가져오라며, 그러면 소피아가 풀려날 것이고 자신의 형제의 군대가 곧 도착하면 모든 것이 바뀔 것이라고 한다. 아메드가 떠난 뒤 나타난 [[suleiman|쉴레이만]]은 아메드를 미행해 모든 이야기를 들었다며, 그가 신실한 사람이지만 [[templars|템플 기사단]]에 대한 환상은 위험하고 현실과 괴리되어 있다고 한다. 쉴레이만은 세상은 여러 색과 문양으로 이루어진 융단이며 지도자는 그것을 축복해야지 풀어헤칠 방법을 찾아선 안 된다고 하고, 에지오는 아메드가 다름에서 오는 불균형을 두려워한다고 한다. 쉴레이만은 그래서 인간이 모든 것에 평등하게 적용되는 법을 만드는 것이라고 하고, 에지오에게 가능하다면 삼촌을 살려 달라고 부탁하지만 아버지도 그렇게 생각하겠느냐는 물음에는 아닐 것이라고 답한다.",
        links: [],
        sources: at(ACR_P18, [470, 708])
      },
      {
        id: "ev-acr-exchange", year: 1512, month: 4, day: 25, game: "acr",
        title: "교환",
        brief: "갈라타 탑에서 [[ahmet|아메드]]는 열쇠를 받자마자 [[sofia-sartor|소피아]]를 매달아 둔 채 달아난다. [[ezio|에지오]]는 소피아를 구하고, [[suleiman|쉴레이만]] 납치 계획도 아메드의 짓이었음을 확인한다.",
        summary: "[[ezio|에지오]]는 [[yusuf-tazim|유수프]]의 자리를 이을 암살자에게 유수프가 그를 자랑스럽게 여겼다며 사람들을 이끌 열정이 있느냐고 묻고, 그는 명예로운 일이라고 답한다. 에지오는 암살자들을 갈라타 탑 주변에 배치하고 [[ahmet|아메드]]를 만난다. 아메드가 에지오는 무자비해 친구가 되기 힘들겠다고 하자, 에지오는 조카를 공격하라는 명령을 내린 자에게서 그런 말을 듣는다며, 비잔티움에게 납치되게 해 놓고 삼촌이 그를 구해 영웅이 되려 한 것이냐고 따진다. 아메드는 [[suleiman|쉴레이만]]은 납치만 될 예정이었지 죽이려던 게 아니었다고 한다. 에지오가 열쇠보다 [[sofia-sartor|소피아]]를 먼저 달라고 하자, 아메드는 소피아를 데려왔다가 열쇠를 받자마자 그녀를 매달아 둔 채 떠나 버린다. 에지오는 소피아를 구하고, 소피아는 혼란스럽다며 저 사람들이 누구냐고 묻는다. 에지오는 그녀를 이 일에 끌어들일 생각은 없었다며 사과하고, 그들이 가져간 것을 되찾아야 한다고 한다.",
        links: [],
        sources: at(ACR_P18, [708, 1073])
      },
      {
        id: "ev-acr-end-of-road", year: 1512, month: 4, day: 25, game: "acr",
        title: "길의 끝",
        brief: "[[ezio|에지오]]와 [[sofia-sartor|소피아]]는 마차로 [[ahmet|아메드]]를 따라잡는다. 그때 나타난 [[selim|셀림]]이 자신이 술탄이 되었다며 아메드를 절벽 아래로 던지고, 에지오에게 떠나라고 한다.",
        summary: "[[ezio|에지오]]와 [[sofia-sartor|소피아]]는 마차를 타고 [[ahmet|아메드]]를 쫓는다. 소피아가 말을 몰고 에지오는 쫓아오는 병사들을 막아 내며 둘은 아메드를 따라잡는다. 에지오에게 붙잡힌 아메드가 이걸 어떻게 끝내겠느냐고 묻는 순간 군대가 나타나고, 아메드는 병사들에게 [[selim|셀림]]은 너희의 주인이 아니며 너희는 술탄을 섬긴다고 외친다. 셀림은 술탄은 지금 아메드 앞에 서 있다며 아버지가 결정했다고 하고, 살려 달라는 아메드를 절벽 아래로 내던진다. 셀림은 자신이 [[suleiman|쉴레이만]]의 아버지라며 아들이 에지오를 높게 평가했다고 하고, 그의 지지가 없었다면 보자마자 죽였을 것이라며 이곳을 떠나 다시는 돌아오지 말라고 한다. 소피아는 에지오가 옳은 일을 했으며 신경 쓸 일이 아니라고 하고, 에지오는 하나가 끝나면 또 다른 일이 시작되지 않느냐고 한다.",
        links: ["constantinople"],
        sources: at(ACR_P18, [1073, 1650])
      },
      {
        id: "ev-acr-letter9", year: 1512, month: 5, game: "acr",
        title: "아버지의 잊혀진 꿈",
        summary: "어쌔신 크리드: 레벨레이션의 기억이다. [[ezio|에지오]]는 [[claudia|클라우디아]]에게 보내는 편지에서, [[sofia-sartor|소피아]]와 함께 [[acre|에이커]]에 있으며 다섯 개의 [[masyaf|마샤프]] 열쇠를 가지고 있다고 쓴다. 소피아는 이제 숙련된 모험가이자 먼 여행의 좋은 동반자이며, 두 사람은 내일 마샤프로 떠나 그곳에서 아버지의 잊혀진 꿈을 실현할 생각이라고 한다.",
        links: [],
        sources: at(ACR_P20, [11, 84])
      },
      {
        id: "ev-acr-homecoming", year: 1512, month: 5, game: "acr",
        title: "귀향",
        brief: "[[ezio|에지오]]는 [[sofia-sartor|소피아]]와 함께 [[masyaf|마샤프]]에 올라 [[assassins|암살단]] 신조의 뜻을 들려주고, 다섯 열쇠로 도서관 문을 연다. 안에는 책 대신 의자에 앉아 숨진 [[altair|알타이어]]가 있었다.",
        summary: "[[ezio|에지오]]와 [[sofia-sartor|소피아]]는 [[masyaf|마샤프]]에 오른다. 이곳이 조직이 시작된 곳이냐는 소피아에게, 에지오는 조직은 수천 년 전부터 시작되었지만 이곳에서 다시 태어났으며, [[altair|알타이어 이븐 라아하드]]가 조직을 성장시키고 자유롭게 했다고 한다. 알타이어는 이런 성에 의지하는 것이 오만의 상징이자 적들의 이정표라고 보았다는 것이다. 신조가 무엇이냐는 물음에 에지오는 '아무것도 진실이 아니며, 모든 것이 허용된다'고 답하고, 냉소적이라는 소피아에게 그것은 교리가 아니라 현실을 관찰하라는 것이라고 설명한다. 아무것도 진실이 아니라는 것은 사회의 토대가 무너지기 쉬움을 깨닫고 우리가 문명의 인도자가 되어야 한다는 뜻이고, 모든 것이 허용된다는 것은 우리가 우리 행동의 설계자이며 그 결과가 영광이든 비극이든 받아들여야 한다는 뜻이라는 것이다. 암살자로 살아온 것을 후회하느냐는 물음에 에지오는 그 결정을 기억하지 못하며 이 삶이 그저 자신에게 다가왔다고 하고, 30년 동안 아버지와 형제들의 기억에 매달려 불의와 싸워 왔지만 후회하지 않으며 이제는 자신의 삶을 살 때라고 한다. 도서관 문 앞에서 에지오는 알타이어가 모든 지혜를 모을 저장소로 이곳을 지었다며 다섯 열쇠로 문을 열고, 소피아는 꼭 살아서 나오라고 한다. 안으로 들어간 에지오는 책도 지혜도 없이 의자에 앉은 채 숨진 알타이어를 발견하고, 편히 잠들라고 한다.",
        links: [],
        sources: at(ACR_P20, [84, 494])
      },
      {
        id: "ev-acr-ezio-message", year: 1512, month: 5, game: "acr",
        title: "데스몬드에게 하는 말",
        brief: "[[ezio|에지오]]는 [[altair|알타이어]]가 남긴 선악과를 그대로 두고, '[[desmond|데스몬드]]'를 부르며 자신은 이해를 뛰어넘는 메시지를 전하는 사람이었을 뿐이라고 말한다.",
        summary: "[[altair|알타이어]]의 기억을 본 [[ezio|에지오]]는 그가 남긴 [[temple-treasure|선악과]]를 보고 다른 유물이냐며, 여기 그대로 있으라고, 자신은 한 사람의 인생으로 충분하다고 한다. 이어 에지오는 '데스몬드?'라고 부르고, [[animus|애니머스]] 속의 [[desmond|데스몬드]]는 그가 자신에게 말하는 것이냐며 놀란다. 에지오는 오래전 데스몬드의 이름을 한 번 들었으며 이제 그것이 오랜 꿈의 환상처럼 머릿속에 머물고 있다고 한다. 그는 데스몬드가 어디 있는지, 어떻게 들을 수 있는지는 모르지만 듣고 있다는 건 안다며, 자신은 목적은 모른 채 멀리 보이는 불빛을 향해 날아가는 나방처럼 최선을 다해 살아왔고, 결국 이곳에서 자신이 이해를 뛰어넘는 메시지를 전달할 사람일 뿐이었다는 새로운 진실을 찾았다고 한다. 그리고 데스몬드가 자신의 질문에 대한 답을 알고 있을지도, 이 모든 것의 가치를 입증할 사람일지도 모른다고 말한다.",
        links: [],
        sources: at(ACR_P20, [720, 841])
      },
      {
        id: "ev-ac3-deadly-performance", year: 1754, yearVerified: true, month: 4, day: 18, dateGuess: true, game: "ac3",
        title: "치명적인 오페라",
        brief: "1754년 [[theatre-royal|왕립 극장]]에서 [[haytham-kenway|헤이덤 켄웨이]]는 [[reginald-birch|버치]]가 가리킨 표적을 관람실에서 처치하고, 그의 목에 걸린 물건을 가져간다.",
        summary: "[[desmond|데스몬드]]는 [[animus|애니머스]]로 [[haytham-kenway|헤이덤 켄웨이]]의 기억에 들어간다. 마부 [[james-holden|제임스 홀덴]]은 헤이덤에게 초대장을 챙기라며 마스터 [[reginald-birch|버치]]가 안에서 기다린다고 하고, 헤이덤은 일이 끝나면 오페라 하우스 정문으로 서둘러 오라고 한다. 화면에 '코벤트 가든, [[theatre-royal|왕립 극장]] 1754년'이 나온다. 극장 안에서 헤이덤을 맞은 버치는 게이가 만든 최고의 작품이 재연된다는 소식에 기뻤다고 하고, 헤이덤은 어렸을 때 아버지를 따라 한 번 와 봤지만 기억이 잘 나지 않는다고 한다. 버치가 '그'가 보이느냐고 묻자 헤이덤은 위쪽 관람실에 있다고 하고, 버치가 계단은 감시받고 있으니 다른 길을 찾아야 한다고 하자 이미 찾았다고 답한다. 헤이덤은 무대 뒤를 지나 관람실로 들어가 표적의 뒤에 앉는다. 표적은 자신에게 말하지 그랬느냐, 다른 방법을 찾을 수도 있었을 텐데라고 하고, 헤이덤은 그랬다면 당신도 알고 있었을 것이라며 유감이라고 한다. 헤이덤은 표적을 죽이고 그의 목에서 물건 하나를 가져가며, 이를 지켜본 소년에게 조용히 하라는 손짓을 하고 소란 속에 극장을 빠져나온다. 마차에서 홀덴이 오페라는 어땠느냐고 묻자 헤이덤은 솔직히 꽤 따분했다며 플릿 로의 브라이드 가로 가자고 한다.",
        links: [],
        sources: at(AC3_P2, [46, 625])
      },
      {
        id: "ev-ac3-storehouse-key", year: 1754, yearVerified: true, month: 4, day: 18, dateGuess: true, game: "ac3",
        title: "보관소의 열쇠",
        brief: "[[reginald-birch|버치]]는 [[haytham-kenway|헤이덤]]이 가져온 물건이 최초 인류가 세운 보관소의 문을 여는 열쇠라며, 헤이덤에게 동지 다섯 명의 명단을 주고 미국으로 가서 보관소를 찾아오라고 한다.",
        summary: "[[reginald-birch|레지널드 버치]]는 [[haytham-kenway|헤이덤]]이 가져온 물건을 들고 여러분, 열쇠를 입수했다고 하며, 이 책에 나와 있는 내용이 사실이라면 최초 인류가 세운 보관소의 문을 열어 줄 것이라고 한다. 헤이덤이 세상을 지배하고 군림하다가 사라진 자들 말이냐며 그 안에 무엇이 있는지 묻자, 버치는 어떤 지식일 수도, 무기일 수도, 소재와 용도를 알 수 없는 신비한 물건일 수도 있다며 선구자들에 대해 아직 모르는 것이 많지만 그 안의 것은 틀림없이 큰 이득이 될 것이라고 한다. 헤이덤이 적들이 먼저 찾아도 마찬가지라고 하자, 버치는 그런 일은 없을 것이라고 한다. 버치가 부른 [[john-harrison|존 해리슨]]은 계산으로 지도에서 보관소가 있을 지역을 짚지만, 헤이덤은 범위가 너무 넓다고 한다. 버치는 그 정도면 시작하기에 충분하다며 헤이덤에게 미국으로 가서 보관소의 위치를 확인하고 그 안의 것들을 가져오라고 한다. 혼자서는 힘들겠다는 헤이덤에게 버치는 자네를 돕기에 적합한 동지 다섯 명의 이름이 적힌 종이를 건네고, 오늘 새벽에 출발하는 보스턴행 배편을 예약해 두었다며 우리의 명예를 드높여 달라고 한다.",
        links: [],
        sources: at(AC3_P2, [625, 760])
      },
      {
        id: "ev-ac3-providence-brawl", year: 1754, month: 4, game: "ac3",
        title: "프로비던스 호의 난투",
        brief: "보스턴행 [[providence|프로비던스 호]]에서 [[haytham-kenway|헤이덤]]은 시비를 건 선원들을 제압하고, 선장 [[samuel-smythe|스미스]]의 부탁으로 반란 조짐을 조사하기로 한다.",
        summary: "[[boston|보스턴]]으로 가는 [[providence|프로비던스 호]]의 선실에서 [[haytham-kenway|헤이덤]]은 바람을 쐬러 갑판으로 나간다. 갑판에서는 [[louis-mills|루이스 밀즈]]가 [[graves|그레이브스]]에게 그러면 다 잘될 거라며 자신을 믿으라고 하고 있다. 그레이브스는 헤이덤에게 여긴 당신 같은 인간이 올 곳이 아니라며 시비를 걸고, 밀즈가 말리지만 헤이덤과 맞붙는다. 헤이덤은 그레이브스와 [[quill|퀼]]을 차례로 쓰러뜨리고, 그레이브스가 칼을 꺼내자 그것마저 빼앗는다. 선장 [[samuel-smythe|새뮤얼 스미스]]가 나타나 무슨 짓이냐고 따지자 밀즈는 시간을 때우려고 운동을 했을 뿐이라고 둘러대고, 헤이덤은 빼앗은 칼을 그레이브스의 발치에 던져 돌려준다. 선장실에서 스미스는 헤이덤 때문에 문제가 끊이지 않는다고 하지만, 헤이덤은 당신은 성급하고 형편없는 지도자이며 선원들 중 누구도 당신을 존중하지 않는다고 맞받는다. 스미스는 반란을 계획하는 선원들이 있는 것 같다며, 선원들은 믿을 수 없어 부탁할 사람은 헤이덤뿐이고 반란이 성공하면 헤이덤도 살아서 미국에 도착할 수 없을 것이라고 한다. 헤이덤은 돕기로 하면서, 또다시 자신을 위협하거나 모욕하면 주저 없이 머리를 날려 버리겠다고 경고한다.",
        links: [],
        sources: at(AC3_P2, [790, 1112])
      },
      {
        id: "ev-ac3-providence-investigation", year: 1754, month: 5, game: "ac3",
        title: "반란의 조짐",
        brief: "항해 28일째, [[haytham-kenway|헤이덤]]은 선원들을 조사하던 중 누군가 밤마다 표시한 나무통을 바다에 버리고 있다는 것을 알아낸다.",
        summary: "화면에 '대서양 28일째'가 나온다. [[samuel-smythe|새뮤얼 스미스]]는 [[haytham-kenway|헤이덤]]에게 놈들의 계획이 무엇인지 모르지만 서둘러야 할 것 같다고 한다. 헤이덤이 선원들을 조사하자, [[louis-mills|루이스 밀즈]]는 자신을 소개하며 선원들이 원래 그렇게 되먹지 못한 놈들은 아니지만 선장이 예산을 줄이려고 식량과 월급은 줄이고 위험한 화물을 실어 나르며 선원들을 벼랑 끝으로 내몰았다고 한다. 한 선원은 요리사나 의사에게 가 보라고 하고, 외과 의사는 연구 때문에 바빠 그런 일은 모른다며 같은 것을 묻던 [[james-providence|제임스]]를 찾아보라고 한다. 제임스는 한밤중에 갑판에 모인 녀석들을 보았지만 무엇을 하는지는 제대로 듣지 못했다며 조짐이 좋지 않다고 하고, 분명한 것은 그들이 선장을 싫어한다는 것이며 밀즈가 진정시키려 해 봤지만 혼자서는 어쩔 수 없다고 한다. 그날 밤 헤이덤은 누군가 화물을 바다에 버리는 소리를 듣고, 하부 갑판에서 표시가 된 나무통들을 찾아내고는 이상하다고 생각한다.",
        links: [],
        sources: at(AC3_P2, [1128, 1540])
      },
      {
        id: "ev-ac3-mills-betrayal", year: 1754, month: 5, game: "ac3",
        title: "루이스 밀즈의 배신",
        brief: "항해 33일째, 나무통을 따라온 배가 나타난다. 범인은 [[haytham-kenway|헤이덤]]을 추적하던 [[louis-mills|루이스 밀즈]]였고, 헤이덤은 그를 쓰러뜨린 뒤 배를 폭풍 속으로 몰아 추격을 따돌린다.",
        summary: "화면에 '대서양 33일째'가 나온다. [[haytham-kenway|헤이덤]]은 [[samuel-smythe|새뮤얼 스미스]]에게 매일 밤 다른 곳에서 색칠한 나무통을 바다로 던지고 있으며, 누군가 따라오도록 표식으로 자취를 남기는 것 같다고 한다. 그때 배 한 척이 뒤에 나타나 경고 사격을 하고, 스미스는 배를 침몰시키지 않고 승선하려는 것이라며 전투를 준비하게 하면서 헤이덤에게는 선실로 돌아가라고 한다. 하부 갑판에서 헤이덤을 기다리던 [[louis-mills|루이스 밀즈]]는 오페라에서 그런 짓을 하고도 쉽게 도망칠 수 있을 줄 알았느냐, 우리가 모를 줄, 추적하지 않을 줄 알았느냐고 하며 항복하면 명예는 지켜 주겠다고 한다. 헤이덤은 명예를 지켜 줄 거라면 칼을 달라고 하고, 결투 끝에 밀즈를 쓰러뜨린다. 헤이덤이 반란은 없었고 밀즈 혼자 저 배를 불러들였다고 하자 스미스는 그럼 헤이덤을 넘겨주면 되겠다고 하지만, 헤이덤이 숨긴 칼을 꺼내자 물러선다. 헤이덤은 폭풍 속으로 들어가자고 하고, 스미스가 거부하자 그럼 자신이 하겠다며 다시 위협해 따르게 한다. 폭풍 속에서 헤이덤은 밧줄을 묶고 돛을 풀며, 벼락에 부러진 돛대에 매달린 [[james-providence|제임스]]를 구한다.",
        links: [],
        sources: at(AC3_P2, [1544, 1990])
      },
      {
        id: "ev-ac3-new-world", year: 1754, month: 7, day: 8, game: "ac3",
        title: "신세계 도착",
        summary: "안개 속을 항해하던 [[providence|프로비던스 호]]에서 [[samuel-smythe|새뮤얼 스미스]]는 입항을 준비하라고 하고, 갈매기들이 필요한 정보를 알려 준다며 [[haytham-kenway|헤이덤]]에게 망대 위에 올라가 보라고 한다. 망대에 오른 헤이덤은 안개 너머로 육지의 도시를 바라본다.",
        links: [],
        sources: at(AC3_P2, [2000, 2134])
      },
      {
        id: "ev-ac3-welcome-boston", year: 1754, yearVerified: true, month: 7, day: 8, dateGuess: true, game: "ac3",
        title: "보스턴에 어서오십시오",
        brief: "1754년 [[boston|보스턴]]에 도착한 [[haytham-kenway|헤이덤]]을 [[charles-lee|찰스 리]]가 맞이한다. 찰스는 [[green-dragon|그린 드래곤 술집]]에서 명단의 첫 인물 [[william-johnson|윌리엄 존슨]]이 기다리고 있다고 전한다.",
        summary: "화면에 '시퀀스 2 [[boston|보스턴]] 1754년'이 나온다. 부두에 내린 [[haytham-kenway|헤이덤]]을 [[charles-lee|찰스 리]]가 마스터 켄웨이라고 부르며 맞이하고, 도시에 적응할 수 있게 안내하라는 요청을 받았다며 짐은 여관으로 보내 두었다고 한다. 헤이덤이 존과 이사벨라 부부의 아들이냐고 묻자 찰스는 그렇다고 하고, [[edward-braddock|에드워드 브라독]]과 함께 일하게 되지 않느냐는 물음에는 그가 아직 미국에 도착하지 않았다며 헤이덤 밑에서 배우고 싶었다고, 조직에서 일하게 된다면 헤이덤만 한 멘토는 없을 것이라고 한다. 헤이덤은 말은 고맙지만 자신을 과대평가하는 것 같다고 한다. 헤이덤은 일을 시작하기 전에 가져올 것이 있다며 찰스에게 말을 구하게 하고, 잡화점 앞에서 도둑을 맞은 [[benjamin-franklin|벤자민 프랭클린]]을 만난다. 프랭클린은 강도에게 오래된 서류 더미를 빼앗겼다가 되찾았지만 빠진 것이 있는 것 같다며, 그것이 자신이 처음으로 쓴 연감이라고 한다. 그는 가던 길을 멈추고 늙은이를 돕는 것을 보니 헤이덤이 보스턴 사람이 아닌 것 같다며, 없어진 페이지를 찾으면 가게 안으로 찾아오라고 한다. 이어 말을 타고 가면서 찰스는 [[green-dragon|그린 드래곤 술집]]에 머물 것이라며 주인은 괴짜지만 방이 넓고 캐묻지 않는다고 한다. 헤이덤이 자신이 보스턴에 온 이유를 들었느냐고 묻자, 찰스는 마스터 [[reginald-birch|버치]]가 헤이덤이 알려 주는 만큼만 알면 된다고 했고 명단을 보내며 이 사람들을 찾으라고 했다며, [[william-johnson|윌리엄 존슨]]이 그린 드래곤 술집에서 기다리고 있다고 한다. 찰스는 존슨을 잘 알지는 못하지만 표식을 보고는 서슴없이 다가왔다고 하고, 헤이덤은 충성을 증명하면 우리의 계획도 알게 될 것이라고 한다.",
        links: [],
        sources: at(AC3_P3, [30, 317], [489, 530])
      },
      {
        id: "ev-ac3-johnson-meeting", year: 1754, month: 7, day: 8, game: "ac3",
        title: "윌리엄 존슨과의 만남",
        brief: "[[green-dragon|그린 드래곤 술집]]에서 만난 존슨은 선도 구역을 찾는 데 필요한 자신의 연구가 도난당했다며, 조수 [[thomas-hickey|토마스 힉키]]가 도적들을 쫓고 있다고 한다.",
        summary: "[[haytham-kenway|헤이덤]]과 [[charles-lee|찰스 리]]가 [[green-dragon|그린 드래곤 술집]]에 들어서자 [[catherine-kerr|캐서린 커]]가 [[cornelius-douglass|코넬리우스 더글라스]]에게 거짓말쟁이에 사기꾼이라며 소리치고 있다. 캐서린은 손님을 보자 먹을 것이나 마실 것, 방이 필요하냐고 묻고, 코넬리우스는 짐은 이미 가져다 놓았다고 한다. 헤이덤은 조용히 있게만 해 달라고 한다. 찰스는 헤이덤을 [[william-johnson|윌리엄 존슨]]에게 소개하고, 존슨은 찰스가 좋은 친구라며 헤이덤과 함께 움직이라는 말을 들었다고 한다. 헤이덤이 이 지역에 선도 구역이 있다고 믿는다며 그의 지식과 인력이 필요하다고 하자, 존슨은 불행히도 자신의 연구가 도난당했고 그것 없이는 아무 도움도 되지 못한다고 한다. 존슨은 조수 [[thomas-hickey|토마스 힉키]]가 돌아보고 있다며, 남서쪽에서 활동하는 도적들에 대한 소문을 들었으니 아마 그곳에 있을 것이라고 한다. 헤이덤은 찰스와 함께 바로 떠난다.",
        links: [],
        sources: at(AC3_P5, [11, 180])
      },
      {
        id: "ev-ac3-johnsons-errand", year: 1754, month: 7, day: 8, game: "ac3",
        title: "존슨의 심부름",
        brief: "[[haytham-kenway|헤이덤]]은 [[thomas-hickey|힉키]], 찰스와 함께 도적 거점을 쳐서 존슨의 연구 상자를 되찾는다. 존슨은 부적의 문양이 카니아게하가를 나타낸다고 알려 준다.",
        summary: "남서쪽의 도적 거점 근처에서 [[haytham-kenway|헤이덤]]은 [[thomas-hickey|토마스 힉키]]를 만난다. 힉키는 [[london|런던]] 억양이 거슬린다며 도움은 필요 없고 도둑은 이미 찾았다고 하지만, 그 놈들을 어떻게 처리할지 고민 중이었다. 헤이덤은 자신이 보초를 죽이고 경비들의 배후를 점령할 테니, 힉키와 [[charles-lee|찰스 리]]는 정면으로 다가가다가 자신이 사격을 개시하면 돌격하라고 한다. 세 사람은 거점의 용병들을 쓰러뜨리고 화약통으로 문을 터뜨린 뒤 [[william-johnson|존슨]]의 상자를 찾는다. 다른 용병들이 무기를 내려놓으라고 하자 헤이덤은 이 상자만 원래 주인에게 돌려주면 된다고 하고, 용병은 그건 존슨의 물건이 아니라고 맞선다. 싸움 끝에 살아남은 용병은 의뢰인을 직접 본 적은 없고 항상 지정된 장소에 편지만 전달될 뿐이지만 매번 돈을 주니 시키는 대로 했을 뿐이라고 한다. 헤이덤은 이제 그 일은 못 하게 될 것이니 상관에게도 똑같이 전하라고 하고, 누구라고 전하느냐는 물음에 알 것 없다, 곧 알게 될 것이라고 답한다. 돌아가는 길에 또 다른 무리가 습격하지만 헤이덤 일행은 상자를 지켜 낸다. [[green-dragon|그린 드래곤 술집]]에서 상자를 받은 존슨에게 헤이덤은 부적의 그림을 보여 주며 비슷한 것을 본 부족이 있느냐고 묻고, 존슨은 인디언 말로 카니아게하가를 나타낸다며 연구물을 되찾았으니 정확한 장소도 찾을 수 있을 것이라고 한다. 존슨은 힉키에게 방을 빌리라며 당분간 이곳에 머물러야 할 것 같다고 한다.",
        links: [],
        sources: at(AC3_P5, [354, 1063])
      },
      {
        id: "ev-ac3-surgeon", year: 1754, month: 7, day: 10, game: "ac3",
        title: "외과의사",
        brief: "원주민들의 신뢰를 얻으려면 납치된 원주민을 구해야 한다. [[haytham-kenway|헤이덤]]은 행방을 알 만한 [[benjamin-church|벤자민 처치]]를 찾아가, [[silas-thatcher|사일러스 태처]]의 부하에게 고문당하던 그를 구한다.",
        summary: "[[green-dragon|그린 드래곤 술집]]에서 [[haytham-kenway|헤이덤]]이 연구는 어떻게 되었느냐고 묻자, [[william-johnson|존슨]]은 계측과 지도가 정확하지 않다며 지역 주민들의 도움을 받으려면 먼저 신뢰를 얻어야 한다고 한다. [[thomas-hickey|토마스 힉키]]는 납치된 인디언들을 구해 주면 될 것이라고 하고, 포로들의 위치는 모른다고 한다. [[charles-lee|찰스 리]]는 명단에 있는 탐색의 명수 [[benjamin-church|벤자민 처치]]가 알 것이라고 한다. 처치의 집을 찾아간 헤이덤과 찰스는 집 안이 어질러진 것을 보고 그를 찾는 사람이 자신들 말고도 있다는 것을 알게 된다. 헤이덤은 찰스에게 거리의 사람들에게 물어보게 하고 높은 곳에 올라가 사람들의 대화를 엿듣는다. 이웃들은 처치가 취한 채 북동쪽으로 갔다고 하고, 영국군 병사들은 처치에게 어떻게든 빚을 갚으라는 말이 전해졌으며 [[cutter|커터]]도 함께 있었다고 수군거린다. 찰스가 이런 걸 어디서 배웠느냐고 묻자, 헤이덤은 자란 환경이 조금 특이했다며 우리 조직에서 통찰력은 기본이고, 그것으로 발 디딜 곳과 때릴 곳을 알 수 있지만 무엇보다 감각이 달라지고 세상의 다른 면을 볼 수 있게 된다고 한다. 경비가 삼엄한 부두 창고에서 헤이덤은 경비병에게서 열쇠를 훔쳐 문을 연다. 안에서는 [[silas-thatcher|사일러스 태처]]가 보호해 준 대가를 치르라며 처치를 몰아붙이고 있고, 처치가 보호해 달라고 한 적 없다며 거절하자 사일러스는 커터에게 처치를 맡기고 자리를 뜬다. 헤이덤은 처치를 고문하려던 커터를 처치하고, 누구냐는 처치에게 헤이덤 켄웨이라며 도우러 왔다고, 가면서 설명하겠다고 한다.",
        links: [],
        sources: at(AC3_P5, [1088, 1140], [1394, 2130])
      },
      {
        id: "ev-ac3-soldier", year: 1754, month: 7, day: 13, game: "ac3",
        title: "병사",
        brief: "처치에 따르면 원주민을 잡아간 [[silas-thatcher|사일러스]]는 [[southgate-fort|사우스게이트 요새]]의 책임자다. [[haytham-kenway|헤이덤]]은 [[edward-braddock|브라독]] 장군과 맞서 마지막 일원 [[john-pitcairn|존 핏케언]]을 데려온다.",
        summary: "[[green-dragon|그린 드래곤 술집]]에서 [[benjamin-church|벤자민 처치]]는 [[william-johnson|존슨]]에게 이야기를 들었다며, 공교롭게도 자신을 잡아 온 남자가 헤이덤 일행이 찾던 [[silas-thatcher|사일러스 태처]]라고 한다. 처치는 그보다 더 잔인하고 무자비한 자는 본 적이 없다며, 사일러스의 부하가 백 명 정도인데 절반 이상이 영국군이고, 그는 왕국군의 지휘관이자 [[southgate-fort|사우스게이트 요새]]의 책임자라고 한다. [[haytham-kenway|헤이덤]]은 안으로 들어갈 방법을 생각하는 동안 마지막 일원을 찾겠다고 하고, [[charles-lee|찰스 리]]는 [[john-pitcairn|존 핏케언]]이라며 안내한다. 찰스는 헤이덤과 함께 다니기 전에 [[edward-braddock|브라독]] 장군의 대리인이었다며 군 구역에 들어간다. 그곳에서 브라독은 핏케언을 배신자라 부르며 당장 죽여 버리겠다고 하고, 핏케언은 탈영하지 않았고 애머스트의 명령으로 왔다고 하지만 인장이 찍힌 편지는 없다고 한다. 헤이덤이 종이에 적을 수 없는 내용이기 때문이라며 끼어들자 브라독은 늑대는 무리를 지어 다니기도 한다고 하고, 헤이덤이 핏케언은 잠시 자리를 비울 뿐이며 일이 끝나면 복귀시키겠다고 하자 악마의 작품이라며 상관의 지시로 찰스를 파견한 것만 해도 분통이 터진다고 거절하고 두 사람을 내보낸다. 헤이덤은 예전에는 형제라고 부를 정도였다고 한다. 헤이덤은 찰스에게 정찰대를 유인하게 하고, 찰스가 브라독에게 사기꾼에 도둑놈들이라며 이 거짓 전쟁도 질색이라고 소리치자 브라독의 병사들이 그를 쫓는다. 헤이덤은 존 핏케언과 함께 가겠다고 하고, 브라독이 자신의 권위에 도전하는 것은 용납하지 않겠다며 모두 묶으라고 하자 병사들을 쓰러뜨린다. 헤이덤은 브라독에게 지금보다 좋은 사람이었기에 오늘은 이만하겠지만 또 방해한다면 용서하지 않겠다고 하고, 핏케언은 가면서 설명을 듣기로 한다.",
        links: [],
        sources: at(AC3_P6, [35, 485])
      },
      {
        id: "ev-ac3-southgate", year: 1754, month: 7, day: 14, game: "ac3",
        title: "사우스게이트 잠입",
        brief: "[[haytham-kenway|헤이덤]] 일행은 영국군으로 변장해 [[southgate-fort|사우스게이트 요새]]에 잠입하고 포로들을 풀어 준다. 마차에 실렸던 [[kaniehtio|카니에티오]]는 달아나고, 처치가 [[silas-thatcher|사일러스]]를 쏜다.",
        summary: "[[green-dragon|그린 드래곤 술집]]에서 [[haytham-kenway|헤이덤]]은 문제를 해결할 방법을 찾았다며, 정확히 말하자면 오디세우스 덕이라고 한다. 사일러스의 부하로 변장해 요새로 들어가 감옥을 열어 포로들을 풀어 주고 노예상인들을 처치한다는 계획이다. 일행은 포로를 실은 마차 행렬을 습격해 영국군 군복을 빼앗고, 헤이덤은 [[charles-lee|찰스]]와 [[william-johnson|윌리엄]]을 앞세우고 [[thomas-hickey|토마스]]와 [[john-pitcairn|존]]은 떨어져서 따라오게 한다. 마차에 실린 [[kaniehtio|카니에티오]]에게 헤이덤은 [[southgate-fort|사우스게이트 요새]]에 잡혀 있는 사람들을 도우러 왔다고 하고, 풀어 달라는 그녀에게 검문을 통과하는 일이 틀어지면 안 되니 문 안에 들어가야 한다며 안전을 약속한다. 일행은 길목의 검문소들을 지나며 병사들을 쓰러뜨리고, 헤이덤은 사일러스에게 가는 운송물이라며 정문을 통과한다. 요새 안에서 약속대로 풀려난 카니에티오는 달아나고, 헤이덤은 우리를 신고할지 모른다는 힉키에게 그러지 않을 것이라고 한다. 헤이덤은 들키지 않게 포로들을 풀어 주고, 이를 알게 된 [[silas-thatcher|사일러스 태처]]는 요새를 봉쇄하고 문으로 다가오는 자는 아군이든 적군이든 모조리 죽이라고 명령한다. 동료들이 병사들을 막는 동안 헤이덤은 사일러스에게 다가가 그를 쓰러뜨리고, 누구냐는 사일러스에게 헤이덤 켄웨이라며 당신들 둘은 서로 잘 알 것이라고 한다. [[benjamin-church|벤자민 처치]]는 약속은 지킨다고 했다며 사일러스를 쏜다. 찰스가 또 무슨 일이냐고 묻자 헤이덤은 오래 걸리지 않을 것이라며 기다리라고 한다.",
        links: [],
        sources: at(AC3_P6, [787, 1725])
      },
      {
        id: "ev-ac3-unconvinced", year: 1754, month: 11, day: 15, game: "ac3",
        title: "부조리한 사실",
        brief: "[[haytham-kenway|헤이덤]]은 홀로 [[kaniehtio|카니에티오]]를 찾아가 문양의 장소를 묻는다. 그녀는 일족을 땅에서 내쫓은 [[edward-braddock|브라독]]을 처치하면 알려 주겠다는 뜻을 보이고, 헤이덤은 브라독을 죽이기로 한다.",
        summary: "[[haytham-kenway|헤이덤]]에 따르면 모호크 족의 포로를 풀어 준 지도 상당한 시일이 흘렀지만 그들의 지도자는 감감무소식이었고, 동지들은 초조해했다. [[charles-lee|찰스 리]]만이 구출한 포로 중 한 사람이라도 찾길 바라며 시가지와 삼림 지역을 정찰했고, 헤이덤은 그날 밤 포로들을 대피시킨 여자만 찾으면 해결책이 보일 것이라 여기며 기다렸다. 눈 덮인 [[boston|보스턴]]의 [[green-dragon|그린 드래곤 술집]]에서 찰스는 그 여자가 렉싱턴이라는 도시 외곽에서 문제를 일으키고 있다고 전한다. 국경 지대에서 다시 만난 찰스는 그녀가 근처에서 야영하고 있다고 하고, 말을 타고 가는 길에 [[edward-braddock|브라독]] 장군이 다시 돌아오라고 난리라며 거절했지만 소용이 없었다고 한다. 헤이덤은 [[john-pitcairn|핏케언]] 일로 창피를 당해 화가 안 풀린 것이 분명하다며 시키는 대로 하라고, 자신이 그를 해방시킬 방법을 찾아보겠다고 한다. 야영지는 불이 꺼진 지 얼마 되지 않았고, 두 사람은 늑대 울음에 말을 잃은 뒤 눈 위의 발자국을 따라간다. 찰스가 늑대를 쏘는 바람에 [[kaniehtio|카니에티오]]가 달아나자 헤이덤은 찰스를 브라독에게 돌려보내고 홀로 뒤쫓아 그녀를 만난다. 그녀는 이름을 카니에티오라고 하며 그냥 지오라고 부르라고 한다. 헤이덤이 보여 준 부적을 보고 지오는 이 문양을 다른 곳에서 본 적이 있지만 금기라서 말할 수 없다고 하고, 당신들을 구해 주었는데 보답이 없느냐는 헤이덤에게 근처 언덕에서 만나 그의 말이 사실인지 두고 보겠다고 한다. 언덕에서 지오는 저 마을의 병사들이 자신들의 일족을 땅에서 내쫓았으며 불독이라는 자가 지휘하고 있다고 하고, 헤이덤은 [[edward-braddock|에드워드 브라독]]이라며 그와 아무 관계도 아니라고 한다. 헤이덤은 브라독을 죽이겠다며 먼저 그를 찾아야 한다고 한다. 술집에서 헤이덤은 병사들에게서 브라독이 또 다른 원정을 준비하며 이미 전진기지로 떠났다는 이야기를 듣고, 시비를 거는 사내들과 싸운다. 지오는 다친 헤이덤을 지혈해 주고 브라독의 야영지에서 만나자고 한다.",
        links: [],
        sources: at(AC3_P7, [15, 61], [138, 148], [381, 1035])
      },
      {
        id: "ev-ac3-execution-everything", year: 1754, month: 11, day: 15, game: "ac3",
        title: "사형은 모든 것",
        brief: "[[haytham-kenway|헤이덤]]은 [[edward-braddock|브라독]]의 야영지에 숨어들어 대포를 부수고 원정 계획 지도를 훔친다. [[kaniehtio|카니에티오]]는 강에서 원정대를 습격하자고 한다.",
        summary: "[[kaniehtio|카니에티오]]는 눈보라가 [[haytham-kenway|헤이덤]]의 접근을 가려 줄 것이라며 자신은 여기서 망을 보겠다고 한다. 헤이덤은 수레에 숨어 [[edward-braddock|브라독]]의 야영지에 들어가고, 대포를 파괴한 뒤 [[george-washington|조지 워싱턴]]과 한 영국군 병사의 대화를 엿듣는다. 워싱턴은 브라독 장군이 휴전 제안을 거절했다며, 외교로는 해결이 안 되고 프랑스군에게 철수할 기회를 줄 뿐 어차피 충돌은 불가피하며 현재로서는 프랑스가 우세하다고 했다고 전한다. 그는 병력을 나눠서 너무 멀리까지 왔고 브라독이 충동적으로 행동해 병사들을 위험에 빠뜨릴까 걱정이라며, 불독의 아집 때문에 병사들의 가족에게 암울한 소식을 전하기는 싫다고 한다. 장군은 군대를 모으고 있고 두케인 요새로 갈 병력이며, 북쪽으로 행군하려면 시간이 걸린다고 하고 지휘막사에 계획의 사본이 있다고 한다. 헤이덤은 그 지도를 훔쳐 나온다. 헤이덤이 브라독은 징병을 위해 떠났고 두케인 요새로 진군할 것이니 준비하는 동안 계획을 세우자고 하자, 카니에티오는 필요 없다며 근처 강에서 습격하기로 하고 동료들을 데려오라고 한다. 자신도 그렇게 하겠다며 공격할 때 전령을 보낼 테니 기다리라고 한다.",
        links: [],
        sources: at(AC3_P7, [1110, 1622])
      },
      {
        id: "ev-ac3-braddock-expedition", year: 1755, month: 7, day: 9, game: "ac3",
        title: "브라독 원정대",
        brief: "[[kaniehtio|카니에티오]]가 모은 여러 부족이 [[edward-braddock|브라독]] 원정대를 습격하고, 영국군으로 변장한 [[haytham-kenway|헤이덤]]은 혼란을 틈타 브라독을 처치한 뒤 그의 반지를 빼낸다.",
        summary: "술집에서 [[thomas-hickey|토마스 힉키]], [[benjamin-church|벤자민 처치]], [[john-pitcairn|존 핏케언]], [[william-johnson|윌리엄 존슨]]과 술을 마시던 [[haytham-kenway|헤이덤]]에게 [[kaniehtio|카니에티오]]가 찾아와 시간이 됐다며 북쪽 야영지에서 보자고 한다. 가는 길에 처치가 [[charles-lee|찰스 리]]는 어디 갔느냐고 묻자, 헤이덤은 할 일이 있어 [[edward-braddock|브라독]]에게 갔다며 리가 자신의 무능함을 떠벌리고 용서를 구하면 그쪽에서도 환영받을 것이라고 한다. 처치가 내통자를 만드는 것이냐고 하고, 핏케언이 적을 과소평가하는 것 같다고 하자 헤이덤은 그렇다면 찰스가 낌새를 차리고 도망갈 것이라고 한다. 카니에티오는 아베나키 족, 레나피 족, 쇼니 족 등 브라독을 쫓아내고 싶어 하는 여러 부족 사람들을 모았고, 헤이덤이 어느 부족이냐고 묻자 혼자라고 답한다. 행군하던 브라독은 [[george-washington|조지 워싱턴]]에게 사람들이 번영을 누리려면 더 넓은 땅이 필요하고, 프랑스가 영토 끝자락에 요새를 세우고 연합을 공고히 하며 목을 조이려 한다며 프랑스가 떠나지 않으면 죽여 버리겠다고 한다. 헤이덤은 원정대를 쫓아내기만 할 것이 아니라 반드시 브라독을 처치해야 한다며, 영국군으로 변장해 접근하고 원주민들의 기습을 틈타 그를 처치하겠다고 한다. 헤이덤은 병사들을 처치하고 영국군 차림으로 브라독 곁에 다가가고, 브라독은 이견을 보인 병사를 쏘아 죽인다. 헤이덤이 브라독에게 입장이 바뀌니 재미가 없지 않느냐고 하는 순간 습격이 시작되고, 찰스가 헤이덤을 노린 적을 쏜다. 도망치던 브라독은 말에서 떨어지고, 헤이덤이 언제부터 겁쟁이가 되었느냐며 다가가자 워싱턴이 헤이덤의 말을 쏜다. 카니에티오가 워싱턴을 붙잡는 사이 헤이덤은 브라독을 쫓아가 숨긴 칼로 찌른다. 브라독이 왜냐고, 우리는 전우라고 하자 헤이덤은 한때는 그랬지만 당신이 무고한 사람들을 죽인 일을 잊지 않았다며 그래서는 평화를 찾을 수 없다고 한다. 브라독이 검을 더 적극적으로 휘둘렀다면 훨씬 나은 세상이 되었을 것이라고 하자 헤이덤은 이번에는 동의한다며 그를 처치하고 그의 손에서 반지를 빼낸다. 헤이덤은 카니에티오에게 자신의 책임은 완수했으니 약속을 지키라고 한다.",
        links: [],
        sources: at(AC3_P8, [60, 700])
      },
      {
        id: "ev-ac3-charles-induction", year: 1755, month: 7, game: "ac3",
        title: "벽화가 그려진 동굴과 찰스 리의 입단",
        brief: "[[kaniehtio|카니에티오]]가 안내한 동굴에서는 부적이 반응하지 않았고, 두 사람은 가까워진다. [[haytham-kenway|헤이덤]]은 [[charles-lee|찰스 리]]를 입단시키며 '자네는 [[templars|템플 기사단]]일세'라고 하고, [[desmond|데스몬드]]는 놀란다.",
        summary: "[[kaniehtio|카니에티오]]는 [[haytham-kenway|헤이덤]]을 동굴로 데려가고, 헤이덤은 문양이 새겨진 벽 앞에서 부적을 대 보지만 아무 일도 일어나지 않는다. 이곳의 무언가를 열 수 있는 열쇠를 갖고 있다고 생각했다는 헤이덤에게 카니에티오는 여기엔 이 방밖에 없다고 한다. 벽화의 뜻을 묻자 카니에티오는 이 세상을 만든 요티지손의 이야기라며, 그녀의 여행은 상실과 위험으로 가득했지만 자손들의 잠재력과 가능성을 믿었고, 오래 전에 이 세상을 떠났지만 항상 우리를 지켜보고 인도하며 그녀의 사랑이 우리에게 힘을 준다고 한다. 헤이덤은 지오에게 고맙다고 하고, 두 사람은 입을 맞춘다. [[green-dragon|그린 드래곤 술집]]으로 돌아온 헤이덤은 결국 찾았느냐는 [[charles-lee|찰스]]에게 우리가 찾던 곳이 아니었다고 하고, 동지들에게 '신전'은 벽화가 그려진 동굴에 지나지 않았지만 선구자들의 그림과 문구가 있으니 진실에 가까워졌다고 한다. 헤이덤은 더욱 노력해서 조직을 확장하고 이곳에 확고한 기반을 다져야 한다며, 찰스가 과오 없이 충성을 입증했으니 이제 우리 품으로 받아들일 때가 되었다고 한다. 찰스는 조직의 규율과 지지하는 모든 것을 준수하고, 진정한 목적과 비밀을 누설하지 않으며, 어떤 대가를 치르더라도 죽을 때까지 맹세를 지키겠다고 맹세한다. 헤이덤은 우리는 목적과 질서가 정립된 새로운 세상을 열게 될 것이라며 찰스의 손가락에 반지를 끼워 주고 '자네는 [[templars|템플 기사단]]일세'라고 한다. 모두 '이해의 아버지께서 우리를 인도하시기를'이라고 말한다. 이 기억을 지켜본 [[desmond|데스몬드]]는 '잠깐, 뭐?!'라고 놀란다.",
        links: [],
        sources: at(AC3_P8, [700, 1010])
      },
      {
        id: "ev-ac3-hide-and-seek", year: 1760, yearVerified: true, month: 11, day: 2, dateGuess: true, game: "ac3",
        title: "숨바꼭질",
        brief: "1760년 [[kanatahseton|카나타세둔]]에서 놀던 어린 [[ratonhnhaketon|라둔하게둔]]이 [[charles-lee|찰스 리]] 일행에게 붙잡혀 정신을 잃는다. 깨어나 보니 마을은 불타고 있었고, 어머니 [[kaniehtio|카니에티오]]는 무너진 집 아래에서 숨을 거둔다.",
        summary: "화면에 '시퀀스 4 [[kanatahseton|카나타세둔]] 1760년'이 나온다. 마을의 집에서 [[ratonhnhaketon|라둔하게둔]]은 어머니 [[kaniehtio|카니에티오]]에게 아침 인사를 하고, 친구 [[kanentokon|카나도곤]]이 다른 사람들은 사냥하러 가서 심심하다며 놀자고 부른다. 카니에티오는 계곡 너머로는 가지 말라고 한다. 아이들은 숲에서 숨바꼭질을 하며 놀고, 라둔하게둔은 숨은 친구들을 모두 찾아낸다. 다시 숨어 있던 라둔하게둔은 [[william-johnson|윌리엄 존슨]]에게 붙잡혀 내동댕이쳐지고, [[benjamin-church|벤자민 처치]]가 이건 또 뭐냐며 그에게 총을 겨눈다. [[charles-lee|찰스 리]]는 왠지 낯이 익다며 구면이냐고 하고, 라둔하게둔이 얼굴에 침을 뱉자 그를 나무에 밀어붙여 목을 조른다. [[thomas-hickey|토마스 힉키]]는 야만인치고 똑똑하다고 하고, 찰스는 기백도 넘친다며 장로들에게 물을 것이 있으니 마을이 어디인지만 알려 주면 보내 주겠다고 한다. 존슨은 시키는 대로 하는 게 좋다고 한다. 찰스는 라둔하게둔에게 넌 아무것도 아니고 먼지 같은 존재라며, 족속에게 소식을 전하라고, 빨리 전하면 그 목숨은 살려 주겠다고 한다. 라둔하게둔이 이름을 묻자 찰스는 찰스 리라고 답하고, 라둔하게둔이 그래야 찾을 테니까라고 하자 그때를 기다리겠다고 한다. 정신을 잃었다 깨어난 라둔하게둔이 돌아오니 마을이 불타고 있다. 그는 무너진 집 아래에 깔린 어머니를 찾아내지만, 카니에티오는 너무 늦었다며 어서 떠나라고, 마음 굳게 먹고 용감해져야 한다고, 외롭다고 생각할지 모르지만 언제까지나 네 곁에 있을 것이라고 한다. 누군가 라둔하게둔을 끌고 나가고, 카니에티오는 '사랑한다'고 말한다. 라둔하게둔은 '엄마!'라고 외친다.",
        links: [],
        sources: at(AC3_P10, [78, 850])
      },
      {
        id: "ev-acl-southbound", year: 1769, yearVerified: true, month: 1, monthTo: 8, dateGuess: true, game: "acl",
        title: "멕시코로 가는 노예선",
        brief: "적을 따라 멕시코로 가려는 [[aveline|아블린]]을 [[gerald-blanc|블랑]]이 찾아와, 사업과 가족을 두고 가느냐며 그녀를 좋아한다고 털어놓는다. 아블린은 감정과 일을 구분해야 한다며 무기를 그에게 맡기고, 노예들 사이에 섞여 멕시코행 배에 오른다.",
        summary: "어쌔신 크리드: 리버레이션 영상의 [[animus|애니머스]] 메모리 정보에 따르면 적의 음모를 막을 수 있다는 신념과 확신에 찬 [[aveline|아블린]]은 [[agate|아가테]]에게 불복하고 알 수 없는 지역으로 향하는 노예선에 오르며, 이 결정은 둘의 관계를 더 긴장시킨다. [[gerald-blanc|블랑]]은 아가테가 아블린이 멕시코에서 싸우게 될 것이라고 경고해 주었다며, [[new-orleans|뉴올리언스]]의 노예들과 사업, 가족을 다 포기하느냐고 묻는다. 아블린은 [[philippe-de-grandpre|아버지]]가 물자를 찾으러 쿠바에 가도록 허락해 주었고 사업은 블랑이 잘 이끌 것이라며 적을 추적해야 한다고 한다. 블랑은 자신이 그것밖에 안 되느냐며 아블린을 좋아한다고 털어놓고, 아블린은 감정과 일을 구분해야 한다고 답한다. 블랑은 멈출 수 없다면 돕겠다며, 근처에 멕시코로 이송될 노예들의 거주지가 있으니 그들과 섞이면 배에 탈 수 있다고 하고, 아블린의 무기를 맡아 두기로 한다.",
        links: [],
        sources: at(ACL_P5, [20, 50], [52, 300])
      },
      {
        id: "ev-acl-new-life", year: 1769, yearVerified: true, month: 1, monthTo: 8, dateGuess: true, game: "acl",
        title: "치첸이차의 새로운 삶",
        brief: "[[chichen-itza|치첸이차]]에 도착한 [[aveline|아블린]]은 [[de-ferrer|페레]]가 노예들에게 자유와 풍요가 함께하는 새로운 삶을 약속하는 연설을 듣는다. 그곳에서 다시 만난 [[therese|테레즈]]는 이곳이 천국 같다고 하지만, 떠난 사람은 없느냐는 물음에는 그런 생각을 하면 안 된다고 한다.",
        summary: "어쌔신 크리드: 리버레이션 영상에는 '1769 [[chichen-itza|치첸이차]]'라는 화면이 나온다. [[de-ferrer|페레]]는 도착한 사람들에게 자유와 풍요, 평화가 함께하는 새로운 삶에 온 것을 환영한다며 여러분은 스스로의 힘으로 터전을 일굴 것이고 다 같이 번영할 것이라고 연설한다. [[aveline|아블린]]은 그곳에서 [[therese|테레즈]]를 다시 만난다. 테레즈는 안락한 집과 풍족한 음식이 있어 천국 같다며, 보수 대신 이곳에 살도록 허락받고 각자의 능력으로 일하는 것만으로도 대가를 받은 것이라고 한다. 땅은 계약금을 다 벌고 나면 언젠가 그들의 것이 되지만 땅이 비싸 오래 걸릴 수도 있다고 하고, 이곳을 떠난 사람은 없느냐는 물음에는 그런 식으로 말하면 안 되며 누구도 떠나지 않는다고, 그런 안 좋은 생각을 하기엔 지금 너무 행복하다고 한다.",
        links: [],
        sources: at(ACL_P5, [300, 520])
      },
      {
        id: "ev-acl-company-man", year: 1769, month: 1, monthTo: 8, game: "acl",
        title: "감독관과 바스케스",
        brief: "[[aveline|아블린]]은 도구를 모아 조잡한 숨겨진 칼날을 만든다. [[de-ferrer|페레]]는 감독관에게 [[madeleine|그 분]]이 이미 실망했으며, 쿠바에서 [[new-orleans|뉴올리언스]]까지 일꾼들을 비밀리에 데려왔고 [[vazquez|바스케스]]가 곧 뉴올리언스에 도착한다고 말한다.",
        summary: "[[aveline|아블린]]은 야영지에서 재료를 모아 조금 어설프지만 없는 것보다 나은 숨겨진 칼날을 만든다. 이어 [[de-ferrer|페레]]와 감독관의 대화를 엿듣는데, 페레는 [[madeleine|그 분]]은 이미 실망했다며 일할 사람이 더 필요하다는 감독관에게 쿠바에서부터 [[new-orleans|뉴올리언스]]까지 모든 일꾼들을 철저히 비밀을 지키면서 쓸어 담았는데 얼마나 힘들고 돈이 많이 드는지 아느냐고, 참으라고 하고 [[vazquez|바스케스]]가 곧 뉴올리언스에 도착한다고 한다. 감독관이 붙잡힌 남자를 가리키자 페레는 잘못된 행동을 하면 어떻게 되는지 알려 주라고 하고, 감독관은 모든 비밀을 아는 그가 계약을 위반하고 도망가게 둘 것 같았느냐고 한다. 아블린은 끼어들어 감독관과 경비병들을 쓰러뜨리고 그를 구한다.",
        links: ["chichen-itza"],
        sources: at(ACL_P5, [520, 1080])
      },
      {
        id: "ev-acl-jeanne-trail", year: 1769, month: 1, monthTo: 8, game: "acl",
        title: "잔의 흔적",
        brief: "[[aveline|아블린]]이 구한 폰 족 남자는 그녀의 목걸이와 같은 것을 한 [[jeanne|잔]]이라는 여자가 이곳에 최초로 온 일꾼이었다고 알려 준다. 아블린은 야영지 남쪽에서 어머니의 모자와 일기 한 장, 지도를 찾는다.",
        summary: "[[aveline|아블린]]에게 구출된 남자는 자신은 폰 족이라며 아프리카로 돌아가겠다고 하고, 아블린의 목걸이를 전에도 본 적이 있다고 한다. 아블린이 어머니가 직접 만든 것이라고 하자, 그는 목걸이를 하고 있던 여자는 [[jeanne|잔]]이라고 했고 이곳에 최초로 도착한 일꾼이었다며 야영지 남쪽 가장자리에서 혼자 살았다고 알려 준다. 그는 교대 시간까지 숨어 있다가 다시 탈출하겠다고 한다. 아블린은 야영지를 뒤져 어머니가 쓰던 모자를 찾아내고, 남쪽의 집에서 일기 한 장과 지도를 발견한다. 이어 [[erudito|에루디토]]는 삭제되지 않은 것을 보여 주겠다며 숨겨진 장면을 보여 준다. 그 장면에서 감독관은 이번 주에만 세 번째로 탈출한 노예를 붙잡아 두었다고 하고, [[de-ferrer|페레]]는 사형 집행을 하고 싶다며 노예들의 맥주에 독을 타자고 했다가 마칸달이 겪었던 일이 다시 일어나면 안 된다며 감독관의 말대로 축제를 한 번 더 열기로 한다.",
        links: ["chichen-itza"],
        sources: at(ACL_P5, [1080, 1500])
      },
      {
        id: "ev-acl-cenote", year: 1769, month: 8, day: 27, game: "acl",
        title: "동굴의 비밀",
        brief: "동굴 깊은 곳에서 [[prophecy-disk|예언의 원반]] 반쪽을 찾은 [[aveline|아블린]] 앞에 [[de-ferrer|페레]]가 나타나지만 아블린은 그를 쓰러뜨린다. 무너지는 동굴을 빠져나온 아블린은 살아 있던 어머니 [[jeanne|잔]]을 만나지만, 잔은 원반이 [[agate|아가테]]의 손에 넘어가면 안 된다는 말을 남기고 떠난다.",
        summary: "동굴 깊은 곳에서 [[aveline|아블린]]은 [[prophecy-disk|예언의 원반]] 반쪽을 찾아낸다. 그때 [[de-ferrer|페레]]가 나타나 참으로 유용한 여자라며 자신의 경쟁자들을 제거해 주고 예언의 원반을 찾는 수고까지 덜어 준다고, 적만 아니었다면 친구로 삼았을 것이라고 한다. 아블린은 페레를 처치하고 무너지는 동굴의 광산 통로를 따라 빠져나온다. 그곳에서 어머니 [[jeanne|잔]]이 나타나, 너를 지키려고 [[madeleine|마들렌]]에게 맡겨 두고 왔는데 어찌 여기까지 왔느냐며 적의 무기를 들고 있느냐고 놀란다. 잔은 그들이 자신을 죽이고 심장을 꺼내 갔을 것이라며 한시도 너를 떠나고 싶지 않았다고 하고, [[agate|아가테]]가 자신을 죽이라고 보낸 것이냐고 묻는다. 아블린이 스스로 왔다고 하자 잔은 원반이 절대 아가테의 손에 넘어가서는 안 된다며 그러면 자신이 [[new-orleans|뉴올리언스]]를 떠나 찾아내고 지키려 했던 모든 것이 파괴된다고 하고, 아가테를 어떻게 아느냐는 물음에 아주 예전에 하고 말을 멈춘 뒤 언젠가 자신을 용서해 주길 바란다며 떠난다.",
        links: ["chichen-itza"],
        sources: at(ACL_P5, [1500, 2242])
      },
      {
        id: "ev-ac3-feathers-and-trees", year: 1769, yearVerified: true, month: 10, day: 4, dateGuess: true, game: "ac3",
        title: "나무와 깃털",
        brief: "9년 뒤 [[ratonhnhaketon|라둔하게둔]]은 [[kanentokon|카나도곤]]에게 나무 타는 법을 가르치며, 이주민들이 점점 다가오고 있으니 싸우지 않으면 또 그런 일이 생길 것이라고 말한다.",
        summary: "화면에 '9년 후'와 '시퀀스 4 나무와 깃털'이 나온다. [[kanentokon|카나도곤]]이 [[ratonhnhaketon|라둔하게둔]]에게 미안하다고 하고, 라둔하게둔은 족장님이 오늘 밤에 쓸 재료를 모아 오라고 했다며 먼저 깃털부터 찾자고 한다. 라둔하게둔은 카나도곤에게 나무 오르는 법을 가르치며, 나무 위에서 봄이 오면 한 무리가 이주하고 가을이 되면 그 두 배가 더 와서 숲에서 사냥하고 땅에 정착할 것이며, 일 년도 안 돼 백 명이 되면 우리를 집어삼키려 할 것이라고 한다. 카나도곤이 아직 멀리 있다고 하자 라둔하게둔은 전보다 가까워졌다며 우리가 움직이지 않으면, 싸우지 않으면 또 그런 일이 일어날 것이라고 한다. 두 사람은 계곡을 벗어나 땅에 닿지 않고 나무를 타며 독수리 둥지의 깃털을 모은다.",
        links: [],
        sources: at(AC3_P10, [857, 1222])
      },
      {
        id: "ev-ac3-hunting-lessons", year: 1769, yearVerified: true, month: 10, day: 4, dateGuess: true, game: "ac3",
        title: "사냥 교육",
        brief: "[[ratonhnhaketon|라둔하게둔]]은 [[kanentokon|카나도곤]]에게 활쏘기와 덫, 미끼를 쓰는 사냥법을 가르치고, 곰에게 쫓기던 그를 구한다.",
        summary: "자신은 훌륭한 사냥꾼은 못 될 것 같다는 [[kanentokon|카나도곤]]에게 [[ratonhnhaketon|라둔하게둔]]은 근처에서 연습하자며 사냥을 가르친다. 그는 활을 신속하고 정확하게 쏴야 하며 토끼는 자연의 선물이니 반드시 합당한 보답을 해야 한다고 하고, 덫을 놓는 법과 사슴을 미끼로 유인해 잡는 법을 보여 준다. 할당량을 채우려고 둘은 나뉘어 사냥하고, 라둔하게둔은 곰에게 쫓기던 카나도곤을 구한다. 카나도곤은 네가 날 살렸다며 고마워하고, 수확이 적은 이유는 설명하면 이해해 줄 것이라는 라둔하게둔에게 많은 사냥감을 보여 주며 좋은 스승을 둔 덕이라고 한다.",
        links: [],
        sources: at(AC3_P10, [1223, 1792])
      },
      {
        id: "ev-ac3-something-to-remember", year: 1769, yearVerified: true, month: 10, day: 4, dateGuess: true, game: "ac3",
        title: "기억을 찾아서",
        brief: "[[clan-mother|원로]]가 건넨 구슬로 [[ratonhnhaketon|라둔하게둔]]은 [[juno|주노]]를 만나고, 성소를 지키려면 스승을 찾아야 한다며 한 문양을 보게 된다. 원로는 그를 동쪽으로 보낸다.",
        summary: "[[kanatahseton|카나타세둔]]의 집에서 [[clan-mother|원로]]는 [[ratonhnhaketon|라둔하게둔]]에게 우리가 왜 숲을 벗어나지 않는지, 왜 다른 카니아게하가의 전쟁에 함께하지 않는지 궁금해하는 것을 안다며 오늘 밤 그 이유를 알려 주겠다고 한다. 이 마을은 성지에 있고, 성지의 존재를 숨기는 것이 무엇보다 중요한 의무였다는 것이다. 라둔하게둔이 적들의 힘을 키우는 일이라도 말이냐고 하자, 원로는 참으로 어려운 일이지만 성지의 지식은 위험을 초래할 수도 있다고 한다. 원로가 상자에서 꺼낸 구슬을 건네며 '문이다'라고 하자 빛이 퍼지고, [[juno|주노]]가 나타나 '어서 와라, 수호자여'라고 한다. 정령이냐는 물음에 주노는 그렇게 생각하고 싶다면 그렇다고 하고, 이곳은 넥서스라고 알려진 장소로 모든 가능성을 가늠해 올바른 길을 택하게 하는 곳이라며 그 길은 라둔하게둔이 가야 할 길이라고 한다. 독수리의 모습으로 주노를 따라 날며, 주노는 그가 도착하기를 수 세기 동안 기다렸다며 그가 바로 '그'에게 마지막 조각을 가져다줄 자이고 그러면 그가 문을 열 것이라고 한다. 주노는 비밀리에 힘을 키워 이 땅을 정복하려는 무리가 있고 그들이 성공하면 성소가 파괴될 것이라며, 라둔하게둔은 특별한 혈통으로 과거와 현재와 미래의 많은 것들이 연결되어 있고 세상의 많은 것들을 변화시켜 왔다고 한다. 우리의 일을 방해하려는 자들로부터 성소를 보호해야 하며, 이대로 있으면 너무 이른 접촉이 혼란을 일으켜 마을과 동족들이 멸망당할 것이라고 한다. 어떻게 하면 되느냐는 물음에 주노는 그를 가르칠 사람을 찾게 될 것이라며 한 문양을 보여 주고 따라오라고 한다. 깨어난 라둔하게둔이 땅에 그 문양을 그리자, 원로는 어디서 보았느냐고 묻는다. 라둔하게둔은 정령이 보여 주었으며 스승을 만나게 될 것이라고 했다고 하고, 언젠가 계곡 바깥의 사람들이 돌아올 것이라며 가만히 기다리지 않겠다고 한다. 원로는 이 땅을 지키겠다고 맹세했지만 세상은 변해 가고 평생 숨어 지낼 수는 없다며 그를 보내 주고, 동쪽으로 가면 원하던 것을 찾을 것이며 그곳에서 네 어미를 도와준 남자가 만든 그 문양을 보았으니 그가 너를 도울 것이라고 한다.",
        links: ["grand-temple"],
        sources: at(AC3_P12, [50, 522])
      },
      {
        id: "ev-ac3-boorish-man", year: 1769, month: 10, day: 28, game: "ac3",
        title: "천박한 남자",
        brief: "[[ratonhnhaketon|라둔하게둔]]은 문양이 있는 [[achilles|아킬레스]]의 저택을 찾아가 거절당하지만 끈질기게 버틴다. 밀렵꾼의 습격 뒤 아킬레스는 [[assassins|암살단]]과 [[templars|템플 기사단]] 이야기를 들려주고 그를 훈련시키기로 한다.",
        summary: "[[ratonhnhaketon|라둔하게둔]]은 집을 나와 동쪽으로 가서, 강도들에게 쫓기는 노인을 본 뒤 그 노인 [[achilles|아킬레스]]의 저택에 이른다. 당신이 자신을 훈련시켜 줄 거라고 들었다는 라둔하게둔에게 아킬레스는 안 된다며 문을 닫고, 라둔하게둔은 마구간에서 밤을 지새우며 다시 찾아간다. 아킬레스는 꺼지라고 하고, 무엇을 걱정하느냐는 라둔하게둔에게 너 같은 오만한 꼬맹이를 걱정하겠느냐며, 영웅이 되어 말을 타고 세상을 구하고 싶겠지만 그러다 죽는 수가 있고 세상은 변했으니 너도 그러는 편이 낫다고 한다. 라둔하게둔은 절대 떠나지 않겠다며 그가 반드시 자신을 훈련시키게 될 것이라고 한다. 그날 밤 저택을 노리고 몰려든 밀렵꾼들이 라둔하게둔을 덮치고, 그들은 그 늙은이와 같이 일하느냐며 그를 쓰러뜨리지만 아킬레스가 나타나 밀렵꾼들을 처치한다. 저택 안에서 이름을 묻는 아킬레스에게 라둔하게둔은 이름을 밝히고 이 문양을 찾아야 한다고 하며, 아킬레스는 그 문양이 무엇을 나타내는지 아느냐, 누군가에게 말한 적은 있느냐고 묻고 아니라는 대답에 그래서 무사했다고 한다. 그는 라둔하게둔이 말하는 정령이 [[ezio|에지오]]가 봉인을 풀었을 때부터 몇 세기 동안 [[assassins|암살단]]을 괴롭혔다며, 암살단과 [[templars|템플 기사단]]에 대한 긴 이야기를 들려준다. 암살자들이 템플 기사단을 추적하는 것은 그들이 성공하면 정령의 비전이 실제가 되기 때문이라는 말에 라둔하게둔은 자신이 그들을 막겠다고 한다. 아킬레스는 지하실로 데려가 함부로 저걸 걸치고 암살자 행세를 할 생각은 하지 말라고 하면서도, 당연히 끌리겠지라며 그를 훈련시켜 주겠으니 그 로브를 입을 자격이 있는지 알게 될 것이라고 한다. 지하실의 초상화들 앞에서 템플 기사단이 무엇을 원하느냐는 물음에 아킬레스는 그들은 항상 조종하기를 원하며, 식민지에서 혼돈 속의 과거를 버리고 새로 시작할 기회를 발견했고 그것이 그들이 영국을 지지하는 이유라고 한다. 라둔하게둔이 그들은 죽어야 한다며 자신의 아버지도 그러냐고 하자, 아킬레스는 특히 네 아버지가 그렇다며 그가 바로 모든 것을 총괄하는 사람이라고 한다.",
        links: [],
        sources: at(AC3_P13, [22, 905])
      },
      {
        id: "ev-ac3-trip-to-boston", year: 1770, yearVerified: true, month: 3, day: 5, dateGuess: true, game: "ac3",
        title: "보스턴으로의 여정",
        brief: "1770년 [[achilles|아킬레스]]는 [[ratonhnhaketon|라둔하게둔]]에게 '코너'라는 이름을 붙여 주고 [[boston|보스턴]]에 데려간다. 의사당 앞 군중 속에서 코너는 처음으로 아버지 [[haytham-kenway|헤이덤]]을 보고, 곧 영국군의 발포가 시작된다.",
        summary: "[[ratonhnhaketon|라둔하게둔]]은 달리기, 벽 타기, 전투, 낙법뿐 아니라 언어, 철학, 사고, 예술 등을 훈련받았고, [[achilles|아킬레스]]는 암살자와 [[templars|템플 기사단]]의 구조와 기원, 목적을 알려 주었다. 라둔하게둔이 마을을 불태운 사람들과 [[charles-lee|찰스 리]]와 한 약속에 대해 이야기하자, 아킬레스는 그들이 템플 기사단이며 그 우두머리가 다름 아닌 그의 아버지라는 것도 알려 주었다. 어느 날 아침 아킬레스는 집을 손보기로 결심했다며 라둔하게둔을 마차에 태우고 [[boston|보스턴]]으로 간다. 화면에 '시퀀스 5 보스턴 1770년'이 나온다. 라둔하게둔이 굉장한 곳이라며 활기와 기회가 넘친다고 하자 아킬레스는 소수에게나 그렇다고 한다. 아킬레스는 상점에서 목록의 물건을 사 오라고 하고, 새 이름이 필요하다며 원주민보다는 스페인이나 이탈리아 사람으로 보이는 게 낫고 어느 쪽이든 자신보다는 잘 어울릴 것이라고 한다. 그건 진실이 아니라는 라둔하게둔에게 아킬레스는 때로는 '사실'과 '진실'이 다를 수도 있다며 그에게 '코너'라는 이름을 붙여 준다. 거리에서는 시민들이 동의 없이 매일 새로운 세금이 부과되고 새 법령이 선포된다고 성토하고 있다. 물건을 사고 돌아온 라둔하게둔이 무슨 일이냐고 묻자, 아킬레스는 그건 우리가 알아봐야 한다며 따라오라고 하고 소란이 일어난 의사당 앞으로 간다. [[thomas-preston|토마스 프레스턴]]이 집회는 금지되어 있다며 해산하라고 하지만 시민들은 물러서지 않는다. 아킬레스가 가리킨 곳에 [[haytham-kenway|헤이덤]]이 있고, 라둔하게둔은 '저게 내 아버지...?'라고 한다. 아킬레스는 확실히 문제가 생기겠다며 군중은 일촉즉발의 상황이니 화를 내게 해서는 안 된다고, 헤이덤과 같이 있던 자를 쫓으라고 한다. 라둔하게둔은 의사당 앞의 군중을 향해 총을 쏘려던 용병을 막지만, [[charles-lee|찰스 리]]가 하늘로 총을 쏘고 영국군 병사가 '빌어먹을! 쏴라!'라고 외치며 군중을 향한 발포가 시작된다. 헤이덤이 보낸 병사들에게 쫓기던 라둔하게둔은 몸을 숨긴다.",
        links: [],
        sources: at(AC3_P13, [905, 1418])
      },
      {
        id: "ev-ac3-bostons-most-wanted", year: 1770, yearVerified: true, month: 3, day: 5, dateGuess: true, game: "ac3",
        title: "보스턴의 수배령",
        brief: "의사당 사건의 범인으로 수배된 [[ratonhnhaketon|코너]]를 [[samuel-adams|새뮤얼 애덤스]]가 돕는다. 애덤스는 수배 전단지를 없애고 소문을 퍼뜨린 뒤 지하 터널로 코너를 빼낸다.",
        summary: "[[achilles|아킬레스]]를 찾던 [[ratonhnhaketon|코너]] 앞에 [[samuel-adams|새뮤얼 애덤스]]가 나타나 네가 아킬레스의 제자 코너냐며, 의사당 일은 알고 있다고, 아킬레스에게서 코너를 [[boston|보스턴]]에서 탈출시켜 달라는 부탁을 받았다고 한다. 거리에서는 의사당 사건의 용의자가 거리를 활보하고 있다며 그를 심판대에 세우는 자는 10파운드를 받게 될 것이라는 공고가 나온다. 애덤스는 먼저 수배 전단지부터 없애라고 하고, 코너는 전단지를 떼어 낸다. 애덤스는 돈만 받으면 우리 편이 될 [[cyrus|사이러스]]를 소개하고, 돈을 받은 사이러스는 오늘 총을 쏜 사람이 변장하고 있었다며 현장 근처에서 가발과 화장품이 발견되었고 창백한 피부의 중년 신사가 장총을 들고 도망가는 걸 본 목격자도 있다고 외친다. 애덤스는 검문소가 설치되자 석공들이 도시 지하 전체에 깔아 둔 터널을 이용하자고 하고, 두 사람은 등불을 켜고 쥐를 따라 터널을 지나며 코너가 자물쇠를 따 문을 연다.",
        links: [],
        sources: at(AC3_P13, [1418, 2042])
      },
      {
        id: "ev-ac3-stop-the-presses", year: 1770, yearVerified: true, month: 3, day: 6, dateGuess: true, game: "ac3",
        title: "언론을 막아라",
        brief: "[[samuel-adams|애덤스]]는 인쇄업자를 움직여 [[ratonhnhaketon|코너]]의 악명을 줄이고, 거짓말에는 거짓말로 맞서는 법을 알려 준다. 코너는 항구에서 고향으로 돌아간다.",
        summary: "인쇄업자는 [[samuel-adams|새뮤얼 애덤스]]에게 아주 큰 걸 바란다며 동판을 재배치하는 건 빠르지도 쉽지도 않다고 하지만 이번만 들어주기로 하고, 애덤스는 그의 호의를 절대 잊지 않겠다고 한다. 애덤스는 [[ratonhnhaketon|코너]]에게 돌출 행동을 하면 시민들이 경비를 부르고, 형세를 뒤집으려면 수배 전단지를 없애거나 신문팔이들을 매수하거나 인쇄소에서 직접 선전물을 만들면 된다고 알려 준다. 코너가 그냥 사람들에게 무고하다고 말하면 안 되느냐며 거짓말에 거짓말로 대응하는 것이고 종이에 적힌 글은 의심의 여지도 없이 곧바로 진실이 된다고 하자, 애덤스는 놈들이 먼저 시작했다며 자신은 그저 이용하는 방법을 알려 준 것뿐이라고 한다. 다른 방법이 있을 거라는 코너에게 애덤스는 찾으면 알려 달라며, 자신도 코너만 할 때는 그랬으니 더 성장하게 될 것이라고 한다. 항구에 도착한 애덤스는 항만 관리소장에게 말하면 고향으로 데려다줄 것이라고 한다.",
        links: [],
        sources: at(AC3_P13, [2042, 2233])
      },
      {
        id: "ev-ac3-lost-son-return", year: 1770, month: 3, day: 18, game: "ac3",
        title: "집 나간 아들이 돌아왔다",
        brief: "[[boston|보스턴]]에 자신을 두고 간 이유를 따지는 [[ratonhnhaketon|코너]]에게 [[achilles|아킬레스]]는 경험보다 좋은 스승은 없다고 한다. 그리고 [[templars|템플 기사단]]과 맞설 때 필요할 거라며 숨긴 칼 한 쌍을 건넨다.",
        summary: "저택으로 돌아온 [[ratonhnhaketon|코너]]가 왜 자신을 [[boston|보스턴]]에 버리고 갔느냐고 따지자, [[achilles|아킬레스]]는 여기서 배운 훈련도 도움이 되지만 경험보다 더 좋은 선생은 없다고 한다. 아버지를 찾아야 한다는 코너에게 아킬레스는 일단 집부터 고치자고 하고, 그를 찾으면 어쩔 거냐며 코너는 이제 막 훈련을 받은 아이일 뿐이고 그는 오랫동안 기술을 연마한 성인이라고 한다. 아킬레스는 [[templars|템플 기사단]]과 맞서게 될 때가 온다면 이것이 필요할 거라며 숨긴 칼 한 쌍이 든 상자를 건네고, 자신의 생각이 변하기 전에 받으라고 한다.",
        links: [],
        sources: at(AC3_P14, [49, 117])
      },
      {
        id: "ev-ac3-river-rescue", year: 1770, month: 3, day: 18, game: "ac3",
        title: "강에서의 구출과 아킬라",
        brief: "[[ratonhnhaketon|코너]]는 강에 떠내려가던 벌목꾼을 구해 농장으로 불러들인다. [[achilles|아킬레스]]는 그를 [[robert-faulkner|로버트 폴크너]]에게 데려가 낡은 배 [[aquila|아킬라]]를 보여 준다.",
        summary: "[[godfrey|고프리]]가 사람이 죽어 간다며 도움을 청하고, [[ratonhnhaketon|코너]]는 강에서 통나무에 매달려 떠내려가던 [[terry|테리]]를 구한다. 통나무 위에서 무엇을 하고 있었느냐는 코너에게 그들은 벌목 중이었다며 이 근처에 제재소를 열고 싶다고 하고, 코너는 자신이 신세 지고 있는 언덕 위 저택 근처에 적당한 장소가 있다고 알려 준다. 제재소 근처에서 [[achilles|아킬레스]]는 코너에게 해변의 작은 오두막으로 오라며 보여 줄 '어떤 물건'이 있다고 한다. 오두막의 [[robert-faulkner|로버트 폴크너]]는 아킬레스가 코너를 소개하며 그 물건을 복구하러 왔다고 하자 반가워하며, 그녀는 대서양에서 가장 빠르고 조금 돌보아야 하지만 약간의 애정만 있으면 다시 날아다닐 것이라고 한다. 그녀가 누구냐는 코너에게 폴크너는 북해의 유령 [[aquila|아킬라]]를 모르느냐고 하고, 수리하려면 목재가 필요하다며 코너가 목재를 가져오면 선원은 자신이 모으겠다고 한다. 저택에서 아킬레스는 코너에게 농장의 거래를 관리하는 장부를 보여 주고, 장부의 옛 기록에 대해서는 열병이 생기기 전, [[templars|템플 기사단]]이 오기 전, 모든 게 틀어지기 전의 것이라고 한다.",
        links: [],
        sources: at(AC3_P14, [117, 580])
      },
      {
        id: "ev-ac3-the-hard-way", year: 1773, month: 9, day: 13, game: "ac3",
        title: "험난한 길",
        brief: "몇 년 동안 훈련과 공부를 이어 간 [[ratonhnhaketon|코너]]는 수리를 마친 [[aquila|아킬라]]로 첫 항해에 나서 선원과 대포를 구한다. 돌아온 코너에게 [[achilles|아킬레스]]는 로브와 암살자 칭호를 내린다.",
        summary: "[[ratonhnhaketon|코너]]의 회상에 따르면 그 뒤 그는 공부와 훈련, 일을 하며 시간을 보냈고, 남는 시간에는 [[achilles|아킬레스]]에게 [[templars|템플 기사단]]과 [[charles-lee|찰스 리]], 아버지에 대해 배웠다. 그들과 맞서 싸워 계획을 끝장내고 동족이 평화롭고 자유롭게 살 수 있기를 바랐지만 아직은 너무 이르다는 것을 알았고, 인내와 자제는 너무나 힘든 것이었지만 결국 완전히 익혔다. 며칠이 몇 달이 되고 몇 달이 몇 년이 되었다. 수리를 마친 [[aquila|아킬라]]에서 [[robert-faulkner|로버트 폴크너]]는 코너에게 키를 잡게 하고, 대포와 포대 사수를 구하러 마서즈비니어드 섬으로 향한다. 술집에서 폴크너는 [[amanda-bailey|아만다 베일리]]와 인사를 나누고 [[david-clutterbuck|데이비드]]와 [[richard-clutterbuck|리처드 클러터벅]] 형제에게 다시 함께 항해하자고 해 승낙을 받는다. 근처 탁자의 [[benjamin-church|벤자민 처치]]를 알아본 코너가 찰스 리는 어디 있느냐고 묻자, 처치는 그런 말투로 말하면 겁먹을 것 같으냐고 하고 함께 있던 [[nicholas-biddle|니콜라스 비들]]이 일어선다. 비들은 폴크너가 직업을 유모로 바꿨느냐고 비웃고, 아만다는 여기서는 안 된다며 그들을 내보낸다. 배로 돌아와 코너가 나이 든 사람은 템플 기사단이라며 같이 있던 사람이 누구냐고 묻자, 폴크너는 젊은 놈은 니콜라스 비들로 장교 후보생이 되기 전에는 평범한 선원이었다고 한다. 코너는 영국 프리깃을 상대로 사격 연습을 하고, 돌아가는 길에 왕가의 재산을 부순 아킬라를 공격해 온 영국 프리깃들과 싸워 물리친다. 농장에 돌아오자 아킬레스는 인사도 없이 가더니 삼 주 만에 오느냐고 하고, 지하실에서 코너에게 로브를 입게 한다. 그는 예전 같았으면 의식을 치렀겠지만 우리는 그런 것에 연연하는 성격이 아니라며, 코너는 필요한 능력을 갖추었고 분명한 목적의식이 있으니 칭호를 내려 주겠다고, 형제가 된 것을 환영한다고 말한다.",
        links: ["assassins"],
        sources: at(AC3_P14, [685, 1726])
      },
      {
        id: "ev-ac3-johnsons-trail", year: 1773, month: 10, game: "ac3",
        title: "존슨을 추적하라",
        brief: "[[william-johnson|윌리엄 존슨]]이 [[kanatahseton|카나타세둔]]의 땅을 사려 한다는 소식에 [[ratonhnhaketon|코너]]는 전쟁을 선언한다. [[boston|보스턴]]에서 [[samuel-adams|새뮤얼 애덤스]]의 도움으로 존슨이 차를 밀수해 돈을 모은다는 걸 알고 그의 차를 없앤다.",
        summary: "[[ratonhnhaketon|코너]]의 독백에 따르면 세상은 혼란스러웠고 왕족과의 불안한 동맹이 흔들리기 시작했으며, [[templars|템플 기사단]]이 그 뒤에서 모든 것을 조작하고 있었다. 코너는 적을 알아야만 적을 막을 수 있다며 그들이 어떤 음모를 꾸미는지 밝혀내야 한다고 여겼다. 저택에서 [[achilles|아킬레스]]는 코너에게 승표, 곧 로프 다트를 보여 주며 샤오 윤에게 공급받은 도구 가운데 하나라고 한다. 그때 [[kanentokon|카나도곤]]이 찾아와, 백인들이 와서 그 땅을 팔 것이고 연맹의 동의도 얻었다며 마을을 떠나라고 했다고, 사절을 보냈지만 들으려 하지 않았다고 전한다. 당연히 거절해야 한다는 코너에게 카나도곤은 추장의 뜻을 거스를 수 없지만 고향을 포기해서도 안 된다며, 이 일을 벌인 자는 [[william-johnson|윌리엄 존슨]]이고 [[boston|보스턴]]에서 매매를 준비하고 있다고 한다. 코너는 매매가 아니라 강도질이라고 하고, 아킬레스는 그 자들은 강하다며 꼭 그렇게 해야겠다면 보스턴에서 샘 애덤스를 찾으라고 한다. 코너는 기둥에 도끼를 박아 넣으며 자신의 부족은 이렇게 전쟁의 시작을 알리고 전쟁이 끝나면 다시 뽑아낸다고 한다. 보스턴에서 [[paul-revere|폴 리비어]]가 [[samuel-adams|새뮤얼 애덤스]]를 '샘'이라 부르며 시위만으로는 부족하고 편지만 보낼 게 아니라 행동해야 한다고 하자, 애덤스는 불만에는 공감하지만 벌집을 건드리고 싶지는 않다고 한다. 코너가 윌리엄 존슨을 찾는 걸 도와 달라고 하자, 애덤스는 도와줄 사람들을 만나게 해 주겠다며 사람들이 불의에 대항해 일어서는 건 좋은 일이라고 한다. 코너가 그런 분이 노예를 부리느냐고 하자, 애덤스는 슈리는 문서상으로는 자유의 몸이라며 개혁을 했음에도 사람들이 그런 야만적인 행위에 집착하는 것은 비극이라고 하고, 우선 우리의 권리를 지키는 데 집중해야 다른 문제에도 신경 쓸 수 있다고 한다. 코너가 당신들이 노예 생활이라도 하는 것처럼 말한다고 하자 애덤스는 영국군에 징집당한 이웃에게 그렇게 말해 보라고 한다. 가는 길에 코너는 세금 징수원과 영국군 병사들에게 맞서는 [[stephane-chapheau|스테판 샤포우]]를 돕는다. 애덤스는 코너에게 술집 주인 [[william-molineux|윌리엄 몰리뉴]]와 새 사업의 운영자 스테판 샤포우를 소개하고, 몰리뉴는 징수원들이 점점 더 난폭해진다고 한다. 애덤스는 사람들에게 혼자가 아니라는 사실을 알려야 한다며 최근 항구의 차 수입 반대 시위를 시민들이 주목하고 있다고 한다. 몰리뉴는 윌리엄 존슨이 차를 밀반입하고 있으며 그의 부하가 자신에게 차를 팔려고 했다고, 견본에 인장도 찍혀 있었다고 한다. 코너가 존슨이 동족의 동의 없이 마을의 땅을 구입하려 한다고 하자, 애덤스는 밀수로 번 돈으로 땅을 인수하려는 게 확실하다며 세금을 징수한 자와 차를 파는 자가 동일인이라는 데 한 표 건다고 하고, 코너에게 부두로 가서 차를 수몰시키라고 한다. 코너는 부두에서 존슨 부하들의 차 상자들을 파괴한다.",
        links: [],
        sources: at(AC3_P16, [12, 820])
      },
      {
        id: "ev-ac3-angry-chef", year: 1773, month: 12, day: 3, game: "ac3",
        title: "열받은 주방장",
        brief: "물건을 털린 [[stephane-chapheau|스테판 샤포우]]가 영국군과 징수원에게 맞서고, [[ratonhnhaketon|코너]]가 그를 돕는다. 징수원은 존슨을 위해 일했다고 실토하고, 스테판은 코너에게 충성을 약속한다.",
        summary: "샘 [[samuel-adams|애덤스]]의 행방을 묻는 [[ratonhnhaketon|코너]]에게 [[stephane-chapheau|스테판 샤포우]]는 누가 자기 집을 털었다며 본때를 보여 주겠다고 하고 물건을 되찾으러 뛰쳐나간다. 스테판은 더러운 놈들이 캐나다에서 아버지를 빼앗아 가더니 이제 [[boston|보스턴]]에서는 자신의 재산을 털어 간다며, 우리는 영국인도 왕의 신민도 아닌 자유인이고 여기는 우리 도시라고 외치며 영국군 병사들과 싸운다. 코너는 불의에 맞설 다른 방법이 있을 거라며 말리지만 스테판은 너무 오랫동안 참아 왔다고 한다. 광장에서 한 징수원이 존슨에게 차가 갑자기 사라졌다고 전하라는 거냐며 주모자를 찾아오라고 부하를 다그치고, 코너는 기회를 만들어 보자고 한다. 스테판은 징수원을 칼로 찌르며 영국 의회가 어떻게 되었건 사람들을 착취할 권리는 없다고 하지만, 징수원은 영국 의회가 아니라 [[william-johnson|윌리엄 존슨]]을 위해 일한다고 한다. 코너는 그의 고통을 끝내 주자고 한다. 지붕 위에서 코너가 사람들이 스테판의 말에 동조한 것 같다고 하자, 스테판은 사람들이 귀 기울인 건 진실을 외쳤기 때문이며 그것은 보물보다 더 큰 가치가 있으니 물건 따위는 중요하지 않다고 하고, 술을 사겠다고 했던 대신 충성을 약속한다. 코너는 샘 애덤스를 찾아봐야겠다고 한다.",
        links: [],
        sources: at(AC3_P16, [880, 1213])
      },
      {
        id: "ev-ac3-tea-party", year: 1773, month: 12, day: 16, game: "ac3",
        title: "다과회",
        brief: "1773년 [[boston|보스턴]] 다과회. [[ratonhnhaketon|코너]]는 자유의 아들들을 이끌고 배의 차 상자들을 바다에 버리며 존슨의 자금줄을 끊는다. 부두 건너편에서 존슨, [[john-pitcairn|핏케언]], [[charles-lee|찰스 리]]가 지켜본다.",
        summary: "[[boston|보스턴]] 거리에서 시민들은 배를 화물째 전부 돌려보내기로 했지만 허친슨 총독이 거부해, 사람들에게 차를 팔아 돈을 벌고 왕에게는 감사하다며 아부를 떨 것이라고 수군거린다. [[william-molineux|윌리엄 몰리뉴]]는 [[ratonhnhaketon|코너]]에게 신호를 기다리고 있다고 하고, [[samuel-adams|새뮤얼 애덤스]]가 '이 회의는 조국을 구하기 위해 더 이상 할 수 있는 일이 없소'라고 외치자 저것이 신호라고 한다. 코너는 끌려다녔다며 정확히 무엇을 하려는 건지 알고 싶다고 하고, 애덤스는 나다니엘 브래들리의 집에서 남은 동지들을 불러 모은 뒤 그리핀즈 와프로 가서 배에 올라 차를 전부 바다에 버릴 거라고 한다. 애덤스는 자유의 아들들은 영국에 경고를 보내는 것이고 코너는 윌리엄 존슨의 자금을 박탈하는 것이니 승리는 우리의 것이라며, 코너에게 지휘를 맡긴다. 부두에 경비병들이 있자 몰리뉴는 대중의 분노를 이용하자고 하고, [[stephane-chapheau|스테판 샤포우]]는 코너가 말만 하면 그대로 하겠다고 한다. 코너가 경비병들을 처리하자 일행은 배의 차 상자들을 바다에 버리기 시작하고, [[paul-revere|폴 리비어]]가 상비군이 온다고 외치자 코너가 그들을 막는다. 애덤스는 다 됐다고 외치고, 스테판은 코너를 위해 하나 챙겨 왔다며 마지막 상자를 건넨다. 코너는 부두 건너편에서 지켜보는 [[william-johnson|윌리엄 존슨]], [[john-pitcairn|존 핏케언]], [[charles-lee|찰스 리]]를 바라보며 마지막 상자를 바다에 던진다.",
        links: [],
        sources: at(AC3_P17, [39, 650])
      },
      {
        id: "ev-ac3-hostile-negotiations", year: 1774, month: 7, day: 11, game: "ac3",
        title: "적대적 협상",
        brief: "존슨이 돈을 들고 돌아와 원주민 장로들에게 땅을 팔라고 압박하다 위협까지 하자, [[ratonhnhaketon|코너]]가 나타나 그를 처치한다. 존슨은 땅을 사려 한 것이 원주민을 지키기 위해서였다고 말한다.",
        summary: "농장으로 돌아온 [[ratonhnhaketon|코너]]가 끝났다고 하자 [[achilles|아킬레스]]는 존슨은 죽었느냐고 묻고, 코너는 차를 없애자 도망갔다고 한다. 아킬레스는 새로운 계략을 짜고 있을 게 확실하다며 그를 죽였어야 했다고 하고, 코너는 그럴 필요는 없었다고 한다. 얼마 뒤 [[kanentokon|카나도곤]]이 찾아와 [[william-johnson|윌리엄 존슨]]이 땅을 살 돈을 가지고 돌아와 장로들과 만나고 있으며, 장로들에게 거절하라고 했지만 코너가 개입하지 않으면 그의 뜻대로 될 것 같다고 한다. 아킬레스는 [[templars|템플 기사단]]에게는 풍부한 자원이 있다며 경고하지 않았느냐고 한다. 카나도곤은 존슨의 저택은 강 건너에 있고 강은 경비가 삼엄하다고 알려 준다. 회담에서 존슨은 형제들이라 부르며 같은 것을 찾지 않느냐고, 평화롭고 번창하고 기름진 땅을 원하지 않느냐고 하지만, 원주민들은 우리는 당신의 형제가 아니며 그 땅은 누구의 소유도 아니라고 한다. 존슨이 당신들이 안전하길 바랄 뿐이라고 하자, 원주민들은 우리 땅을 넘겨주는 계약서에 서명하면 영원히 빚을 지게 될 것이라고 하고, 일부는 화약과 무기에 대적할 방법이 없다며 서명해야 한다고 한다. 우리를 보호하고 싶다면 총과 말을 달라는 원주민에게 존슨은 전쟁은 해답이 될 수 없다고 하고, 원주민은 스탠윅스를 기억하고 당신이 경계선을 옮긴 것도 기억한다며 우리는 협상하거나 판매하러 온 것이 아니라 떠나라는 말을 하러 왔다고 한다. 존슨은 당신들에게는 칼이 더 잘 먹힐지도 모르겠다며 위협하고, 원주민들을 해치려 한다. 코너가 나타나자 존슨은 부하를 보내 대적할 생각이었느냐며 돌려보내지 않으면 전부 죽이겠다고 하지만, 코너는 존슨을 처치한다. 코너가 네 계획은 끝장났다며 이 땅을 템플 기사단에게 바치려 했다고 하자, 존슨은 그건 저들을 보호하기 위해서였다고, 조지 왕이 원주민에게 피해를 주지 않으려 노심초사할 만큼 착한 사람인 줄 아느냐고, 식민지 사람들은 필요할 때는 기꺼이 거래하지만 땅이 필요해지면 달라질 것이라고 한다. 코너가 식민지 사람들은 이로쿼이에게 화살을 겨누지 않았다고 하자, 존슨은 아직은 아니지만 언젠가는 달라질 것이며 그게 세상의 이치라고, 자신은 그걸 막을 수 있었다고 한다. 코너가 구원을 말하지만 그들을 죽이고 있다고 하자, 존슨은 그들이 자신의 말을 듣지 않았기 때문이고 코너도 마찬가지라고 한다. 코너는 '얼굴 없는 자가 당신이 찾던 평화를 가져다주기를'이라고 말한다.",
        links: [],
        sources: at(AC3_P17, [740, 1305])
      },
      {
        id: "ev-ac3-midnight-ride", year: 1775, month: 4, day: 18, game: "ac3",
        title: "한밤의 여행",
        brief: "존슨의 편지로 [[john-pitcairn|핏케언]]의 음모를 알게 된 [[ratonhnhaketon|코너]]는 [[paul-revere|폴 리비어]]와 함께 한밤중에 말을 달려 영국군이 온다고 마을들에 알리고, 렉싱턴의 [[samuel-adams|애덤스]]와 [[john-hancock|핸콕]]을 피신시킨다.",
        summary: "[[ratonhnhaketon|코너]]의 독백에 따르면 [[william-johnson|윌리엄 존슨]]의 죽음과 함께 땅을 빼앗으려던 [[templars|템플 기사단]]의 음모도 막을 내렸지만, 그의 시체에서 발견한 편지에는 애국자의 무기와 보급품을 없애 버리라는 명령이 적혀 있었고 수신인은 [[john-pitcairn|존 핏케언]]이었다. 코너는 핏케언이 살아 있는 한 위협은 계속된다고 여겼다. 저택에서 코너가 성취감을 느낄 줄 알았는데 후회만 남는다고 하자 [[achilles|아킬레스]]는 세상에 가벼운 목숨은 없으니 그래야 한다고 하고, 진정한 자유를 얻으려면 템플 기사단을 모두 제거해야 하며 그의 아버지까지도 그렇다고 한다. 아킬레스는 [[paul-revere|폴 리비어]]가 보낸 지원 요청서를 전하며 존 핏케언의 이름이 언급되었다고 하고, 코너는 [[boston|보스턴]]의 리비어의 집으로 간다. 리비어는 [[william-dawes|윌리엄 도스]]와 로버트 뉴먼을 소개하고, 핏케언이 애덤스와 [[john-hancock|핸콕]]이 숨어 있는 렉싱턴을 공격할 준비를 하고 있으며 그 뒤 무기와 보급품을 파괴하러 콩코드로 진격할 것이라고 한다. 혼자서는 상대가 안 되지만 출진 명령만 기다리는 군대가 있다며, 리비어는 코너와 함께 찰스 강을 건너 사람들을 깨우고, 도스는 육로로 같은 일을 하고, 뉴먼은 크라이스트 교회에서 적들이 바다로 오면 등불 두 개로 신호를 보내게 한다. 코너와 리비어는 말 한 필을 함께 타고 마을들을 돌며 영국군이 온다고 알리고, 영국군 정찰병들을 피해 [[samuel-prescott|새뮤얼 프레스콧]]에게도 병력을 소집하게 한다. 렉싱턴에서 [[samuel-adams|새뮤얼 애덤스]]는 [[william-dawes|윌리엄]]에게 들었다며 그냥 두라고, 어차피 아무것도 못 찾을 것이라고 하지만, 코너가 핏케언은 당신을 죽이려 한다고 하자 떠나기로 한다. 리비어는 도스와 자신은 콩코드로 가겠다며 코너에게 남아서 [[john-parker|존 파커]]를 도와 도시를 방어해 달라고 한다.",
        links: [],
        sources: at(AC3_P18, [14, 1068])
      },
      {
        id: "ev-ac3-lexington-concord", year: 1775, yearVerified: true, month: 4, day: 19, game: "ac3",
        title: "렉싱턴과 콩코드",
        brief: "1775년 4월 19일 렉싱턴에서 전투가 시작된다. [[ratonhnhaketon|코너]]는 콩코드로 가서 민병대를 지휘해 다리를 지켜 내고, [[john-pitcairn|핏케언]]은 후퇴한다.",
        summary: "화면에 '렉싱턴 1775년 4월 19일'이 나온다. [[john-parker|존 파커]]는 자리를 잡으라며 먼저 사격하지는 말고 대기하되 놈들이 전쟁을 원한다면 대응하라고 하고, [[john-pitcairn|존 핏케언]]의 부대가 나타난다. 총격 속에 일부 민병대가 달아나자 파커는 겁쟁이 자식들이라며 화를 내고, [[ratonhnhaketon|코너]]는 저들은 돌아오지 않을 것이니 남은 병력으로 할 수 있는 일을 해야 한다고 한다. 파커는 코너에게 콩코드로 가서 지휘자에게 이걸 보여 주라며 아마 [[james-barrett|제임스 바렛]]이라는 사람일 것이라고 한다. 코너는 가는 길에 영국군에게 포로로 잡힌 사람들을 구한다. 콩코드에서 코너가 렉싱턴이 공격당했고 영국군이 진군해 오고 있다고 하자, 바렛은 그럴 리 있나, 내가 왜 부하들을 이곳에 소집했다고 생각하느냐며 죽기 싫으면 돌아가라고 하지만, [[william-dawes|윌리엄 도스]]가 코너를 보증한다. 리비어는 어디 있느냐는 코너에게 도스는 붙잡혔지만 위기에 익숙한 친구라 무사할 것이라고 한다. 바렛은 전투가 시작되면 콩코드를 수비하기 위해 위치를 고수해야 하며, 부하들은 좋은 사람들이지만 훈련된 군인이 아니라며 코너에게 지휘를 맡긴다. 코너의 지휘 아래 민병대는 다리를 지켜 내고, 핏케언은 후퇴를 명령한다. 바렛은 핏케언이 척박한 영국으로 돌아가 다음 계획을 위해 정비하고 있을 것이라고 하고, 코너는 그걸로는 부족하다고 한다.",
        links: [],
        sources: at(AC3_P18, [1074, 1625])
      },
      {
        id: "ev-ac3-conflict-looms", year: 1775, yearVerified: true, month: 6, day: 16, game: "ac3",
        title: "새로운 사령관",
        brief: "1775년 6월 필라델피아에서 [[george-washington|조지 워싱턴]]이 총사령관이 되고, [[ratonhnhaketon|코너]]는 그 자리를 탐내던 [[charles-lee|찰스 리]]와 다시 마주친다. [[samuel-adams|애덤스]]는 [[john-pitcairn|핏케언]]이 [[boston|보스턴]]에 있다고 알려 준다.",
        summary: "화면에 '시퀀스 7 필라델피아 1775년 6월 16일'이 나온다. [[george-washington|조지 워싱턴]]은 사람들 앞에서 이렇게 중요한 소명을 맡겨 준 데 감사하다며, 자신에게 부여된 권위 있는 자리를 자기 자신과 동일시하지 않는다는 점을 기억해 달라고 한다. [[samuel-adams|새뮤얼 애덤스]]가 조지보다 이 일에 어울리는 자는 없다고 하자, [[charles-lee|찰스 리]]는 자신은 생각이 조금 다르다고 한다. [[ratonhnhaketon|코너]]가 찰스 리의 이름을 부르자 찰스는 우리가 아는 사이였느냐고 하고, 코너는 기억할 거라는 기대는 애초에 하지 않았다고 한다. 애덤스는 둘이 다투는 걸 원하지 않았다며 코너에게 새로운 총사령관 조지 워싱턴을 소개한다. 워싱턴은 렉싱턴에서 샘과 존을 구했다는 코너에게 겸손하다며 자네 같은 사람이 더 많으면 좋겠다고 하고, 찰스를 만나야 한다며 지휘관 자리에서 밀려난 것이 탐탁지 않은 모양이라고 한다. 코너가 [[john-pitcairn|핏케언]]의 소식을 묻자, 애덤스는 놈이 수천의 병력과 함께 [[boston|보스턴]]에 자리를 잡았고 다행히 보스턴에 공세를 펼치고 있으며 이것을 전하면 벙커힐 주둔지에서 그를 찾을 수 있을 것이라고 한다. 애덤스는 핏케언은 매우 위험한 자라며 빨리 제거할수록 좋다고 하고, 코너에게 우선 보스턴으로 가라고 한다.",
        links: [],
        sources: at(AC3_P18, [1631, 1775])
      },
      {
        id: "ev-ac3-conflict-looms-hill", year: 1775, yearVerified: true, month: 6, day: 16, dateGuess: true, game: "ac3",
        title: "드러나는 갈등",
        brief: "[[samuel-adams|애덤스]]는 렉싱턴에서 처음 쏜 쪽이 왕당파였다는 소문을 퍼뜨리자고 하고, [[ratonhnhaketon|코너]]는 진실을 바꾸는 데 반대한다. 브리즈힐에서 코너는 [[john-pitcairn|핏케언]]을 끌어내려고 포격하던 배들을 무력화한다.",
        summary: "필라델피아에서 [[samuel-adams|새뮤얼 애덤스]]는 [[ratonhnhaketon|코너]]에게 [[george-washington|워싱턴]] 사령관이 다음 공격지를 정해야 하고 우리는 메시지를 작성해야 한다며, 신문사와 접촉해 렉싱턴에서 처음 총을 쏜 사람이 왕당파였다는 소식을 퍼뜨려야 한다고 한다. 처음 쏜 사람이 누구인지는 아무도 모른다는 코너에게 애덤스는 그래서 서둘러야 한다며, 대중이 이것이 정당방위라고 믿게 하지 않으면 우리는 반역을 저지른 것이 된다고 한다. 코너가 부정한 것 같다고 하자 애덤스는 폭군 앞에 굽실거리는 것이 낫겠느냐며, 이 전쟁은 전장만이 아니라 가슴과 이성 속에서도 싸워야 하는 전쟁이고 생명을 구하기 위한 약간의 연극은 부정한 것이 아니라고 한다. 코너는 누구도 자유를 거부하지는 않지만 진실을 바꾸는 것은 위험한 길이 될 것 같다고 한다. [[boston|보스턴]] 근처의 야영지에서 애국자 병사는 애덤스가 보냈다는 코너를 안내하며 이곳은 벙커힐이 아니라 브리즈힐이고 야영지 위치에 대해 의견 충돌이 있었다고 한다. 그는 토리 당원 놈들은 꿈쩍도 안 하고 밀어붙일 때마다 손실만 생기며, 윗분들이 언덕에 대포를 집결시킬 생각이라고 한다. [[john-pitcairn|존 핏케언]]은 코빼기도 안 보이고 가끔 나타나 조롱하거나 대포를 쏘아 댄다고 한다. [[israel-putnam|이스라엘 퍼트넘]]은 주둔지를 벙커힐에 세웠어야 했다며 브리즈힐은 도시와 가까워 포격의 우려가 있다고 하고, [[william-prescott|윌리엄 프레스콧]]은 상황에 맞지 않는 명령이었기 때문에 할 수 없이 적절한 결정을 내렸을 뿐이라고 맞선다. 퍼트넘은 무슨 헛소리인지 이해가 안 된다며 다투다가, 포탄이 떨어지자 벙커힐로 돌아가겠다고 한다. 코너가 핏케언을 찾는다고 하자 퍼트넘은 그가 도시 내부에 숨어들었으니 저 배가 계속 공격하는 한 물러나지 않을 것이라고 하고, 배가 공격을 중단하면 핏케언이 모습을 드러낼 것이라고 한다. 코너는 성공하면 이 깃발을 올리겠다고 하고, 퍼트넘은 장례식은 성대히 치러 주겠다고 한다. 코너는 배들에 올라 화약을 터뜨리고 깃발을 바꿔 단다.",
        links: [],
        sources: at(AC3_P20, [13, 530])
      },
      {
        id: "ev-ac3-bunker-hill", year: 1775, yearVerified: true, month: 6, day: 17, dateGuess: true, game: "ac3",
        title: "벙커힐 전투",
        brief: "벙커힐 전투 중 [[ratonhnhaketon|코너]]는 몰튼 힐의 [[john-pitcairn|핏케언]]을 처치한다. 핏케언은 [[samuel-adams|애덤스]]와 [[john-hancock|핸콕]]을 죽이려던 게 아니라 협상하려 했다고 말하고, 그의 편지에는 [[george-washington|워싱턴]] 암살 계획이 적혀 있었다.",
        summary: "[[israel-putnam|이스라엘 퍼트넘]]은 병사들에게 적들이 수적으로 우세하고 무기도 월등하며 훈련도 잘 받았지만 저들에게는 신념과 배려가 없고 우리에게는 규율과 질서, 열정과 믿음이 있다며, 경계를 유지하고 탄을 아끼고 적의 흰자위가 보일 때까지 사격하지 말라고 연설한다. 멋진 연설이었다는 [[ratonhnhaketon|코너]]에게 퍼트넘은 전부 거짓말이었다고 하고, [[john-pitcairn|존 핏케언]]은 말한 대로 [[boston|보스턴]]을 떠나 몰튼 힐에 있지만 큰 소동이 일어나지 않는 한 접근할 방법이 없다고 한다. 정면으로 접근하겠다는 코너에게 퍼트넘은 오늘만 벌써 두 번째 무모한 제안이라며 무식하면 용감하다고 하고, 코너는 돌아오면 사과해 달라고 한다. 몰튼 힐에서 핏케언은 장교들에게 전쟁은 순조로운 것 같지만 우리가 바랐던 것이 전쟁은 아니라며, 무엇을 위해서 형제들을 죽이고 있는지, 의무 때문인지 묻고 클린턴과 피고트에게 다음 공격을 준비하자고 한다. 코너는 핏케언을 처치한다. 왜 이런 짓을 했느냐는 핏케언에게 코너는 [[samuel-adams|애덤스]]와 [[john-hancock|핸콕]]을 지키기 위해서라며 그가 그들을 죽이려 했다고 하고, 핏케언은 그들을 죽이려던 것이 아니라 협상하려 했을 뿐이며 상의할 일이 무척 많았는데 코너 때문에 전부 끝이라고 한다. 유언을 전하겠다는 코너에게 핏케언은 그들이 무기를 버리고 전쟁을 막아야 한다고 하고, 왜 영국군이 아닌 그들이어야 하느냐는 물음에는 영국군에게도 같은 요청을 했으며 시간이 더 필요했을 뿐 자신이 역할을 완수했다면 성공했을 것이라고 한다. 코너가 뒤에서 조종하는 역할이냐고 하자 핏케언은 우리가 조종하는 것이 나았을 것이라고 하고, 코너는 사람들에게는 자유의지가 있다고 한다. 핏케언은 이상론에 빠져 있다며 검술 실력은 훌륭하지만 생각은 어리고 결국 코너로 인해 더 많은 희생이 뒤따를 것이라고 한다. 진지로 돌아온 코너에게 퍼트넘은 너무 많은 희생을 치러 후퇴 명령을 내리는 중이라며 영국군이 이곳을 원하니 넘겨주기로 했고 진짜 중요한 건 보스턴이라고 한다. 코너가 그보다 더 큰 문제가 있다며 핏케언에게서 가져온 편지를 건네자, 퍼트넘은 놈들이 [[george-washington|워싱턴]] 사령관을 살해할 계획이었다고 적혀 있다며 놀란다.",
        links: [],
        sources: at(AC3_P20, [536, 1174])
      },
      {
        id: "ev-ac3-something-on-the-side", year: 1776, month: 6, game: "ac3",
        title: "이면의 무언가",
        brief: "[[george-washington|워싱턴]] 암살을 막기 위해 [[ratonhnhaketon|코너]]는 [[benjamin-tallmadge|벤자민 탤미지]]와 뉴욕으로 가서 위조 조직을 이끄는 [[thomas-hickey|토마스 힉키]]를 붙잡지만, 둘 다 화폐 위조 혐의로 체포된다.",
        summary: "[[ratonhnhaketon|코너]]의 독백에 따르면 [[templars|템플 기사단]]은 돈으로 안 되자 힘으로 밀어붙였지만, 존슨과 [[john-pitcairn|핏케언]]을 제거했으니 놈들의 계략도 끝장이었다. [[george-washington|조지 워싱턴]]이 식민지 주민들을 규합해 자유를 향한 행보를 시작할 것이니 템플 기사단이 그를 처치하려는 것은 당연했고, 코너는 그를 구해야 조직이 번창하고 동지들이 안전할 수 있다고 여겼다. 템플 기사단은 자기 사람들이 혁명 중에 사라졌다고 믿고 [[assassins|암살단]]이 사라져 더 이상 위협은 없다고 생각하지만, 곧 사실을 파악하고 그의 존재를 눈치챌 것이니 신중해야 한다고 했다. 저택에서 [[achilles|아킬레스]]는 찰스 리나 아버지를 추적하는 동안 폴 리비어나 렉싱턴과 콩코드의 사람들은 어찌 되겠느냐며, 그의 투쟁이 곧 식민지 주민들의 투쟁이니 하나를 구하면 다른 하나도 구하는 셈이라고 한다. 헛수고라고 하면서도 격려를 해 준다는 코너에게 아킬레스는 맞는 말이지만 그가 성공하는 걸 보니 자부심이 생긴다고 하고, 두 사람은 티격태격한다. 아킬레스는 코너에게 [[benjamin-tallmadge|벤자민 탤미지]]를 소개하며 그의 아버지가 조직의 일원이었다고 한다. 탤미지는 총사령관 암살 음모를 밝혀냈다는 코너에게 [[thomas-hickey|토마스 힉키]]를 맡아 달라며 돕겠다고 하고, 함께 뉴욕으로 가자고 한다. 가는 길에 탤미지는 누구나 평등하고 자유로운 세상을 원한다며, 아버지는 뛰어난 암살자였다지만 자신은 언젠가 자식을 갖고 싶고 두 가지 인생을 사는 것은 쉽지 않아 다른 길을 선택했으며, 그래도 힘 닿는 데까지 돕겠다고 한다. 탤미지에 따르면 힉키는 도시에서 위조 단체를 운영하고 있었고, 그 조직의 정보원을 찾아내면 그를 체포해 감옥에 가둘 수 있다. 시장에서 위조지폐를 쓰다 들킨 일당을 미행한 코너는 그들이 보스가 소집 명령을 내렸고 거사는 오늘 밤 감행한다며 혁명의 막을 내린 영웅이 될 것이라고 하는 말을 듣는다. 은신처에 들이닥친 코너에게 힉키는 너희 족속들이 아직도 남아 있다니 잘못된 것은 바로잡아야 한다며 부하들을 시키고 달아나다 코너에게 붙잡힌다. 힉키는 코너가 어떤 일에 간섭하는지도 모른다며, 워싱턴이 죽으면 리를 승격시킬 수밖에 없다고 한다. 그때 병사들이 화폐 위조 혐의로 두 사람을 체포하고, 상관없는 일이라며 더 중요한 일이 있다고 항변하던 코너는 정신을 잃는다.",
        links: [],
        sources: at(AC3_P21, [13, 805])
      },
      {
        id: "ev-ac3-bridewell", year: 1776, month: 6, game: "ac3",
        title: "브라이드웰 감옥",
        brief: "브라이드웰 감옥에서 [[ratonhnhaketon|코너]]는 탈옥을 시도하지만 [[thomas-hickey|힉키]]와 [[charles-lee|찰스 리]]에게 붙잡혀 관리인 살해와 [[george-washington|워싱턴]] 암살 음모의 누명을 쓴다. 찰스는 코너가 그때 숲속의 꼬마였음을 알아본다.",
        summary: "감옥에서 깨어난 [[ratonhnhaketon|코너]]가 [[thomas-hickey|토마스 힉키]]가 여기 있으니 [[george-washington|워싱턴]]은 무사하겠다고 하자, 힉키는 자신이 사면을 받은 것 같다고 한다. [[haytham-kenway|헤이덤]]은 힉키에게 더 이상 실수는 용납할 수 없다고 하고, 힉키가 옆방에 갇힌 암살자를 어떡하느냐고 묻자 [[charles-lee|찰스]]와 함께 처리하라고 한다. 찰스는 대륙 의회에서 온 [[samuel-adams|애덤스]]의 개였던 녀석이라며 이러면 일석이조라고 하지만, 힉키에게는 [[benjamin-tallmadge|벤자민 탤미지]] 덕분에 조지 워싱턴 암살 혐의로 조사를 받고 있으니 당분간 잡혀 있어야 한다고 한다. 코너는 탈옥을 계획한다는 [[mason-weems|메이슨 윔즈]]를 찾아가 놀이를 함께하며, 살인을 막으려다 왔고 그 대상이 조지 워싱턴이라고 한다. 윔즈는 워싱턴이 대단히 용감하고 충성스러우며 비할 데 없는 성품과 흔들림 없는 신념을 가진 사람이자 우리의 구세주라며 돕기로 하고, 핀치가 훔쳐 간 열쇠를 되찾아 오게 한다. 열쇠가 자물쇠에 맞지 않자 윔즈는 그것으로 관리인의 진짜 열쇠와 바꿔치기를 해야 하며, 관리인에게 접근하려면 싸움을 걸어 탄광에 보내져야 한다고 한다. 코너는 싸움을 일으켜 탄광으로 끌려가고, 열쇠를 바꿔치기해 빠져나온다. 윔즈는 힉키가 중요한 죄수를 가두는 방에 있으며 이런 감옥에까지 영향력을 미치는 놈인 모양이라고 한다. 힉키의 방에서 코너는 이미 죽어 있는 관리인을 발견하고, 힉키와 찰스에게 붙잡힌다. 찰스는 네가 혁명에 간섭한다고 해서 우리는 눈 하나 깜짝 안 하지만 더 이상은 안 된다며, 워싱턴은 약해 빠졌고 혈통도 군 경력도 보잘것없으니 죽어야 하고 너도 마찬가지라고 한다. 힉키는 코너를 감옥에 던져 놓고 내일 법정에서 조지를 살해하려 한 피의자로, 아마 관리인의 살인자로도 만들 것이라고 한다. 찰스는 몇 년 전 숲속에 있던 꼬마가 바로 너였느냐고 하고, 코너는 널 찾아내겠다고 하지 않았느냐고 한다. 찰스는 시키는 대로만 했다면 이런 상황은 면했을 것이라고 한다.",
        links: [],
        sources: at(AC3_P22, [12, 1120])
      },
      {
        id: "ev-ac3-public-execution", year: 1776, month: 6, day: 28, game: "ac3",
        title: "공개 처형",
        brief: "교수대에 선 [[ratonhnhaketon|코너]]를 [[achilles|아킬레스]]와 암살자들이 구하고, 코너는 [[george-washington|워싱턴]]을 노리던 [[thomas-hickey|힉키]]를 처치한다. 이후 독립선언서가 서명된다.",
        summary: "처형장으로 끌려가는 [[ratonhnhaketon|코너]]에게 [[thomas-hickey|토마스 힉키]]는 [[george-washington|워싱턴]]이 직접 참석할 예정이라며, 반역자는 재판을 하지 않는다고, 리와 [[haytham-kenway|헤이덤]]이 조치를 취해 놓았다고 한다. 코너는 난 오늘 죽지 않지만 넌 죽는다고 한다. 군중 속에서 [[achilles|아킬레스]]가 코너에게 넌 혼자가 아니라며 우리가 필요하면 소리치라고 하고, 코너는 자신은 잊고 힉키를 막아야 한다고 한다. [[charles-lee|찰스 리]]는 애국자 동지들에게 며칠 전 이 남자가 장군을 살해하려는 악랄한 음모를 꾸미고 있다는 사실을 알게 되었다며, 그는 변명도 뉘우침도 없이 침묵만을 지켰고 우리를 적들에게 팔아넘기려 했으니 정의의 이름으로 처단할 수밖에 없다고 한다. 교수대에서 풀려난 코너에게 아킬레스는 도끼를 건네며 가라고 하고, 코너는 군중 속에서 워싱턴을 노리던 힉키를 쫓아가 처치한다. 코너가 존슨은 왜 마을의 땅을 사려 했는지, [[john-pitcairn|핏케언]]은 왜 애덤스와 핸콕을 노렸는지, 워싱턴을 죽여서 무엇을 얻으려 했는지, 왜 [[templars|템플 기사단]]은 영국 편인지 묻자, 힉키는 템플 기사단은 돈과 권력을 가졌으니 함께했을 뿐이고 인류의 문제를 논의하든 함정을 파든 자신을 귀찮게만 하지 않으면 된다며, 돈을 받았으니 일을 했을 뿐 이유 따위에는 관심도 없었다고 한다. 그는 코너는 뜬구름이나 잡는 머저리지만 자신은 원하는 것을 다 가질 수 있었다고 한다. [[israel-putnam|이스라엘 퍼트넘]]은 병사들에게 총을 치우라며 이 사람은 영웅이라고 하고, 힉키의 시신을 걷어차다 코너에게 제지당한다. 퍼트넘은 워싱턴이 처형식이 꼬이자마자 떠나 필라델피아로 돌아갔을 것이라고 한다. 필라델피아에서 아킬레스는 대단하다며 결말이 안 좋을 줄 알았지만 여기까지 해낼 줄은 몰랐다고 하고, 코너는 사람들은 자유를 갈망하면서도 그것을 붙잡는 것을 두려워했지만 이제 두려움은 사라졌다고 한다. 코너가 워싱턴에게 템플 기사단에 대해 말해야 한다고 하자, 아킬레스는 모르는 편이 더 낫다며 의심을 하기 시작하면 그의 모든 것이 무너지고 그러면 찰스 리가 공격할 것이라고, 템플 기사단을 처단하는 것이 네 목적이지만 저 사람들을 끌어들이지는 말라고 한다. 독립선언서에 서명하는 자리에서 [[john-hancock|존 핸콕]]은 이제 우리는 단결해야만 한다고 하고, [[benjamin-franklin|벤자민 프랭클린]]은 단결하지 않으면 결국 각개격파를 당할 것이라고 한다. [[samuel-adams|새뮤얼 애덤스]]는 코너에게 다시 한 번 우리를 구원했다며, 사령관은 영국 놈들이 노리는 뉴욕을 지키기 위해 떠났고 퀘벡에서도 지원군을 불러와야 할 것 같다며 우리는 반드시 독립을 선언해야 한다고 한다.",
        links: [],
        sources: at(AC3_P22, [1120, 1785])
      },
      {
        id: "ev-ac3-missing-supplies", year: 1777, month: 12, game: "ac3",
        title: "없어진 보급품",
        brief: "[[george-washington|워싱턴]]에게 모든 걸 알리려는 [[ratonhnhaketon|코너]]는 [[achilles|아킬레스]]와 크게 다툰다. 사라진 보급품을 쫓던 코너는 [[haytham-kenway|헤이덤]]과 마주치고, 둘은 배신자 [[benjamin-church|벤자민 처치]]를 잡기 위해 휴전한다.",
        summary: "[[ratonhnhaketon|코너]]의 독백에 따르면 겨울이 다가오고 있었고, [[templars|템플 기사단]]은 [[george-washington|조지 워싱턴]]을 목표로 삼아 반드시 그를 죽이려 할 것이었다. 코너는 이 사실을 그에게 알리고 싶지 않았지만 [[thomas-hickey|토마스 힉키]]로 인해 그 바람은 무너졌고, 템플 기사단과 그들의 음모, 자신의 정체를 포함한 모든 정보를 알려 주기로 결심했다. [[achilles|아킬레스]]는 반대했고 둘은 매일 언쟁을 벌였다. 떠나는 코너에게 아킬레스는 암살자는 은밀하게 움직여야 하며 대놓고 음모론을 떠들어 대지 않는다고 하고, 코너는 무너져 가는 집구석에 처박혀서 템플 기사단이 이 나라를 휘어잡는 것을 손 놓고 지켜만 본 사람은 누구였느냐고 따진다. 아킬레스는 자신이 그를 만류하려 했던 것은 그가 아무것도 모르기 때문이었고 돕기를 주저한 것도 그가 순수했기 때문이며, 그가 수천 번 죽을 뻔했다는 사실을 신은 아실 것이라고 하고, 삶은 동화와는 달라서 모두가 행복해질 수는 없다고 한다. 코너는 당신 같은 사람한테 맡겨 두면 그럴 수밖에 없다고 하고, 아킬레스는 네 성급함 때문에 모든 걸 망치지는 말라고 한다. 포지 계곡의 야영지에서 워싱턴은 리의 소식은 아직이라며, 야영지로 오던 보급품 운송대가 사라졌고 배신자가 있는 것 같다고 한다. 최근 감옥에서 출소한 배신자 [[benjamin-church|벤자민 처치]]의 행방이 묘연해졌으니 둘이 관계가 있을 것이라며, 처치는 왕당파에게 아군의 정보를 누설하는 편지를 보내려다 잡혔고 전쟁을 피하기 위한 전략이었다고 했지만 형편없는 거짓말이었다고 한다. 코너가 찾아보겠다고 하자 워싱턴은 왜 돕느냐고 묻고, 남쪽 도로에서 문제가 있다는 보고를 받았다며 그곳부터 찾아보라고 한다. 오래된 교회에서 [[haytham-kenway|헤이덤]]이 코너를 덮치고 유언을 남기겠느냐고 묻는다. 코너가 처치를 조사하러 온 것이냐고, 당신의 형제들을 위해 일하게 만들러 온 것이냐고 하자 헤이덤은 벤자민 처치는 더 이상 내 형제가 아니고 영국군이나 멍청한 국왕과 다를 바 없다며, 템플 기사단은 왕을 위해 싸우는 것이 아니라 너와 같은 것을 원한다고, 자유와 정의, 그리고 독립이라고 한다. 코너가 존슨, [[john-pitcairn|핏케언]], 힉키는 토지를 차지하려 하고 도시를 약탈하고 조지 워싱턴을 살해하려 했다고 하자, 헤이덤은 존슨은 그 땅을 지키기 위해서였고 핏케언은 외교를 강화하려 했지만 코너가 전부 망치는 바람에 전쟁이 시작되었으며, 워싱턴은 그가 참전한 전투가 거의 대부분 패배로 끝난 형편없는 지도자이니 사라지는 편이 낫다고 한다. 헤이덤은 처치를 처단하고 싶고 코너는 훔쳐 간 보급품을 원하니 이해가 일치한다며 휴전을 제안하고, 어쨌든 넌 내 아들이고 네 무지를 깨우쳐 줄 수 있을지도 모르겠다고 한다. 둘은 눈 위의 흔적을 따라가 처치의 부하인 마부를 붙잡고, 그가 북쪽의 야영지로 화물을 내리러 가던 중이었다고 하자 헤이덤이 그를 쏜다. 코너는 그를 죽일 필요는 없었다고 하고, 헤이덤은 처치의 부하들을 따라가 야영지를 조사하라고 한다. 야영지에서 코너는 두목의 지시로 이제 수송물을 습격하는 대신 포지 계곡의 미국 놈들 야영지에서 직접 보급품을 가져올 것이며, 처치는 다시 감옥에 잡혀가기 싫어 뉴욕에 숨어 지낸다는 이야기를 엿듣는다. 수상한 행색으로 야영지를 돌던 헤이덤이 붙잡히자 코너가 용병들을 처치하고, 헤이덤은 저 망나니들을 처리하고 나면 뉴욕으로 자신을 만나러 오라며 저런 용병 녀석들도 처리하지 못한다면 협력할 일은 없을 것이라고 한다.",
        links: [],
        sources: at(AC3_P24, [15, 1070])
      },
      {
        id: "ev-ac3-father-and-son", year: 1778, month: 1, day: 26, game: "ac3",
        title: "아버지와 아들",
        brief: "뉴욕에서 처치를 쫓는 동안 [[haytham-kenway|헤이덤]]과 [[ratonhnhaketon|코너]]는 자유와 질서에 대해 논쟁한다. 경비병 앞에서 헤이덤은 코너를 '내 아들'이라고 소개한다.",
        summary: "뉴욕에서 [[haytham-kenway|헤이덤]]은 [[ratonhnhaketon|코너]]에게 [[benjamin-church|벤자민 처치]]가 부두의 버려진 맥주 양조장에 숨어 있다며 해가 뜨기 전에 일을 끝내야 한다고 한다. 지붕 위를 달리며 코너가 처음 만났을 때 자신을 죽일 수 있었는데 왜 손을 멈췄느냐고 묻자 헤이덤은 호기심이었다고 한다. [[templars|템플 기사단]]이 진정으로 원하는 게 뭐냐는 물음에 헤이덤은 질서, 목적, 통솔뿐이라며, 너희들은 자유라는 헛소리로 혼란을 조장할 뿐이고 예전에는 평화라는 더욱 합리적인 주장을 했었다고 한다. 코너가 자유가 바로 평화라고 하자 헤이덤은 그건 혼돈을 불러온다며, 일전에 대륙 의회에 참가했지만 모두 자유를 외치는 아수라장이었고 그건 소음에 불과했다고 한다. 그래서 리를 돕느냐는 물음에 헤이덤은 그가 대표라는 얼간이들보다 나라에 필요한 것을 잘 안다고 하고, 코너가 사람들은 선택을 했고 그 결과가 [[george-washington|워싱턴]]이라고 하자 헤이덤은 사람들은 아무 선택도 하지 않았으며 그건 특권층이 은밀하게 모여 자신들의 배를 불리기 위해 내린 결정이라고, 네가 돕는 자들과 나의 유일한 차이는 위선을 떨지 않는다는 것이라고 한다. 처치가 경비병 대부분을 헤이덤이 모르는 자들로 바꿔 버리자, 코너는 비번인 경비병의 제복을 빼앗아 입는다. 경비병에게 헤이덤은 '이해의 아버지께서 우리를 인도하시기를'이라고 하고, 옆에 야만인은 누구냐는 물음에 내 아들이라고 답한다.",
        links: [],
        sources: at(AC3_P25, [42, 405])
      },
      {
        id: "ev-ac3-foam-and-flames", year: 1778, month: 1, day: 26, game: "ac3",
        title: "거품과 화염",
        brief: "[[ratonhnhaketon|코너]]는 어머니가 [[charles-lee|찰스 리]] 일행 때문에 죽었다고 말하고, [[haytham-kenway|헤이덤]]은 그런 명령을 내린 적이 없다고 한다. 양조장에 처치는 없었고, 그가 웰컴 호를 타고 떠났다는 걸 알아낸다.",
        summary: "잠긴 문을 여는 [[haytham-kenway|헤이덤]]에게 [[ratonhnhaketon|코너]]가 자신의 존재를 알았을 때 기분이 이상했겠다고 하자, 헤이덤은 사실 네 어머니가 자신을 어떻게 설명했을지 궁금하다며 그녀와 함께였다면 어떤 삶을 살았을지 늘 궁금했다고 하고 어머니는 잘 지내느냐고 묻는다. 코너가 살해당하셨다고 하자 헤이덤은 정말 유감이라고 하고, 코너는 어머니가 산 채로 불타는 걸 보았고 자신을 보낼 때의 그 표정은 절대 못 잊을 것이라며 [[charles-lee|찰스 리]]가 당신의 명령에 따라 그런 짓을 했을 텐데 이제 와서 유감이냐고 한다. 헤이덤은 그럴 리 없다며 그런 명령을 내린 적이 없고 도리어 그 반대로 그들에게 선도 지역을 더 이상 찾지 말고 좀 더 현실적인 문제들에 집중하라고 했다고 하지만, 코너는 이미 벌어진 일이고 용서할 생각은 없다고 한다. 헤이덤은 안쪽의 사내에게 [[benjamin-church|벤자민 처치]]는 [[templars|템플 기사단]]을 배반하고 개인의 영달을 위해 원칙을 저버렸다며 죽음을 선고하지만, 그는 처치가 아니었다. 그는 처치는 화물을 가지고 멀리 떠났으며 자신들은 이 전쟁의 승자인 대영제국과 함께하기로 했다고, 헤이덤은 항상 이익보다 원칙을 중요시했고 아마 그게 그의 작은 왕국이 허물어지기 시작한 이유일 것이라며 그의 이상은 훌륭하지만 이상일 뿐이라고 한다. 매복한 자들을 물리친 뒤 처치가 어디 있느냐는 코너에게 그는 살려 주겠다고 약속하면 다 말하겠다고 하고, 코너가 약속하자 처치는 어제 웰컴 호라는 상선을 타고 마르티니크로 떠났고 애국자들로부터 훔친 화물의 절반이 그 배에 있다고 한다. 헤이덤은 약속한 건 저쪽이라며 그를 죽인다. 불타는 양조장에서 빠져나와 물속에 떨어진 뒤, 헤이덤은 처치가 적어도 하루는 앞서 있다고 하고 코너는 사용할 수 있는 배가 하나 있다고 한다.",
        links: [],
        sources: at(AC3_P25, [405, 812])
      },
      {
        id: "ev-ac3-bitter-end", year: 1778, month: 2, game: "ac3",
        title: "막다른 최후",
        brief: "[[aquila|아킬라]]로 처치를 쫓아 배를 노획한 뒤, [[haytham-kenway|헤이덤]]이 처치를 처단한다. 처치는 모든 것은 관점에 따라 달라 보인다며 [[ratonhnhaketon|코너]]에게 자신의 길이 진정한 선인지 생각해 보라고 한다.",
        summary: "[[aquila|아킬라]]를 타고 처치를 쫓는 동안 [[haytham-kenway|헤이덤]]은 처치가 하루 이상 앞질러 가고 있다고 하고, [[robert-faulkner|로버트 폴크너]]는 이 녀석을 좀 믿어 보라고 한다. 버려진 웰컴 호를 발견한 뒤 달아나는 배를 쫓으며, 헤이덤은 침몰시키라고 하지만 [[ratonhnhaketon|코너]]는 화물을 온전히 회수해야 한다며 배를 노획하려 한다. 코너가 올라탈 준비를 하라고 하는 순간 헤이덤이 먼저 적선에 뛰어든다. 텅 빈 하부 갑판에서 헤이덤은 [[benjamin-church|벤자민 처치]]를 붙잡아, 자네의 잔꾀와 함정 덕분에 무척 흥미진진했다며 우리에겐 꿈이 있었는데 네가 망가뜨리려 했다고, 이제 그 대가를 치르라고 한다. 코너는 여기까지 온 이유를 잊지 말라며 그를 말리고, 보급품이 어디 있느냐고 묻는다. 처치는 지옥에서 찾아보라고 하다가 섬에 있다고 하면서도 코너에게는 아무 권리가 없다고 한다. 코너는 보급품은 믿음을 가진 자들의 것이며 너희들의 폭압에서 해방되기 위해 싸우는 자들의 것이라고 하고, 처치는 대영제국의 강철로 만든 머스킷으로 싸우고 영국에서 만든 붕대로 상처를 감는 자들을 말하는 것이냐며, 고생은 우리가 하고 덕은 자기들이 보고 있다고 한다. 처치는 모든 것은 관점에 따라 달리 보이는 법이고 인생에서 타인에게 피해를 주지 않으면서 옳고 공정한 길은 없다며, 국왕에게 명분이 없다고 생각하느냐고, [[templars|템플 기사단]]과의 전쟁에 전념한 코너가 그걸 모를 리 없으니 앞으로 그가 고집하는 길이 진정한 선인지 잘 생각해 보라고, 적들의 생각은 그의 생각과 다를 것이고 그들에게도 명분이 있을 것이라고 한다. 코너는 네 말은 진심일지 모르나 그렇다고 진실이 될 수는 없다고 한다. 헤이덤은 잘했다며 그의 죽음은 우리에게 이득이 될 것이라고 하고, 섬에 남아 있는 것들을 모두 회수하려면 자신의 도움이 필요하겠다고 한다.",
        links: [],
        sources: at(AC3_P25, [829, 1543])
      },
      {
        id: "ev-ac3-alternate-methods", year: 1778, month: 6, day: 16, game: "ac3",
        title: "또 다른 방법",
        brief: "[[ratonhnhaketon|코너]]는 [[achilles|아킬레스]]에게 사과하고 아버지와의 협력을 이야기한다. [[haytham-kenway|헤이덤]]과 함께 영국군 지휘관들을 붙잡아 영국군이 이틀 뒤 뉴욕으로 진격한다는 걸 알아내지만, 헤이덤은 그들을 모두 죽인다.",
        summary: "[[ratonhnhaketon|코너]]의 독백에 따르면 그는 다시 아버지와 합류했지만 이것이 약일지 독일지 아직 알 수 없었다. 독립이라는 목적은 같았지만 아버지는 어머니를 살해하고 마을을 불태운 찰스를 옹호하고 있었고, [[george-washington|워싱턴]]에 대한 아버지의 견해도 일리가 있었다. 자유와 평등을 많이 말하지만 결국 이득을 보는 것은 백인들일 것이며, 자신 같은 사람은 새로운 세상에서 어떤 지위를 갖게 될지, 아버지가 옳은 건지 고민했다. 저택에서 코너는 [[achilles|아킬레스]]에게 그런 말을 했던 건 잘못이었다며 사과하고, 아킬레스는 그의 말이 냉혹하지만 진실을 담고 있었다며 자신은 [[templars|템플 기사단]]에게 주도권을 넘겨주고 말아 조직에 죄를 지었다고 한다. 코너가 그들의 세력이 약해졌으니 힘을 합치면 평화를 되찾을 수 있을 것이라고 하자, 아킬레스는 네 아버지와 만났구나라며 헤이덤이 들어는 주겠지만 이해하고 동의하겠느냐고 묻는다. 뉴욕에서 [[haytham-kenway|헤이덤]]은 왕당파들의 계획을 파악해야 하는데 병사들은 묵묵히 명령만 기다린다는 보고를 받고, 승리가 머지않았으니 적절한 위치를 공격하면 전쟁을 종식시키고 영국을 몰아낼 수 있다고 한다. 템플 기사단은 사방에 감시망을 갖추고 있지 않느냐는 코너에게 헤이덤은 네가 방해하기 전에는 그랬다고 한다. 둘은 트리니티 교회 폐허에서 영국군 지휘관들을 습격해 붙잡고, 헤이덤은 그들을 조지 요새의 막사로 데려가 심문한다. 지휘관은 영국군이 필라델피아에서 진격해 뉴욕을 핵심으로 독립군을 두 배의 병력으로 몰아낼 것이며 이틀 뒤 시작한다고 하고, 코너는 6월 18일이니 워싱턴에게 경고해야겠다고 한다. 헤이덤이 지휘관들을 모두 죽이자 코너는 왜 죽였느냐고 따지고, 헤이덤은 그들이 왕당파에게 경고할 테니까라며 그들이 아는 건 전부 알아냈는데 시간과 돈을 낭비할 이유가 없다고 하고, 포지 계곡에서 만나자고 한다.",
        links: [],
        sources: at(AC3_P26, [11, 655])
      },
      {
        id: "ev-ac3-broken-trust", year: 1778, month: 6, day: 17, game: "ac3",
        title: "깨진 믿음",
        brief: "[[haytham-kenway|헤이덤]]은 [[george-washington|워싱턴]]이 원주민 마을을 없애라고 명령한 편지를 보여 주고, [[ratonhnhaketon|코너]]는 아버지와 결별한다. 마을로 간 코너는 [[charles-lee|찰스 리]]에게 속아 덤벼드는 [[kanentokon|카나도곤]]을 어쩔 수 없이 처치한다.",
        summary: "포지 계곡 근처에서 [[haytham-kenway|헤이덤]]은 워싱턴이 아니라 리와 정보를 공유해야 한다고 하고, [[ratonhnhaketon|코너]]는 자신이 워싱턴을 편든다고 생각하지만 자신의 적은 관념이지 국가가 아니며, 누구에게든 복종을 강요하는 것은 옳지 않고 언젠가 왕당파들도 자신들 역시 희생자였다는 사실을 깨달았으면 좋겠다고 한다. 헤이덤은 폭압과 불의는 징후일 뿐 그 원인은 인간의 나약함이라며, 코너가 말은 많이 했지만 보여 준 것은 없다고 하자 그 해결책을 찾아야겠다고 한다. 코너가 [[george-washington|조지 워싱턴]]에게 영국군이 필라델피아에 모여 뉴욕으로 행군할 것이라고 알리자, 워싱턴은 군대를 몬머스로 움직이겠다며 그들을 없애 버리면 판세를 뒤집게 될 것이라고 한다. 헤이덤은 탁자 위의 개인 서신을 집어 들고, 코너의 친구가 그의 마을을 공격하라고 명령한 것 같다며 공격이란 말도 순화해서 표현한 것이라고 한다. 워싱턴은 동맹을 맺은 현지인들이 영국군과 함께 일하고 있다는 보고를 받아 부하들에게 그걸 멈추게 하라고 했다고 하고, 헤이덤은 마을을 불태우고 땅에 소금을 뿌려서, 여기 보니 그들을 몰살시키라는 편지를 보냈다며 14년 전에 한 일도 말해 보라고 한다. 워싱턴이 그건 7년 전쟁이었다고 하자 헤이덤은 이 대단하신 분이 위협을 받으면 변명을 늘어놓고 책임을 회피할 뿐 책임은 지지 않는다고 한다. 코너는 누가 왜 그랬든 동족들이 제일 중요하다고 하고, 같이 가자는 헤이덤에게 당신과는 이제 끝이라고 한다. 아들아라고 부르는 헤이덤에게 코너는 아들이라고 불러 주면 마음을 바꿀 만큼 나약한 줄 아느냐며, 이 정보를 얼마나 뭉개고 있었느냐고, 어머니를 죽인 것은 다른 사람일지 몰라도 [[charles-lee|찰스 리]]는 짐승만도 못한 놈이고 그가 저지른 모든 일은 당신의 명령에 따른 것이라고 한다. 코너는 두 사람에게 자신을 따를 것인지 대적하고 죽임을 당할 것인지 선택하라고 경고한다. 코너는 편지를 가진 전령들을 막은 뒤 [[kanatahseton|카나타세둔]]으로 간다. [[clan-mother|원로]]는 코너가 이방인과 함께 있는 줄 알았다며, 분출하는 물, 곧 찰스 리라고 불리는 사람이 [[kanentokon|카나도곤]]과 다른 사람들을 데려가 땅을 빼앗으려는 자들을 몰아내러 갔다고 한다. 우리가 맞서길 바라지 않았느냐는 원로에게 코너는 그를 막아야 한다며 떠난다. 카나도곤은 코너가 자신을 죽이러 왔느냐며, 찰스 리가 애국자들이 우리를 없애려 하고 코너가 그들을 도울 것이라고 말해 주었다고 한다. 거짓말이라는 코너에게 카나도곤은 그는 코너가 타락했고 우리를 속일 거라고 했다며, 코너가 우리를 지켜 줄 거라 믿었던 게 유일한 오해라고, 놈들이 코너를 유혹해 그가 동족을 배신했다고 하며 칼을 들고 덤빈다. 코너는 어쩔 수 없이 카나도곤을 처치한다. 카나도곤은 자신을 죽여도 소용없다며, 찰스 리가 애국자들의 계획을 폭로하러 몬머스로 갔고 왕당파가 그들을 제거하면 혁명은 끝나고 영국의 왕이 승리할 것이며 우리는 안전할 것이라고 한다. 코너는 우리는 절대 안전하지 못할 것이라며 편히 쉬라고 한다.",
        links: [],
        sources: at(AC3_P26, [1312, 1835])
      },
      {
        id: "ev-ac3-monmouth", year: 1778, month: 6, day: 28, game: "ac3",
        title: "몬머스 전투",
        brief: "몬머스에서 [[charles-lee|찰스 리]]는 지휘권을 빼앗아 돌격을 명령한 뒤 사라졌고, [[ratonhnhaketon|코너]]는 [[lafayette|라파예트]]의 병사들이 퇴각하도록 엄호한다. 리를 조사만 하겠다는 [[george-washington|워싱턴]]에게 코너는 직접 나서겠다고 한다.",
        summary: "몬머스에서 [[lafayette|라파예트 후작]]은 병사들에게 힘들여 얻은 땅을 잃지 않도록 이곳을 지키자고 외치고, [[ratonhnhaketon|코너]]에게 영광스러운 승리를 증언하기에 딱 좋을 때 왔다고 한다. [[charles-lee|찰스 리]]는 어디 있느냐는 물음에 라파예트는 그 개자식이 대비하는 중간에 나타나 지휘권을 빼앗더니 모두에게 소리를 지르며 돌격을 명령하고는 사라졌다고 하고, 몰려오는 적을 보고 후퇴를 명령한다. 코너는 그가 병사들을 안전하게 퇴각시킬 때까지 자신이 지키겠다고 하고, 라파예트는 뛰어난 병사들을 호위로 붙여 준다. 코너는 대포로 영국군의 진격을 늦추고 병사들과 함께 후퇴하며 그들을 엄호한다. 라파예트는 잘했다며 오늘 많은 사람을 구했다고 한다. 코너는 [[george-washington|조지 워싱턴]]에게 찰스 리가 전투 도중 후퇴를 강요해 부하들을 사지로 내몰았고 그의 지휘권을 박탈할 작정이라며, 그는 수적으로 열세했다며 거짓을 늘어놓거나 자신을 탓할 것이고 워싱턴이 죽거나 해임당하기 전에는 멈추지 않을 것이라고 한다. 라파예트는 코너의 이야기는 사실이며 리는 전장에서 정말 이상한 행동을 했다고 한다. 워싱턴이 일단 조사해 보겠다고 하자 코너는 그럴 시기는 이미 지났다고 하고, 워싱턴은 제대로 알아보지도 않고 처리한다면 우리가 적들보다 나은 것이 무엇이 있겠느냐며 정치적 파장은 신경 쓰지 말라고 한다. 코너는 그렇게 리를 살려 두겠다면 자신이 직접 나서겠다며, 승리를 즐기라고, 이것이 자신이 드리는 마지막 선물이 될 것이라고 한다.",
        links: [],
        sources: at(AC3_P26, [1880, 2292])
      },
      {
        id: "ev-ac3-west-point-spies", year: 1780, month: 9, game: "ac3",
        title: "웨스트포인트의 스파이",
        brief: "1780년 [[george-washington|워싱턴]]의 부탁을 받은 [[ratonhnhaketon|코너]]는 '다시는 부탁하지 말라'면서도 웨스트포인트에 숨어든 영국 스파이들을 처치하고, [[benedict-arnold|베네딕트 아놀드]]에게서 군수물자 인솔을 맡는다.",
        summary: "[[ratonhnhaketon|코너]]가 몬머스 너머로 자신을 부른 것이냐고 따지자, [[george-washington|조지 워싱턴]]은 달리 믿을 사람이 없다며 컬퍼 링에게서 사관학교에 침입자가 있다는 보고를 받았고 그들이 [[benedict-arnold|베네딕트 아놀드]] 대장을 살해할 작정인 것 같다고 한다. 그를 잃는 것은 크나큰 손실이며, 애국자들의 방어가 허술했다는 것이 드러나면 사기와 전쟁에 영향을 미칠 테니 부하들이 모르게 처리해 달라는 것이다. 코너는 그렇게 하겠지만 다시는 이런 부탁을 하지 말라고 한다. 웨스트포인트의 병사들은 트레비스가 아들이 아파 집에 갔다거나 사라졌다고 하며, 후임으로 온 녀석은 조용하고 지루하다고 수군거린다. 코너는 숨어든 스파이들을 찾아내 처치하고, 마지막 스파이를 아놀드의 눈앞에서 처치한다. 아놀드가 대체 뭐 하는 거냐고 하자 코너는 저 사람은 영국의 스파이로 당신을 죽이려 했으며 워싱턴 장군이 음모를 파악하고 자신을 보냈다고 한다. 아놀드는 최대한 많은 지원이 필요하다며, 부하들이 군수물자를 옆 캠프로 운반하러 가니 인솔해 주고 도착하면 [[john-andre|존 앤더슨]]을 찾으라고 한다.",
        links: [],
        sources: at(AC3_P32, [20, 390])
      },
      {
        id: "ev-ac3-traitors-end", year: 1780, month: 9, game: "ac3",
        title: "반역자의 말로",
        brief: "[[ratonhnhaketon|코너]]는 화약과 총을 절반이나 빼 가는 [[benedict-arnold|아놀드]]의 이상한 명령으로 군수물자 운반을 돕고, 캠프에서 달아나던 '배신자' 병사를 붙잡는다.",
        summary: "웨스트포인트의 한 병사는 [[ratonhnhaketon|코너]]에게 이 요새가 엉망이라며 다시 선박에 대항할 수 있게 준비해 달라고 한다. 코너가 군수물자를 운반하는 병사들을 돕자, 한 병사는 우리는 서쪽을 수비하면서 세력을 확장해야 하는데 왜 화약과 총을 절반씩이나 보내야 하느냐고 하고, [[benedict-arnold|아놀드]] 대장에게 말했지만 명령 불복종과 배반 혐의로 군사 법정에 세우겠다는 협박을 받았다고 한다. 캠프에 도착하자 배신자가 도망쳤다는 외침이 들리고, 코너는 달아나던 병사를 붙잡는다. 그는 자신은 배신자가 아니라며 돈을 줄 테니 풀어 달라고, 기회를 주면 진짜 애국자라는 걸 증명하겠다고 하지만 코너는 닥치라고 한다. 코너는 그를 배에 넘기며 아놀드 대장께서 명령을 내리셨을 것이라고 한다.",
        links: [],
        sources: at(AC3_P32, [389, 590])
      },
      {
        id: "ev-ac3-spy-among-us", year: 1780, month: 9, day: 23, game: "ac3",
        title: "스파이가 있다",
        brief: "[[ratonhnhaketon|코너]]는 [[benedict-arnold|아놀드]]와 [[john-andre|존 앤더슨]]의 밀담을 엿듣고 앤더슨을 뒤쫓는다. 미국군 병사들에게 붙잡힌 앤더슨은 영국군 소령 앙드레였고, 아놀드의 편지를 운반하고 있었다.",
        summary: "[[benedict-arnold|베네딕트 아놀드]]는 [[ratonhnhaketon|코너]]에게 배신자를 잡은 것을 칭찬하며 요새 안의 화약통을 더 가져오라고 한다. 코너는 아놀드와 [[john-andre|존 앤더슨]]의 대화를 엿듣는다. 클린턴이 동의했느냐는 앤더슨의 물음에 아놀드는 다 됐다며 이제 자신의 몫의 보상과 관련된 문제만 남았다고, 이 편지를 반드시 그가 받게 하라고, 일이 끝나면 앤더슨을 앙드레 소령으로 만들어 주겠다고 한다. 앤더슨은 존 앤더슨 경이 되는 것이냐고 묻는다. 코너는 추적당하지 않게 조심하라며 누가 보면 죽여 버리라고 하는 앤더슨을 뒤쫓는다. 앤더슨은 영국군 제복으로 갈아입고 가다가 미국군 병사들에게 멈춰 서게 되자, 자신은 영국군 장교이니 체포되어서는 안 된다고 했다가 그들이 영국군이 아니라는 말에 이건 시험이었으며 자신은 애국자의 장교라며 명령서를 내민다. 병사가 그를 죽여 목을 가져가겠다고 하자 코너는 죽이지 말고 수색하라고 한다. 병사들은 그의 진짜 이름이 앙드레 소령이며 영국군이고, 베네딕트 아놀드 대장 대신 편지를 운반하고 있었다고 놀란다. 코너는 앙드레를 포박해 [[george-washington|워싱턴]] 장군에게 데려가라고 하고, 자신은 아놀드에게 가겠다고 한다.",
        links: [],
        sources: at(AC3_P32, [590, 966])
      },
      {
        id: "ev-ac3-battle-west-point", year: 1780, month: 9, day: 24, game: "ac3",
        title: "웨스트포인트 전투",
        brief: "편지는 [[benedict-arnold|아놀드]]가 2만 파운드를 받고 웨스트포인트를 영국군에 넘긴다는 내용이었다. 영국군의 공격 속에 [[ratonhnhaketon|코너]]는 요새를 지켜 내지만 아놀드는 달아난다.",
        summary: "[[ratonhnhaketon|코너]]가 [[benedict-arnold|베네딕트 아놀드]]에게 설명하라며, 당신이 영국군의 클린턴 대장에게 2만 파운드를 받고 웨스트포인트를 영국군에게 항복한다는 내용을 담은 편지라고 하자, 아놀드는 이건 요새를 모함하려는 음모라며 자신은 골수까지 애국자이고 새러토가에서의 행동이 그걸 말해 주지 않느냐고 한다. 코너는 최소한의 명예를 지키기 위해 워싱턴 장군에게 보고하라며 그가 오늘 도착할 것이라고 한다. 그때 영국군이 정문을 공격하고, 병사들은 아놀드가 배신했다고 외친다. 아놀드는 이게 네 몫이라며 신참들만 가득하다고 소리치고, 코너는 요새를 확보한 뒤 아놀드를 제거하라고 하며 요새를 지켜 낸다. 혼란 속에 아놀드는 달아난다. 코너가 [[george-washington|조지 워싱턴]]에게 아놀드가 배후였지만 놓쳤다고 하자, 워싱턴은 그가 잡지 못했다면 다른 누구도 못 했을 것이라며 서쪽은 확보했고 [[john-andre|앙드레]] 소령은 죗값을 치를 것이라고 한다. 아놀드는 어떻게 되느냐는 물음에 워싱턴은 수배는 하겠지만 정말 의문스럽다며 애국자의 영웅이 배신을 했다면 이제 누굴 믿을 수 있겠느냐고 하고, 코너는 뿌린 대로 거두게 될 것이라고 한다.",
        links: [],
        sources: at(AC3_P32, [966, 1247])
      },
      {
        id: "ev-ac3-chesapeake", year: 1781, yearVerified: true, month: 9, day: 5, dateGuess: true, game: "ac3",
        title: "체서피크 전투",
        brief: "1781년 [[george-washington|워싱턴]]이 [[charles-lee|찰스 리]]를 살려 두기로 하자 [[ratonhnhaketon|코너]]는 직접 리를 처치하기로 한다. [[comte-de-grasse|그라세 제독]]의 도움을 얻기 위해 [[aquila|아킬라]]로 체서피크 해전에 나서 영국 함대를 막아 낸다.",
        summary: "화면에 '시퀀스 11 대번포트 농지 1781년'이 나온다. [[ratonhnhaketon|코너]]의 독백에 따르면 전세가 변하고 있었다. 왕당파는 애국자들의 위세에 밀려 후퇴하며 약해지고 있었지만 [[templars|템플 기사단]]은 숫자는 적을지라도 그 위협은 줄어들 줄 몰랐다. 설상가상으로 [[george-washington|워싱턴]]은 [[charles-lee|찰스 리]]를 살려 두기로 했고, 리는 조지 요새에 숨어 있다고 했다. 다행히도 아버지의 흔적은 없었고, 리를 제거한다면 화해할 기회, 그리고 평화를 도모할 기회가 있을지도 모른다고 여겼다. [[diana-burgess|다이아나]]가 코너를 부르고, 병상의 [[achilles|아킬레스]]는 형편없는 수프나 약병보다 코너가 슬퍼하는 모습이 더 버티기 힘들다며 최근 활약상을 얘기해 보라고 한다. 애국자들이 찰스 리를 몰아냈고 부대는 남은 도시를 해방시키러 진군 중이라는 말에 아킬레스는 결국 네가 승리했다며 동족은 이제 안전하다고 하지만, 코너는 워싱턴이 리를 살려 두기로 했다고 한다. 아킬레스는 그가 살아 있는 한 모두가 위험하고 네 아버지도 마찬가지라며, 처음의 확고한 의지를 끝까지 관철하라고, [[assassins|형제단]]을 위해서가 아니라 네 동족과 템플 기사단에게 위협받는 모든 이들을 위해서라도 둘 다 처치해야 한다고 한다. 리가 사라지면 아버지가 바뀔지도 모른다는 코너에게 아킬레스는 한낱 감정 때문에 모든 노력을 수포로 돌리지 말라며 더 이상 할 말이 없다고 한다. [[lafayette|라파예트 후작]]은 그라세 백작이 동의했다며 체서피크만에서 함대와 합류하면 필요한 만큼 도와줄 것이라고 하고, 코너는 사령관이 위협을 과소평가하고 있으니 자신이 직접 찰스 리를 제거하겠다고 한다. 리는 조지 요새에 숨어 삼엄한 경비를 구축했으니 정면 대신 아래로 침투할 것이며, 무너진 터널은 라파예트가 정리하고 코너가 제독의 배를 확보해 신호하면 요새를 폭격해 벽을 무너뜨리고 혼란을 틈타 리를 영원히 침묵시키겠다는 계획이다. 코너는 [[aquila|아킬라]]로 체서피크만에 가고, [[comte-de-grasse|그라세 제독]]은 비할 데 없는 함대와 선장을 약속했는데 배 한 척과 요상한 차림의 애송이라니라고 하지만 선택의 여지가 없다며 영국 함선이 요크타운에 가지 못하도록 막으라고 한다. 호위함들이 모두 침몰하고 증원도 오지 않는 가운데, 대포가 전부 망가진 아킬라를 [[robert-faulkner|폴크너]]에게 맡긴 코너는 홀로 적의 전함에 올라 그 배를 무너뜨린다. 그라세 제독은 라파예트의 칭찬이 사실이었다며 약속대로 돕겠다고 하고, 코너는 배 다섯 척에 영국 기를 달아 뉴욕 항에 진입시켜 달라고 한다. 조지 요새에 잠입하려는데 경비가 삼엄해 포격으로 벽을 무너뜨려 경비를 분산시키려는 것이라는 설명에, 제독은 미친 짓이라도 약속은 약속이라며 놈들의 깃발을 찾아 배에 달라고 명령한다.",
        links: [],
        sources: at(AC3_P28, [13, 975])
      },
      {
        id: "ev-ac3-lees-last-stand", year: 1781, yearVerified: true, month: 9, day: 16, dateGuess: true, game: "ac3",
        title: "리의 마지막 저항",
        brief: "프랑스 함대의 포격 속에 [[ratonhnhaketon|코너]]는 조지 요새에 잠입하지만 리는 이미 떠났고, 기다리던 [[haytham-kenway|헤이덤]]과 싸워 그를 처치한다. 헤이덤은 '그래도 네가 자랑스럽다'는 말을 남긴다.",
        summary: "뉴욕 부두에서 [[stephane-chapheau|스테판 샤포우]]는 [[lafayette|라파예트]]가 터널 안에서 기다리고 있다고 한다. 터널에서 라파예트는 자유와 평등을 외치는 애국자들도 왕정을 택하지 않을지 걱정된다는 스테판에게, 그건 누가 저들을 이끄느냐에 달려 있으며 신분이 낮고 노력해서 직위를 얻은 사람이라면 왕이 되겠다는 욕심은 없을 것이라고 한다. 스테판은 누구나 왕이 되고 싶어 한다며 세습을 막아야 한다고, 후계자가 없으면 왕권 다툼도 없고 대중에게도 다시 기회가 올 것이라고 한다. 라파예트는 [[ratonhnhaketon|코너]]에게 이 터널로 군사 지구에 잠입할 수 있으며 제독은 신호를 기다리다 공격을 시작할 것이라고 하고, 스테판은 자신들도 동참하겠다고 한다. 코너가 봉화를 올리자 포격이 시작되고, 코너는 무너지는 건물에 다쳐 더는 싸우지 못하겠다며 경비를 피해 요새 안으로 들어간다. 찰스를 찾는 코너 앞에 [[haytham-kenway|헤이덤]]이 나타나 이미 떠났다고 하고, 덤벼 보라며 재능은 있지만 아직 멀었다고 한다. 리를 넘겨 달라는 코너에게 헤이덤은 그는 보다 나은 미래를 약속할 수 있는 인물이라며 양에겐 양치기가 필요하다고 하고, 그는 끝났으니 아버지를 위해 해 줄 수 있는 것은 없다는 코너에게 일시적인 차질일 뿐이며 직위는 되찾을 것이라고 한다. 둘의 싸움 속에서 헤이덤은 마치 심판할 권리라도 있는 것처럼 구는구나, 어디 내가 틀렸다고 말해 보라고, 우리는 네 동족을 해치지도 않았고 왕권을 지지하지도 않았다고 한다. 코너가 항복하면 살려 주겠다고 하자 헤이덤은 곧 죽을 놈이 입만 살았다고 하고, 너희가 승리해도 우리는 다시 일어설 것이라며 우리 조직은 깨달음에서 비롯되었기에 교리도 세뇌도 필요 없고 오직 세상이 본연의 모습을 찾기만을 바랄 뿐이며, 때문에 [[templars|템플 기사단]]은 절대 무너지지 않는다고 한다. 코너는 헤이덤을 처치한다. 헤이덤은 내가 네 볼을 쓰다듬으며 잘못했다고 사과할 거라는 생각은 마라, 난 후회하지도 눈물을 흘리지도 않을 것이며 너도 이해하리라 믿는다고 하고, 그래도 네가 자랑스럽다며 넌 힘과 용기와 신념을 보여 주었다고, 아주 훌륭하다며 진작에 널 죽였어야 하는 건데라고 한다. 코너는 '안녕히, 아버지'라고 말한다. 이를 본 [[william-m|윌리엄 마일즈]]는 문제가 생겼다며 그 부적은 이제 헤이덤에게 없다고 하고, [[rebecca-crane|레베카]]는 사원은 계속 데이터를 보내고 있으니 아직 끝나지 않았다고 하며, [[shaun-hastings|션]]은 찾아낼 방법은 하나뿐이라고 한다.",
        links: ["grand-temple"],
        sources: at(AC3_P28, [975, 1510])
      },
      {
        id: "ev-ac3-achilles-death", year: 1781, month: 9, game: "ac3",
        title: "아킬레스의 죽음",
        brief: "[[achilles|아킬레스]]가 의자에 앉은 채 숨을 거둔다. 그는 편지로 이 땅과 모든 것을 [[ratonhnhaketon|코너]]에게 남기고, 코너는 장례식 뒤 무덤 앞에서 그가 자랑스러워할 사람이 되겠다고 다짐한다.",
        summary: "[[achilles|아킬레스]]가 의자에 앉은 채 숨을 거둔다. [[ratonhnhaketon|코너]]는 [[timothy|티모시 신부]]에게 그가 평화롭고 품위 있게 눈을 감았다며 장례식을 부탁하고 직접 무덤을 판다. 아킬레스는 편지에서 이 땅과 모든 것을 코너에게 남긴다며, 이곳의 집단은 장차 국가의 축소판이 될 수 있지만 크고 강해질수록 분열하기 쉽고 지키기 어려워진다고, 코너 덕분에 모든 것을 잃어버리지 않았다는 희망을 가지게 되었다고 쓰고, 강이 내려다보이는 언덕 위에 묻어 달라고 한다. 장례식에서 티모시 신부는 아킬레스가 신을 섬기는 사람은 아니었지만 우리를 인도하는 힘을 확고하게 믿었다며 그를 기리고, 코너는 무덤 앞에서 당신이 자랑스러워할 사람이 되겠다고 한다.",
        links: [],
        sources: at(AC3_P35, [770, 1080])
      },
      {
        id: "ev-ac3-laid-to-rest", year: 1782, yearVerified: true, month: 1, monthTo: 10, dateGuess: true, game: "ac3",
        title: "휴식 준비",
        brief: "1782년 [[haytham-kenway|헤이덤]]의 장례식에서 붙잡힌 [[ratonhnhaketon|코너]]에게 [[charles-lee|찰스 리]]는 그가 아끼는 모든 것을 부수겠다고 위협한다. 코너는 빠져나와 리가 [[boston|보스턴]]의 [[green-dragon|그린 드래곤 술집]]으로 간다는 걸 알아낸다.",
        summary: "화면에 '시퀀스 12 뉴욕 1782년'이 나온다. [[ratonhnhaketon|코너]]의 독백에 따르면 아버지는 죽었고 대신 [[charles-lee|찰스 리]]가 조직을 이끌고 있었다. 그는 이제 어째서 싸움이 끝나지 않는지 알겠다며, 하나를 처리하면 또 다른 문제가 불거지고 이렇게 전진과 후퇴를 반복하며 수 세기가 지나가는 것이라고 여겼다. 언젠가 한계를 느끼겠지만 의혹 속에 주저앉아 있을 수는 없었고, 사람들은 그 어느 때보다 그를 필요로 하니 반드시 [[templars|템플 기사단]]을 저지하고 찰스 리를 제거하겠다고 다짐했다. [[haytham-kenway|헤이덤]]의 장례식에서 찰스 리는 누구보다 뛰어난 식견을 가지고 세상을 바꾸려 했던 남자를 기리기 위해 모였다며, 그는 실제로 세상을 바꾸었고 영국군은 위세를 잃고 퇴각을 준비하고 있으며 애국자의 지도자들도 곧 우리를 따르거나 아니면 제거될 것이라고 한다. 붙잡혀 온 코너에게 찰스는 그날 그가 자신의 안전을 우려해 조지 요새에서 내보냈다며 같이 있었어야 했다고, 안전할 거라고 했었다고 하고, 코너는 그가 틀렸다고 한다. 찰스는 오늘 이 자리는 아닐지라도 맹세코 코너를 죽일 것이며 그 전에 그가 아끼는 모든 것을 파괴하겠다고, 집을 불태우고 우두머리의 목을 자르고, 암살자 집단도 땅에 피신한 이들도 마을도 없애 버리겠다고 한다. 코너는 해 보라며 지금까지 그래 왔듯이 또 실패할 것이라고 하고, 찰스는 그가 일생을 바쳐 온 모든 것이 박살 나는 광경을 직접 보게 한 다음에 죽여 주겠다며 그를 데려가게 한다. 코너는 병사들에게서 벗어나 용병에게 찰스가 항구로 연락선을 타러 갔다는 말을 듣는다. 항구의 배에서 용병들은 영국군 제독이 모은 포로들이 너무 약해 군대를 결성하려면 몇 달은 걸릴 것이라고 하고, 제독은 시간을 주면 다른 배에서 조건에 맞는 포로들을 구해 오겠다고 한다. 용병은 이틀을 주겠다며 포로들을 구하거든 [[boston|보스턴]]의 [[green-dragon|그린 드래곤 술집]]으로 오라고, 마스터와 함께 기다리겠다고 한다.",
        links: [],
        sources: at(AC3_P29, [14, 560])
      },
      {
        id: "ev-ac3-chasing-lee", year: 1782, yearVerified: true, month: 10, day: 2, dateGuess: true, game: "ac3",
        title: "리를 잡아라",
        brief: "[[ratonhnhaketon|코너]]는 불타는 부두를 지나 리를 쫓아가 내륙의 술집에서 처치하고 그의 목에서 부적을 가져온다. 텅 빈 마을에서 [[juno|주노]]의 말을 듣고, 농장 묘지의 'JNO. DAVENPORT' 묘비 아래에 부적을 묻는다.",
        summary: "[[green-dragon|그린 드래곤 술집]]에서 [[catherine-kerr|캐서린 커]]가 뭐 필요한 게 있느냐고 묻고, [[ratonhnhaketon|코너]]는 아니라고 한다. 코너는 한 사내의 팔을 비틀어, 찰스가 아마 항구의 가장 긴 부두에 있을 것이며 퍼레이드에서 있었던 일을 들은 찰스가 불안에 떨며 이 나라를 뜨겠다고 했다는 말을 듣는다. 불타는 부두에서 찰스를 쫓던 코너는 무너지는 판자 위에서 다치고, [[charles-lee|찰스 리]]는 왜 그리도 집요한 거냐며 우리를 와해시켜도 다시 일어날 것이고 계획을 방해하면 다른 계획을 세울 것이며, 주변 사람들은 그가 미쳤다고 생각하고 그가 구하려 했던 자들도 등을 돌렸는데 계속 싸우는 이유가 뭐냐고 묻는다. 코너는 아무도 그러지 않으니까라고 답한다. 정신을 차린 코너에게 항만 관리인은 찰스가 내륙으로 갔다며 찰스 강에 연락선을 정박시켜 두었으니 타라고 한다. 코너는 한 술집에서 다친 찰스를 찾아 그 곁에 앉고, 찰스가 내민 술잔을 받은 뒤 숨긴 칼로 그를 처치하고 그의 목에서 부적을 가져간다. 이후 [[kanatahseton|카나타세둔]]으로 돌아온 코너는 텅 빈 마을의 집에서 구슬이 든 상자를 발견하고 왜 이걸 두고 갔을까 생각한다. 구슬을 쥐자 [[juno|주노]]가 네가 돌아오기를 너무나 오래 기다렸다고 하고, 코너는 믿었던 자들이 동족들을 쫓아냈다고 한다. 주노는 그것을 숨기라며 그리하면 이윽고 전처럼 돌아가리라고 하고, 무슨 소리인지 모르겠다는 코너에게 알 필요 없다며 내 말대로 하면 그 후에는 마음대로 해도 좋다고 한다. 동족들은 어떻게 되느냐는 물음에 주노는 네 동족들의 목적을 네가 이루어 냈으며 그것이 가장 중요하다고 하고, 그걸로는 부족하다는 코너에게 만족이란 없으며 분투하겠지만 그럴 수 없을 것이고, 그래도 달라진 것이 있으며 너는 계속 변화를 만들어 갈 것이라고 한다. 주노는 그 부적을 아무도 찾을 수 없는 곳에 숨기라고 하고, 코너는 농장의 묘지에서 'JNO. DAVENPORT'라고 새겨진 묘비 아래에 부적을 묻는다.",
        links: [],
        sources: at(AC3_P29, [685, 1585])
      },
      {
        id: "ev-ac3-kanatahseton-empty", year: 1783, month: 11, day: 15, game: "ac3",
        title: "떠나간 마을",
        brief: "1783년 [[ratonhnhaketon|코너]]가 찾아간 [[kanatahseton|카나타세둔]]은 비어 있었다. 사냥꾼은 마을 사람들이 서쪽으로 떠났고, 뉴욕 사람들이 의회에서 그 땅의 소유권을 인정받았다고 전한다.",
        summary: "[[ratonhnhaketon|코너]]는 저택을 둘러본 뒤 [[kanatahseton|카나타세둔]]으로 간다. 마을이 있던 자리에서 모닥불을 피운 사냥꾼이 배고프면 좀 나눠 줄 수 있다고 하고, 코너가 전부 어디 갔느냐고 묻자 서쪽으로 갔으며 떠난 지 좀 됐다고 한다. 사냥꾼은 뉴욕에서 온 사람들이 의회에서 토지 소유권을 인정받은 모양이라며, 정부는 소유자가 있는 땅은 그냥 두겠다고 했지만 갈수록 태산이라고 한다. 그는 좋은 시절은 다 끝났고 제 스스로 살 길을 찾아 스스로 책임도 져야 한다며, 땅을 매매하는 것은 빠르고 간단해서 세금만큼 추잡하지 않고, 세금 때문에 전쟁이 일어났다고 하는 이들도 있으니 되돌리려는 사람도 없을 것이라고 한다. 새 지도자들은 아직은 밀어붙일 때가 아니란 걸 안다며 아직 세금은 이르다고 하고, 코너가 고맙다고 하자 조심하라고 한다.",
        links: [],
        sources: at(AC3_P31, [13, 240])
      },
      {
        id: "ev-ac3-evacuation-day", year: 1783, month: 11, day: 25, game: "ac3",
        title: "피난의 날",
        summary: "뉴욕의 부두에서 [[ratonhnhaketon|코너]]는 영국군을 태운 배들이 떠나는 모습을 지켜보는 군중 속에 선다. 사람들은 떠나는 배들을 향해 손을 흔들며 환호하지만, 그 너머에서는 노예들이 팔려 가고 있다. 코너는 이 광경을 말없이 바라본다.",
        links: [],
        sources: at(AC3_P31, [278, 335])
      },
      {
        id: "ev-ac3-apple-into-sea", year: 1784, game: "ac3",
        title: "선악과를 바다에",
        brief: "선악과에 사로잡혀 꿈에 시달리던 [[george-washington|워싱턴]]이 [[ratonhnhaketon|코너]]를 찾아온다. 선악과가 보여 준 환상([[tyranny-king-washington|워싱턴 왕의 폭정]])에서 깨어난 뒤, 워싱턴은 왕이 되라는 제안을 거절하고 코너는 선악과를 바다에 버린다.",
        summary: "[[george-washington|조지 워싱턴]]은 숲에서 [[ratonhnhaketon|코너]]를 찾아내 자네의 도움이 필요하다며, 꿈 때문에 미쳐 버릴 것 같다고 한다. 꿈속에서 그는 전쟁이 한창일 때 마운트 버넌의 집에서 마사와 함께 정원을 손질하며 평화롭고 만족스러웠지만, 그 환상 속의 평화는 말로 표현할 수 없었고 꿈에 코너도 나왔다고 한다. 그는 요크타운에서 사로잡은 장교로부터 얻은 물건에 뭔지 모를 매력이 있어 가져왔지만 그 장교가 누구인지는 기억나지 않는다며, 이건 이 사과가 만든 꿈이라고 한다. 그 선악과는 그가 홀을 쥐고 왕이 되어 폭정을 펴는 세계를 보여 주었고, [[ratonhnhaketon|코너]]는 그 환상 속에서 워싱턴과 싸웠다([[tyranny-king-washington|워싱턴 왕의 폭정]]). 환상이 무너지자 숲속에서 코너와 워싱턴이 마주 선다. 워싱턴은 가져가라며 자신은 그걸 원하지 않는다고 하고, 코너는 누구도 절대적인 힘을 소유할 수는 없다고 한다. 워싱턴은 바위라도 묶어서 바다 밑바닥으로 던져 버리라고 하고 떠난다. 집무실에서 워싱턴 앞에 의문의 남자가 나타나 공화국은 수많은 당파들 사이에서 살아남을 수 없으니 강력한 사람이 중심에 서서 왕의 이름을 받아야 한다고 하지만, 워싱턴은 그 제안이 조국에 닥칠 최악의 사태가 될지도 모른다며 다시는 입 밖에 내지 말라고 한다. 코너는 [[aquila|아킬라]]에서 선악과를 바다에 던지고 돌아가자고 한다.",
        links: [],
        sources: [...at(AC3_TY8, [322, 481]), ...at(AC3_TY7, [1199, 1405])]
      },
      {
        id: "ev-desmond", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "애니머스에 눕혀진 데스몬드",
        summary: "[[abstergo|앱스테르고]]에 끌려온 바텐더 [[desmond|데스몬드 마일즈]]가 [[warren-vidic|비딕]]의 협박에 못 이겨 [[animus|애니머스]]에 눕는다. 비딕은 DNA에 선조의 기억이 담겨 있다고 설명하고, 선조 [[altair|알타이어]]의 기억을 탐색하게 한다. 애니머스 음성은 데스몬드를 \"실험체 17\"이라고 부른다.",
        links: ["lucy-stillman"],
        sources: [...at(AC1_MB1, 240, 300, 365, 420, 506), ...at(AC1_MS, [80, 330])]
      },
      {
        id: "ev-conference-argument", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "회의실의 말다툼",
        summary: "영어 음성에 따르면 [[lucy-stillman|루시]]는 회의실에서 [[warren-vidic|비딕]]에게 [[desmond|데스몬드]]를 죽이려 한다며 따진다. 비딕은 마감 기한을 정한 건 자신이 아니지만 그들에게 맞서지 않을 만큼은 똑똑하다고 답하고, \"[[leila-marino|레일라]]처럼 되고 싶나?\"라고 말한다. 그는 '그 사고' 때문에 모두가 예민하다고도 한다. 루시는 너무 몰아붙이면 데스몬드가 무너질 것이라고 경고한다.",
        links: [],
        sources: at(AC1_MS, [400, 470])
      },
      {
        id: "ev-desmond-past", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "데스몬드가 털어놓은 과거",
        summary: "[[desmond|데스몬드]]가 [[lucy-stillman|루시]]에게 30명 남짓한 [[assassins|암살단]] 공동체('농장')에서 자랐고 16살에 도망쳤다고 말한다. 10년 동안 숨어 살았지만 [[abstergo|앱스테르고]]가 운전면허 기록(사진과 지문)으로 그를 찾아냈다.",
        links: [],
        sources: at(AC1_MB1, 2560, 2580, 2675)
      },
      {
        id: "ev-vidic-reeducation", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "비딕의 '재교육' 발언",
        summary: "다음 날 아침, [[warren-vidic|비딕]]은 [[desmond|데스몬드]]에게 그의 선조들이 '거의' 옳은 생각을 했다고 말한다. 부패는 암과 같아서 종양만 잘라 내서는 소용없고, 포괄적이고 체계적인 개입, 즉 대중의 '재교육'이 필요하다고 주장한다. 자신이 생각하는 해결책이 무엇인지는 비밀이라며 밝히지 않는다.",
        links: [],
        sources: at(AC1_MB2A, 0, 15, 30, 45, 60)
      },
      {
        id: "ev-deadline", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "일주일의 기한",
        summary: "[[lucy-stillman|루시]]는 [[desmond|데스몬드]]에게 실험에 기한이 정해져 있다고 털어놓는다. 일주일이었고, 이제 6일 남았다. 루시는 [[animus|애니머스]]가 대사를 현대 영어로 옮겨 준다는 것과 [[abstergo|앱스테르고]]가 세계 최대 제약회사 중 하나라는 것을 알려 준다. 데스몬드는 루시의 컴퓨터에서 회사 이메일을 읽는다.",
        links: [],
        sources: at(AC1_MB2B, 2175, 2205, 2230, 2265, 2295, 2340, 2385)
      },
      {
        id: "ev-emails-pen", year: 2012, month: 9, day: 2, game: "ac1", yearVerified: true,
        title: "출입 키 펜과 '레일라처럼'",
        brief: "[[lucy-stillman|루시]]의 메일함에는 [[warren-vidic|비딕]]의 출입 키 펜 이야기와 [[abstergo|앱스테르고]]의 기밀 유지 공지, 그리고 '[[leila-marino|레일라]]처럼 된다'는 말의 뜻을 묻는 루시의 메일이 있다.",
        summary: "[[desmond|데스몬드]]가 [[lucy-stillman|루시]]의 받은 편지함에서 읽은 이메일이다. 9월 2일 루시는 [[warren-vidic|비딕]]에게 주차장에서 그의 출입 키(ACCESS-KEY) 펜을 또 주웠다며, 보안팀이 찾았다면 컴퓨터 접근 코드를 다시 짜느라 적어도 하루는 문을 닫았을 것이라고 쓴다. 비딕은 \"내 책상에 두고 내 물건보다 [[animus|애니머스]]가 돌아가게 하는 데 신경 써\"라고 답한다. 9월 3일에는 [[abstergo|앱스테르고]] 전 직원에게 회사 정책과 프로젝트를 말하지 말라는 기밀 유지 공지가 온다. 루시가 \"아까 '[[leila-marino|레일라]]처럼 된다'고 했던 건 무슨 뜻이냐\"고 묻자 비딕은 \"아무것도 아니야. 마감이 있으니 일이나 해\"라고 답한다.",
        links: [],
        sources: at(AC1_MS, [975, 1010], [1035, 1145], [1170, 1190])
      },
      {
        id: "ev-vidic-order", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "비딕이 말하는 '질서'",
        summary: "[[warren-vidic|비딕]]은 [[desmond|데스몬드]]에게 세상은 난장판이고, 조상 시대에서 천 년이 지났는데도 사회는 여전히 야만적이라고 말한다. 세계에 필요한 것은 질서이며, 방향을 갈망하는 인류에게 어떻게 살아야 하는지 '우리가 말해 주겠다'고 한다. 그것이 '모든 것에서의 평화'를 바라는 [[assassins|암살단]]의 목표와도 같지 않으냐고 묻고, 데스몬드에게 \"그게 어디 있는지 보여 주기만 하면 된다\"고 말한다.",
        links: [],
        sources: at(AC1_MB3A, 4, [35, 41], 53, [68, 88], [110, 116])
      },
      {
        id: "ev-vidic-gifts", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "'우리 이전에 온 존재들의 선물'",
        summary: "[[warren-vidic|비딕]]은 [[lucy-stillman|루시]]가 [[animus|애니머스]]를 개조해 [[desmond|데스몬드]]가 더 오래 머물 수 있게 됐다고 알린다. 그리고 지난 수천 년간 의학, 기계, 철학의 획기적인 도약이 [[abstergo|앱스테르고]]와 그 전신에게서 나왔다고 말한다. 의심을 사지 않으려고 공로를 내세우지 않고 수혜자를 신중히 고른다며, \"그건 우리가 통제하고 있다는 소리\"라고 한다. 또 자신들은 그것들을 발명한 게 아니라 '발견'했으며, \"우리 이전에 온 존재들로부터의 선물\"이라고 말한다.",
        links: [],
        sources: at(AC1_MB4A, [7, 36], [52, 62], [74, 86])
      },
      {
        id: "ev-lucy-story", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "루시가 털어놓은 사연",
        summary: "[[animus|애니머스]]가 과열되어 작업이 멈추자 [[warren-vidic|비딕]]은 루시에게 매시간 보고하라고 다그친다. [[lucy-stillman|루시]]는 [[desmond|데스몬드]]에게 자신도 집에 가지 못하는 처지라고 털어놓는다. 비딕이 일자리를 줘서 [[abstergo|앱스테르고]]에 왔지만 무장한 경비들에게 끌려가 죽을 뻔했고, 그때 비딕이 막아 줘서 살았다고 한다.",
        links: [],
        sources: at(AC1_MB3B, [2525, 2535], 2580, 2600, 2640, 2685, 2700, 2740)
      },
      {
        id: "ev-leila-emails", year: 2012, month: 9, day: 4, game: "ac1", yearVerified: true,
        title: "레일라 마리노에 관한 이메일",
        brief: "[[lucy-stillman|루시]]는 친구였던 전 직원 [[leila-marino|레일라 마리노]]의 죽음에 대해 묻지만, 회사는 기록을 봉인한다. [[warren-vidic|비딕]]은 그녀가 자살했다며 그만 덮으라고 답한다.",
        summary: "누군가 [[desmond|데스몬드]]의 방에 들어왔다 간 흔적과 접근 코드가 남아 있다. [[lucy-stillman|루시]]의 받은 편지함에는 [[leila-marino|레일라 마리노]]에 관한 이메일이 있다. 9월 4일 루시는 낸시 닐롭에게 2007년 9월에 죽은 전 직원 레일라에 대해 묻는다. 사고였다고 들었지만 검시관 기록이 봉인되어 있다며, 자살이라면 왜 이렇게 민감하게 다루느냐는 것이다. 낸시는 말할 권한이 없다고 답한다. 루시가 \"회사가 검시관 보고서를 '자산 정보'로 묶는 건 처음 본다. 그녀는 내 친구였다\"고 다시 쓰자, 낸시는 [[alan-rikkin|앨런 리킨]]에게 문의하라며 리킨과 [[warren-vidic|비딕]]을 참조로 넣는다. 비딕은 \"그녀는 자살했어. 노이만이라는 애와의 관계 때문이었다. 회사 사람과는 엮이지 마. 이제 그만 덮어\"라고 답한다.",
        links: ["abstergo"],
        sources: [...at(AC1_MB3B, 2780, 2835, 2865, 2925, 2940, 2970), ...at(AC1_MS, [1748, 1890])]
      },
      {
        id: "ev-rescue-attempt", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "\"당신은 기사단에게 잡혀 있어요\"",
        brief: "[[lucy-stillman|루시]]는 [[desmond|데스몬드]]에게 암살자들이 그를 구하러 올 것 같다며, 그가 지금 [[templars|템플 기사단]]에게 잡혀 있고 [[abstergo|앱스테르고]]는 그들의 회사라고 알려 준다.",
        summary: "[[warren-vidic|비딕]]은 서둘러 세션을 끝내고 누군가와 통화한 뒤 \"정말 문제가 많구만, 마일즈 군\"이라고 한다. [[lucy-stillman|루시]]는 암살자들이 [[desmond|데스몬드]]를 구하러 올 것 같다며, 그의 조상이 제3차 십자군 때 시작한 싸움은 끝나지 않았고 그는 지금 [[templars|기사단]]에게 잡혀 있다고 알려 준다. 비딕도, 루시 자신도 그들을 위해 일하며 [[abstergo|앱스테르고]]는 그들의 회사라고 한다. 루시는 기사단이 원하는 건 좋지만 그걸 행하는 방법이 아주 나쁘다고 말하고, 비딕에게 불려 가면서 \"질문에 대한 답은 바로 당신 앞에 있어요\"라고 남긴다.",
        links: [],
        sources: at(AC1_MB4C, [1697, 1707], [1724, 1759], 1770, [1786, 1801], 1812, [1826, 1829])
      },
      {
        id: "ev-emails-threat", year: 2012, month: 9, day: 5, game: "ac1", yearVerified: true,
        title: "리킨의 경고와 '나는 알고 있다'",
        brief: "[[alan-rikkin|리킨]]은 [[leila-marino|레일라]]의 일을 캐는 [[lucy-stillman|루시]]를 처리하라고 [[warren-vidic|비딕]]에게 경고하고, 비딕은 'I KNOW'라는 협박 메일을 받는다. 위성 발사는 12월 21일로 연기된다.",
        summary: "9월 5일 [[lucy-stillman|루시]]는 [[alan-rikkin|리킨]]에게 \"5년이 지났는데도 아무도 친구에게 무슨 일이 있었는지 말해 주지 않는다. 회사에서의 내 기록이 말해 주지 않느냐\"고 쓴다. 리킨에게서는 10월 4일까지 자리를 비운다는 자동 답장이 온다. 그런데 리킨은 바로 [[warren-vidic|비딕]]에게 \"그녀가 문제를 일으키지 않는다더니 또 들쑤시고 있다. 처리해, 워렌. 네가 보증했으니 네 책임이다\"라고 쓴다. 비딕의 휴지통에는 9월 4일 발신자 불명의 메일 'I KNOW'가 있다. \"그가 금속 공을 들고 있었고, 그게 열리자 사람들이 미쳐서 서로 쏘고 찌르고 갈기갈기 찢었다. 로고를 봤고 이름을 들었다. 모두에게 알릴 것이고 너희는 대가를 치를 것\"이라는 내용이다. [[abstergo|앱스테르고]] 뉴스 메일에는 [[eye-abstergo-satellite|아이-앱스테르고 위성]] 발사가 12월 21일로 연기되었다는 소식도 있다.",
        links: ["leila-marino", "temple-treasure"],
        sources: [...at(AC1_MB4C, 1918, 2010, 2135, 2230, 2303, 2351), ...at(AC1_MS, [2405, 2420], [2530, 2580], [2790, 2800], [2835, 2875])]
      },
      {
        id: "ev-last-memory", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "\"마지막 기억에 접근하게 되면\"",
        brief: "[[warren-vidic|비딕]]이 [[alan-rikkin|누군가]]에게 거의 다 끝나 간다고 보고한 뒤, [[lucy-stillman|루시]]는 [[desmond|데스몬드]]에게 [[templars|템플 기사단]]이 유물로 사람들이 생각하고 존재하는 방식을 바꾸려 한다고 경고한다.",
        summary: "[[warren-vidic|비딕]]은 이름이 나오지 않은 [[alan-rikkin|누군가]]에게 \"거의 다 끝나 갑니다\"라고 보고한다. 상대는 시간이 얼마 없다며 그것이 어디에 숨겨져 있든 되찾으라고 하고, 일이 다 끝나면 어떻게 되느냐는 물음에 비딕은 \"그는 처리될 것\"이라고 답한다. 상대는 내일 아침까지 진행 보고서를 원한다고 한다. 비딕이 자리를 비우자 [[lucy-stillman|루시]]는 [[desmond|데스몬드]]를 [[animus|애니머스]]에서 꺼낸다. 그리고 그들이 데스몬드의 마지막 기억에 접근하게 되면 그것은 시작일 뿐이며, 우리가 사는 방식, 생각하는 방식, 존재하는 방식을 모두 바꾸려 한다고 말한다. 방법은 '기사단 유물'이라고 한다. 루시는 비딕에게 \"여기는 모두 '덴버'입니다\"라고 둘러댄다.",
        links: ["temple-treasure", "templars"],
        sources: at(AC1_MB5B, [2055, 2071], [2098, 2132], [2196, 2202])
      },
      {
        id: "ev-denver", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "덴버의 사고와 다른 유물들",
        summary: "영어 음성에 따르면 [[lucy-stillman|루시]]는 [[masyaf|마시아프]]에 있던 [[temple-treasure|유물]]은 그들이 가지고 있었지만 '사고'로 파괴되었다고 말한다. 그래서 그들은 [[desmond|데스몬드]]의 조상이 다른 유물들이 어디 있는지 보여 주기를 바라고 있다고 한다. 유물이 하나가 아니냐는 물음에는 \"아무것도 모르는군요\"라고 답한다. 또 '모든 것이 덴버'라는 말은 지하 시설이 있는 덴버 국제공항을 가리키며, 그곳에서 사고가 일어났다고 설명한다.",
        links: ["abstergo"],
        sources: at(AC1_MB5B, 2160, 2180, 2194, [2210, 2220])
      },
      {
        id: "ev-we-will-be-there-soon", year: 2012, month: 9, day: 6, game: "ac1", yearVerified: true,
        title: "루시의 비밀 메일",
        brief: "스팸처럼 보이는 메일 속 대문자들은 'WE WILL BE THERE SOON'이 된다. [[lucy-stillman|루시]]는 위성이 유물을 위한 송신기라고 밝히며 구조대를 보내 달라고 한다.",
        summary: "9월 6일 [[lucy-stillman|루시]]의 받은 편지함에 'faster cheaper meds'가 보낸 스팸처럼 보이는 메일 'Problems DOWN THERE?'이 있다. 본문에 대문자가 군데군데 섞여 있는데, 업로더 자막은 이를 'WE WILL BE THERE SOON(곧 거기로 가겠다)'으로 읽는다. 그 아래에는 루시와 이름 없는 상대가 주고받은 대화가 붙어 있다. 상대가 'DIA 사건'에 대한 정보를 요청하자 루시는 \"사고로 적어도 20명이 죽었다. 이곳을 발사지로, 아니라면 조립지로 보고 잠입해야 한다\"고 답한다. 발사 목적을 묻자 \"유물을 위한 [[eye-abstergo-satellite|저궤도 송신기]]. 5년 전 조건 반응 실험의 연장이다. 성공하면 그들은 모든 것을 지배한다\"고 쓰고, 마지막으로 \"구조대를 보내 줄 수 있나요?\"라고 묻는다.",
        links: ["temple-treasure", "desmond"],
        sources: [...at(AC1_MB5B, 2329, 2356, [2418, 2422], 2458, 2607, 2634), ...at(AC1_MS, [3335, 3345], [3380, 3465])]
      },
      {
        id: "ev-false-alarm", year: 2012, month: 9, day: 6, game: "ac1", yearVerified: true,
        title: "'불소 강화 연구' 유출",
        brief: "[[warren-vidic|비딕]]의 메일함에는 [[abstergo|앱스테르고]]가 마을 수돗물로 약물 실험을 했다는 기사와, 위성 발사 연기를 '통화 품질 개선'으로 포장하겠다는 [[alan-rikkin|리킨]]의 메일이 있다.",
        summary: "[[desmond|데스몬드]]는 [[warren-vidic|비딕]]의 받은 편지함도 읽는다. 9월 6일 뉴스 메일에는 [[abstergo|앱스테르고]] 홀딩스가 합성 약물 '뉴 플루오라이드'를 시험하려고 작은 마을의 수돗물을 몰래 조작해 수백 명이 입원했다는 기사가 있다. 동료들은 누군가 '불소 강화 연구' 문서를 유출해 제약 부서가 연방 수사를 받고 문을 닫았으며 \"마을 하나를 통째로 독살한 셈\"이라고 쓴다. [[alan-rikkin|리킨]]은 위성 발사가 21일로 연기된 것을 '통화 품질 개선' 때문이라고 보도자료를 내겠다며, 새 발사 일정에 맞춰 필요한 것을 얻으라고 비딕에게 말한다. 비딕은 리킨에게 비밀번호를 요청해 보안 부서에서 받는다.",
        links: ["eye-abstergo-satellite"],
        sources: at(AC1_MS, [3530, 3560], [3600, 3660])
      },
      {
        id: "ev-vidic-history", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "\"보고 읽는 모든 것을 믿지 마라\"",
        brief: "[[desmond|데스몬드]]가 [[animus|애니머스]] 속 역사가 책과 다르다고 하자, [[warren-vidic|비딕]]은 누구나 원하는 대로 책을 쓸 수 있다며 보고 읽는 모든 것을 믿지 말라고 한다.",
        summary: "[[warren-vidic|비딕]]은 이제 거의 다 끝났다며, 그들이 [[desmond|데스몬드]]에게 다음 단계를 보여 줄지도 모른다고 한다. 데스몬드가 [[animus|애니머스]]에서 본 것이 가끔 역사와 동떨어져 보이고, 책이나 편지 같은 자료와 맞지 않는다고 하자, 비딕은 \"누구도 책을 쓸 수 있고 원하는 어떤 내용도 넣을 수 있다\"고 답한다. 한때는 세상이 평평하다고 믿었고 달 착륙이 조작이라는 책도 있다며, 보고 읽는 모든 것을 믿지 말라고 한다. 데스몬드가 조상의 말 \"모든 것은 허용된다\"를 잇자, 비딕은 그것이 애니머스를 특별하게 만드는 점, 즉 오해의 여지가 없다는 점이라고 말한다. 데스몬드는 \"그럴 여지는 항상 있지\"라고 답한다.",
        links: [],
        sources: at(AC1_MB6A, [6, 13], [19, 56], [61, 85], [90, 117])
      },
      {
        id: "ev-rescue-failed", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "실패한 구출",
        summary: "[[warren-vidic|비딕]]은 [[desmond|데스몬드]]를 깨우며 \"자네 암살자 친구들이 우릴 찾은 것 같군\"이라고 소리친다. 연구소가 공격받았지만 직원들은 대여섯 명뿐이고 수적으로 우위라며 곧 진압한다. 비딕은 지난 한 해 동안 [[assassins|암살단]]의 거주지와 사막 구역 같은 곳들을 수색해 왔다며, 데스몬드를 위해 올 암살자는 남아 있지 않고 \"자네 혼자 남았을지도 모르겠군\"이라고 말한다. 내일 끝내야 한다는 말도 덧붙인다.",
        links: ["abstergo"],
        sources: at(AC1_MB6B, [1574, 1596], [1598, 1622], [1630, 1650], [1653, 1661])
      },
      {
        id: "ev-lucy-faith", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "\"믿음을 가져요\"",
        summary: "[[lucy-stillman|루시]]는 [[warren-vidic|비딕]]이 말한 사막에 팀이 갔지만 이미 비어 있었다며, [[desmond|데스몬드]]의 부모님은 도망쳤을 것 같다고 말한다. 데스몬드는 탈출할 유일한 기회가 사라졌고 일이 끝나면 그들이 자신을 죽일 것이라며 절망한다. 루시는 \"믿음을 좀 가져 봐요\"라고 말한다. 업로더 자막에 따르면 이때 루시는 약지를 접어 [[assassins|암살단]]을 뜻하는 몸짓을 보인다.",
        links: [],
        sources: at(AC1_MB6B, [1704, 1722], [1724, 1737], [1741, 1750])
      },
      {
        id: "ev-emails-end", year: 2012, month: 9, day: 7, game: "ac1", yearVerified: true,
        title: "\"실험체 17의 플러그를 뽑겠다\"",
        brief: "[[alan-rikkin|리킨]]은 [[warren-vidic|비딕]]에게 결과를 못 내면 [[desmond|실험체 17]]의 플러그를 뽑고 다른 사람을 [[animus|애니머스]]에 넣으라고 한다. DIA 사고 현장의 사람들은 모두 죽임을 당했다.",
        summary: "9월 7일 [[alan-rikkin|리킨]]은 [[warren-vidic|비딕]]에게 '추가 실험체?'라는 메일을 보낸다. [[desmond|데스몬드]]가 원하는 걸 주지 못하면 다른 곳을 찾아야 하며, 그가 '은퇴'할 경우 획득 부서의 데이비드가 실험체를 더 구해 줄 수 있다는 내용이다. 불소 강화 건으로 감시가 심해졌으니 21일에 발사해야 하고, DIA의 난장판은 치웠지만 한 수하물 담당자가 인터넷에 대량 살인과 기업의 은폐를 퍼뜨리고 있다고 한다. 보고서에 따르면 정리반이 도착하기 전에 '프로젝트 책임자'가 그곳 사람들을 모두 죽였다. 리킨은 [[assassins|암살단]] 놈들이 아직 몇 명 돌아다니고 있어 불소 유출이 내부 소행일지도 모른다며, \"실험체 17의 플러그를 뽑을 생각이다. 결과를 가져오든지 다른 사람을 [[animus|애니머스]]에 넣어라\"라고 쓴다.",
        links: ["abstergo", "temple-treasure"],
        sources: [...at(AC1_MB6B, 1823, 1840, 1896, 2137), ...at(AC1_MS, [4184, 4290])]
      },
      {
        id: "ev-rikkin-analysis", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "리킨의 '분석' 메일",
        brief: "[[alan-rikkin|리킨]]의 '분석' 메일. 실험체 12~16의 기록을 바탕으로 [[temple-treasure|에덴의 조각]]과 남은 유물들의 행방, 필라델피아 프로젝트, [[tunguska|퉁구스카 사건]] 등을 정리하며 [[desmond|실험체 17]]의 마지막 기억을 반드시 열어야 한다고 한다.",
        summary: "'프로젝트 책임자 #9' 받은 편지함에 [[alan-rikkin|리킨]]이 보낸 '분석' 메일이 있다. 실험체 12~16의 [[animus|애니머스]] 기록을 검토했으며, [[temple-treasure|에덴의 조각]]이 최우선이지만 남은 유물들도 찾아야 하고 위성의 효과에 면역이거나 보호받는 자들도 처리해야 한다는 내용이다. 1) 에덴의 조각(3번): DIA 위성 사고로 2번을 잃은 뒤 대체 유물을 찾고 있고, [[desmond|실험체 17]]은 자신도 모르게 다른 유물들의 위치를 알고 있으니 마지막 기억을 반드시 열어야 한다. 2) 필라델피아 프로젝트: 실험체 12의 데이터에 따르면 배가 약 18분간 미래에 나타났지만, 경영진은 역설을 우려해 진행을 거부했다. 3) [[tunguska|퉁구스카 사건]]: [[assassins|암살단]]의 공격 결과로 보이며 연구소와 유물이 파괴되었다. 4) 성배: 존재를 확인할 증거가 부족해 목표에서 뺀다. 5) 미첼-헤지스 통신기: 작동이 확인되어 발사 뒤 안전한 통신 채널로 쓴다. 메일은 \"이해의 아버지께서 성공으로 인도하시길\"로 끝난다.",
        links: ["warren-vidic", "eye-abstergo-satellite", "subject-16", "templars"],
        sources: at(AC1_MS, [4442, 4485])
      },
      {
        id: "ev-map-found", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "\"드디어 찾았다\"",
        brief: "[[warren-vidic|비딕]]은 [[animus|애니머스]] 속 지도에서 유물들의 위치를 찾아내고, 보고를 받은 [[alan-rikkin|상대]]는 새로운 세상에서 문제를 일으킬 생존자는 필요 없다고 한다.",
        summary: "[[warren-vidic|비딕]]은 [[animus|애니머스]] 화면 속 지도를 보고 \"드디어 찾았다\"고 외친다. 이름이 나오지 않은 [[alan-rikkin|상대]](자막의 '???')에게 지도를 획득했다고 보고하며, 유물은 적어도 여섯 개이고 그중 일부는 망가졌을 것이며, 적어도 두 개는 지금은 없는 대륙에 있는 것으로 나타난다고 말한다. 상대는 각 장소로 팀을 보내 확인하고 나머지도 우선 모으라며, \"우리는 딱 하나만 있으면 된다\"고 한다. 정말 필요 없는 것은 \"새로운 세상에서 문제를 일으킬 수 있는 생존자들\"이라는 말도 한다.",
        links: ["temple-treasure", "desmond"],
        sources: at(AC1_MB7, [1141, 1144], [1160, 1196])
      },
      {
        id: "ev-lucy-saves-desmond", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "\"그가 필요할지도 몰라요\"",
        summary: "[[warren-vidic|비딕]]이 \"그럼 저 암살자는?\"이라고 묻자 [[alan-rikkin|상대]]는 \"필요한 건 다 얻었네\"라고 답한다. [[lucy-stillman|루시]]가 끼어들어, 일이 제대로 진행될지 모르니 그의 기억이 필요할 수도 있다며 당황스러운 일이 없다는 것이 확인될 때까지 그를 두자고 한다. 상대는 \"그가 더 이상 필요 없다고 확신이 들면 그때 그를 죽이게\"라고 결정한다. 비딕은 [[desmond|데스몬드]]에게 \"너무 편하게 있지는 말라, 곧 돌아오겠다\"고 한다.",
        links: [],
        sources: at(AC1_MB7, [1195, 1229], 1237)
      },
      {
        id: "ev-wall-writings", year: 2012, month: 9, dateGuess: true, game: "ac1", yearVerified: true,
        title: "벽의 핏자국",
        summary: "혼자 남은 [[desmond|데스몬드]]의 눈에 방바닥과 벽 곳곳에 빛나는 글씨와 그림이 보인다. 그는 \"저건… 피 아닌가? 내가 오기 전에 누굴 여기 가둬 둔 거지? 그 사람한텐 무슨 일이?\"라고 묻는다. 업로더 설명 자막에 따르면, 벽의 핏자국은 [[subject-16|실험체 16]]의 작품이다. 데스몬드가 이를 보게 된 것은 조상의 기억과 현실의 기억이 섞이는 [[bleeding-effect|혼입 효과]] 때문인 것으로 추측된다. 글씨 중에는 12212012라는 숫자도 있다.",
        links: ["animus"],
        sources: [...at(AC1_MB7, [1247, 1250], [1290, 1313], 1660), ...at(AC1_MS, [4830, 4850])]
      },
      {
        id: "ev-ending-emails", year: 2012, month: 9, day: 8, game: "ac1", yearVerified: true,
        title: "엔딩 이후의 이메일",
        brief: "엔딩 뒤 [[warren-vidic|비딕]]의 메일함에는 아프리카를 휩쓴 '두 번째 역병' 기사와, [[subject-16|실험체 16]]이 [[bleeding-effect|혼입 효과]]로 자신과 조상을 구별하지 못하게 되었다는 [[lucy-stillman|루시]]의 보고서가 있다.",
        summary: "어쌔신 크리드 1편 엔딩 뒤 [[warren-vidic|비딕]]의 메일함에는 9월 8일 뉴스가 있다. 'L-11 발병' 이후 거의 6년이 지났지만 '두 번째 역병'으로 불리는 그 일로 아프리카 인구의 약 96%가 3개월 만에 줄어 대륙이 사실상 비었다는 기사다. 같은 날 [[lucy-stillman|루시]]가 보낸 '실험체 16번' 보고서도 있다. [[animus|애니머스]]에 오래 노출되어 [[subject-16|실험체 16]]의 유전 구조에 [[bleeding-effect|혼입 효과(Bleeding Effect)]]가 생겼고, 유전 기억과 실시간 기억이 섞여 자기 삶과 조상의 삶을 구별하지 못하게 되었다는 내용이다. 루시는 그의 조상 하나가 고대 극동의 중요한 사건에 관련되었던 것 같다며, 그가 남긴 벽의 글씨를 언어학자와 역사학자에게 조사시키고 있다고 쓴다. 그리고 실험체들을 더 조심히 다뤄야 하며 죽일 필요가 없다고 호소한다.",
        links: [],
        sources: [...at(AC1_MB7, 1625, 1674), ...at(AC1_MS, 4970, [5010, 5020])]
      },
      {
        id: "ev-ac2-escape-start", year: 2012, month: 9, day: 8, game: "ac2",
        title: "\"떠나야 해요\"",
        summary: "피를 묻힌 [[lucy-stillman|루시]]가 [[desmond|데스몬드]]를 깨운다. 10분 안에 자신이 한 일을 그들이 알아챌 것이고, 그때까지 나가지 못하면 끝이라며 질문은 나중에 답할 테니 일단 [[animus|애니머스]]에 들어가 달라고 한다.",
        links: [],
        sources: at(AC2_P1, [377, 411])
      },
      {
        id: "ev-ac2-escape", year: 2012, month: 9, game: "ac2",
        title: "앱스테르고 탈출",
        brief: "[[lucy-stillman|루시]]와 [[desmond|데스몬드]]가 [[abstergo|앱스테르고]]를 탈출한다. 다른 [[animus|애니머스]]에서 '[[ezio|에지오]] 아디'라는 이름을 본 데스몬드에게 루시는 [[warren-vidic|비딕]]과 [[templars|템플 기사단]]은 문제의 일부일 뿐이라고 말한다.",
        summary: "[[lucy-stillman|루시]]와 [[desmond|데스몬드]]는 연구동을 빠져나간다. \"연구동에 침입자 발생\" 방송이 나오고 경비들이 쫓아온다. 루시는 감시 카메라에 예전 화면이 계속 나오게 해 두었고, 그 덕에 데스몬드가 매일 밤 기웃거린 것도 들키지 않았다고 말한다. 다른 방에는 [[animus|애니머스]]가 잔뜩 놓여 있다. 루시의 카드로 열리지 않는 문을 데스몬드가 어떻게 했는지도 모르게 연다. 데스몬드가 다른 애니머스를 보고 \"16호? [[ezio|에지오]]… 아디… 아디 뭐?\"라고 하자, 루시는 \"우리가 생각했던 게 모두 틀렸어요. [[warren-vidic|비딕]]과 [[templars|템플 기사단]]은 문제의 일부분일 뿐\"이라고 말한다. 둘은 차 트렁크에 숨어 빠져나간다.",
        links: ["abstergo", "subject-16"],
        sources: at(AC2_P1, [540, 570], [574, 640], [659, 690], [704, 750], [802, 807])
      },
      {
        id: "ev-ac2-why-escape", year: 2012, month: 9, game: "ac2",
        title: "탈출한 이유",
        brief: "[[lucy-stillman|루시]]는 [[assassins|암살단]]이 전쟁에서 밀리고 있다며, [[animus|애니머스]]의 [[bleeding-effect|혼입 효과]]로 [[desmond|데스몬드]]가 [[ezio|에지오]]의 기술을 며칠 만에 익히게 하겠다고 한다. 데스몬드는 받아들인다.",
        summary: "[[lucy-stillman|루시]]는 탈출한 이유가 [[desmond|데스몬드]]의 도움이 필요해서라고 말한다. [[abstergo|앱스테르고]]는 잃은 유물을 다른 것으로 바꾸려 하고, 조상이 찾아낸 지도가 그걸 확실하게 해 줄 것이라고 한다. [[assassins|암살단]]은 이 전쟁에서 밀리고 있고, [[templars|템플 기사단]]은 상상 이상의 힘을 가졌으며 매일 동료들이 죽고 있다. 그래서 데스몬드를 훈련해 암살자로 만들겠다는 것이다. 몇 년이 걸릴 거라는 데스몬드에게 루시는 [[animus|애니머스]] 안에서 [[bleeding-effect|혼입 효과]]를 쓰면 조상 [[ezio|에지오]]가 수년간 익힌 것을 며칠 만에 배울 수 있다고 한다. 데스몬드는 \"템플 기사단 놈들이 날 엿 먹인 걸 생각하면 그냥 넘어갈 수가 없다\"며 받아들인다.",
        links: [],
        sources: at(AC2_P1, [837, 940])
      },
      {
        id: "ev-ac2-hideout", year: 2012, month: 9, game: "ac2",
        title: "션 헤이스팅스와 레베카 크레인",
        brief: "은신처에서 [[desmond|데스몬드]]는 [[rebecca-crane|레베카 크레인]]과 [[shaun-hastings|션 헤이스팅스]]를 만난다. [[lucy-stillman|루시]]는 [[abstergo|앱스테르고]]에서 가져온 메모리 코어를 건넨다.",
        summary: "숨은 거처에서 [[rebecca-crane|레베카 크레인]]이 7년 만이라며 [[lucy-stillman|루시]]를 반기고, [[shaun-hastings|션 헤이스팅스]]도 돌아온 걸 환영한다. 션은 [[desmond|데스몬드]]를 \"그 악명 높은 17호\"라 부르고 자신과 레베카를 소개한다. 루시는 [[abstergo|앱스테르고]] 탈출 기념 선물로 메모리 코어를 건네고, 레베카는 앱스테르고의 데이터로 일이 훨씬 빨라질 것이라며 코드를 합치겠다고 한다. 레베카에 따르면 션은 정보 창고(전자 도서관)를 관리하며, 데스몬드가 [[animus|애니머스]]에서 사람, 장소, 사건을 만나면 데이터베이스를 만들어 둔다. 션은 다른 암살자들을 전술적으로 지원하는 일도 한다고 덧붙인다.",
        links: [],
        sources: at(AC2_P1, [953, 976], [983, 998], [1000, 1063])
      },
      {
        id: "ev-ac2-lucy-desmond", year: 2012, month: 9, game: "ac2",
        title: "애니머스 2.0",
        brief: "[[desmond|데스몬드]]는 [[altair|알타이어]] 때처럼 이상한 것들이 보인다고 하고, [[lucy-stillman|루시]]는 [[bleeding-effect|혼입 효과]] 때문이라며 그는 이미 암살자라고 말한다. [[rebecca-crane|레베카]]는 [[animus|애니머스]] 2.0을 자랑한다.",
        summary: "[[desmond|데스몬드]]는 [[lucy-stillman|루시]]에게 [[abstergo|앱스테르고]]에 있었던 일을 고마워하고 사과한다. 그리고 방에서 보이던 심볼들, 키패드에 겹쳐 보이던 코드들이 [[altair|알타이어]] 때와 똑같다고 말한다. 루시는 [[bleeding-effect|혼입 효과]] 때문에 조상의 기억뿐 아니라 기술까지 흘러들어 오는 것이고, 그럴 때는 [[eagle-vision|매의 눈]]을 쓰라고 한다. 애니머스 안에서 [[ezio|에지오]]가 배운 것을 데스몬드도 익히게 될 것이며, \"당신은 이미 암살자예요\"라고 말한다. [[rebecca-crane|레베카]]는 자신이 돌보는 '공주님'이 [[animus|애니머스]] 2.0이라며, [[templars|템플 기사단]]이 돈은 훨씬 많아도 열정도 경쟁력도 없다고 자랑한다.",
        links: [],
        sources: at(AC2_P1, [1105, 1140], [1140, 1180], [1184, 1220])
      },
      {
        id: "ev-ac2-subject16-glyph", year: 2012, month: 9, game: "ac2",
        title: "실험체 16의 메시지",
        brief: "[[ezio|에지오]]가 찾은 문양에서 [[subject-16|실험체 16]]의 영상이 열린다. 그는 우리가 속아 왔다며 증거를 20개 조각으로 숨겨 두었다고 말한다.",
        summary: "[[shaun-hastings|션]]이 르네상스 이탈리아 곳곳에서 찾은 이상한 [[glyphs|문양]]을 조사해 달라고 부탁한다. [[ezio|에지오]]가 문양을 살피자 컴퓨터 코드가 나오고, [[animus|애니머스]]에서만 열리는 암호 파일이 열린다. 영상 속 [[subject-16|실험체 16]]은 \"우리는 지금까지 속아 왔다\"며 증거를 20개 조각으로 나눠 암호화해 숨겨 두었다고 말한다. [[lucy-stillman|루시]]는 [[abstergo|앱스테르고]]에서 가져온 메모리 코어에 실험체 16의 데이터가 들어 있었고, 그가 [[warren-vidic|비딕]]이 자리를 비운 사이 시스템을 해킹한 것이라고 본다. [[desmond|데스몬드]]는 앱스테르고 벽에 피로 쓴 징표가 바로 애니머스 안을 확인하라는 신호였다고 깨닫는다. 첫 파일은 명화 다섯 점의 공통점을 찾는 퍼즐로, 비너스의 탄생과 파리의 심판 등이 나온다.",
        links: ["rebecca-crane"],
        sources: at(AC2_P4, [8, 26], [412, 470], [503, 532], [540, 605])
      },
      {
        id: "ev-ac2-glyph2", year: 2012, month: 9, game: "ac2",
        title: "두 번째 문양",
        summary: "[[ezio|에지오]]가 두 번째 [[glyphs|문양]]을 찾자 '과거란 거미줄처럼 짜여진 연결고리들과 서로 연작점으로 이루어져 있다, 모든 것은 우연의 지배를 받고 있다'는 문구가 나온다. 퍼즐은 원형 이미지를 돌려 맞추는 방식으로, 맞추면 연도와 이름 일부가 드러난다. 업로더 챕터 제목에 따르면 이 문양은 '산타 크로체'에서 발견되었다.",
        links: ["subject-16"],
        sources: at(AC2_P5, [719, 830])
      },
      {
        id: "ev-ac2-glyph3", year: 2012, month: 9, game: "ac2",
        title: "세 번째 문양",
        summary: "세 번째 [[glyphs|문양]]의 첫 화면에는 '권력은 절대 사라지지 않아. 전해질 뿐이지'라는 문구가 나온다. 퍼즐은 역사 사진 속에서 무언가를 찾는 방식으로, '루즈벨트 대통령이 항상 몸에 지니던 것. 남긴 물건에 주목'이라는 안내와 함께 1944년 프랭클린 델러노 루즈벨트의 전략상 회의, 1930년 소금 행진하는 간디 사진이 나온다. 풀면 '진실' 영상 조각이 열린다. 업로더 챕터 제목에 따르면 이 문양은 '[[villa-auditore|빌라 아디토레]]'에서 발견되었다.",
        links: ["subject-16"],
        sources: at(AC2_P6, [445, 530])
      },
      {
        id: "ev-ac2-glyph4", year: 2012, month: 9, game: "ac2",
        title: "네 번째 문양",
        brief: "네 번째 문양. 전쟁 사진들 위로 죽음을 암시하는 문장들이 이어지고, [[subject-16|실험체 16]]은 [[abstergo|앱스테르고]] 시스템에 들어가는 게 점점 쉬워진다고 말한다.",
        summary: "네 번째 [[glyphs|문양]]은 역사 사진들 위에 문장이 하나씩 이어지는 퍼즐이다. '그의 벌어진 입은 죽음의 키스를 전한다', '그것의 목구멍에서 나오는 불길이 그들의 눈을 찔러서 뽑혀지게 하였다', '젊은이들을 죽음에 이르게 하였다' 같은 문장과 함께 1968년 베트남, 1962년 사우스캐롤라이나 뷰포트 연합군 편대, 1944년 2D 보병사단 병사들의 사진이 나온다. 사진에서 숫자 암호를 찾아 ID를 입력하는 방식이다. 업로더 챕터 제목과 데이터베이스 화면에 따르면 이 문양은 [[florence|피렌체]]의 '메르카토 베키오'에서 발견되었다. [[subject-16|실험체 16]]의 목소리는 [[abstergo|앱스테르고]] 중앙 시스템에 들어가는 게 점점 쉬워진다며, 이미 그 시대를 살아 본 것처럼 원하는 자료를 알 수 있다고 말한다.",
        links: [],
        sources: at(AC2_P7, [844, 961])
      },
      {
        id: "ev-ac2-tomb-database", year: 2012, month: 9, game: "ac2",
        title: "암살단의 무덤을 찾다",
        summary: "지하 납골당의 석상을 보고 [[shaun-hastings|션]]은 아디토레 빌라에 있던 것과 똑같다며, [[ezio|에지오]]의 삼촌이 말했던 [[assassin-tombs|암살단의 무덤]] 중 하나를 찾은 것 같다고 한다. [[rebecca-crane|레베카]]는 들어가는 방법을 찾아냈으니 무덤이 있는 곳을 데이터베이스에 표시해 두겠다고 한다.",
        links: ["villa-auditore"],
        sources: at(AC2_P7, [2253, 2270])
      },
      {
        id: "ev-ac2-glyph5", year: 2012, month: 9, game: "ac2",
        title: "다섯 번째 문양",
        brief: "다섯 번째 문양. 잔 다르크 등 명화 속 인물들이 같은 물건을 쥐고 있으며, 그것이 '[[temple-treasure|에덴의 조각]] 34 - 지팡이'로 드러난다.",
        summary: "다섯 번째 [[glyphs|문양]]의 첫 화면에는 \"알겠지? 무슨 일인지 이제 알겠지? 아직 아닐 거야. 하지만 곧 보게 될 걸\"이라는 문구가 나온다. 퍼즐은 명화 속에서 같은 물건을 지닌 인물을 고르는 방식으로, '그들이 받은 힘으로 적들을 잘라 버렸다', '그들의 손 안에서 현명한 자들은 위대한 힘에 의지한다'는 문장이 이어진다. 프랑스의 잔 다르크, 중국의 순치 황제 같은 인물이 나오고, 맞히면 'ID: [[temple-treasure|에덴의 조각]] 34 - 지팡이'가 뜬다. 업로더 챕터 제목에 따르면 이 문양은 '산 [[lorenzo-medici|로렌조]]'에서 발견되었다.",
        links: ["subject-16"],
        sources: at(AC2_P8, [901, 1091])
      },
      {
        id: "ev-ac2-glyph6", year: 2012, month: 9, game: "ac2",
        title: "여섯 번째 문양",
        brief: "여섯 번째 [[glyphs|문양]] '형제'. 카인과 마한의 비밀 맹세를 다룬 그림 퍼즐을 풀면 '진실' 영상 조각이 하나 늘어난다.",
        summary: "여섯 번째 [[glyphs|문양]]의 제목은 '형제'다. 처음에 \"그들은 대부분 영웅들이었어\"라며 역사의 거미줄이 선한 것들을 덮어 버렸고, 악의 세력이 자신의 것이 아닌 것들을 차지하게 될 거라는 [[subject-16|목소리]]가 나온다. 퍼즐은 카인 그림의 조각을 맞추는 방식으로, '사탄이 카인에게: 네 목을 걸고 맹세하라. 말을 했다간 죽게 될 것이다', '모든 것들이 아무도 모르게 이루어질 것이다', '카인이 대답하기를, 나는 마한이니 이 거대한 비밀을 모두 알고 있는 자라', '이에 카인은 마한의 주인으로 불리게 되었으며 그의 악명이 온 땅에 퍼졌더라'는 문장이 차례로 드러난다. 이어 네 그림에서 \"볼지어다. 카인의 표적을!\"이라는 말과 함께 암호를 찾고, 52931을 입력하면 파일이 해제되어 '진실' 영상 조각이 하나 추가된다. 업로더 챕터 제목에 따르면 이 문양은 '몬테 올리베토 마지오레'에서 발견되었다.",
        links: [],
        sources: at(AC2_P10, [548, 560], [600, 935])
      },
      {
        id: "ev-ac2-glyph7", year: 2012, month: 9, game: "ac2",
        title: "일곱 번째 문양",
        brief: "일곱 번째 문양. 뱀이 지키던 나무에서 처음 나온 힘이 여러 조각으로 갈라져 전해졌다며, 예수의 '수의'가 [[temple-treasure|에덴의 조각]] 66으로 드러난다.",
        summary: "일곱 번째 [[glyphs|문양]]은 명화들 가운데 알맞은 그림을 골라 순서대로 놓는 퍼즐이다. 화면 위에는 '뱀이 지키고 있던 나무에서 가장 처음 뽑힌 후, 그 힘은 기적을 행한다. 그 후 여러 세대에 걸쳐 소모되고 여러 조각으로 갈라져 홍해 밑에 숨겨져 시간의 흐름을 재구성한다'는 문장이 나온다. 그림에는 'B.C. 1700년경, 이집트, 요셉', '선사시대, 그리스, 야손', 'B.C. 30년경, [[jerusalem|예루살렘]], 예수 그리스도' 같은 설명이 붙어 있다. 퍼즐 팁에는 입고 있는 의복과 관련된 것 같다며, 예수가 두 번이나 나오니 예수와 관련된 걸 거라는 말이 나온다. 마지막 십자가 그림에서 'ID: [[temple-treasure|에덴의 조각]] 66 - 수의'가 나온다. 업로더 챕터 제목에 따르면 이 문양은 '산타 마리아 아순타'에서 발견되었다.",
        links: ["subject-16"],
        sources: at(AC2_P11, [30, 275])
      },
      {
        id: "ev-ac2-glyph8", year: 2012, month: 9, game: "ac2",
        title: "여덟 번째 문양",
        brief: "여덟 번째 문양. 잔 다르크와 니콜라스 2세의 그림에서 [[temple-treasure|에덴의 조각]]이 나오고, 라스푸틴이 그것을 [[tunguska|퉁구스카]]로 가져갔다는 문장이 뜬다.",
        summary: "여덟 번째 [[glyphs|문양]]은 '러시아, 짜르 니콜라스 2세'와 '프랑스, 잔 다르크' 그림에서 숨은 것을 찾는 퍼즐이다. 잔 다르크 그림에서 '[[temple-treasure|에덴의 조각]] 25'가 나온다. 이어 유럽 지도 위에 '그들이 잔 다르크를 산 채로 태워 죽였다', '라스푸틴이 [[tunguska|퉁구스카]]에 그것을 가져갔다'는 문장이 뜨고, \"지팡이가 없는 황제는 아무 힘도 없었어. 결국 지배력을 상실하고 말았지! 혁명이 시작된 거야!\"라는 말이 나온다. 풀고 나면 '진실' 영상 조각이 추가된다. 업로더 챕터 제목에 따르면 이 문양은 '토리 데 살부치'에서 발견되었다.",
        links: ["subject-16"],
        sources: at(AC2_P11, [820, 953])
      },
      {
        id: "ev-ac2-glyph9", year: 2012, month: 9, game: "ac2",
        title: "아홉 번째 문양",
        brief: "아홉 번째 문양 '모자 속임수'. 후디니와 간디의 죽음에 이어, 에덴의 조각들을 이용한 케네디 대통령 암살 작전 문서가 열린다.",
        summary: "아홉 번째 [[glyphs|문양]]의 제목은 '모자 속임수'다. 처음에 \"세 명의 도둑. 발각되지 않음. 사람들은 자신들의 눈에 익숙한 것만 보려고 하지\"라는 [[subject-16|목소리]]가 나온다. '그들이 이 일을 사고처럼 보이도록 꾸몄다'는 문장과 함께 '1915년, 베스와 후디니', 'RIP: 1926년 10월 31일. 후디니의 무덤' 사진이, '그는 그들을 때릴 뻔 하였다'는 문장과 함께 '1946년, 간디' 사진이 나오고, 이어 'RIP: 1948년 1월 30일. 간디의 장례행렬' 사진이 나온다. 이어 \"늑대들이 사냥을 떠나기 시작했어. 어디지? 책은 어디로 갔을까?\"라는 말과 함께 비밀번호를 맞추면 'Dallas TX' 문서가 열린다. 문서 속 PE는 [[temple-treasure|에덴의 조각]](Piece of Eden)을 줄여 쓴 말이다. '작전: J.F. 케네디 대통령의 뉴프런티어'라는 제목 아래, 선거캠프가 자원을 내보내는 데 동의했고 F는 모두에게 투표권을 행사할 것이며, PE2로 연구실에서 훈련시킨 운전기사를 보내고, 오스왈드나 Z가 표적을 처리한 뒤 PE1으로 주의를 분산시키면 운전기사가 PE3를 확보할 것이라고 적혀 있다. 암호 18916을 입력하면 '진실' 영상 조각이 추가된다. 업로더 챕터 제목에 따르면 이 문양은 '오스페달레 델리 이노센티'에서 발견되었다.",
        links: [],
        sources: at(AC2_P12, [584, 790])
      },
      {
        id: "ev-ac2-glyph10", year: 2012, month: 9, game: "ac2",
        title: "열 번째 문양",
        brief: "열 번째 문양 '아폴로'. 달 사진과 케네디의 연설문이 이어지며, 아폴로 11호의 달 착륙을 다룬다.",
        summary: "열 번째 [[glyphs|문양]]의 제목은 '아폴로'다. 달 사진에서 '독수리를 찾아라'라는 과제가 나오고, 원판을 돌려 맞추는 퍼즐에는 J.F. 케네디의 말로 '위험한 무기로 무장한 자유정책에 반대하는 세력들은 이러한 무기를 활용하여 자신의 영토를 확고히 하며 영향력을 행사하여 궁극적으로 파괴를 목표로 하게 될 것입니다'라는 문장이 붙어 있다. 이어 '아폴로 11호의 사진이 대중에 공개됨'이라는 설명과 함께 달 위의 우주인 사진이 나온다. 마지막에 \"책이 깊이 파고 들어갔을 땐 간단한 일이었지\"라는 말이 나온다. 업로더 챕터 제목에 따르면 이 문양은 '아바찌아 디 산 메르큐리알레'에서 발견되었다.",
        links: ["subject-16"],
        sources: at(AC2_P13, [140, 355])
      },
      {
        id: "ev-ac2-glyph11", year: 2012, month: 9, game: "ac2",
        title: "열한 번째 문양",
        brief: "열한 번째 문양. [[nikola-tesla|니콜라 테슬라]]가 무선 전력 전송이 지구에 평화를 가져다줄 것이라고 쓴 편지와 워든클리프 타워 사진이 나온다.",
        summary: "열한 번째 [[glyphs|문양]]은 \"고리를 끊고 싶어했어. 비밀을 말해버리고 말이야\"라는 말로 시작한다. 'FROM NIKOLA TESLA'라는 편지에는 전선을 사용하지 않고 전기를 경제적으로 전달하는 기술은 무엇보다 인간에게 중요하며, 대기와 바다와 사막을 완전히 지배하게 되고, 그 기술은 지구에 평화와 통합을 가져다 줄 것이라고 적혀 있다. '1902년 경, [[nikola-tesla|니콜라 테슬라]]의 워든클리프 타워 건설 현장', '1900년경, 니콜라 테슬라' 사진이 나오고, \"크로아티아에서 결국 찾아냈지\"라는 말이 이어진다. 사진에서 '[[temple-treasure|에덴의 조각]] 4'를 찾으면 \"그들은 그의 연구실에서 찾게 될 거야\"라는 말과 함께 암호 61902가 나오고, '진실' 영상 조각이 추가된다. 업로더 챕터 제목에 따르면 이 문양은 '아밤포스토 베네치아노'에서 발견되었다.",
        links: ["subject-16"],
        sources: at(AC2_P13, [910, 1352])
      },
      {
        id: "ev-ac2-side-effects", year: 2012, month: 9, game: "ac2",
        title: "애니머스의 부작용",
        brief: "[[rebecca-crane|레베카]]는 [[animus|애니머스]]에 너무 오래 있으면 환영 등 부작용이 생길 수 있다고 경고하고, [[lucy-stillman|루시]]는 [[desmond|데스몬드]]가 배운 [[ezio|에지오]]의 능력을 시험해 보자고 한다.",
        summary: "[[animus|애니머스]]에서 나온 [[desmond|데스몬드]]에게 [[lucy-stillman|루시]]는 엄청난 진도를 보이고 있다고 칭찬한다. [[rebecca-crane|레베카]]는 애니머스 안에 너무 오래 있으면 부작용이 생길 수 있다며, 인지능력의 퇴화, 일시적인 환영, 다중 인식 문제가 생기고 실제와 가상을 구분하지 못하게 될 수 있다고 알려 준다. [[shaun-hastings|션]]은 제어만 잘하면 그리 나쁘지 않겠지만 지금까지 제대로 제어한 사람은 없었다고 한다. 루시는 [[subject-16|16호]]는 심할 땐 며칠씩 애니머스 안에 방치되었지만 데스몬드는 보호장치가 되어 있다며 [[ezio|에지오]]의 능력을 얼마나 배웠는지 시험해 보자고 한다.",
        links: ["bleeding-effect"],
        sources: at(AC2_P14, [51, 112])
      },
      {
        id: "ev-ac2-skill-test", year: 2012, month: 9, game: "ac2",
        title: "창고의 보안 시스템",
        brief: "[[lucy-stillman|루시]]는 [[abstergo|앱스테르고]]가 곧 은신처를 찾아낼 것이라며 창고의 보안 시스템을 켜게 하고, [[desmond|데스몬드]]는 [[ezio|에지오]]에게서 익힌 기술로 철골을 타고 센서들을 작동시킨다.",
        summary: "[[desmond|데스몬드]]가 [[shaun-hastings|션]]에게 16호가 찾아낸 게 뭐길래 이렇게 보안까지 신경 쓰느냐고 묻자, 션은 알아보고 싶지만 여길 지키는 게 자기 역할이라고 한다. 아래층에서 [[lucy-stillman|루시]]는 [[abstergo|앱스테르고]]가 자금과 장비가 더 좋아 이곳을 찾는 건 시간 문제라며, 창고의 보안 시스템을 작동시키라고 한다. 데스몬드는 힌트를 달라고 하지만 직접 센서까지 올라가야 한다. 그는 철골과 선반을 타고 오르며 센서를 켜 나간다. 도중에 데스몬드가 이상한 것들이 보인다고 하자, 루시는 30초 이상 환영이 보이는 게 아니면 걱정할 필요 없다고 한다.",
        links: [],
        sources: at(AC2_P14, [122, 140], [225, 320])
      },
      {
        id: "ev-ac2-why-ezio", year: 2012, month: 9, game: "ac2",
        title: "왜 에지오인가",
        brief: "[[lucy-stillman|루시]]는 [[subject-16|16호]]의 기록이 이탈리아에 집착했고 [[warren-vidic|비딕]]도 [[vault|지하금고]]를 알고 있었다고 설명한다. 그리고 16호를 무리시킨 것을 자책한다.",
        summary: "[[lucy-stillman|루시]]는 [[desmond|데스몬드]]가 [[ezio|에지오]]의 기술을 남김없이 습득했다며 하루나 이틀이면 마무리할 수 있다고 한다. 데스몬드가 왜 [[altair|알타이어]]로 돌아가지 않고 에지오와 이탈리아를 택했냐고 묻자, 루시는 [[subject-16|16호]]부터 시작된 일이라고 답한다. [[warren-vidic|비딕 박사]]가 따로 표시해 둔 16호의 [[animus|애니머스]] 기록에는 고대 아프리카에서 중동을 거쳐 이탈리아까지 여러 조상의 자료가 있었고, 마지막에는 이탈리아에 이상하리만치 집착했다. 비딕도 [[vault|지하금고]]에 대해 알고 있던 것 같다고 한다. 이후 기록 몇 개는 사라졌고 남은 것도 뒤죽박죽이다. 루시는 [[templars|템플 기사단]]이, 아니 자신이 16호를 그렇게 무리시키지 않았다면 이미 답을 찾았고 16호도 살아 있었을 거라고 자책한다. 데스몬드는 16호에게 벌어진 일은 그녀의 잘못이 아니라고 위로한다.",
        links: [],
        sources: at(AC2_P14, [320, 430])
      },
      {
        id: "ev-ac2-acre-dream", year: 2012, month: 9, game: "ac2",
        title: "아크레의 꿈",
        brief: "잠든 [[desmond|데스몬드]]는 꿈속에서 [[acre|아크레]]의 [[altair|알타이어]]가 되어 탑에 오르고, 꼭대기에서 [[maria|마리아]]를 만나 함께 건초 더미로 떨어진다.",
        summary: "잠든 [[desmond|데스몬드]]는 [[acre|아크레]] 거리에 선 [[altair|알타이어]]가 되어, [[animus|애니머스]] 안도 아닌데 이게 뭐냐며 놀란다. 이상한 꿈을 꾸는 것 같다면서도 거리를 지나 높은 탑을 오르고, 꼭대기에서 [[maria|마리아]]를 만난다. 데스몬드는 아크레에서 봤던 그 여자라며 무엇을 얻으려는 건지 의아해한다. 알타이어와 마리아는 함께 아래 건초 더미로 떨어지고, 데스몬드는 솔직히 생각도 못한 일이라고 한다. 이어 탑 위에서 그는 왜 알타이어를 쫓지 않고 마리아에게 머물러 있느냐며 또 이상한 꿈이냐고 중얼거린다.",
        links: ["bleeding-effect"],
        sources: at(AC2_P14, [495, 730])
      },
      {
        id: "ev-ac2-lost-teams", year: 2012, month: 9, game: "ac2",
        title: "잃어버린 팀들",
        summary: "[[rebecca-crane|레베카]]가 [[desmond|데스몬드]]를 깨우러 오고, 데스몬드는 잠자리가 뒤숭숭했다고 사과한다. [[shaun-hastings|션]]이 비꼬자 레베카가 그만하라고 한다. [[lucy-stillman|루시]]는 지난밤 두 팀을 잃어 벌써 여덟 명이 사라졌다며 상황이 점점 나빠진다고 털어놓는다. 데스몬드는 그녀가 했던 믿음을 가지라는 말을 떠올리게 하며, 놈들이 찾아오면 그때 방법을 찾으면 된다고 다독인다.",
        links: ["assassins"],
        sources: at(AC2_P14, [763, 865])
      },
      {
        id: "ev-ac2-glyph12", year: 2012, month: 9, game: "ac2",
        title: "열두 번째 문양",
        brief: "열두 번째 문양 '업계의 거물들'. 에디슨이 [[nikola-tesla|테슬라]]의 연구 지원을 끊게 하고, 헨리 포드가 [[temple-treasure|에덴의 조각]]으로 노동자들을 속이고 유럽에 보냈다는 편지가 열린다.",
        summary: "열두 번째 [[glyphs|문양]]의 제목은 '업계의 거물들'이다. \"그가 원했던 것은 우리 모두가 비밀을 알아내는 거였어. 우리를 모두 구원하기 위해서. 그들은 그걸 이용해서 그를…\"이라는 [[subject-16|목소리]]로 시작한다. 비밀번호를 맞추면 'From the Laboratory of Thomas A. Edison'이라는 편지가 열린다. 에디슨은 모건에게 [[nikola-tesla|니콜라 테슬라]]가 PE4로 전 세계를 아우르는 정보망을 무상으로 구축하려 한다며, 그의 실험에 대한 기금 투자를 중단해 달라고 한다. 이미 미디어로 테슬라를 공격하기 시작했다고도 적는다. 이어 에디슨이 교류 전기의 위험성을 알리려 서커스 코끼리를 대중 앞에서 감전사시켰다는 설명과 영상이 나온다. 두 번째 비밀번호로 열리는 헨리 포드의 편지에는, 에디슨이 PE4를 사용하게 해 준 덕분에 임금을 삭감하고도 직원들이 5달러 인상을 받았다고 믿게 만들었으며, 지시대로 PE4를 유럽으로 보냈다고 적혀 있다. 그가 PE4로 점령을 시작하면 전쟁이 시작되고, 전쟁의 혼란 속에서 새로운 질서가 정립될 거라고 한다. 풀고 나면 '진실' 영상 조각이 추가된다. 업로더 챕터 제목에 따르면 이 문양은 '질다 데 라드리 디 [[venice|베네치아]]'에서 발견되었다.",
        links: ["temple-treasure"],
        sources: [...at(AC2_P15, [1329, 1620]), ...at(AC2_MS, [2525, 2535])]
      },
      {
        id: "ev-ac2-glyph13", year: 2012, month: 9, game: "ac2",
        title: "열세 번째 문양",
        brief: "열세 번째 문양. [[abstergo|앱스테르고]]가 새로운 세계 질서를 위해 'O'에게 핵실험을 허가했다는 '트리니티' 문서가 열린다.",
        summary: "열세 번째 [[glyphs|문양]]의 제목은 '\"나는 종말, 세계의 파괴자가 되었다\"'이다. '트리니티(문서)'라는 파일은 처음에 접속 거부되고, 사진들 속에서 비밀번호를 찾아야 열린다. 열린 문서는 [[abstergo|앱스테르고]] 코퍼레이션의 '실험 허가'로, 모든 실험은 때가 되면 공개적으로 결과를 테스트해야 하고, 새로운 세계질서를 확립하려면 성공이 필수라고 적혀 있다. 세계의 안전과 번영을 위해 군중을 이끌 강하고 양심에 흔들리지 않을 세력이 필요하니 O에게 그 자격을 부여하라고 한다. 이어 빨간 버튼과 폭발 장면이 나오고, 종이에서 숨은 숫자를 찾아 '진실' 영상 조각이 추가된다. 업로더 챕터 제목에 따르면 이 문양은 '리알토 다리'에서 발견되었다.",
        links: ["subject-16"],
        sources: at(AC2_P17, [1015, 1250])
      },
      {
        id: "ev-ac2-glyph14", year: 2012, month: 9, game: "ac2",
        title: "열네 번째 문양",
        brief: "열네 번째 문양 '혈통'. [[subject-16|실험체 16]]으로 보이는 목소리가 기억을 뒤섞어 말하고, 신과 인간이 만나는 그림들로 두 세계의 자녀들을 암시한다.",
        summary: "열네 번째 [[glyphs|문양]]은 [[subject-16|실험체 16]]으로 보이는 목소리로 시작한다. 그는 기계 속에 갇혀 지내며 계속 들어가라고 시킨다고, 어떻게 할 수가 없고 다 같이 불타 버리고 있다고, 게티스버그 근처에서 장총을 들고 사람을 찔렀다고, 오페라 공연장과 포럼, 숲 속 사냥, 달이 보인다고 기억을 뒤섞어 말한다. 그리고 우리에게 이런 능력이 주어진 건 다 타고난 핏줄 때문이라고 한다. 제목은 '혈통'이고, '두 세계가 만남으로써 씨가 뿌려졌다. 암살자여, 두 세계의 자녀들을 지켜보라!'는 문장과 함께 '주피터와 만난 다나에', '에우로페의 납치', '주피터와 이오' 같은 신과 인간이 만나는 그림을 골라내는 퍼즐이 나온다. 그는 어쩌면 신과 사람이 사랑에 빠지는 신화가 사실일지도 모른다고 한다. 업로더 챕터 제목에 따르면 이 문양은 '캄파닐레 디 산 마르코'에서 발견되었다.",
        links: [],
        sources: [...at(AC2_P17, [1500, 1835]), ...at(AC2_MS, [2610, 2680])]
      },
      {
        id: "ev-ac2-glyph15", year: 2012, month: 9, game: "ac2",
        title: "열다섯 번째 문양",
        brief: "열다섯 번째 문양 '경비병'. 폭군들의 죽음으로 사람들이 자유를 얻었다는 문장과 함께, 역사 속 폭군과 그들을 쓰러뜨린 이들이 지도에 표시된다.",
        summary: "열다섯 번째 [[glyphs|문양]]의 제목은 '경비병'이다. 둥근 그림의 고리들을 돌려 맞추면, 흩어져 있던 글자가 '모든 폭군들의 죽음으로 사람들이 자유를 …'로 시작하는 문장으로 이어진다. 완성된 그림에는 [[assassins|암살단]] 문장이 표시된다. 이어 세계 지도 위에 잉글랜드의 매리 1세, 토마스 데 토르케마다, 존 윌크스 부스, 장클로드 뒤발리에, 프란시스코 피사로, 클레오파트라, 라스푸틴, 스탈린 같은 인물들이 표시된다. 암호를 찾으면 '진실' 영상 조각이 추가된다. 업로더 챕터 제목에 따르면 이 문양은 '산 지아코모 디 리알토'에서 발견되었다.",
        links: ["subject-16"],
        sources: at(AC2_P18, [1186, 1387])
      },
      {
        id: "ev-ac2-glyph16", year: 2012, month: 9, game: "ac2",
        title: "열여섯 번째 문양",
        brief: "열여섯 번째 문양 '십자가'. 니콜라에게 보낸 편지에서 [[templars|템플 기사단]]이 황제에게서 빼앗은 물건을 [[tunguska|퉁구스카]]에서 실험하고 있으니 막아 달라고 한다.",
        summary: "열여섯 번째 [[glyphs|문양]]의 제목은 '십자가'다. 처음에 \"1908년에 일어난 일이야. 아니다, 2008년이었나? 1708년인가? 아, 기억이 나질 않아!\"라는 [[subject-16|목소리]]가 나온다. 파일이 해제되면 '니콜라'에게 보낸 편지가 나온다. 편지에는 그들이 당신의 연구실과 업적에 무슨 짓을 했는지 알고 있다며, 그들은 황제에게서 어떤 물건을 탈취해 [[tunguska|퉁구스카]]에서 그 사용법을 알아내려는 실험을 하고 있고, 그 전에 되찾지 않으면 전 세계가 위험해진다고 적혀 있다. 때가 되면 당신이 발명한 전기로 그 물건을 없애 달라고 부탁한다. 이어 지명이 뒤섞인 세계 지도에서 퉁구스카를 찾고 폭발 영상이 나오며, 암호 81126을 입력하면 '진실' 영상 조각이 추가된다. 업로더 챕터 제목에 따르면 이 문양은 '산 피에트로 디 카스텔로'에서 발견되었다.",
        links: ["nikola-tesla", "temple-treasure"],
        sources: at(AC2_P22, [422, 528])
      },
      {
        id: "ev-ac2-to-vatican", year: 2012, month: 9, game: "ac2",
        title: "바티칸으로",
        brief: "[[animus|애니머스]]에서 깨어난 [[desmond|데스몬드]]는 바로 다시 들어가겠다고 한다. [[shaun-hastings|션]]은 1492년 [[rodrigo-borgia|로드리고 보르지아]]가 교황이 되었다고 알려 준다.",
        summary: "[[animus|애니머스]]에서 깨어난 [[desmond|데스몬드]]에게 [[lucy-stillman|루시]]가 괜찮냐며 중지할지 묻지만, 데스몬드는 다시 돌아가야 한다며 지금 당장 들어가겠다고 한다. 빠진 시기의 기록을 살피던 [[shaun-hastings|션]]이 무언가를 떠올리자 데스몬드는 우리에게도 좀 알려 달라고 한다. 션은 [[rodrigo-borgia|로드리고 보르지아]]가 1492년에 교황으로 선출되어, [[ezio|에지오]]의 가장 큰 적수가 이탈리아에서 가장 강력한 인물이 되었다고 알려 준다. 데스몬드가 바티칸에 꼭 한번 가 보고 싶었다고 하자, 션은 마침 바로 그곳으로 가게 될 거라며 운이 좋다고 한다.",
        links: [],
        sources: at(AC2_P24, [3, 60])
      },
      {
        id: "ev-ac2-glyph17", year: 2012, month: 9, game: "ac2",
        title: "열일곱 번째 문양",
        brief: "열일곱 번째 문양 '벙커'. 1945년 H가 벙커에서 대역을 죽이고 [[temple-treasure|에덴의 조각]]을 들고 사라졌다는 [[abstergo|앱스테르고]] 문서가 열린다.",
        summary: "열일곱 번째 [[glyphs|문양]]의 제목은 '벙커'다. \"그들이 전쟁을 꾸몄어. 평화도 계획했지. 하지만 대가를 치르게 될 거야. 우리의 증표를 찾아라\"라는 [[subject-16|목소리]]가 나온다. 비밀번호를 맞추면 [[abstergo|앱스테르고]] 코퍼레이션 문서가 열린다. 1945년 5월 2일, 전쟁은 끝났고 계획대로 권력을 손에 넣었지만, 베를린의 요원들에 따르면 H는 벙커 안의 대역을 죽이고 [[temple-treasure|에덴의 조각]]을 가지고 C와 접선 장소에서 만나기로 했는데 사흘이 지나도 나타나지 않았다는 내용이다. 이어 '우리는 위쪽에서 출구를 감시하고 있었다. 그는 우리가 오는 것을 보지 못했다'는 문장과 함께 벙커 출구 사진에서 암호문을 찾아 해독하면 'THE DOUBLE WAS KILLED IN THE BUNKER(대역은 벙커 안에서 살해당했다)'가 나온다. 업로더 챕터 제목에 따르면 이 문양은 '토레 델오롤로지오'에서 발견되었다.",
        links: [],
        sources: at(AC2_P30, [1266, 1761])
      },
      {
        id: "ev-ac2-glyph18", year: 2012, month: 9, game: "ac2",
        title: "열여덟 번째 문양",
        brief: "열여덟 번째 문양 '신경 세포의 연접부'. 인간에게만 있는 새로운 신경 전달 물질에 대한 2012년 기사가 열리고, 목소리는 인간의 정신이 복종하도록 만들어진 것 같다고 한다.",
        summary: "열여덟 번째 [[glyphs|문양]]의 제목은 '신경 세포의 연접부'다. \"점점 힘들어져. 시대를 넘나드는 고통이 나를 눌러와. 내가 칼을 드는걸 그녀가 보고 있어. 이젠 좀 더 길어진 것 같군\"이라는 [[subject-16|목소리]]로 시작하고, \"태초. 창세. 그때\"라는 말이 이어진다. 뇌 그림과 수메르 숫자로 된 비밀번호를 풀면 'BIOLOGICAL FRONTIER' 기사가 열린다. '2012년 1월, 사건 1'이라는 기사로, 우 박사와 P.J. 트라우네로 박사가 살아 있는 뉴런 안을 관찰해 새로운 신경 전달 물질을 발견했는데, 쓰임새가 없어 보이는 소망이 신경 전달 물질로 가득 차 있었고, 다른 종의 조상들에게서는 찾지 못해 이 물질이 인간의 몸 속에서 진화한 것이라고 한다. 목소리는 그들이 원한 건 조각들이었다며, 마치 우리의 정신이 복종하기 위해 만들어진 것 같았다고 말한다. 업로더 챕터 제목에 따르면 이 문양은 '스쿠올라 그란데 디 산마르코'에서 발견되었다.",
        links: ["temple-treasure"],
        sources: [...at(AC2_P30, [1761, 2221]), ...at(AC2_MS, [2893, 2912])]
      },
      {
        id: "ev-ac2-glyph19", year: 2012, month: 9, game: "ac2",
        title: "열아홉 번째 문양",
        brief: "열아홉 번째 문양 '네 번째 날'. 종말이 이미 있었던 일이라는 목소리와 함께, 태양을 담은 그림들을 고르는 퍼즐이 나온다.",
        summary: "열아홉 번째 [[glyphs|문양]]의 제목은 '네 번째 날'이다. \"끝. 종말. 마지막 날이 다가왔어. 이미 있었던 일이야. 하나였던 조각들이 맞춰져 가고 있어\"라는 [[subject-16|목소리]]가 나온다. '한때는 칭송 받았지만 지금은 무시되고 있다. 멀리서 지켜보고 있다'는 문장과 함께 '1500년 경. 마르스, 비너스, 그리고 아모르', '기원전 1310년 경. 죽음의 책' 같은 그림들 가운데 태양을 담은 것을 고른다. 이어 태양 사진에서 숨은 곳을 찾아 암호 69185를 얻는다. 업로더 챕터 제목에 따르면 이 문양은 '안티코 티아트로 로마노'에서 발견되었다.",
        links: [],
        sources: at(AC2_P31, [367, 520])
      },
      {
        id: "ev-ac2-glyph20", year: 2012, month: 9, game: "ac2",
        title: "스무 번째 문양",
        brief: "스무 번째 문양 '종의 기원'. 인류 진화의 연결고리를 감추려고 인공 뼈를 묻겠다는 [[abstergo|앱스테르고]] 문서가 열리고, [[subject-16|실험체 16]]은 [[lucy-stillman|루시]]에게 이제 떠날 준비가 됐다고 말한다.",
        summary: "스무 번째 [[glyphs|문양]]의 제목은 '종의 기원'이다. [[subject-16|목소리]]는 오직 소수만이 진실을 알고 있다며, 진실은 현상 속에도, 그림 속에도, 사람들의 얼굴과 문서에도 널려 있지만 우리는 우리가 만들어 낸 것조차 알아보지 못한다고 말한다. 둥근 그림을 맞추면 '그것은 숨겨졌고 변질되었다'는 문장이 완성되고, '눈을 뜨시오'라는 말과 함께 그림 속 물건을 찾는다. 지금까지 문양에서 얻은 숫자들과 '아무 것도 진실이 아니며, 모든 것이 허용된다'는 문구가 놓인 비밀번호 화면을 풀면 [[abstergo|앱스테르고]] 코퍼레이션 문서가 열린다. 1997년 1월 3일자 편지로, 원시인과 현대 인류 사이에 빠진 연결고리가 더 이상 안전하지 않으니 그들이 진실을 알게 해서는 안 되며, 이디오피아의 팀 화이트 원정지 근처에 인공 뼈를 묻어 진화 단계의 연결고리를 제공하겠다는 내용이다. 이어 해골 그림에서 [[temple-treasure|에덴의 조각]]처럼 보이는 구를 찾는다. 목소리는 끊임없이 이어지는 시간의 공전 속에서 자유로워질 수 있을지 모르겠다며, 목을 자르는 단두대와 가슴을 꿰뚫는 총알, 폐 속을 채우는 물, 흐르는 선홍색 피가 느껴진다고 한다. 이제 나가야 한다며, 달과 별이 보이고 정신은 이미 떠나갔다고 하고, \"[[lucy-stillman|루시]], 이제 더 기다리는 것은 의미가 없어. 난 떠날 준비가 됐어. 내가 칼을 드는걸 그녀가 보고 있거든\"이라고 말한다. 업로더 챕터 제목에 따르면 이 문양은 '토레 델 디아블로'에서 발견되었다.",
        links: [],
        sources: [...at(AC2_P31, [635, 890]), ...at(AC2_MS, [3081, 3105], [3122, 3175])]
      },
      {
        id: "ev-ac2-truth", year: 2012, month: 9, game: "ac2",
        title: "진실",
        brief: "스무 개의 문양을 모두 풀자 '진실' 영상이 열린다. 빛나는 문양이 새겨진 남녀가 빛나는 구를 들고 거대한 건물에서 달아나는 장면이다.",
        summary: "스무 개의 [[glyphs|문양]]을 모두 풀자 '진실' 영상이 열린다. 화면에는 '[[subject-16|실험체 16]] · 세션 12: [날짜 확인] 기원전'이라고 뜬다. 영상 속에서 벌거벗은 [[adam|한 남자]]와 [[eve|한 여자]]가 빛나는 문양이 새겨진 몸으로 거대한 건물 안을 달아나, 빛나는 공 모양의 물건을 들고 밖으로 빠져나간다. 건물 밖에는 하얀 미래 도시 같은 건물들과 설산이 펼쳐진다. 영상을 본 [[lucy-stillman|루시]]는 [[desmond|데스몬드]]의 세션이 끝나는 대로 영상을 보내 분석을 맡기겠다며, 실험체 16에게 물어볼 수만 있다면 모든 걸 설명해 줄 텐데라고 아쉬워한다. 영상 속 두 사람이 누구인지는 어쌔신 크리드 II 영상에서 밝혀지지 않았다.",
        links: ["temple-treasure", "rebecca-crane", "shaun-hastings"],
        sources: at(AC2_P31, [890, 956])
      },
      {
        id: "ev-ac2-hideout-raid", year: 2012, month: 9, game: "ac2",
        title: "은신처 습격",
        brief: "[[templars|템플 기사단]]이 은신처를 덮치자 [[lucy-stillman|루시]]는 일행에게 장비를 챙기게 한다. [[desmond|데스몬드]]는 [[ezio|에지오]]에게서 익힌 기술로 [[warren-vidic|비딕]]의 경비병들을 쓰러뜨리고, 일행은 화물차로 탈출한다.",
        summary: "[[animus|애니머스]]에서 나온 [[desmond|데스몬드]]에게 [[lucy-stillman|루시]]는 10분밖에 없다며, [[templars|템플 기사단]]이 곧 들이닥친다고 알린다. 루시는 [[shaun-hastings|션]]과 [[rebecca-crane|레베카]]에게 장비를 챙겨 화물차로 옮기게 하고, 데스몬드에게는 함께 기사단을 막자고 한다. 곧 [[warren-vidic|워렌 비딕]]이 경비병들을 이끌고 나타나, 이렇게 쉽게 끝날 줄 몰랐다며 데스몬드를 집으로 데려가겠다고 한다. 루시가 거절하자 비딕은 한 번 살려 줬는데 이렇게 은혜를 갚느냐고 하고, 루시는 자신을 살려 준 건 사람들의 인생을 망치며 실험을 계속하기 위해서였다고 맞선다. 비딕은 함께 실험을 하던 건 루시였고, 자신만큼 많은 피를 흘리게 한 것이 그녀의 두 손이라고 쏘아붙인다. 비딕은 두 사람을 산 채로 데려가라고 명령하지만, 데스몬드는 [[ezio|에지오]]에게서 익힌 기술로 경비병들을 모두 쓰러뜨린다. 비딕은 자네가 이겼지만 곧 자네도 끝날 거라고 말하고, 데스몬드와 루시는 화물차에 올라 빠져나간다. 루시는 워렌이 나중에 죗값을 치르게 될 거라고 말한다.",
        links: ["abstergo", "bleeding-effect"],
        sources: at(AC2_P33, [0, 250])
      },
      {
        id: "ev-ac2-second-disaster", year: 2012, month: 9, game: "ac2",
        title: "두 번째 재앙의 예고",
        brief: "화물차 안에서 [[lucy-stillman|루시]]는 지구의 자기장이 약해지고 있다며 템플 기사단보다 더 큰 위험이 있다고 하고, [[shaun-hastings|션]]은 [[minerva|미네르바]]가 두 번째 재앙을 암시했다고 본다. [[desmond|데스몬드]]는 다시 [[animus|애니머스]]에 들어간다.",
        summary: "화물차 안에서 [[lucy-stillman|루시]]는 북쪽의 별장에서 얼마 동안 안전하게 지내며 [[animus|애니머스]] 세션에서 얻은 자료부터 분석하겠다고 한다. [[rebecca-crane|레베카]]는 가는 길에도 애니머스를 쓸 수 있게 준비해 두었다고 한다. [[desmond|데스몬드]]가 [[vault|지하금고]] 속에 대체 뭐가 있느냐고 묻자, 루시는 데스몬드가 본 것이 자신이 염려하던 모든 것을 증명해 주었다며, 장기적으로 보면 [[templars|템플 기사단]]이 가장 무서운 상대가 아니라고 한다. 최근 지구의 자기장이 약해졌다는 연구가 있었고, 충분한 힘만 뒷받침된다면 지구 전체가 심하게 불안해질 수 있다는 것이다. [[shaun-hastings|션]]은 사이비 과학처럼 들리지만 최초 문명을 이룬 이들에게 분명 끔찍한 일이 벌어졌고, [[minerva|미네르바]]가 두 번째 재앙이 내려올 것을 암시한 듯하다고 말한다. 루시는 영상을 다시 확인해 보겠다며 데스몬드에게 계속 기억을 되살려 아직 찾지 못한 것을 찾아야 한다고 하고, 데스몬드는 \"그럼 시작해볼까\"라며 다시 애니머스에 들어간다.",
        links: [],
        sources: at(AC2_P33, [250, 335])
      },
      {
        id: "ev-acb-monteriggioni-modern", year: 2012, month: 9, game: "acb",
        title: "현대의 몬테리지오니",
        brief: "2012년 [[desmond|데스몬드]] 일행은 [[templars|템플 기사단]]을 피해 [[villa-auditore|아디토레 빌라]]에 숨는다. [[minerva|미네르바]]가 만졌던 [[ezio|에지오]]의 선악과를 찾아야 하지만, 에지오의 메모리가 꼬여 이후 기억으로 넘어가지 못한다.",
        summary: "[[animus|애니머스]]에서 나온 [[desmond|데스몬드]]는 [[rebecca-crane|레베카]]가 [[ezio|에지오]]의 P.O.E. 위치를 찾을 수 없다고 하는 것을 듣는다. P.O.E.가 뭐냐는 데스몬드에게 [[lucy-stillman|루시]]는 [[temple-treasure|에덴의 조각]]을 말한다고 설명한다. [[minerva|미네르바]]가 바티칸에서 말한 다른 신전들이 지구에 닥칠 재앙을 막을 열쇠이고, 그 신전을 찾으려면 미네르바가 '만졌을' 때 조금 바뀐 에지오의 선악과를 손에 넣어야 한다는 것이다. 일행이 도착한 곳은 [[villa-auditore|아디토레 빌라]]로, [[templars|템플 기사단]]이 국경을 감시하고 있어 이탈리아에 남은 마지막 은신처다. 레베카는 에지오가 1507년쯤 P.O.E.를 숨겼지만, 그 DNA 서열에 접속하면 에지오가 다른 것을 기억하는 것 같다고 한다. 데스몬드가 메모리 속의 메모리 같은 거냐고 묻자, [[shaun-hastings|션]]은 데스몬드도 [[abstergo|앱스테르고]]에서 비슷한 일을 겪지 않았느냐고 하고, 루시는 실험체 15도 비슷한 패턴을 보였지만 그녀는 임신 중이라 태아의 아버지와 어머니 양쪽 메모리가 경쟁했던 것이라고 말한다. 이후의 메모리로 넘어갈 수 없자, 루시는 [[altair|알타이어]] 때도 동기화가 향상되기 전까지 이후의 메모리에 접속할 수 없었다고 하고, 션은 에지오의 불안한 상태가 데스몬드에게 전이되어 메모리를 불안정하게 만드는 것일 수 있다고 본다. 레베카는 앱스테르고가 수십 년 전 휴대전화 기지국을 업그레이드해 그 전파로 지상의 모든 것을 확인할 수 있으니 곧 들킬 거라고 걱정한다.",
        links: ["monteriggioni"],
        sources: at(ACB_P3, [0, 125])
      },
      {
        id: "ev-acb-sanctuary-tunnels", year: 2012, month: 9, game: "acb",
        title: "성소로 가는 길",
        summary: "성소로 들어가는 문이 안쪽에서 철제 기둥으로 막혀 있자, [[desmond|데스몬드]]는 다른 길을 찾아 벽을 타고 올라가 [[lucy-stillman|루시]]와 함께 지하 통로로 들어간다. 도중에 데스몬드는 공격 직후의 [[ezio|에지오]]와 마을 사람들의 환영을 본다. 루시는 과거와 현재를 혼동하지 말고 현재에 집중하라고 하고, 벽에 상징을 그리게 되는 거냐는 데스몬드에게 [[subject-16|실험체 16]]은 죽었다며 그런 걸로 농담하지 말라고 한다. 둘은 서로 도와 오래된 통로의 장치와 다리를 지나 [[sanctuary|성소]]에 이른다.",
        links: ["bleeding-effect", "monteriggioni"],
        sources: at(ACB_P3, [125, 1080])
      },
      {
        id: "ev-acb-sanctuary-base", year: 2012, month: 9, game: "acb",
        title: "성소의 은신처",
        brief: "[[desmond|데스몬드]] 일행은 빌라 아래 [[sanctuary|성소]]에 [[animus|애니머스]]를 설치하고, 데스몬드는 [[monteriggioni|몬테리지오니]] 곳곳에서 전력을 끌어온다.",
        summary: "[[sanctuary|성소]]에 들어선 [[desmond|데스몬드]]는 [[ezio|에지오]]가 공격을 당하고 나서 이곳으로 돌아와야만 했던 이유를 궁금해한다. 데스몬드는 벽에서 에지오가 남긴 것으로 보이는 표식과 그 아래 1419, 1420, 1421이라는 숫자를 발견하고, 책장 문을 열어 션과 [[rebecca-crane|레베카]]를 들인다. 성소는 구조물에 피해가 없고 휴대전화 신호도 잡히지 않아, 일행은 이곳에 [[animus|애니머스]]를 설치한다. [[shaun-hastings|션]]은 승합차를 마을에 숨기고, 데스몬드는 [[monteriggioni|몬테리지오니]] 곳곳의 회로 상자를 찾아 빌라 아래 전선으로 전력을 끌어온다. 해가 뜰 무렵 준비가 끝난다.",
        links: ["lucy-stillman"],
        sources: at(ACB_P3, [1100, 1500])
      },
      {
        id: "ev-acb-animus-resume", year: 2012, month: 9, game: "acb",
        title: "다시 애니머스로",
        brief: "[[lucy-stillman|루시]]는 고위 암살자들이 [[templars|템플 기사단]]의 [[eye-abstergo-satellite|위성]] 발사 장소를 추적 중이라고 하고, [[shaun-hastings|션]]은 [[subject-16|실험체 16]]의 암호가 [[animus|애니머스]] 안의 좌표와 맞는다고 알린다.",
        summary: "[[desmond|데스몬드]]가 [[abstergo|앱스테르고]]와 관련해 할 일을 묻자, [[lucy-stillman|루시]]는 선악과를 찾는 대로 유럽에 있는 다른 팀과 연락할 텐데 이탈리아에는 자신들밖에 없다고 한다. 고위 암살자들은 [[templars|템플 기사단]]의 [[eye-abstergo-satellite|위성]] 발사에 대한 정보를 모으느라 바쁘고, 미국과 중국, 러시아의 시설 몇 군데로 가능성이 좁혀졌지만 아직 확실한 실마리는 없다. [[shaun-hastings|션]]은 벽의 숫자가 백년전쟁과 관련된 것 같다며, 1419년 교황 마르티노 5세가 [[florence|피렌체]]에 도착했고 1420년 [[rome|로마]]로 돌아갔으며 같은 해 브루넬레스키가 두오모를 짓기 시작했다고 짚지만 1421년은 더 조사해 봐야겠다고 한다. [[rebecca-crane|레베카]]는 [[animus|애니머스]]를 손보고 새 V.R. 훈련 프로그램을 설치했으며, 데스몬드의 무의식이 [[ezio|에지오]]의 이후 메모리를 거부하지 않게 하려면 게놈에 기록된 순서대로 메모리를 되살려야 한다고 설명한다. 션은 [[subject-16|실험체 16]]의 파일 끝에 있던 다섯 자리 암호들이 애니머스 안의 좌표와 완벽하게 들어맞는다며, 그곳을 데이터베이스에 눈 모양 아이콘으로 표시해 두었다고 알린다.",
        links: [],
        sources: at(ACB_P3, [1518, 1800])
      },
      {
        id: "ev-acb-cluster1", year: 2012, month: 9, monthTo: 10, game: "acb",
        title: "첫 번째 클러스터",
        brief: "[[pantheon|판테온]]에서 [[subject-16|실험체 16]]의 첫 번째 클러스터가 열린다. [[templars|템플 기사단]]이 신권 대신 더 교묘한 통제 방식을 찾았다는 내용과 '진실' 영상 조각이 나온다.",
        summary: "[[ezio|에지오]]가 [[pantheon|판테온]]에서 [[subject-16|실험체 16]]이 남긴 흔적을 찾자 '클러스터 1' 퍼즐이 열린다. 첫 화면에는 '오랜 시간, 그들은 일하지 않고 높은 곳에서 다스렸다'는 문장과 함께 명화들이 놓여 있고, 계급 분리가 드러난 그림들 가운데 [[templars|템플 기사단]]의 생활 방식을 나타내는 그림을 고른다. 이어 체스판 퍼즐에는 '눈살을 찌푸린 군주로부터 멀어지며, 백성은 두 발자국 전진한다'는 문장이 나온다. 퍼즐을 풀면 '그들이 점점 우리의 존재를 알아차리고 있다. 이제 귀족의 신권 개념으로는 통제를 유지하기가 어렵다. 보다 교묘한 새로운 시스템이 필요하다'는 글이 뜨고, '진실' 영상의 조각이 열린다. 클러스터 화면에서 나온 [[desmond|데스몬드]]에게 [[lucy-stillman|루시]]는 네트워크에서 이탈했었다며 어디 있었냐고 묻는다.",
        links: [],
        sources: at(ACB_P4, [1961, 2345])
      },
      {
        id: "ev-acb-cluster2", year: 2012, month: 9, monthTo: 10, game: "acb",
        title: "두 번째 클러스터",
        summary: "[[colosseum|콜로세움]]에서 열리는 두 번째 클러스터는 '개인은 자신의 이익만을 추구한다. 또한 많은 경우에 그러하듯, 이익을 추구함에 있어서도 보이지 않는 손에 이끌려 전혀 추구하지 않았던 결과를 마주하게 된다'는 문장으로 시작한다. 이어 둥근 사진 퍼즐을 맞추면 공장과 노동, 아이들, 군중을 담은 사진 위에 흩어진 문장들이 차례로 드러나고, 마지막에는 노동인구에 관한 체스판 퍼즐이 나온다. 퍼즐을 풀면 '진실' 영상의 조각이 열린다.",
        links: ["subject-16", "templars"],
        sources: at(ACB_P5, [664, 1334])
      },
      {
        id: "ev-acb-cluster3", year: 2012, month: 9, monthTo: 10, game: "acb",
        title: "세 번째 클러스터",
        brief: "세 번째 클러스터에서 1944년 [[abstergo|앱스테르고]] 인더스트리 연설문이 열린다. 창립주들이 조립 라인으로 자본가와 노동자를 모두 지배해 왔으며, 1937년 한 가지 목적으로 회사를 세웠다는 내용이다.",
        summary: "세나토리오 궁전에서 열리는 세 번째 클러스터는 1944년의 사진들과 지폐, 호텔 사진에서 좌표를 찾는 퍼즐이다. 올바른 좌표를 찾으면 [[abstergo|앱스테르고]] 인더스트리 문서가 열린다. 1944년 7월 22일 연설문으로, 래니 올즈와 헨리 포드라는 두 창립주가 조립 라인을 마련해 자본가와 노동자를 모두 지배해 왔고, 1910년 창립주가 계획을 세웠으며 그것을 실행하는 것이 자신들의 몫이라고 말한다. 사회주의자들은 중화하여 생산적인 사회 구성원으로 살아가게 해야 하며, H.와 S.가 동요와 공포심을 충분히 불러일으켰으니 이제 재빨리 선진국이 올바른 길을 가도록 해야 한다고 한다. H.와 S.는 1944년이라는 시기와 사회주의를 경계하는 내용으로 보아 각각 히틀러와 스탈린으로 추정되지만, 문서에는 머리글자만 나온다. 노동자에게 한 발자국 양보하는 것처럼 보이겠지만 록펠러의 10센트 전략을 생각해 보라며, 머지않아 모든 것을 차지할 거라고 말한다. 연설은 '1937년, 우리는 한 가지 목적을 가지고 이 회사, 이 사업체를 설립했습니다. 이것을 길러 열매 맺게 하는 것은 우리의 몫입니다'로 끝난다.",
        links: ["templars", "subject-16"],
        sources: at(ACB_P5, [1334, 1764])
      },
      {
        id: "ev-acb-underground", year: 2012, month: 9, game: "acb",
        title: "지하의 나날",
        brief: "지하 은신처 생활에 지친 일행이 말다툼을 벌이고, [[lucy-stillman|루시]]는 [[abstergo|앱스테르고]]를 막을 수 있는 건 자신들뿐이라며 다독인다. [[desmond|데스몬드]]는 밤의 [[monteriggioni|몬테리지오니]]로 나간다.",
        summary: "[[animus|애니머스]]에서 나온 [[desmond|데스몬드]]에게 [[lucy-stillman|루시]]는 놈들이 밖에서 찾는 동안 지하에 갇혀 있는 게 싫다며, [[warren-vidic|비딕]]은 포기하지 않을 거라고 걱정한다. [[rebecca-crane|레베카]]는 [[abstergo|앱스테르고]]가 아직 그들을 찾고 있어 밖에 나가지 않는 게 좋지만, 그러면 보급품이 떨어진다고 한다. [[shaun-hastings|션]]은 전화선이 없어 밖의 팀들과 연락하지 못하고 있으며, 레베카가 네트워크 연결을 시도하고 있다. 션은 앱스테르고가 신전에 대한 정보를 손에 넣으면 대재앙이 닥칠 수 있다며 밖의 암살자들을 걱정한다. 레베카는 자신도 한 번 애니머스에 들어가 봤는데, 조상이 프러시아 용병이라 총만 쏘다가 지루해 죽을 뻔했다고 말한다. 3주 동안 애니머스 속에서 지낸 데스몬드가 지쳐 말다툼이 벌어지자, 루시는 앱스테르고를 막을 수 있는 건 자신들뿐이니 함께 가야 한다고 다독인다. 레베카는 데스몬드에게 이어폰과 시계를 주며 새벽 전에 돌아오라고 하고, 데스몬드는 밤의 [[monteriggioni|몬테리지오니]]로 나간다.",
        links: [],
        sources: at(ACB_P6, [6, 315])
      },
      {
        id: "ev-acb-villa-plaque", year: 2012, month: 9, game: "acb",
        title: "빌라 아디토레의 안내판",
        brief: "밤의 [[monteriggioni|몬테리지오니]]에서 [[desmond|데스몬드]]는 [[villa-auditore|빌라 아디토레]]가 1500년 교황의 원정 때 파괴되었다는 안내판을 본다.",
        summary: "밤의 [[monteriggioni|몬테리지오니]]를 둘러보던 [[desmond|데스몬드]]는 [[villa-auditore|빌라 아디토레]] 앞의 'World Preservation Site' 안내판을 본다. 안내판에는 1290년에 지어진 빌라 아디토레가 토스카나 시골에서 가장 사랑받는 명소 중 하나로, 수백 년 동안 몬테리지오니를 지키는 핵심이자 위대한 건축 혁신의 원천이었으며, 1500년 교황 알렉산데르 6세의 군사 원정 중 파괴되었다고 적혀 있다. 데스몬드는 은신처로 돌아오고, [[shaun-hastings|션]]은 이제 할 일이 있다며 다시 [[animus|애니머스]]로 들어가게 한다.",
        links: ["rodrigo-borgia"],
        sources: at(ACB_P6, [370, 445])
      },
      {
        id: "ev-acb-cluster4", year: 2012, month: 9, monthTo: 10, game: "acb",
        title: "네 번째 클러스터",
        brief: "[[alviano-barracks|알비아노 막사]]의 네 번째 클러스터. 앨런 튜링의 기계 연구를 다룬 퍼즐과 1954년 [[abstergo|앱스테르고]] 통화 기록이 나온다.",
        summary: "[[alviano-barracks|알비아노 막사]]에서 열리는 네 번째 클러스터는 '이 지적인 일꾼들은 자기 조절이 되지 않는다'는 문장과 함께, 사람이 기계를 다루는 사진을 고르는 퍼즐로 시작한다. 이어 '연산 가능한 시퀀스라면 아무거나 연산할 수 있는 기계 한 대를 발명하는 것이 가능하다', '나는 강력한 두뇌를 개발하는 데는 관심이 없다. 내가 추구하는 것은 보통 두뇌일 뿐이다'라는 문장이 나오고, 앨런 튜링이 노동자의 열악한 삶을 해결하고자 한다는 체스 퍼즐이 이어진다. 마지막에는 1954년 6월 [[abstergo|앱스테르고]] 통화 기록이 재생된다. 클러스터는 '격리 지역'으로 지정되었다가 해제되고, '진실' 영상의 조각이 열린다.",
        links: ["subject-16", "templars"],
        sources: at(ACB_P8, [1691, 2072])
      },
      {
        id: "ev-acb-cluster5", year: 2012, month: 9, monthTo: 10, game: "acb",
        title: "다섯 번째 클러스터",
        brief: "다섯 번째 클러스터에서 칠레의 아옌데와 피노체트를 다룬 '남아메리카' 문서가 열린다. [[templars|템플 기사단]]의 회사가 남아메리카 정권들을 움직여 권력을 유지하려 했다는 내용이다.",
        summary: "아벤티노 언덕에서 열리는 다섯 번째 클러스터는 '스캔 중... 난 누구지? 난 누구지? 모르겠어'라는 [[subject-16|목소리]]로 시작한다. 이어 '소량의 전기로 인해 정부가 몰락한다'는 문장과 함께 칠레의 시위와 살바도르 아옌데의 사진들이 나오고, 사진 속에서 '1964년 칠레. 국민은 1973년까지 그의 이름에 환호했다', '살바도르 아옌데는 칠레의 기업들이 국민 소유이기를 바랐다', 아우구스토 피노체트의 말이라는 '자연을 보면 기본적인 질서와 계급이 필요함을 알 수 있다', '이 문제는 칠레 유권자들끼리 알아서 결정하기에는 너무나 중요한 문제이다' 같은 문장이 드러난다. 올바른 좌표를 찾으면 'RESTRICTED HANDLING / CLASSIFIED MESSAGE'라고 찍힌 '남아메리카' 문서가 열린다. 문서는 회사가 틀림없이 성공하려면 회사 요원들이 나라와 나라를 자유롭게 오가며 각 나라 안에서 권력을 유지할 수 있어야 한다고 한다. 아르헨티나에서는 자본가들에게 훈타가 권력을 유지하도록 도와주면 기업의 빚을 모두 아르헨티나 국민에게 떠넘겨 주겠다고 하고, 노동조합도 해체해야 한다고 한다. 칠레에서는 작년 F의 방문으로 진전이 있었으니 모든 공공기업을 민간에 싸게 팔고 빵을 비롯한 주식의 가격을 올려 국민이 가난에 지쳐 저항할 힘도 없게 만들어야 하며, 계획의 증거가 남으면 미국 정부가 한 짓으로 꾸며 회사의 개입이 드러나지 않게 하라고 한다. 이와 비슷한 성공적인 시장 개방의 예로 1953년의 이란 해방과 1954년의 과테말라 해방을 참고하라는 말과 서명으로 끝난다. 이어 '격리 지역'으로 지정된 화면에서 임금에 관한 문장이 조각조각 나타난 뒤 격리가 해제되고, '진실' 영상의 조각이 열린다.",
        links: ["abstergo", "templars"],
        sources: at(ACB_P10, [275, 931])
      },
      {
        id: "ev-acb-hideout-emails", year: 2012, month: 9, game: "acb",
        title: "은신처의 이메일",
        brief: "은신처 메일에서 [[rebecca-crane|레베카]]는 [[desmond|데스몬드]]가 잠결에 소리를 지른다고 걱정하고, [[lucy-stillman|루시]]는 어쩔 수 없다고 답한다. 사라진 요구르트를 두고 [[shaun-hastings|션]]과 레베카가 티격태격한다.",
        summary: "[[desmond|데스몬드]]는 잠시 [[animus|애니머스]]에서 나와 헤파이스토스 이메일 네트워크로 동료들의 메일을 읽는다. '학자'는 데스몬드에게 'GuyFawkes23', 'Snowmass84', 'Juno57'이라는 이름과 함께 계속 연락하라는 메일을 보냈다. [[rebecca-crane|레베카]]는 [[lucy-stillman|루시]]에게 데스몬드가 자는 도중에 꽤 크게 소리를 지르며 점점 심해지고 있다고 알리고, 루시는 자신도 들었지만 목표가 곧 다가오는 이상 어떻게 할 방법이 없으며 끔찍하다는 것도 알지만 어쩔 수 없는 일이라고 답한다. 루시가 미니 냉장고의 요구르트 2개가 사라졌다고 하자, 레베카는 [[shaun-hastings|션]]이 둘 다 먹었다고 하고, 션은 근거 없는 누명이라며 레베카가 [[templars|템플 기사단]]이라고 받아친다. 루시는 다음 주 청소를 모두 션에게 맡긴다. 레베카가 잃어버린 작은 검은색 MP3 플레이어는 션이 찾았다고 한다. 데스몬드는 다시 애니머스로 들어간다.",
        links: [],
        sources: at(ACB_P11, [0, 224])
      },
      {
        id: "ev-acb-abstergo-assault", year: 2012, month: 9, game: "acb",
        title: "앱스테르고의 공격 준비",
        brief: "[[lucy-stillman|루시]]는 [[warren-vidic|비딕]]이 [[animus|애니머스]] 데이터로 [[abstergo|앱스테르고]] 요원들을 훈련시키며 전면 공격을 준비하는 것 같다고 하고, [[shaun-hastings|션]]은 [[machiavelli|마키아벨리]]의 암호가 일회용 패드 방식이라고 설명한다.",
        summary: "애니머스에서 나온 [[desmond|데스몬드]]가 바깥 소식을 묻자, [[lucy-stillman|루시]]는 [[rebecca-crane|레베카]]가 전화선을 끌어왔다며 [[templars|템플 기사단]]이 아직 국경을 지키고 있고 [[warren-vidic|비딕]]도 바쁜 모양이라고 한다. 보이는 대로라면 비딕은 [[animus|애니머스]] 데이터로 [[abstergo|앱스테르고]] 요원들을 훈련시키고 있으며, 이는 앱스테르고가 전면적인 공격을 준비하고 있다는 뜻이다. 데스몬드가 앱스테르고 애니머스 시설에서는 자신이 유일한 암살자가 아니었느냐며 데이터를 어떻게 입수하느냐고 묻자, 루시는 예전 비밀번호 중에 아직 먹히는 것이 있지만 네트워크 깊이 들어가지는 못한다고 답한다. [[shaun-hastings|션]]은 [[machiavelli|마키아벨리]]가 [[ezio|에지오]]에게 넘겨준 암호는 고유한 일회용 보안키가 있는 일회용 패드 방식이라 비밀번호 없이는 해독할 수 없다고 설명한다. 독립선언문의 단어들에서 첫 글자만 따서 문서를 암호화하면 독립선언문 없이는 해독할 수 없는 것과 같다는 것이다. 레베카는 암살자들이 처음 접촉해 왔을 때 전자공학 전문가를 만나고 있었다고 하고, 이탈리아어는 가끔씩만 오류가 생기지만 독일어나 프랑스어는 조심해야 할 만큼 번역 소프트웨어에 아직 버그가 많다고 한다. 데스몬드는 다시 애니머스로 들어간다.",
        links: [],
        sources: at(ACB_P14, [8, 190], [250, 275])
      },
      {
        id: "ev-acb-cluster6", year: 2012, month: 9, monthTo: 10, game: "acb",
        title: "여섯 번째 클러스터",
        brief: "여섯 번째 클러스터에서는 옐친에게 보낸 편지가 열린다. [[templars|템플 기사단]]이 고르바초프를 몰아내고 러시아 민영화를 서두르도록 반란과 진압을 이용하라는 내용이다.",
        summary: "[[castel-sant-angelo|산탄젤로 성]]에서 열리는 여섯 번째 클러스터는 '입력 자료 90%가 사라졌습니다. 출력 혼란. 폐쇄. 폐쇄. 폐쇄 불가능. 함정에 빠졌습니다'라는 [[subject-16|목소리]]로 시작한다. 이어 '철의 장막이 걷히면서 요인들은 러시아와 손을 잡았다. 그러나 가장 영향력이 큰 동료는 세상의 이목 밖에 있었다'는 문장과 함께 페레스트로이카 우표, 정상 회담, 옐친의 사진들이 나온다. 올바른 좌표를 찾으면 '10 DOWNING STREET' 문장이 찍힌 편지가 열린다. 편지는 옐친에게 고르바초프가 자신들의 이익을 최우선으로 생각하지 않고 민영화를 너무 느리게 진행한다며, 회사의 수석 고문들과 금전 관계를 유지하는 보수파 사회주의자들이 고르바초프가 자리를 비운 동안 반란을 일으킬 테니 의회를 장악하려는 음모를 미디어 앞에서 진압하면 권력의 저울이 옐친 쪽으로 기울 거라고 제안한다. 이어 1992년 [[abstergo|앱스테르고]] 통화 기록이 재생되고, '격리 지역'이 해제된 뒤 '진실' 영상의 조각이 열린다.",
        links: ["templars"],
        sources: at(ACB_P15, [202, 1064])
      },
      {
        id: "ev-acb-lucy-night", year: 2012, month: 9, game: "acb",
        title: "루시와의 밤 산책",
        brief: "[[rebecca-crane|레베카]]는 은신처의 [[animus|애니머스]]를 [[lucy-stillman|루시]]가 보내 준 회로로 만들었다고 알려 준다. 밤에 루시는 [[temple-treasure|에덴의 조각]]을 찾느라 10년을 보냈다며 지친 마음을 털어놓고, [[desmond|데스몬드]]가 그녀를 격려한다.",
        summary: "[[animus|애니머스]]에서 나온 [[desmond|데스몬드]]에게 [[rebecca-crane|레베카]]는 지금은 전력이 괜찮지만 전선이 석기시대 유물 같다고 하고, 애니머스 복제품은 [[lucy-stillman|루시]]가 [[abstergo|앱스테르고]]에서 보내 준 논리회로로 만들었다고 알려 준다. [[shaun-hastings|션]]은 [[caterina|카테리나 스포르차]]가 [[florence|피렌체]]로 돌아가 자기 땅을 돌려 달라고 청원했지만 실패했고, 그 뒤 폐렴으로 죽었다고 한다. 데스몬드가 고대 암살자들의 모임 장소 같은 것이 있다는 얘기를 들었다고 하자, 션은 그런 곳이 있긴 한 모양이지만 자신도 가 본 적이 없다고 하고, 루시는 선악과를 손에 넣으면 그곳을 보게 될 거라고 한다. 밤에 데스몬드는 은신처 밖에서 루시를 만난다. 루시는 바깥세상과 완전히 단절된 느낌이라며 [[temple-treasure|에덴의 조각]]을 찾아 헤매느라 인생의 거의 10년이 날아갔다고 털어놓고, 끝이 나기는 할지 모르겠다며 영원히 이렇게 살 수는 없다고 한다. 데스몬드는 마침내 [[templars|템플 기사단]]을 막았을 때 어떤 기분일지 생각해 보라며, 자신이 아는 루시는 자신을 여기로 데려와 세상을 보는 법을 가르쳐 줬고 절대 포기하지 않을 거라고 격려한다. 루시는 자신이 데스몬드를 제법 잘 훈련시킨 것 같다며 웃는다. 데스몬드는 [[monteriggioni|몬테리지오니]]를 둘러본 뒤 다시 애니머스로 들어간다.",
        links: [],
        sources: at(ACB_P20, [6, 105], [130, 200], [215, 272])
      },
      {
        id: "ev-acb-william-emails", year: 2012, month: 10, game: "acb",
        title: "윌리엄 M.의 이메일",
        brief: "메일에서 [[shaun-hastings|션]]은 세계 각지 [[assassins|암살단]] 팀들의 소식을 전한다. '[[william-m|윌리엄 M.]]'은 [[lucy-stillman|루시]]에게 [[desmond|데스몬드]]를 지켜보라며 정 때문에 목표가 흔들리지 않게 하라고 하고, [[minerva|미네르바]]가 말한 신전이 종말을 막을 유일한 방법일지 모른다고 쓴다.",
        summary: "[[desmond|데스몬드]]는 잠시 [[animus|애니머스]]에서 나와 헤파이스토스 이메일 네트워크로 동료들의 메일을 읽는다. [[shaun-hastings|션]]은 세계 각지에 남은 동료들의 소식을 전한다. 모스크바 팀은 안전하며 다른 [[temple-treasure|에덴의 조각]]에 대한 단서를 쫓고 있고, 상파울루 팀은 안전가옥을 또 옮겨야 했으며 팀 안에서 정보가 새는 낌새가 있어 본부가 조사 중이고, 오사카 팀은 계획대로 잠수를 타고 있어 72시간 뒤 본부와 접촉하기로 했다. [[rebecca-crane|레베카]]는 하얀색의 평범한 승합차가 건너편에 이틀째 서 있다가 사라졌다며 주위를 잘 살피라고 알린다. [[william-m|윌리엄 M.]]이라는 인물은 [[lucy-stillman|루시]]에게, 그녀의 마지막 이메일 때문에 걱정된다며 데스몬드를 계속 지켜보다가 문제가 될 만한 것을 보면 보고하라고 하고, 돌아오면 데스몬드를 다시 테스트하겠다고 한다. 션에게도 팀의 위치와 활동에 대한 업데이트를 보내며, 루시가 선악과를 손에 넣으면 모두 이곳으로 돌아오게 된다고 했다고 전한다. 그는 아직 다른 사람과 공유하지 않았다며, 덴버 팀의 위치가 확인되지 않아 또다시 팀 하나를 잃은 것 같고 본부에서 조사하고 있다고 덧붙인다. 이후 윌리엄은 루시가 두고 간 테이프를 분석해 보니 데스몬드의 진행 상황이 아주 좋다며, 두 사람이 친해진 건 알겠지만 정 때문에 목표가 위태로워지지 않게 조심하라고 하고, [[minerva|미네르바]]가 마지막 테이프에서 말한 신전이 종말의 도래를 막는 유일한 방법일지도 모른다고 쓴다. 레베카는 루시에게 점점 더 힘들어진다며 가족이 그립다고 털어놓고, 루시는 자신도 가끔 같은 기분이 들지만 바로 그렇기 때문에 레베카가 선택된 것이라며 다독인다. 션은 마을에서 이탈리아 남자 동료와 시비가 붙어 당분간 마을에 갈 수 없게 되었다고 루시에게 알리고, 일요일에 자신도 애니머스에 들어가 스칸디나비아인 후손이라는 게 정말인지 확인해 보고 싶다고 한다.",
        links: [],
        sources: [...at(ACB_P23, [8, 420]), ...at(ACB_MS, [4328, 4352])]
      },
      {
        id: "ev-acb-cluster7-9", year: 2012, month: 9, monthTo: 10, game: "acb",
        title: "일곱~아홉 번째 클러스터",
        brief: "일곱~아홉 번째 클러스터에서는 [[abstergo|앱스테르고]]가 돈, 케이블 방송, 오락 등으로 사람들을 통제하고 이를 파헤치던 사람들의 입을 막은 기록들이 이어진다.",
        summary: "[[rosa-in-fiore|피어나는 장미]]의 일곱 번째 클러스터는 '자본가들은 우리가 돈을 벌려고 이 회사들을 운영한다고 생각하지. 멍청한 놈들'이라는 대화와, '30. 476. 1337. 1431. 1520. 1776. 1861. 1914. 1929. 1939. 1945. 1950. 1955. 1962. 1990. 1994. 1995. 2001'이라는 숫자를 읊다가 '감정 중추 활성화. 이제 알겠어'라는 [[subject-16|목소리]]로 이어진다. 암호를 풀면 2000년 12월 미국 연방 대법원의 편지가 열리고, '격리 지역'에서는 '자본주의자들은 우리가 시키는 일은 뭐든지 할 거다. 그들이 숭배하는 돈을 우리가 찍어내고 있으니까'라는 목소리가 나온다. 카스트라 프레토리아의 여덟 번째 클러스터에서는 [[abstergo|앱스테르고]]의 1985년 9월 연구부 편지가 열리고, '무한한 방. 미지의 차원. 난 혼자다… 난 무섭다', '누구 없나요?'라는 목소리가 이어진다. 이어 '앱스테르고 통화 기록 2011년 4월'이라는 컴스태틱 케이블 회사 고객 지원실의 통화 기록이 재생된다. 제임슨이라는 고객이 채널 사이에 자신과 아들의 이름, 좋아하는 것, 신용카드 구매와 대출, 이동 내역, 생체 인식 패턴과 'EEG 무선', 'ARAS' 같은 말이 나오는 화면이 보인다며 케이블이 가족의 몸에 영향을 주도록 프로그램된 것 같다고 하자, 전화를 넘겨받은 남자는 기술자가 가고 있다고 한다. 제임슨이 뭔가 안 좋은 일이 일어나는 것 같다고 하는 사이 아들이 이상한 사람이 문을 부술 것 같다고 하고, 남자는 '좋은 하루 되시기 바랍니다, 제임슨 씨'라고 한다. 클러스터 끝에서는 '온라인 게임이 사람들이 현실에서 눈을 돌리게 잡아두고 있지만, 가상 세계가 지나치게 이상적이지 않도록 주의해야 한다'는 목소리가 나온다. 클라우디아 수로의 아홉 번째 클러스터에서는 '네가 있다는 걸 알고 있어. 집에 가고 싶어… 이 어둠 속에 날 두고 가지 마'라는 목소리와 함께, '앱스테르고 현장 기록 2004년 11월'이라는 게리라는 남자의 차 안 통화 기록이 재생된다. 게리는 새 책에서 CIA를 다루다가 빌더버그는 눈속임일 뿐이라며 '앱스테르고'라는 이름을 기억하라고 한다. 앱스테르고는 어디에도 등록되지 않은 배후의 기업이지만 직원들이 코카콜라, 크라프트, 제약 업계, 디트로이트, 월스트리트의 주식을 보유하고 있어 어느 정도 규모가 있는 회사는 모두 앱스테르고와 연관되어 있으며 정계에도 진출해 있다는 것이다. 게리가 책을 내면 모두가 알게 될 거라고 하자 '차량 감시 시스템이 종료되었습니다'라는 소리가 나고, 한 남자가 'D'에게 본부에 보안 문제를 담당할 사람이 필요하다고 전해 달라고 한다. 마지막 '격리 지역'에서는 '일꾼들은 바다와 같아서 거칠고 예측할 수 없지. 그래서 우린 벽을 쌓았지', 탄산음료가 가득한 선반, 사탕 상자, 잡지, 토크쇼, 알약이 21세기의 벽이라는 대화가 나온다.",
        links: ["templars"],
        sources: at(ACB_P32, [71, 2391])
      },
      {
        id: "ev-acb-cluster10", year: 2012, month: 9, monthTo: 10, game: "acb",
        title: "열 번째 클러스터",
        brief: "열 번째 클러스터에서는 인류가 아직 진화하고 있다는 [[abstergo|앱스테르고]] 보고서와 후계자에게 남긴 녹음이 열린다. 마지막에 [[subject-16|실험체 16]]의 목소리가 [[desmond|데스몬드]]에게 곧 자신의 목적이 드러날 것이라고 한다.",
        summary: "산타 마리아 데이 미라콜리와 산타 마리아 디 몬테산트의 열 번째 클러스터는 '어디 있었니? 보고 싶었어'라는 [[subject-16|목소리]]로 시작한다. 이어 '추론 센터 활성화. 알겠다. 내가 뭘 해야 하는지 알겠다… 장기 메모리 센터 활성화. 안 돼. 안 돼. 이걸 꺼내 줘. 날 죽여!'라는 목소리가 나온다. 시위 사진들과 함께 '이건 유전학이야. 그자들이 지금 그 자리에 있는 건 타고났기 때문이야. 우린 단지 그들이 그 사실을 인정하도록 거들 뿐이지'라는 목소리가 나오고, 암호를 풀면 [[abstergo|앱스테르고]] 인더스트리의 '3개월-18세 아동과 19세-30세 성인에게서 발견된 비정상적 두뇌 활동' 보고서 초고가 열린다. 보고서는 엔터테인먼트 매출이 감소하고 항의가 빗발치며 경제가 동요하고 있어 앱스테르고 통제 방법의 효율성이 떨어진 원인을 파악하기로 했다며, 과거에는 앱스테르고의 신호 패턴으로 유도된 특징적인 ARAS 패턴을 확인할 수 있었지만 이번에는 실험체의 80%에서 대뇌피질 활동이 증가했다고 한다. 이 증가는 다윈의 진화론적 모델과 맞지 않으며, 에덴에서 실시되어 호모사피엔스의 진화를 이루어 낸 작용이 아직도 진행되고 있어 인류가 진화하고 있다고 결론짓는다. 이어 '앱스테르고 일급 비밀 2012년 1월'이라는, 앱스테르고를 물려받을 사람에게 남긴 녹음이 재생된다. 녹음 속 남자는 자신이 세상을 떠나면서 인류의 희망인 앱스테르고를 넘긴다며, 주위의 고문들을 믿지 말라고 한다. 자신들은 자본주의를 만들었지만 자본주의자가 아니며 그 목적은 고귀하다고 하고, 자신들이 없었다면 사람들은 짐승에 불과하고 자격 없는 주인에게 예속된 노예였을 것이라고 한다. 곧 사람들이 경제학자와 엔터테인먼트에 면역이 되어 자유 시장이 죽으면 자신들에게 등을 돌릴 테니 지체하지 말라고 하며, 사람들에게 두려움과 저속한 욕망, 민주주의로부터의 자유를 주겠다고 한다. 마지막으로 '정지시켰다. 그걸 정지시킬 수는 있지만, 없어지지는 않는다. 시간이 거의 다 됐다, [[desmond|데스몬드 마일즈]]. 난 길을 여는 방법을 알고 있다. 머지않아 내 진짜 목적이 드러날 것이다. 머지않아 난 혼자가 아니게 될 것이다'라는 목소리가 나오고, '격리 지역'이 해제된다.",
        links: ["templars"],
        sources: at(ACB_P33, [70, 1498])
      },
      {
        id: "ev-acb-sixteen-ai", year: 2012, month: 9, monthTo: 10, game: "acb",
        title: "실험체 16과의 만남",
        brief: "클러스터를 모두 푼 [[desmond|데스몬드]]는 가상 공간에서 [[subject-16|실험체 16]]을 만난다. 그는 데스몬드를 실험체 17이라 부르며 '에덴에 있어. [[eve|이브]]를 찾아'라는 말을 남기고 사라진다.",
        summary: "클러스터를 모두 푼 [[desmond|데스몬드]]가 여긴 아무것도 없다고 하자, [[rebecca-crane|레베카]]는 엄청난 양의 데이터가 보인다며 이상해한다. [[lucy-stillman|루시]]가 '기적은 실행의 힘이다'라는 게 무슨 뜻이냐고 묻고, [[shaun-hastings|션]]은 허무주의에 대한 단상 같은 거냐고 한다. 데스몬드가 우리를 갖고 장난치는 거라고 하자, 레베카는 이건 동영상이 아니라며 준비되면 직접 눌러 보라고 한다. 데스몬드는 하얀 가상 공간을 지나 '하부 시스템 컴파일 중. 하부 조직. 힘줄. 심장'이라는 목소리와 함께 나타난 [[subject-16|실험체 16]]을 만난다. 실험체 16은 데스몬드를 실험체 17이라고 부르고, 당신은 죽었다는 데스몬드에게 시간이 없다며 생각하는 것보다 더 늦었고 그들을 구하기엔 너무 늦었다고 한다. 그녀는 당신이 생각하는 그런 여자가 아니며, 당신이 되고 싶어 하는 것, 소중히 여기는 모든 것은 이미 사라져 버렸다고 하고, '에덴. 그녀는… 에덴에 있어. [[eve|이브]]를 찾아. 열쇠. 그녀의 DNA…'라고 말한다. 자세히 말해 달라는 데스몬드에게 실험체 16은 '태양… 네 아들… 너무 약해… 기력을 보충해야 해'라며, 끝까지 함께할 것이니 어둠 속에서 자신을 찾으라고 하고 사라진다.",
        links: ["animus"],
        sources: at(ACB_P33, [1498, 2098])
      },
      {
        id: "ev-acb-password-72", year: 2012, month: 10, game: "acb",
        title: "암호 72",
        brief: "[[desmond|데스몬드]]는 선악과가 [[colosseum|콜로세움]]에 있음을 알아낸다. 성소 벽의 숫자 1419, 1420, 1421을 두고 [[shaun-hastings|션]]은 문의 암호가 하나님의 72가지 이름, 곧 '72'라고 깨닫는다.",
        summary: "[[ezio|에지오]]와 완전히 동기화한 [[desmond|데스몬드]]는 선악과가 [[colosseum|콜로세움]]에 있다는 것을 알아낸다. [[rebecca-crane|레베카]]는 그 문에 손잡이가 없었다며 분석해 보니 음성으로 열리게 되어 있다고 하지만, 그때 전기가 끊겨 에지오의 메모리를 스캔해 암호를 찾을 수 없게 된다. 데스몬드는 [[sanctuary|성소]] 벽의 문양을 가리키고, 레베카는 그것이 [[vault|지하금고]] 문에 있는 문양과 같다고 한다. 데스몬드가 1419, 1420, 1421이 날짜가 아니라면 어떨까 하자, [[shaun-hastings|션]]은 그것이 '거룩한 네 글자', 곧 하나님의 72가지 이름이라고 깨닫는다. 모세 5경의 세 개의 절에 모두 기록되어 있고, 정삼각형 안에 하나님의 이름에 든 네 개의 히브리 문자를 배열하면 그 값의 합도 72가 되며, 콜로세움 건설도 72년에 시작되었다는 것이다. [[lucy-stillman|루시]]는 션에게 승합차를 몰고 오라고 한다.",
        links: ["temple-treasure"],
        sources: at(ACB_P30, [0, 170])
      },
      {
        id: "ev-acb-lucy-stabbed", year: 2012, month: 10, day: 10, game: "acb",
        title: "콜로세움 아래의 신전",
        brief: "2012년 10월 10일 [[colosseum|콜로세움]] 아래 신전에서 [[desmond|데스몬드]]가 선악과를 집어 들자 몸이 멋대로 움직이고, 목소리의 뜻대로 숨겨진 칼로 [[lucy-stillman|루시]]를 찌른다. 이 목소리는 나중에 [[juno|주노]]로 밝혀진다.",
        summary: "[[desmond|데스몬드]]는 홀로 [[colosseum|콜로세움]]의 지하로 들어가고, 나머지 일행은 다른 입구를 찾으러 간다. 무전으로 [[lucy-stillman|루시]]는 오늘이 10월 10일이라며 [[templars|템플 기사단]] 위성 발사까지 72일이 남았다고 하고, 데스몬드는 누군가 자신들이 문의 암호를 제대로 알아내기를 바라는 것이라고 한다. 지하를 지나던 데스몬드 앞에 [[juno|빛나는 여인]]의 모습이 나타나 '우리는 이곳을 우리 종말의 종착지로 정하노라'라고 말하지만, 그 목소리는 데스몬드에게만 들린다. 데스몬드는 [[santa-maria-aracoeli|아라코엘리의 산타 마리아 교회]]에서 일행과 다시 만나고, 교회 안의 장치를 작동시켜 나타난 승강장을 타고 지하의 신전 입구에 이른다. 데스몬드가 '칠십이'라고 말하자 문이 열린다. 신전 안을 지나는 동안 여인의 목소리는 너희가 우리의 도구를 부수거나 서로 싸우는 데 썼다며, 자신들은 피를 통해 육감을 전하려 했지만 실패했고 너희를 그대로 두었어야 했다고 하고, 데스몬드가 이곳에 와서 그것을 작동시킬 것이며 너무 늦어 버린 뒤에야 알게 될 거라고 한다. 신전 가운데의 [[temple-treasure|선악과]]를 집어 들자 여러 문양이 떠오르고, [[shaun-hastings|션]]은 그중 하나가 자유를 상징하는 프리지아 모자라고 알아본다. 그 순간 데스몬드는 몸을 움직일 수 없게 되고, 목소리는 그의 DNA가 선악과와 교감해 선악과를 작동시켰다며 깨어남의 순간 72일 전이라고, 그와 함께 문을 지날 사람이 있지만 그녀는 자신들의 눈에 보이지 않으며 십자가가 지평선에 어둠을 드리운다고 한다. 데스몬드는 저항하지만 목소리의 뜻대로 숨겨진 칼로 루시를 찌르고, 목소리는 길은 모두 펼쳐져 있으니 그녀만 찾으면 된다며 육감을 일깨워 홀로 가라고 한다. 쓰러진 데스몬드는 누군가 그가 쇼크 상태에 빠졌으니 다시 기계에 넣어야 한다고 하는 말을 듣는다. 어쌔신 크리드: 레벨레이션에서 데스몬드는 이 목소리의 주인을 [[juno|주노]]라고 부르며, 그녀가 자신을 조종했다고 말한다.",
        links: ["eye-abstergo-satellite", "rebecca-crane", "animus"],
        sources: [...at(ACB_P30, [180, 1725]), ...at(ACR_P1, [552, 568])]
      },
      {
        id: "ev-acb-coma-1506", year: 2012, month: 10, game: "acb",
        title: "1506년의 기억",
        brief: "[[william-m|윌리엄]]이 [[ezio|에지오]]의 1506년 기억을 끝까지 보게 하는 사이 [[desmond|데스몬드]]의 심박수가 오르고, 기억이 끝났을 때 데스몬드는 코마 상태에 빠진다.",
        summary: "[[william-m|누군가]] [[ezio|에지오]]가 무언가를 기억해 내려는 것 같다며 1506년의 일인 것 같다고 한다. 다른 사람이 [[desmond|데스몬드]]의 심박수가 올라가고 있다며 진정제를 투여하려 하자, 상대는 잃어버린 데이터가 거기 있을 것이고 [[temple-treasure|에덴의 조각]]은 그것이 손에 들어오기 전까지 쓸모없다며 계속하라고 한다. 진정제를 투여하려던 사람은 '알겠습니다, 윌리엄'이라고 답한다. 이어 데스몬드는 '복원된 시퀀스'로 에지오의 1506년 기억을 되살린다. 기억이 끝나자 한 사람이 이제 필요한 정보를 얻었으니 데스몬드에게 진정제를 투여해도 된다고 하고, 다른 사람은 너무 늦었다며 이미 손상을 입어 데스몬드가 일종의 코마 상태에 빠진 것 같다고 한다.",
        links: ["animus"],
        sources: [...at(ACB_P35, [18, 60]), ...at(ACB_P36, [2945, 2962])]
      },
      {
        id: "ev-acr-animus-island", year: 2012, month: 10, game: "acr",
        title: "애니머스 섬의 실험체 16",
        brief: "코마에 빠진 [[desmond|데스몬드]]는 [[animus|애니머스]] 섬에서 [[subject-16|실험체 16]]을 만나 동기 결합을 찾아야 깨어날 수 있다는 걸 알게 된다. [[lucy-stillman|루시]]의 죽음을 들은 데스몬드는 [[juno|주노]]가 자신을 조종했다고 외친다.",
        summary: "어쌔신 크리드: 레벨레이션의 현대 파트다. [[rebecca-crane|레베카]]는 코마에 빠진 [[desmond|데스몬드]]를 이 상태로 유지할 수 있는 것은 며칠, 기껏해야 일주일 정도라고 하고, 함께 있는 [[william-m|윌리엄]]은 미리 전화해 잘 진행되고 있다고 알리라고 한다. 레베카는 대량의 메모리를 확보하려고 애니머스 모니터링 시스템을 강제 종료했지만 여전히 위험하며, [[animus|애니머스]]는 기억을 재구성하는 장치이지 전체 인식 과정을 시뮬레이션하는 장치가 아니라고 걱정한다. 윌리엄은 격벽이 멀쩡하고 애니머스가 안정되어 있으며 신호도 좋다며, 애니머스는 자기 일을 하고 나머지는 데스몬드가 할 것이라고 한다. 애니머스 속 섬에서 깨어난 데스몬드는 [[subject-16|실험체 16]]을 만난다. 실험체 16은 이곳이 애니머스의 내부, 원래의 테스트 프로그램이라 기억은 없고 물리법칙과 날씨 시뮬레이션만 있다고 설명한다. 그는 지금 애니머스가 데스몬드의 모든 조상을 하나로 뭉쳐 보호하고 있지만 동기 결합을 찾지 못하면 모든 인격이 뿔뿔이 흩어질 것이라고 한다. 동기 결합이란 저장된 데이터에서 완료되지 않은 기억을 찾아 조상이 더 보여 줄 것이 없을 때까지 마무리하는 것으로, 그것을 찾으면 애니머스가 [[ezio|에지오]]와 [[altair|알타이어]]로부터 데스몬드의 파편을 분리해 몸으로 돌려보내 준다는 것이다. 자신도 그랬지만 몸은 벌레들의 먹이가 되어 여기에 남아 있다는 실험체 16은, 서두르면 [[lucy-stillman|루시]]의 장례식에 시간을 맞출 수 있을 거라고 한다. 루시의 죽음을 몰랐던 데스몬드는 무너지며 '내가 그런 게 아니야. 그 목소리! 주노! 그녀가 날 조종했어!'라고 외치고, '내가 무슨 짓을 한 거야?'라고 자책한다. 데스몬드는 [[juno|주노]]가 자신을 조종해 루시를 찌르게 했다고 말한다.",
        links: [],
        sources: at(ACR_P1, [202, 210], [314, 336], [365, 590])
      },
      {
        id: "ev-acr-guardian-angel", year: 2012, month: 10, game: "acr",
        title: "선악과를 든 윌리엄과 레베카의 출국 준비",
        brief: "현실에서는 [[william-m|윌리엄]]과 [[rebecca-crane|레베카]]가 선악과를 챙겨 출국을 준비하고, [[shaun-hastings|션]]은 [[lucy-stillman|루시]]가 [[rome|로마]] 외곽에 묻혔다고 전한다. [[animus|애니머스]] 섬에서는 [[subject-16|실험체 16]]이 [[desmond|데스몬드]]가 삭제되지 않게 돕는다.",
        summary: "어쌔신 크리드: 레벨레이션의 현대 파트다. [[william-m|윌리엄]]은 [[temple-treasure|선악과]]를 살펴보며 강철처럼 단단하지만 매우 가볍다며 놀라워하고, 이것이 손에 들어오기만을 오래 기다렸다고 한다. [[rebecca-crane|레베카]]가 그를 '빌'이라 부르며 불안해하자, 윌리엄은 자신은 이것을 제대로 사용할 만한 사람이 아니라고 하고, 레베카는 데스몬드는 가능하다고 생각하느냐고 묻는다. [[animus|애니머스]] 섬으로 끌려 돌아온 [[desmond|데스몬드]]에게 [[subject-16|실험체 16]]은, 데스몬드 구역 밖을 헤매고 다녀서 애니머스가 오류 방지 프로그램처럼 그를 찾아 다시 끌고 온 것이라고 설명한다. 그는 자신이 최선을 다해 애니머스의 주의를 돌리고 있어서 데스몬드가 돌아다닐 수 있지만, 그렇지 않으면 바이러스처럼 사냥당해 삭제될 것이라고 한다. 데스몬드가 내 수호천사라고 하자 실험체 16은 그런 건 없다고 하고 사라진다. 이어 레베카는 [[shaun-hastings|션]]과 통화하며 전용 제트기를 빌려 공항에 있다고 하고, 션은 곧 가겠다며 [[lucy-stillman|루시]]의 장례가 이미 치러져 [[rome|로마]] 외곽의 작은 묘지에 묻혔다고 전한다. 레베카는 데스몬드의 두뇌 활동이 활발하지만 모니터링 시스템을 꺼 버려 녹화할 수 없다고 한다.",
        links: [],
        sources: at(ACR_P3, [14, 163])
      },
      {
        id: "ev-acr-clay-wish", year: 2012, month: 10, game: "acr",
        title: "함께 가고 싶은 실험체 16",
        brief: "[[subject-16|실험체 16]]은 [[desmond|데스몬드]]에게 함께 나가고 싶다고 하지만 거절당한다. 밖에서는 [[shaun-hastings|션]]이 [[lucy-stillman|루시]]가 데스몬드를 좋아했다고 [[william-m|윌리엄]]에게 털어놓는다.",
        summary: "어쌔신 크리드: 레벨레이션의 현대 파트다. [[rebecca-crane|레베카]]는 [[william-m|윌리엄]]에게 CPU는 거의 쉬고 있는데 시스템 모니터가 규칙적으로 요동치며 때로 85퍼센트까지 올라간다고 알리지만, [[desmond|데스몬드]]의 신호는 안정적이라 윌리엄은 문제가 없다면 고치려 하지 말라고 한다. [[animus|애니머스]] 섬에서 [[subject-16|실험체 16]]은 데스몬드에게 출구를 찾을 때까지 잠깐만이라도 함께 가면 어떻겠느냐며, 다른 육체를 찾을지도 모르지만 더는 여기 있고 싶지 않다고 한다. 데스몬드가 그럴 수는 없다며 미안해하자, 실험체 16은 자신에게도 기회가 있었지만 날려 버렸다고 하고 사라진다. 바깥에서 윌리엄은 데스몬드와 [[lucy-stillman|루시]]가 친구 이상으로 가까웠느냐고 묻고, [[shaun-hastings|션]]은 루시가 데스몬드를 좋아했다고 자신에게 말했다고 한다. 윌리엄은 두 사람이 어렸을 때 각각 훈련시키는 데 많은 시간을 쏟았다며, 루시는 놀라운 여자였고 이 모든 상황이 정말 슬프다고 한다.",
        links: [],
        sources: at(ACR_P6, [14, 140])
      },
      {
        id: "ev-acr-desmond-regret", year: 2012, month: 10, game: "acr",
        title: "데스몬드의 후회와 첫 번째 문명의 DNA",
        brief: "[[desmond|데스몬드]]는 [[subject-16|실험체 16]]에게 부모님과 [[lucy-stillman|루시]]에 대한 후회를 털어놓는다. [[william-m|윌리엄]]은 데스몬드의 유전자에 첫 번째 문명의 DNA가 천만 명에 한 명꼴로 높게 들어 있다고 말한다.",
        summary: "어쌔신 크리드: 레벨레이션의 현대 파트다. [[shaun-hastings|션]]은 [[william-m|윌리엄]]에게 그곳이 어디인지 알고 있지 않느냐고 묻고, 윌리엄은 예상하고 있었다며 운이 좋다면 다른 상을 받을 것이고 정말 운이 좋다면 이 비극적인 전쟁을 끝낼 수 있을 것이라고 한다. 그는 무엇을 찾아야 하는지는 모르지만 그게 무엇이든 [[templars|템플 기사단]]이 가져서는 안 된다고 한다. [[animus|애니머스]] 섬에서 [[subject-16|실험체 16]]은 [[desmond|데스몬드]]에게 도망친 것, 부모를 떠난 것, 생산적인 척하며 어려운 결정을 피한 것을 후회하느냐고 묻고, 데스몬드는 부모님께 좀 더 인내심을 보이고 그분들의 말을 들었어야 했다며, [[lucy-stillman|루시]]도 자신이 뭔가 했다면 달라졌을지 모르겠다고 답한다. 실험체 16은 이해해 줘서 고맙다고 한다. 바깥에서 션이 데스몬드가 이런 일을 할 가치가 있는 선택받은 자냐고 묻자, 윌리엄은 그의 유전자에 첫 번째 문명의 DNA가 아주 높게 포함되어 있으며 천만 명에 한 명꼴로 있는 운 좋은 경우라고 한다. 그는 그 선물을 오래전에 알았더라면 좋았겠지만 먼저 알아챈 것은 템플 기사단이었고, 그들이 데스몬드를 먼저 찾았다고 한다.",
        links: [],
        sources: at(ACR_P16, [21, 212])
      },
      {
        id: "ev-acr-sixteen-sacrifice", year: 2012, month: 10, game: "acr",
        title: "실험체 16의 희생",
        brief: "[[animus|애니머스]] 섬이 삭제되기 시작하자 [[subject-16|실험체 16]]은 '우리는 우리 삶의 이야기'라고 외치며 [[desmond|데스몬드]]를 동기 결합 쪽으로 밀어내고 사라진다.",
        summary: "어쌔신 크리드: 레벨레이션의 현대 파트다. 한 남자가 [[william-m|윌리엄]]을 '빌'이라 부르며 세관사를 구했고 모두의 여권과 비자를 마련했다고 한다. [[shaun-hastings|션]]이 자신은 신경외과 의사냐고 묻자, 그는 일행이 환자와 함께 유전자 요법을 실험하러 [[rome|로마]]로 돌아가는 수니 업스테이트의 의료팀이라고 한다. 그때 [[rebecca-crane|레베카]]는 [[desmond|데스몬드]]의 뇌가 폭죽 다발처럼 빛나고 있다고 놀란다. [[animus|애니머스]] 섬에서는 삭제가 시작되고, [[subject-16|실험체 16]]은 이제 끝이라며 삭제될 시간이라고 한다. 그는 데스몬드를 끌어안고 인간은 그저 기억의 집합체인가, 우리는 우리 삶의 이야기이자 스스로에게 남기는 전설이라고 외친다. 데스몬드가 이러지 말라고 하자, 실험체 16은 자네를 구하려는 것이라며 데스몬드를 동기 결합 쪽으로 밀어내고 '가!'라고 외친다.",
        links: [],
        sources: at(ACR_P19, [11, 109])
      },
      {
        id: "ev-acr-nexus-message", year: 2012, month: 10, game: "acr",
        title: "시간의 결합 속 메시지",
        brief: "[[desmond|데스몬드]]는 시간의 결합 속에서 먼저 온 자들 중 한 남자를 만나, 그들이 종말을 막으려다 실패한 이야기와 그 피난처로 가야 한다는 말을 듣는다. 깨어난 데스몬드는 할 일을 알았다고 한다.",
        summary: "어쌔신 크리드: 레벨레이션의 현대 파트다. [[ezio|에지오]]의 말이 끝난 뒤, [[desmond|데스몬드]]는 빛으로 된 공간에서 [[jupiter|먼저 온 자들 가운데 한 남자]]를 만난다. 그는 이 시간의 결합이 생소한 곳이라 계산할 수 없으며 그것은 늘 [[minerva|미네르바]]의 영역이었다고 한다. 그는 종말 이전에도 이후에도 자신들이 세상의 구원을 추구했다며, 각자의 구원 방법을 연구할 피난처들을 전쟁의 광기를 피해 지하 깊숙한 곳에 지었고 각 피난처의 지식은 한 곳으로 전송되었다고 한다. 모은 것들을 정리하고 표본을 만드는 것은 자신과 미네르바, [[juno|주노]]의 숙명이었으며, 여섯 번을 계속 시도해 점점 자신감을 얻었지만 어떤 것도 성공하지 못했고 그리고 세상이 끝났다고 한다. 며칠 동안이나 땅이 흔들리고 불길이 몇 주나 타올랐으며, 재가 뒤덮인 뒤 살아남은 인류는 1만 명 이하였고 먼저 온 자들은 훨씬 적었지만 재건을 위해 뭉쳤다는 것이다. 그는 데스몬드에게 자신들이 공을 들였지만 결국 잃어버린 그곳으로 가야 한다며, 자신의 말을 머리로 생각하지 말고 손으로 잡아야 그것이 길을 여는 방법이라고 한다. 다만 많은 것이 변할 수 있으니 주의하라며, 자신과 데스몬드의 시간이 어떤 종말을 맞이할지 모르겠다고 한다. 바깥에서 [[rebecca-crane|레베카]]는 데스몬드의 박동이 안정되고 그가 움직인다고 외치고, [[william-m|윌리엄]]은 데스몬드에게 내 말 들리느냐며 '아들아?'라고 부른다. 깨어난 데스몬드는 우리가 뭘 해야 할지 알았다고 말한다.",
        links: ["temple-treasure", "animus"],
        sources: at(ACR_P21, [100, 445])
      },
      {
        id: "ev-ac3-early-emails", year: 2012, yearVerified: true, month: 10, day: 30, game: "ac3",
        title: "사원 초기의 이메일",
        brief: "사원에 머물던 일행이 [[desmond|데스몬드]]에게 보낸 메일들. [[william-m|윌리엄]]은 열쇠를 빨리 찾으라고 하고, [[rebecca-crane|레베카]]는 [[animus|애니머스]]를 업그레이드했다고 알리며, [[shaun-hastings|션]]은 [[haytham-kenway|헤이덤]]의 부적이 열쇠 역할을 하는 [[temple-treasure|에덴의 조각]]이라고 쓴다.",
        summary: "[[desmond|데스몬드]]가 [[grand-temple|사원]]에서 받은 메일들이다. 2012년 10월 30일 [[william-m|윌리엄 마일즈]]는 '임무'라는 메일에서 [[animus|애니머스]] 안에서는 집중하기가 어렵다는 건 알지만 다들 집중해 달라며 그 열쇠를 가능한 빨리 찾아야 한다고, 자신과 상의하지 않고 사원을 탐색하지 말고 항상 헤드셋을 착용하라고, 인원에 손실이 생기면 안 되고 안 그래도 일손이 부족하다고 쓴다. 같은 날 [[rebecca-crane|레베카]]는 '패치 기록!'이라는 메일에서 데스몬드가 잠시 '갔었던' 사이에 애니머스의 구동 시스템을 업그레이드했다며, 조준 시스템 개선, 자유 질주 향상, 세계에 간섭할 수 있는 통로의 단일화, 움직이면서 살해, 날씨 시스템, 동물, 빠른 이동 개선, 지도 개조 등을 적고, 다른 사소한 것도 많지만 데스몬드의 아버지가 빨리 일하라고 뒤에서 소리치고 있다고 쓴다. [[shaun-hastings|션]]은 '데이터베이스'라는 메일에서 복귀를 축하한다며, 데이터베이스는 겉모습 말고는 근본적으로 변한 게 없고 새 항목이 생기면 알려 주겠다고 쓴다. 11월 1일 션은 '헤이덤의 목걸이' 메일에서 [[haytham-kenway|헤이덤]]의 부적이 기술적으로는 [[temple-treasure|에덴의 조각]]이 맞지만 굉장한 힘을 가진 물건이 아니라 열쇠와 같은 역할을 하는 것 같다며 뭔가 쓸모가 있을 것이라고 쓴다. 같은 날 밤 션은 레베카에게 소프트웨어의 맞춤법 검사기가 realise를 realize로, colour를 color로 바꾼다며 영국식 영어 사전을 넣어 달라고 투덜대고, 11월 3일에는 '이메일 수정'을 두고 레베카와 션이 농담을 주고받다가 윌리엄이 제발 집중 좀 하라고 답장한다.",
        links: [],
        sources: at(AC3_MOD, [907, 965], [1684, 1755])
      },
      {
        id: "ev-ac3-temple-arrival", year: 2012, yearVerified: true, month: 10, day: 31, game: "ac3",
        title: "사원 도착",
        brief: "2012년 10월 31일 [[desmond|데스몬드]] 일행이 [[grand-temple|사원]]에 도착한다. 선악과로 문을 열자 빛으로 된 거대한 문이 드러나고, 데스몬드는 '열쇠를 찾아야 한다'는 [[juno|주노]]의 목소리를 듣고 쓰러진다.",
        summary: "[[william-m|윌리엄 마일즈]], [[desmond|데스몬드]], [[rebecca-crane|레베카]], [[shaun-hastings|션]]이 탄 차가 숲속 동굴 앞에 도착하고, 차량 계기판에는 '10.31.12'가 표시된다. 일행이 장비 상자를 들고 동굴로 들어가는 동안 데스몬드가 앞장선다. 낙서와 오래된 그림이 그려진 벽 앞에서 [[temple-treasure|선악과]]가 빛나기 시작하고, 데스몬드가 그것을 꺼내 들자 벽에 빛나는 무늬가 퍼지며 문이 열린다. 션은 앨리스가 바깥 세상으로 되돌아올 방법은 생각해 보지도 않고 토끼를 따라 내려갔다는 구절을 읊는다. 안쪽의 문도 선악과로 연 데스몬드는 '여기인 것 같아요'라고 하고, [[grand-temple|사원]]의 큰 방으로 내려간다. 바닥에서 빛나는 정육면체를 주워 장치에 끼우자 사원 곳곳에 불이 들어오고, 안쪽에 빛으로 된 거대한 문이 드러난다. 문 앞으로 다가간 데스몬드는 '열쇠... 열쇠를 찾아야 한다...'라는 [[juno|주노]]의 목소리를 듣는다. 윌리엄이 왜 그러느냐고 묻지만, 데스몬드의 눈에는 아버지 대신 삼각 모자를 쓴 [[james-holden|제임스 홀덴]]이 '선생님?'이라고 부르는 모습이 보인다. 데스몬드는 '또 시작이군'이라고 말하고 쓰러진다.",
        links: [],
        sources: at(AC3_P1, [334, 642])
      },
      {
        id: "ev-ac3-refresher", year: 2012, yearVerified: true, month: 10, day: 31, dateGuess: true, game: "ac3",
        title: "단기 재교육",
        brief: "[[animus|애니머스]] 속에서 깨어난 [[desmond|데스몬드]]에게 [[william-m|윌리엄]]은 사원이 [[bleeding-effect|혼입 효과]]를 일으켰다고 설명하고, 데스몬드는 [[juno|주노]]가 열쇠의 위치를 알려 주려 한다고 말한다. [[rebecca-crane|레베카]]가 업데이트한 애니머스로 훈련을 마친다.",
        summary: "[[animus|애니머스]] 속에서 깨어난 [[desmond|데스몬드]]에게 [[william-m|윌리엄]]은 [[grand-temple|사원]]이 [[bleeding-effect|혼입효과]]를 일으켜 그가 쓰러지고 발작을 일으켰다고 설명한다. 데스몬드가 괜찮은지 확인도 하지 않고 애니머스에 밀어 넣었느냐고 따지자, 윌리엄은 그는 안전하며 사원이 그와 교감하려는 것 같아 적어도 사원이 원하는 바를 알 때까지는 그 연결을 끊지 않으려 했다고 한다. 윌리엄이 '아들아, 난...' 하고 말을 꺼내자 데스몬드는 괜찮다며, 찾아야 할 것이 열쇠라는 것은 알지만 어디 있는지는 전혀 모르겠고 그녀가 그걸 알려 주려고 혼입효과를 일으킨 것 같다고 한다. 윌리엄이 그녀가 누구냐고 묻자 데스몬드는 [[juno|주노]]가 자신에게 말을 한다고 답한다. [[rebecca-crane|레베카]]는 데스몬드가 [[constantinople|콘스탄티노폴리스]]에 있는 동안 애니머스의 소프트웨어를 업데이트했다며 간단한 테스트를 하고 싶다고 하고, 데스몬드는 그녀의 안내에 따라 표시된 위치로 이동하고, 벽을 오르고, 장애물 코스를 지나고, [[templars|템플 기사단]]을 처치하는 훈련을 마친다. 레베카는 동기화가 적정 수준에 도달해 이제 세계를 구축할 수 있다고 한다.",
        links: [],
        sources: at(AC3_P1, [642, 941])
      },
      {
        id: "ev-ac3-early-tensions", year: 2012, yearVerified: true, month: 10, monthTo: 11, dateGuess: true, game: "ac3",
        title: "부자의 충돌",
        brief: "[[haytham-kenway|헤이덤]]이 템플 기사단임을 알게 된 [[desmond|데스몬드]]는 열쇠가 헤이덤이 [[london|런던]]에서 가져간 부적이라고 짐작한다. 조종당하는 데 지쳤다며 아버지에게 대들다가 [[william-m|윌리엄]]에게 맞는다.",
        summary: "[[haytham-kenway|헤이덤]]이 [[templars|템플 기사단]]이라는 것을 본 [[desmond|데스몬드]]가 [[animus|애니머스]]에서 나와 다 봤느냐고 묻자, [[rebecca-crane|레베카]]는 놀랍다고 하고 [[shaun-hastings|션]]도 그렇다고 한다. 데스몬드는 열쇠가 분명 헤이덤이 [[london|런던]]에서 가져간 부적이라고 하고, [[william-m|윌리엄 마일즈]]는 생김새는 알지만 위치는 모른다며 계속 찾아봐야 한다고 한다. 데스몬드가 아버지의 조상이기도 하니 직접 들어가 보라고 하자 윌리엄은 철부지 어린애처럼 군다고 나무란다. 데스몬드는 없는 사람 취급 받는 것도, 이거 해라 저거 해라 하는 것도 지겹다며, 친절했던 사람이 실은 템플 기사단이었고 마법 같은 것에 조종당해 날 죽이게 됐다는 식의 일들을 빗대며 이제 조종당하는 건 신물이 난다고 한다. 아버지는 다를 줄 알았는데 템플 기사단보다 나을 것이 전혀 없다고 하자, 윌리엄은 데스몬드를 때려 쓰러뜨리고 다시는 그런 개자식들과 똑같이 취급하지 말라고 한다. 윌리엄은 지금까지 한 일은 전부 너를 위한 것이었고 큰 부담을 주고 과도한 요구를 했는지도 모르지만, 중요한 것을 잊지 말라며 우리는 함께 해야 하고 시간이 얼마 없다고 한다. 션은 이 사원이 배터리 같은 것으로 작동하는 듯한데 들어올 때 하나는 찾았지만 이곳에는 더 이상 없다며, [[abstergo|앱스테르고]]의 데이터베이스에 잠입해 이 장치들과 상호 참조해 보겠다고 한다.",
        links: ["grand-temple"],
        sources: at(AC3_P9, [14, 169])
      },
      {
        id: "ev-ac3-temple-talks", year: 2012, yearVerified: true, month: 11, dateGuess: true, game: "ac3",
        title: "사원에서의 대화",
        brief: "사원에서 [[desmond|데스몬드]]는 [[rebecca-crane|레베카]]와 [[shaun-hastings|션]]에게 고마움을 전한다. 션은 빛의 문이 종말에 대비한 장치 같다며, 최초 문명처럼 우리도 적과 싸우느라 역사가 반복되고 있다고 말한다.",
        summary: "[[animus|애니머스]]에서 나온 [[desmond|데스몬드]]는 [[grand-temple|사원]] 안에서 일행과 이야기를 나눈다. [[rebecca-crane|레베카]]는 데스몬드가 현장에 나가면 위치를 확인하고 서로 연락할 방법이 필요하다며 지역 보안 시스템을 해킹하면 될 것이라고 한다. 데스몬드는 레베카와 션이 애니머스를 업그레이드하고 훈련을 돕고 혼수상태에서 깨워 주고 데이터를 구축하고 클레이의 퍼즐을 풀도록 도와주었다며, 자신은 같이 일하기 편한 사람이 아니라서 미안하고 늘 감사하고 있다고 말한다. 최초의 문명과 대화하는 건 언제나 괴롭다는 데스몬드에게 [[william-m|윌리엄]]은 그들이 수만 년 동안 우리와 분리되어 전혀 다른 언어와 문화, 우리 수준을 훨씬 넘어선 지식을 가지고 있었으니 소통하려는 것 자체가 행운이라고 한다. 윌리엄은 [[juno|주노]]와 [[minerva|미네르바]]를 직접 본 적은 없지만 존재는 알았고 모든 것을 동원해 연구했다며, 데스몬드가 그들에게 무슨 일이 있었는지 그 원인을 풀 수 있을지도 모르겠다고 한다. 레베카가 대통령에게 경고하거나 [[abstergo|앱스테르고]]에 가는 건 어떠냐고 묻자, 데스몬드는 대통령도 앱스테르고와 관계를 맺고 있을지 모르고, 앱스테르고는 이미 상황을 알고 대피소에 숨어 종말을 기다리다가 모든 것이 끝나면 밖으로 나와 지배권을 쥐려 할지도 모른다고 한다. 데스몬드가 인사나 하려고 다가가자 윌리엄은 지금은 그보다 중요한 일이 있지 않느냐며, 우리가 고군분투하는 동안 데스몬드는 쓸데없는 일이나 하며 시간을 허비했다고 한다. 데스몬드는 또 한 대 치려느냐, 이번엔 자신도 가만있지 않겠다고 맞선다. 빛으로 된 문 앞에서 [[shaun-hastings|션]]은 도면으로 보아 저것이 텅 비게 되면 종말이 시작되는 대비책 같은 것이라고 한다. 살아서 나갈 수 있겠느냐는 션의 물음에 데스몬드는 최초의 인류도 세상을 구하지 못했는데 우리라고 별수 있겠느냐며, 이제 두 달도 안 남았는데 그들에게는 수십 년의 시간과 풍부한 자원이 있었다고 한다. 션은 최초 인류는 우리 선조들과 전쟁을 하느라 무슨 일이 일어나는지 눈치채지 못했고, 우리는 미리 경고를 받고도 [[templars|템플 기사단]]과 전쟁을 하고 있다며 역사는 반복된다고 한다.",
        links: [],
        sources: at(AC3_P4, [36, 455])
      },
      {
        id: "ev-ac3-november-emails", year: 2012, yearVerified: true, month: 11, game: "ac3",
        title: "사원에서 받은 11월의 이메일",
        brief: "11월 초 사원에서 받은 메일들. [[rebecca-crane|레베카]]는 [[desmond|데스몬드]]의 건강을 챙기고 있다고 쓰고, [[william-m|윌리엄]]은 '아버지가'라는 서명으로 임무에 집중해 달라고 하며, [[shaun-hastings|션]]은 윌리엄이 데스몬드를 무척 신경 쓰고 있다고 전한다.",
        summary: "[[animus|애니머스]]에서 잠시 나온 [[desmond|데스몬드]]가 [[grand-temple|사원]]에서 받은 메시지를 확인한다. 2012년 11월 5일 [[rebecca-crane|레베카]]는 메일 날짜를 보면 알겠지만 애니머스에 접속한 지 며칠이 지났다며, 건강 상태를 최우선으로 확인하고 있으니 걱정하지 말라고 한다. 그녀는 세션을 확장해도 문제가 없어 보이고, [[subject-16|실험체 16]]과 무슨 일이 있었는지는 몰라도 데스몬드의 인내심이 늘었다고 하며, 애니머스가 피로를 덜어 주고 휴지기 상태를 유지해 주며 기억이 너무 생생해서 근육의 움직임까지 보여 위축증도 없다고 한다. 그래도 휴식을 위해 연결을 중단할 테니 안전한 곳에서 기다리라고 한다. 11월 8일 [[william-m|윌리엄 마일즈]]는 우리가 오물 구덩이에 들어가 있는 상황이라며, 우리끼리 싸운다고 해도 일이 달라지지는 않으니 임무에 집중해 달라고, 데스몬드가 문에 빨리 가까워질수록 우리의 삶을 즐길 순간도 빨리 다가온다고 쓰고 '아버지가'라고 서명한다. 11월 9일 [[shaun-hastings|션]]은 윌리엄이 외교적인 사람은 아니지만 데스몬드를 무척 신경 쓰고 있다며, 데스몬드가 16호와 함께 있을 때도 곁을 떠나지 않고 잘 때도 같은 방에서 잤다고, 아버지에게 화내지 않았으면 좋겠다고 쓴다. 같은 날 밤 션은 '카니아게하가'라는 새로운 항목을 데이터베이스에 넣었다며 그들의 정치적·사회적 구조와 물질 문화에 대한 내용이라고 알린다.",
        links: [],
        sources: at(AC3_P11, [24, 186])
      },
      {
        id: "ev-ac3-first-power-source", year: 2012, yearVerified: true, month: 11, dateGuess: true, game: "ac3",
        title: "맨해튼의 첫 번째 동력원",
        brief: "사원의 동력원을 찾아 [[desmond|데스몬드]]는 맨해튼의 펜트하우스에 낙하산으로 잠입해 유물을 손에 넣는다. 그곳에서 [[abstergo|앱스테르고]]의 첩자였던 전직 암살자 [[daniel-cross|다니엘 크로스]]를 처음 만난다.",
        summary: "[[shaun-hastings|션]]은 [[animus|애니머스]]에서 나온 [[desmond|데스몬드]]에게 들으면 좋아할 소식이 있다고 한다. [[rebecca-crane|레베카]]가 [[abstergo|앱스테르고]]가 우리를 찾고 있을 텐데 밖으로 나가도 괜찮겠느냐고 하자, 션은 당연히 안 괜찮지만 운이 따라주길 바라며 빈둥거릴 수는 없다며 동력원이 필요하다고 한다. 레베카는 [[templars|템플 기사단]]이 전 세계의 위성과 카메라 시스템을 감시하고 있으니 우리의 전자 서명을 감출 방법을 찾아야 한다며 차량은 위장시킬 수 있지만 자신이 못 하는 일이 더 많다고 하고, 데스몬드는 그건 자신에게 맡기라고 한다. 이동하는 차 안의 라디오에서는 지역 공익 기업들이 다가오는 최대 규모의 태양 활동에 완벽히 대비할 것으로 예상된다는 방송이 나오고, 션은 저들이 진실을 알았다면이라고 한다. 레베카는 데스몬드에게 임무 중 정보를 주고받을 원격 조종 카메라를 건네고, [[william-m|윌리엄 마일즈]]는 유물이 맨해튼 남쪽의 펜트하우스에 있으며 늦은 시각에 정면으로 침입하면 눈에 띌 테니 위에서 침입하는 게 낫겠다고 한다. 데스몬드는 공사 중인 고층 건물과 기중기를 올라 낙하산으로 뛰어내려 펜트하우스 옥상에 내리고, 안에서 유물을 손에 넣는다. 그때 나타난 [[daniel-cross|다니엘 크로스]]가 데스몬드에게 예상했던 것과는 좀 다르다며 최근 압박을 많이 느낀 모양이라고 한다. 누구냐는 데스몬드에게 그는 아버지에게 물어보라며 그것을 넘기라고 하고, 데스몬드가 거절하자 죽이면 안 되지만 손봐주는 것도 안 된다는 말은 없었다며 총을 겨누지만 데스몬드에게 제압당한다. 사원에 돌아온 데스몬드가 다니엘 크로스가 누구냐고 묻자, 션은 믿거나 말거나 전직 암살자로 같은 편이었지만 조직을 와해시키기 위해 잠입한 앱스테르고의 첩자였다는 것이 밝혀졌다고 한다. 윌리엄이 네가 올 줄은 어떻게 알았느냐며 보안에 구멍이 뚫린 거냐고 하자, 션은 앱스테르고가 네트워크를 염탐하던 자신을 발견하고 우리가 찾는 것이 무엇인지 알아보려고 크로스를 보낸 것 같다며 놈들이 우리 위치를 파악했다면 우리도 눈치챘을 거라고, 아무튼 앞으로를 생각하면 좋은 징조는 아니라고 한다. 레베카는 외부에 카메라를 설치해 두었다고 하고, 션은 데스몬드에게 동력을 공급할 소켓을 찾아보라며 원한다면 [[ratonhnhaketon|코너]]에게 돌아갈 수도 있지만 세상의 모든 유물은 열쇠가 없으면 아무 소용이 없다고 한다.",
        links: ["grand-temple"],
        sources: at(AC3_P15, [19, 668])
      },
      {
        id: "ev-ac3-mid-november-emails", year: 2012, yearVerified: true, month: 11, game: "ac3",
        title: "11월 중순의 이메일",
        brief: "11월 중순 메일들. [[shaun-hastings|션]]은 [[ratonhnhaketon|코너]]가 쓴 구체가 최초 문명의 것이라고 쓰고, 이진수로 된 발신자가 [[desmond|데스몬드]]에게 연락해 온다. 션은 사라져 버린 [[minerva|미네르바]]와 [[jupiter|티니아]]가 어떻게 됐을지 궁금해한다.",
        summary: "[[grand-temple|사원]]에서 [[desmond|데스몬드]]가 받은 이메일들이다. 2012년 11월 11일 [[shaun-hastings|션]]은 [[ratonhnhaketon|코너]]가 '영혼의 여정'을 하면서 사용한 구체가 확실히 최초 문명의 것이었고 시간을 계산하는 기능을 가진 것 같다며, 근본적으로는 수정구지만 수정구에는 그런 기능이 없으니 우연이 아니라고 쓴다. 같은 날 발신자와 제목이 깨진 메일이 오고, 마지막에 'hello'라고 적혀 있다. 11월 12일에는 발신자가 이진수로 표시된 '연결됨'이라는 메일이 와서, 네트워크라 불리는 가상의 길을 따라 전기 신호를 이용해 연락할 수 있다는 게 놀랍고 아직 생소하지만 데스몬드에게 연락할 다른 방법을 찾았다는 게 고무적이라고 한다. 11월 13일 션은 [[haytham-kenway|헤이덤]]의 암살검이 어디서 만들어졌는지 100% 확신할 수는 없지만, 처음에는 헤이덤이 암살자였다고 생각했는데 사실은 그의 아버지가 암살자였으며 헤이덤은 상당히 어렸을 때부터 [[templars|템플 기사단]]이 되었고 아마 그 칼은 템플 기사단이 되기 전에 누군가에게 받았을 것이라고 쓴다. 같은 날 같은 이진수 발신자의 '발전' 메일은 데스몬드가 충격을 더 잘 조절할 방법을 찾았다며, 데스몬드가 두려워하는 단체, 친구들이 두려워하는 단체가 잔인하지 않고 친절하다는 것을 이해하길 바라고 그들은 데스몬드의 기본적인 유산을 공유하지만 그들의 의도는 결함이 있어 '우리의 선물'의 무가치함을 입증했다고 한다. 11월 14일 션은 [[juno|주노]]가 데스몬드에게 다시 광명을 찾아 주려는 것 같다며 그녀와 싸우지 말라고, 그 마지막 문이 구원이라지만 그게 우리의 구원일지는 모르겠다고, 그래도 이게 우리의 마지막 기회이니 계속하겠다고 쓴다. 이어 이진수 발신자에게서 받은 '그냥 냅둬, 남의 일에 괜히 간섭하지 마라'라는 메일을 날 싫어하는 사람이 있다며 전달한다. 같은 날 저녁 션은 주노 때문에 여러 가지 생각을 해 봤다며, [[minerva|미네르바]]와 [[jupiter|티니아]]는 어떻게 됐을까, 우리를 종말의 파티로 초대한 사람들인데 지금은 말도 없이 사라져 버렸다고 쓴다.",
        links: [],
        sources: at(AC3_P15, [690, 792])
      },
      {
        id: "ev-ac3-late-november", year: 2012, yearVerified: true, month: 11, dateGuess: true, game: "ac3",
        title: "사원에서의 고백들",
        brief: "사원에서 일행은 [[juno|주노]]의 감시와 크로스의 과거를 이야기한다. [[william-m|윌리엄]]은 [[desmond|데스몬드]]에게 사과하고 휴전을 청하며, [[templars|템플 기사단]]과의 화해는 불가능하다고 말한다. [[shaun-hastings|션]]은 다른 동력원을 찾아낸다.",
        summary: "[[grand-temple|사원]]에서 [[rebecca-crane|레베카]]는 누가 감시하는 것 같은 느낌을 떨칠 수 없다고 하고, [[desmond|데스몬드]]는 어떤 형태로든 [[juno|주노]]에게 감시당하고 있다고 한다. 레베카가 녹화해 놓은 것인지, 유령 같은 것인지, [[minerva|미네르바]]가 [[ezio|에지오]]에게 한 것처럼 우리에게 말하는 것인지, 아직 살아서 어딘가에서 기다리고 있는 것인지 묻자, [[shaun-hastings|션]]은 그렇다면 최소한 7만 5천 살에서 8만 살이라는 건데 말도 안 된다고 한다. 레베카는 저들이 살아남을 방법을 찾아 이곳에 왔으니 방법을 하나라도 찾지 않았겠느냐고 한다. 레베카는 [[daniel-cross|크로스]]를 보니 기묘하지 않았느냐며, 그는 오랜 세월을 함께한 소중한 사람이었고 지금과는 다른 사람이었다고 한다. [[lucy-stillman|루시]]처럼 스파이였다는 말을 들었다는 데스몬드에게 레베카는 루시는 선택을 했지만 크로스는 달랐다며, 문서를 읽어 보면 [[abstergo|앱스테르고]]가 크로스에게 끔찍한 짓을 저질렀고, 그는 혼자였으며 믿었던 사람들은 그를 이용했다고 한다. 레베카는 크로스를 믿고 도우려던 한나를 알았다며, 1년 전 습격에서 한나가 사람들을 탈출시키려고 뒤를 지키며 그를 설득하려 했지만 크로스에게 살해당했다고, 그는 그런 방식밖에 모르고 우리 모두가 그런 방식밖에 모르는 것 같기도 하다고 한다. [[william-m|윌리엄 마일즈]]는 데스몬드에게 그렇게 다그쳐서는 안 됐다며 사과하고, 평범한 일상이 좋았다는 데스몬드에게 정체성을 부정할 수는 없다고 하며, 형편없는 아버지였던 것은 미안하지만 악의는 없었고 너는 내 아들이고 너를 사랑한다며 휴전을 청한다. 어머니의 안부를 묻는 데스몬드에게 윌리엄은 괜찮다며 이 일 때문에 따로 지내는 게 안전하겠다는 결론을 내렸다고 하고, 안부를 전할 수 있느냐는 물음에는 너무 위험하니 일이 끝나고 나면이라고 한다. [[templars|템플 기사단]]과 화해를 시도해 본 적이 있느냐는 물음에 윌리엄은 여러 차례 있었지만 너무 달라서 한쪽이 굴복하지 않으면 불가능하다고 하고, [[warren-vidic|비딕]]과 일시적으로라도 타협할 수 없느냐는 물음에는 서로의 안위를 지키는 데 연연하면 아무것도 얻지 못할 것이라고 한다. 첩자를 보낸 적은 있느냐는 물음에는 보냈지만 너무 약해서 변절하거나 너무 강해서 위장을 하지 못했다고 하고, 결국 관건은 자유이며 우리는 자유를 추구하고 저들은 혐오하니 한쪽이 사라질 때까지 싸울 것이고, 아마 불가능하겠지만 사정이 더 나아질 수는 있다고 한다. 데스몬드가 사라졌을 때 자신을 찾았느냐고 묻자, 윌리엄은 매일 밤 네 이름이나 닮은 이름을 찾아 헤맸다며 앱스테르고가 먼저 찾은 것은 접근성이 좋았기 때문이고 시간이 조금 더 있었다면 자신이 먼저 찾았을 것이라고 한다. 루시가 후회했을지 묻는 데스몬드에게 윌리엄은 크로스를 처음 만났을 때도 그런 생각을 했다고 하고, 데스몬드는 모든 게 반복이라고 한다. 션은 모든 일이 끝나면 [[animus|애니머스]]의 다이얼을 최초 문명의 시절까지 되돌려 보고 싶다고 하고, 미국 독립 전쟁은 영국 대 영국의 대결이었으며 7년 전쟁 때문에 생긴 빚을 갚으려고 식민지에 세금을 매긴 것이라는 이야기를 식당 계산서에 빗대어 들려준다. 이런 장소가 얼마나 더 있을지 궁금해하는 션에게 데스몬드는 전 세계에 퍼져 있으며, 앱스테르고에 있을 때 비딕이 템플 기사단이 아닌 이들이 발견한 것들은 비밀에 부쳐지고 있다고 했다고 한다. 션은 놈들을 박살 내고 그들의 문서를 탐독할 날을 기대하고 있다며, 다른 동력원을 찾은 것 같다고 한다.",
        links: [],
        sources: at(AC3_P19, [17, 680])
      },
      {
        id: "ev-ac3-late-november-emails", year: 2012, yearVerified: true, month: 11, day: 19, game: "ac3",
        title: "11월 하순의 이메일",
        brief: "[[rebecca-crane|레베카]]는 사원이 너무 춥다고 하소연하고, [[shaun-hastings|션]]은 [[abstergo|앱스테르고]]가 동력원들을 먼저 가져갔다고 쓴다. 이진수 발신자는 열쇠를 서두르라며 인간이 자기 아버지를 죽였다고 비난하고, 션은 미국 건국자들의 위선을 꼬집는다.",
        summary: "[[desmond|데스몬드]]가 [[grand-temple|사원]]에서 받은 메일들이다. 2012년 11월 19일 [[rebecca-crane|레베카]]는 '나 혼자인가…'라는 메일에서 이곳이 정말 춥다며 난로나 외투라도 있었으면 좋겠다고, 최초 문명은 계속 이렇게 살았느냐며 몸을 따뜻하게 해 줄 해결책이 있어야겠다고 쓴다. 11월 20일 [[shaun-hastings|션]]은 [[abstergo|앱스테르고]]가 확실히 우리 머리 위에 있다며, 자신이 추적한 대부분의 전력 공급원이 사라졌고 우리가 가기로 한 곳을 알아낸 뒤 먼저 달려갔을 것이라고, 우리 인력과 자원으로는 힘든 일이라고 쓴다. 11월 25일 [[william-m|윌리엄 마일즈]]는 '상태'라는 메일에서 션은 추가 전력 공급원을 연구하고, 자신은 다른 지부와 함께 앱스테르고를 감시하며, 레베카는 데스몬드의 세션을 모니터링하고 있다고 쓴다. 11월 26일 발신자가 이진수로 표시된 '서둘러' 메일은 열쇠를 찾지 못하면 세상이 멸망할 것이라며, 명령조로 들리는 것은 데스몬드가 실패할까 걱정되기 때문이라고 한다. 11월 27일 같은 발신자의 '살인자' 메일은 자신의 아버지가 인간의 손에 죽었다며, 그들은 그것을 자유를 위한 전쟁이라 불렀고 결코 공존을 의미하지 않았으며 너 역시 그랬다고, 우리는 너를 불렀지만 실수였고 그 대가는 이 세계가 치르게 될 것이라고, 이건 너의 잘못이라고 한다. 11월 28일 션은 '미국 정치'라는 메일에서 사람들이 조상의 '영혼'을 불러내지만 그들은 노예를 갖고 성차별을 했으며, [[thomas-jefferson|토마스 제퍼슨]]처럼 개인적 자유의 '챔피언'도 동성애자를 혐오했다고 꼬집고, 독립 전쟁은 오래된 방법으로 자유를 얻은 사건이었지만 이제 와서 그 방법을 적용하는 것은 추천하지 않는다고 쓴다.",
        links: [],
        sources: at(AC3_MOD, [3066, 3085], [4405, 4480])
      },
      {
        id: "ev-ac3-second-power-source", year: 2012, yearVerified: true, month: 12, dateGuess: true, game: "ac3",
        title: "두 번째 동력원",
        brief: "[[desmond|데스몬드]]는 경기장 VIP 라운지에서 두 번째 동력원을 손에 넣고 크로스에게서 달아난다. 이후 [[rebecca-crane|레베카]]에게 [[lucy-stillman|루시]]를 죽였을 때의 일을 털어놓고, [[william-m|윌리엄]]은 세 번째 동력원을 찾아 카이로로 간다.",
        summary: "[[william-m|윌리엄 마일즈]]는 [[desmond|데스몬드]]에게 [[shaun-hastings|션]]이 다른 동력원을 찾아 [[rebecca-crane|레베카]]에게 항공편을 준비해 달라고 했다고 한다. 도착한 도시에서 레베카는 어떤 거물의 아내가 동력원을 팔찌처럼 차고 다니며 아마 경기장 상층부의 VIP 부스에 있을 것이라고 하고, 시간이 없으니 다른 사람의 표를 훔치거나 보안을 피해서 숨어들어 가라고 한다. 경기장의 경비가 평범하지 않다는 데스몬드에게 레베카는 저들은 앱스테르고 요원이며 크로스도 여기 있을 것이라고 한다. 데스몬드는 경비들의 검문소를 피해 경기장 안으로 들어가 VIP 라운지에서 동력원을 손에 넣고, [[daniel-cross|다니엘 크로스]]가 처치하라고 외치는 가운데 경비들에게 쫓겨 지하철로 도망친다. [[grand-temple|사원]]으로 돌아온 데스몬드에게 레베카는 원한다면 먼저 전원을 연결해도 된다고 하고, 윌리엄은 할 일을 하라고 한다. 이후 데스몬드는 레베카에게 저들이 작업 막바지에 새로운 육체를 만들어 컴퓨터에 자신들의 정신을 담으려 했다고 하고, 레베카는 실패의 연속이라 정말 힘들었겠다고 한다. 데스몬드가 이곳에 도움이 되는 물건이 있다고 했는데 그게 뭔지, 왜 봉인했는지 묻자 레베카는 위험해서 그랬거나 데스몬드만 찾을 수 있기를 바랐을 것이라고 한다. [[lucy-stillman|루시]]가 어떻게 된 거냐는 레베카의 물음에 데스몬드는 [[juno|주노]]에게 완전히 제어당했지만 어떤 면에서 보면 그녀를 순순히 받아들인 것 같다며, 정확히는 주노가 아니라 어떤 프로그램에 가까웠고 그것이 루시를 막지 않으면 [[abstergo|앱스테르고]]가 선악과를 차지하고 우리를 전부 죽일 것이라는 걸 보여 주었다고 한다. 데스몬드는 루시가 스스로는 옳은 일을 한다고 생각했을 것이라고 한다. 션은 정치가들이 창시자들의 의도를 들먹이는 것을 비판하며, [[george-washington|워싱턴]]과 [[thomas-jefferson|제퍼슨]] 같은 사람이 노예를 부리면서 자유와 평등을 위해 평생을 바친 건 극도의 위선이라고 하고, [[animus|애니머스]]로 깨달은 사실을 다른 사람과 공유할 수 있으면 좋겠다고 한다. 데스몬드는 기계의 존재를 함부로 드러낼 수 없다고 하고, 션도 위험하고 아직 혼입효과를 제어할 방법을 모른다며 종말을 피한다 해도 [[templars|템플 기사단]]과의 싸움은 계속될 것이라고 한다. 션이 카이로 박물관에 전시된 다른 동력원을 찾자, 윌리엄은 데스몬드에게 열쇠를 찾아야 하니 여기 있으라며 카이로에는 자신이 가겠다고 한다. 크로스는 어떡하느냐는 데스몬드에게 윌리엄은 아무 일도 없을 것이라며 곧 돌아오겠다고 한다.",
        links: [],
        sources: at(AC3_P23, [23, 1294])
      },
      {
        id: "ev-ac3-early-december-emails", year: 2012, yearVerified: true, month: 12, day: 7, game: "ac3",
        title: "12월 초의 이메일",
        brief: "이진수 발신자는 인간을 동물에서 한 걸음도 나아가지 못한 존재라고 깎아내린다. [[william-m|윌리엄]]은 이집트에 가는 게 위험하다는 걸 알지만 마지막 전력 공급원을 얻을 기회라며 조심하겠다고 쓴다.",
        summary: "[[desmond|데스몬드]]가 [[grand-temple|사원]]에서 받은 메일들이다. 2012년 12월 7일 발신자가 이진수로 표시된 '너에 대해' 메일은 너는 불쌍하고 단순한 개체이며 동물에서 한 걸음도 나아가지 못했다고, 우리에게는 육감이 있었고 우리는 초월자였지만 너는 초월자인 척할 뿐이며 너의 책략은 거짓말이라고 한다. 12월 8일 [[william-m|윌리엄 마일즈]]는 '걱정 마라'라는 메일에서 자신이 이집트로 가는 게 위험하다고 생각하는 걸 알고 있으며 이미 크로스가 기다리고 있더라도 놀라지는 않겠지만, 선택지가 얼마 없으니 이게 마지막 전력 공급원을 얻을 기회라면 얻어야 한다고, 충분히 조심하겠다며 네가 태어나기 전부터 그 개자식들과 싸워 왔다고 쓴다.",
        links: ["daniel-cross"],
        sources: at(AC3_MOD, [7099, 7131])
      },
      {
        id: "ev-ac3-return-to-abstergo", year: 2012, yearVerified: true, month: 12, dateGuess: true, game: "ac3",
        title: "앱스테르고로 돌아가다",
        brief: "[[william-m|윌리엄]]이 [[abstergo|앱스테르고]]에 잡혀가자 [[desmond|데스몬드]]는 홀로 이탈리아의 앱스테르고에 잠입한다. 발작을 일으킨 크로스를 처치하고, 선악과로 경비병들을 제압한 뒤 [[warren-vidic|비딕]]을 처치하고 아버지를 구한다.",
        summary: "[[rebecca-crane|레베카]]는 [[desmond|데스몬드]]에게 아버지가 [[abstergo|앱스테르고]]에 잡혀갔다고 알리고, [[shaun-hastings|션]]은 데스몬드를 잡아 두었던 이탈리아의 그곳이라고 한다. 레베카가 보여 준 영상에서 [[warren-vidic|비딕]]은 데스몬드에게 서로의 목적이 다르다는 것이 명백해졌다며, 선악과를 주면 아버지를 아무런 위해 없이 돌려보내 주겠고 거부해도 돌려보내긴 하겠지만 많이 망가질 것이라고 한다. 데스몬드의 독백에 따르면 그는 이런 일이 일어날 줄은 알았지만 이렇게 빠를 줄은 몰랐고, 앱스테르고가 앞으로 일어날 일을 알고 있는지, 어쩌면 그들은 모든 것을 불사르고 새로운 세상을 세우려고 세상의 종말을 원하는지도 모른다고 생각했다. 일행은 다른 동력원을 찾고 아버지 문제는 제쳐 두자고 논의했고 아버지도 그러길 바랄지 모르지만, 데스몬드는 그럴 수 없었다. 목숨을 걸어야 하겠지만 아버지의 죽음을 외면할 수는 없다고, 그 바보 개자식이 바로 우리 아버지라고 했다. 앱스테르고에 들어간 데스몬드는 경비병에게 제 발로 걸어 들어가겠다고 하고, 비딕은 실험체를 체포하라고 한다. 레베카의 안내로 위층을 오르던 데스몬드는 [[daniel-cross|다니엘 크로스]]와 마주친다. 크로스는 선악과를 내놓으라며 총이 있는 자신 앞에서 칼 한 자루만 들고 다니느냐고 하다가, 갑자기 지금은 아니라며 아직 할 일이 남았다고 중얼거리고 꺼지라고 외치며 발작한다. 데스몬드는 크로스를 처치한다. 비딕은 협조를 구하고자 초대했건만 폭력으로만 대응한다며 자신은 데스몬드를 보호하고 그의 기억을 연구하고 싶었다고 하고, 최강의 부대에게 데스몬드를 죽이고 선악과를 가져오라고 명령한다. 비딕의 사무실에서 비딕은 다니엘은 자신에게 아들 같은 존재였고 병약하긴 했지만 전도유망하고 능력도 뛰어났다며, 선악과도 그랬고 [[lucy-stillman|루시]]도 그랬듯이 데스몬드가 우리에게서 빼앗아 갔다고 한다. 그는 우리는 세상을 돕고 구원하려 했는데 데스몬드가 계속 방해하고 있으며, 너희는 우리가 악당이라는 잘못된 믿음에 사로잡혀 있지만 우리는 삶을 풍요롭게 만들고 사람들을 바꿔 놓았다고 한다. 비딕이 이곳을 통제하는 건 자신이라며 선악과를 넘기라고 하자, 데스몬드는 선악과를 꺼내 들고, 경비병들은 서로를 쏘아 쓰러진다. 데스몬드는 비딕을 처치하고 [[william-m|윌리엄 마일즈]]를 구한다. 윌리엄은 겨우 자기 하나 구하려고 왜 위험을 감수했느냐고 한다.",
        links: ["animus"],
        sources: at(AC3_P27, [18, 815])
      },
      {
        id: "ev-ac3-temple-juno-stories", year: 2012, yearVerified: true, month: 12, dateGuess: true, game: "ac3",
        title: "사원이 들려주는 이야기",
        brief: "사원을 둘러보는 [[desmond|데스몬드]]에게 [[juno|주노]]는 최초 문명이 종말을 막으려 시도했다가 실패한 방법들을 들려준다. 데스몬드는 자신이 [[lucy-stillman|루시]]를 죽였다고 털어놓고, 주노는 열쇠를 찾으라고 재촉한다.",
        summary: "[[grand-temple|사원]]으로 돌아온 [[desmond|데스몬드]]에게 [[william-m|윌리엄 마일즈]]는 반갑다고 하고, 데스몬드는 [[warren-vidic|비딕]]을 죽여서 [[abstergo|앱스테르고]]를 저지할 수 있겠느냐고 묻는다. 윌리엄은 그가 [[animus|애니머스]]의 선구자이지만 그들에게는 수십 년간 축적된 기술이 있어 대신할 사람은 얼마든지 있으며, 크로스는 문제아였으니 죽음을 애도할 사람은 없고 근래에는 자산이라기보다 상징적인 존재에 불과했다고 한다. 윌리엄은 앱스테르고에 잡혀 있을 때 비딕이 자신을 애니머스에 넣으려 했지만 화면의 전송을 방해하고 가만히 있는 등의 방법으로 저항했으며, 놈들이 기억을 추출해 분석하는 법을 연구하고 있으니 이 장소를 찾게 될지도 모르지만 확실한 것은 저 문을 열어야 한다는 것이라고 한다. 데스몬드가 이 일이 잘 끝나면 집에 오셨으면 한다고 하자 윌리엄은 그럼 정말 좋겠다고 하고, 거의 끝나 간다며 지금은 집중하자고 한다. [[shaun-hastings|션]]은 사원에 만나를 만드는 기계가 있었다며 맛은 종이 맛이었다고 하고, 지난 2주 동안 매일 태양의 플레어가 점점 커지고 있어 오래된 인공위성이 고장 나기 시작했고 국제 우주 정거장의 승무원들이 복귀한다는 소문도 있으며 지상의 발전소와 변전소에도 보호 장치를 완료했다고 한다. 그는 플레어와 입자 방출이 지자기장에 혼선을 주면서 지진 활동이 발생하는 것 같다고 하고, 데스몬드에게 [[ratonhnhaketon|코너]] 쪽 일을 끝내는 게 좋겠다고 한다. 데스몬드가 사원을 둘러보는 동안 [[juno|주노]]의 목소리가 들려준다. 먼저 온 자들은 네 개의 탑을 세워 태양의 분노를 이곳으로 끌어와 해소하려 했지만 수천 년이 지나도 끝마치지 못했고, 세상을 감쌀 방어막을 만들려 했지만 절반, 4분의 1 크기로도 만들 수 없었다. 생각이 현실이 되는 원리를 이용해 하늘로 보낸 장치로 '우리의 안위를 살피소서'라는 생각을 통일시키려 했지만 지속적으로 제어할 방법이 없었다. 과거를 바꾸려 했지만 방법을 찾을 수 없어 대신 미래를 보려 했고, 결과는 언제나 같았지만 [[minerva|미네르바]]만은 남아 관찰을 멈추고 여러 시간대에 걸쳐 당신을 불렀으며 당신만이 찾을 수 있는 곳에 메시지를 숨겨 두었다. 데스몬드가 협박도 경고도 지긋지긋하다며 바라는 게 뭐냐고 외치자, 윌리엄은 '거기서 또 네피림 후손 아낙 자손들의 거인을 보았나니 우리는 스스로 보기에도 메뚜기 같으니'라는 구절을 인용하며 갓난아기나 메뚜기에게 설명하려 하는 모습을 상상해 보라고, 신의 의지는 불가해한 것이라고 한다. 데스몬드는 자신이 [[lucy-stillman|루시]]를 죽였다며, 그녀가 살아 있으면 어떤 일이 일어나는지 보았고 강한 힘이 만류했지만 자신이 선택해서 저지른 일이라고, 저 문 너머에 있는 것이 무엇이든 주노에게 득이 되는 것이라고 한다. 이어 주노는 춥고 어두운 세상이 찾아오자 스스로를 바꾸려 했고, 남편 아이타가 자원했지만 그는 기계에 묶이게 되어 육신은 살아 있지만 정신은 불안정해졌으며 몇 주, 몇 달을 애원했다고 한다. 또 더 강한 새 그릇을 만들어 담기는 쉬웠지만 결국 그것도 폐기했다며, 그들의 선택이 옳았는지 의문을 품었다고 한다. [[rebecca-crane|레베카]]는 잠들어 있던 무언가를 깨운 걸지도 모른다고 하고, 데스몬드는 저들이 수많은 해결책을 시도했지만 성공하지 못했고 어느 시점에서 이곳을 떠나야 했다고 한다. 주노는 그들이 방법을 찾았지만 너무 늦었고, 당신에게는 시간이 있으니 봉인하여 지켜 내라고, 지금은 그것이 당신을 막고 있으니 열쇠를 찾아 과거를 돌아보라고 한다.",
        links: [],
        sources: at(AC3_P27, [870, 2340])
      },
      {
        id: "ev-ac3-before-final", year: 2012, yearVerified: true, month: 12, dateGuess: true, game: "ac3",
        title: "마지막 세션을 앞두고",
        brief: "마지막 세션을 앞두고 [[desmond|데스몬드]]는 [[subject-16|실험체 16]]을 '클레이'라고 바로잡는다. [[rebecca-crane|레베카]]는 크로스가 [[bleeding-effect|혼입 효과]]로 무너졌다고 이야기하고, 일행은 일이 끝나면 휴가를 가자고 한다.",
        summary: "[[rebecca-crane|레베카]]가 실험체 16호라고 하자 [[desmond|데스몬드]]는 실험체가 아니라 클레이라고 바로잡는다. 레베카가 클레이는 [[george-washington|워싱턴]]이 [[templars|템플 기사단]]이라고 하지 않았느냐고 묻자, [[shaun-hastings|션]]은 그건 워싱턴이 선악과와 접촉했던 것을 가리킨 것이며 클레이가 묘사한 모습으로 보아 그 사건은 [[ratonhnhaketon|코너]]와 상관없는 훨씬 나중의 일이고 그 이상은 추측이라고 한다. [[abstergo|앱스테르고]]로 돌아간 소감을 묻는 레베카에게 데스몬드는 살아서 나올 줄 몰랐다며 [[daniel-cross|크로스]]가 발작하지 않았다면 자신이 죽었을 것이라고 한다. 레베카는 크로스가 처음 만났을 때부터 [[bleeding-effect|혼입 효과]]의 징후를 보였고, [[animus|애니머스]] 없이도 과거와 현재를 오가며 가끔 폭력적으로 변했으며, 많은 치료법으로 증상을 제어했다고 생각했지만 앱스테르고에 돌아가 버렸다고 한다. 자신에게도 그런 일이 일어날까 걱정하는 데스몬드에게 레베카는 크로스는 애니머스 안에서 자라 너무 심하게 노출되었다며 우리가 지켜 주겠다고 한다. 레베카가 일이 끝나면 축하 겸 휴가를 가자고 하자 데스몬드는 좋다고 하고, 션은 이탈리아, 브라질, 미국을 몇 주 동안 다녀 놓고 관광이 부족하냐고 농담한다. [[william-m|윌리엄 마일즈]]는 데스몬드에게 이제 마지막이라며 자신은 알 수 있다고 한다.",
        links: [],
        sources: at(AC3_P27, [2160, 2382])
      },
      {
        id: "ev-ac3-december-emails", year: 2012, yearVerified: true, month: 12, game: "ac3",
        title: "12월의 이메일",
        brief: "12월의 메일들. [[rebecca-crane|레베카]]는 살고 싶다고 쓰고, [[shaun-hastings|션]]은 [[abstergo|앱스테르고]]의 '눈' 발사가 무기한 연기됐지만 사원의 문이 열릴 때까지 48시간도 남지 않았다고 알린다.",
        summary: "[[desmond|데스몬드]]가 [[grand-temple|사원]]에서 받은 메일들이다. 2012년 12월 12일 [[rebecca-crane|레베카]]는 열쇠를 못 찾거나 때를 놓치면 어쩌나, 여기 있는 것들이 소용없다면 무엇이 달라지겠느냐며, 최초의 문명은 자신들을 구원하려다 실패했고 이 장소는 폐쇄되었으며 우리를 이곳으로 이끈 사람들은 사라졌다고, 다 소용없을 것 같아 걱정이 되고 살고 싶다고 쓴다. 12월 14일에는 발신자가 이진수로 표시된 메일이 와서, 감정을 주체 못 해서 미안하다며 정말 오랜만에 이런 기분을 느낀다고, 이곳에 너무 오래 있었다며 곧 내가 약속한 것들을 보게 될 것이니 서둘러 열쇠를 찾아 이곳의 동력을 복구시키라고 한다. 12월 19일 [[shaun-hastings|션]]은 좋은 소식과 나쁜 소식이 있다고 하고, [[william-m|윌리엄 마일즈]]가 이럴 시간은 없다고 하자 크리스마스 분위기 좀 내 보려 했을 뿐이라며, 좋은 소식은 [[abstergo|앱스테르고]]의 눈 발사가 무기한 연기된 것이고 [[warren-vidic|비딕]]의 죽음과 에덴의 사과가 아직 우리 손에 있어 그들은 날짜를 맞출 수 없었으며 그들을 지휘할 사람도 없다는 것, 그 인공위성의 위협에서는 일단 벗어났다고 쓴다. 나쁜 소식은 사원의 문이 열릴 때까지 48시간도 안 남았다는 것으로, 21세기의 끝이 보인다는 뜻이고 사실 앱스테르고의 눈보다 더 최악이며, 자신 생각엔 그 문이 안 열리는 게 우리 모두에게는 더 좋다고 쓴다.",
        links: ["eye-abstergo-satellite"],
        sources: at(AC3_P30, [55, 120])
      },
      {
        id: "ev-ac3-ending", year: 2012, yearVerified: true, month: 12, dateGuess: true, game: "ac3",
        title: "종말을 막다",
        brief: "[[desmond|데스몬드]]는 묘지에서 찾은 부적으로 마지막 문을 연다. [[minerva|미네르바]]는 [[juno|주노]]를 풀어 주면 안 된다고 경고하지만, 데스몬드는 장치에 손을 대 목숨을 바쳐 세상을 구한다. 풀려난 주노는 '이제 내가 나설 차례'라고 말한다.",
        summary: "[[desmond|데스몬드]]는 열쇠가 어디 있는지 안다고 하고, 일행은 농장의 묘지에서 부적을 찾아낸다. [[grand-temple|사원]]으로 돌아온 데스몬드가 원형 장치에 부적을 끼우자 빛의 장벽이 사라지고, 일행은 길 끝의 구형 장치에 이른다. [[juno|주노]]는 결국 왔구나, 우리의 이야기를 알고 있겠지라며 너의 손길이 세상을 구할 불꽃이라고 하지만, [[minerva|미네르바]]가 나타나 잠깐 기다리라고, 절대 그녀를 풀어 줘서는 안 된다고 한다. 미네르바는 우리가 세상을 구하려 할 때 주노는 그 대신 세상을 정복하려 했고, 그 계획을 실행하기 위해 우리의 방법을 연구했으며, 우리를 도울 눈을 만들었지만 그녀는 자신의 목적을 위해 그것을 이용했다고 한다. 그리고 우리는 떠났고 당신을 불러 작업을 재개하려 했지만 그녀는 살아남아 견디어 냈다며, 수 세기 동안 [[jupiter|티니아]]와 자신은 문명의 불꽃을 다시 살릴 수 있다는 희망을 안고 세상을 돌았고, 힘을 가졌지만 결국 죽고 말 것이었다고 한다. 미네르바는 당신은 종말을 막을 수 없으니 살아남으라고 하고, 주노는 거짓말이라며 받침대와 접촉해야만 세상을 구할 수 있다고 한다. 미네르바가 그녀를 해방시키느니 세상이 멸망하는 것이 낫다고 하자, 주노는 그럼 그에게 보여 주라고 하고, 데스몬드는 보여 달라고 한다. 주노가 보여 준 미래에서 땅은 갈라지고 하늘에서 불이 떨어지며, 그것은 종말의 시작을 예고할 뿐이고 어둠이 뒤따른다. 데스몬드는 살아남은 자들의 상징이 되어 희망과 지식, 투지로 재건의 영감을 불어넣지만, 평범한 인간이라 세상에서 사라지고 영웅으로, 나중에는 전설로, 시간이 흐르면 신격화된다. 선의로 남긴 기록은 사악하게 쓰여 삶을 고양시키려던 것들이 삶을 빼앗는 데 이용되고, 종말은 다시 시작된다. 미네르바는 저들이 인류를 노예로 삼을 것이라고 하고, 주노는 우리가 떠난 이후 세상엔 고통과 공포만 남았다고 한다. 데스몬드는 그만하라며, 주노가 아무리 무서운 계획을 세워도 우리가 막겠지만 당신의 대안은 가망이 없다고 한다. 미네르바는 그녀를 해방시키면 당신은 끝장이라고 하고, 주노는 오래 걸리지 않으며 고통은 없다고 한다. 데스몬드는 결정은 내려졌다고 하고, 미네르바는 이 실수의 결과는 살아서도 죽어서도 안고 가게 될 것이라고 한다. 데스몬드는 일행에게 가능한 멀리 도망치라고 하고, 같이 가자며 다른 방법을 찾아보자는 [[william-m|윌리엄]]에게 시간이 없다며 이미 시작됐다고, 자신은 지금 당장 시작할 테니 가라고 한다. 데스몬드가 장치에 손을 대자 강렬한 빛이 그의 몸을 꿰뚫고, 그는 쓰러진다. 라디오에서는 세계 전역에 북극광 같은 것이 나타났고, 화산대 전역에서 지진 활동이 일어났으며, 인공위성과 변전소가 기능을 멈추고 세계적으로 정전이 발생했지만 상황이 줄어들고 있다는 소식이 나온다. 사원에서 풀려난 주노는 네가 할 일을 잘 해 주었다, 데스몬드라며 이제 내가 나설 차례라고 한다.",
        links: [],
        sources: at(AC3_P30, [17, 1102])
      },
      {
        id: "ev-acl-aveline-brotherhood", year: 1759, yearVerified: true, game: "acl",
        title: "아블린의 암살단 입단",
        summary: "어쌔신 크리드: 리버레이션 도입부의 [[abstergo|앱스테르고]] 화면에서 언급된다. 화면에 뜬 [[aveline|아블린 드 그랑프레]]의 소개에 따르면 그녀는 [[new-orleans|뉴올리언스]]에서 태어났고, 프랑스계와 아프리카계 혈통이며, 1759년 [[assassins|암살단]]에 들어갔다. 한글 자막은 아블린을 두 신분 사회에 걸쳐 있는 18세기의 암살자라고 소개한다.",
        links: [],
        sources: at(ACL_P1, [80, 100])
      },
      {
        id: "ev-acl-nightmare", year: 1765, month: 1, day: 16, game: "acl",
        title: "악몽",
        brief: "[[aveline|아블린]]은 시장에서 어머니를 잃어버린 어린 시절의 악몽에서 깨어나 새어머니의 위로를 받는다. 어머니가 남긴 목걸이를 보며 어머니를 그리워하다가, 밤에 암살자 옷을 갖춰 입는다.",
        summary: "어린 [[aveline|아블린]]이 노예 시장에서 어머니를 찾아 헤매다 경비병에게 쫓기는 꿈을 꾼다. 꿈속에서 노예 상인은 노예를 농장 일에 딱 맞다며 팔고 있고, 아블린은 엄마를 부르며 낯선 여자의 팔을 붙잡는다. 비명을 지르다 깨어난 아블린을 새어머니가 달래며, 너는 내 친딸이나 다름없다고 한다. 혼자 남은 아블린은 목걸이를 꺼내 보며 엄마도 나를 걱정할지, 나를 잊어버린 건 아닐지, 아니면 사라진 것일지 생각하고, 밤에는 자는 일 말고도 할 수 있는 일이 많다며 암살자 옷을 갖춰 입는다.",
        links: [],
        sources: at(ACL_P1, [137, 370])
      },
      {
        id: "ev-acl-plantation", year: 1765, month: 1, day: 16, game: "acl",
        title: "노예가 사라지는 농장",
        brief: "노예가 자꾸 사라지는 농장을 조사하라는 편지를 받은 [[aveline|아블린]]은 노예로 변장해 농장에 숨어든다. 헛간에 갇힌 [[therese|테레즈]]를 찾아내고, 그녀를 가둔 농장 주인의 아들과 경비병들을 쓰러뜨린 뒤 테레즈를 데리고 빠져나온다.",
        summary: "[[aveline|아블린]]이 받은 편지에는 노예가 자꾸 사라지는 농장을 발견했는데 농장 주인은 탈출했다고 보고했지만 도망친 흔적은 없다며, 노예로 변장하면 안으로 들어가 조사할 수 있고 노예 복장이 준비된 의상실이 대성당 꼭대기에서 보일 것이라고 적혀 있다. 아블린은 노예 옷으로 갈아입고 농장으로 가는 수레에 숨어 들어간다. 농장의 노예는 형제들과 이모, 그리고 오늘은 막내 여동생 [[therese|테레즈]]가 사라졌다며 도망친 것이 아니라 끌려간 것이라고 한다. 헛간에서 테레즈를 찾아낸 아블린이 주인이 그랬느냐고 묻자 테레즈는 도련님이라고 답하고, 들이닥친 농장 주인의 아들은 헛간에 쥐새끼가 들어왔다며 경비병을 부른다. 아블린은 그들을 쓰러뜨리고, 더는 견딜 수 없다는 테레즈에게 이제 끝났다며 그녀를 데리고 농장을 빠져나온다.",
        links: ["new-orleans"],
        sources: at(ACL_P1, [377, 480], [480, 790])
      },
      {
        id: "ev-acl-safe-house", year: 1765, month: 1, day: 16, game: "acl",
        title: "새어머니의 도움",
        brief: "새벽에 돌아온 [[aveline|아블린]]은 크게 다친 노예를 구했다며 새어머니에게 도움을 청하고, 새어머니는 화를 내면서도 그녀를 돕는다. 점심 자리에서 [[philippe-de-grandpre|아버지]]는 [[gerald-blanc|블랑]]이 창고 일로 아블린의 도움을 원한다고 전한다.",
        summary: "새벽에 혼자 돌아온 [[aveline|아블린]]을 새어머니가 꾸짖자, 아블린은 산책하다가 크게 다친 여자 노예를 발견했다며 마차에 태워 바깥에 두었다고 털어놓는다. 새어머니는 그 노예가 아블린의 경솔함 때문에 이미 곤경에 빠졌다고 화를 내면서도 가능한 한 그녀를 돕겠다며, 서둘러 마을에 가서 새 옷을 사 오라고 한다. 옷을 사 온 아블린에게 [[philippe-de-grandpre|아버지]]는 점심에 늦었다며 숙녀라기보다 씩씩한 사내 같다고 하고, [[gerald-blanc|블랑]] 씨가 창고 일로 그녀의 도움을 청한다고 전한다. 새어머니가 블랑이 아블린에게 청혼이라도 해야 한다는 투로 말하자 아블린은 일이 재미있을 것 같다고 하고, 아버지가 자리를 뜨자 새어머니는 아블린의 친구를 위해 할 수 있는 조치는 모두 취했다고 알린다.",
        links: ["therese"],
        sources: at(ACL_P1, [785, 1044])
      },
      {
        id: "ev-acl-stolen-cargo", year: 1765, month: 1, day: 29, game: "acl",
        title: "사라진 화물",
        brief: "[[philippe-de-grandpre|아버지]] 회사의 화물이 한 달에 두 번째로 사라지자 [[aveline|아블린]]은 [[gerald-blanc|블랑]]을 따라가 [[maxent|생 막생]]의 이야기를 엿듣는다. 선장 [[dominguez|카를로스 도밍게스]]를 꾀어 문서를 훔친 그녀는 화물이 창고 두 곳에 숨겨진 것을 알아내 되찾는다.",
        summary: "[[aveline|아블린]]의 [[philippe-de-grandpre|아버지]]는 창고에서 이번 달만 벌써 두 번째로 화물이 없어졌다며 화를 내고, [[gerald-blanc|블랑]]은 [[maxent|생 막생]]에게 직접 조사해 보겠다고 한다. 블랑을 따라간 아블린은 생 막생이 어떤 악마 같은 놈이 자신으로 변장해 서명까지 흉내 냈다며 선원들이 뇌물을 받았다면 선장은 더할 것이라고 하는 말을 엿듣는다. 아블린은 배에 올라 선장 [[dominguez|카를로스 도밍게스]]에게 조용한 곳에서 이야기하자고 하고, 생 막생의 배에서 무슨 일이 있었는지 묻는다. 도밍게스는 화물은 가야 할 곳에 제대로 도착할 것이라며 와인을 따르고, 그 사이 아블린은 문서를 훔쳐 나와 물건이 창고 두 곳에 나뉘어 숨겨져 있다는 것을 알아낸다. 창고에서 물건을 되찾자 생 막생은 아블린에게 고마워하며 아버지에게 이번 일로 보답하겠다고 한다.",
        links: ["new-orleans"],
        sources: at(ACL_P1, [1044, 1310], [1310, 1506])
      },
      {
        id: "ev-acl-de-ferrer", year: 1765, month: 2, day: 4, game: "acl",
        title: "라파엘 호아킨 드 페레",
        brief: "[[gerald-blanc|블랑]]은 [[dominguez|도밍게스]]의 배에서 나온 문서에서 [[de-ferrer|라파엘 호아킨 드 페레]]의 이름을 알아보고, 그가 오늘 저녁 총독 저택의 만찬에 온다고 알린다. [[aveline|아블린]]은 근처 집을 의상실로 사고 저택 부엌의 열쇠를 손에 넣는다.",
        summary: "[[gerald-blanc|블랑]]은 [[aveline|아블린]]의 [[philippe-de-grandpre|아버지]]에게 화물이 제때 도착할 것이라고 알리고, 아버지는 수호천사가 있는 모양이라는 말에 자리를 비켜 준다. 블랑은 아블린이 선장의 배에서 찾은 문서에서 이 일의 배후인 [[de-ferrer|라파엘 호아킨 드 페레]]라는 이름을 알아봤다며, 여기서 무슨 일을 하는지는 모르지만 단순한 도둑질은 아니라고 한다. [[agate|아가테]]의 연락책에 따르면 그는 오늘 저녁 총독 저택의 만찬에 참석할 예정이다. 블랑은 총독 저택 근처에 매물로 나온 집을 의상실로 쓰라며 돈을 건네고, 아블린은 그 집을 사서 노예 옷으로 갈아입은 뒤 저택의 하인을 미행해 부엌 열쇠를 손에 넣는다.",
        links: [],
        sources: at(ACL_P1, [1506, 1839])
      },
      {
        id: "ev-acl-dabbadie", year: 1765, month: 2, day: 4, game: "acl",
        title: "다바디 총독 암살",
        brief: "[[aveline|아블린]]은 총독 [[dabbadie|다바디]]와 [[de-ferrer|페레]]가 스페인으로의 식민지 양도와 인력 제공을 두고 거래하는 것을 엿듣는다. [[templars|템플 기사단]]이 식민지를 프랑스 영토로 지킬 것이라는 총독을 쓰러뜨리지만 페레의 계획은 알아내지 못한다.",
        summary: "총독 저택에서 [[aveline|아블린]]은 [[de-ferrer|페레]]와 총독 [[dabbadie|다바디]]의 대화를 엿듣는다. 페레는 스페인인들을 장악하면 진정한 목적을 달성할 힘을 얻을 것이라며 인력을 제공해 주면 산토도밍고에서와 같은 일은 다시 일어나지 않을 것이라고 하고, 총독은 원활한 식민지 양도를 위해 최선을 다하고 인원도 필요한 만큼 제공하겠지만 자신은 총독의 자리를 지켜야 한다고 한다. 페레는 만찬으로 돌아가며 오늘은 [[assassins|형제단]]의 죽음을 위해 건배하자고 한다. 아블린은 총독을 쓰러뜨리고, 당신은 [[templars|템플 기사단]]과 결탁해 선량한 식민지 주민들을 희생시키려 했다고 말한다. 총독은 기사단은 미래이며 템플 기사단이 식민지를 프랑스 영토로 지킬 것이라고 하지만, 아블린은 템플 기사단은 식민지를 템플 기사단의 것으로 지킬 뿐이라며 페레가 왜 일꾼을 원하는지 묻는다. 총독은 아무것도 모른다며 들고일어나기 쉬운 노예와 부랑자를 보냈을 뿐이라고 하고 숨을 거둔다. 경비병들이 총독이 살해당했다고 외치는 가운데 아블린은 저택을 빠져나간다.",
        links: [],
        sources: at(ACL_P1, [1839, 2214])
      },
      {
        id: "ev-acl-agate-letter", year: 1765, yearVerified: true, game: "acl",
        title: "스승의 부름",
        summary: "어쌔신 크리드: 리버레이션 영상의 [[animus|애니머스]] 메모리 정보에 따르면 [[aveline|아블린]]이 [[dabbadie|다바디]] 총독을 제거하고 2년이 흘렀고, 그동안 아블린은 [[de-ferrer|페레]]의 흔적을 전혀 찾지 못했지만 그의 계획은 여전히 [[new-orleans|뉴올리언스]] 사람들을 위협하고 있다. 스승 [[agate|아가테]]는 편지에서 벌집이 계속 자라고 있어 그동안 안전을 생각해 두었지만 이제 찾아서 치워 버릴 때가 온 것 같다며, 잠재력을 활용해 자신을 찾아오라고 한다. 아블린은 단서를 따라 습지 깊은 곳의 아가테를 찾아간다.",
        links: ["louisiana-bayou"],
        sources: at(ACL_P2, [30, 215])
      },
      {
        id: "ev-acl-false-mackandal", year: 1766, game: "acl",
        title: "가짜 마칸달",
        summary: "[[agate|아가테]]는 [[aveline|아블린]]에게 습지 깊은 곳에서 위험한 사기꾼 하나가 스스로를 [[francois-mackandal|프랑수아 마칸달]]이라고 부르며 세력을 넓히고 있다고 알린다. 그 이름은 아가테가 일생을 바쳤던 [[assassins|형제단]]의 지도자이자 사제였던 그의 스승의 이름이다. 아가테는 이 자가 누구이며 누구의 명령을 받는지 밝혀내라고 하고, 스승은 독의 달인이었다며 그가 쓰던 바람총을 아블린에게 건넨다. 멀리서 다트 한 발만 쏘아도 사람을 쓰러뜨릴 수 있어 들키지 않고 접근할 때 더욱 치명적인 무기다.",
        links: [],
        sources: at(ACL_P2, [215, 379])
      },
      {
        id: "ev-acl-smugglers", year: 1766, game: "acl",
        title: "밀수꾼 엘리즈와 루시용",
        brief: "[[baptiste|가짜 마칸달]] 일당이 습지의 밀수 사업을 빼앗으려 하자, [[aveline|아블린]]은 협박당하던 밀수꾼 [[elise-lafleur|엘리즈 라플뢰르]]와 [[roussillon|루시용]]을 돕는다. 그 대가로 엘리즈는 마칸달 일당의 본거지를 찾는 일을 돕기로 한다.",
        summary: "[[agate|아가테]]는 [[baptiste|가짜 마칸달]]이 추종자를 모아 습지의 밀수 사업을 차지하려 한다며, 습지를 손바닥처럼 잘 아는 밀수꾼 [[elise-lafleur|엘리즈 라플뢰르]]의 도움을 받으라고 한다. 밀수꾼들의 은신처에서는 마칸달의 부하들이 강을 포기하든지 죽을 때까지 고문을 당하라고 협박하고 있고, 엘리즈와 [[roussillon|루시용]]은 맞선다. [[aveline|아블린]]은 부하들을 처치하고 자신은 [[francois-mackandal|프랑수아 마칸달]]이라고 자칭하는 자를 끝장내려 한다고 밝힌다. 루시용은 우리와 딱 맞는 분이라며 엘리즈를 소개하고, 아블린이 그들의 땅을 되찾도록 돕겠다고 하자 엘리즈는 놈들의 본거지가 습지 곳곳에 흩어져 있다며 돕기로 한다.",
        links: ["louisiana-bayou"],
        sources: at(ACL_P2, [379, 797])
      },
      {
        id: "ev-acl-acolyte", year: 1766, game: "acl",
        title: "충실한 추종자",
        brief: "[[elise-lafleur|엘리즈]]와 카누로 습지를 지나던 [[aveline|아블린]]은 마칸달 일당이 스페인인 총독이 온 무렵부터 나타났다는 이야기를 듣는다. 난파선 근처의 본거지에서 추종자를 처치하고, 성스러운 의식이 다가온다는 마칸달의 편지를 찾는다.",
        summary: "[[elise-lafleur|엘리즈]]는 카누를 빌려주며 [[aveline|아블린]]과 함께 습지를 지난다. 엘리즈는 밀수꾼이라는 말이 너무 심하다며 노예 상인들도 상인이라고 불리지 않느냐고 하고, 마칸달 일당은 스페인인 총독이 왔을 때부터 나타났다고, 우연이라고 보기엔 너무 잘 맞아떨어진다고 한다. 놈들은 근처의 난파선 근처에 본거지를 만들었고 다른 본거지는 조금 떨어져 있다. 도중에 덤벼든 악어를 아블린이 잡자 엘리즈는 악어 알을 그녀에게 준다. 아블린은 난파선 근처의 본거지에서 추종자를 처치하고, 성스러운 의식의 날이 다가오고 있으니 믿음이 깊은 자를 모으며 다음 지시를 기다리라는 마칸달의 편지를 찾는다.",
        links: ["louisiana-bayou"],
        sources: at(ACL_P2, [797, 1125])
      },
      {
        id: "ev-acl-second-camp", year: 1766, month: 6, day: 23, game: "acl",
        title: "두 번째 본거지",
        brief: "두 번째 본거지의 추종자에게서 의식이 성 요한 기념일 전야에 열린다는 편지를 찾은 [[aveline|아블린]]은, 장소를 알아내려고 [[roussillon|루시용]]의 부탁대로 [[houngan|산단헤의 주술사]]에게 약초를 전하러 간다.",
        summary: "[[elise-lafleur|엘리즈]]는 마칸달이 의식을 준비하는 것은 권력 때문이라며, 영혼을 부린다는 걸 보여 주면 사람들은 그가 시키는 건 뭐든지 한다고 한다. 두 번째 본거지 앞에서 엘리즈는 그곳 사람들이 [[san-danje|산단헤]]에서 일하던 탈출한 노예들이라고 알아보고, 자신을 습격했던 남자들도 산단헤 출신이라며 [[roussillon|루시용]]은 그들을 고용하는 걸 좋아하지 않았지만 결국 받아들였다고, 해치지 말아 달라고 부탁한다. [[aveline|아블린]]은 추종자를 처치하고 준비가 완료되었으며 의식은 성 요한 기념일 전야에 시작된다는 편지를 찾는다. 오늘 밤 의식이 열리지만 장소를 모른다는 아블린에게 루시용은 산단헤에 습지의 모든 일을 꿰뚫고 있는 [[houngan|주술사]]가 산다며, 엘리즈를 시켜 보냈지만 깜박하고 두고 간 약초를 전해 주라고 한다.",
        links: [],
        sources: at(ACL_P2, [1125, 1522])
      },
      {
        id: "ev-acl-baptiste", year: 1766, month: 6, day: 23, game: "acl",
        title: "밥티스트의 최후",
        brief: "주술사에게서 해독제를 받은 [[aveline|아블린]]은 폰차트레인 호숫가의 의식에 숨어들어 [[baptiste|가짜 마칸달]] 밥티스트를 쓰러뜨린다. 그는 마칸달이 자신의 스승이자 암살자였고 [[agate|아가테]]가 제자였다며, 아블린의 목걸이가 아가테를 배신하게 만든 도둑 여자의 것과 같다고 한다.",
        summary: "[[houngan|주술사]]는 마칸달이 [[san-danje|산단헤]] 사람들에게 사악한 영향력을 끼치고 있다며 그의 냄새가 폰차트레인 호숫가에서 난다고 알려 주고, 한번 찔리면 돌이킬 수 없는 독침에 대비해 해독제를 준다. 카누로 가는 길에 [[elise-lafleur|엘리즈]]는 [[roussillon|루시용]]이 예전에 자신의 목숨을 구해 주어 보답하려고 그의 사업을 도왔다고 이야기한다. 의식 장소에서 [[de-ferrer|페레]]는 가짜 마칸달을 밥티스트라고 부르며 네 스승에 대해서는 너무도 잘 알고 있으니 누구를 섬기는지 명심하라고 한다. 노예로 변장해 숨어든 [[aveline|아블린]]은 [[baptiste|밥티스트]]의 독침에 맞지만 해독제 덕분에 버틴다. 밥티스트는 아블린의 바람총이 자신이 만든 최고의 작품 중 하나이며 비겁한 [[agate|아가테]]가 훔쳐 달아났다고 하고, 아가테는 한때 자신의 제자였다고, [[francois-mackandal|프랑수아 마칸달]]은 자신의 스승이자 암살자였지만 한 여자가 배신하는 바람에 죽었다고 말한다. 아블린에게 쓰러진 밥티스트는 아가테가 처음 자신을 배신한 것도 그 도둑 여자 때문이었다며, 아블린의 목걸이가 그 여자가 하고 있던 목걸이와 똑같다고 한다.",
        links: ["louisiana-bayou"],
        sources: at(ACL_P2, [1522, 2119])
      },
      {
        id: "ev-acl-citizen-e-1", year: 1766, month: 6, day: 23, game: "acl",
        title: "에루디토의 해킹: 밥티스트와 페레",
        brief: "[[baptiste|밥티스트]]를 처치한 뒤 [[erudito|에루디토]]가 숨겨진 장면을 보여 준다. 밥티스트는 [[new-orleans|뉴올리언스]]의 귀족들을 독으로 처리하고 노예들의 원수를 갚아 스승의 숙원을 이룬 뒤 [[templars|템플 기사단]]에 들어갈 예정이었다.",
        summary: "[[baptiste|밥티스트]]를 처치하자 [[erudito|에루디토]]의 목소리가 그들이 숨기고 싶어 하는 것이 있다며 진실을 찾는 걸 돕겠다고 하고, 특별 '에루디토'판이라며 숨겨진 장면을 보여 준다. 그 장면에서 밥티스트는 [[de-ferrer|페레]]에게 [[new-orleans|뉴올리언스]]의 귀족들은 독으로 처리하고 노예들의 원수를 갚으면 스승의 숙원이 마무리된다고 하고, 페레는 이 강을 진정으로 활용할 줄 아는 자가 강을 지배하게 될 것이라고 한다. 밥티스트는 그 후에는 [[templars|템플 기사단]]에 들어갈 예정이라고 하고, 페레는 약속을 지켜 주기만 한다면이라고 답한다.",
        links: ["abstergo"],
        sources: at(ACL_P2, [2119, 2348])
      },
      {
        id: "ev-acl-whole-truth", year: 1766, month: 6, day: 23, game: "acl",
        title: "스승에게 한 보고",
        summary: "[[aveline|아블린]]은 [[agate|아가테]]에게 사기꾼은 죽었고 [[de-ferrer|페레]]와 손을 잡고 있었다고 보고하고, 그가 스승이 모습을 드러내게 만들 것이라고 했다고 전한다. 아가테는 그렇게 되지 않아 다행이라며 만약 그렇게 됐다면 [[assassins|형제단]]은 우리를 살려 두지 않았을 것이라고 하고, 아블린이 습지의 벌집을 처리했지만 적어도 지금뿐이며 페레는 나중에 대가를 치를 것이라고 한다.",
        links: [],
        sources: at(ACL_P2, [2348, 2400])
      },
      {
        id: "ev-acl-pub", year: 1768, game: "acl",
        title: "술집의 도밍게스와 어머니의 일기",
        brief: "[[aveline|아블린]]은 술집에서 술에 취한 [[dominguez|도밍게스]]에게 [[de-ferrer|페레]]가 [[new-orleans|뉴올리언스]]를 오가는 운송비를 낸다는 것만 알아낸다. 집에 돌아오자 [[philippe-de-grandpre|아버지]]는 친어머니 [[jeanne|잔]]의 일기장에서 나온 한 페이지를 건넨다.",
        summary: "어쌔신 크리드: 리버레이션 영상의 [[animus|애니머스]] 메모리 정보에 따르면 [[agate|아가테]]가 아블린의 어머니 [[jeanne|잔]]을 알고 있었으며 이 사실을 일부러 숨겼다는 것이 드러나면서 스승과 제자의 관계에 긴장감이 흐르고, [[new-orleans|뉴올리언스]]에 [[de-ferrer|페레]]가 돌아오자 아블린은 시민들을 구하려는 노력에 박차를 가한다. [[aveline|아블린]]은 선원에게서 [[dominguez|도밍게스]] 선장이 술집에 있다는 말을 듣고 찾아간다. 술에 취해 노래하던 도밍게스는 페레가 뉴올리언스를 오가는 요금을 지불했을 뿐이라며 물건을 갖다주고 돈을 받는 것이 전부이고 페레는 비밀이 많은 사람이라 모른다고 한다. 집에 돌아오자 [[philippe-de-grandpre|아버지]]는 [[gerald-blanc|제랄드]]가 사업에 큰 일을 했다고 하더라며 어쩌면 나중에 제랄드가 남편이 될지도 모른다고 하고, 결혼보다 일이 우선이라는 아블린에게 친어머니처럼 고집이 세다며 잔이 지금 네 모습을 본다면 하고 말끝을 흐린다. 아버지는 이제 아블린이 충분히 자랐다며 어머니의 일기장에서 나온 한 페이지를 건넨다.",
        links: [],
        sources: at(ACL_P3, [20, 50], [118, 357])
      },
      {
        id: "ev-acl-new-hq", year: 1768, game: "acl",
        title: "사라지는 사람들과 새 본부",
        brief: "거리에서는 사람들이 납치와 고문을 따지며 몇 명이나 더 사라지느냐고 항의한다. [[gerald-blanc|제랄드 블랑]]은 [[aveline|아블린]]에게 창고를 [[assassins|형제단]]의 새 본부로 꾸며 보여 주고, 그녀를 위해 만든 양산 무기를 선물한다.",
        summary: "[[aveline|아블린]]의 피아노 연주를 들은 [[philippe-de-grandpre|아버지]]는 [[new-orleans|뉴올리언스]] 거리의 폭동이 아니라 평화로운 일에 재능을 쓰는 딸이 고맙다며 [[gerald-blanc|블랑]]이 창고로 와 달라고 했다고 전한다. 거리에서는 사람들이 납치와 고문을 따지며 몇 명이나 더 사라지느냐고 항의하고, 경비병은 돌아가지 않으면 진짜 부당한 게 뭔지 보여 주겠다고 한다. 블랑은 아블린에게 창고를 보여 주며, 모르는 사람이 보면 그냥 창고일 뿐이지만 [[assassins|형제단]]에게는 새로운 본부가 될 것이라고 한다. [[agate|아가테]]가 습지에 '사무실'을 만들었지만 이쪽이 아블린의 일에 더 맞을 것이라는 것이다. 본부에는 가족의 무역 사업을 키워 나갈 책상과 복장을 보관하는 방, 무기와 도구가 마련되어 있고, 블랑은 아블린을 위해 특별히 만든 양산 무기를 선물한다.",
        links: [],
        sources: at(ACL_P3, [357, 847])
      },
      {
        id: "ev-acl-bouche", year: 1768, game: "acl",
        title: "부쉐의 중상모략",
        brief: "[[bouche|부쉐]]가 그랑프레 커피를 헐뜯는 전단지를 뿌리자 [[aveline|아블린]]은 그를 찾아가 비방을 멈추고 사과하게 한다. 노예가 도망쳐 망해 간다는 그의 회사를 사들여 노예들에게 임금을 주기로 한 아블린은, 다시 사람들이 사라진다는 소식에 [[san-danje|산단헤]]로 향한다.",
        summary: "[[gerald-blanc|블랑]]은 와인에 물을 섞다가 두 번이나 들킨 [[bouche|부쉐]]가 그랑프레 커피가 신경을 상하게 한다며 부두 옆 시장에서 가판대를 놓고 전단지를 뿌리고 있다고 알린다. 시장의 선전꾼은 그랑프레 커피를 마시면 두드러기가 나고 다리를 절게 된다며 동인도산 차를 마시라고 외치고, 돈을 받고 시킨 대로 했을 뿐이라며 고용인은 창고에 있다고 한다. [[aveline|아블린]]은 창고에서 부쉐에게 비방을 그만두고 가판대와 전단지를 치운 뒤 공식적으로 사과하라고 한다. 부쉐는 노예들이 도망치는 걸 막을 수 없어 매일 돈이 새어 나갔고 전 재산을 차 사는 데 털어 넣었다고 털어놓는다. 아블린은 노예를 붙잡아 놓으면 도망쳐도 할 말이 없다고 하고, 그의 회사를 사들이면 노예들에게 임금을 지불하고 자유롭게 해 줄 수 있겠다고 생각한다. 이어 아블린은 블랑에게 [[dabbadie|다바디]] 총독을 처치했을 때 끝난 줄 알았던 노예 실종이 다시 일어나고 있으며 이제는 노동자와 빈민들까지 사라진다고 하고, 정보원 대신 직접 [[san-danje|산단헤]]부터 조사하기로 한다.",
        links: [],
        sources: at(ACL_P3, [847, 1210])
      },
      {
        id: "ev-acl-convoy", year: 1768, game: "acl",
        title: "요새에서 온 호송대",
        brief: "주술사는 사람이 너무 많이 오가서 누가 사라졌는지 알기 어렵다며 새 독을 준다. [[elise-lafleur|엘리즈]]는 요새에서 사람들을 실은 호송대를 보았다고 하고, 두 사람이 붙잡은 호송대에는 엘리즈가 고용했던 [[chrisfait|크리스페]]가 사슬에 묶여 있다.",
        summary: "[[houngan|주술사]]는 이곳에는 사람이 너무 많이 오가서 누가 왜 어디로 갔는지 알기 어렵다며, [[elise-lafleur|엘리즈]]가 사람을 많이 고용하니 더 잘 알 것이라고 하고 커다란 변화가 다가와 강대한 적을 만나게 될 것이라며 대상을 잠시 발작하게 만드는 새 독을 준다. 엘리즈는 얼마 전 수상한 화물을 실은 호송대를 보았는데 그 화물이 사람들이었고 수십 명이나 있었다며, 어디로 갔는지는 모르지만 요새에서 왔다고 한다. 다음 날 두 사람이 호송대를 붙잡자, 사슬에 묶인 [[chrisfait|크리스페]]는 지난번 여행에서 요금을 내지 않고 도망간 일꾼들이 너무 많아서일 뿐이며 일하는 곳에 가면 풀려날 것이라고, 남쪽으로 가서 자유로워지기 전까지는 살아 있어야 한다고 한다. [[aveline|아블린]]은 진상을 밝히겠다고 약속하고, 엘리즈는 병사들이 마을에 많이 나가 있는 지금 요새를 조사하자고 한다.",
        links: ["san-danje"],
        sources: at(ACL_P3, [1210, 1622])
      },
      {
        id: "ev-acl-fort", year: 1768, game: "acl",
        title: "요새 습격",
        brief: "[[aveline|아블린]]과 [[elise-lafleur|엘리즈]]는 스페인군 요새에 숨어들어 달아나던 중위를 처치한다. 감옥에서 풀려난 사람들은 이 식민지를 영원히 떠나는 작업선을 탈 예정이었다고 하고, 엘리즈는 그들을 [[san-danje|산단헤]]로 데려간다.",
        summary: "[[elise-lafleur|엘리즈]]는 요새에서 본 가장 높은 계급이 중위라며, 스페인인들이 [[san-danje|산단헤]] 사람들을 데려가 무엇을 하려는지 궁금해한다. [[aveline|아블린]]은 스페인인들이 처음 점령했을 때도 총독을 매수하고 노예들을 수상한 일에 빼돌리려 했다며, 그런 일이 다시는 일어나지 않도록 손봐 주었다고 한다. 두 사람은 요새에 숨어들고, 아블린은 달아나던 중위를 처치한다. 감옥에서 풀려난 사람은 작업선을 타러 가는 것이 아니냐고 묻고, 그 배는 이 끔찍한 식민지를 영원히 떠난다는 것밖에 모른다고 한다. 엘리즈는 아블린에게 자리를 비켜 주라며 사람들을 산단헤로 데려간다.",
        links: ["louisiana-bayou"],
        sources: at(ACL_P3, [1622, 2002])
      },
      {
        id: "ev-acl-riot", year: 1768, game: "acl",
        title: "폭동과 화약 마차",
        brief: "[[aveline|아블린]]과 [[gerald-blanc|블랑]]은 납치의 배후를 라 발리즈에 숨은 [[ulloa|울로아 총독]]으로 보고, 그를 끌어내려고 광장의 폭동을 부추긴다. 이어 화약 마차를 빼앗아 달아나다 창고에 갇힌 사람들을 구한다.",
        summary: "어쌔신 크리드: 리버레이션 영상의 [[animus|애니머스]] 메모리 정보에 따르면 [[aveline|아블린]]은 [[ulloa|울로아]] 총독이 [[new-orleans|뉴올리언스]]에서 일어난 실종 사건들의 배후임을 확신하고, 좀처럼 라 발리즈 밖으로 나오지 않는 그를 밖으로 끌어낼 계획에 착수한다. 아블린은 [[gerald-blanc|블랑]]에게 스페인인들이 사람들을 납치해 어딘가로 이송하고 있지만 행선지를 아는 사람이 없다고 하고, 블랑은 지시가 울로아 총독에게서 직접 내려올 것이라며 그가 도시로 오지 않고 라 발리즈에 숨어 있는 것도 이 때문일지 모른다고 한다. 스페인 총독이 거래에 너무 많은 규제를 걸어 농장 주인들까지 폭동의 구실을 찾고 있다는 말에, 아블린은 노예로 변장해 군중 속으로 섞여 들어가 폭동을 부추긴다. 이어 블랑이 도시 초소로 가는 화약 운송 소식을 전하고, 자신은 평범한 회계사가 아니라며 길잡이로 따라나선다. 두 사람은 화약 마차를 빼앗아 달아나다 마차가 불붙은 채 와인 창고로 뛰어들고, 아블린은 불난 창고에 갇힌 사람들을 가두던 스페인 경비병들을 쓰러뜨려 그들을 구한다. 블랑은 적들의 이목을 끌게 된 것 같다며 와인이 아깝다고 하고, 하루 동안 일어난 일은 오랫동안 기억에 남을 것이라고 한다.",
        links: [],
        sources: at(ACL_P4, [20, 50], [52, 600])
      },
      {
        id: "ev-acl-warships", year: 1768, game: "acl",
        title: "군용선 폭파",
        brief: "[[ulloa|울로아]]를 끌어내려고 [[gerald-blanc|블랑]]은 항구에 닻을 내린 스페인 군용선 두 척을 노리자고 한다. [[aveline|아블린]]은 배에 폭약을 설치하고, 그 배에 있던 [[dominguez|도밍게스]]에게 목숨을 구걸받지만 도망치라고 한다.",
        summary: "[[gerald-blanc|블랑]]은 [[ulloa|울로아]]를 끌어내려면 스페인의 가장 치명적인 부분인 함대를 공격하자며, 군용선 두 척이 항구에 닻을 내리고 있으니 배들에 무슨 일이 일어나면 울로아도 무시하지 못할 것이라고 한다. [[aveline|아블린]]은 배에 폭약을 설치하고, 그 배에서 마주친 [[dominguez|도밍게스]] 선장에게 이제는 자신을 알아보겠느냐고 묻는다. 도밍게스는 아블린을 마녀, 메두사라 부르며 부하들에게 체포하라고 하지만, 부하들이 쓰러지자 살려 주면 술도 끊고 교회에도 가고 수도사처럼 살겠다고 빈다. 아블린은 자신은 재판관이나 사형집행인이 아니라며 술에 취한 게 아니라면 도망치라고 하고, 배에서 내려 폭약이 터지는 것을 지켜본다.",
        links: [],
        sources: at(ACL_P4, [600, 960])
      },
      {
        id: "ev-acl-ulloa", year: 1768, month: 10, day: 27, game: "acl",
        title: "울로아 총독 습격",
        brief: "[[agate|아가테]]는 폭동 속에 [[ulloa|울로아]]가 라 발리즈를 떠나 평화 협정을 맺게 되었다며 그를 죽이라고 한다. [[aveline|아블린]]은 그의 행렬을 기습하지만, 사람들을 멕시코로 보냈다는 울로아에게서 렌즈와 비밀 문서를 받고 그를 살려 보낸다.",
        summary: "[[agate|아가테]]는 [[aveline|아블린]]을 묘지로 불러 습지 일 이후로 얼굴 보기 힘들다며 네가 변심하는 나쁜 꿈을 꾸었다고 하고, 충성심을 보여 달라고 한다. 아가테는 혼란 속에서 마침내 총독이 라 발리즈를 떠나 평화 협정을 맺게 되었다며, 총독이 지나갈 길에 기습을 준비해 그를 찾아 죽이라고 한다. 아블린은 매복지의 경비병들을 처치하고 폭약으로 [[ulloa|울로아]]의 행렬을 공격한다. 마차에서 끌려 나온 울로아는 아내와 아이만은 살려 달라고 빌고, 아블린이 노예와 노동자들을 가족에게서 빼앗지 않았느냐고 하자 그들을 해치지 않았고 멕시코로 보냈을 뿐이라고 한다. 그는 자신은 고문일 뿐이라 이유는 모른다며, 아내에게는 감옥이 포화 상태라 죄수를 호송하는 것이라고 말했다고 한다. 울로아는 자신이 과학을 좋아하며 남방 탐험대도 갖추고 있다고, 그 지역에는 마야 문명의 것으로 생각되는 유물이 가득하다고 하고, 비밀 문서를 읽어 낼 수 있는 렌즈와 비밀 문서를 건넨다. 아블린은 이 대륙을 영원히 떠나 다시는 돌아오지 말라며 그를 보내 주고, 자비가 아니라 그를 고용한 사람들의 손아귀에 던져 준 것이라며 영원히 숨어 지내야 할 것이라고 한다.",
        links: ["templars"],
        sources: at(ACL_P4, [960, 1586])
      },
      {
        id: "ev-acl-agate-rift", year: 1768, month: 10, day: 27, game: "acl",
        title: "스승과의 결별",
        brief: "[[aveline|아블린]]이 [[ulloa|울로아]]를 살려 보냈다는 것을 안 [[agate|아가테]]는 지시를 어겼다며 분노한다. 아블린은 스승이 죽이는 데 연연한다고 맞서며, 적들을 따라 멕시코로 가겠다고 한다.",
        summary: "[[aveline|아블린]]이 [[ulloa|울로아]] 총독이 준 렌즈를 건네자 [[agate|아가테]]는 총독의 죽음이 암살자 [[assassins|형제단]]에 큰 승리를 가져다주었다며 기뻐한다. 그러나 아블린이 울로아의 마지막 말이 자비에 감사한다는 것이었다고 전하자, 아가테는 총독을 그냥 놔주었느냐며 이것이 네 충성심이냐고, 지시를 정면으로 위반하고 적을 놓아준 것이냐고 화를 낸다. 아블린은 스승이 너무 죽이는 데 연연한다며, 노예를 해방하고 적들을 무찌르고 정의를 실현한다는 목표는 같고 이제 더 많은 것을 할 수 있는 도구가 생겼다고, 적들을 따라 지금 당장 멕시코로 가야 한다고 한다. 아가테는 암살자가 절제를 못하면 어찌 되겠느냐며 후회하게 될 것이라고 하고, 아블린은 기꺼이 감수하겠다고 답한다.",
        links: [],
        sources: at(ACL_P4, [1586, 1677])
      },
      {
        id: "ev-acl-prodigal-daughter", year: 1771, yearVerified: true, game: "acl",
        title: "돌아온 딸",
        brief: "1771년 [[new-orleans|뉴올리언스]]로 돌아온 [[aveline|아블린]]에게 [[gerald-blanc|블랑]]은 스페인인들이 이제 우호적이라고 하면서도, 스페인 병사들이 습지에서 문제를 일으키고 있다고 알린다. 아블린은 병사들을 매수하던 남자를 쫓다가 그가 병영으로 달아나는 것을 본다.",
        summary: "어쌔신 크리드: 리버레이션 영상에는 '1771 [[new-orleans|뉴올리언스]]'라는 화면과 함께, 아블린이 마침내 집으로 돌아가고 스페인 지배자들이 노예 해방에 대한 규제를 완화하고 자유로운 무역을 장려하기 시작했다는 문구가 나온다. [[animus|애니머스]] 메모리 정보에 따르면 [[de-ferrer|페레]]가 죽고 노예 거주지에 자유가 찾아오자 [[aveline|아블린]]은 뉴올리언스로 돌아가지만, 스파이의 정체는 여전히 의문에 싸여 있다. [[gerald-blanc|블랑]]은 유령이라도 본 듯 놀라고, 아블린은 [[chichen-itza|치첸이차]]가 안전해지는 걸 보고 오느라 늦었다며 페레는 더 이상 문제를 일으키지 못할 것이라고 한다. 블랑은 그동안 스페인인들이 우리에게 호의적으로 바뀌어 새 법안들이 노예 해방에 도움이 될 것이라면서도, 스페인 병사들이 습지에서 계속 문제를 일으키고 있으며 마을에서 어떤 사람이 병사에게 뇌물을 주는 걸 봤다는 정보가 있다고 한다. 블랑은 맡아 두었던 무기를 돌려준다. 아블린은 그 남자를 미행해 그가 병사들에게 [[madeleine|그 분]]께서 매우 후하게 대접할 준비를 하고 계신다며 합류를 권하는 것을 엿듣지만, 들켜서 쫓아가는 사이 그는 요새로 달아난다.",
        links: [],
        sources: at(ACL_P6, [39, 377])
      },
      {
        id: "ev-acl-rotten-barracks", year: 1771, game: "acl",
        title: "부패한 병영",
        summary: "[[aveline|아블린]]은 병영에 숨어들어 병사들을 매수하던 남자를 처치하고 그에게서 편지를 찾는다. 모병관에게 보내는 편지에는 광대한 습지를 과소평가하는 것 같다며 충분한 인력이 있어야 습지를 장악할 수 있으니 필요하면 스페인 군대 전체를 고용해도 좋다고 적혀 있고, 끝에 [[vazquez|바스케스]]라는 이름이 있다. 아블린은 [[de-ferrer|페레]]가 [[chichen-itza|치첸이차]]에서 말한 적이 있는 이름이라며 그가 [[madeleine|스파이]]였느냐고 생각하고, [[agate|아가테]]와 밀수꾼들에게 알려야 한다고 한다.",
        links: [],
        sources: at(ACL_P6, [377, 900])
      },
      {
        id: "ev-acl-voodoo-curse", year: 1771, game: "acl",
        title: "부두교의 저주",
        brief: "[[agate|아가테]]는 [[aveline|아블린]]이 가져온 [[prophecy-disk|예언의 원반]] 반쪽을 보고 원래 자리에 두었어야 했다며 눈앞에서 치우라고 한다. [[vazquez|바스케스]]가 스페인 군대를 매수하고 있다는 걸 이미 아는 아가테는 미신을 이용하는 계획을 세우고, 아블린은 병사들을 몰래 처치해 저주처럼 보이게 한다.",
        summary: "[[agate|아가테]]는 [[aveline|아블린]]을 보고 오래전 자신이 거두던 제자처럼 보이지만 그녀는 더 이상 존재하지 않는다고 한다. 아블린은 그동안 허송세월을 보낸 게 아니라며 [[prophecy-disk|예언의 원반]] 반쪽을 보여 주지만, 아가테는 원래 자리에 두었어야 했다며 그 물건의 용도와 위력을 알기는 하느냐고, 네가 꺼내 오지만 않았어도 아무도 알 필요가 없었을 것이라고 한다. 아가테는 땅에 묻고 기억에서 지우든지 갈아서 가루로 만들든지 악어 둥지 밑에 묻든지 해서 다시는 자신의 눈에 띄지 않게 하라고 한다. 아블린이 누군가가 스승이 이걸 찾는다고 했다고 하자 아가테는 소문에 흔들려서는 안 된다고 한다. 아블린이 [[vazquez|바스케스]]를 경고하자 아가테는 그가 스페인 군대를 매수하고 있다는 걸 이미 안다며, 유럽 친구들이 보면 겁에 질릴 징표들을 심어 두었으니 징표를 따라 그들을 조용히 처리해 부두교의 저주에 당한 것처럼 보이게 하라고 한다. 아블린이 바람총으로 순찰병들을 하나씩 쓰러뜨리자 병사들은 저주라며 겁에 질리고, 탈영병까지 나온 끝에 모두 달아난다.",
        links: ["louisiana-bayou"],
        sources: at(ACL_P6, [1000, 1420])
      },
      {
        id: "ev-acl-lighthouse", year: 1771, game: "acl",
        title: "등대",
        summary: "[[aveline|아블린]]은 오랜만에 밀수꾼들을 찾아간다. [[roussillon|루시용]]은 스페인 군인들이 잔뜩 나타났다며 그다지 남자답거나 충성심이 있어 보이지는 않았다고 하고, 아블린이 [[vazquez|바스케스]]에게 매수당한 사람들이라고 하자 병사들이 이야기하는 걸 들었다며 바스케스가 내일 보급선을 빼돌린다고 했다고 알린다. 아블린이 우리가 먼저 빼돌리자고 하자 루시용은 폰차트레인 호수의 등대를 조작하면 보급선이 정박지를 찾지 못할 것이라고 제안하고, 아블린은 등대를 조작하러 간다.",
        links: ["elise-lafleur", "louisiana-bayou"],
        sources: at(ACL_P6, [1420, 1670])
      },
      {
        id: "ev-acl-stolen-goods", year: 1771, game: "acl",
        title: "도난 당한 물건",
        brief: "등대 조작으로 보급선이 진창에 갇히자 [[roussillon|루시용]]과 [[elise-lafleur|엘리즈]]는 부하들을 데려와 배를 약탈하고, [[aveline|아블린]]은 경비병들을 처치한다. [[vazquez|바스케스]]가 없었던 것을 아쉬워하는 아블린에게 루시용은 배에서 나온 것을 건넨다.",
        summary: "[[roussillon|루시용]]은 [[aveline|아블린]]에게 보급선이 진창에 갇혔다며 이제 바스케스 자식 혼구멍을 내 주자고 한다. 루시용이 우리가 처음 만났을 때가 더 재미있지 않았느냐고 하자 아블린은 아무것도 기억 못 하신다고 하고, 루시용은 너무 취해 있었다고 인정한다. [[elise-lafleur|엘리즈]]는 부하들을 데려와 배에서 만나자고 하고, 부하들이 배로 달려가다 총에 맞지 않도록 경비병들을 처리해 달라고 한다. 아블린이 남은 병사들을 물리치자 엘리즈는 정말 멋있었다며 [[vazquez|바스케스]]가 없었던 게 유일한 아쉬움이라고 하고, 루시용은 너무 아쉬워하지 말라며 도움이 될 만한 것을 건넨다.",
        links: ["louisiana-bayou"],
        sources: at(ACL_P6, [1670, 2042])
      },
      {
        id: "ev-acl-return-to-mexico", year: 1772, yearVerified: true, game: "acl",
        title: "멕시코로 돌아가다",
        brief: "스페인 배에서 나온 서류에서 [[chichen-itza|치첸이차]]의 작업장을 되찾으라는 명령을 본 [[aveline|아블린]]은 1772년 치첸이차로 돌아간다. 어머니 [[jeanne|잔]]에게서 지도와 카누 이야기를 들은 아블린은 동굴에서 [[prophecy-disk|예언의 원반]] 나머지 반쪽을 찾지만, 잔은 이곳 사람들에게 자신이 필요하다며 [[new-orleans|뉴올리언스]]로 돌아가지 않는다.",
        summary: "어쌔신 크리드: 리버레이션 영상의 [[animus|애니머스]] 메모리 정보에 따르면 스페인 함선에서 발견한 서류들에는 [[chichen-itza|치첸이차]]로 가서 작업장을 되찾으라는 명령이 적혀 있었고, 아블린은 어머니의 안전을 걱정하면서도 나머지 [[prophecy-disk|예언의 원반]] 반쪽을 찾을지도 모른다는 기대를 품고 치첸이차로 돌아간다. 영상에는 '1772 치첸이차'라는 화면과 함께 그 길은 다시 남쪽을 향해 빠진 퍼즐 조각으로 이어지고 있었다는 문구가 나온다. [[jeanne|잔]]은 너를 키운 시간보다 훨씬 많은 세월을 너를 그리워하며 보냈다며, 사랑이 두려움보다 강하고 너는 암살자가 아니라 내 딸이라고 한다. 잔은 네 [[philippe-de-grandpre|아버지]]가 자신에게 자유를 주었지만 암살자들이 지켜보는 [[new-orleans|뉴올리언스]]에서는 진정으로 자유로울 수 없었다고, 대신 다른 적을 만났고 그들은 원하는 걸 얻기 전까지 멈추지 않을 것이라고 한다. 그것이 여기 있는 한 감시를 받아야 한다며, 강하고 현명한 사람이 가져간다면 하고 [[aveline|아블린]]에게 지도를 건네고 마지막 탐험 뒤 동굴에 남겨 둔 오래된 카누에 대해 알려 준다. 아블린은 동굴 깊은 곳의 퍼즐을 풀어 유물을 손에 넣는다. 돌아온 아블린에게 잔은 꺼내지 말라며 이미 너무 많이 봤다고 하고, 뉴올리언스로 돌아가 모든 걸 바로잡은 뒤 연락하겠다는 아블린에게 이곳 사람들에게는 자신이 필요하고 뉴올리언스는 항상 근심이 가득할 것이라며 남겠다고 한다.",
        links: [],
        sources: at(ACL_P7, [25, 876])
      },
      {
        id: "ev-acl-urgent-favor", year: 1776, game: "acl",
        title: "다급한 도움",
        brief: "병석에 누운 [[philippe-de-grandpre|아버지]]는 [[aveline|아블린]]에게 [[jeanne|잔]]이 늘 목걸이를 소중히 여겼다며 후회를 꺼내려 한다. 새어머니 [[madeleine|마들렌]]은 북쪽으로 보내 주기로 한 노예 조지가 병사들에게 발각되었다며 도움을 청하고, 아블린은 그를 구해 습지로 보낸다.",
        summary: "어쌔신 크리드: 리버레이션 영상의 [[animus|애니머스]] 메모리 정보에 따르면 [[prophecy-disk|예언의 원반]] 반쪽을 손에 넣은 [[aveline|아블린]]은 [[new-orleans|뉴올리언스]]로 돌아가 스파이로 의심되는 [[vazquez|바스케스]]를 계속 찾기 시작한다. 영상에는 [[chichen-itza|치첸이차]]에서의 성공에도 불구하고 집에는 달콤하면서도 씁쓸한 재회가 기다리고 있었다는 문구가 나온다. 병석에 누운 [[philippe-de-grandpre|아버지]]는 얼굴이 안 좋다는 아블린에게 걱정하지 말라며, 네 어머니가 만들어 준 약을 먹고 네가 걱정하는 모습을 보니 의사가 준 약보다 잘 듣는 것 같다고 하고, [[jeanne|잔]]이 항상 그 목걸이를 소중히 여겼다며 자신은 항상 후회했다고 말을 꺼낸다. 그때 [[madeleine|마들렌]]이 급한 일이라며 아블린을 불러, [[george-davidson|조지]]라는 노예에게 북쪽으로 가는 안전한 길을 알려 주었는데 탈출하다 병사들에게 발각되었다고 도움을 청한다. 아블린은 병사들에게서 조지를 구해 성문까지 데려가고, 복수의 천사가 있다는 말은 들어본 적도 없다는 조지에게 습지에 가면 안전할 것이라고 한다.",
        links: [],
        sources: at(ACL_P8, [33, 60], [83, 312])
      },
      {
        id: "ev-acl-citizen-e-5", year: 1776, game: "acl",
        title: "에루디토의 해킹: 아버지의 고백",
        summary: "[[erudito|에루디토]]가 보여 준 숨겨진 장면에서, 병석의 [[philippe-de-grandpre|아버지]]는 [[aveline|아블린]]에게 왜 날 떠났느냐며 할 수만 있다면 당신과 결혼했을 것이라고, 자신의 결혼은 사업의 일환이었고 그녀가 자신을 설득했다고, 법이 달랐다면 하고 용서해 줄 수 있겠느냐고 묻는다. 아블린을 어머니 [[jeanne|잔]]으로 여기고 하는 말이다.",
        links: ["madeleine"],
        sources: at(ACL_P8, [891, 1000])
      },
      {
        id: "ev-acl-supplying-revolution", year: 1776, game: "acl",
        title: "혁명 후원하기",
        brief: "[[aveline|아블린]]은 조지를 북쪽으로 보내기 위해 밀수꾼들의 물자 운송을 돕는다. 스페인 총독이 북쪽 애국자들에게 보내는 물자를 지켜 전달하자, 애국자 쪽 홉턴은 [[vazquez|바스케스]]가 이 거래를 반대했다고 알리고 조지를 데려간다.",
        summary: "[[elise-lafleur|엘리즈]]와 [[roussillon|루시용]]은 스페인 친구들이 물자를 습지 가장자리에 있는 북쪽의 애국자들에게 가져다 주기로 했는데, 무슨 이유에선지 스페인 병사들이 물자를 빼돌리려 한다고 한다. [[aveline|아블린]]은 자신과 [[george-davidson|조지]]가 이 문제를 해결하면 애국자들이 조지를 북쪽으로 데려다 줄지 묻고, 뗏목을 타고 가며 공격해 오는 병사들과 경계초소를 정리한다. 물자를 받은 홉턴은 스페인인이라면 누구라도 영국인을 자기 영토에서 몰아내고 싶어 할 것이라며, 이 계획에 정반대인 사람을 만났는데 [[vazquez|바스케스]]라고 했던 것 같다고 한다. 아블린은 [[madeleine|스파이]]가 여기 있었다며 놀라고, 물자를 무사히 루이지애나 밖으로 가져가려면 조지가 함께 가는 게 좋겠다고 한다. 홉턴은 싸울 의지가 있다면 애국자들도 기꺼이 받아줄 것이라고 하고, 조지는 무슨 일이 있어도 당신과 함께 싸우겠다고 한다.",
        links: ["louisiana-bayou"],
        sources: at(ACL_P8, [372, 760])
      },
      {
        id: "ev-acl-last-dance", year: 1776, month: 10, day: 13, game: "acl",
        title: "마지막 춤",
        brief: "정보원 둘이 독살당하자 [[aveline|아블린]]은 [[gerald-blanc|블랑]]과 함께 함장의 무도회에 가서 [[vazquez|바스케스]]를 찾아내 처치한다. 바스케스는 자신은 스파이가 아니며 그녀가 고통을 줄 것이라는 말을 남긴다. 무도회장을 나서던 아블린은 [[madeleine|마들렌]]에게서 [[philippe-de-grandpre|아버지]]가 세상을 떠났다는 말을 듣는다.",
        summary: "[[gerald-blanc|블랑]]은 지난주에 정보원이 둘이나 독살당했다며 [[vazquez|바스케스]]가 오늘 밤 함장의 무도회에 참석할 것이라고 하고, 업무상이라며 [[aveline|아블린]]의 파트너로 함께 간다. 무도회에서 [[maxent|생 막생]]은 착한 스페인 총독이 물자를 공급하고 자신은 그걸 습지의 친구들에게 맡겨 옮긴다며 혁명은 사업에 유익하다고 하고, 아블린에게 딸 마리 펠리시테와는 너무 다르다고 한다. 마리 펠리시테는 아블린이 [[philippe-de-grandpre|아버지]]의 창고를 티 파티보다 좋아하며 피부색과 어머니가 충격적이라고 수군댄다. 함장은 모병관들이 비밀 요원이 되라고 제안했다는 병사의 말을 듣고, 군복만 입었지 군인이 아닌 위험한 녀석이 구석 테이블에 앉아 있다고 알려 준다. 아블린은 바스케스에게 미뉴에트를 청한 뒤 조용한 곳으로 데려가 처치하지만, 바스케스는 자신은 스파이가 아니라며 그녀가 고통을 줄 것이라는 말을 남긴다. 무도회장을 나서던 아블린을 찾아온 [[madeleine|마들렌]]은 아버지가 죽어 가는데 무도회에 갔느냐고 꾸짖으며 아버지가 돌아가셨다고 알린다. 아버지의 무덤 앞에서 마들렌은 우리 집은 언제나 아블린에게 열려 있다고 하고, 아블린은 아버지가 돌아가셨는데 유언이 무슨 소용이냐고 한다.",
        links: ["new-orleans"],
        sources: at(ACL_P8, [1034, 1602])
      },
      {
        id: "ev-acl-fools-errand", year: 1777, yearVerified: true, game: "acl",
        title: "바보의 심부름",
        brief: "[[gerald-blanc|블랑]]의 편지를 받고 뉴욕으로 간 [[aveline|아블린]]은 [[ratonhnhaketon|코너]]와 함께 로드 던모어의 에티오피아 연대 장교 [[george-davidson|데이비드슨]]을 쫓는다. 데이비드슨은 예전에 아블린이 구해 준 조지였고, 왕당파가 자유를 약속했다며 맞서다 쓰러진다. 그는 [[madeleine|스파이]]의 정체를 묻는 아블린에게 대답은 늘 곁에 있었다는 말을 남긴다.",
        summary: "어쌔신 크리드: 리버레이션 영상의 [[animus|애니머스]] 메모리 정보에 따르면 [[aveline|아블린]]은 [[vazquez|바스케스]]를 제거하고 값비싼 대가를 치렀지만 그는 [[madeleine|스파이]]가 아니었다. [[philippe-de-grandpre|아버지]]의 임종을 지키지 못한 아블린은 자신이 제대로 하고 있는지 의문을 품기 시작하고, [[assassins|형제단]]을 향한 충성심이 흔들린다. 영상에는 '1777 뉴욕'이라는 화면과 함께 수년이 지나 사업도 번창했지만 스파이들은 여전히 활개를 치고, 마침내 한 정보원의 제보로 위대한 여정이 시작된다는 문구가 나온다. [[gerald-blanc|블랑]]은 편지에서 신참 정보원에 따르면 뉴욕의 왕당파 한 명이 스파이 조사를 도와줄지 모른다며, 뉴욕으로 가서 코너를 찾아 로드 던모어의 에티오피아 연대 소속 장교 데이비드슨을 찾는 걸 도와달라고 하라고 한다. 뉴욕의 눈 덮인 숲에서 [[ratonhnhaketon|코너]]는 [[achilles|아킬레스]]에게 이야기를 들었다며 함께 연대의 흔적을 쫓는다. 요새에 숨어든 아블린은 데이비드슨이 예전에 구해 준 [[george-davidson|조지]]라는 것을 알게 된다. 그는 데이비드슨 장교라고 부르라며, 왕당파가 자신의 자유를 약속했고 자신은 자유를 위해 싸운다고, [[new-orleans|뉴올리언스]]에서는 노예와 가난한 자를 돕더니 뉴욕에 와서 영웅 노릇을 한다며 자기 밥그릇부터 챙기라고 한다. 아블린에게 쓰러진 그는 자신의 운명은 자신이 선택하며 그것이 진정한 자유라고 하고, 스파이는 누구냐는 물음에 대답은 항상 당신 곁에 있었다며 눈을 뜨라는 말을 남긴다. 코너는 찾던 것을 찾았느냐고 묻고, 아블린은 형제단의 수단과 방법이 늘 옳다고 생각하느냐고 묻는다. 코너는 자신의 손을 믿는다고 답한다.",
        links: [],
        sources: at(ACL_P9, [25, 784])
      },
      {
        id: "ev-acl-madeleine-revealed", year: 1777, yearVerified: true, game: "acl",
        title: "가면을 벗고",
        brief: "집으로 돌아온 [[aveline|아블린]]이 정체를 알고 있다고 하자, [[madeleine|마들렌]]은 아블린이 밤마다 지붕으로 나가는 것을 알고 있었다며 그녀가 살아 있는 이유는 자신이 필요하기 때문이라고 한다. 마들렌은 [[de-ferrer|페레]]가 자신의 평화로운 식민지를 추악하게 만들었다며, [[agate|아가테]]를 거역한 아블린에게 함께하자고 한다.",
        summary: "어쌔신 크리드: 리버레이션 영상의 [[animus|애니머스]] 메모리 정보에 따르면 [[george-davidson|조지 데이비드슨]]이 준 단서들은 스파이의 정체를 알아내기에 충분했고, [[aveline|아블린]]은 무거운 마음을 안고 집으로 돌아간다. 영상에는 '1777 [[new-orleans|뉴올리언스]]'라는 화면과 함께 진실이 밝혀지고 합당한 결과가 기다린다는 문구가 나온다. 스파이의 정체를 알고 있다는 아블린에게 [[madeleine|마들렌]]은 밤에 창문을 통해 지붕으로 올라갈 때 어디 가는지 모를 거라 생각했느냐고, [[philippe-de-grandpre|아버지]]에게 조신한 딸인 척하고 노예들과 어울리려 변장한 것도 다 안다며, 네가 살아 있는 이유는 내가 너를 필요로 하기 때문이고 아직도 네가 필요하다고 한다. 마들렌의 부하들에게 둘러싸인 아블린이 당신은 보이지 않는 곳에서 이익을 위해 노예를 부려 왔다고 하자, 마들렌은 [[de-ferrer|페레]]가 자신의 식민지를 추악하게 만들었기에 그를 죽여야 했다며 감사해야 할 일이라고 한다. 마들렌은 아이를 가질 수 없었지만 아블린이 자신의 삶에 빛을 주었다며, 페티코트와 레이스 아래 힘을 숨기고 사는 이중적인 삶의 고통을 잘 알지 않느냐고, 우리 조직의 악성 분자들을 제거해 주어야 했고 암살자들이 네 재능을 낭비하게 둘 수 없다고 한다. 아블린이 [[agate|아가테]]를 거역했으며 그의 뜻대로 했다면 페레는 살아 있었을 것이라고 하자, 마들렌은 너와 나는 마음이 같다며 시작한 일을 함께 마무리 짓자고 한다.",
        links: ["templars"],
        sources: at(ACL_P10, [19, 60], [77, 302])
      },
      {
        id: "ev-acl-agate-death", year: 1777, game: "acl",
        title: "아가테의 최후",
        brief: "[[aveline|아블린]]이 [[madeleine|스파이]]의 정체가 양어머니라고 하자 [[agate|아가테]]는 그녀를 의심하며 독으로 공격한다. 아블린은 독의 환각 속에서 그를 물리치고 [[prophecy-disk|원반]]에 대해 묻지만, 아가테는 원반의 지식이 모두를 파멸시킬 것이라 하고 스스로 몸을 던진다.",
        summary: "[[aveline|아블린]]은 [[agate|아가테]]에게 [[madeleine|스파이]]의 정체를 밝혀냈다며, 스승이 어릴 때 자신을 [[assassins|형제단]]으로 데려와 암살자로 키웠지만 지금까지 자신의 양어머니가 바로 스파이였다고 한다. 아가테는 부정한 피가 흐르는 가족이라며 아블린을 공격하고, 독의 환각 속에서 아블린은 기사단은 미래라는 목소리와 선원들이 너를 공격하던 날 끼어들지 말았어야 했다는 아가테의 목소리를 듣는다. 아블린은 환상일 뿐이라며 아가테를 몰아붙이고, [[chichen-itza|치첸이차]]의 [[prophecy-disk|원반]] 조각이 어떤 물건인지 말해 달라고 한다. 아가테는 원반의 지식은 우리 모두를 파멸시킬 것이라며 잊으라고 하고, 네 어머니 곁에 머물렀어야 했는데 너는 이렇게 뒤틀린 괴물이 되었다고 한다. 아블린이 도망쳐서 다시는 돌아오지 말라고 하자, 아가테는 겁쟁이처럼 무의미하게 죽어 가지 않겠다며 스스로 몸을 던진다.",
        links: ["louisiana-bayou"],
        sources: at(ACL_P10, [302, 735])
      },
      {
        id: "ev-acl-reconciliation", year: 1777, game: "acl",
        title: "화해",
        brief: "[[agate|아가테]]에게 실망한 [[aveline|아블린]]은 [[madeleine|마들렌]]에게 돌아가 아가테가 죽었다고 알리고 [[prophecy-disk|원반]]을 건넨다. 마들렌은 조직의 규율과 비밀을 지키겠다는 맹세를 받고 아블린을 자매로 받아들인다.",
        summary: "어쌔신 크리드: 리버레이션 영상의 [[animus|애니머스]] 메모리 정보에 따르면 [[agate|아가테]]는 암살자로서 실패했을 뿐 아니라 아블린을 불신했고, 이 때문에 [[aveline|아블린]]은 방황한다. 아블린은 [[madeleine|마들렌]]에게 돌아가 양어머니의 대의를 받아들이기로 한다. 교회에서 아블린은 말씀하신 대로 했다며 스승은 죽었다고 하고, 원반을 묻는 마들렌에게 [[prophecy-disk|예언의 원반]]을 건넨다. 마들렌은 조직의 규율과 우리가 지지하는 모든 것을 준수하고, 진정한 목적과 비밀을 누설하지 않으며, 어떠한 대가를 치르더라도 죽을 때까지 맹세를 지키겠느냐고 묻고, 아블린은 맹세한다. 마들렌은 자매여, 목적과 질서가 정립된 새로운 세상을 열 것이라며 너는 이제 우리 일원이라고 하고, 두 사람은 이해의 [[philippe-de-grandpre|아버지]]가 우리를 인도하기를이라고 말한다.",
        links: ["templars"],
        sources: at(ACL_P10, [736, 820])
      },
      {
        id: "ev-acl-erudito-truth", year: 1777, game: "acl",
        title: "에루디토: 숨겨진 결말",
        brief: "[[erudito|에루디토]]가 보여 준 진짜 결말에서, [[prophecy-disk|원반]]이 작동하지 않자 [[madeleine|마들렌]]은 [[aveline|아블린]]의 속임수를 알아챈다. 아블린은 마들렌이 디기탈리스로 [[philippe-de-grandpre|아버지]]를 독살하고 어머니 [[jeanne|잔]]을 떠나보냈다고 밝히며 그녀를 처치하고, 목걸이를 끼운 원반에서 '[[eve|이브]]가 우리를 인도한다'는 목소리가 흘러나온다.",
        summary: "[[erudito|에루디토]]가 보여 준 숨겨진 장면에서 [[madeleine|마들렌]]은 [[prophecy-disk|예언의 원반]]이 작동하지 않는다며 그토록 허송세월을 보내고 일생을 다 바쳤는데 왜 이해할 수 없느냐고, 모든 조각을 모았다고 확신한다고 하다가 아블린의 속임수를 알아챈다. [[aveline|아블린]]은 마들렌의 부하들을 쓰러뜨리고, 왜냐는 마들렌에게 [[chichen-itza|치첸이차]]의 일은 [[de-ferrer|페레]] 탓이라고 할지 몰라도 당신 탓이 가장 크다고 한다. 아블린은 딸이라고 부를 수 있는 사람은 두 명뿐인데 그 한 명을 사라지게 만들었고 다른 한 명을 희생시켰다며, 마들렌이 디기탈리스로 [[philippe-de-grandpre|아버지]]를 치료한다며 독살했고 어머니 [[jeanne|잔]]에게서 아이를 빼앗아 멀리 보냈으며 자유가 된 뒤에도 묶어 두었다고, 이제 자신도 같은 운명으로 만들려 한다고 말한다. 마들렌은 인류를 위해서이며 우리는 모두 드높은 이상을 위해 창조되었다고 하지만, 아블린은 당신을 섬기지 않는다며 그녀를 처치한다. 아블린이 목걸이를 원반에 끼우자 세대를 걸친 전쟁을 통해 [[eve|이브]]가 우리를 인도할 것이며 인류의 노예 상태를 끝내기 위해 위대한 희생과 슬픔이 있을 것이라는 목소리가 흘러나온다. [[gerald-blanc|블랑]]이 다가오자 아블린은 다 끝났다고 한다.",
        links: ["templars"],
        sources: at(ACL_P10, [820, 1278])
      },
      {
        id: "ev-ac4-edward-born", year: 1693, yearVerified: true, month: 3, day: 10, game: "ac4",
        title: "에드워드 켄웨이 출생",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트의 [[animus|애니머스]] 오메가 안내에서 언급된다. 샘플 17 프로젝트의 1차 연구 목표인 [[edward-kenway|에드워드 제임스 켄웨이]]는 1693년 3월 10일 웨일스의 스완지에서 태어났다.",
        links: [],
        sources: at(AC4_P2, [488, 501])
      },
      {
        id: "ev-ac4-storm", year: 1715, yearVerified: true, month: 6, game: "ac4",
        title: "폭풍 속의 해전",
        summary: "어쌔신 크리드 IV: 블랙 플래그 영상에는 '보나비스타 곶 1715년 6월'이라는 화면이 나온다. 폭풍 속에서 [[edward-kenway|에드워드 켄웨이]]가 탄 배는 군함과 싸운다. 조타수가 죽었다며 누구든 키를 잡으라는 선장의 외침에 에드워드가 키를 잡고, 더 가까이 붙어야 침몰시킬 수 있다는 말에 따라 포격을 퍼부어 군함을 침몰시킨다. 그러나 탄약고에 불이 붙어 폭발이 일어나고 에드워드는 바다로 떨어진다.",
        links: [],
        sources: at(AC4_P1, [177, 410])
      },
      {
        id: "ev-ac4-walpole", year: 1715, month: 6, game: "ac4",
        title: "던컨 월폴",
        brief: "해변으로 떠밀려 온 [[edward-kenway|에드워드]]는 함께 살아남은 남자에게서 [[havana|하바나]]로 데려다 주면 백 에스쿠도를 주겠다는 제안을 받지만, 돈이 없는 그는 총을 쏘고 달아난다. 에드워드는 그를 쫓아가 쓰러뜨리고, 그가 하바나 총독 [[laureano-torres|토레스]]의 초대를 받은 [[duncan-walpole|던컨 월폴]]이라는 것을 알게 된다.",
        summary: "해변에서 깨어난 [[edward-kenway|에드워드]]에게 함께 살아남은 남자는 [[havana|하바나]]로 가야 한다며 백 에스쿠도를 주겠다고 한다. 지금 그만한 돈이 없을 거라는 에드워드에게 그는 빌어먹을 해적 놈들이라며 총을 쏘고 달아난다. 에드워드는 하바나까지는 500킬로미터가 넘는다며 우리는 힘을 합쳐야 한다고 외치며 그를 쫓아가 쓰러뜨린다. 그의 소지품에서 나온 편지는 '던컨 월폴 씨'에게 보낸 것으로, 넓으신 아량에 감사하며 정말로 원하는 정보를 가지고 있다면 후한 보상을 드리겠다고, 직접 본 적은 없지만 귀공이 속한 집단의 악명 높은 복장은 알아볼 수 있을 것이니 속히 하바나로 와 달라고, 형제로서 환영하겠다고 적혀 있고, 끝에 [[laureano-torres|라우레아노 토레스 이 아얄라]] 총독의 서명이 있다. 에드워드는 [[duncan-walpole|월폴]]의 옷을 입고 그 보상을 받으러 가 보기로 한다.",
        links: [],
        sources: at(AC4_P1, [550, 845])
      },
      {
        id: "ev-ac4-stede-bonnet", year: 1715, month: 6, game: "ac4",
        title: "스티드 보넷",
        brief: "[[edward-kenway|에드워드]]는 해적으로 몰려 영국 병사들에게 붙잡힌 상인 [[stede-bonnet|스티드 보넷]]을 구한다. 던컨이라고 이름을 댄 에드워드는 국왕의 밀사라고 둘러대고, 보넷의 배를 몰아 함께 [[havana|하바나]]로 향한다.",
        summary: "[[edward-kenway|에드워드]]는 범선 한 척을 노리다가, 제독이 먼저 [[kingston|킹스턴]]으로 떠났으니 이 배를 징발해 따라가자는 병사들과 [[havana|하바나]]로 가는 상인일 뿐이라는 남자를 본다. 에드워드는 병사들을 쓰러뜨리고 그 남자를 구한다. 그는 [[stede-bonnet|스티드 보넷]]이라고 이름을 밝히고, 에드워드는 자신은 던컨이며 국왕 폐하의 밀사로서 빨리 하바나로 가야 한다고 둘러댄다. 보넷은 자신도 하바나로 가던 참이라며 함께 가자고 한다. 보넷의 배는 그의 농장에서 나온 작물을 싣는 작은 범선이고, 에드워드가 키를 잡는다. 보넷은 해적들 대부분이 쿠바와 히스파니올라 사이의 윈드워드 해협에 모여 있다는 말에, 자신의 배에는 사탕수수, 당밀, 럼주 같은 것뿐이라고 하고, 에드워드는 2년 동안 사략선 선원을 했던 경험이 있다고 한다.",
        links: [],
        sources: at(AC4_P1, [897, 1366])
      },
      {
        id: "ev-ac4-havana", year: 1715, yearVerified: true, month: 7, game: "ac4",
        title: "활기찬 하바나",
        brief: "[[havana|하바나]]에 도착한 [[edward-kenway|에드워드]]는 [[stede-bonnet|보넷]]을 따라 선술집으로 가다 소매치기를 잡아 준다. 선술집에서 [[nassau|나소]] 해적들과 함께 있던 에드워드를 알아본 영국인과 싸움이 벌어지고, 스페인 군인들이 몰려오자 에드워드는 달아난다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 영상에는 '[[havana|하바나]], 쿠바 1715년 7월'이라는 화면이 나온다. [[stede-bonnet|보넷]]은 2년 전만 해도 스페인과 잉글랜드가 전쟁 중이었다는 게 믿어지지 않는다며, 상인들을 만나러 선술집에 가니 근처에서 기다려 달라고 한다. 가는 길에 [[edward-kenway|에드워드]]는 보넷의 돈을 훔친 소매치기를 쫓아가 붙잡는다. 선술집에서 한 영국인은 에드워드에게 [[nassau|나소]] 쪽 해적들과 같이 있던 얼굴이라며 에드워드 아니냐고 하고, 에드워드는 그를 쓰러뜨린다. 싸움이 커지고 군인들이 몰려오자 에드워드는 보넷에게 나중에 데리러 오겠다고 하고 달아난다.",
        links: [],
        sources: at(AC4_P3, [60, 471])
      },
      {
        id: "ev-ac4-sugar", year: 1715, month: 7, game: "ac4",
        title: "그럼 내 설탕은?",
        brief: "얻어맞은 [[stede-bonnet|보넷]]은 군인들이 그의 설탕과 [[edward-kenway|에드워드]]의 지도를 압수했다고 알린다. 에드워드는 군인들을 따라가 멘도자 선장의 교수형과 거래 이야기를 엿듣고, 요새에서 지도를 되찾지만 설탕은 가져오지 못한다. 헤어지며 에드워드는 보넷에게 자신의 진짜 이름이 에드워드라고 밝힌다.",
        summary: "얼굴이 엉망이 된 [[stede-bonnet|보넷]]은 [[edward-kenway|에드워드]]에게 군인들이 자신의 설탕과 에드워드의 짐을 압수했다고 한다. 에드워드는 군인들을 따라가 지도를 되찾기로 하고, 군인과 상인이 멘도자 선장이 교수형을 집행하러 갔으며 그 뒤 상인이 판 노예들의 값을 설탕 같은 물건으로 치를 것이라고, 어젯밤 뚱뚱한 영국인에게서 빼앗은 설탕 상자가 있다고 하는 이야기를 엿듣는다. 에드워드는 요새에서 지도를 되찾아 돌아오지만 손이 두 개뿐이라 설탕은 못 가져왔다고 하고, 보넷은 아직 화물이 많으니 괜찮다고 한다. 몇 주 뒤 버베이도스로 돌아가 지루한 일상을 살겠다는 보넷에게 에드워드는 [[nassau|나소]]로 가서 원하는 삶을 살라고 권하고, 보넷은 나소는 해적들이 우글거리는 저속한 곳이며 자신은 남편이자 아버지라 책임을 져야 한다고 한다. 에드워드는 자신의 이름이 사실 에드워드이며 던컨은 가명이었다고 밝히고, 보넷은 총독과의 비밀 회담을 위한 비밀스러운 이름이냐고 한다.",
        links: ["havana"],
        sources: at(AC4_P3, [610, 1400])
      },
      {
        id: "ev-ac4-walpole-presume", year: 1715, month: 7, game: "ac4",
        title: "월폴 씨 맞나요?",
        brief: "[[duncan-walpole|던컨 월폴]] 행세를 하며 총독 저택에 간 [[edward-kenway|에드워드]]는 [[woodes-rogers|로저스]], [[julien-du-casse|뒤 카스]]와 함께 [[laureano-torres|토레스]]를 만나 월폴이 가져온 지도와 피가 든 병을 건넨다. 토레스는 그들을 [[templars|템플 기사단]]으로 맞이하고, 세상의 누구든 찾아내 감시할 수 있는 도구가 있다는 [[observatory|관측소]]를 찾고 있다며 그 단서를 아는 현자 [[roberts|로버츠]]를 붙잡아 두었다고 한다.",
        summary: "[[edward-kenway|에드워드]]는 영국에서 온 [[duncan-walpole|던컨 월폴]]이 총독을 만나러 왔다며 총독 저택에 들어간다. 경비병들은 저자가 그 암살자라는 사람이냐며 점잖은 인상일 줄 알았다고 수군댄다. [[woodes-rogers|로저스]]는 몇 년 전 퍼시의 가장무도회에서 자신의 아내를 만나지 않았느냐고 하고, [[julien-du-casse|쥘리앵 뒤 카스]]는 우리 쪽으로 전향한다는 말이 진심이길 바란다며 자신은 암살자를 좋아하지 않는다고 한다. 두 사람은 에드워드에게 권총과 기념품이라는 숨겨진 칼날들을 건네고 솜씨를 보여 달라고 한다. 뒤 카스는 사람을 죽일 수 있는 건 뭐든지 취급하는 밀수업자이고, 로저스는 마다가스카르에서 14개월 동안 해적 사냥을 하며 해적들에게 사면을 받든지 교수형을 당하든지 선택하라고 했다고 한다. 그랜드 마스터 [[laureano-torres|토레스]]는 해적들이 배를 침몰시켜 늦었다는 에드워드에게서 지도와 피가 든 병을 받고, [[assassins|암살단]]이 보유한 자원은 예상보다 엄청나지만 우리를 막을 순 없다고 한다. 토레스는 잉글랜드, 프랑스, 스페인에서 온 그들을 이제 [[templars|템플 기사단]]이라며 맞이하고, 수십 년 전 위원회가 자신에게 서인도에서 잊혀진 [[observatory|관측소]]를 찾으라는 사명을 내렸다고 한다. 20년 동안 찾아 온 관측소에는 세상의 누구든 장소 불문하고 찾아내 감시할 수 있는 천체 관측 기구 같은 도구가 있다는 소문이 있으며, 그것이 있으면 비밀도 거짓도 없이 순수한 정의만 남을 것이라고 한다. 토레스는 단서를 아는 로버츠라는 사람을 붙잡아 두었다며 그는 한때 현자로 불렸다고 하고, 진정한 현자는 45년 전에 사라졌다는 뒤 카스에게 그가 진짜라고 한다. 토레스는 암살단이 그를 찾으러 오겠지만 던컨이 가져온 정보 덕분에 곧 골칫거리가 되지 못할 것이라고 하고, 내일 그 현자를 직접 만나게 될 것이라며 관측소의 힘만 있으면 제왕들은 몰락하고 성직자들은 몸을 사리며 전 세계의 마음과 정신이 우리 것이 될 것이라고 한다.",
        links: ["havana"],
        sources: at(AC4_P3, [1484, 2169])
      },
      {
        id: "ev-ac4-abstergo-entertainment", year: 2013, month: 10, monthTo: 11, game: "ac4",
        title: "앱스테르고 엔터테인먼트의 신입 분석가",
        brief: "[[abstergo|앱스테르고]] 엔터테인먼트에 새로 들어온 분석가가 [[animus|애니머스]]에서 깨어나자 [[melanie-lemay|멜라니 르메이]]가 회사를 안내한다. 이곳은 [[desmond|데스몬드 마일즈]]의 DNA에서 켄웨이 가문의 기억을 뽑아내 체험 상품을 만드는 샘플 17 프로젝트로, 분석가의 1차 연구 목표는 [[edward-kenway|에드워드]] 켄웨이다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트다. [[animus|애니머스]]에서 깨어난 신입 분석가에게 [[melanie-lemay|멜라니 르메이]]는 훌륭하다며 뇌에 이상이 없는지 확인한 뒤 샘플 17 프로젝트에 온 것을 환영한다고 하고 이어폰을 끼워 준다. 멜라니는 건물이 지어진 지 반년밖에 안 됐지만 [[abstergo|앱스테르고]] 엔터테인먼트는 2010년부터 스튜디오를 갖고 있었다며, 애니머스 기술로 만든 첫 영화인 리버레이션은 시작에 불과하고 곧 실제 역사 중에서 재미있는 부분만 편집한 보급판 애니머스 서버를 선보일 것이며, 그 첫 소재가 캐리비언의 해적들이라고 한다. 로비에서는 [[rebecca-crane|택배원 차림의 여성]]이 안내 데스크에서 소포를 받아 간다. 멜라니는 분석가에게 통신기를 주고 2층의 샘플 17 스튜디오로 데려가며, CCO인 [[olivier-garneau|올리비에 가노]]를 소개한다. 멜라니는 이 층이 [[desmond|데스몬드 마일즈]]라는 아주 너그러운 기부자가 제공한 기억으로 들어가는 샘플 17의 전용층이며, 데스몬드의 DNA에서 최고의 기억을 뽑아내 흥미로운 경험을 구축하고 있다고 한다. IT 담당 존은 분석가의 애니머스 워크스테이션을 수정하고 있다. 애니머스 오메가는 분석가가 샘플 17 프로젝트의 일원으로 등록되었으며 1차 연구 목표는 1693년 3월 10일 웨일스의 스완지에서 태어난 [[edward-kenway|에드워드 제임스 켄웨이]]라고 안내한다. 사무실의 접착식 메모에는 이상한 글이 적혀 있다. 하나는 삶이란 신성하면서도 신성을 모독하고, 소중하면서도 쓸모없고, 덧없으면서도 영원하므로 우리는 복종한다고 하고, 우리보다 먼저 온 이들인 선구자는 우리가 그들의 원래 계획을 거부하거나 대항한다면 기꺼이 저버릴 수 있으므로 우리는 복종한다고 한다. 다른 하나는 우리의 도구는 정신적, 문화적 활동을 뜻하는 유전자의 형태이며, 현재와 미래의 이 세계는 최초의 의지를 반영하는 형태라는 점을 반드시 따라야 한다고 적혀 있다.",
        links: [],
        sources: at(AC4_P2, [29, 501])
      },
      {
        id: "ev-ac4-ae-1937-union", year: 1937, yearVerified: true, game: "ac4",
        title: "노동조합 후원",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트의 [[abstergo|앱스테르고]] 엔터테인먼트 직원 안내서에서 언급된다. 앱스테르고는 1937년 창립 때부터 노동조합을 후원한 기업이며, 오늘날 앱스테르고 엔터테인먼트를 비롯한 모든 자회사에서 직원과 기업의 관계가 더 가깝고 두터워졌다고 적혀 있다. 이 안내서는 [[templars|템플 기사단]]이 운영하는 앱스테르고가 직원에게 나눠 준 것이다.",
        links: [],
        sources: at(AC4_P2, [270, 290])
      },
      {
        id: "ev-ac4-ae-1940", year: 1940, yearVerified: true, game: "ac4",
        title: "세계은행과 NASA 설립 지원",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트의 [[abstergo|앱스테르고]] 엔터테인먼트 직원 안내서에서 언급된다. 1940년 앱스테르고 인더스트리는 직원은 물론 모든 사람에게 기회와 안정을 준다는 책임 의식을 갖고, 20세기의 여러 진취적인 단체 가운데서도 세계은행과 NASA의 설립을 지원하며 글로벌 리더 역할을 했다고 적혀 있다. 안내서의 연표 그림에는 이 시기가 1944~70년으로 표시되어 있다.",
        links: [],
        sources: at(AC4_P2, [270, 290])
      },
      {
        id: "ev-ac4-ae-1978", year: 1978, yearVerified: true, game: "ac4",
        title: "최초의 애니머스",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트의 [[abstergo|앱스테르고]] 엔터테인먼트 직원 안내서에서 언급된다. 1978년 최초의 [[animus|애니머스]] 장치가 만들어지고 DNA 기억 연구의 원칙이 탄생했다.",
        links: [],
        sources: at(AC4_P2, [270, 280])
      },
      {
        id: "ev-ac4-ae-2009", year: 2009, yearVerified: true, game: "ac4",
        title: "앱스테르고 엔터테인먼트 부서 개설",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트의 앱스테르고 엔터테인먼트 직원 안내서에서 언급된다. 2009년 25년간의 연구 끝에 DNA 메모리의 상용화 준비를 마쳤고, [[abstergo|앱스테르고 인더스트리]]는 시범적인 엔터테인먼트 부서를 개설해 엔터테인먼트 시장에 출시할 실험용 제품을 만들었다.",
        links: [],
        sources: at(AC4_P2, [275, 285])
      },
      {
        id: "ev-ac4-ae-2010", year: 2010, yearVerified: true, game: "ac4",
        title: "프로젝트 레거시 출시",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트의 앱스테르고 엔터테인먼트 직원 안내서에서 언급된다. 2010년 [[abstergo|앱스테르고 인더스트리]] 엔터테인먼트 부서가 첫 번째 제품인 프로젝트 레거시를 출시했다. 과거의 역사적 인물이면서 잘 알려지지 않은 영웅들의 유전자 메모리를 공개해 관객을 사로잡았다.",
        links: [],
        sources: at(AC4_P2, [275, 285])
      },
      {
        id: "ev-ac4-ae-2011", year: 2011, yearVerified: true, game: "ac4",
        title: "멀티플레이어 시뮬레이션 시험",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트의 [[abstergo|앱스테르고]] 엔터테인먼트 직원 안내서에서 언급된다. 2011년 앱스테르고 엔터테인먼트는 역사적으로 인상적인 새로운 멀티플레이어 시뮬레이션을 시험했다. 다른 플레이어보다 뛰어난 실력을 선보이려는 경쟁적인 차세대 게이머들이 대상이었다.",
        links: [],
        sources: at(AC4_P2, [280, 290])
      },
      {
        id: "ev-ac4-ae-2012", year: 2012, yearVerified: true, game: "ac4",
        title: "리버레이션 출시",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트의 [[abstergo|앱스테르고]] 엔터테인먼트 직원 안내서에서 언급된다. 2012년 앱스테르고 엔터테인먼트는 비디오 게임 퍼블리셔 Ubisoft와 협력해 Assassin's Creed III: 리버레이션을 출시했다. 안내서는 이를 [[templars|템플 기사단]]의 도움으로 빛을 찾은 타락한 암살자 [[aveline|아블린 드 그랑프레]]의 이야기가 처음 공개되어 현대적으로 재해석된 것이라고 소개한다.",
        links: [],
        sources: at(AC4_P2, [280, 290])
      },
      {
        id: "ev-ac4-ae-2013", year: 2013, yearVerified: true, game: "ac4",
        title: "몬트리올 새 본부",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트의 [[abstergo|앱스테르고]] 엔터테인먼트 직원 안내서에서 언급된다. 2013년 앱스테르고 엔터테인먼트의 새 본부가 캐나다 퀘벡 주 몬트리올에 세워졌다.",
        links: [],
        sources: at(AC4_P2, [278, 290])
      },
      {
        id: "ev-ac4-sage", year: 1715, month: 7, game: "ac4",
        title: "현자라 불리는 남자",
        brief: "부두에서 [[laureano-torres|토레스]]는 [[templars|템플 기사단]]과 [[assassins|암살단]]이 10년 넘게 찾아다닌 현자 [[roberts|로버츠]]를 보여 주고, [[observatory|관측소]]에 들어가려면 현자의 피가 필요하다며 그의 피를 [[blood-vial|유리병]]에 받는다. 저택으로 옮기던 중 암살단이 습격하고, 달아나던 현자를 [[edward-kenway|에드워드]]가 붙잡는다.",
        summary: "부두에서 [[stede-bonnet|보넷]]이 남은 설탕을 살 사람을 찾았다며 [[edward-kenway|에드워드]]를 에드워드라고 부르자, 에드워드는 [[woodes-rogers|로저스]]에게 여기까지 데려다 준 상인에게 조심하느라 다른 이름을 알려 줬다고 둘러댄다. [[laureano-torres|토레스]]는 이자가 [[templars|템플 기사단]]과 [[assassins|암살단]]이 10년 넘게 찾아다니던 남자라며 [[roberts|로버츠]]를 보여 주고, 그의 피를 [[blood-vial|유리병]]에 받는다. [[julien-du-casse|뒤 카스]]는 옛날이야기에 따르면 [[observatory|관측소]]에 들어가려면 현자의 피가 있어야 한다고 하고, 토레스는 열쇠를 손에 넣었으니 이제 장소만 알면 된다며 그를 저택으로 데려가라고 한다. 가는 길에 토레스는 에드워드에게 전에 쓴 편지에서 마야인들의 스승 [[ah-tabai|아흐 타바이]]를 없애고 싶다고 했는데 그 계약을 마쳤느냐고 묻고, 에드워드는 오는 길에 복잡한 일이 생겨 못 했다고 한다. 토레스는 유리병과 함께 가져온 지도로 그 일을 마칠 것이라고 한다. 암살단이 습격해 오자 토레스는 어떤 대가를 치러서라도 현자를 넘겨주지 말라고 하고, 에드워드는 달아나던 로버츠를 붙잡는다. 로버츠는 에드워드에게 애완견 같다고 한다. 로저스는 잉글랜드로 떠나며 운이 좋다면 자신도 총독이 되어 돌아올 것이라고 하고, 토레스는 에드워드에게 장기 투자의 첫 지급금이라며 보상을 건네고 내일 정오쯤 현자 심문에 참석하라고 한다.",
        links: ["havana"],
        sources: at(AC4_P4, [16, 420])
      },
      {
        id: "ev-ac4-claiming", year: 1715, month: 7, game: "ac4",
        title: "정당한 요구",
        brief: "보상이 고작 천 레알이라며 투덜대던 [[edward-kenway|에드워드]]는 [[observatory|관측소]]를 찾아 팔면 서인도에서 가장 부유한 사략꾼이 될 거라며 현자를 찾아가지만, 감방은 비어 있고 경비병들만 쓰러져 있다. 에드워드는 정체가 들통나고, [[laureano-torres|토레스]]는 그를 보물 함대에 태워 세비야로 보내라고 한다.",
        summary: "[[edward-kenway|에드워드]]는 [[stede-bonnet|보넷]]에게 그 고생을 해서 지도를 갖다 줬더니 고작 천 레알이라며, [[laureano-torres|토레스]] 같은 구두쇠가 세계를 지배하는데 어떻게 부자가 되겠느냐고 투덜댄다. 에드워드는 총독이 찾는 [[observatory|관측소]]가 사람들을 찾아내 어디 있는지 보여 주는 장치라며, 그걸 원하는 사람에게 팔면 서인도에서 제일 돈 많은 사략꾼이 될 것이라고 하고, 현자를 단둘이 만나러 간다. 감방은 비어 있고 경비병들이 쓰러져 있으며, 에드워드는 거구의 남자에게 붙잡힌다. 토레스가 본명을 묻자 에드워드는 꺼져 선장이라고 둘러대고, 현자를 풀어 준 건 자신이 아니라고 한다. 토레스는 그를 항구로 끌고 가 보물 함대에 태워 세비야로 보내라고 하고, 보물을 가져다준 걸 잊었느냐는 에드워드에게 [[duncan-walpole|던컨 월폴]]에게서 훔친 것 아니냐고 한다. 정신을 잃은 에드워드는 예전의 일을 떠올린다. 캐롤린의 아버지는 [[caroline|캐롤린]]에게 이놈은 육지에서도 바다에서도 잘하는 일이 하나도 없다고 하고, 에드워드는 캐롤린에게 항구로 미끄러지듯 들어오는 배의 갑판에 자신이 서 있고 주머니에서 금화가 쏟아지는 모습을 상상해 보라고 한다.",
        links: ["havana"],
        sources: at(AC4_P4, [560, 817])
      },
      {
        id: "ev-ac4-treasure-fleet", year: 1715, month: 7, day: 30, game: "ac4",
        title: "보물 함대",
        brief: "보물 함대의 배에 갇힌 [[edward-kenway|에드워드]]는 함께 갇힌 [[adewale|아데웰]]과 탈출해 무기를 되찾고, 다른 배의 죄수들을 풀어 준다. 허리케인이 다가오는 가운데 두 사람은 범선을 빼앗아 물기둥을 피해 폭풍을 빠져나오고, 에드워드는 그 배를 갖기로 한다.",
        summary: "보물 함대의 배 밑에 묶여 있던 [[edward-kenway|에드워드]]는 함께 묶인 [[adewale|아데웰]]에게 저녁을 건네고, 아데웰은 그것으로 족쇄를 풀고 에드워드도 풀어 준다. 아데웰의 계획은 무기를 찾아서 배를 탈취하는 것이다. 경비병들은 폭풍이 심상치 않다고 걱정한다. 아데웰은 함대에 죄수들이 많으니 그들을 풀어 주면 함께 항해할 것이라고 하고, 에드워드는 배들을 돌며 죄수들을 풀어 준다. 풀려난 죄수는 지옥까지 따라가겠다고 한다. 두 사람은 함대의 범선을 빼앗고, 에드워드는 반은 앞 돛대, 반은 주 돛대를 맡으라며 허리케인보다 빨리 달아나자고 한다. 아데웰은 범선들이 이런 바람에 너무 느려 쫓아오지 못할 것이라고 한다. 물기둥을 피해 폭풍을 빠져나온 뒤 에드워드는 바다신의 목구멍까지 들어갔다가 탈출한 것이나 다름없었다며 아데웰과 이름을 나누고, [[nassau|나소]]에 가 본 적 있느냐는 물음에 아데웰은 아직이라고 한다. 에드워드는 많이 망가졌지만 이 배는 자신이 갖겠다며 집으로 가자고 한다.",
        links: [],
        sources: at(AC4_P4, [817, 1506])
      },
      {
        id: "ev-ac4-tyro-captain", year: 1715, month: 7, monthTo: 9, game: "ac4",
        title: "풋내기 선장",
        brief: "[[edward-kenway|에드워드]]는 빼앗은 범선을 어릴 때 스완지에서 좋아하던 새의 이름을 따 [[jackdaw|잭도우 호]]라고 부르기로 하고, [[adewale|아데웰]]은 갑판수를 맡는다. 아데웰의 조언에 따라 [[nassau|나소]]에 가기 전 아바코 섬에 들러 사냥을 하고, 에드워드는 두 번째 권총집을 만든다.",
        summary: "[[edward-kenway|에드워드]]는 [[adewale|아데웰]]에게 이 배를 [[jackdaw|잭도우]]라고 부르겠다며 어릴 때 스완지에서 좋아하던 똑똑한 새라고 한다. 배를 자기 것이라고 했을 때 기분이 상했느냐는 물음에 아데웰은 공평하지 않은 놈들과 항해하다 보면 참아야 하는 일이라고 한다. 에드워드가 자네는 선장감은 못 되겠다며 어떤 역을 맡겠느냐고 묻자 아데웰은 갑판수면 충분하다고 한다. 신참 선장에게 조언할 게 있느냐는 물음에 아데웰은 [[nassau|나소]]에 도착하기 전에 잘 먹고 쉬며 마실 물을 구하고, 수리와 음식을 위해 사냥도 해야 한다고 한다. 에드워드는 선창에서 화약과 권총 몇 자루를 봤다며 두 번째 권총집을 만들어 보겠다고 한다. 아데웰은 오늘 아침 갑판을 걷다 화약 심지가 엉망으로 쌓여 있고 하나는 아직 불씨가 남아 있었으며, 바로 옆 화약통 2개가 붙어 있어 불똥만 튀면 폭발할 기세였다고 한다. 대포도 화문이 막히고 몸통이 녹슬었으며 포신이 망가지고 약실 밧줄은 다 썩었다며, 비웃음과 고함만으로 매번 이길 수는 없으니 좋은 장비와 관리가 필요하다고 한다. 에드워드는 이 배와 선원들을 꼭 훌륭하게 만들어 보자고 한다. 아바코 섬에서 사냥해 새 권총집을 만든 에드워드에게 아데웰은 선창에서 가져온 권총을 건네고, 에드워드는 입으로 부는 화살총보다는 조금 낫다며 쓸 만하다고 한다. 아데웰이 선원들도 문명을 접하고 싶어 한다며 닻을 올리자고 하자, 에드워드는 나소엔 문명의 그림자도 없지만 언제나 즐거운 곳이라고 한다.",
        links: [],
        sources: at(AC4_P5, [38, 470])
      },
      {
        id: "ev-ac4-now-hiring", year: 1715, yearVerified: true, month: 9, game: "ac4",
        title: "즉시 고용하세요",
        brief: "1715년 9월 [[nassau|나소]]에 도착한 [[edward-kenway|에드워드]]는 선술집에서 [[edward-thatch|에드 대치]], [[benjamin-hornigold|벤 호니골드]], [[james-kidd|제임스 키드]]에게 [[adewale|아데웰]]을 [[jackdaw|잭도우 호]]의 갑판수로 소개한다. 영국 군인들에게 시달리던 해적들을 구해 선원으로 모으고, 교수형을 당할 뻔한 남자도 구한다. 에드워드가 [[observatory|관측소]] 이야기를 꺼내자 [[james-kidd|키드]]는 보물이 숨겨진 신전이나 무덤 같은 전설이라고 하지만, [[edward-thatch|대치]]와 호니골드는 환상일 뿐이라고 한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 영상에는 '[[nassau|나소]], 바하마 1715년 9월'이라는 화면이 나온다. 해변에서 [[edward-thatch|에드 대치]]와 [[benjamin-hornigold|벤 호니골드]]는 영국군 대위에게 나를 체포한다고 말해 보라며 조롱하고 대장한테로 도망가라고 한다. [[edward-kenway|에드워드]]는 [[adewale|아데웰]]에게 저들과 전쟁이 끝나기 전에 사략질을 했다고 한다. 선술집에서 에드워드는 아데웰을 [[jackdaw|잭도우 호]]의 갑판수라고 소개하고, 이 친구들이 우리 연맹에 중요한 역할을 해 줄 거라며 에드 대치, 벤 호니골드, [[james-kidd|제임스 키드]]를 소개한다. 호니골드가 저자가 권총을 들고 있게 놔뒀느냐고 하자 에드워드는 아데웰이 목숨을 구해 줬다며 배에 탈 선원들을 찾는 중이라고 한다. [[edward-thatch|대치]]는 쓸 만한 놈들이 몇십 명 있지만 2주일쯤 전에 나타난 배 한 척의 사람들이 자기들 구역인 것처럼 설치고 다닌다며 조심하라고 하고, 아데웰은 선원을 찾으면 잭도우 호로 보내라고 한다. 에드워드는 영국 군인들에게 시달리던 해적들을 구해 선원으로 모은다. 한 여성이 군인들이 남자를 붙잡아 교수형을 시키려 한다고 알리자, 에드워드는 그를 구해 낸다. 호니골드가 이제 약탈할 건수가 많은 곳으로 가고 싶겠다고 하자 에드워드는 [[observatory|관측소]]라는 곳을 들어 본 적이 있느냐고 묻는다. [[james-kidd|키드]]는 엘도라도나 젊음의 샘 같은 전설에 나오는 장소이며 보물이 숨겨진 신전이나 무덤 같은 곳일 거라고 하고, 에드워드는 그거라며 무언가를 보여 준다. 대치는 동화 속 이야기보다 금이 중요하다고 하고, 에드워드는 스페인 배를 터는 것보다 수만 배 많은 보물을 찾을 수 있다고 한다. 호니골드는 왕의 재산을 털어 그 백성에게 파는 게 우리가 돈 버는 방법이라며 꿈 깨라고, 환상 속에나 존재하는 것이라고 한다.",
        links: [],
        sources: at(AC4_P5, [470, 1020])
      },
      {
        id: "ev-ac4-prizes-plunder", year: 1715, month: 9, game: "ac4",
        title: "보상과 약탈",
        brief: "[[benjamin-hornigold|호니골드]]는 [[edward-kenway|에드워드]]에게 상선을 노략질하는 법을 가르친다. 둘은 망원경으로 화물을 실은 범선을 찾아 가라앉지 않을 만큼만 공격한 뒤, 배에 올라 선원들을 화물창에 가두고 화물을 빼앗는다. 평생 놀고먹을 건수를 찾겠다는 에드워드에게 호니골드는 [[caroline|그 여자]]는 잊어버리라며 있어야 할 곳은 잉글랜드가 아니라 [[nassau|나소]]라고 한다.",
        summary: "해변에서 [[benjamin-hornigold|호니골드]]가 [[jackdaw|잭도우 호]]를 두고 널판지 배도 그리 나빠 보이진 않는다고 하자, [[edward-kenway|에드워드]]는 내 배가 네 것보다 커서 부러운 거냐고 하고, 호니골드는 네 건 자메이카 배이고 자기는 스페인 게 더 좋다고 한다. 호니골드는 그 배를 어떻게 조종하고 어떻게 노략질하는지 보여 주겠다며 배에 오르고, 조타수는 뭘 하느냐는 물음에 에드워드는 직접 키를 잡는 데 자부심을 느낀다고 한다. 우린 노략질을 수도 없이 해 왔다는 에드워드에게 호니골드는 습격에 가담하는 것과 습격을 지휘하는 것은 아주 다르다고 한다. 호니골드는 화물을 잔뜩 실은 상선을 찾아야 한다며 망원경으로 보면 무슨 화물을 싣고 있는지, 경비가 어느 정도인지 알 수 있다고 한다. 노략질한 다음에는 권위를 발산하며 존경을 강요해야 하고, 상대가 언제라도 머리끝에서 발끝까지 껍질이 벗겨질 수 있다는 불안감을 품게 하는 것이 중요하다며, 대포를 쏘더라도 바다에서 화물을 건지는 건 재미없으니 침몰시키지는 말라고 한다. 범선에 오른 호니골드는 자신은 호니골드 선장이며 가진 걸 모조리 가져가겠지만 얌전히 있는 한 해치지 않겠다고 하고, 말이 통하지 않자 모두 화물창에 가두고 화물을 모조리 건져 내라고 한다. 훔친 화물을 이렇게 많이 싣고 다니니 불안하다는 에드워드에게 호니골드는 오늘 수입을 올리려면 더 가져가야 한다고 한다. 호니골드가 이 정도 배를 대여섯 번 털면 일 년은 놀고먹겠다고 하자, 에드워드는 평생 놀고먹을 건수를 찾고 있으며 그다음엔 서인도의 왕이 되어 있을 거라고 한다. 호니골드는 왕 같은 게 싫어서 나소로 온 것 아니냐고 하고, 에드워드는 아무튼 재산과 명망을 다 갖춘 사람이 될 거라고 한다. 호니골드는 [[caroline|그 여자]]는 잊어버리라며 있어야 할 곳은 잉글랜드가 아니라 [[nassau|나소]]라고 한다. 에드워드가 배가 가라앉을 정도로 금은보화를 싣고 고향으로 돌아가는 꿈을 이야기하자, 호니골드는 누구나 주인 없는 황금 상자를 열 개쯤 발견하고 싶어 하지만 그건 정직한 왕만큼이나 보기 드물다고 한다. 에드워드는 항만 관리소에서 잭도우 호를 손본다.",
        links: [],
        sources: at(AC4_P5, [1050, 1611])
      },
      {
        id: "ev-ac4-black-flag", year: 1715, month: 9, game: "ac4",
        title: "검은 깃발을 올려라",
        brief: "[[edward-thatch|대치]]는 아무 표식도 없는 검정 깃발이 인간의 원초적 자유를 원하는 동맹을 나타낸다며 [[edward-kenway|에드워드]]에게 깃발을 건넨다. [[benjamin-hornigold|호니골드]]와 함께 상선을 약탈해 해군을 끌어낸 에드워드는 군함을 무력화해 약탈하고, 관리에게 뇌물을 주어 악명을 잠재운다. [[adewale|아데웰]]은 선원 몇 명이 [[james-kidd|키드]] 선장과 근처 농장을 약탈하자고 이야기한다고 전한다.",
        summary: "[[benjamin-hornigold|호니골드]]는 이 기세로 가면 [[nassau|나소]]는 사상 최초로 사람들이 신이 처음 만들었을 때의 모습 그대로 편안하고 자유롭게 사는 곳이 될 거라고 한다. [[edward-thatch|대치]]는 슬슬 깃발을 만들 때가 됐다며, 아무 표식도 없는 검정 깃발로 인간의 원초적 자유를 원하는 우리 동맹을 나타내는 것이니 마음껏 휘날려 보라고 한다. 호니골드는 우리 공화국을 유지하려면 금도 금이지만 총이 필요하다며 전에 빌려줬던 목록을 돌려 달라고 하고, [[edward-kenway|에드워드]]는 해군을 습격하겠다는 거냐고 한다. 호니골드는 이 바다를 지나는 배들을 보면 군함보다 상선이 몇십 배 많다며 숨어서 해군을 유인하는 게 재미있는 일이라고 하고, 에드워드는 작은 물고기를 잡아 대어를 낚자고 한다. 약탈을 이어 가던 중 [[adewale|아데웰]]이 수평선에 군함이 보인다고 외치고, 에드워드는 같이 갈 사람은 '아이'라고 외치라며 발포 준비를 시킨다. 에드워드는 군함을 무력화하고 배에 올라 약탈한다. 호니골드는 이제 조용히 지내면서 뇌물을 주고 몰래 빠져나가야 한다며, 관리에게 적당히 뇌물을 주면 뒤를 쫓지 않을 거라고 하고, 에드워드는 언젠가 이 훌륭한 사마리아인을 만나 봐야겠다고 한다. 호니골드가 소질이 있다고 하자 에드워드는 이 일을 사랑해서 그런가 보다고 하지만, 언제까지나 노략질만 할 수는 없고 고향으로 돌아가 땅을 사고 영향력을 행사할 만큼의 돈을 벌 때까지만이라고 한다. 호니골드는 아직도 잉글랜드의 [[caroline|그 여자]]한테 돌아갈 꿈을 꾸고 있다며 여자는 여기에도 널렸다고 한다. 선원들 분위기를 묻는 에드워드에게 아데웰은 모두 웃고 있다며, 몇 명은 근처 농장을 약탈하려고 [[james-kidd|키드]] 선장과 만나는 것을 이야기하고 있다고 한다. 에드워드는 거창하다면서도 좋은 생각이라고 한다.",
        links: [],
        sources: at(AC4_P6, [25, 782])
      },
      {
        id: "ev-ac4-sugarcane", year: 1715, month: 9, game: "ac4",
        title: "사탕수수와 설탕",
        brief: "[[edward-kenway|에드워드]]는 [[james-kidd|키드]]에게서 근처 섬에 수십 개의 농장을 가진 벡포드라는 부자 이야기를 듣고 그의 대리인을 미행한다. 대리인의 배를 쫓는 동안 [[adewale|아데웰]]은 농장에서 사탕수수 즙을 끓이는 일을 했던 시절을 이야기한다. 농장에 몰래 들어간 에드워드는 창고 열쇠를 훔쳐 창고를 약탈한다.",
        summary: "[[edward-kenway|에드워드]]는 [[james-kidd|키드]]를 죽은 [[william-kidd|윌리엄 키드]]의 사생아라며 얼굴은 아직 소년인데 아버지보다 열 배는 더 독하다고 맞이한다. 키드가 그 옷은 [[havana|하바나]]의 멋쟁이한테서 훔친 거냐고 하자, 에드워드는 시체한테서 구했다며 얼마 전까지만 해도 [[duncan-walpole|자기 앞에서 시부렁거리던 녀석]]이었다고 한다. 키드는 매일 설탕을 실은 범선이 근처 농장에서 오가며 대부분 여기 정박해 물건을 판다며, 오늘 주머니를 채워 줄 사람이 올 것이니 그의 농장을 털고 싶다면 안내해 주겠다고 한다. 농장 주인이 벡포드냐는 물음에 키드는 이 섬 근방에 수십 개의 농장을 가진 악독한 부자라고 하며, 여기 어딘가 있는 대리인을 따라가면 보상을 얻을 수 있다고 한다. 대리인은 상인에게 벡포드 씨가 공정하다고 생각하는 가격과 품질로 거래하면 된다며 해적이지만 상품 보는 안목은 있다고 하고, 부하에게 농장으로 돌아가 재고 조사를 해야겠다며 올해는 풍작이었다고 한다. 대리인의 배를 쫓으며 [[adewale|아데웰]]은 에드워드가 대담한 생각을 하는 표정이라고 하고, 에드워드는 벡포드 일가 하나가 농장에 화물을 모아 놨다고 떠드는 걸 들었다며 그 화물을 빼내 더 높은 가격에 팔면 어떨까 한다. 아데웰은 벡포드 일가와 드랙스 일당은 악명이 높아 이름은 들었지만 그쪽 농장에서 일한 적은 없고, 자그마한 곳에서 주로 끓이는 일을 했다고 한다. 아데웰은 사탕수수를 잘라 금속 롤러 두 개 사이에 넣어 즙을 짜낸 다음 구리 솥에 넣어 끓여 수분을 증발시키는데, 그 온도가 무지막지하게 높아 피부에 살짝 닿기만 해도 끈끈이처럼 들러붙어 타 버리고 흉터가 크게 남는다고 한다. 너무 가까이 닻을 내리면 들킬 것이라는 에드워드에게 아데웰은 여기서 내려 몰래 들어가라며 [[jackdaw|잭도우 호]]는 자신들이 지키겠다고 한다. 농장의 병사들은 윌밍턴의 생일이라며 술에 취해 있고, 대리인은 누가 따라오는 것 같다며, 해적 같지만 해적 배치고는 너무 크고 노예무역선도 아니었다며 보초를 두 배로 늘리라고 한다. 대리인이 책임자를 찾으며 창고 열쇠를 가져오라고 외치는 사이, 에드워드는 열쇠를 가진 사람을 찾아 열쇠를 훔치고 창고를 약탈한다.",
        links: [],
        sources: at(AC4_P6, [834, 1560])
      },
      {
        id: "ev-ac4-proper-defenses", year: 1715, month: 9, game: "ac4",
        title: "방어 태세",
        brief: "해변의 모닥불 앞에서 [[edward-thatch|대치]]와 [[james-kidd|키드]]는 거의 500명이 [[nassau|나소]] 해안의 형제 동맹에 참여하기로 맹세했지만 아직 방어가 미흡하다고 한다. 대치의 제안으로 스페인 범선 엘 아르카 델 마에스트로 호를 훔치러 나선 [[edward-kenway|에드워드]]는 [[charles-vane|찰스 베인]]이 범선을 공격했다가 달아나는 것을 보고, 범선을 지키러 온 배들을 침몰시킨다. 범선이 [[julien-du-casse|뒤 카스]]가 주둔하는 섬으로 향하자, 에드워드는 [[havana|하바나]]에서 자신의 배를 본 그가 알아볼까 봐 어두워진 다음에 잠입하기로 한다.",
        summary: "해변의 모닥불 앞에서 [[edward-thatch|대치]]는 여기가 우리의 해적 공화국이라며 번영과 자유를 누리고 왕과 성직자와 빚 수금업자의 손에 놀아나지 않는다고 한다. [[james-kidd|키드]]는 거의 500명 가까이가 [[nassau|나소]] 해안의 형제 동맹에 참여하기로 맹세했다고 하고, 대치는 아직 방어가 미흡해 왕이 도시를 공격하면 그날로 끝장이라고 한다. [[edward-kenway|에드워드]]는 [[observatory|관측소]]를 찾아야 한다며 [[templars|템플 기사단]]이 말한 대로라면 천하무적이 된다고 하지만, 대치는 애들 동화에나 나오는 헛소리라며 스페인 범선을 한 대 훔쳐 모든 대포를 한쪽으로 모은 다음 부두에 정박시켜 놓자고 한다. [[adewale|아데웰]]이 스페인 범선을 훔치기는 쉽지 않을 거라며 점찍어 둔 배가 있느냐고 묻자, 대치는 아주 크고 묵직한 배가 있다고 한다. 엘 아르카 델 마에스트로 호를 찾아 나선 길에 대치가 [[jackdaw|잭도우 호]]를 스페인 놈 것을 훔친 거냐고 묻자, 에드워드는 허리케인 한복판에서 훔쳤다고 하고 아데웰은 보물선 함대가 해안에 부딪혀 박살 나기 직전이었다고 한다. 에드워드는 소문보다 천 배는 많았다며 그날 바다에 가라앉은 화물이 백만 파운드도 더 될 거라고 하고, 대치는 나중에 잠수해서 바다 밑을 찾아보자고 한다. 아데웰이 그럼 상선을 습격하지 않아도 되겠다고 하자, 대치는 해적 입에서 나약한 말이 나온다면서도 같은 생각이라며 칼싸움은 군대나 방해하는 놈들을 위해 아껴 두자고 한다. 거대한 범선을 발견한 대치는 정면으로는 오래 버티지 못할 거라며 거리를 유지하다 어둠 속에 몸을 숨겨 공격하자고 한다. 작은 배들이 범선을 공격하자 대치는 [[charles-vane|찰스 베인]]이라며 아주 무모한 녀석이라고 하고, 친구라고 할 사이는 아니지만 이런 일을 오래 함께 해 와서 존경하지 않을 수 없다고 한다. 베인이 꽁무니를 빼며 달아난 뒤 범선을 지키러 온 배들이 나타나자 대치는 범선은 포기하고 침입자들부터 혼내 주자고 하고, 에드워드는 스페인 배들을 침몰시킨다. 범선이 섬으로 향하자 대치는 뒤 카스라는 프랑스 대위가 주둔하는 천연 요새라고 한다. 에드워드가 [[julien-du-casse|쥘리앵 뒤 카스]]냐, 템플 기사단이냐고 묻자 대치는 이름은 맞지만 템플 기사단인지는 모르겠다고 한다. 에드워드는 그자를 안다며 그가 [[havana|하바나]]에서 자신의 배를 봤으니 누가 선장인지 궁금해할지 모른다고 하고, 대치는 범선을 포기할 수 없으니 좀 더 어두워진 다음에 잠입하자고 한다.",
        links: [],
        sources: at(AC4_P7, [105, 600])
      },
      {
        id: "ev-ac4-single-madman", year: 1715, month: 9, game: "ac4",
        title: "한 명의 미치광이",
        brief: "[[edward-kenway|에드워드]]는 선원들에게 투표를 붙여 범선을 탈취하기로 하고, 정글을 지나 섬 반대편 정착지에 잠입한다. 돛대 위에서 뛰어내려 [[julien-du-casse|쥘리앵 뒤 카스]]를 암살한 에드워드는 그의 몸에서 무언가를 발견하고, 뒤 카스는 [[templars|템플 기사단]]은 세계의 모든 제국을 무너뜨리고 자유롭고 개방된 세계를 만들 수 있다며 숨을 거둔다. [[jackdaw|잭도우 호]]가 만으로 들어오고, 에드워드는 이 해역은 이제 우리 것이라고 외친다.",
        summary: "[[jackdaw|잭도우 호]]에서 [[edward-kenway|에드워드]]는 선원들에게 우리 해적은 미치광이 한 사람의 명령에 따라 미친 짓을 하지 않고 다 함께 미치광이가 된다며, 지금 목표는 가로돛을 단 범선이고 그 범선을 [[nassau|나소]]에 갖다 놓으면 여러모로 쓸모가 있을 거라고 한다. 에드워드가 섬을 급습해 범선을 탈취하는 데 찬성하면 발을 구르며 '좋다'라고 외치고 반대하는 자는 '싫어요'라며 울라고 하자, 선원들은 모두 찬성하고 에드워드는 영국 의회도 이런 만장일치는 끌어내지 못했다고 한다. 에드워드는 정글을 지나 섬 반대편 정착지에 이르고, 화면 알림에는 이 섬이 [[great-inagua|그레이트 이나구아]]로 나온다. [[julien-du-casse|뒤 카스]]는 부하들에게 앞으로 한 달은 육지에서 식사할 일이 없을 테니 잔뜩 먹어 두라고 한다. 돛대 위에서 뛰어내려 뒤 카스를 찌른 에드워드는 나한테 준 선물을 기억하느냐며 보답하러 왔다고 하고, 뒤 카스는 대담하긴 하지만 영리하진 못하다고 한다. 에드워드는 미안하게 됐지만 자신이 아직 살아 있다고 [[templars|템플 기사단]]에 떠들면 곤란하다고 한다. 에드워드는 뒤 카스의 몸에서 무언가를 발견하고 이건 뭐냐고 한다. 뒤 카스는 기사단의 모든 것을 목격하고도 인생의 목적 없는 무지한 악당으로 평생 좀도둑으로 살아가는 게 네 야망이냐며, 우리는 세계의 모든 제국을 무너뜨리고 너 같은 기생충이 존재하지 않는 자유롭고 개방된 세계를 만들 수 있다고 하고, 네가 발견한 지옥이 네가 만들어 낸 지옥이기를 바란다며 숨을 거둔다. 잭도우 호가 만으로 들어오고, 에드워드는 이 해역은 이제 우리 것이라고 외친다.",
        links: [],
        sources: at(AC4_P7, [702, 1151])
      },
      {
        id: "ev-ac4-fisher-report", year: 2012, yearVerified: true, month: 12, day: 23, game: "ac4",
        title: "피셔의 보고",
        brief: "샘플 회수 팀장 피셔는 [[desmond|데스몬드 마일즈]]의 시신을 회수한 일을 보고한다. 데스몬드는 오른손에 뼈가 녹을 정도의 화상을 입은 채 숨져 있었고, 피셔는 그의 DNA 샘플과 백팩을 거두었다. 피셔는 클라우드 데이터베이스와 샘플 회수 제3팀 덕분에 데스몬드의 유산은 앞으로도 샘플 17로 제약 없이 쓰일 것이라고 한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트에서 신입 분석가가 동료의 컴퓨터에서 꺼낸 영상 파일이다. 영상에서 피셔는 2012년 12월 23일, 샘플 회수 팀장 피셔가 17번 실험체 [[desmond|데스몬드 마일즈]] 사례에 대해 보고한다고 밝힌다. 실험체는 사망한 상태였고 주변에는 아무도 없었으며, 사망 시각은 0시 7분쯤이었다. 피셔는 처음에는 이 회랑에서의 작전에 장애가 있을까 걱정했지만 팀의 기술과 능력으로 DNA 샘플을 거두었다고 하고, 실험체의 백팩을 직접 수거했으며 흥미로운 물건이 많아 자세한 분석이 필요할 것 같다고 한다. 실험체는 오른손에 손뼈가 녹을 정도의 화상을 입고 있었는데, 이런 화상은 이전에 비슷한 것조차 본 적이 없다고 한다. 클라우드 데이터베이스와 [[abstergo|앱스테르고]] 샘플 회수 제3팀 덕분에 17번 실험체의 유산은 앞으로도 17번 샘플로 사용되는 데 아무런 제약이 없을 것이라고 한다. 이 보고 영상은 [[templars|템플 기사단]]이 운영하는 [[abstergo|앱스테르고]]가 만든 것이다.",
        links: [],
        sources: at(AC4_P8, [389, 470])
      },
      {
        id: "ev-ac4-small-favor", year: 2013, month: 10, monthTo: 11, game: "ac4",
        title: "작은 부탁",
        brief: "[[melanie-lemay|멜라니]]가 신입 분석가에게 환영 선물을 주고, [[olivier-garneau|올리비에]]는 분석가에게 [[observatory|관측소]]에 관한 기억을 빨리 찾아 달라고 한다. [[john-abstergo-it|IT 담당자 존]]은 분석가에게 1급 보안 인가를 주어 휴가 간 동료의 컴퓨터를 해킹하게 하고, 분석가는 꺼낸 영상 파일을 로비의 [[rebecca-crane|배달원]]에게 건넨다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트다. [[animus|애니머스]]에서 로그아웃한 분석가에게 [[melanie-lemay|멜라니]]가 찾아와, 연구의 차원을 높여 준 뛰어난 직원에게 주는 상이라며 환영 선물을 준다. 회사에는 공식 보너스가 없으니 상을 많이 받아 두라고 하던 멜라니는 전화를 받고, [[olivier-garneau|올리비에]] 씨가 분석가를 만나고 싶어 한다며 맨 꼭대기 층 사무실로 가는 경로를 단말기에 추가해 준다. 엘리베이터에서 [[john-abstergo-it|IT 담당자 존]]이 연락해 앱스테르고의 모든 기술 관련 문제를 맡고 있다며, 볼일이 끝나면 부탁할 게 있다고 한다. 사무실에서 올리비에는 레티샤라는 사람과 통화하며, 구체적으로 폐기하라는 명령이 없는 이상 주력 프로젝트를 위험에 빠뜨릴 수 없다고 하고 할리우드도 해적 영화부터 시작했다며 주주 회의에서 함께 논의하자고 한다. 올리비에는 분석가의 데이터가 아주 원초적이라 가족 고객들에게 맞추려면 흙을 좀 털어 내야 한다며, [[edward-kenway|에드워드]]에게 제임스 본드 같은 성격을 주면 어떨까 한다. 이어 영상에 몇 번 등장한 [[observatory|관측소]]에 대한 구체적인 기억을 되도록 빨리 찾는 데 집중해 달라며, 자기 부탁이 아니라 [[abstergo|앱스테르고]] 사내의 높은 분들이 며칠째 그 문제로 자신을 들볶는다고 한다. 올리비에는 [[alan-rikkin|앨런]]의 전화를 받으며 다 잘 되고 있다고 한다. 존은 오늘 아침 휴가 간 동료가 비디오 파일을 주기로 하고 잊어버렸다며, 그 사람의 애니머스에 로그인해 파일을 찾아 배달원에게 전해 달라고 한다. 잠긴 문 앞에서 존은 자신이 1급 보안 인가를 갖고 있다며 이제 분석가도 1급이라고, 남용하지는 말라고 한다. 분석가는 코어를 우회해 데이터를 내려받고, 존은 찾은 파일을 단말기의 '내 파일'에 저장할 수 있도록 데이터베이스를 설치해 두었다고 한다. 내려받은 파일은 [[desmond|데스몬드 마일즈]]의 시신 회수에 관한 피셔의 보고 영상이다. 존은 그다지 유쾌한 내용이 아니니 보지 않는 게 좋을 거라며 건네주고 나면 없었던 일로 치라고 하고, 동료 컴퓨터를 해킹하는 건 불법이니 매일 하지는 말라고 한다. 로비의 커피 판매대에서는 [[shaun-hastings|션]]이 이 일은 자기 기술보다 한참 낮다고 투덜대고, 배달원 차림의 [[rebecca-crane|레베카]]는 커피가 형편없다고 놀린다. 션은 분석가에게 가엾은 레베카를 거의 30분이나 기다리게 했다고 하고, 레베카는 대신 사과한다며 데이터를 넘겨받고 영수증은 이메일로 보내겠다고 한다. 레베카가 떠나자 션은 다음부터 공짜 커피는 없다고 하면서도 저 여자 멋지지 않느냐고 한다. 존은 배달원이 왔다 갔다며 고맙다고, 해적 역할을 즐겁게 하라고 한다.",
        links: [],
        sources: at(AC4_P8, [28, 610])
      },
      {
        id: "ev-ac4-old-cove", year: 1716, yearVerified: true, month: 3, game: "ac4",
        title: "오래된 섬",
        brief: "[[caroline|캐롤린]]이 떠나는 꿈에서 깬 [[edward-kenway|에드워드]]는 [[great-inagua|그레이트 이나구아]]에서 [[james-kidd|키드]]와 마야 유적을 둘러본다. 키드는 에드워드에게 [[eagle-vision|감각]]의 재능이 있다고 한다. 둘은 [[julien-du-casse|뒤 카스]]의 저택에서 그의 열쇠로 상자를 열고, 에드워드가 [[havana|하바나]]에서 [[laureano-torres|토레스]]에게 판 지도를 보고 네 명의 [[templars|템플 기사단]]이 남은 열쇠를 갖고 있다는 것을 알게 된다. 키드는 몇 주 뒤 유카탄 반도 해안에서 만나자고 한다.",
        summary: "에드워드는 꿈에서 [[caroline|캐롤린]]과 다툰다. 캐롤린은 부모님이 같이 살자고 하셨다며, 아빠 말이 맞다고, 농장에서 일하며 그럭저럭 벌었는데 왜 만족하지 못하느냐고 한다. 에드워드는 그게 착취당하는 거지 돈을 버는 거냐며 평생 소작농 마누라로 살 거냐고 하고, 날 떠나겠다는 거냐고, 나중에 호강하며 살 텐데라며 캐롤린을 부른다. 어쌔신 크리드 IV: 블랙 플래그 영상에는 '[[great-inagua|그레이트 이나구아]] 1716년 3월'이라는 화면이 나온다. [[james-kidd|키드]]가 [[edward-kenway|에드워드]]를 깨우며 [[edward-thatch|대치]]는 범선을 타고 오늘 아침 떠났고 이 오래된 섬이 꽤 쓸모가 있을 거라고 확신하더라고 한다. 에드워드는 여기 함대를 주둔시킬 수도 있고 손보면 고향 같은 느낌도 들 거라며 마누라도 여기 오겠다고 할지 모른다고 하고, 키드가 결혼했느냐고 묻자 몇 년 전에 날 버렸다고 한다. 키드는 해적들은 럼주와 노략질보다 더 받들어 모셔야 할 대상이 있는 남자를 존중하지 않는다며 비밀로 하라고 한다. 키드는 에드워드를 마야 유적으로 데려가 수수께끼를 푸는 데 타고난 재능이 있는 것 같다며, 모든 감각을 하나로 집중해 물질 속으로 깊이 들어가 일렁이는 빛을 보라고 한다. 에드워드는 어렸을 때부터 이런 감각을 늘 느꼈지만 꿈이나 환상과 관련 있다고만 생각했다고 하고, 키드는 대개는 평생 깨닫지 못하지만 극소수는 숨 쉬듯 그 힘을 쓸 수 있으며, 지금 느끼는 건 과거와 현재의 생명이 남긴 활력의 잔여물인 생명의 빛이라고 한다. 에드워드가 땅에서 찾아낸 돌을 두고 키드는 팔지는 못하지만 다 모으면 엄청난 일이 생길 거라고 한다. 이어 둘은 [[julien-du-casse|뒤 카스]]의 저택으로 올라가고, 에드워드는 뒤 카스의 성격으로 보아 고문 기구가 있어도 놀라지 않을 거라고 한다. 키드의 말대로 뒤 카스가 갖고 있던 열쇠를 써서 하나를 연 에드워드는 이제 네 개 남았다고 하고, 키드는 네 명의 [[templars|템플 기사단]]이 나머지를 가지고 있는 것 같다며 지도의 이름들을 보여 준다. 에드워드는 그것이 [[havana|하바나]]에서 [[laureano-torres|토레스]] 총독에게 팔았던 지도라는 것을 알아보고, 키드가 경고를 해 줘야 하지 않겠느냐고 하자 다른 네 개의 열쇠를 찾을 수 있다면 그러겠다고 한다. 떠나려는 키드는 지금 모습은 네 본모습이 아니라고 하고, 에드워드가 키드는 [[nassau|나소]]에서 말한 것보다 [[observatory|관측소]]에 대해 더 많이 아는 것 같다고 하자 몇 주 후 유카탄 반도 해안 위도 20도 3분에서 만나자고 한다. [[jackdaw|잭도우 호]]에서 [[adewale|아데웰]]은 마을에 흩어져 있던 항해 지도와 장부를 선장실에 가져다 놓았다고 하고, 에드워드는 함대를 꾸릴 때 도움이 되겠다고 한다. 아데웰이 영국 놈들이 무릎 꿇는 꼴을 보고 싶다고 하자 에드워드는 진짜 웨일스 출신처럼 말한다고 하고, 마스터 키드가 [[tulum|툴룸]]에서 귀한 물건을 보여 준다고 했다며 그에게는 양심 한구석을 찌르는 무언가가 있다고 한다. 아데웰은 툴룸으로 방향을 잡는다.",
        links: [],
        sources: at(AC4_P9, [30, 830])
      },
      {
        id: "ev-ac4-nothing-true", year: 1716, month: 3, monthTo: 5, game: "ac4",
        title: "진실은 없다...",
        brief: "[[tulum|툴룸]]에서 [[james-kidd|키드]]를 찾던 [[edward-kenway|에드워드]]는 암살단원들이 지키는 곳을 몰래 지나 키드를 만난다. 키드가 고대의 문을 열자 [[ah-tabai|아흐 타바이]]가 에드워드를 제압하고, 암살자 [[duncan-walpole|월폴]]은 어디 있느냐며 [[havana|하바나]]에서 형제자매를 죽였다고 꾸짖는다. 키드가 에드워드에게 그 감각이 있다고 하자, 아흐 타바이는 현자의 얼굴을 알아볼 수 있는지 확인하겠다고 한다.",
        summary: "[[tulum|툴룸]]에서 [[james-kidd|키드]]를 찾는 [[edward-kenway|에드워드]]의 귀에 [[assassins|암살단]]원들의 대화가 들린다. 그들은 스승님이 무슨 일이든 대비하라고 했다며 [[templars|템플 기사단]]이 위치를 알아냈을지 모른다고 하고, 그 영국인이 처음부터 우리를 갖고 놀며 믿음을 배반했다고, 심지어 [[ah-tabai|아흐 타바이]]조차 그의 매력에 넘어갔다고 한다. 다른 이들은 배 한 척이 해안에 바짝 붙어 지나갔다며, 아흐 타바이가 기사단이 일 년째 거리를 좁혀 오고 있으니 경계를 늦추지 말라고 했다고 한다. 에드워드를 본 이들은 사기꾼이 반역자의 옷까지 입었다고 한다. 키드를 만난 에드워드는 완전히 개판이라며 이 승려들이 약속한 보물을 지키느냐고 하고, 키드는 알려 줄 비밀이 있다고 했지 쉬울 거라고는 안 했다며 문을 연다. 안에서 아흐 타바이가 에드워드를 제압하고 암살자 [[duncan-walpole|월폴]]은 어디 있느냐고 묻는다. 에드워드가 자신을 죽이려다 죽어 땅에 묻혔다고 하자, 아흐 타바이는 월폴이 죽은 것은 유감스럽지 않지만 그의 마지막 배신을 에드워드가 마무리 지었다며, [[havana|하바나]]에서 우리 형제자매를 죽였다고 한다. 키드는 그에게 '그' 감각이 있다고 하고, 아흐 타바이는 제임스 말로는 템플 기사단과 어울렸다는데 현자라고 불리는 남자를 보았느냐고, 다시 보면 알아볼 수 있느냐고 묻는다. 아마도라는 대답에 아흐 타바이는 확인해 봐야겠다고 하고, 키드는 아무 말 하지 말고 따라오라고 한다.",
        links: [],
        sources: at(AC4_P9, [1112, 1616])
      },
      {
        id: "ev-ac4-sage-secret", year: 1716, month: 3, monthTo: 5, game: "ac4",
        title: "현자의 숨겨진 비밀",
        brief: "[[james-kidd|키드]]는 [[edward-kenway|에드워드]]에게 [[ah-tabai|아흐 타바이]]가 자신의 스승인 암살자이며, [[assassins|암살단]]의 신조는 '진실은 없다. 모든 것이 허용된다'라고 알려 준다. 둘은 사원 안의 수수께끼를 풀고, 에드워드는 수백 년은 되어 보이는 조각상이 [[roberts|현자]]라는 것을 알아본다. 에드워드는 [[templars|템플 기사단]]이 현자의 피를 [[blood-vial|유리 정육면체]]에 담았고 [[observatory|관측소]]에 대해 묻자 현자가 탈출했다고 말한다.",
        summary: "아무 설명도 없이 끌어들였다며 그 광대는 누구냐는 [[edward-kenway|에드워드]]에게 [[james-kidd|키드]]는 [[ah-tabai|아흐 타바이]]라는 암살자이며 자신의 스승이라고 한다. 키드는 우리는 [[assassins|암살단]]이고 신조를 따르지만, 신조에 복종하는 것이 아니라 신조에 따라 현명해지는 것이라며 '진실은 없다. 모든 것이 허용된다'가 이 세계에서 유일하게 확실한 것이라고 한다. 에드워드가 모든 게 허용된다는 게 마음에 든다며 좋을 대로 생각하고 행동하면 된다는 거냐고 하자 키드는 흉내는 잘 내지만 이해는 못 했다고 한다. [[templars|템플 기사단]]이 쫓는 게 너희냐는 물음에 키드는 에드워드가 나타나 일을 엉망으로 만들기 전까지는 자신들이 그들을 궁지로 몰았지만 이제 저쪽이 우위에 섰다고 한다. 둘은 물속 통로를 지나 사원 깊숙이 들어가고, 키드는 보여 주려는 것을 보면 머리가 돌아 버릴지도 모르니 충격을 잘 견디길 바란다고 한다. 조각상과 바닥 그림의 포식자와 먹잇감을 짝지어 수수께끼를 풀자 조각상 하나가 드러나고, 에드워드는 저 사람이 [[roberts|현자]]라며 수백 년은 되어 보인다고 한다. 키드는 그보다 더 오래됐다며 확실하냐고 묻고, 에드워드는 눈을 보면 알 수 있다고 한다. 에드워드는 기사단이 현자에게서 피를 뽑아 [[blood-vial|유리로 된 정육면체]]에 넣었다고 하고, 키드는 이런 거냐며 똑같은 것을 꺼내 보인다. 에드워드는 기사단이 현자에게 [[observatory|관측소]]에 대해 물어봤는데 그 직후 현자가 탈출했다고 하고, 키드는 여기서 볼일은 끝났다고 한다.",
        links: [],
        sources: at(AC4_P10, [28, 557])
      },
      {
        id: "ev-ac4-overrun", year: 1716, month: 3, monthTo: 5, game: "ac4",
        title: "몰려드는 많은 적",
        brief: "[[ah-tabai|아흐 타바이]]는 다른 현자가 나타나 [[observatory|관측소]]를 향한 경쟁이 다시 시작되었다고 한다. [[edward-kenway|에드워드]]는 붙잡힌 암살자들과 선원들을 구하고, [[james-kidd|키드]]는 군인들을 데려온 노예 상인 [[laurens-prins|로렌스 프린스]]가 오랜 표적이었다고 한다. 아흐 타바이는 에드워드에게 다시는 오지 말라고 하고, 키드는 그에게 서인도의 암살 계약을 맡긴다.",
        summary: "사원에서 나온 [[edward-kenway|에드워드]]가 안에서 본 게 뭐냐고 외치자 [[james-kidd|키드]]는 조용히 하라고 한다. [[ah-tabai|아흐 타바이]]는 신전의 조각상이 [[havana|하바나]]에서 본 남자였느냐고 묻고, 에드워드는 빌어먹을 정도로 똑같았다고 한다. 아흐 타바이는 다른 현자를 찾은 것이니 [[observatory|관측소]]를 향한 경쟁이 다시 시작되었다고 하고, 에드워드가 템플 기사단에 팔아넘긴 지도를 보고 그들이 여기까지 왔으니 이제 두 제국의 요원들이 본거지 위치를 알게 되었다고 한다. 그는 저들이 에드워드의 부하들도 생포했다며 부하의 목숨을 어떻게 여길지 궁금하다고 하고, 키드는 자신이 처리하겠다며 에드워드에게 시선을 끌지 않고 부하를 구할 수 있다며 다트를 건넨다. 에드워드는 붙잡힌 암살자들과 선원들을 구해 낸다. 군인들은 사원에 금과 보석이 가득할 거라고 하고, 네덜란드 사람은 프린스라는 노예 상인으로 해밀턴 총독의 마크의 편지를 가져왔으니 정중히 대해야 한다고 한다. 풀려난 암살자들은 고맙지만 용서는 없다고 하고, 이 군인들을 데려온 것은 노예 상인 [[laurens-prins|로렌스 프린스]]라고 한다. [[adewale|아데웰]]은 노예 상인들을 처치하자고 한다. 키드는 저기 너저분하게 생긴 노인이 로렌스 프린스라는 네덜란드 노예 상인으로 지금은 자메이카에서 왕처럼 살고 있으며, 오랫동안 표적이었는데 거의 잡을 뻔했다고 한다. 아흐 타바이는 에드워드에게 놀라운 기술을 가졌지만 무례하고 거만하며 입을 자격이 없는 제복을 입고 다닌다고 하고, 에드워드가 모든 게 허용된다고 할 때는 언제냐고 하자 하바나와 그 외 장소에서 저지른 실수는 사면해 주겠지만 이곳에 다시는 발을 들이지 말라고 한다. 키드는 에드워드가 자신들 행세를 하며 대의에 치욕을 안긴다며 비웃음을 받아도 싸다고 하고, 자신들은 평화와 질서라는 명목 아래 모든 제국을 지배하려는 [[templars|템플 기사단]]과 그들과 관련된 자들을 처치한다고 한다. 에드워드가 [[julien-du-casse|뒤 카스]]의 유언 같다고 하자 키드는 이건 사람들을 지배하고 자유를 빼앗는 통제의 문제라고 한다. 키드는 신념에 동조하지 않는다면 돈이라면 좀 더 친해질 수 있겠느냐며 서인도에서 자신들과 계약하면 돈을 지급하겠다고 한다. 키드는 2, 3년 전 스페인 한 마을에서 아흐 타바이를 만나 지혜로운 그를 신뢰하게 되었다고 하고, [[assassins|암살단]]과 템플 기사단의 전쟁은 세계 곳곳에서 수천 년간 이어져 왔으며 이 신대륙의 원주민들도 신조와 비슷한 철학을 오래 갖고 있었다고 한다. 문화와 종교와 언어가 사람들을 구분 짓지만 암살단의 신조는 모든 경계를 넘어 삶에 대한 애착과 자유를 섬긴다고 하고, 에드워드가 [[nassau|나소]]와 비슷하다고 하자 비슷하지만 똑같지는 않다고 한다. 키드는 에드워드에게 마야 현판에서 찾은 작은 돌을 문에 넣게 하고, 이런 게 수십 개 더 있으며 다 찾으면 위험에 빠뜨린 사람들의 존경을 얻고 문 뒤의 수백 년 된 보물도 얻을 것이라고 한다. 키드는 나소로 돌아가느냐는 물음에 당분간 여기가 자기 집이라고 한다.",
        links: [],
        sources: at(AC4_P10, [563, 1400])
      },
      {
        id: "ev-ac4-forts", year: 1717, yearVerified: true, month: 1, game: "ac4",
        title: "요새",
        brief: "[[nassau|나소]]에 [[charles-vane|찰스 베인]]과 [[jack-rackham|랙컴]]이 찾아와, 쿠바 총독이 근처 요새에서 많은 금을 받을 거라고 알린다. [[edward-thatch|대치]]는 이제부터 자신을 검은수염이라 부르라고 한다. [[edward-kenway|에드워드]]는 요새를 함락하고, [[laureano-torres|토레스]]에게서 그 금이 [[roberts|현자]]의 몸값이며 현자를 찾았다는 사람은 [[kingston|킹스턴]]의 노예 상인 [[laurens-prins|로렌스 프린스]]라는 말을 듣는다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 영상에는 '나소, 바하마 1717년 1월'이라는 화면이 나온다. [[nassau|나소]]의 선술집에 [[charles-vane|베인]] 선장과 [[jack-rackham|랙컴]]이 찾아온다. 베인은 여기가 새로운 리베탈리아라고 하더니 자기가 털고 다녔던 다른 도시하고 똑같이 냄새가 고약하다고 하고, 랙컴은 표정이 왜 그러냐며 [[edward-kenway|에드워드]]를 놀린다. 에드워드가 나소에 잘 왔다며 여긴 누구나 정당한 몫을 받는 곳이라고 하자, 베인은 무슨 빌어먹을 수도원이냐고 하고 랙컴은 나소가 누구나 하고 싶은 대로 하는 곳이라고 들었다고 한다. [[edward-thatch|대치]]는 다만 남들이 그렇게 하는 걸 방해하면 안 된다고 한다. 베인이 대치 선장이 언제 그렇게 어마어마한 수염을 길렀느냐고 하자, 대치는 이제부터 검은수염이라 불러 달라며 배에도 검은 깃발을 달 거라고 하고 둘이 이 먼 북쪽까지 어쩐 일이냐고 묻는다. 베인은 쿠바 총독이 이 근처 요새에 엄청난 양의 금을 받으러 와 있으며, 금을 수령할 때까진 거기 눌러앉아 노닥거릴 거라고 한다. 에드워드는 [[laureano-torres|토레스]] 총독이 직접 납셨다면 뭔가 다른 게 있어 보인다고 한다. [[jackdaw|잭도우 호]]에서 에드워드가 토레스의 금을 탈취하고 몫을 받으면 아프리카로 돌아가느냐고 묻자, [[adewale|아데웰]]은 한 번도 가 보지 않은 곳으로 돌아갈 수는 없다며 자신은 트리니다드 출신으로 태어나면서부터 노예였다고 한다. 에드워드가 그래도 거기가 고향 같지 않겠느냐고 하자, 아데웰은 너는 파리가 고향으로 느껴지느냐고 되묻는다. 아데웰은 이 피부색과 목소리로 이 세상 어디에서 편안하게 살 수 있겠느냐며, 모든 시민의 이름을 알고 모두 이 나라를 물에 띄우기 위해 함께 일하는 잭도우 호라는 나라가 자신에게는 최선의 장소라고 한다. 에드워드는 잭도우 호의 시민들을 위하여 요새를 치자고 하고, 잭도우 호로 요새의 탑과 성벽을 무너뜨린 뒤 요새에 들어간다. 에드워드는 토레스에게 오랜만이라며, 지난번에는 [[duncan-walpole|던컨 월폴]]이었다고 하고 [[templars|템플 기사단]] 그랜드 마스터께서 이 먼 곳까지 어쩐 일이냐고 묻는다. 말하지 않겠다는 토레스에게 에드워드가 입술을 잘라 목구멍에 처넣겠다고 하자, 토레스는 2년 전 [[roberts|현자]]를 생포해 오면 보상을 주겠다고 했는데 오늘 누군가 현자를 발견했다고 알려 와서 금으로 보상을 지급하려는 것이라고 한다. 그게 누구냐는 물음에 토레스는 [[kingston|킹스턴]]에 사는 [[laurens-prins|로렌스 프린스]]라는 노예 상인이라고 하고, 에드워드는 마무리를 도와주겠지만 방식은 우리가 택하겠다며 토레스와 그의 금을 이용하겠다고 한다.",
        links: [],
        sources: at(AC4_P11, [48, 634])
      },
      {
        id: "ev-ac4-traveling-salesman", year: 1717, month: 4, game: "ac4",
        title: "여행하는 상인",
        brief: "[[edward-kenway|에드워드]]는 [[kingston|킹스턴]]에서 [[laureano-torres|토레스]]가 [[laurens-prins|로렌스 프린스]]에게 몸값 일부를 건네게 하고 [[roberts|현자]]가 있는 곳까지 둘을 미행한다. 프린스를 노리던 [[james-kidd|키드]]는 에드워드의 부탁으로 칼을 거둔다. 그러나 프린스는 미행을 눈치채고 거래를 미루고, 에드워드는 프린스를 쫓는 키드를 막는다. 키드는 현자를 찾으면 프린스를 죽이는 일을 도우라고 한다.",
        summary: "[[kingston|킹스턴]]에서 [[edward-kenway|에드워드]]는 [[laureano-torres|토레스]]가 [[laurens-prins|프린스]]를 만나 몸값 일부를 건네고 나머지는 가까이 있다고 말하게 한 뒤, [[roberts|현자]]가 눈에 띄면 [[adewale|아데웰]]이 나머지 금을 들고 가서 현자와 교환하는 계획을 세운다. 아데웰은 에드워드가 부하들의 신망을 잃을 위험을 무릅쓰고 이 일을 혼자 한다며 저 가증스러운 노예 상인 때문에 곤란해질 걸 생각하니 불편하다고 하고, 젊은 키드 선장이 새치기하지 않는다면 말이라고 한다. 에드워드는 [[james-kidd|키드]]가 저 사람을 죽이려 한다는 것을 알아채고, 에드워드에게 여기서 뭘 하느냐고 묻는 키드에게 프린스가 현자에게 데려다줄 테니 현자가 나타날 때까지 기다려 달라고 한다. 키드는 칼을 거두겠지만 오래 못 기다린다고 한다. 토레스와 프린스는 걸으며 이야기를 나눈다. 프린스는 거의 1년 반 전인 1715년 11월에 토레스가 처음 로버츠라는 친구 이야기를 했다고 하고, 토레스는 그동안 상황이 많이 바뀌었다며 자신은 작년에 총독을 사직했다고 한다. 키드는 왜 도와주지 않느냐며 다 된 밥에 코를 빠뜨린다고 투덜댄다. 토레스가 킹스턴에 교회가 많다며 노예들을 기독교로 개종시켰느냐고 하자, 프린스는 기독교인을 노예로 만드는 것은 죄악이니 노예의 영혼을 인간으로 격상시키는 것은 소를 저녁 식사에 초대하는 것과 마찬가지라고 한다. 길에서 한 노예가 30년 동안 권리를 박탈했으면서 이제 와서 사람답게 행동하라는 거냐고 외친다. 토레스는 프린스에게 경악을 금치 못하겠다며 생각과 감정이 있는 인간은 누구나 존중받고 기회가 와야 한다고 믿는다고 하고, 모든 인종이나 성별이 평등하다는 말은 아니지만 노예제도는 장기적으로 스스로의 성공을 희생하게 될 거라고 한다. 프린스는 늙은이들이야 그때까지 살지도 못할 거라고 한다. 프린스는 토레스가 플로리다에서 총독을 했다는 이야기를 묻고, 토레스는 정계에서 잔뼈가 굵은 집안이라고 한다. 토레스가 헨리 모건이 파나마를 약탈했을 때 프린스가 함께 있었다는 이야기를 꺼내며 1671년이었느냐고 묻자, 프린스는 다 사실이지만 그 전투는 엄청난 돈과 자원의 낭비였다며 몇 해 지나지 않아 칼을 칼집에 넣고 자본과 자원으로 돈을 벌게 되었다고 하고, 직접 얻은 명예보다 돈으로 산 명예가 더 유쾌하다고 한다. 혼자 왔느냐는 물음에 토레스는 동료들은 없고 영국 상선의 탑승 허가를 받았다고 한다. 키드가 지금이라고 하자 에드워드는 현자부터 확인하자고 한다. 토레스가 몸값 일부를 보여 주자, 프린스는 자신과 같은 인종을 팔아넘기는 게 마음이 불편하다며 이 로버츠라는 친구가 무슨 원한을 샀느냐고 묻고, 오늘은 이쯤 하자며 미행이 없을 때 보자고 하고 부하들에게 처리하라고 한다. 키드는 너 때문에 일을 망쳤다며 프린스를 쫓아가고, 에드워드는 제임스를 불러 세우며 서로 도울 수 있다고 하지만 키드는 이번엔 말을 듣지 않겠다고 한다. 프린스가 살인자가 있다며 경비를 부르는 사이 에드워드는 키드를 붙잡는다. 키드는 그 자식을 1주일이나 미행하며 행동 하나하나를 기록했고 이제야 목표물을 둘이나 발견했는데 너 때문에 둘 다 놓쳤다고 한다. 에드워드는 그 사람들을 죽이게 둘 수 없었다며 현자를 찾아야 하지 않느냐고, 나중에 기회가 올 거라고 한다. 키드는 자신이 현자를 찾아내면 프린스를 죽이는 일을 도와 달라고 한다.",
        links: [],
        sources: at(AC4_P11, [766, 1400])
      },
      {
        id: "ev-ac4-unmanned", year: 1717, month: 4, game: "ac4",
        title: "아무도 없는",
        brief: "[[edward-kenway|에드워드]]와 [[james-kidd|키드]]는 [[laurens-prins|로렌스 프린스]]의 농장에 숨어든다. 키드가 여자라는 것이 드러나고, 에드워드는 프린스를 암살한다. 키드가 찾아낸 [[roberts|현자]]는 자신이 프린스 밑에서 일한다며 경보를 울리고 달아난다. 키드는 에드워드에게 자신의 본명이 메리 리드라고 밝히고, 아무에게도 말하지 말라고 한다.",
        summary: "[[kingston|킹스턴]]의 풍차 위에서 [[edward-kenway|에드워드]]가 술집에서 만나는 게 더 좋지 않으냐고 하자, [[james-kidd|키드]]는 목표물을 따라 킹스턴에 온 것이지 술 마시러 온 게 아니라고 한다. 에드워드는 키드는 [[laurens-prins|로렌스 프린스]]를 노리고 자신은 그 현자를 원하니 같이 움직이자고 하고, 키드는 현자는 우리 둘 다의 목표라며 상대를 잘 고르라고 한다. 키드는 경비가 농장을 빈틈없이 순찰하며 문제가 생기면 종을 울려 신호를 보내니 먼저 그것부터 무력화해야 한다고 하고, 경비가 너무 많아 잠입술에만 의존할 수 없으니 자신이 주의를 끌 테니 처치하는 건 에드워드가 하라고 한다. 이름이 제임스가 아니었느냐는 에드워드의 물음에 키드는 대개는 그렇게 부른다고 하고, 자신보다 먼저 프린스를 발견하면 죽이라며 보상이 돌아갈 거라고 한다. 에드워드는 젠장, 여자였던 거냐고 한다. 경비들은 토레스라는 스페인 사람이 여기 오다가 강도들한테 공격을 받았다고 이야기한다. 에드워드가 종탑들을 부수자, 키드는 문 앞에서 총에 맞았다며 쓰러지는 척하고 톰슨이라는 경비가 그녀를 들여보낸다. 경비들은 프린스 씨가 수상한 놈들이 있으니 오늘 보초를 잘 서라고 했다고 한다. 에드워드는 정원에서 [[laurens-prins|프린스]]를 암살한다. 프린스가 그 음흉한 눈초리는 뭐냐며 늙은이가 죽어 가는 게 그렇게 보고 싶으냐고 하자, 에드워드는 죽을 만한 일을 많이 했다며 인과응보라고 하고, 자신의 동기를 오해하지 말라며 오로지 돈 때문이라고 한다. 프린스는 나도 그랬다고 말한다. 키드가 이쪽이라며 그를 찾았다고 외치고, 붙잡힌 [[roberts|로버츠]]는 에드워드를 [[havana|하바나]]에서 본 [[templars|템플 기사단]]이라고 한다. 에드워드가 템플 기사단이 아니라 계략을 쓴 것이었으며 노예 상인에게서 구하러 왔다고 하자, 로버츠는 자신이 프린스 씨 밑에서 일한다고 하고 에드워드는 그 작자가 너를 템플 기사단에 팔아넘기려 했다고 한다. 로버츠는 세상에 믿을 놈이 하나 없다며 경보를 울리고 달아나고, 키드는 어서 달아나자고 한다. 추격을 따돌린 뒤 키드가 그자를 또 놓쳤느냐고 하자, 에드워드는 로버츠는 악마 같은 놈이었다며 구하러 왔는데 보답이 그따위라고 하고, 그러고 보니 놓친 남자가 한 명 더 있다며 본명이 뭐냐고 묻는다. 키드는 엄마나 친구들은 메리 리드라고 부른다며, 아무에게도 말하지 말라고, 그랬다간 너도 남자 구실 못하게 해 주겠다고 한다.",
        links: [],
        sources: at(AC4_P12, [99, 637])
      },
      {
        id: "ev-ac4-diving-medicines", year: 1718, yearVerified: true, month: 1, game: "ac4",
        title: "약을 찾아 잠수하기",
        brief: "[[nassau|나소]]에 병이 돌자 해적들은 영국의 [[kings-pardon|사면]]을 두고 다툰다. [[benjamin-hornigold|호니골드]]는 몸을 사리자고 하고, [[edward-thatch|대치]]는 여기가 자유인의 공화국이라며 사면을 받으려면 꺼지라고 한다. [[edward-kenway|에드워드]]는 2년 전 가라앉은 스페인 함대에 약이 있었다며 잠수종으로 찾자고 한다. 약이 상해 있자 대치는 불붙은 도화선을 모자에 꽂고 약을 직접 빼앗겠다고 한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 영상에는 '나소, 바하마 1718년 1월'이라는 화면이 나온다. [[nassau|나소]]의 선술집에서 [[anne-bonny|앤]]이라는 여자가 럼을 따른다. 그녀는 자기를 앤, 아니면 쌀쌀맞은 여자로 부르라고 한다. [[charles-vane|베인]]은 영국의 [[kings-pardon|사면]]이 나소를 치기 전의 속임수라고 하고, [[edward-thatch|대치]]는 버뮤다에서 온 선장에게 항복하는 해적은 사면해 준다는 말을 들었다고 한다. [[benjamin-hornigold|호니골드]]는 영국이 무장하고 돌아올 테니 해적질을 그만두고 몸을 사려야 한다고 한다. 대치는 여기가 우리의 공화국이며 자유인을 위한 자유로운 땅이라고 하고, 호니골드는 여기에 병들고 게으르고 멍청한 사람들밖에 안 보인다고 한다. [[edward-kenway|에드워드]]는 대치 편을 들고, 호니골드는 시체는 되살릴 수 없다고 한다. 대치는 사면을 받고 꺼지라고 한다. 에드워드는 영국의 눈을 끌지 않고 약을 구하자고 한다. 의사를 찾으려면 [[havana|하바나]]까지 가야 하지만, 2년 전 가라앉은 스페인 함대에 봉인된 유리병에 담긴 약이 있었으니 잠수종이 있으면 된다고 한다. 모두 동의하고, 호니골드는 대츠에게 대포는 쏠 생각도 말라고 하고 대치는 꺼지라고, 벤자민이라고 받아친다. 대치의 갤리선에서 [[stede-bonnet|보넷]]은 한 달 전에 대치를 만나 합류했다고 하고, 에드워드는 검은수염은 모자란 인간도 쓸모 있게 만든다고 한다. 에드워드는 상어가 도는 바닷속에서 상자 하나를 찾아내지만 약은 상해 있었다. 대치는 빼앗자고 하고, 에드워드가 사면 이야기를 꺼내자 호니골드 같은 소리라며 악마처럼 굴어야 한다고 한다. 대치는 불붙은 도화선을 꽂은 모자를 쓰고 사냥감에게 공포심을 심어 주라고 한다. 보넷은 세상에라고 하고, 에드워드는 멋지다고 한다. 대치는 에드워드가 조용한 방법을 찾지 못하면 자기가 직접 처리하겠다고 한다.",
        links: [],
        sources: at(AC4_P13, [45, 940])
      },
      {
        id: "ev-ac4-devils-advocate", year: 1718, month: 4, game: "ac4",
        title: "악마의 대리인",
        brief: "[[edward-thatch|대치]]는 약을 찾다가 영국 군함에 먼저 포를 쏴 궁지에 몰린다. [[edward-kenway|에드워드]]는 퀸 앤의 복수 호를 몰아 갤리온을 들이받고 선장을 죽인다. 대치의 부하 핸즈가 찾은 약에는 '찰스 타운'이라는 표시가 있었고, 대치는 한 달 후 찰스 타운에서 만나자고 한다.",
        summary: "[[benjamin-hornigold|호니골드]]의 배가 부서진 채 돌아온다. 호니골드는 검은수염이 약을 찾다가 영국 군함에 먼저 포를 쏘았다며 내버려 두라고 하고, [[edward-kenway|에드워드]]는 그를 찾으러 간다. 배 위에서 에드워드는 [[adewale|아데웰]]에게 두 사람의 다툼은 쓸데없으며 둘 다 [[nassau|나소]]를 위하는 마음이라고 한다. 에드워드는 답은 정치가 아니라 부와 힘이라며, [[observatory|관측소]]를 찾아 영국을 통째로 사들이거나 저들처럼 왕과 제국을 다스리겠다고 하고, 자기 인생을 사는 게 아니라 남의 심부름을 하는 기분이라고 한다. 아데웰은 선원들을 위해 항해하는지 자신을 위해 항해하는지 묻는다. 둘은 퀸 앤의 복수 호가 크게 부서지고 [[edward-thatch|대치]]가 수적으로 밀리는 것을 발견한다. 해안에서 대치는 [[stede-bonnet|보넷]]과 함께 싸우고 있었다. 대치가 책에서 배운 거냐고 하자 보넷은 몸으로 배우는 게 더 많다고 한다. 보넷이 고상한 대의를 위하여라고 하자 대치는 약을 말하는 거겠지라고 하고, 평범하기만 해선 전설이 탄생하지 않는다고 한다. 에드워드는 퀸 앤의 복수 호를 몰아 갤리온을 들이받고 선장을 죽인다. 대치는 자신은 살인을 즐기는 사람이 아니라며 약만 있으면 된다고 하고, 선장은 [[boston|보스턴]]에서 처형당한 해적들처럼 목매달릴 거라고 한다. 대치의 부하 핸즈가 찾아낸 약에는 '찰스 타운'이라는 표시가 있었다. 에드워드는 보급을 위해 찰스 타운으로 가야 한다고 한다. 보넷은 부자가 되려면 늘 피곤하게 걱정해야 하니 감당하지 못할 거라고 한다. 대치는 한 달 후 찰스 타운에서 만나자고 한다.",
        links: [],
        sources: at(AC4_P13, [985, 1518])
      },
      {
        id: "ev-ac4-siege-charles-town", year: 1718, month: 5, game: "ac4",
        title: "찰스 타운 포위",
        brief: "[[edward-thatch|대치]]는 찰스 타운 앞바다를 막고 인질을 잡은 채 약을 요구하지만 총독은 엿새째 답이 없다. [[edward-kenway|에드워드]]는 하루를 달라며 군인들을 미행해 공급 열쇠를 쥔 와이어트 선장을 암살하고 약 상자 둘과 약을 만들 방법을 가져온다. 대치는 북쪽에 볼일이 있다며 [[nassau|나소]]를 떠난다.",
        summary: "[[stede-bonnet|보넷]]은 이제 자기 배를 갖고 있었고, 검은수염이 자신을 놓아주었다고 하며 [[edward-kenway|에드워드]]와의 우정이 가장 소중한 발견이라고 한다. [[edward-thatch|대치]]는 인질을 잡고 찰스 타운 앞바다에 있었다. 대치는 저들 정부는 인질 따위 신경도 안 쓴다며, 조건은 약과 인질을 바꾸는 것뿐이었는데 엿새째 아무 말이 없으니 인질을 죽이든 부하로 삼든 하겠다고 한다. 에드워드가 찰스 타운 사람들이 다 보고 있다고 하자, 대치는 사정거리 밖이지만 눈에는 보이는 곳이라고 하고 1주일 전에 총독에게 부하를 보냈는데 소식이 없다고 한다. 에드워드는 하루를 달라고 한다. 에드워드는 [[jackdaw|잭도우 호]]로 군인들을 따라가고, 군인들은 검은수염이 여기 온 지 벌써 8일째라고 한다. 해안에 내린 에드워드는 작은 배를 미행하며 군인들의 이야기를 엿듣는다. 군인들은 라이더라는 이름과 머리에서 불을 뿜는 검은수염 소문을 이야기하고, 와이어트 선장은 참을성이 없다고 한다. 이병 사이먼은 악어에게 끌려간다. 와이어트 선장은 공급 열쇠가 자기에게 있는 한 항복하지 않겠다고 하고, 종이 울리며 해적선이 나타났다는 외침이 들린다. 에드워드는 추격 끝에 와이어트를 암살한다. 와이어트는 신이시여 구해 주소서라고 하고, 에드워드는 검은수염의 건전한 제안대로 교환했으면 좋았을 거라고 한다. 에드워드가 약 상자 둘과 약을 더 만들 방법을 가지고 돌아오자, 대치는 래그 씨에게 감사 인사를 하라고 한다. 에드워드는 총독이 군대를 더 모을 테니 떠나라고 하고, 대치는 너나 가라며 북쪽에 볼일이 있다고 한다. 에드워드가 우리와 [[nassau|나소]]를 버리는 거냐고 하자, 대치는 자기가 거의 쉰이라며 이 세상에서든 지옥에서든 다시 만나자고 한다.",
        links: [],
        sources: at(AC4_P14, [60, 1090])
      },
      {
        id: "ev-ac4-subject-zero-4", year: 1981, yearVerified: true, month: 4, day: 2, game: "ac4",
        title: "실험체 제로 – 음성 파일 4",
        brief: "[[abstergo|앱스테르고]]의 대체 이니셔티브 테스트 세션 32. 호스트 아일린 보크는 아들의 DNA로 전남편 칼의 어머니 미리엄의 기억을 본다. 미리엄은 갇힌 채 바텔에게서 파리의 [[assassins|암살단]]에 전해야 할 유물 이야기를 듣는다. 아일린은 [[warren-vidic|워렌 비딕]]이 칼에게 연락했다는 말에 분노한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트에서 해킹으로 얻은 '실험체 제로' 음성 파일 4다. 첫머리에는 잔이 자기 의지로 남자 옷만 입겠다며, 남자들 사이에서는 그것이 더 합법적이고 적절하다고 말하는 재판 장면이 나온다. 이어 연구원들이 3시간째라며, 18세기 헝가리가 아니라 지금은 연결이 안정되어 조상을 옮겨 다니며 15세기 프랑스에 있고 잔 다르크를 처형한 사람 중 하나와 관련이 있다고 이야기한다. 사티쉬는 아일린에게 어제 [[warren-vidic|비딕]]이 자신에게 시청각 렌더링 버그를 잡아 달라고 했다고 한다. 아일린은 안 된다며 몇 달씩 자리를 비우면 여기 일이 멈춘다고 하고, 비딕이 성공과 명성을 보여 주며 사티쉬를 자기 연구팀에 넣으려는 거라고 한다. 사티쉬가 미안하다고 하자 아일린은 하고 싶은 대로 하라며 자신은 이겨낼 거라고 한다. 이어 '대체 이니셔티브, 테스트 세션 32. 1981년 4월 2일. 호스트, 아일린 보크. DNA 샘플, SB1970'이라는 기록이 나온다. 기억 속에서 미리엄은 바텔에게 깨어났느냐고 묻고, 바텔은 놈들이 자기에게 올 거라며 안마당에 모여 있으니 오늘이 자기가 죽는 날이라고 한다. 바텔은 그 유물을 우리가 갖고 있으며 있는 곳은 오스카와 자신만 안다고 하고, 저들이 너는 풀어 줄 거라며 네 가족은 연줄이 있으니 그 유물을 파리에 있는 [[assassins|암살단]]에 전해 달라고 한다. 미리엄은 알고 싶지 않다며 모르는 게 더 안전하다고 하지만, 바텔은 자신이 죽으면 유물이 있는 곳의 정보도 사라진다며 성 페트러스 첨탑이라고 말하려 한다. 7번 방 일어서라는 외침이 들리고, 미리엄은 바텔을 부른다. 다음 녹음에서 아일린의 전남편 칼은 비딕이라는 박사가 연락해 아일린의 연구와 기억, 조상 이야기를 해 주며 한번 와서 보라고 했다고 한다. 아일린은 그 자식이 날 엿먹이려 한다며 분노하고, 칼은 서류에 서명했을 뿐이며 어머니 이야기와 2차 세계 대전 이야기만 했다고 한다. 아일린은 2년 동안 뼈 빠지게 연구한 성과를 비딕이 가로채게 할 수 없다며, 비딕이 다시 전화하면 자신의 연구에 참여할 거라고 말하고 바로 알려 달라고 한다. 이어 아일린은 사티쉬에게 비딕이 어젯밤 전남편에게 전화해 자기 [[animus|애니머스]]에 넣어 우리보다 먼저 유물을 찾으려 한다고 한다. 사티쉬가 비딕의 애니머스를 이용하는 게 더 빠를 거라고 하자, 아일린은 그러면 연구비가 한 푼도 안 올 거라며 릴리언이 돈을 주는 건 유물을 찾으라는 것이지 연구 방법을 개선하라는 게 아니라고 한다. 아일린은 팀을 꾸려 유물을 조사하게 했는데 히틀러의 제3제국이 실제로 비슷한 것을 찾아냈다고 하고, 배수진을 친다는 각오로 진행하자며 다시 접속한다. 사티쉬는 유전자 입력 모듈레이터를 조금 바꿔 오늘은 몇 분 더 접속할 수 있을지도 모른다고 한다.",
        links: [],
        sources: at(AC4_P15, [414, 782])
      },
      {
        id: "ev-ac4-shareholders", year: 2013, month: 10, monthTo: 11, game: "ac4",
        title: "주주총회 일정표",
        brief: "[[olivier-garneau|올리비에]]는 [[edward-thatch|검은수염]] 예고편을 만들자며 분석가를 부르지만, [[laetitia-england|레티샤]]와 통화하느라 [[melanie-lemay|멜라니]]만 들인다. 레티샤는 [[assassins|암살단]], [[templars|템플 기사단]], [[observatory|관측소]] 정보를 찾는 게 올리비에의 일이라고 한다. [[john-abstergo-it|존]]은 분석가를 협박해 올리비에의 사무실에서 주주총회 일정표를 찾게 한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트다. [[melanie-lemay|멜라니]]는 분석가에게 [[olivier-garneau|올리비에]]가 이번 달에 기록한 영상 일부로 예고편을 만들 계획이라며 엘리베이터에서 만나자고 한다. [[john-abstergo-it|존]]은 보안 프로그램이 데이터 흐름을 감시하고 있다며 해킹하는 법을 가르쳐 준다. 분석가는 해킹한 컴퓨터에서 '실험체 제로' 음성 파일과 [[desmond|실험체 17]]의 녹음 메모를 얻는다. 메모 2에서 [[desmond|데스몬드]]는 이탈리아에서 코마에 빠졌다가 [[animus|애니머스]]의 검은 방에서 깼을 때 [[subject-16|클레이]]를 봤다고 한다. 클레이는 [[lucy-stillman|루시]] 이야기를 할 때 몹시 아파했고, 사라지기 직전 자기 기억을 데스몬드에게 넘겼다고 한다. 클레이는 [[adam|아담]]과 [[eve|이브]]가 노예생활에서 탈출하는 것과 초대 문명과 인류 사이의 전쟁을 봤고, [[minerva|미네르바]], [[juno|주노]], [[jupiter|티니아]]가 가능한 미래를 예측하는 계산을 완성하려 애쓰는 것도 봤다고 한다. 데스몬드는 그 계산이 서력기원으로 21세기 초엽에 살던 데스몬드라는 가장 가능성 높은 후보를 알아냈으며, 그들이 남긴 메시지에 나오는 데스몬드가 바로 자신이라고 한다. 메모 3에서 데스몬드는 14살 때쯤 [[william-m|아빠]]가 가벼운 발걸음으로 걷는 법을 가르치려고 방에서 몰래 다가와 어깨를 두드려 보라고 했던 일을 이야기한다. 데스몬드는 실패했고 아빠는 아무 말도 하지 않았으며, 그때는 화가 났지만 몇 년 전에야 아빠가 시계를 보던 동작이 힌트였고 아빠가 자신을 이기게 해 준 거라는 걸 깨달았다고 한다. 꼭대기 층에서 멜라니는 이번 주 데이터를 봤는데 [[edward-thatch|검은수염]]은 정신이 완전히 나갔더라며, 그가 술을 마시고 해적들에게 이야기를 들려주는 장면으로 시작해 배 갑판을 뛰어다니며 악마처럼 싸우는 예고편을 만들자는 아이디어에 다들 흥분했다고 한다. 올리비에는 [[laetitia-england|레티샤]]와 켄웨이 프로젝트에 대해 통화 중이라며 멜라니만 들어오게 한다. 존은 건물의 카메라를 중앙 모니터링 시스템에 연결하려 한다며 분석가에게 2급 보안 등급을 주고 카메라 통제 장치를 해킹하게 한다. 카메라로 엿본 통화에서 레티샤는 [[assassins|암살단]]이나 [[templars|템플 기사단]]이나 [[observatory|관측소]]나 그 외에 무슨 정보가 필요하든 그걸 찾아내는 게 올리비에의 일이라고 한다. 올리비에가 연구 실적을 두 배로 늘릴 자원이 없다고 하자, 레티샤는 그쪽에서 만드는 오락거리는 더 크고 중요한 일을 하기 위한 돈을 버는 수단일 뿐이라며 더러운 돈으로 깨끗한 병원을 살 수 있다고 하고 나중에 주주총회에서 보자고 한다. 올리비에는 이런 잔소리 듣기에는 너무 이른 시간이라며 멜라니에게 시키는 대로 관측소에 집중하자고 한다. 존은 암살단에 템플 기사단이라니 헛소리라면서도 주주총회 일정이 궁금하다며, 올리비에의 사무실에 몰래 들어가 일정표를 찾아 달라고 한다. 분석가가 망설이자 존은 해커라고 동네방네 떠들어 줄까라며 당신 인생을 망치고 싶지 않으니 시키는 대로 하라고 한다. 존은 템플 기사단이 [[abstergo|앱스테르고]]를 운영한다는 이야기는 말도 안 되지만 달 착륙도 조작된 거니 아주 불가능하지는 않다고 농담한다. 분석가는 올리비에의 컴퓨터에서 [[edward-kenway|에드워드 켄웨이]]의 '가상 해적 체험'이 첫 번째 제품이 될 앱의 클로즈 베타 버전에 관한 이메일을 본다. 존은 로비로 가라며, 배신할 생각은 하지 말라고 자신을 추적할 단서는 없지만 당신 것은 잔뜩 남겨 놨다고 한다. 이어 존은 아까 신경질을 부린 것을 사과하며 자신만 믿으면 계속 안전할 거라고 한다. 분석가가 해킹한 컴퓨터에는 앱스테르고 인더스트리의 유물 기록도 있었다. 안티키테라 기계 장치는 초대 문명이 미래의 사건을 확률로 예측하던 '예언의 장치'의 일부이며, 선구자들은 이것으로 [[desmond|데스몬드 마일즈]]를 찾아 연락했다고 적혀 있다. 그 밖에 바그다드 배터리, [[blood-vial|피의 약병]], [[crystal-skull|수정 해골]], [[altair|알타이르]]가 [[ezio|에지오]]에게 기억을 전한 메모리 봉인, 보이니치 필사본의 기록이 있었다. '역사 속의 위인' 항목에는 [[rodrigo-borgia|로드리고 보르지아]]를 기리는 글이 있었다.",
        links: [],
        sources: [...at(AC4_P15, [5, 80], [120, 340], [1080, 1290], [1375, 2045])]
      },
      {
        id: "ev-ac4-parlay", year: 1718, month: 7, game: "ac4",
        title: "내 몫을 요구한다",
        brief: "[[nassau|나소]]에 [[woodes-rogers|로저스]] 총독과 [[peter-chamberlaine|챔벌레인]] 제독이 영국 함대를 이끌고 와 협상을 요구한다. [[edward-kenway|에드워드]]는 그들을 몰래 따라 요새로 들어가고, 로저스는 [[kings-pardon|국왕의 사면]]를 읽어 준다. [[benjamin-hornigold|호니골드]]는 사면을 받아들이고 [[charles-vane|베인]]은 거부한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이16이다. [[edward-kenway|에드워드]]는 [[caroline|캐롤린]]과 헤어지던 때를 떠올린다. 캐롤린은 기분이 이상하다며 에드워드가 크게 다칠 것 같다고 하고, 에드워드는 조심하겠다며 돈을 잔뜩 모아 보내 주겠다고 한다. 한 여자 목소리가 캐롤린에게 이리 오라며 더는 상대하지 말라고 부르고, 캐롤린은 에드워드가 그런 바보짓을 하러 간다면 아무것도 약속할 수 없다고 한다. [[nassau|나소]]에서 집에 보낼 편지를 쓰던 에드워드는 그녀는 신경도 쓰지 않을 거라고 하고, [[anne-bonny|앤]]은 좀 더 부드럽게 써 보라고 한다. 앤과 [[jack-rackham|랙컴]]이 농을 주고받던 중 총소리가 나고 영국 배들이 항구로 들어온다. 랙컴은 [[george-i|조지 왕]]이 자기들 장난에 싫증이 난 모양이라고 하고, 에드워드는 저 사람이 [[woodes-rogers|우즈 로저스]] 선장이라며 마주치고 싶지 않은 사람이라고 한다. 로저스는 자칭 총독이라는 [[charles-vane|찰스 베인]], [[benjamin-hornigold|벤 호니골드]], [[edward-thatch|에드 대치]]와 협상하겠다고 외치고, 랙컴은 [[kings-pardon|국왕의 사면]] 때문에 온 것이라고 한다. 호니골드가 먼저 나가 맞이하자 에드워드는 뭘 하는 거냐고 하고, 랙컴은 겁쟁이라고 욕한다. 로저스는 자기 말을 듣는 자에게 공정한 대우를 약속하고, [[peter-chamberlaine|챔벌레인]] 제독은 저런 놈들은 폐하의 위엄에 그림자를 드리우는 신세계의 암과 같다며 폐하께서 뿌리 뽑고 싶어 하신다고 한다. 마을 광장을 보고 돼지우리보다 더럽다고 한 로저스는 호니골드에게 동료들을 모으라고 하고, 호니골드는 랙컴과 베인, [[josiah-burgess|버제스]]와 [[john-cockram|코크램]]을 부른다. 로저스는 상인과 석공, 목수를 모아 요새를 수리하겠다고 하지만, 챔벌레인은 무기를 몰수하고 영국 국기를 달지 않은 배는 모조리 바다에 처박아야 한다고 맞선다. 로저스는 천천히 설득하는 것이 가장 효과적인 무기라며, 폐하께서 이곳 총독으로 임명한 것은 자신이라고 입을 다물게 한다. 에드워드는 그들을 몰래 따라 요새로 들어간다. 로저스는 1718년 9월 5일까지 항복하는 해적은 1월 5일 이전의 해적 행위를 사면받고, 항복을 거부하거나 무시하는 해적은 잡아 없애라는 국왕의 포고를 읽는다. 그때까지 모두 나소에 억류되며 이번 사면이 공개재판을 받지 않는 가장 확실한 방법이라고 하고, 챔벌레인은 받아들이지 않으면 마을을 초토화하고 목을 잘라 버리겠다고 한다. 로저스는 말을 전하러 온 것이지 사형을 집행하러 온 것이 아니라며, 아직은 이라고 덧붙인다. 호니골드는 사면을 받아들이면 그나마 남은 품위를 살릴 수 있다고 하고, 베인은 항복하느니 교수형을 당하는 게 낫다고 한다. 호니골드는 2년 전 비전을 지닌 사람들이 정부를 만들 기회를 잡았지만 2년 만에 망쳐 버렸다며 같은 실수는 다시 하지 않겠다고 한다.",
        links: [],
        sources: at(AC4_P16, [35, 874])
      },
      {
        id: "ev-ac4-gunpowder-plot", year: 1718, month: 7, game: "ac4",
        title: "화약통 작전",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이16이다. [[edward-kenway|에드워드]]는 [[charles-vane|베인]]에게 [[nassau|나소]]는 끝났다며 오늘 밤 몰래 빠져나가 자기 은신처에서 다시 모이자고 한다. 영국군이 해변에 쌓아 둔 보급품에서 화약과 송진을 훔쳐 화공선을 만들고, 불을 붙여 봉쇄된 항구로 돌진시키자는 것이다. 베인은 지금은 선장 노릇을 못 하는 [[jack-rackham|랙컴]]의 배를 쓰자고 하고, 에드워드는 양심의 가책은 전혀 없다고 한다. 베인이 송진을 맡고, 에드워드는 영국군 야영지에서 화약을 훔친다.",
        links: [],
        sources: at(AC4_P16, [874, 1297])
      },
      {
        id: "ev-ac4-commodore", year: 1718, month: 7, game: "ac4",
        title: "제독을 배제하기",
        brief: "[[edward-kenway|에드워드]]와 [[charles-vane|베인]]은 제독이 오늘 밤 항구의 해적선을 모조리 침몰시키라고 명령했다는 말을 엿듣는다. 에드워드는 군인들을 따라가 제독의 배에서 [[peter-chamberlaine|챔벌레인]]를 암살한다. 챔벌레인은 이교도 같은 [[woodes-rogers|로저스 총독]]만 아니었으면 모두 목매달았을 거라며 죽는다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이16이다. 송진을 훔치던 [[charles-vane|베인]] 일행에게 [[edward-kenway|에드워드]]가 합류한다. 영국군 장교는 중위에게, 제독이 반란이 일어날 가능성이 있다며 오늘 밤 항구에 정박한 해적선을 모조리 침몰시키라고 명령했다고 한다. 총독의 뜻은 아니지 않느냐는 물음에 장교는 직접 명령이라며 좌초된 범선에서 제독의 추가 명령을 기다리라고 한다. 베인은 제독이 명령을 더 내리기 전에 입을 막아야 한다며 그러지 않으면 물에 빠져 죽는다고 하고, 에드워드는 자기가 처치하겠다고 한다. 국왕의 신하를 죽이는 일에는 가담할 수 없다는 일행 한 명을 베인이 때려눕히고, 말이 새 나가면 곤란하다고 한다. 에드워드는 제독에게 급한 소식을 전하러 가는 군인들을 따라간다. 군인들은 제독이 민간인을 별로 좋아하지 않고, 로저스가 스튜어트 왕가의 지지자라는 소문이 있다고 수군댄다. 제독이 [[woodes-rogers|우즈 로저스]]를 이교도라고 욕한다는 말에 다른 군인은 총독의 진노를 사지 말라며 그는 수수께끼 같은 데가 있다고 하고, 또 다른 군인은 솔직히 제독이 훨씬 더 무섭다고 한다. 제독의 배에서 [[peter-chamberlaine|챔벌레인]]는 북쪽 항구에 정박한 해적선을 모조리 가라앉히러 간다며, 겁쟁이 총독에게 반대하는 자신이 불만이면 배에서 내려도 좋다고 한다. 에드워드는 그를 암살한다. 에드워드가 총독은 사면을 약속했는데 요즘은 남자의 약속이 아무것도 아니냐고 하자, 챔벌레인은 매독으로 머리가 흐려졌느냐며 왜 정직한 사람들의 몫을 갉아먹는 기생충 같은 놈들을 보호하느냐고 한다. 에드워드가 그건 [[george-i|조지 왕]]에게 어울리는 말이라고 하자, 챔벌레인은 자신을 죽여도 영원히 비천한 신세를 면치 못할 거라며, 이교도 같은 로저스 총독만 아니었으면 모두 돛대에 목매달았을 것이라고 한다.",
        links: [],
        sources: at(AC4_P16, [1297, 1790])
      },
      {
        id: "ev-ac4-fireship", year: 1718, month: 7, game: "ac4",
        title: "화약선",
        brief: "[[peter-chamberlaine|챔벌레인]]가 죽은 뒤 [[edward-kenway|에드워드]]와 [[charles-vane|베인]]은 군인들이 차지한 범선을 되찾고, [[jackdaw|잭도우 호]]로 화공선을 호위해 봉쇄 함대에 돌진시킨다. 화공선이 폭발해 봉쇄가 뚫리고, 베인은 사면이나 먹으라며 총독을 조롱한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이17이다. [[edward-kenway|에드워드]]가 제독은 죽었다고 하자 [[charles-vane|베인]]은 거의 준비됐다고 하다가, 화약 위에서 담배를 피우는 [[jack-rackham|해적]]을 때려눕히며 여기 있는 화약이 다 터지면 섬 하나가 통째로 날아간다고 한다. 베인은 군인 한 떼거리가 자기들 범선을 차지하고 있어서, 범선의 대포로 봉쇄를 뚫으려면 그 문제부터 해결해야 한다고 한다. 에드워드는 [[jackdaw|잭도우 호]]로 화공선을 호위하고, [[adewale|아데웰]]는 화공선에 가까이 붙어 계속 떠 있게 해야 하며 놈들이 화공선을 침몰시키면 끝장이라고 한다. 화공선이 폭발해 봉쇄가 뚫리자 아데웰은 무사히 통과했다며 이제 자유라고 하고, 부담 느끼지 말라고, 오비어(흑마술)가 함께할 거라고 한다. 베인은 사면 좋아하시네, 이거나 먹으라며 총독을 조롱하고, 아데웰은 보물 상자라도 건진 것처럼 난리라고 투덜댄다.",
        links: [],
        sources: at(AC4_P17, [17, 294])
      },
      {
        id: "ev-ac4-do-not-go-gently", year: 1718, yearVerified: true, month: 10, monthTo: 11, dateGuess: true, game: "ac4",
        title: "거칠게 한 판...",
        brief: "[[great-inagua|그레이트 이나구아]]에서 술에 빠져 지내던 [[edward-kenway|에드워드]]는 [[james-kidd|키드]]에게 핀잔을 듣고, 먼저 간 [[charles-vane|베인]]을 따라 [[edward-thatch|대치]]를 찾아간다. 은퇴하겠다는 대치는 [[roberts|로버츠]]가 프린세스 호라는 노예선에서 일한다고 알려 준다. 그때 영국 해군이 해변을 기습하고, 대치는 싸우다 죽는다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이18이다. 1718년 10월 [[great-inagua|그레이트 이나구아]]에서 [[edward-kenway|에드워드]]가 술에 취해 쓰러져 있자 [[james-kidd|키드]]가 찾아온다. 두 사람은 [[nassau|나소]] 일은 틀어졌고 검은수염은 행방이 묘연하다는 이야기를 나누고, 대치 일은 처리해야 한다며 [[charles-vane|베인]]이 먼저 갔다고 한다. 키드는 이게 에드워드가 실험한 민주주의의 결과냐, 부자가 되는 것 말고는 관심이 없느냐고 묻고, 현실을 알려 주러 왔지만 물에 빠져 죽어 가는 쥐한테는 소용이 없다고 한다. 에드워드는 자기는 웬만한 해적들보다 더 오래 살아남았다고 대꾸한다.\n\n에드워드는 [[edward-thatch|대치]]가 머무는 해변으로 간다. 베인은 대치가 여기 남기로 했다며 단단히 실망했다고, 이 자식을 따르는 놈들은 모두 교수형이나 당하라고 하고 자리를 뜬다. 대치는 에드워드가 자기를 데리러 온 것도, 믿어 주는 것도 고맙지만 나소가 그렇게 되어 버렸으니 이제 될 대로 되라지라고 한다. 에드워드는 찬성하지 않지만 그 생각을 존중하겠다고 한다. 아직도 현자를 찾느냐는 물음에 에드워드가 그렇다고 하자, 대치는 한 달 전에 들은 이야기라며 [[roberts|로버츠]]라는 남자가 프린세스 호라는 노예선에서 일한다고 알려 준다. 대치는 자기 은퇴 결정을 축하해 달라며 술판을 벌인다.\n\n에드워드는 숲에서 수상한 사람을 따라가 영국 군인들의 이야기를 엿듣는다. 한 군인은 해적들 중에 자기 얼굴을 기억하는 탈영병이 있어 목을 베었고, 켄웨이가 좀 의심하는 것 같다고 보고한다. 중위가 에드워드 티치가 어떤 자냐고 묻자, 군인은 자기 입으로는 대치라고 한다며 보통 럼에 화약을 타서 마시고, 지난주에는 부하들을 갑판에 앉혀 놓고 황 같은 광물을 태워 담력을 시험했다고 한다. 중위는 오늘이 놈들의 제삿날이라며 신호를 보내게 한다.\n\n신호탄이 오르자 영국 해군이 해변을 기습한다. 대치는 오늘 우리는 왕의 신하를 무덤으로 보낼 거라며 맞서고, 에드워드와 함께 배 위에서 싸운다. 대치는 금이 없는 세상이라면 우리도 영웅이 될 수 있을 거라고 외치다 쓰러진다. 바다에 떨어진 에드워드는 [[jackdaw|잭도우 호]]로 돌아오고, 대치는 어떻게 됐느냐는 물음에 그는 죽음의 럼주를 마셨다고 한다.",
        links: [],
        sources: at(AC4_P18, [26, 945])
      },
      {
        id: "ev-ac4-vainglorious", year: 1718, month: 11, game: "ac4",
        title: "오만한 악당",
        brief: "[[edward-kenway|에드워드]]와 [[charles-vane|베인]]은 [[edward-thatch|대치]]의 죽음을 애도하고, [[observatory|관측소]]를 찾으려고 [[princess|프린세스 호]]를 쫓기로 한다. 로열 아프리카 사의 노예선을 붙잡아 프린세스 호가 [[kingston|킹스턴]]에서 나온다는 것을 알아내지만, [[jack-rackham|랙컴]]이 반란을 일으켜 두 사람을 배에 묶어 떠내려 보낸다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이18이다. [[charles-vane|베인]]은 대치가 당했다는 말에 용맹했지만 마음이 약했다고 한다. [[edward-kenway|에드워드]]가 친구를 잃는 건 견디기 어렵다고 하자, 베인은 자기 아버지도 늘 사략 계약을 맺어 선장이 되겠다고 떠들었지만 배는커녕 바다로 나가기도 전에 술독에 빠져 죽었다고 한다. 베인이 에드워드가 늘 말하는 [[observatory|관측소]]가 마음에 든다며 어떻게 찾느냐고 묻자, 에드워드는 프린세스 호라는 노예선에 있는 [[roberts|로버츠]]라는 남자를 찾으면 된다고 한다. 베인은 노예들은 모두 로열 아프리카 사가 소유하고 있으니 그 회사 배를 찾아 물어보자고 한다.\n\n[[adewale|아데웰]]가 설마 인신매매를 하려는 건 아니냐고 묻자, 에드워드는 [[princess|프린세스 호]]가 어디 정박해 있는지 정보만 찾으려는 거라고 한다. 그 배에 현자가 타고 있다는 이야기는 예전에 [[edward-thatch|검은수염]]에게 들었다고 한다. 베인은 합의한 경로를 벗어나 상선을 침몰시키고, 노예선을 마구 포격한다. 에드워드는 거기엔 죄 없는 사람이 수백 명이나 타고 있으니 침몰시키지 말라고 한다. 베인의 배가 침몰하자 에드워드는 그를 구해 내고, 두 사람은 노예선에 올라탄다. 노예선의 선장은 프린세스 호가 몇 달에 한 번씩 [[kingston|킹스턴]]에서 나온다고 알려 준다.\n\n그때 [[jack-rackham|랙컴]]이 베인에게 시간 낭비하는 동안 회의를 했다며 무모한 놈들보다 자기가 선장을 하는 게 낫다는 결론이 나왔다고 한다. 베인은 배신자를 죽여 버리겠다고 하지만, 랙컴은 포로 하나는 킹스턴에 10파운드쯤 받고 팔면 되지만 두 주정뱅이는 그러지도 못하겠다며 둘을 묶어 떠내려 보낸다. 돛도 키도 없는 배에서 베인은 랙컴의 배를 갈라 주겠다고 고함치고, 겁쟁이 에드워드 켄웨이께서 이 상황을 어떻게 헤쳐 나갈지 들려 달라며 비아냥거린다.",
        links: [],
        sources: at(AC4_P18, [945, 1521])
      },
      {
        id: "ev-ac4-marooned", year: 1719, month: 2, game: "ac4",
        title: "탈주 노예",
        brief: "[[edward-kenway|에드워드]]와 [[charles-vane|베인]]은 프로비덴시아 섬에 표류한다. 미쳐 가는 베인은 모든 게 에드워드 탓이라며 그를 죽이려 하고, 에드워드는 그를 쓰러뜨린 뒤 섬에 남겨 두고 떠난다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이19이다. [[edward-kenway|에드워드]]와 [[charles-vane|베인]]은 프로비덴시아 섬에 표류해 있다. 베인은 모아 둔 굴을 혼자 가져가겠다며 에드워드에게 따라오지 말라고 하고, 에드워드는 그가 완전히 돌았다고 한다. 에드워드가 베인을 찾아다니는 동안 베인은 국왕의 건강과 영원한 평화를 위해 건배하자는 노래를 부른다.\n\n베인은 이 섬의 주인은 자기라며, 여기에 버려진 건 에드워드의 망할 망상 때문이라고, 노예선을 찾자고 한 것도 [[jack-rackham|랙컴]]이 자기 부하들을 차지한 것도 다 에드워드 때문이라고 한다. 에드워드는 해치려는 게 아니라며 신사답게 풀자고 하지만, 베인은 둘 중 하나만 살아서 섬을 나가게 될 거라며 덤벼든다.\n\n에드워드는 베인을 쓰러뜨린다. 베인은 진심으로 사람을 믿은 대가가 이거냐며, 너 같은 놈이 일을 망치는 걸 막으려면 [[benjamin-hornigold|호니골드]]의 말대로 이 세상엔 야망 있는 사람이 필요한 건지도 모르겠다고, 아니면 후회 없는 삶을 살기에는 에드워드가 마음이 약한 건지도 모른다고 한다. 에드워드는 자기까지 지옥에 끌어들이지 말라며, 당분간 갈 생각이 없다고 하고 그를 남겨 둔다.",
        links: [],
        sources: at(AC4_P19, [0, 536])
      },
      {
        id: "ev-ac4-imagine", year: 1719, yearVerified: true, month: 5, game: "ac4",
        title: "내가 얼마나 놀랐을지 아는가",
        brief: "[[great-inagua|그레이트 이나구아]]에서 [[james-kidd|메리]]에게 함께 현자를 찾자는 제안을 거절한 [[edward-kenway|에드워드]]는 [[kingston|킹스턴]]에서 템플 기사단인 [[benjamin-hornigold|호니골드]]와 [[woodes-rogers|로저스]]가 현자를 데리러 [[principe|프린시페 섬]]에 사람을 보냈다는 것을 엿듣는다. 호니골드는 에드워드를 알아보고 군인들에게 넘긴 채 떠난다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이20이다. 화면에 '[[great-inagua|그레이트 이나구아]] 1719년 5월'이 나온다. [[edward-kenway|에드워드]]는 [[jack-rackham|랙컴]]에게서 자기 배를 되찾아 준 메리와 [[adewale|아데웰]]에게 고맙다고 한다. 메리는 랙컴이 에드워드의 배를 타고 두 달도 못 버티고 [[nassau|나소]]로 돌아가 사면을 받았다고 하고, 랙컴은 [[woodes-rogers|로저스]]가 자기가 저지른 짓을 다 알고 있었다고 변명한다. 에드워드가 현자가 [[kingston|킹스턴]] 근처를 항해하는 [[princess|프린세스 호]]에 있다는 소식을 들었다고 하자, 메리는 더 좋은 일에 야심을 품으라며 함께 현자를 찾자고 한다. 에드워드는 당신들의 괴상한 신비주의는 취향이 아니라며 편안하게 살고 싶을 뿐이라고 하고, 메리는 정직한 사람은 편안한 삶을 살지 못한다고 한다.\n\n킹스턴에서 아데웰은 로열 아프리카 사에서 일하는 남자를 데려온다. 남자는 프린세스 호를 두 달 넘게 못 봤으니 곧 올 거라며, 오늘 아침에도 넝마 같은 옷을 입은 거만한 뱃사람과 흉터 있는 신사가 프린세스 호를 물었다고 한다. 아데웰은 이제 백일몽 같은 이야기를 쫓는 일에 질렸고 선원들도 그렇다고 한다.\n\n에드워드는 [[benjamin-hornigold|호니골드]]와 [[woodes-rogers|로저스]] 총독을 엿듣는다. 호니골드가 자기들이 가진 피를 어디에 쓰느냐고 묻자, 로저스는 [[laureano-torres|토레스]] 말로는 [[observatory|관측소]]를 제대로 가동하려면 그 피가 필요하다며, [[george-i|조지 왕]]을 몰래 살펴보려면 조지 왕의 [[blood-vial|피]]가 필요하다는 것이라고 한다. 호니골드가 자기도 토레스에게 피를 줬다고 하자, 로저스는 모든 [[templars|템플 기사단]]이 만일을 위해 피를 줬고, 혈액은 토레스가 리우데자네이루의 템플 기사단 은신처로 가져갔다고 한다. 로저스는 마다가스카르에서 해적들에게 사면을 제안했던 일을 이야기하며, 불쌍한 [[peter-chamberlaine|챔벌레인]] 제독은 자기가 거둔 성공을 보지 못하고 죽었다고 한다.\n\n이어 그랜드 마스터인 토레스가 온다. 로저스가 현자는 아프리카에 있다며 자기 노예선이라면 빨리 갔다 올 수 있었을 거라고 하자, 토레스는 그런 역겨운 것은 치워 버리라고 하지 않았느냐고 한다. 로저스가 일부 인종만 노예로 만드는 것이나 인류 전체를 노예로 만드는 것이나 무슨 차이냐고 하자, 토레스는 육체를 노예로 만들면 정신은 반발하지만 정신을 노예로 만들면 육체는 자연스럽게 따라온다며 그게 효율적이라고 한다. 호니골드는 프린시페라는 작은 섬으로 가장 유능한 사략꾼인 [[josiah-burgess|버제스]]와 [[john-cockram|코크램]]을 보냈다고 한다.\n\n그때 호니골드가 에드워드를 알아보고, [[jackdaw|잭도우 호]]가 부두에 있는 걸 보고 얼마나 놀랐는지 아느냐고 한다. 에드워드가 동료를 팔아넘긴 배신자라고 하자, 호니골드는 더 좋은 길을 찾았다며 템플 기사단은 질서와 규율을 아는데 너는 그게 얼마나 중요한지 절대 이해하지 못할 거라고 한다. 호니골드는 잘 가라며 너도 너보다 더 가치 있는 것을 위해 싸울 때는 꽤 좋은 놈이었다고 하고 떠나고, 에드워드는 군인들을 피해 달아난다.",
        links: [],
        sources: at(AC4_P20, [21, 758])
      },
      {
        id: "ev-ac4-trust-earned", year: 1719, month: 6, game: "ac4",
        title: "밝혀진 진실",
        brief: "[[edward-kenway|에드워드]]는 아프리카의 [[principe|프린시페 섬]]에서 [[roberts|로버츠]]를 만난다. 로버츠는 선장 호웰이 포르투갈군의 매복에 죽었다며, 이 일은 [[templars|템플 기사단]]과 [[josiah-burgess|버제스]], [[john-cockram|코크램]]이 꾸민 것이라고 한다. 에드워드는 두 사람을 암살하고, 로버츠는 선원들의 선장이 된다. 로버츠는 두 달 뒤 리워드 제도 서쪽에서 도와주면 [[observatory|관측소]]의 해답을 주겠다고 한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이20이다. [[edward-kenway|에드워드]]는 [[adewale|아데웰]]에게 [[principe|프린시페 섬]], 아프리카 해안으로 간다고 하고, [[roberts|로버츠]]를 찾으러 간다. 로버츠는 따라다니지 말라며 에드워드를 위협하다가, 자기들 선장인 호웰이 오늘 포르투갈인의 매복에 당해 죽었다고 한다. 이 일은 [[templars|템플 기사단]]과 [[josiah-burgess|버제스]], [[john-cockram|코크램]]이 꾸민 짓이고, 이들은 [[havana|하바나]]에서 로버츠를 데려간 자들이라고 한다. 로버츠는 템플 기사단한테서 도망칠 방법이 없다면 반격할 때라며, 자기가 탈출한 사실을 아는 버제스와 코크램을 그냥 보내 줄 수는 없다고 한다.\n\n에드워드는 포르투갈군 진지에 잡힌 해적들을 풀어 주며 버제스와 코크램을 암살한다. 코크램은 우리를 습격하다니 진짜 암살자였다며 무엇 때문이냐고 묻고, 에드워드는 자기가 받을 보상을 가로챘기 때문이라고 한다. 코크램이 자만심만 가득한 멍청이라던 [[benjamin-hornigold|호니골드]]의 말이 맞았다고 하자, 에드워드는 템플 기사단 따위를 겁낼 것 같으냐고 한다. 버제스는 자기들을 받아 준 것은 왕도 나라도 아닌 템플 기사단이었다며, 템플 기사단은 우리의 가족인데 네 가족은 어디 있느냐고 한다.\n\n로버츠는 풀려난 선원들 앞에서, 정직하게 살아도 돌아오는 건 보잘것없는 음식과 몇 푼 안 되는 돈과 힘든 노동뿐이지만 해적이 되면 부유하고 자유롭게 살 수 있다고 연설한다. 그대들과 한 달 반을 함께 지냈다며, 자기를 선장으로 받아 준다면 그대들의 선장이 되겠다고 한다. 에드워드가 [[observatory|관측소]]를 찾고 있으며 로버츠가 그곳으로 가는 방법을 아는 유일한 사람이라고 하자, 로버츠는 그 이야기는 맞다며 자기는 바톨로뮤 로버츠라고 이름을 밝힌다. 지금은 알려 줄 비밀이 없지만, 두 달 뒤 리워드 제도 서쪽에서 도와준다면 해답을 주겠다고 한다.",
        links: [],
        sources: at(AC4_P20, [758, 1351])
      },
      {
        id: "ev-ac4-black-bart", year: 1719, yearVerified: true, month: 9, game: "ac4",
        title: "블랙 바트의 책략",
        brief: "[[edward-kenway|에드워드]]와 [[roberts|로버츠]]는 포르투갈 깃발을 훔쳐 달고 포르투갈 함대에 숨어든다. 역병이 돌았다고 속여 함대를 흩어 놓고 주력함을 빼앗은 로버츠는, [[templars|템플 기사단]]이 모아 둔 [[blood-vial|피의 약병]]을 손에 넣는다. 에드워드는 [[observatory|관측소]]에 데려가 달라고 한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이21이다. 화면에 '미스테리오사 1719년 9월'이 나온다. [[roberts|로버츠]]는 모두 규약이나 신조에 따라 살고 싶어 하지 않느냐며, 사람들을 속박하는 신조가 왜 매력적인지 묻는다. [[edward-kenway|에드워드]]가 어딘가에 속해 있다는 느낌 때문일지도 모른다고 하자, 로버츠는 모든 사람은 희생양이기 때문이라고 한다.\n\n로버츠는 다음 계획에 자기 배인 [[princess|프린세스 호]]와 [[jackdaw|잭도우 호]] 중 어느 것을 쓸지 묻고, 근처 포르투갈 함대의 주력함에 자기가 찾는 보물이 실려 있다고 한다. 바로 [[blood-vial|피]]가 담긴 수정 유리병이다. 에드워드가 고작 피 따위를 쫓는 거냐고 하자, 로버츠는 그 유리병을 온전한 상태로 손에 넣지 못하면 우리는 적이 될 거라고 한다. 두 사람은 잭도우 호를 쓰기로 하고, 포르투갈 깃발을 훔쳐 달고 함대에 다가간다.\n\n로버츠가 붙잡아 온 포르투갈 선장은 위대한 존 왕에게 신의 가호가 있기를 빈다며 함대에 인사를 건네고, 함대에는 42척의 배가 있다는 것을 알아낸다. 포르투갈 군인들은 어떤 스페인 사람이 제독과 만났다며, 이름이 토레스라더라고 수군댄다. 에드워드와 로버츠는 함대에 역병이 퍼졌다고 속여 배들을 흩어 놓는다. 해안에 내린 상자에는 빈 약병만 가득했고, 에드워드가 포르투갈 선장은 어디 갔느냐고 묻자 로버츠는 쓸모가 없어서 바닷속에 버렸다고 한다. [[adewale|아데웰]]는 우리와 같은 시련을 겪은 자들이 길을 잃었다며 그 말이 유언이 된 뱃사람이 셀 수도 없이 많을 거라고 한다.\n\n포르투갈 군인들은 [[nassau|나소]]의 영국 해적들 이야기를 하며, [[george-i|조지 왕]]이 놈들을 소탕하라고 사람을 보냈는데 성과가 대단했다고 한다. 에드워드와 로버츠는 주력함을 빼앗고, 로버츠는 약병을 꺼내 [[templars|템플 기사단]]도 꽤 부지런하다며 [[laurens-prins|로렌스 프린스]]의 피는 이제 쓸모없다고 한다. [[woodes-rogers|우즈 로저스]], [[benjamin-hornigold|벤 호니골드]], 심지어 [[laureano-torres|토레스]]의 피도 특별한 목적을 위해 조금씩 모아 두었다고 한다. 에드워드는 반드시 [[observatory|관측소]]에 데려가 달라고 하고, 로버츠는 짧고 즐겁게 사는 것이 자기 좌우명이라며 그렇게 하자고 한다.",
        links: [],
        sources: at(AC4_P21, [30, 1107])
      },
      {
        id: "ev-ac4-murder-mayhem", year: 1719, month: 9, game: "ac4",
        title: "살인과 악행",
        brief: "보물을 눈앞에 둔 [[edward-kenway|에드워드]]를 [[benjamin-hornigold|벤 호니골드]]가 쫓아온다. 에드워드는 '악마의 등뼈'라 불리는 바위 지대에서 호니골드의 배를 쓰러뜨리고, 배신자가 된 그를 죽인다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이21이다. [[edward-kenway|에드워드]]는 [[adewale|아데웰]]에게 일생일대의 재산을 얻기 직전이라고 한다. 그때 [[benjamin-hornigold|호니골드]]가 쫓아오고, [[roberts|로버츠]]는 서둘러 처치하라고 한다. 아데웰은 배신자는 죽어 마땅하지만 정말로 저 친구나 템플 기사단보다 [[observatory|관측소]]가 더 중요하다고 확신하느냐고 묻고, 로버츠와 인연을 끊고 [[assassins|암살단]]에게 말해 이곳을 지키게 하라고 한다. 에드워드는 돈만 넉넉히 치러 준다면 그들을 부르겠다고 한다.\n\n아데웰은 스페인 사람들이 '악마의 등뼈'라고 이름 붙인 바위 지대 근처까지 왔다고 한다. 에드워드는 호니골드의 배를 쓰러뜨리고 뭍으로 달아난 그를 쫓는다. 에드워드가 친구들보다 자기가 낫다고 생각해 친구를 배신한 주제에라고 하자, 호니골드는 [[nassau|나소]]를 떠난 뒤 사람을 죽이고 악행을 저지른 것 말고 무엇을 했느냐며, [[templars|템플 기사단]]은 다르니 지금처럼 살다가는 동료를 모두 잃고 외톨이가 되어 결국 교수대에 매달릴 거라고 한다. 에드워드는 그럴지도 모르지만 이제 세상에 독사 한 마리가 줄었으니 그걸로 충분하다고 한다.",
        links: [],
        sources: at(AC4_P21, [1107, 1579])
      },
      {
        id: "ev-ac4-observatory-found", year: 1719, month: 9, game: "ac4",
        title: "관측소",
        brief: "[[roberts|로버츠]]는 [[edward-kenway|에드워드]]를 섬의 [[observatory|관측소]]로 데려간다. 자기 피로 문을 연 로버츠는 [[blood-vial|피의 약병]]을 넣어 그 사람의 눈으로 보는 모습을 보여 준다. 그러나 로버츠는 역할이 끝났다며 에드워드를 공격하고 달아나고, 에드워드는 포상금을 노린 자들에게 붙잡힌다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이22이다. 해적 사냥꾼은 죽었느냐는 [[roberts|로버츠]]의 물음에 [[edward-kenway|에드워드]]는 자기 손으로 해치웠다고 한다. 에드워드가 왜 항상 너만 사람들이 원하는 걸 찾아낼 수 있느냐고 묻자, 로버츠는 이 장소에 관한 기억을 가지고 태어났다며 마치 전생의 기억 같다고 한다. 섬의 원주민들과 싸우며 나아간 끝에, 에드워드가 여기가 그 [[observatory|관측소]]냐고 묻자 로버츠는 가장 신성한 곳이라며 이제 자기 피 한 방울만 있으면 된다고 한다.\n\n로버츠는 8만 년이 지난 뒤에 문이 열렸다며, 함께 온 선원들은 이 문 너머의 진실을 보면 미쳐 버릴 테지만 에드워드는 좀 더 잘 버틸 것 같다고 한다. 내부가 자기 기억과는 좀 다르다고 하면서, 이 장소에 관한 이야기는 소문이 되고 전설이 되었다가 사실이었던 것이 허구가 되어 완전히 사라졌다고 한다. 또 [[blood-vial|피의 약병]]을 보고, 거기에는 아주 놀라운 종족인 먼 옛날 사람들의 피가 담겨 있지만 이제는 1레알의 가치도 없고 언젠가 가치를 되찾을지도 모르지만 지금 시대는 아니라고 한다. 로버츠는 자기 배에서 도박과 탈주를 금하고 위반하면 사형에 처하는 행동 강령을 직접 만들었다고도 한다.\n\n로버츠는 관측소를 뱃사람들이 쓰는 커다란 망원경 같은 것이라고 하며, 약병을 넣어 '[[jack-rackham|칼리코 잭]] 랙컴'의 눈으로 지금 이 순간 [[nassau|나소]]의 모습을 보여 준다. [[anne-bonny|한 여자]]가 '[[james-kidd|짐]]'에게 배를 모는 법을 모른다며 싸우는 법도 가르쳐 달라고 하고, 짐이 진심으로 원하면 가르쳐 주겠다고 하자 랙컴은 내 여자한테 무슨 수작이냐며 화를 낸다. 이어 [[woodes-rogers|우즈 로저스]] 총독의 눈으로 보자, 로저스와 [[laureano-torres|토레스]]가 하원에 혐오스러운 스튜어트 왕가 지지자에 반대하여 국왕에 대한 충성 서약을 하자고 제안하고, 의식으로 손가락에서 피를 받아 내자고 의논한다. 가장 중요한 것은 피라며 관측소를 찾으면 바로 쓸 수 있도록 한 사람씩 혈액 표본을 받아 내야 한다고 한다.\n\n에드워드가 이것만 있으면 바다의 제왕이 될 수 있다고 하자, 로버츠는 대단한 야심이라며 자기 신조엔 충실함이란 없다고, 역할을 다했으니 관계는 끝이라며 에드워드를 공격한다. 에드워드가 해변으로 나와 보니 [[jackdaw|잭도우 호]]는 떠나 버렸고, 로버츠는 이런 게 대중이 권력자를 투표로 이길 수 있는 민주주의의 아름다움이라고 한다. 그리고 에드워드의 목에 왕이 건 포상금이 어마어마하다며, 자메이카 감옥에 들어가 본 적이 있느냐고 한다.",
        links: [],
        sources: at(AC4_P22, [213, 1106])
      },
      {
        id: "ev-ac4-server-room", year: 2013, month: 10, monthTo: 11, game: "ac4",
        title: "서버 룸 (현대 파트)",
        brief: "보안 침입이 잇따르자 [[abstergo|앱스테르고]]는 직원들을 건물에 가두고, [[melanie-lemay|멜라니]]는 [[olivier-garneau|올리비에]]가 시카고에서 실종됐다고 알린다. [[john-abstergo-it|존]]은 분석가에게 3급 보안 등급을 주고 서버 룸의 해킹 기록을 지우게 한다. 서버 룸에서 한 목소리가 분석가에게 말을 걸자, 존은 그녀가 분석가의 몸을 차지하지 못한 것에 분노한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이23, 현대 파트4다. 한 목소리가 분석가에게 당신이 느껴진다며, 신호가 아직 너무 약해 초점을 맞출 수가 없다고 한다. [[melanie-lemay|멜라니]]는 불편한 느낌은 미다졸람 때문이라며, 보안 침입 사건이 너무 많아 극단적인 조치를 할 수밖에 없었다고 사과한다. [[olivier-garneau|올리비에]]가 이틀 전 시카고에 갔다가 실종되어 목격자가 없다고 하고, 주주들을 지켜야 하니 해커만 찾으면 보상하겠다고 한다.\n\n[[john-abstergo-it|존]]은 [[templars|템플 기사단]] 고위 간부들은 대충 넘어가는 법이 없다며, 분석가에게 3급 보안 등급을 준다. 자기가 직접 지우면 IT 최고 책임자인 자기가 의심받으니, 감시받는 사람이 해야 의심을 받지 않는다고 한다. 템플 기사단이 선거 결과를 바꾸고 자본 시장을 지배하고 사람 몸에 마이크로칩을 심어 생각을 읽으려 한다며 비꼬기도 한다. 존은 멜라니가 르메이 씨까지 내려올 필요는 없다는 직원과 이야기하는 사이 그녀를 커피 스탠드로 따돌리고, 분석가는 서버 룸에서 네트워크 로그의 타임스탬프를 찾아 해킹 기록을 무해한 내용으로 바꾼다.\n\n분석가는 [[abstergo|앱스테르고]] 엔터테인먼트의 내부용 예고편도 본다. 18세기의 도적과 선원들, 법도 윤리도 없이 배신과 선상 반란과 잔혹함만 있는 시대라며 [[benjamin-hornigold|벤자민 호니골드]], [[jack-rackham|칼리코 잭]], [[charles-vane|찰스 베인]], [[edward-thatch|검은수염]]이 등장한다고 소개한다. 이 예고편은 앱스테르고가 만든 것이다.\n\n서버 룸에서 목소리는 신전을 너무 빨리 열었지만 우연이 아니었다며, 불쌍한 [[desmond|데스몬드]]가 목숨을 던진 덕분에 후손들이 살아남았다고 한다. 지금은 때가 아니고 자기 힘은 유기체에 머무르기에 불충분하다며, 발견해야 할 유물과 모아야 할 표본이 더 있으니 후손들이여 자기를 다시 온전하게 만들어 달라고 한다. 존은 무언가 잘못됐다며, 그녀가 지금 여기 있어야 하고 분석가의 머릿속에 살아 있어야 한다고, 왜 그녀가 분석가의 몸을 차지하지 못했느냐고 소리친다. 이 목소리가 [[juno|주노]]라는 것은 위키에 따른다.",
        links: [],
        sources: at(AC4_P23, [0, 618])
      },
      {
        id: "ev-ac4-suffer-trial", year: 1720, yearVerified: true, month: 11, dateGuess: true, game: "ac4",
        title: "죽음보다 더한 고통 (재판)",
        brief: "자메이카 포트 로열에서 [[james-kidd|메리 리드]]와 [[anne-bonny|앤 보니]]가 해적 행위로 재판을 받는다. 함께 붙잡힌 [[edward-kenway|에드워드]]에게 [[woodes-rogers|로저스]]와 [[laureano-torres|토레스]]는 [[observatory|관측소]]의 위치를 대라고 협박한다. 두 여자는 사형을 선고받지만 아이를 가졌다고 해 형 집행이 미뤄진다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이24다. 법정에서 [[james-kidd|메리 리드]]와 [[anne-bonny|앤 보니]]는 어선 7척과 상선 2척을 공격해 나포한 해적 행위로 기소된다. [[woodes-rogers|로저스]]는 [[edward-kenway|에드워드]]에게 스완지 출신으로 아버지는 잉글랜드인, 어머니는 웨일스인이며 18세에 [[caroline|캐롤린]] 스콧과 결혼했으나 지금은 별거 중이라고 읊는다. [[laureano-torres|토레스]]가 아름다운 여성이라고 들었는데 요즘은 잘 지내지 못하는 모양이라고 하자, 에드워드는 캐롤린에게 손가락 하나라도 대면 가만두지 않겠다고 한다.\n\n토레스는 에드워드가 자메이카 감옥에서 썩어 가고 있다니 놀랍다며, 해적이 된 [[roberts|로버츠]]와 어울려 다닌다는 소문을 들었다고 한다. 로저스는 [[observatory|관측소]]의 위치를 말하면 당장 꺼내 주겠다고 하고, 토레스는 로저스가 당분간은 대영제국이 너를 건드리지 않게 해 줄 수 있지만 협조하지 않으면 운명이 어찌 될지 잘 알 거라고 한다.\n\n재판장은 메리와 앤에게 교수형을 선고한다. 그러자 두 여자는 아이를 가졌다고 외치고, 앤은 아기를 가진 여자를 목매달 수는 없지 않느냐고 한다. 재판장은 주장이 사실이라면 형 집행을 미루겠지만 그 조건이 해소될 때까지라고 하고, 앤은 애를 낳자마자 또 임신하면 된다고 받아친다.",
        links: [],
        sources: at(AC4_P24, [28, 160])
      },
      {
        id: "ev-ac4-suffer-escape", year: 1721, month: 3, game: "ac4",
        title: "죽음보다 더한 고통 (탈옥)",
        brief: "[[edward-kenway|에드워드]]는 [[ah-tabai|아흐 타바이]]의 도움으로 새장에서 풀려나 감옥에 갇힌 [[james-kidd|메리 리드]]와 [[anne-bonny|앤 보니]]를 구하러 간다. 메리는 아이를 낳고 병이 들어, 감옥을 빠져나가던 중 에드워드의 품에서 숨을 거둔다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이24다. [[edward-kenway|에드워드]]는 바깥의 새장에 갇혀 있고, 군인들은 그의 이름이 켄모어냐 콘웨이냐 하다가 [[duncan-walpole|월폴]] 아니었느냐며, 소문으로는 서인도 역사상 가장 지저분하고 어리석은 해적이라고 한다. 군인은 죽이지는 말고 아주 고통스럽게 하라는 총독의 명령이라며 해가 지면 감옥으로 다시 끌고 가라고 한다.\n\n군인들이 쓰러지고 [[ah-tabai|아흐 타바이]]가 나타나 안녕하신가 켄웨이 선장, 선물을 가져왔다고 한다. 자기는 앤과 메리를 구하러 왔으니 이번 일로 빚졌다고 생각하지 말라며, 도와준다면 무사히 탈출시켜 주겠다고 한다. 에드워드가 무기가 필요하다고 하자 아흐 타바이는 이 무기가 편할 거라고 들었다며 무기를 건넨다.\n\n감옥에서는 [[charles-vane|찰스 베인]]이 '국왕의 건강과 영원한 평화를 위해… 시체들 사이에 쓰러지리라'라는 노래를 부르고 있다. 앤은 메리가 아프다며 도와 달라고 외치고, 친구가 아이를 가졌는데 상태가 좋지 않다고 한다. 에드워드가 메리를 부르자 앤은 이 사람은 누구냐고 묻고, 에드워드는 우리 편이라고 한다. 앤은 아기를 저들이 데려갔고 어딘지 모른다고 한다. 에드워드는 메리를 부축해 나가지만 메리는 날 내려놓으라며 자기 때문에 죽지 말라고 한다. 에드워드가 당신은 나보다 더 오래 살아야 했다고 하자, 메리는 자기 할 일은 다 했다며 너는 어떻게 할 거냐고 묻고, 언제나 너와 함께 있을 거라는 말을 남기고 숨을 거둔다.\n\n에드워드가 메리를 안고 나오자 앤은 메리는 어떻게 됐느냐며 무너진다. 아흐 타바이는 아직 자질은 안 되겠지만 자네에게 어울린다며 에드워드에게 행운을 빈다.",
        links: [],
        sources: at(AC4_P24, [160, 822])
      },
      {
        id: "ev-ac4-delirium", year: 1721, month: 4, game: "ac4",
        title: "망상증",
        brief: "술에 취한 [[edward-kenway|에드워드]]는 꿈속에서 [[roberts|로버츠]], [[benjamin-hornigold|호니골드]], 대치, 메리, [[caroline|캐롤린]]을 만나며 자기 삶을 돌아본다. 꿈에서 깬 그는 [[adewale|아데웰]]에게 [[jackdaw|잭도우 호]]가 무사하다는 소식을 듣지만, 아데웰은 [[assassins|암살단]]을 찾아가라는 말을 남기고 떠난다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이24다. 술집에서 [[edward-kenway|에드워드]]가 술을 병으로 달라고 하자, [[roberts|로버츠]]가 나타나 해골 모양의 물건을 내밀며 이건 어떠냐고 한다. 이 물건이 [[crystal-skull|수정 해골]]이라는 것은 위키에 따른다. 로버츠는 네가 몇 년 동안 해내지 못한 일을 자기는 그 5분의 1도 안 걸려 해냈다며, 선량한 게 너의 병이라고 한다. 짧고 즐겁게 사는 것이 자기 신조라며 가지고 싶은 걸 가지고 바보짓을 했다는 걸 깨닫기 전에 죽으라고 한다.\n\n에드워드는 꿈속 해변에서 옛 동료들을 만난다. [[benjamin-hornigold|호니골드]]는 보상과 약탈과 모험이 있다며 한 판 하겠느냐고 하고, [[edward-thatch|대치]]는 자유를 위해 잔을 들라고 하며, [[james-kidd|메리]]는 우리를 미워하는 모든 왕과 여왕보다 더 잘난 악당들이 가득한 세상을 위하자고 한다. 로버츠는 진흙탕에 손을 담갔지만 이제 평범한 인간에서 지휘관으로 변해 있을 거라고 한다.\n\n[[woodes-rogers|로저스]]의 목소리는 이솝 우화의 독수리를 흉내 내다 양치기에게 붙잡힌 갈까마귀 이야기를 들려준다. 잭도우 호 위에서 [[caroline|캐롤린]]은 딱 2년이라고 약속하지 않았느냐며, 왜 그렇게 떠돌아다니느냐고 묻는다. 에드워드는 거의 다 왔으니 이것만 끝내게 해 달라고 한다. 이어 메리가 나타나 모든 일을 앙심을 품고 하느냐고 묻고, 에드워드가 용기라고 하자 네 인생에 중요한 사람은 아무도 없는데 무엇에 대한 용기냐며, 너무 늦기 전에 마음을 고쳐먹으라고 한다.\n\n해변에서 깨어난 에드워드에게 [[adewale|아데웰]]는 건포도 푸딩처럼 물렁물렁해졌다고 한다. 에드워드는 로버츠와 있을 때 네가 가 버려서 죽을 뻔했지만 그래도 반갑다고 하고, 아데웰은 [[jackdaw|잭도우 호]]가 아직 건재하다고 알려 준다. 그러나 아데웰은 다른 데서 할 일이 있다며, 이성과 감정이 모두 준비가 되면 [[assassins|암살단]]을 찾아가 보라고, 그때는 이해할 수 있을 거라고 하고 떠난다.",
        links: [],
        sources: at(AC4_P24, [822, 1255])
      },
      {
        id: "ev-ac4-everything-permitted", year: 1721, month: 5, game: "ac4",
        title: "...모든 것이 허용된다",
        brief: "[[edward-kenway|에드워드]]는 [[tulum|툴룸]]의 [[assassins|암살단]]을 찾아가 6년 전 자기가 끼친 피해를 바로잡겠다고 한다. [[ah-tabai|아흐 타바이]]와 함께 스페인군의 공격을 막아 낸 그는 암살단의 환영을 받고, 아이를 잃은 [[anne-bonny|앤 보니]]와 떠나간 동료들을 그리워한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이24다. [[tulum|툴룸]]에 온 [[edward-kenway|에드워드]]가 무슨 일이냐고 묻자, [[adewale|아데웰]]는 네가 문제라며 6년 전에 시작하고 끝내지 못한 일이 되돌릴 수 없는 피해를 줬다고 한다. 아데웰은 개인의 영달만을 위해 움직이는 남자와 같이 싸우기는 힘들다며, [[assassins|암살단]]과 그 신조가 더 고결한 길이라고 느낀다고 한다. 에드워드는 몇 년 동안 원하는 일만 골라 하며 들쑤시고 다녔고, 부와 명성을 얻었지만 고향을 떠날 때보다 현명해지지 않았으며 곁에 사랑하는 사람이 아무도 없다고 털어놓는다.\n\n[[ah-tabai|아흐 타바이]]가 이제 바꿀 때가 되었다고 하자, 에드워드는 [[james-kidd|메리]]가 죽기 전에 올바른 일을 하고 자기가 저지른 일을 수습하라고 부탁했다며 도와 달라고 한다. 아흐 타바이는 메리가 당신을 아주 좋아했고 언젠가 우리와 함께 싸울 거라는 희망을 품었다고 한다. 신조에 대해 묻자 에드워드는 진실이 없다면 뭘 믿을 필요가 있고 모든 게 허용된다면 왜 마음 가는 대로 살지 않느냐고 하다가, 어쩌면 그 신조는 지혜의 시작일 뿐 최종적인 형태는 아닐지도 모른다고 한다.\n\n마을이 공격을 받자 에드워드는 아흐 타바이를 따라 해안으로 나가 싸우고, 아데웰은 신속하고 깔끔하게 자비로운 죽음을 주라고 한다. 아흐 타바이가 공격을 지휘한 자를 끝장내라고 하고, 에드워드는 자기 배에 숨어 있던 지휘관을 죽인다. 아흐 타바이는 다시 한번 감사하며 환영한다고 한다.\n\n에드워드는 아이를 잃은 [[anne-bonny|앤 보니]]를 찾아간다. 앤은 감옥에 그대로 있었다면 놈들이 아기를 데려갔겠지만 그래도 살아는 있었을 거라며, 하느님이 아직 엄마 자격이 없다고 알려 준 것 같다고 한다. 에드워드가 감옥에서 앤 보니와 메리 리드가 국왕의 해군에 맞섰다는 무용담을 숱하게 들었다고 하자, 앤은 모두 사실이라며 잭과 그 동료들이 그날 술에 떡이 되지만 않았어도 이겼을 거라고 한다. 앤은 메리도, [[jack-rackham|랙컴]]도, [[edward-thatch|대치]]도 모두 죽어 버렸다며 가슴이 텅 빈 기분을 느끼느냐고 묻고, 에드워드는 뼈저리게 느끼고 있다고 한다.",
        links: [],
        sources: at(AC4_P24, [1255, 1704])
      },
      {
        id: "ev-ac4-governor-no-longer", year: 1721, yearVerified: true, month: 5, game: "ac4",
        title: "총독의 사임",
        brief: "[[edward-kenway|에드워드]]는 [[assassins|암살단]]과 함께 [[woodes-rogers|로저스]]를 쫓는다. [[kingston|킹스턴]]의 연회장에 숨어든 그는 국왕에게 해임당한 로저스를 습격해 상처를 입히고, [[roberts|로버츠]]가 아프리카의 [[principe|프린시페 섬]]에 있다는 말을 듣는다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이25다. 화면에 '바슈 섬 1721년 5월'이 나온다. 배 위에서 [[edward-kenway|에드워드]]가 목표는 직접 봐서 잘 알지만 어떻게 찾느냐고 묻자, [[ah-tabai|아흐 타바이]]는 [[assassins|암살단]]이 모든 도시에 정보원과 첩자를 두고 있으니 안내소를 찾아가면 암살단이 안내해 줄 거라고 한다. 에드워드는 그건 [[laureano-torres|토레스]]와 [[woodes-rogers|로저스]]만 그렇다며, [[roberts|바톨로뮤 로버츠]]는 도시 근처에도 가지 않아 그를 찾는 데 수개월은 걸릴 거라고 한다. [[anne-bonny|앤 보니]]는 메리 이야기를 꺼내며, 메리의 아이 아버지는 함께 싸우다 죽은 젊은 남자였다고 한다.\n\n[[kingston|킹스턴]]에서 정보원 안토는 로저스의 위치를 알려 주고, 국왕 [[george-i|조지]]가 로저스를 [[london|런던]]으로 불러들인다는 소문을 전한다. 에드워드는 루지에로 페라로라는 이탈리아인으로 변장해 연회에 들어간다. 그사이 에드워드는 브리스틀 호킨스 레인의 [[caroline|캐롤린]] 스콧 켄웨이에게 편지를 쓴다.\n\n연회에서 로저스는 심킨스를 위해 건배하며, 300명쯤 되는 해적이 사면을 받아들였지만 국왕은 자신을 해임했고 [[nassau|나소]]를 복구하는 비용도 자기 돈으로 치렀다고 한다. 아내와 떨어져 산 지도 5년 가까이 되었다고 하고, 군주제는 낡았으며 토레스와 자신이 그 다음을 준비하고 있다는 뜻을 비친다. 에드워드는 로저스를 습격해 상처를 입히고, 로저스는 로버츠가 [[principe|프린시페 섬]]에 있다고 털어놓는다. 목격자는 그 이탈리아인이 한 짓이라고 외치고, 에드워드는 아프리카로 떠난다.",
        links: [],
        sources: at(AC4_P25, [41, 718])
      },
      {
        id: "ev-ac4-royal-misfortune", year: 1722, month: 2, day: 10, game: "ac4",
        title: "왕실의 불행",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이25다. [[edward-kenway|에드워드]]는 [[principe|프린시페 섬]]에서 [[roberts|로버츠]]의 배 로열 포춘 호를 찾아내고, 소용돌이 속까지 추격해 배를 무력화한 뒤 올라탄다. 선원은 선장님, 살아 있는 사람이 있다고 외친다.\n\n쓰러진 로버츠는 자기를 기다리는 그녀와 신전, 아이타라는 이름을 입에 올리고, 자신은 너무 일찍 태어났다며 이 몸을 없애 달라고 한다. 로버츠는 [[crystal-skull|수정 해골]]을 에드워드에게 넘겨주고 숨을 거둔다.",
        links: [],
        sources: at(AC4_P25, [718, 1297])
      },
      {
        id: "ev-ac4-tainted-blood", year: 1722, month: 8, game: "ac4",
        title: "오염된 피",
        brief: "[[edward-kenway|에드워드]]는 통행금지령이 내린 [[havana|하바나]]에서 암살자 로나 딘스모어를 만나 [[laureano-torres|토레스]]를 쫓는다. 라 푼타 요새에서 토레스의 대역과 [[el-tiburon|엘 티뷰론]]를 쓰러뜨리지만, 토레스는 이미 [[observatory|관측소]]로 떠난 뒤였다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이25다. [[havana|하바나]]의 지붕 위에서 암살자 로나 딘스모어는 [[edward-kenway|에드워드]]에게 켄웨이 선장, 당신이 닻을 내린 뒤 만난 사람 중에 자기가 가장 친절한 사람일 거라고 한다. 에드워드가 자기 때문에 하바나에 통행금지령이 내린 거냐고 묻자, 로나는 그렇다며 [[laureano-torres|토레스]]는 누군가 자기를 쫓고 있다는 걸 안다고 한다. 에드워드는 [[blood-vial|피의 약병]]을 꺼내, 총독의 피로 그가 보는 것을 볼 수 있다고 한다.\n\n경비병들은 [[el-tiburon|엘 티뷰론]]가 요새에 있다는 이야기와, 엘 티뷰론이 마커스라는 선원을 죽인 이야기를 나눈다. 에드워드는 산 살바도르 데 라 푼타 요새에서 토레스로 보이는 사람을 죽이지만 그는 토레스의 대역이었고, 이어 엘 티뷰론과 싸워 쓰러뜨린다. 토레스라고 적힌 약병에 든 것은 그의 부관의 피였다. 토레스는 이미 서쪽의 [[observatory|관측소]]로 떠났고, 에드워드는 [[ah-tabai|아흐 타바이]]에게 알리라고 한다.",
        links: [],
        sources: at(AC4_P25, [1297, 1742])
      },
      {
        id: "ev-ac4-ever-a-splinter", year: 1722, month: 9, day: 1, game: "ac4",
        title: "영원한 눈엣가시",
        brief: "[[edward-kenway|에드워드]]는 롱 베이를 막은 함대를 뚫고 [[observatory|관측소]]에 들어가 [[laureano-torres|토레스]]를 쓰러뜨린다. [[ah-tabai|아흐 타바이]]는 [[crystal-skull|수정 해골]]을 제자리에 두고 관측소를 봉인하며, 에드워드는 고향의 일을 정리한 뒤 [[assassins|암살단]]에 들어가겠다고 한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이26이다. 스페인 함대가 롱 베이의 만을 막고 있고, [[anne-bonny|앤 보니]]는 물통에 빗대어 상황을 이야기한다. [[edward-kenway|에드워드]]는 함대를 뚫고 [[observatory|관측소]]에 들어가고, 군인들은 관측소의 방어 장치에 쓰러진다.\n\n[[laureano-torres|토레스]]는 에드워드에게 너에게는 가족도, 친구도, 미래도 없다고 한다. 에드워드는 깔끔하게 꾸며 놓은 감옥이라며 그 말을 믿는다고 하고, 토레스를 죽인다.\n\n[[ah-tabai|아흐 타바이]]는 [[crystal-skull|수정 해골]]을 제자리에 돌려놓고, 다른 현자가 나타날 때까지 이곳을 봉인하겠다며 열쇠를 버린다. 고대의 피가 담긴 [[blood-vial|약병]]들은 사라졌으니 템플 기사단보다 먼저 되찾아야 한다고 한다. 에드워드는 [[assassins|암살단]]에 들어가겠지만 고향에 저질러 놓은 짓을 정리하고 나서라고 한다. 이어 에드워드는 아흐 타바이가 건넨 편지를 읽는다.",
        links: [],
        sources: at(AC4_P26, [20, 842])
      },
      {
        id: "ev-ac4-market-altair", year: 2012, yearVerified: true, month: 12, day: 26, game: "ac4",
        title: "시장 분석: 알타이어",
        brief: "[[templars|템플 기사단]] 쪽 [[abstergo|앱스테르고]]의 시장 분석은 [[altair|알타이어]]가 금기를 어기고 메시아처럼 오만했으며, 13세기 중반 [[assassins|암살단]]이 해체된 원인이라고 본다. 연구원들은 맞수 [[abbas|압바스]]의 주장이 더 설득력 있었다며 이 인물을 쓰지 않기로 한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트에서 해킹으로 얻은 [[abstergo|앱스테르고]]의 시장 분석 파일이다. [[templars|템플 기사단]] 쪽 관점에서 만든 기록이다. 연구원들은 앱스테르고의 대외 활동에 좋은 본보기가 될 전기를 찾으려 [[altair|알타이어]]를 살펴봤지만, 그는 자기 문화의 금기를 서슴없이 어기고 메시아에 가까운 오만함을 보였다고 한다. 연구원들은 맞수 [[abbas|압바스]]의 주장이 더 설득력 있었다며 압바스의 후손을 찾아 달라고 요청했고, 13세기 중반 [[assassins|암살단]]이 해체된 주된 원인은 알타이어의 위반 때문이라며 이 인물을 쓰지 않기로 한다.",
        links: [],
        sources: at(AC4_P28, [375, 408])
      },
      {
        id: "ev-ac4-market-ezio", year: 2013, yearVerified: true, month: 1, day: 15, game: "ac4",
        title: "시장 분석: 에지오",
        brief: "[[templars|템플 기사단]] 쪽 [[abstergo|앱스테르고]]의 시장 분석은 [[ezio|에지오]]가 [[assassins|암살단]]에 빠져 미덕을 잃고 타락한 신조를 퍼뜨린 선동가라며, 개발하기에 위험한 인물이라고 결론짓는다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트에서 해킹으로 얻은 [[abstergo|앱스테르고]]의 시장 분석 파일이다. [[templars|템플 기사단]] 쪽 관점에서 만든 기록이다. [[ezio|에지오]]는 처음에 주인공감으로 보였지만 [[assassins|암살단]]에 빠져 복수의 소용돌이 속에서 미덕을 잃었고, 악을 수동적으로 받아들였다고 한다. 고향을 멀리 떠나 타락한 신조를 퍼뜨렸으며 중국 소녀에게도 그렇게 한다고 하고, 여전히 호색한의 모습이 남아 있다며 완벽한 선동가라고 한다. 결론은 개발하기에 위험한 인물이라는 것이다.",
        links: [],
        sources: at(AC4_P27, [415, 459])
      },
      {
        id: "ev-ac4-market-connor", year: 2013, yearVerified: true, month: 3, day: 23, game: "ac4",
        title: "시장 분석: 코너",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트에서 해킹으로 얻은 [[abstergo|앱스테르고]]의 시장 분석 파일이다. [[templars|템플 기사단]] 쪽 관점에서 만든 기록이다. 연구원들은 [[ratonhnhaketon|라둔하게둔]]의 어린 시절에 순수한 매력이 있다고 보았지만, 모호크 문화와 언어가 일반 관객에게 문제가 될 거라고 한다. '코너 켄웨이'라는 이름은 지워져 있고, 일반 관객에게는 너무 낯설다며 이 인물을 쓰지 않기로 한다.",
        links: [],
        sources: at(AC4_P28, [960, 1050])
      },
      {
        id: "ev-ac4-subject-zero-1", year: 1980, yearVerified: true, month: 7, day: 29, game: "ac4",
        title: "실험체 제로 – 음성 파일 1",
        brief: "[[warren-vidic|비딕]]이 몰래 녹음한 테이프에서, 아일린 보크는 아들의 DNA로 전남편의 어머니 미리엄 커츠의 기억을 본다. 1940년대 독일에서 미리엄은 유물을 누가 가졌느냐는 심문을 받는다. 아일린은 비딕이 연구비를 열 배나 받는다며 그의 [[animus|애니머스]] 기술이 필요하다고 한다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 현대 파트에서 해킹으로 얻은 '실험체 제로' 음성 파일 1이다. 첫머리에 2013년 8월 16일 기록이라며, [[warren-vidic|워렌 비딕]] 박사가 2012년 12월 살해된 뒤 그의 집에서 찾은 160시간이 넘는 릴 테이프에서 골랐다고 나온다. 테이프에 따르면 1980년부터 1981년까지 14개월 동안, 비딕의 동료이자 앱스테르고 대체 이니셔티브를 만든 아일린 보크를 본인 동의 없이 도청 장치로 녹음한 것이다. 아일린은 이제 고인이며, [[abstergo|앱스테르고]]는 비딕이 불법으로 한 일이라 책임이 없다고 밝힌다.\n\n연구원 사티쉬는 신호를 20~25%로 조심스럽게 올리고, 아일린은 독일어를 들으며 '내 이름은 미리엄 커츠, 나는 나바호다'라고 외치고 노래를 부른다. 산소 공급을 받은 아일린은 자기가 독일에 있었다고 한다. 사티쉬는 1940년대 독일이라고 보고, 아일린은 미리엄 커츠가 전남편의 어머니라 자신과 피가 섞이지 않았다고 한다. 사티쉬는 남의 혈통에 들어간 것이니 대성공이라고 한다.\n\n이어 '대체 이니셔티브, 테스트 세션 23. 1980년 7월 29일. 호스트 아일린 보크, DNA 샘플 SB1970'이라는 기록이 나온다. 기억 속에서 미리엄은 유물을 마지막으로 어디서 봤느냐, 누가 가지고 있느냐는 심문을 받고 아무것도 말하지 않겠다고 한다. 사티쉬는 영상으로 렌더링하려면 몇 달이 걸리고 소리만 처리하는 데도 13시간이 걸렸다고 한다. 비딕은 피실험자가 자기 기억을 탐험하므로 실시간이 가능하다는 것이다.\n\n10시 13분, 아일린은 10시에 릴리언의 사무실에서 월간 진행 보고가 있었다는 연락을 받는다. 아일린은 비딕이 싼값에 엄청난 약속을 하며 연구비를 열 배나 받는다고 불평한다. 비딕과 릴리언을 만난 자리에서 아일린은 아들의 DNA로 조상이 아닌 기억과 동기화해 아들의 아버지 쪽 혈통을 볼 수 있었다고 한다. 지금은 1~2분밖에 버티지 못하지만, 비딕의 [[animus|애니머스]] 기술이 필요하다고 한다.",
        links: [],
        sources: at(AC4_P27, [587, 1092])
      },
      {
        id: "ev-ac4-john-death", year: 2013, month: 11, day: 26, game: "ac4",
        title: "존의 최후 (현대 파트)",
        brief: "[[john-abstergo-it|존]]은 분석가에게 [[juno|주노]]가 분석가의 몸을 차지하길 바랐다며 주사를 놓고, 들이닥친 보안 요원들의 총에 맞아 죽는다. [[melanie-lemay|멜라니]]는 모든 증거가 존을 가리킨다고 하고, [[shaun-hastings|션]]과 [[rebecca-crane|레베카]]는 존을 이용해 [[abstergo|앱스테르고]]를 해킹했다고 밝힌다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이27, 현대 파트5다. 정신을 차린 분석가 앞에서 [[john-abstergo-it|존]]은 분석가를 통해 [[juno|주노]]를 봤고 그녀가 분석가의 몸을 차지하길 바랐지만, 무언가 잘못되어 그녀는 다시 떠돌고 있다고 한다. 그녀의 종족이 인간을 도구로 만들었으며, 세상은 그녀의 귀환을 맞을 준비가 거의 되었다고 한다. [[templars|템플 기사단]]이든 [[assassins|암살단]]이든 오고 있다며, 자신이 다시 태어난 것도 그녀의 실험 덕분이라고 한다. 존은 분석가에게 주사를 놓는다.\n\n보안 요원들이 문을 부수고 들어와 총을 내려놓으라고 외치고, 존은 총에 맞아 쓰러진다.\n\n[[melanie-lemay|멜라니]]는 주사의 양이 치사량에 한참 못 미쳤다고 하고, 모든 증거가 분석가를 가리켰지만 범인은 존이었으며 그의 컴퓨터에서 여러 가지를 찾아냈다고 한다. 멜라니는 완성된 예고편을 보여 준다. '해적이 바다를 지배하는 세계'라는 이 예고편은 [[abstergo|앱스테르고]]가 만든 것이다.\n\n이어 [[shaun-hastings|션]]과 [[rebecca-crane|레베카]]가 연락해, 클라우드 서버 깊숙이 해킹하려고 존을 골랐으며 존이 분석가에게 3급 보안 인가를 줬다고 밝힌다. 두 사람은 분석가가 원한다면 해킹을 계속하자고 한다.\n\n보안 카메라로 엿들은 통화에서 멜라니는 그래요, 그는 죽었어요, 가슴에 여러 발을 맞았다고 하고, 데이터는 충분하니 결과를 최대한 빨리 보내겠다며 [[olivier-garneau|올리비에]] 이야기를 하고 고마워요, [[laetitia-england|레티샤]]라고 한다.",
        links: [],
        sources: [...at(AC4_P27, [24, 358]), ...at(AC4_P28, [145, 186])]
      },
      {
        id: "ev-ac4-divine-science", year: 1587, game: "ac4",
        title: "'신성한 과학' 발표: 엘리자베스 제인 웨스턴",
        brief: "[[abstergo|앱스테르고]]가 프로젝트 레거시를 위해 만든 미공개 발표 자료다. 1587~1608년 프라하의 엘리자베스 제인 웨스턴이 어린 시절 존 디와 아버지 켈리의 연금술, 황금 구체, 골렘을 겪고, 결혼 뒤 존에게서 세 여신이 그려진 그림을 선물받는 기억이 담겨 있다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이27, 현대 파트에서 해킹으로 얻은 [[abstergo|앱스테르고]]의 '신성한 과학' 발표 자료다. [[templars|템플 기사단]] 쪽 관점에서 만든 기록이며, 각 기억에는 '프라하 1587 1608 CE 엘리자베스 제인 웨스턴'이라고 적혀 있다.\n\n로즘베르크 백작이 엘리자베스의 가족을 돌봐 주게 되어, 아빠 켈리와 '존 아저씨'라 부르는 디 박사가 백작을 위해 일한다. 존 아저씨는 다섯 살에 세 언어를 하는 엘리자베스를 '우리 베스 아가씨'라 부르며 앞날이 창창하다고 한다. 오빠 존 프랜시스는 아빠가 수정 구슬로 천사와 이야기한다고 하고, 엘리자베스는 서재에서 두 사람 말고 다른 낮은 목소리를 듣는다. 존 아저씨의 옷장에서 몰래 황금 구체를 꺼내 보다 들키자, 존 아저씨는 이해할 수 없는 것을 가지고 놀면 안 된다며 구체를 가져간다.\n\n아빠는 은빛 책의 수식으로 빨간 가루를 뿌려 황금을 만들고, 천사 대신 연금술을 하자고 한다. 존 아저씨는 그 책에 숫자 이상의 악이 숨어 있다며 책을 건넨 사람을 믿지 말라고 하고, 결국 두 사람은 다툰 끝에 헤어진다. 존 아저씨는 떠나며 아빠를 위해서라며 은빛 책을 가져간다.\n\n프라하에서 아빠는 황제의 연금술사가 되고, 귀족과 연금술사를 노리는 괴물 같은 살인자의 소문이 돈다. 엘리자베스는 골목에서 이마에 'EMET'이라고 적힌 검은 거인을 만나고, 골렘이라 불린다는 그는 네가 방금 아빠의 목숨을 구했다며 강으로 사라진다.\n\n아빠는 3년 넘게 갇혔다가 풀려나지만 정신이 무너져, 빨간 가루가 부족하다며 '지옥에나 떨어져라, 디!'라고 울부짖는다. 다시 끌려간 아빠는 흐네빈 성의 탑에서 뛰어내리며 '디는… 현명했어…'라는 말을 남기고 죽는다.\n\n엘리자베스 여왕이 죽고 한 달 전 결혼한 엘리자베스에게 존 아저씨가 그림을 보낸다. 남편 요하네스 레오는 바닥의 황금 홀, 화살통, 떨어진 장미를 가리키며 [[juno|주노]], [[minerva|미네르바]], 비너스라고 한다. 엘리자베스는 그림 속 황금 구체가 어릴 때 존 아저씨 방에서 본 것과 같다는 것을 알아본다. 존 아저씨의 편지에는 그림 속 요정 여왕이 손에 든 물건은 진짜이고 그 힘도 진짜이며, 여신들도 진짜라고 적혀 있다.",
        links: [],
        sources: at(AC4_P27, [1092, 1526])
      },
      {
        id: "ev-ac4-desmond-pack", year: 2012, yearVerified: true, month: 9, day: 1, game: "ac4",
        title: "실험체 17 납치 기록",
        brief: "[[abstergo|앱스테르고]]가 핵티비스트 사이트에서 모은 [[desmond|실험체 17]] 관련 자료다. 2012년 9월 1일 뉴욕과 브루클린의 감시 영상, 참피노의 격납고 기록, 9월 3일의 의료 분석, '이 남자를 본 적 있나요?' 실종자 포스터가 있다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이28, 현대 파트에서 해킹으로 얻은 [[abstergo|앱스테르고]]의 자료다. [[templars|템플 기사단]] 쪽 관점에서 쓴 기록이다. 'SUBJECT 17 - PHASE 1 REPORT'에는 [[erudito|에루디토]]나 다른 단체가 손에 넣었을 수 있는 감시 영상의 라벨이 '뉴욕 // 미국 // 2012-09-01 // 04:02'이며, 함께 붙은 사본의 라벨은 '납치됨 - 데이터 기록 레벨 3'이었다고 적혀 있다. 누가 체이스에게 부하들이 좀 더 전문적인 언어를 쓰게 해 달라고 할 사람 없느냐는 메모도 있다.\n\n'브루클린 // 미국 // 2012-09-01 // 04:37' 감시 영상의 포스터에는 앱스테르고 요원이 신원 미상의 백인 남성을 붙잡았으며, 20대 중반에 키 183cm, 몸무게 86kg 정도이고 목적지는 알 수 없다고 적혀 있다. '참피노 // 이탈리아 // 2012-09-01 // 18:44' 기록에는 표시 없는 격납고에 앱스테르고 요원이 도착했고 회사 제트기가 착륙 뒤 격납고로 들어갔다고 하며, 위치는 이미 지웠으니 미치광이의 짓으로 무시해도 될 것 같다고 적혀 있다.\n\n'예비 분석'은 유출된 의료 파일이다. 환자는 큰 불편이 없고 혈압이 정상(112/78)이며, 신경 질환을 일으킬 화학 물질의 흔적이 없고 이전 실험 대상과 달리 심리적으로 안정되어 계속 진행해도 좋다는 내용이다. 2012년 9월 3일 다마이안 사라바코스 MD가 서명했다. 마지막은 실험체 17의 친구들이 뉴욕 곳곳에 뿌린 실종자 포스터로, [[desmond|데스몬드 마일즈]], 25세, 2012년 9월 1일 워싱턴 스퀘어 공원 근처에서 흰 후드티와 짙은 청바지 차림으로 마지막으로 목격되었다고 적혀 있다.",
        links: [],
        sources: at(AC4_P28, [236, 300])
      },
      {
        id: "ev-ac4-board-mail", year: 2013, yearVerified: true, month: 11, day: 6, game: "ac4",
        title: "이사진 이메일: 장소에 관한...?",
        brief: "[[abstergo|앱스테르고]] 엔터테인먼트 이사진이 주고받은 이메일이다. [[melanie-lemay|멜라니]]가 샘플 17의 조상 목록을 공유하며 다음 가상 체험의 시대를 묻자, [[olivier-garneau|올리비에]]는 샘플 2가 [[warren-vidic|비딕]] 박사의 DNA라며 조심하라고 하고, 이사진은 교육용 활용과 돈 되는 주제를 두고 엇갈린다.",
        summary: "어쌔신 크리드 IV: 블랙 플래그 플레이15, 현대 파트에서 해킹한 컴퓨터에 남아 있던 [[abstergo|앱스테르고]] 엔터테인먼트 이사진의 이메일 묶음이다. [[templars|템플 기사단]]이 운영하는 회사의 내부 기록이다.\n\n2013년 11월 6일 09:46, 맨 처음 메일에서 [[olivier-garneau|올리비에 가노]]는 15일부터 17일까지 시카고 주주총회에 간다며, 지금까지 모은 자료로도 해적의 생활을 보여 주는 완벽한 경험이 되리라 확신하고, 새 '고객 클라우드-인터페이스 앱'의 클로즈 베타를 공개하며 [[edward-kenway|에드워드 켄웨이]]의 '가상 해적 체험'이 첫 제품이 된다고 알린다. 경영진은 1년에 하나의 완벽한 가상 체험을 만든다는 목표를 세웠고, 샘플 1의 데이터는 '리버레이션' 제품을 만드는 데 기여했다며 다른 체험으로 어떤 시대와 장소를 탐험할지 묻는다.\n\n같은 날 10:01, [[melanie-lemay|멜라니 르메이]]는 '회신: 장소에 관한...?'에서 몇 년 동안 샘플 17 프로젝트 책임자로 있으면서 이 유전자 샘플에서 접한 가장 흥미로운 시간을 정리했다고 한다. 부계는 15세기 이탈리아 르네상스, 16세기 오스만 제국, 18세기 미국 식민지와 독립 전쟁, 19세기 뉴잉글랜드와 미국 중서부이고, 모계는 12세기 성지, 13세기 이집트와 북아프리카, 14세기 일본 아시카가 막부, 18세기 프랑스 혁명, 19세기 나폴레옹 전쟁과 대만, 20세기 미국 태평양 연안의 히피 문화('Summer of Love')다. 한 사람의 조상은 15세대를 거치면 3만 명이 넘으니 샘플 17에 기대가 크지만, 다른 샘플도 있으니 이것만 연구할 수는 없다고 한다. 앱스테르고 인더스트리가 지난 30년 동안 모은 샘플도 검토할 예정이며, 샘플 2가 잔 다르크 재판에 참여했다는 사실도 알아냈다고 한다.\n\n10:41 올리비에는 샘플 2가 80년대 초반 [[warren-vidic|워렌 비딕]] 박사 본인이 앱스테르고 인더스트리의 젊은 기술자일 때 직접 수집한 것이라며, '잔 다르크 경험'은 매력적이지만 회사가 비딕 박사의 DNA를 뒤지는 걸 곱게 보지 않을 거라고 경고한다. 자신은 퀘벡의 역사학자이자 시인 프랑소와 자비에 가노와 친척이라고 하고, 개인의 '메모리 각인'이 차량을 탈 때의 긴장 상태에 방해를 받으니 자동차·헬리콥터·탱크가 나오는 20세기는 피하자고 한다.\n\n11:24 클로에 레즈니는 퀘벡에는 해적도 닌자도 좀비도 없다고 농담하며, 지난달 샘플 4와 16에서 흥미로운 인물을 찾아 조사하려 하자 상부가 연구를 중지시켰고 회사가 군부대와 계약이 많아 그런 것 같다고 한다. 올리비에는 '잃어버린 세대'를 좋아하지만 첫 체험은 전쟁과 전투 같은 액션 중심이 좋겠다고 한다. 11:54 크리스토퍼 다비는 좀비도 사실에 기인한 바가 있다며, 리버레이션에서 [[aveline|아블린]]이 부두교 주술사와 접촉했고 그녀의 스승 [[agate|아가테]]가 아주 괴상한 데 빠져 있었다고 한다. 15:46 카르마 네론은 이 기술을 오락 말고 교육에 쓰자며 아인슈타인, 다윈, 마리 퀴리 같은 인물의 순간을 찾아보자고 한다.\n\n11월 7일 21:33 에반 딘은 돈이 되는 데만 집중하자며 빅토리아 시대 런던의 살인자 잭, 프랑스 혁명의 단두대와 로베스피에르, 나폴레옹, 서부 개척 시대의 키드 빌과 와이어트 어프, 칭기즈 칸 같은 액션과 피, 모험, 투쟁의 주제를 들고 '이건 치료 그룹이 아니라 사업'이라고 한다. 올리비에는 09:46에 '에반, 잠깐 좀 봅시다'라고만 답한다.",
        links: [],
        sources: at(AC4_P15, [1755, 1930])
      }
    ],

    articles: [
      // ---------- 조직 ----------
      {
        id: "assassins", title: "암살단", category: "조직",
        aliases: ["형제단", "Assassins"],
        summary: "알타이어와 알 무알림이 속한 조직. 마시아프를 본거지로 템플 기사단과 맞선다.",
        body: "## 개요\n[[masyaf|마시아프]]를 본거지로 하며 [[al-mualim|알 무알림]]이 이끈다. [[templars|템플 기사단]]를 가장 큰 적으로 여긴다.\n\n## 무엇을 위해 싸우는가\n알 무알림은 암살단이 '모든 것에서의 평화'를 위해 싸운다고 말한다. 한 사람이 다른 사람에게 가하는 폭력을 끝내는 것뿐 아니라 내면의 평화까지 뜻하며, 둘 중 하나만으로는 이룰 수 없다고 가르친다.\n\n## 신조\n> 어느 것도 진실이 아니고, 모든 것이 허용된다. (Nothing is true, everything is permitted.)\n\n솔로몬 신전 작전에서 [[altair|알타이어]]가 [[malik|말릭]]에게 이 말을 한다. 알 무알림은 이 말이 하고 싶은 대로 해도 된다는 자유가 아니라, 감각을 이끌어 주는 지식이며 지혜를 요구한다고 바로잡는다.\n\n## 세 가지 교리\n- 무고한 자의 몸에 칼을 대지 말 것\n- 눈에 띄지 말고 군중 속에 섞여 숨을 것\n- 형제단을 위태롭게 하지 말 것 (직접적이든 간접적이든)\n\n어쌔신 크리드 1편 [[animus|애니머스]] 튜토리얼에서 처음 소개되고, 알 무알림이 알타이어를 꾸짖으며 하나씩 다시 설명한다. 알 무알림은 \"암살단의 신조를 준수하지 않는다면 우리는 아무것도 아니다\"라고 말한다.\n\n## 일하는 방식\n- 암살자는 표적을 직접 추적하며, [[investigation|엿듣기, 소매치기, 심문]] 같은 수단을 쓴다.\n- 도시마다 암살단 지부가 있고, [[rafiq|라피크]]가 이를 맡는다.\n\n## 현대\n[[desmond|데스몬드]]는 암살단 공동체에서 자랐다.\n\n## 신조의 뜻 (알타이어의 깨달음)\n- 진실은 우리가 우리 스스로를 신뢰하는 것이다.\n- 세상은 환상이며, 복종할 수도 초월할 수도 있다.\n- 초월이란 어느 것도 진실이 아니며 모든 것은 허용된다는 것, 법칙은 신성함이 아니라 이성에서 나왔다는 것을 인식하는 일이다.\n- 신조는 자유로워지라는 것이 아니라 현명해지라는 것이다.\n\n## 현대의 형제단\n[[warren-vidic|비딕]]에 따르면 [[abstergo|앱스테르고]]는 지난 한 해 동안 암살단의 거주지와 사막 공동체를 수색했다. 데스몬드를 구하러 온 암살자들은 진압되었다.\n\n## 회사 메일 속 암살단\n[[alan-rikkin|리킨]]은 '암살단 놈들이 아직 몇 명 돌아다니고 있다'고 쓰고, [[tunguska|퉁구스카 사건]]이 암살단의 공격 결과로 보인다고 한다.\n\n## 밀리는 전쟁 (어쌔신 크리드 II)\n[[lucy-stillman|루시]]는 암살단이 템플 기사단과의 전쟁에서 밀리고 있고 매일 동료들이 죽고 있다고 말한다. 다른 암살자들은 각자 있는 곳에서 자기 역할을 하고 있다.\n\n## 에지오의 입단 (어쌔신 크리드 II)\n1488년 [[venice|베네치아]]에서 [[mario-auditore|마리오]], [[machiavelli|마키아벨리]], [[paola|파올라]], [[la-volpe|볼페]] 등이 모두 암살단의 일원임이 드러난다. 그들은 지난 수년간 [[ezio|에지오]]를 인도해 왔고, 해 질 녘 입단식에서 '어느 것도 진실이 아니며, 모든 것이 허용된다'는 신조를 함께 외운다. 마리오는 이제 조상들처럼 활동할 수는 없지만 암살단의 증표는 변함이 없다고 말한다.\n\n## 뉴올리언스 (리버레이션)\n[[aveline|아블린]]은 1759년 암살단에 들어갔다. 스승 [[agate|아가테]]는 형제단의 지도자이자 사제였던 [[francois-mackandal|프랑수아 마칸달]]의 제자였다. 1768년 무렵 [[gerald-blanc|블랑]]은 창고를 형제단의 새 본부로 꾸몄다.",
        sources: [...at(AC1_MB1, 980, 1065, 2250, 2560), ...at(AC1_MB2A, 120, 150, 165, 330, 1010), ...at(AC1_MB5A, [2378, 2405]), ...at(AC1_MB6B, [1646, 1661]), ...at(AC1_MS, [4255, 4290], 4470), ...at(AC2_P1, [852, 873]), ...at(AC2_P23, [1640, 1787]), ...at(ACL_P1, [80, 100])]
      },
      {
        id: "templars", title: "템플 기사단", category: "조직",
        aliases: ["템플러", "기사단", "Templars", "템플러 기사단"],
        summary: "로베르 드 사블레가 이끄는 기사단. 솔로몬 신전 아래에서 보물을 찾아냈다.",
        body: "## 개요\n한글 자막에서는 주로 '기사단'이라고 부른다. [[assassins|암살단]]과 맞서는 세력이다.\n\n## 영상 속 활동\n- 솔로몬 신전 아래에서 [[temple-treasure|보물]]을 찾아냈다.\n- [[robert-de-sable|로베르 드 사블레]]가 이끌고 신전에서 암살자들과 맞섰다.\n- 빼앗긴 보물을 되찾으려고 [[masyaf|마시아프]]를 습격했다.\n- 암살단 안에 [[masun|마순]] 같은 내통자를 두었다. 마순은 \"기사단의 명분은 정당하다\"고 말한다.\n\n## 정체가 드러남\n[[al-mualim|알 무알림]]은 [[nine-targets|아홉 명의 표적]]이 피의 맹세로 연결되어 있다고 밝힌다. 누구냐는 물음에 \"논 노비스 도미네, 논 노비스(주여, 우리에게 영광을 돌리지 마소서)\"라고 답하고, [[robert-de-sable|로베르 드 사블레]]의 대의에 도시의 지도자와 군대의 사령관들이 모두 충성을 맹세했다고 말한다.\n\n## 목표\n알 무알림에 따르면 그들은 신의 이름이 아니라 자신들을 위해 성지를 '정복'하려 한다. 리차드든 [[salahuddin|살라딘]]이든 기사단에 반대하는 자는 누구든 파괴될 것이며, 그들에게는 그럴 수단이 있다.\n\n## 현대의 기사단\n[[lucy-stillman|루시]]는 [[desmond|데스몬드]]에게 그의 조상이 제3차 십자군 때 시작한 싸움이 끝나지 않았고, 그가 지금 기사단에게 잡혀 있다고 알려 준다. [[warren-vidic|비딕]]도 루시도 그들을 위해 일하며, [[abstergo|앱스테르고]]는 그들의 회사다. 그들은 아주 잘 숨어 있고, 기사단에 대한 이야기의 절반은 음모론자들에게서, 나머지 절반은 기사단이 일부러 퍼뜨린 거짓 정보에서 나왔다고 한다. 루시는 \"그들이 원하는 건 좋은 거지만, 그걸 행하는 방법은 아주 나쁘다\"고 말한다.\n\n## 계획과 유물\n알 무알림에 따르면 표적들은 자기 도시를 기사단의 이름 아래 두어 기사단이 성지와 그 너머까지 지배하게 하려 했다. 그 계획은 [[temple-treasure|에덴의 조각]]에 달려 있다. 기사단은 잘린 곳이 금세 돋는 히드라 같아서, 한 명이라도 살아남는 한 새로운 세계 질서를 만들려 할 것이라고 한다.\n\n## 알타이어의 정리\n[[altair|알타이어]]는 그들이 십자군도 사라센도 아닌 다른 소속이며, 오직 로베르에게 충성한다고 말한다. [[jerusalem|예루살렘]]에서는 한 템플 기사가 십자군을 형제처럼 받아들이자며 평화를 설교했다. 영어 음성에 따르면 그는 \"우리의 깃발 아래 땅이 하나 될 것\"이라고 했다.\n\n## 열 번째 사람\n로베르는 유물의 비밀을 아는 자가 아홉이 아니라 열이었고, 열 번째가 알 무알림이라고 밝힌다.\n\n## 메일 속 모토\n[[alan-rikkin|리킨]]의 '분석' 메일은 \"이해의 아버지께서 성공으로 인도하시길\"로 끝난다.\n\n## 르네상스의 템플 기사단 (어쌔신 크리드 II)\n[[shaun-hastings|션]]이 찾은 템플 기사단 데이터베이스 기록에 따르면, 복수를 노리던 [[uberto-alberti|우베르토 알베르티]]에게 템플 기사단이 손을 내밀었다.\n\n## 르네상스의 템플 기사단 2 (어쌔신 크리드 II)\n[[mario-auditore|마리오]]에 따르면 템플 기사단은 십자군 전쟁 때 만들어졌고, 200년 전 프랑스에서 해체되었다고 역사에 기록되었다. 하지만 사실은 사악한 일을 계속하려 음지로 숨어들었다. 수장은 [[rodrigo-borgia|로드리고 보르지아]]이고, 파치 가문이 그 아래에 있다. 회합은 \"이해의 아버지께서 당신을 인도하여 주시기를\"이라는 인사로 끝난다.\n\n## 파치 음모\n성당 회합에서 바티칸이 '피를 흘리지 않는 한'이라는 조건으로 계획에 은총을 기원했다는 말이 나온다.\n\n## 주군의 모임 (어쌔신 크리드 II)\n[[carlo-grimaldi|카를로 그리말디]]는 [[emilio|에밀리오]]에게 주군께서 모임을 소집했다며, 사흘 후 산토 스테파노에서 모인다고 전한다. 이 '주군'은 [[rodrigo-borgia|로드리고 보르지아]]다.\n\n## 베네치아의 계획 (어쌔신 크리드 II)\n두건 쓴 '주군'은 [[mocenigo|몬체니고 도제]]를 독살하고 [[marco-barbarigo|마르코 바바리고]]를 도제에 앉히려 한다. 파치가 [[florence|피렌체]] 일을 망친 것처럼 실수가 없게 직접 나섰다고 하며, [[rome|로마]]로 돌아간다.\n\n## 알타이어가 본 템플 기사단 (어쌔신 크리드 II 역사 자료)\n알타이어는 로베르 드 사블레가 죽은 뒤에도 조직이 건재하며 그림자 속으로 숨었다고 적었다. 템플 기사단은 절대 진리가 없다는 것을 알고, 그 자리에 '새로운 세계의 질서'라는 교리를 채워 세상을 재구성하려 한다고 보았다.\n\n## 비잔티움 템플 기사단 (어쌔신 크리드: 레벨레이션)\n1511년 [[constantinople|콘스탄티노플]]에서는 60년 전 멸망한 비잔티움 제국의 마지막 황제 콘스탄티누스 11세를 따르던 자들의 남은 핏줄이 템플 기사단을 이루어 '비잔티움'이라 불린다. [[yusuf-tazim|유수프 타짐]]에 따르면 5년 전만 해도 비잔티움 제국의 부활을 꿈꾸는 소수였지만 날로 늘어나고 있으며, 지금 누가 이끄는지는 알려지지 않았다. 마시아프를 점령하고 알타이어의 도서관과 대신전을 찾고 있다.\n\n## 식민지의 템플 기사단 (어쌔신 크리드 III)\n1755년 [[haytham-kenway|헤이덤 켄웨이]]는 [[green-dragon|그린 드래곤 술집]]에서 [[charles-lee|찰스 리]]를 입단시키며 '자네는 템플 기사단일세'라고 했다. 헤이덤은 동지들에게 조직을 확장하고 이곳에 확고한 기반을 다져야 한다고 했다. 입단 맹세는 조직의 규율과 지지하는 모든 것을 준수하고, 진정한 목적과 비밀을 누설하지 않으며, 어떤 대가를 치르더라도 죽을 때까지 지키는 것이었고, 헤이덤은 목적과 질서가 정립된 새로운 세상을 열 것이라고 했다. 모두 '이해의 아버지께서 우리를 인도하시기를'이라고 말했다.\n\n## 뉴올리언스 (리버레이션)\n1765년 무렵 [[new-orleans|뉴올리언스]]의 총독 [[dabbadie|다바디]]는 템플 기사단이 식민지를 프랑스 영토로 지킬 것이라고 했지만, [[aveline|아블린]]은 템플 기사단은 식민지를 템플 기사단의 것으로 지킬 뿐이라고 답했다. 1766년 무렵 가짜 마칸달 [[baptiste|밥티스트]]는 [[de-ferrer|페레]]의 계획을 도운 뒤 템플 기사단에 들어갈 예정이었다.\n\n## 울로아 (리버레이션)\n1768년 무렵 [[ulloa|울로아]] 총독은 사람들을 멕시코로 보냈을 뿐 이유는 모른다고 했고, [[aveline|아블린]]은 그를 살려 보내며 그를 고용한 사람들의 손아귀에 던져 준 것이라고 했다. 1769년 무렵 [[de-ferrer|페레]]는 [[chichen-itza|치첸이차]]에서 끌고 온 일꾼들로 발굴을 했다.\n\n## 마들렌 (리버레이션)\n1777년 무렵 아블린의 새어머니 [[madeleine|마들렌]]이 정체를 드러내고 아블린에게 조직의 규율과 비밀을 지키겠다는 맹세를 받았다. 두 사람은 이해의 아버지가 우리를 인도하기를이라고 말했다.\n\n## 하바나 (어쌔신 크리드 IV)\n1715년 7월 그랜드 마스터 [[laureano-torres|토레스]]는 [[havana|하바나]]에서 잉글랜드, 프랑스, 스페인에서 온 이들을 템플 기사단으로 맞이하며, 모든 방종한 영혼과 욕망과 정신을 이끌어야 한다는 목적을 되새기고 이해의 아버지의 가호를 빌었다. 그는 [[observatory|관측소]]를 찾는 것이 목적이라고 했다.",
        sources: [...at(AC1_MB1, 1080, 1240, 1710, 2020), ...at(AC1_MB2A, 840), ...at(AC1_MB4B, [3087, 3099], [3112, 3133]), ...at(AC1_MB4C, [1744, 1759], [1775, 1780], [1793, 1798]), ...at(AC1_MB5A, [102, 119], 2350, 2427), ...at(AC1_MB6A, [409, 418], 1240), ...at(AC1_MB6B, [1320, 1371]), ...at(AC1_MS, 4484), ...at(AC2_P5, [255, 270]), ...at(AC2_P6, [860, 870], [1740, 1745], [2016, 2025]), ...at(AC2_P7, [2174, 2183]), ...at(AC2_P16, [1572, 1590]), ...at(AC2_P17, [720, 975]), ...at(AC2_P33, [526, 576], [620, 700]), ...at(ACR_P4, [12, 1175]), ...at(AC3_P8, [880, 1000]), ...at(ACL_P1, [1839, 2214]), ...at(ACL_P4, [1500, 1586]), ...at(ACL_P10, [736, 820]), ...at(AC4_P3, [1990, 2050])]
      },
      {
        id: "abstergo", title: "앱스테르고", category: "조직",
        aliases: ["Abstergo", "앱스테르고 인더스트리"],
        summary: "데스몬드를 데려와 애니머스 실험을 하는 회사. 겉으로는 제약회사다.",
        body: "## 개요\n[[desmond|데스몬드]]는 \"여긴 제약회사잖아요\"라고 말한다. [[warren-vidic|비딕]]은 자신의 '고용주'들이 데스몬드의 머릿속에 든 정보를 원한다고 말한다.\n\n## 데스몬드를 찾아낸 방법\n10년 동안 숨어 살던 데스몬드를 운전면허 기록(사진과 지문)으로 찾아냈다. \"이 사람들은 어디에나 있다\"는 말이 뒤따른다.\n\n## 회사\n- 이메일 화면에 정식 이름 'Abstergo Industries'가 나온다.\n- [[lucy-stillman|루시]]에 따르면 세계에서 가장 큰 제약회사 중 하나이고, 가장 중점을 두는 것은 항우울제다.\n- [[animus|애니머스]]는 회사의 공개된 모습이 아니다.\n- 직원들은 회사 정책과 프로젝트에 대해 말하지 못하게 되어 있다. 위반하면 회사가 손해 배상을 청구할 수 있다는 공지 이메일이 돈다.\n\n## 루시를 가둔 방식\n[[lucy-stillman|루시]]를 제품 출시 때까지 비밀 유지를 이유로 회사의 '손님'으로 머물게 했다. 애니머스가 완성되자 무장한 경비들이 그녀를 끌어냈다.\n\n## 레일라 마리노 사건\n전 직원 [[leila-marino|레일라 마리노]]의 죽음에 관한 기록은 봉인되어 있다. 문의 메일에는 담당자 낸시 닐롭이 답을 피하고, [[alan-rikkin|앨런 리킨]]을 참조로 넣었다.\n\n## '세상을 바꾼다'\n[[warren-vidic|비딕]]에 따르면 앱스테르고와 그 전신은 지난 수천 년간 의학, 기계, 철학의 도약을 이끌었다. 의심을 피하려고 공로를 내세우지 않고 수혜자를 신중히 골랐다. 비딕은 이를 '통제하고 있다'는 뜻이라고 말한다.\n\n## 기사단의 회사\n[[lucy-stillman|루시]]는 앱스테르고가 [[templars|기사단]]의 회사라고 밝힌다.\n\n## 메일로 드러난 일 (이메일 원문)\n- 9월 3일 전 직원에게 회사 정책과 프로젝트를 말하지 말라는 기밀 유지 공지(고용 계약 2.15조)를 보냈다. 소송이 걸려 있다고 한다.\n- 앱스테르고 홀딩스가 '뉴 플루오라이드'라는 합성 약물을 시험하려고 작은 마을의 수돗물을 조작했다는 기사가 났고, 제약 부서가 연방 수사를 받았다.\n- [[eye-abstergo-satellite|아이-앱스테르고 위성]] 발사를 12월 21일로 미뤘다.\n- 획득 부서, 혈통 발견 및 획득 부서 같은 조직이 메일에 나온다.\n\n## 문양 속 문서 (어쌔신 크리드 II)\n열일곱 번째 문양에 1945년 5월 2일자, 스무 번째 문양에 1997년 1월 3일자 앱스테르고 코퍼레이션 문서가 나온다. 각각 벙커의 대역과 [[temple-treasure|에덴의 조각]], 인공 뼈로 꾸민 진화의 연결고리에 관한 내용이다.\n\n## 1944년 연설문 (어쌔신 크리드: 브라더후드)\n세 번째 클러스터에서 열리는 1944년 7월 22일자 연설문에 따르면, 래니 올즈와 헨리 포드라는 두 창립주가 조립 라인으로 자본가와 노동자를 지배해 왔다. 1910년 창립주가 계획을 세웠고, 1937년 회사를 설립했다. 노동자에게 양보하는 것처럼 보이면서 모든 것을 차지하려 한다. 연설문에 나오는 H.와 S.는 히틀러와 스탈린으로 추정된다.\n\n## 1954년 통화 기록 (어쌔신 크리드: 브라더후드)\n네 번째 클러스터의 1954년 6월 통화 기록에서 N은 V에게 앨런 튜링을 오늘 끝내야 한다고 한다. 튜링이 N.W.O.의 명령을 따르지 않고 정말로 기계를 만들려 한다는 이유다. 해리 덱스터 화이트가 소련에 경고하려 했을 때도 같은 식으로 처리했다고 말한다.\n\n## 남아메리카 문서 (어쌔신 크리드: 브라더후드)\n다섯 번째 클러스터의 기밀 문서는 회사 요원들이 나라 사이를 오가며 각국에서 권력을 유지해야 한다고 하고, 아르헨티나에서 훈타를 돕고 칠레에서 공공기업을 민간에 팔게 하는 계획을 적고 있다. 증거가 남으면 미국 정부가 한 짓으로 꾸미라고 하며, 비슷한 성공 사례로 1953년의 이란 해방과 1954년의 과테말라 해방을 든다.\n\n## 1992년 통화 기록과 옐친에게 보낸 편지 (어쌔신 크리드: 브라더후드)\n여섯 번째 클러스터에는 옐친에게 고르바초프 대신 권력을 잡도록 부추기는 '10 DOWNING STREET' 편지와, 브리티시 페트롤륨 측이 알파 뱅크와 시단코 오일 인수를 논의한 뒤 앱스테르고에 거래 성사를 알리는 1992년 통화 기록이 나온다.\n\n## 클러스터 7~9의 기록 (어쌔신 크리드: 브라더후드)\n- 1985년 9월 연구부 편지: 'W. V.'가 네트워크로 P.O.E.의 기능을 모방하는 시제품이 완성되었으며, 실험체 4의 애니머스 세션 사이사이에 워싱턴 D.C.에서 시험한 뒤 전 세계에 배치할 계획이라고 쓴다.\n- 컴스태틱 통화 기록: 케이블 회사 고객이 채널 사이에서 자기 가족의 개인 정보와 생체 인식 데이터를 발견하자, 전화를 넘겨받은 남자가 '기술자'를 보낸다.\n- 게리의 통화 기록: 게리는 앱스테르고가 어디에도 등록되지 않은 배후의 기업이며, 직원들이 큰 회사들의 주식을 보유하고 정계에도 진출해 세계를 움직인다고 말한다. 통화 직후 한 남자가 보안 문제를 담당할 사람이 필요하다고 본부에 알린다.\n\n## 열 번째 클러스터의 기록 (어쌔신 크리드: 브라더후드)\n- '비정상적 두뇌 활동' 보고서 초고: 앱스테르고의 신호 패턴으로 유도하던 ARAS 패턴과 달리 실험체의 80%에서 대뇌피질 활동이 증가했으며, 에덴에서 시작된 호모사피엔스의 진화가 아직 진행 중이라고 결론짓는다. 각주의 출처는 '앱스테르고 분기별 마케팅 보고서, 04/17/12'다.\n- 후계자에게 남긴 녹음: 세상을 떠나며 앱스테르고를 넘기는 남자는 자신들이 자본주의를 만들었지만 자본주의자는 아니라며, 사람들에게 두려움과 욕망, 민주주의로부터의 자유를 주라고 한다.\n\n## 클레이 카츠마렉의 잠입 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 '잃어버린 기록'에서 [[william-m|윌리엄 마일즈]]는 앱스테르고가 세계를 조종하는 보이지 않는 손의 선두에 서 있다며, [[subject-16|클레이 카츠마렉]]에게 앨런 리킨의 컴퓨터에서 '애니머스 프로젝트'의 정보를 빼 오게 한다.\n\n## 17명의 실험체 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 '잃어버린 기록'에 따르면 앱스테르고는 실험체라고 알려진 17명을 대상으로 애니머스 프로그램의 실험을 진행해 왔다. 비딕은 에덴의 조각 하나를 인공위성에 장착해 지구로 조준할 수 있다면 유토피아가 손에 들어온다고 말한다.\n\n## 리버레이션\n어쌔신 크리드: 리버레이션 도입부에는 'Powered by Abstergo'라는 화면과 함께, 유전자 메모리 분야에서 앱스테르고의 기술력을 집약했으며 구매한 제품으로 [[aveline|아블린 드 그랑프레]]의 메모리에 접속할 수 있다는 자막이 나온다. 이 기억에는 [[erudito|에루디토]]가 앱스테르고가 숨기고 싶어 하는 진실을 보여 주겠다며 끼어든다.\n\n## 앱스테르고 엔터테인먼트 (어쌔신 크리드 IV)\n앱스테르고 엔터테인먼트는 2010년부터 스튜디오를 갖고 있었고, 2013년 캐나다 몬트리올에 새 본부가 세워졌다. 직원 안내서는 스스로를 과학을 기초로 하는 역사 기업이라고 소개한다. 애니머스 기술로 만든 첫 영화는 리버레이션이며, 곧 실제 역사 중 재미있는 부분만 편집한 보급판 애니머스 서버를 선보일 예정이다. 샘플 17 프로젝트는 데스몬드 마일즈의 DNA에서 켄웨이 가문의 기억을 뽑아내고 있다. 직원 안내서는 앱스테르고 인더스트리가 1937년 세워졌고 1940년부터 20세기의 여러 단체 가운데서도 세계은행과 NASA의 설립을 지원했다고 소개한다.\n\n블랙 플래그 현대 파트에 나오는 영상과 기록(직원 안내서, 피셔의 보고, '실험체 제로' 음성 파일, 유물 기록, '역사 속의 위인' 등)은 모두 [[templars|템플 기사단]]이 운영하는 앱스테르고가 만들거나 보관한 것이다. 그래서 템플 기사단 쪽 관점에서 쓰였고, 사실과 다르게 포장된 부분이 있을 수 있다.\n\n## 회사 내부 자료 (어쌔신 크리드 IV)\n2013년 앱스테르고 엔터테인먼트의 서버에는 다음과 같은 자료가 있었다. '숨겨진 비밀' 광고 콘셉트는 유전자 성분을 기증해 역사를 다시 체험할 용기 있는 사람을 찾는 헌혈 광고 초안이다. '비밀 결탁자: 장소'는 더 조사할 장소로 히말라야의 도깨비불, 버뮤다 삼각지대, [[chichen-itza|치첸이차]], 이스터 섬, 보스토크 호수를 꼽는다. 버뮤다 삼각지대에는 연구 장비와 배 한 척, 소형 비행기 두 대만 잃었다고 하고, 보스토크 호수에서는 2012년에 빙하 코어 샘플을 채취했다고 적혀 있다. '신성한 과학' 발표에는 프라하의 엘리자베스 제인 웨스턴의 기억이 담겨 있다.",
        sources: [...at(AC1_MB1, 280, 2660, 2675), ...at(AC1_MB2B, 2295, 2310, 2400), ...at(AC1_MB3B, 2685, 2700, 2865, 2940), ...at(AC1_MB4A, [31, 36], [52, 62]), ...at(AC1_MB4C, 1759), ...at(AC1_MS, [1035, 1145], [3600, 3660], 2540, 4470), ...at(AC2_P31, [800, 840]), ...at(ACB_P5, [1598, 1680]), ...at(ACB_P8, [1975, 2025]), ...at(ACB_P10, [728, 790]), ...at(ACB_P15, [755, 892]), ...at(ACB_P32, [1388, 2280]), ...at(ACB_P33, [995, 1300]), ...at(ACR_P27, [118, 140]), ...at(ACR_MS, [2410, 3890]), ...at(ACL_P1, [75, 100]), ...at(AC4_P2, [110, 290]), ...at(AC4_P28, [440, 480], [816, 900]), ...at(AC4_P27, [1092, 1526])]
      },

      // ---------- 인물: 과거 ----------
      {
        id: "altair", title: "알타이어", category: "인물",
        aliases: ["알타이르", "Altaïr"],
        summary: "데스몬드의 선조인 암살자. 실력은 뛰어나지만 오만하다.",
        body: "## 개요\n[[desmond|데스몬드]]가 [[animus|애니머스]]로 기억을 따라가는 선조다. 어쌔신 크리드 1편과 II 영상의 한글 자막 표기 '알타이어'를 따른다. '알타이르'로 적기도 한다.\n\n## 솔로몬 신전 작전\n- 무고한 노인을 죽이고, 이를 나무라는 [[malik|말릭]]에게 \"난 너보다 위다. 직위와 실력 모두\"라고 말한다.\n- 말릭의 만류를 무시하고 [[robert-de-sable|로베르]]에게 덤볐다가 제압당한다.\n\n## 마시아프\n- [[al-mualim|알 무알림]]은 그를 '나의 최고의 사람'이라 부르며 가장 중요한 임무를 맡겼다.\n- 임무 실패와 [[kadar|카다르]]의 죽음으로 비난받는다.\n- 공방전에서 함정을 작동시켜 템플 기사단 군을 물리친다.\n- 알 무알림에게 신조의 세 교리를 모두 어겼다며 배신자로 단죄된다.\n\n## 강등과 구원의 기회\n- 단죄는 실제 처형이 아니었다. 깨어난 알타이어는 직위와 계급, 장비를 잃고 신입으로 강등된다.\n- 알 무알림은 그가 오만하고 지나치게 자신만만하며 내면의 평화를 찾지 못했다고 말한다.\n- 배신자 [[masun|마순]]을 찾아내 다시 칼을 찰 자격을 얻는다.\n- [[nine-targets|아홉 명의 표적]]을 처단하라는 임무를 받는다. 알타이어는 이를 \"9명과 제 목숨의 교환\"이라고 말한다.\n\n## 다마스쿠스\n- 강등된 뒤 처음으로 직접 표적을 조사해 [[tamir|타미르]]를 암살한다.\n- [[rafiq|라피크]]는 다른 암살자들이 여전히 알타이어를 낮게 본다고 안타까워하지만, 알타이어는 \"다른 사람들이 뭐라 생각하든 신경 쓰지 않는다\"고 답한다.\n\n## 계급 회복\n표적을 처단할 때마다 [[al-mualim|알 무알림]]이 계급과 장비를 조금씩 돌려준다. 타미르 다음에는 짧은 칼(Short Blade)과 반격 기술을 얻는다.\n\n## 커지는 의문\n[[garnier|가니에르]]가 사람들을 돕고 있다고 믿는 것 같았고 포로들도 그에게 고마워하는 듯했다며 의문을 품는다. [[acre|아크레]]의 라피크와 알 무알림은 궁금해하지 말고 행하라고 말한다.\n\n## 연대를 의심함\n[[abul-nuqoud|아불 누쿠드]]까지 처단한 뒤 알 무알림에게, 처단한 자들이 죽을 때조차 후회 없이 성공을 확신했고 그들을 묶는 연대가 분명히 있다고 말한다. 알 무알림이 깨달으라면서도 생각을 멈추라고 하자 \"자꾸 돌려서 말씀하신다\"고 반발한다.\n\n## 스승에게 맞섬\n표적들이 남기는 이상한 말과 스승의 수수께끼에 지쳐 \"더 이상은 싫습니다\", \"저는 사람을 죽이는 사람입니다\"라고 맞선다. 명예를 잃은 게 아니라 빼앗겼다며, 표적들을 잇는 것이 무엇인지 알려 달라고 '요구'한다. 그 결과 표적들이 [[templars|기사단]]이라는 사실을 듣는다.\n\n## 신뢰의 도약\n알 무알림이 자신을 죽이지 않을 줄 어떻게 알았느냐는 물음에 \"몰랐습니다. 신뢰의 도약을 했을 뿐입니다\"라고 답한다.\n\n## 신조를 깨달음\n알 무알림의 물음에 \"진실은 우리가 우리 스스로를 신뢰하는 것\", \"세상은 환상\"이라고 답한다. 초월한다는 것은 '어느 것도 진실이 아니며 모든 것은 허용된다'는 것, 법칙은 신성함이 아니라 이성에서 나왔다는 것을 인식하는 일이며, \"신조는 우리에게 자유로워지라는 것이 아니라 현명해지라는 것\"이라고 말한다.\n\n## 변화\n[[damascus|다마스쿠스]] 라피크는 \"자네 확실히 바뀌었어, 더 좋은 쪽으로\"라고 말한다.\n\n## 커지는 회의\n아크레 라피크의 사과에 \"잘못한 것은 나라네. 난 내가 신조보다 위에 있다고 생각했네\"라고 답한다. [[sibrand|시브란드]]를 처단한 뒤에는 \"내가 잘못된 거라면? 이 사람들이 죽을 운명이 아니었다면? 잘못된 결과였지만 의도는 순수했다면?\"이라고 묻는다.\n\n## 말릭에게 사과\n자기 때문에 말릭이 팔을 잃고 카다르를 잃었다며 처음으로 사과한다.\n\n## 스승을 의심함\n\"스승님은 우리에게 무언가를 숨기고 있다\"며, 템플 기사단과 관련된 문제가 더 깊다고 의심한다. 로베르를 처리하면 [[masyaf|마시아프]]로 돌아가 답을 얻겠다고 한다.\n\n## 로베르 처단과 스승에 대한 의심\n[[arsuf|아수프]]에서 [[king-richard|리차드 왕]] 앞에 나서 로베르의 배신을 고하고, 결투 끝에 로베르를 처단한다. 로베르에게서 열 번째 사람이 알 무알림이라는 말을 듣는다. 리차드에게 \"우리가 무엇인지는 우리가 선택하는 것\"이라고 말하고, 스승과 할 말이 많다며 떠난다.\n\n## 스승을 쓰러뜨림\n홀린 마시아프로 돌아와 [[malik|말릭]]과 힘을 합치고, 유물의 힘을 쓰는 [[al-mualim|알 무알림]]과 싸워 그를 쓰러뜨린다. 마지막에 신조를 아랍어로 \"La shai'a waqe'on mutlak bal kollon mumkin\"이라고 말한다. 유물을 파괴해야 한다고 했지만 결국 파괴하지 못하고, 유물이 보여 주는 지도를 보게 된다.\n\n## 에지오의 시대에서 (어쌔신 크리드 II)\n[[mario-auditore|마리오]]에 따르면 [[codex|코덱스]] 암호문은 [[temple-treasure|에덴의 조각]]을 가졌던 암살자 알타이어가 쓴 것으로, 땅 아래 숨겨진 아주 오래되고 강력한 무언가를 알려 주려 했다.\n\n## 알타이어의 갑옷\n[[villa-auditore|빌라 아디토레]]의 [[sanctuary|성소]]에 알타이어의 갑옷이 있다. 마리오는 그의 삶은 거의 알려지지 않았지만 갑옷은 매우 가볍고 단단하다고 한다.\n\n## 역사 자료에 남긴 이야기 (어쌔신 크리드 II)\n어쌔신 크리드 II의 역사 자료 30쪽은 알타이어가 남긴 글이다.\n- 알 무알림을 없앤 뒤 수일에서 몇 달 동안 에덴의 조각을 연구했고, 말릭은 그만두라고 했다.\n- 로베르 드 사블레가 죽은 뒤에도 템플 기사단은 건재하다며, [[assassins|암살단]]이 요새를 버리고 손가락을 자르는 관습 없이 새롭게 태어나야 한다고 적었다.\n- 아다가 자신을 안식처로 인도해 검을 내려놓게 해 줄 것이라 믿었지만, 바다 건너 템플 기사단에게서 그녀를 구하러 갔을 때는 이미 늦어 그녀가 품 안에서 숨을 거뒀다. 이후 지구 끝까지 복수했지만 기쁨이 없었고, 어떤 여인에게도 마음을 주지 않기로 했다. 그리고 '내가 잘못 생각했던 것이 오히려 다행이었다'고 덧붙인다.\n- 부모를 일찍 잃어 알 무알림이 아버지 같았고, 언젠가 가질 아이들은 사랑하겠다고 적었다.\n- 암살검을 손가락을 자르지 않아도 되게 고치고, 독을 쓰는 검과 손목 화기, 가볍고 강한 방어구를 만들었다.\n- 선악과를 섬의 숨겨진 금고에 봉인하기로 했다.\n- 테무진(징기스칸)의 군대가 몰려오자 그를 막으려 했고, '그녀와 내가' 아이들과 함께 그곳으로 여행할 것이라고 적었다. 이 '그녀'는 7쪽에서 다시 마음을 준 여인, 곧 아이들의 어머니로 보인다. 이름은 나오지 않지만, 어쌔신 크리드 1편에서 알타이어가 살려 준 [[maria|마리아]]와 데스몬드가 꿈에서 본 장면으로 보아 마리아로 추정된다.\n- 죽음을 앞두고 유물을 다시 보고 싶은 마음에 흔들린다고 썼다.\n\n## 데이터베이스 카드 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 데이터베이스 카드는 현대 암살자들의 외형을 완전히 바꿔 놓은 사람으로 알타이어를 꼽는다. 1165년 성지에서 태어나 어린 나이에 강제로 암살단에 들어갔고, 1189년 마샤프 성에서 십자군 무리를 거의 혼자 처치해 이름을 알렸다. 소수에게 사랑받았지만 모두가 그의 능력을 존경했으며, 어릴 때부터 적과 아군을 구별하는 놀라운 육감 덕분에 동료 암살자들에게 '[[eagle-vision|매의 눈]]'이라는 별명으로도 불렸다. 카드에 따르면 그에 대한 정보는 알타이어의 마샤프 열쇠에 담긴 기억 덕분에 얻은 것이다.\n\n## 1189년 마시아프 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 첫 마샤프 열쇠 기억에서 24세의 알타이어는 자신을 '우마르의 아들'이라 소개한다. 십자군이 마시아프를 공격하자 성문을 닫고 동료들에게 협공을 지시했으며, 알 무알림을 인질로 잡은 배신자를 쓰러뜨렸다. 알 무알림에게 아버지를 잘 알지 못했다고 말한다.\n\n## 멘토의 경야 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 두 번째 마샤프 열쇠 기억에서 26세의 알타이어는 1191년 알 무알림을 쓰러뜨린 뒤 [[abbas|압바스]]에게 멘토가 템플 기사단에게 오염되었다고 설명한다. 알 무알림의 시신이 환영일 수 있다며 화장하려다 압바스와 부딪치고, 압바스가 선악과에 휘말리자 선악과를 향해 우리를 가르칠 것인지 파멸로 이끌 것인지 묻는다. [[ezio|에지오]]는 알타이어가 스물여섯에 분열된 조직의 그랜드마스터가 되었다고 말한다.\n\n## 새로운 체제 (어쌔신 크리드: 레벨레이션)\n세 번째 마샤프 열쇠 기억에서 63세의 알타이어는 1228년 아내 [[maria|마리아]]와 함께 10년 만에 마샤프로 돌아온다. 몽골의 위협에 맞서느라 떠나 있던 사이 압바스가 조직을 장악했고, 막내아들 세프가 처형되었다. 압바스와 맞서는 자리에서 마리아를 잃고, 큰아들 [[darim|다림]]과 함께 마샤프를 빠져나간다.\n\n## 멘토의 귀환 (어쌔신 크리드: 레벨레이션)\n네 번째 마샤프 열쇠 기억에서 82세의 알타이어는 1247년 20년 만에 마샤프로 돌아와, 충성스러운 암살자들을 모아 압바스의 부하들을 물리친다. 압바스에게 그의 아버지가 스스로 목숨을 끊은 진실을 밝힌다. 에지오는 알타이어가 늙어서도 형제단을 위해 싸운 용기를 존경한다고 말한다.\n\n## 횃불 넘기기 (어쌔신 크리드: 레벨레이션)\n다섯 번째 마샤프 열쇠 기억에서 92세의 알타이어는 1257년 [[niccolo-polo|니콜로 폴로]]에게 코덱스와 열쇠들을 맡기고, 몽골군의 습격을 물리친다. 아주 어렸을 때는 신념이 모든 갈등을 끝낼 수 있다고 믿었지만, 진실을 찾기 위한 싸움보다 더 큰 영광은 없으며 자신의 역할은 마쳤다고 말한다.\n\n## 잃어버린 유산과 최후 (어쌔신 크리드: 레벨레이션)\n1257년 아들 다림에게 책들을 폴로와 알렉산드리아로 보내게 하고, 마샤프 도서관이 비밀을 지키는 피난처임을 밝힌다. 선악과에서 먼저 온 자들의 부흥과 몰락에 대한 환상을 보았으며, 누가 묻거든 선악과를 버렸다고 말하라고 당부한다. 1512년 에지오가 다섯 열쇠로 도서관을 열었을 때, 그는 책도 지혜도 없이 의자에 앉은 채 숨져 있었다.\n\n## 앱스테르고의 기록\n템플 기사단이 운영하는 앱스테르고가 만든 기록이라 템플 기사단 쪽 관점에서 쓰였다. 2013년 [[abstergo|앱스테르고]]의 유물 기록에 따르면, 알타이르는 [[ezio|에지오 아디토레 다 피렌체]]에게 기억 정보를 전달하기 위해 메모리 봉인을 사용했다. 메모리 봉인은 초대 문명이 간단한 기억을 기록해 다른 사용자가 다시 체험할 수 있게 한 장치로, 발견된 수가 40개도 안 되며 알타이르가 쓴 봉인의 소재는 알려지지 않았다고 적혀 있다.\n\n## 시장 분석 (어쌔신 크리드 IV)\n템플 기사단이 운영하는 앱스테르고가 만든 기록이다. 2012년 12월 26일 앱스테르고의 시장 분석은 알타이어가 자기 문화의 금기를 서슴없이 어기고 메시아에 가까운 오만함을 보였다며, 13세기 중반 암살단이 해체된 주된 원인이 그의 위반이라고 보고 이 인물을 쓰지 않기로 했다. 연구원들은 [[abbas|압바스]]의 주장이 더 설득력 있었다고 했다.",
        sources: [...at(AC1_MB1, 1065, 1215, 1275, 1620, 2120, 2340), ...at(AC1_MB2A, 105, 165, 178, 900, 975), ...at(AC1_MB2B, 1890, 2130, 2148), ...at(AC1_MB3A, 202, 225, 2966, 2986, 3046, 3126), ...at(AC1_MB4A, [2897, 2905], [2942, 2944]), ...at(AC1_MB4B, [3041, 3068], 3087, [3217, 3220]), ...at(AC1_MB5A, [374, 376], [2379, 2405]), ...at(AC1_MB5B, [76, 78], [1997, 2000]), ...at(AC1_MB6A, [1625, 1644], [2349, 2364]), ...at(AC1_MB6B, [834, 902], [1300, 1371], [1490, 1495], [1539, 1550]), ...at(AC1_MB7, [328, 368], [1051, 1060], [1096, 1121], 1130), ...at(AC2_P6, [2160, 2190]), ...at(AC2_P7, [400, 420]), ...at(AC2_P33, [370, 492], [526, 590], [1025, 1228]), ...at(ACR_P2, [241, 263]), ...at(ACR_P9, [906, 1426]), ...at(ACR_P11, [1460, 1976]), ...at(ACR_P13, [1214, 1841]), ...at(ACR_P15, [754, 1407]), ...at(ACR_P17, [1900, 2182]), ...at(ACR_P20, [400, 660]), ...at(AC4_P15, [984, 1000]), ...at(AC4_P28, [375, 408])]
      },
      {
        id: "al-mualim", title: "알 무알림", category: "인물",
        aliases: ["Al Mualim", "스승"],
        summary: "마시아프 암살단을 이끈 스승. 에덴의 조각으로 사람들을 홀리려다 알타이어에게 쓰러졌다.",
        body: "## 개요\n[[masyaf|마시아프]] 요새의 도서관에서 [[assassins|암살단]]을 이끈다. 솔로몬 신전 아래의 [[temple-treasure|보물]]을 되찾는 일을 가장 중요한 임무로 여겼다.\n\n## 마시아프 공방전\n[[robert-de-sable|로베르]]가 인질을 앞세워 보물을 요구하자 \"우리 병사들은 죽음을 두려워하지 않는다\"며 맞섰다. 암살자들에게 탑에서 뛰어내리라고 명령해 기사들에게 두려움 없음을 보여 주었다.\n\n## 알타이어 단죄\n공방전이 끝난 뒤 신조의 세 교리를 하나씩 짚으며, 모두 어긴 [[altair|알타이어]]를 배신자로 단죄했다. 그러나 실제로 죽이지는 않았다. \"자네는 내가 보여 주려던 것을 본 것이고, 죽은 자의 잠에 빠지게 된 것\"이라고 밝히고, 그를 신입으로 강등해 구원의 기회를 주었다.\n\n## 배신자 처단\n누군가 [[robert-de-sable|로베르]]를 도왔다며 알타이어에게 배신자를 찾게 했다. 끌려온 [[masun|마순]]이 뉘우치기를 거부하자 직접 처형했다. 마순을 도운 사람에 대해서는 \"타락한 의지를 가진 자는 반드시 파괴되어야 한다\"며 [[jamal|자말]]을 지켜보겠다고 말한다.\n\n## 아홉 명의 표적\n알타이어에게 [[nine-targets|아홉 명의 이름]]이 적힌 목록을 주고, 그들을 죽여 평화의 씨앗을 심으라고 명령했다.\n\n## 궁금증을 경계함\n[[tamir|타미르]]가 자신을 잘 아는 듯 말했다는 보고에 \"자네의 큰 실패는 너무 많은 궁금증에서 비롯됐다\"고 답한다. 정보를 주지 않는 것은 알타이어가 같은 실수를 되풀이하지 않게 하려는 것이라고 말한다.\n\n## 낙원의 약속\n적들은 알 무알림이 암살자들에게 약을 먹이고 여자와 환락의 정원을 보상으로 유혹한다고 비난한다. 알 무알림은 사람들이 진실을 몰라야 한다고 말한다. 암살단이 평화만을 원한다는 것을 알면 더는 두려워하지 않을 것이고, 그러면 암살단이 그들에게 맞설 수 없기 때문이다.\n\n## 세 도시의 지도자\n[[king-richard|리차드 왕]]과 [[salahuddin|살라딘]]을 죽이면 군대가 흩어져 땅이 짓밟힐 것이라며, 대신 그들이 없는 동안 도시를 다스리는 [[abul-nuqoud|아불 누쿠드]], [[majd-addin|마아드 아딘]], [[william-of-montferrat|몽페라트의 윌리엄]]을 처단하라고 명령한다.\n\n## 질서와 권위\n표적들을 잇는 연대가 있다는 알타이어의 말에 \"진실이라고 들리는 것과 진실을 보는 것 사이에 차이가 있다\"고 답한다. 의문을 품는 것은 암살자의 본성이지만 생각을 멈추고 스승을 믿는 것도 의무라며, \"질서 없이는 진정한 평화도 없고, 질서는 권위가 있어야 한다\"고 말한다. 알타이어는 \"자꾸 돌려서 말씀하신다\"고 반발한다.\n\n## 기사단의 정체를 밝힘\n수수께끼만 준다며 맞서는 알타이어에게 표적들이 피의 맹세로 연결된 [[templars|기사단]]이라고 밝힌다. 진실을 숨긴 이유로는 알타이어가 스스로 베일을 걷어 내길 바랐고, 얻어 낸 정보가 주어진 정보보다 귀하며, 최근 행동이 믿음을 주지 못했다는 점을 든다.\n\n## 신뢰의 도약\n\"내가 너를 죽이지 않을 것을 어떻게 알았는가?\"라고 묻자 알타이어는 \"몰랐습니다. 신뢰의 도약을 했을 뿐입니다\"라고 답한다.\n\n## 에덴의 조각을 보여 줌\n기사단의 계획이 [[temple-treasure|에덴의 조각]]에 달려 있다며 알타이어에게 유물을 보여 주고 그 역사와 힘을 설명한다.\n\n## 진실과 환상\n\"진실이란 무엇이냐\"는 물음에 알타이어가 세상은 환상이고 신조는 현명해지라는 뜻이라고 답하자, 기사단은 그 환상을 이용해 지배하려 하기에 위협이라고 말한다. 기사단을 잘라도 다시 돋는 히드라에 비유하고, 남은 한 명이 죽으면 로베르 드 사블레가 마침내 상처를 입을 것이라고 한다.\n\n## 로베르에 대하여\n로베르가 꿈꾸는 '모든 사람이 하나가 된 세상'이라는 목표에 공감한다고 말한다. 다만 평화는 배우고 이해하고 수용해야 하는 것이며, 로베르는 그것을 강요해 자유 의지를 빼앗으려 한다고 한다. 알타이어에게 \"희생자들에게 증오를 품지 마라\"고 당부한다.\n\n## 열 번째 사람\n[[robert-de-sable|로베르]]는 죽기 전에 유물을 찾은 사람은 아홉이 아니라 열 명이었고, 그 열 번째가 알 무알림이라고 밝힌다. 그래서 알 무알림이 기사단을 그렇게 잘 알았으며, 그도 유물에 관심이 있지만 나눌 생각이 없을 뿐이라고 한다. 알타이어는 \"그는 암살단의 스승님이시다\"라고 반박한다. 리차드 왕에게는 \"그분도 잘못이 없는 것은 아닌 것 같다\"고 말한다.\n\n## 배신\n로베르의 일지를 본 [[malik|말릭]]에 따르면 알 무알림은 지금까지 암살자들을 이용했고, 성지를 그에게 넘겨준 꼴이 되었다. 그는 유물로 마시아프 사람들과 암살자들을 홀렸다. 알타이어에게 \"어느 것도 진실이 아니고, 모든 것은 허용된다는 증거를 찾았다\"며 템플 기사단원들을 죽여야 했던 이유를 밝힌다. 모든 기적과 신들이 유물이 만든 환상이었고, 자신은 피를 덜 흘리는 다른 환상을 주려 했다고 말한다.\n\n## 최후\n알타이어에게 쓰러진다. 유물을 파괴하라고 하면서도 \"넌 할 수 있다. 하지만 그러지 않겠지\"라는 말을 남긴다.\n\n## 알타이어의 기록 (어쌔신 크리드 II)\n알타이어의 역사 자료에 따르면, 알 무알림은 아버지 같은 존재였지만 가장 큰 적이 되었다. 감정적 결합이 암살단을 약하게 만든다고 믿었고, 예수가 실존 인물이며 군중 심리를 자극하는 데 뛰어났다고 말했다고 한다.\n\n## 1189년 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 마샤프 열쇠 기억에서 1189년 십자군이 마시아프에 들이닥쳤을 때 성 안에 있다가 배신자에게 인질로 붙잡힌다. 배신자는 자신의 주인이 유물에 대한 답을 원한다며 그를 다그쳤다. 알타이어에게 구출된 뒤 아직 싸움에서 이기지 못했다며 칼을 들라고 한다.\n\n## 죽음 뒤 (어쌔신 크리드: 레벨레이션)\n그를 쓰러뜨린 뒤 한 암살자가 주술사가 죽었느냐고 묻자 알타이어는 그는 주술사가 아니라 환영에 사로잡힌 평범한 사람이었다고 했다. 말년의 알타이어는 '큰 지혜는 큰 비탄이며, 지식이 늘어나면 슬픔도 늘어난다'는 그의 목소리를 떠올렸다.",
        sources: [...at(AC1_MB1, 1580, 1620, 2070, 2085, 2250, 2340), ...at(AC1_MB2A, 105, 240, 900, [930, 940], 952), ...at(AC1_MB3A, [184, 188], [3096, 3101], [3112, 3118]), ...at(AC1_MB4A, 213, 227, 240, 2911, [2927, 2942]), ...at(AC1_MB4B, [3087, 3095], [3149, 3164], [3214, 3220]), ...at(AC1_MB5A, 119, [2340, 2350], 2378, [2405, 2410], 2438), ...at(AC1_MB6A, [229, 248], 254), ...at(AC1_MB6B, [1320, 1371], [1539, 1545]), ...at(AC1_MB7, [71, 100], [343, 368], [466, 520], [763, 909], [1051, 1121]), ...at(AC2_P33, [440, 492], [1040, 1090]), ...at(ACR_P9, [906, 1426]), ...at(ACR_P11, [1460, 1976]), ...at(ACR_P20, [494, 660])]
      },
      {
        id: "malik", title: "말릭", category: "인물",
        aliases: ["말리크", "Malik"],
        summary: "알타이어와 함께 솔로몬 신전 작전에 나선 암살자. 동생 카다르를 잃었다.",
        body: "## 개요\n동생 [[kadar|카다르]]와 함께 [[altair|알타이어]]를 따라 솔로몬 신전 작전에 나섰다. 어쌔신 크리드 1편 영상의 한글 자막 표기 '말릭'을 따른다. '말리크'로 적기도 한다.\n\n## 솔로몬 신전\n- 무고한 노인을 죽인 알타이어에게 \"나는 주의를 끌지 않았을 것이고, 무고한 사람의 목숨도 빼앗지 않았을 것\"이라고 말한다.\n- \"우리의 목표는 보물을 되찾는 것이고, 필요할 때만 [[robert-de-sable|로베르]]를 상대해야 한다\"며 알타이어를 말린다.\n\n## 마시아프\n동생을 잃고 돌아와 \"바로 당신 때문\"이라며 알타이어를 탓한다. 그러면서도 [[temple-treasure|신전의 보물]]을 [[al-mualim|알 무알림]]에게 가져왔다.\n\n알 무알림에 따르면 말릭은 동생의 죽음을 알타이어의 목숨으로 갚는 것이 공평하다고 생각했다.\n\n## 예루살렘 지부\n[[jerusalem|예루살렘]] [[assassins|암살단]] 지부를 맡고 있다. 찾아온 알타이어에게 \"자네 자신을 돌아보라고 시킨 사소한 일\"이라며 냉랭하게 굴지만, [[talal|탈랄]]을 조사할 장소를 알려 준다. 알타이어가 탈랄을 처단하고 돌아오자 온 도시가 다 알게 됐다며 은밀함을 잊었냐고 꾸짖는다.\n\n## 다시 예루살렘에서\n[[majd-addin|마아드 아딘]] 조사를 돕는다. 알타이어가 도움을 요구하지 않고 요청하자 \"인상 깊군\"이라고 한다. 알타이어는 그를 '다이'(상위 직책)라고 부르고, 말릭은 알타이어를 '신참'이라 부른다. 처형될 형제단원의 구출은 자기 부하들에게 맡기고, 알타이어에게는 마아드 아딘이 그를 죽이지 못하게 막으라고 부탁했다. 일을 마친 알타이어에게는 \"더도 말고, 덜도 말고\" 해야 할 일을 했을 뿐이라고 말한다.\n\n## 화해\n알타이어가 \"자네는 나 때문에 팔을 잃었고, 카다르를 잃었다\"며 사과하자, 말릭은 그가 솔로몬 사원에 함께 갔던 자와는 다른 사람이라며 사과할 것이 없다고 답한다. 자신도 질투 때문에 부주의했다고 털어놓고 \"우리는 하나\"라고 말한다.\n\n## 아수프로 떠나는 알타이어를 말림\n스승의 허락 없이 움직이면 형제단을 위협한다며 [[masyaf|마시아프]]로 돌아가라고 하지만, 알타이어는 그에게 자신이 죽인 자들을 섬겼던 사람들을 살펴보라고 부탁한다.\n\n## 마시아프 탈환\n솔로몬 신전 아래 유적에서 로베르의 일지를 찾아 알 무알림의 배신을 알게 된다. 부하들을 이끌고 마시아프로 와서 알타이어를 돕고, 홀린 사람들의 주의를 돌려 요새를 점령한다. 알타이어를 '다이(상위 직책)'라고 부른다.\n\n## 알타이어의 기록 (어쌔신 크리드 II)\n알타이어의 역사 자료에 따르면, 알타이어가 에덴의 조각 연구에 매달리자 말릭은 아예 모두 그만두라고까지 했다.\n\n## 죽음 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 1228년 알타이어 기억에서 알타이어는 [[abbas|압바스]]가 말릭과 수많은 사람을 죽였다고 말한다.\n\n## 알 무알림의 죽음 뒤 (어쌔신 크리드: 레벨레이션)\n알타이어는 말릭에게 알 무알림의 죽음을 예루살렘에 알리라고 했다.",
        sources: [...at(AC1_MB1, 1055, 1200, 1675, 1695), ...at(AC1_MB2A, 178), ...at(AC1_MB3B, 845, 870, 2470), ...at(AC1_MB4C, 74, 87, 997, 1045, 1056, 1646), ...at(AC1_MB6A, [1620, 1684], [2341, 2393]), ...at(AC1_MB7, [328, 416]), ...at(AC2_P33, [370, 420]), ...at(ACR_P13, [1700, 1720]), ...at(ACR_P11, [1460, 1976])]
      },
      {
        id: "kadar", title: "카다르", category: "인물",
        aliases: ["카타르", "Kadar"],
        summary: "말릭의 동생. 솔로몬 신전 작전에서 목숨을 잃었다.",
        body: "## 개요\n형 [[malik|말릭]]과 함께 [[altair|알타이어]]의 솔로몬 신전 작전에 나섰다. 알타이어가 노인을 죽이자 \"완벽하군요\"라며 감탄했다. 어쌔신 크리드 1편 영상의 한글 자막에서는 '카타르'로 적었다.\n\n## 죽음\n작전에서 돌아오지 못했다. 말릭은 알타이어가 경고를 듣지 않아 동생이 죽었다고 말한다.\n\n## 말릭의 고백\n말릭은 알타이어를 그렇게 질투하지 않았다면 자신도 부주의하지 않았을 것이라며, 자기에게도 잘못이 있다고 말한다.",
        sources: [...at(AC1_MB1, 1035, [1665, 1675]), ...at(AC1_MB6A, [1661, 1667])]
      },
      {
        id: "robert-de-sable", title: "로베르 드 사블레", category: "인물",
        aliases: ["로베르", "로베르 드 사브레", "Robert de Sable"],
        summary: "템플 기사단을 이끈 기사. 아홉 명의 표적 중 마지막으로 처단되었다.",
        body: "## 개요\n[[templars|템플 기사단]]을 이끄는 기사다. 알타이어는 그를 '우리의 가장 강력한 적'이라 불렀다.\n\n## 솔로몬 신전\n덤벼든 [[altair|알타이어]]를 손쉽게 제압해 내던지고 \"성지는 너희 것이 아니다. 기회가 있을 때 당장 달아나라. 그렇지 않다면 죽음뿐이다\"라고 경고했다.\n\n## 마시아프 습격\n[[masyaf|마시아프]]를 공격하고, 인질을 앞세워 [[al-mualim|알 무알림]]에게 \"내게서 훔쳐 간 것\"을 내놓으라고 요구했다. 결국 함정에 군대가 무너져 물러났다.\n\n## 내부의 조력자\n알 무알림은 [[assassins|암살단]] 안의 누군가가 로베르를 도왔다고 말한다. 그 배신자는 [[masun|마순]]이었다.\n\n## 표적들의 중심\n알 무알림은 알타이어가 처단한 표적들이 모두 로베르의 대의에 충성을 맹세한 [[templars|기사단]]이라고 밝히며, \"이제 로베르 드 사블레의 진정한 영향력을 깨달았군\"이라고 말한다. 어쌔신 크리드 1편 영상의 한글 자막에서는 '로베르 드 사브레'로 적었다.\n\n## 유물에 잠식됨\n[[al-mualim|알 무알림]]에 따르면 로베르는 [[temple-treasure|에덴의 조각]]의 힘을 맛본 뒤 그 힘에 잠식되었다. 그는 우리처럼 평화를, 모든 사람이 하나가 된 세상을 꿈꾸지만, 그 평화를 강요해 자유 의지를 빼앗으려 한다.\n\n## 장례식의 대역\n[[majd-addin|마아드 아딘]]의 장례에 나타난 것은 로베르가 아니라 대역 [[maria|마리아]]였다. 그녀에 따르면 로베르는 사라센과 십자군이 힘을 합쳐 암살단에 맞서도록 간청하러 [[arsuf|아수프]]로 갔다.\n\n## 리차드 왕의 부관\n[[arsuf|아수프]]에서 [[king-richard|리차드 왕]]의 부관으로 나타난다. 알타이어가 배신을 고하자, 암살자들은 조작의 대가이며 알타이어는 요새를 지키려 할 뿐이라고 맞섰다. 리차드는 결투로 판단을 내리게 했다.\n\n## 최후\n결투에서 [[altair|알타이어]]에게 쓰러진다. 유물의 비밀을 아는 자는 아홉이 아니라 열이며, 열 번째가 [[al-mualim|알 무알림]]이라고 밝힌다. 알 무알림이 기사단을 그렇게 잘 알았던 것도, 유물에 관심이 있는 것도 그 때문이며, 둘의 유일한 차이는 알 무알림이 유물을 나눌 생각이 없다는 점이라고 말한다. \"네 위대한 적인 내가 네 안전장치였다. 다음엔 네 차례겠지\"라는 말을 남긴다.\n\n## 죽은 뒤 (알타이어의 역사 자료)\n알타이어는 역사 자료에 로베르 드 사블레는 죽었을지 모르지만 그의 조직은 건재하며, 이제 그림자 속으로 숨어 추적하기 어려워졌고 키프로스에는 이미 소문이 무성하다고 썼다.\n\n## 로베르의 일지\n[[malik|말릭]]은 솔로몬 신전 아래 유적에 다시 가 보니 로베르가 적어 둔 일지에 폭로가 가득했다며, 알 무알림이 지금까지 암살단을 이용했다는 것을 알게 되었다고 했다.",
        sources: [...at(AC1_MB1, 1210, 1275, 2020, 2200), ...at(AC1_MB2A, 240, 840), ...at(AC1_MB4B, [3104, 3112]), ...at(AC1_MB6A, [164, 213], [221, 248], [2000, 2058], [2276, 2290]), ...at(AC1_MB6B, [851, 902], [931, 949], [1300, 1398]), ...at(AC2_P33, [526, 576]), ...at(AC1_MB7, [328, 368], [373, 416])]
      },

      // ---------- 인물: 현대 ----------
      {
        id: "desmond", title: "데스몬드 마일즈", category: "인물",
        aliases: ["데스몬드", "Desmond Miles", "데스몬드 마일스", "실험체 17", "Subject 17"],
        summary: "앱스테르고에 끌려와 애니머스 실험을 받았던 바텐더. 알타이어의 후손. 2012년 12월 사원의 장치로 세상을 구하고 목숨을 잃었다.",
        body: "## 개요\n바텐더로 일하던 중 [[abstergo|앱스테르고]]에 끌려왔다. [[warren-vidic|비딕]]은 그가 암살자이며, 머릿속에 자신들이 원하는 정보가 있다고 말한다.\n\n## 애니머스\n협조하지 않으면 혼수 상태로 만들어 작업을 이어 간 뒤 죽게 두겠다는 협박에 [[animus|애니머스]]에 눕는다. 선조 [[altair|알타이어]]의 기억을 따라간다.\n\n## 과거\n- 30명 남짓한 [[assassins|암살단]] 공동체에서 자랐다. 그곳을 '농장'이라고 불렀다.\n- 부모를 감시자처럼 느껴 16살에 도망쳤다.\n- 10년 동안 다른 암살자와 접촉 없이 현금만 쓰며 살았지만, 운전면허 기록 때문에 앱스테르고에 발견됐다.\n\n## 구출 시도\n[[lucy-stillman|루시]]는 암살자들이 데스몬드를 구하러 올 것 같다며 \"아마 당신은 당신 생각보다 더 중요한 사람\"이라고 말한다. 데스몬드는 이때 처음으로 자신이 [[templars|기사단]]에게 잡혀 있다는 것을 알게 된다.\n\n## 마지막 기억\n[[lucy-stillman|루시]]는 그들이 데스몬드의 마지막 기억에 접근하는 순간이 시작일 뿐이라고 경고한다. 비딕과 대화한 누군가는 일이 끝나면 '그'를 처리하겠다는 듯 말한다.\n\n## 실패한 구출\n암살자들의 구출 시도가 진압되고, 비딕은 데스몬드를 위해 올 암살자는 남지 않았다고 말한다. 루시에 따르면 부모님은 도망친 것 같다.\n\n## 살아남음\n지도를 얻은 기사단은 데스몬드를 죽이려 했지만, 루시의 만류로 \"더 이상 필요 없다고 확신이 들 때까지\" 살려 두기로 한다.\n\n## 벽의 글씨\n방 곳곳에서 빛나는 글씨와 그림을 보게 된다. 업로더 설명 자막에 따르면 이는 조상의 기억이 현실에 섞이는 [[bleeding-effect|혼입 효과]] 때문이다.\n\n## 실험체 17\n어쌔신 크리드 1편 애니머스 튜토리얼이 시작될 때 애니머스 음성이 그를 'subject 17(실험체 17)'이라고 부른다. 화면 글자나 한글 자막으로는 나오지 않고 음성으로만 나온다.\n\n## 회사 메일 속 실험체 17\n[[alan-rikkin|리킨]]의 메일에서 데스몬드는 'Subject Seventeen(실험체 17)'으로 불린다. 리킨은 그가 '은퇴'할 경우를 대비해 다른 실험체를 구하겠다고 쓰고, 그가 자신도 모르게 다른 유물들의 위치를 알고 있으니 마지막 기억을 반드시 열어야 한다고 말한다.\n\n## 앱스테르고 탈출 (어쌔신 크리드 II)\n[[lucy-stillman|루시]]와 함께 앱스테르고를 탈출한다. 탈출 중 루시의 카드로 열리지 않는 문을 자기도 모르게 연다. 숨은 거처에서 [[shaun-hastings|션]]과 [[rebecca-crane|레베카]]를 만나고, 조상 [[ezio|에지오]]의 기억으로 암살자 훈련을 받기로 한다.\n\n## 혼입 효과\n방의 심볼과 키패드의 코드가 보이던 것은 알타이어 때와 같은 혼입 효과라고 루시가 설명한다. 조상의 기술까지 흘러들어 온다고 한다.\n\n## 마음의 변화\n어쌔신 크리드 II의 시작에서 데스몬드는 처음 끌려왔을 때는 맞서 싸우면 무슨 일을 당할지 두려웠지만, 이제는 싸우지 않으면 무슨 일이 일어날지가 더 두렵다고 말한다.\n\n## 에지오의 기술 (어쌔신 크리드 II)\n에지오의 기술을 남김없이 습득해, 창고 철골을 타고 올라 보안 시스템 센서를 켠다. 그 뒤 애니머스 밖에서 환영을 보고, 잠든 사이 알타이어가 되어 [[acre|아크레]]에서 마리아를 만나는 꿈을 꾼다.\n\n## 은신처 습격과 두 번째 재앙 (어쌔신 크리드 II)\n[[minerva|미네르바]]의 메시지를 본 직후 템플 기사단의 습격을 받고, 에지오에게서 익힌 기술로 경비병들을 쓰러뜨린다. 북쪽 별장으로 가는 화물차 안에서 두 번째 재앙의 가능성을 듣고, 다시 애니머스에 들어간다.\n\n## 몬테리지오니 (어쌔신 크리드: 브라더후드)\n은신처가 습격당한 뒤 루시 일행과 함께 이탈리아의 마지막 은신처인 아디토레 빌라로 피한다. 막힌 문 대신 벽을 타고 지하 통로로 들어가 [[sanctuary|성소]]에 이르며, 도중에 공격 직후의 에지오와 마을 사람들의 환영을 본다. 성소에 애니머스를 설치하고 다시 에지오의 기억으로 들어간다.\n\n## 콜로세움 아래의 신전 (어쌔신 크리드: 브라더후드)\n션이 풀어낸 암호 '72'로 신전 문을 열고 선악과를 집어 든다. 그의 DNA가 선악과와 교감해 선악과가 작동하고, 몸을 마음대로 움직일 수 없게 된 채 목소리의 뜻대로 루시를 찌른다. 그 뒤 쇼크 상태에 빠진다.\n\n## 애니머스 섬 (어쌔신 크리드: 레벨레이션)\n루시를 찌른 뒤 코마에 빠져 애니머스 속 섬에서 깨어난다. [[subject-16|실험체 16]]에게서 동기 결합을 찾아야 몸으로 돌아갈 수 있다는 말과 함께 루시의 죽음을 듣고 자책한다.\n\n## 후회와 첫 번째 문명의 DNA (어쌔신 크리드: 레벨레이션)\n애니머스 섬에서 실험체 16에게 부모님께 좀 더 인내심을 보이고 그분들의 말을 들었어야 했다고 후회를 털어놓는다. [[william-m|윌리엄]]에 따르면 그의 유전자에는 첫 번째 문명의 DNA가 아주 높게 포함되어 있으며 이는 천만 명에 한 명꼴이고, 이를 먼저 알아챈 템플 기사단이 그를 먼저 찾았다.\n\n## 깨어남 (어쌔신 크리드: 레벨레이션)\n에지오의 기억이 끝난 뒤 시간의 결합에서 먼저 온 자들 가운데 한 남자의 메시지를 듣는다. 그는 데스몬드에게 자신들이 공을 들였지만 잃어버린 곳으로 가야 하며, 머리가 아니라 손으로 자신의 말을 잡아야 길이 열린다고 했다. 코마에서 깨어난 데스몬드는 아버지 [[william-m|윌리엄]]이 '아들아?'라고 부르는 가운데 우리가 뭘 해야 할지 알았다고 말한다.\n\n## 데스몬드의 여행 (어쌔신 크리드: 레벨레이션)\n어쌔신 크리드: 레벨레이션에서 애니머스 데이터 조각을 모으면 열리는 기억으로, 애니머스의 핵심부에서 데스몬드가 자신의 어린 시절을 회상한다.\n\n### 의혹\n데스몬드는 '농장'이라 불리던 곳에서 태어났다. 검은 언덕의 작은 집들에 부모와 스무 쌍 남짓의 부부, 몇몇 아이들이 숨어 살던 공동체로, 발전기가 밤낮으로 돌아갔고 언제든 짐을 싸서 떠날 준비가 되어 있었다. 그는 암살자로 태어나 선택할 수 없었으며, 어릴 때부터 '넌 암살자다'라는 말과 함께 '아무것도 진실이 아니며, 모든 것이 허용된다'는 신조를 들었다. 아버지 [[william-m|윌리엄]]은 그들이 우리를 지켜보고 있으며 우리 모두가 죽을 때까지 멈추지 않을 것이라고 했다. 데스몬드는 한때 믿었지만 이해하지는 못했고, 언제부터인지 믿음을 잃고 암살자와 템플 기사단의 끝나지 않는 투쟁에 신경 쓰지 않게 되었다. 그는 군중 속에서 혼자였고 외로웠다며, 그들에게 말을 걸었다면 들어 주었을지도 모른다고 돌아본다.\n\n### 수련\n아이들은 해 뜨기 전 종소리에 일어나 의무적인 운동을 하고 개울에서 씻은 뒤 버터와 귀리, 사과 주스로 아침을 먹었다. 데스몬드는 열 살이 되기 전에 백만 마일은 걸었지만 언덕에서 보내는 날들을 좋아했다. 왜 싸우는지는 아무도 제대로 말해 주지 않았고, 아버지는 그들이 정치, 전쟁, 경제, 고도의 기술, 농업 어디에나 있으며 사람들이 잠들어 꿈을 꿀 때 [[abstergo|앱스테르고]]는 악몽을 만든다고 했다. 데스몬드가 앱스테르고라는 이름을 처음 본 것은 이부프로펜 병에서였고, 어머니는 웃으며 벗어날 수 없다고 했다. 부모는 그 이름을 두려워했지만 데스몬드에게 적은 얼굴 없는 진통제 약병일 뿐이었다. 그를 두렵게 한 것은 땀과 눈물, 찢어진 입술이 다반사였던 수련이었고, 그는 부모가 좀 더 마음을 열고 여러 가지를 보여 주었다면 더 잘 알 수 있었을 것이라고 말한다.\n\n### 탈출\n열여섯 살에 아무 계획 없이 농장을 걸어 나와, 어머니의 애원을 뒤로하고 달아났다. 언덕과 강을 따라 걷고 황무지를 헤맨 끝에 일리노이에서 온 소녀들의 차를 얻어 타고 오마하와 시카고를 거쳐 뉴욕으로 갔다.\n\n### 대도시\n뉴욕 브루클린에서 지하철을 타고 다니며 '배드 웨더'라는 바에서 바텐더로 일했다. 자신이 만든 '셜리 템플러'라는 음료를 팔며 과거와 가족, 세상의 종말까지 비웃었지만, 가족을 그리워할수록 스스로를 증오했다. 사람들에게는 부모가 숲 속에 사는 음모론 광신도라고 했다.\n\n### 후회\n9년이 지나 도시의 광채가 사라졌을 때 앱스테르고가 그를 찾아왔고, 비딕은 그가 암살자이며 고용주가 원하는 것이 그의 머릿속에 있다고 했다. 데스몬드는 가족의 가르침을 잊으려 인생의 반을 허비했지만, 이제 '나는 암살자다'라고 말한다.\n\n## 비딕의 후보\n레벨레이션의 '잃어버린 기록'에서 비딕은 실험체 16에게서 모은 에지오 아디토레의 데이터와 조상 계보가 일치하는 완벽한 후보로 데스몬드를 찾았으며, 그가 [[temple-treasure|에덴의 조각]]이 있는 곳을 알아내는 열쇠라고 한다.\n\n## 실험체 16의 말 (어쌔신 크리드: 레벨레이션)\n애니머스 데이터베이스의 실험체 16 카드는 데스몬드를 '17호'라 부르며, 데스몬드와 클레이는 아주 먼 친척이고 데스몬드는 여러 놀라운 혈통의 집합점이라고 한다.\n\n## 사원 (어쌔신 크리드 III)\n2012년 10월 31일 아버지 [[william-m|윌리엄]], 레베카, 션과 함께 [[grand-temple|사원]]에 도착해 [[temple-treasure|선악과]]로 문을 열고 들어간다. 빛으로 된 문 앞에서 [[juno|주노]]의 목소리를 듣고 혼입효과로 쓰러진 뒤 애니머스에서 깨어나, 찾아야 할 것은 열쇠이며 주노가 자신에게 말을 한다고 한다.\n\n## 사원에서 (어쌔신 크리드 III)\n사원에서 레베카와 션에게 그동안 도와준 것에 감사하다고 말한다. 대통령이나 앱스테르고에 알리자는 레베카에게, 앱스테르고는 이미 상황을 알고 대피소에서 종말을 기다리다 지배권을 쥐려 할지도 모른다고 한다. 아버지 [[william-m|윌리엄]]과는 여전히 사이가 좋지 않다.\n\n## 첫 번째 동력원 (어쌔신 크리드 III)\n2012년 11월 사원을 깨울 동력원을 찾아 맨해튼으로 갔다. 공사 중인 고층 건물에서 낙하산으로 펜트하우스 옥상에 내려 유물을 손에 넣었고, 막아선 [[daniel-cross|다니엘 크로스]]를 제압했다. 크로스는 데스몬드에게 누구인지는 아버지에게 물어보라고 했다.\n\n## 어머니와 아버지 (어쌔신 크리드 III)\n2012년 11월 말 아버지 [[william-m|윌리엄]]의 사과를 받아들였다. 평범한 일상이 좋았다고 했고, 어머니의 안부를 물었다. 윌리엄에 따르면 데스몬드의 어머니는 괜찮으며 이 일 때문에 따로 지내고 있다. 데스몬드가 사라졌을 때 윌리엄은 매일 밤 그를 찾았다고 했다.\n\n## 두 번째 동력원 (어쌔신 크리드 III)\n2012년 12월 한 도시의 경기장 VIP 라운지에서 앱스테르고 요원들과 다니엘 크로스를 피해 두 번째 동력원을 가져왔다. 레베카에게 루시를 찌를 때 주노에게 완전히 제어당했지만 어떤 면에서는 순순히 받아들인 것 같으며, 정확히는 주노가 아니라 어떤 프로그램에 가까웠고 루시를 막지 않으면 앱스테르고가 선악과를 차지하고 모두를 죽일 것이라는 걸 보여 주었다고 했다.\n\n## 아버지를 구하다 (어쌔신 크리드 III)\n2012년 12월 아버지가 앱스테르고에 붙잡히자, 다른 동력원을 찾자는 논의에도 불구하고 목숨을 걸고 이탈리아의 시설로 갔다. 다니엘 크로스와 워렌 비딕을 처치하고 아버지를 구했다. 사원에서 아버지에게 루시는 자신이 선택해서 죽였다고 털어놓았고, 일이 끝나면 집에 와 달라고 했다.\n\n## 최후 (어쌔신 크리드 III)\n2012년 12월 농장의 묘지에서 부적을 찾아 사원의 빛의 장벽을 열었다. 미네르바는 장치를 만지면 주노가 풀려나니 종말을 피하지 말고 살아남으라고 했고, 주노는 장치를 만지지 않으면 그가 살아남은 자들의 상징이 되었다가 신격화되고, 그의 기록이 사악하게 쓰여 종말이 다시 시작된다는 미래를 보여 주었다. 데스몬드는 주노가 아무리 무서운 계획을 세워도 우리가 막겠지만 미네르바의 대안은 가망이 없다며, 일행을 내보내고 장치에 손을 대 목숨을 잃었다. 세계 전역에 북극광 같은 것이 나타났고 재앙은 잦아들었으며, 풀려난 주노는 그가 할 일을 잘 해 주었다고 했다.\n\n## 샘플 17 (어쌔신 크리드 IV)\n앱스테르고 엔터테인먼트의 [[melanie-lemay|멜라니 르메이]]는 데스몬드를 아주 너그러운 기부자라고 부르며, 샘플 17 프로젝트가 그의 DNA에서 최고의 기억을 뽑아내 체험 상품을 만들고 있다고 했다.\n\n## 시신 회수\n[[abstergo|앱스테르고]] 샘플 회수 팀장 피셔는 2012년 12월 23일 그의 시신을 회수한 일을 보고했다. 사망 시각은 0시 7분쯤이었고 오른손에 뼈가 녹을 정도의 화상이 있었다. 피셔는 DNA 샘플과 백팩을 거두었으며, 그의 유산은 앞으로도 샘플 17로 제약 없이 쓰일 것이라고 했다.\n\n## 실험체 17의 메모\n2013년 [[abstergo|앱스테르고]]의 컴퓨터에 남아 있던 녹음 메모에서, 이탈리아에서 코마에 빠졌다가 [[animus|애니머스]]의 검은 방에서 깼을 때 [[subject-16|클레이]]를 봤으며 클레이가 사라지기 직전 자기 기억을 넘겨줬다고 했다. 초대 문명의 계산이 21세기 초엽의 데스몬드라는 후보를 찾아냈고, 그들이 남긴 메시지의 데스몬드가 바로 자신이라고 했다. 다른 메모에서는 14살 때쯤 [[william-m|아빠]]에게 몰래 다가가는 법을 배우던 일을 이야기했다.\n\n## 안티키테라 기계 장치\n템플 기사단이 운영하는 앱스테르고가 만든 기록이다. 2013년 [[abstergo|앱스테르고]]의 유물 기록에 따르면, 안티키테라 기계 장치는 초대 문명이 미래의 사건을 확률로 예측하던 '예언의 장치'의 일부다. 선구자들은 샘플 17번의 염색체를 제공한 데스몬드 마일즈를 찾아 연락하려고 내재된 사전 인지 능력과 함께 이 장치를 썼다고 적혀 있다.\n\n## 주노의 말\n2013년 한 목소리([[juno|주노]])는 데스몬드가 목숨을 던진 덕분에 후손들이 살아남았다고 했다.\n\n## 실험체 17 – 메모 1\n2013년 [[abstergo|앱스테르고]]가 실험체 17의 휴대폰에서 회수한 음성 녹음이다. 데스몬드는 [[william-m|아빠]]에게, 다들 뉴욕 퀸스의 아스토리아에 있는 모텔에 있다고 했다. [[rebecca-crane|레베카]]는 배터리가 떨어져 가고 [[shaun-hastings|션]]은 자기 방에서 뭘 하고 있다고 했다. 옛날 아빠가 시키던 훈련을 받는 기분이라고 하고, 지난 몇 주 동안 천 살, 아니 만 년쯤 산 것처럼 많은 걸 알아냈다고 했다. 훌륭한 사람들이 같은 전쟁과 실수를 되풀이하는 것은 지식과 역사가 유전자로 전해지지 않기 때문이라며 슬프다고 했다. 애니머스에서 [[subject-16|클레이 카츠마렉]]을 만났고, 클레이가 삭제되기 직전 자기에게 여러 가지를 넘겨주었다고 했다. 아빠가 클레이를 훈련시켰고 클레이가 아빠를 진짜로 우러러봤다며, 클레이가 보여 준 것들은 도저히 믿기 어렵다고 했다.\n\n## 납치 기록\n앱스테르고가 모은 자료에 따르면, 데스몬드는 2012년 9월 1일 새벽 뉴욕에서 납치되어 브루클린을 거쳐 같은 날 이탈리아 참피노의 격납고로 옮겨졌다. 9월 3일 의료 분석은 이전 실험 대상과 달리 심리적으로 안정되어 계속 진행해도 좋다고 했다. 친구들은 뉴욕 곳곳에 '이 남자를 본 적 있나요?' 실종자 포스터를 뿌렸다.",
        sources: [...at(AC1_MB1, 260, 280, 300, 2560, 2600, 2675), ...at(AC1_MB4C, [1729, 1734], 1749), ...at(AC1_MB5B, [2063, 2065], 2111), ...at(AC1_MB6B, [1574, 1661], [1704, 1737]), ...at(AC1_MB7, [1195, 1229], [1290, 1313], 1674), ...at(AC1_MB1, 506), ...at(AC1_MS, [4255, 4290], [4442, 4485]), ...at(AC2_P1, [273, 300], [704, 750], [837, 940], [1140, 1180]), ...at(AC2_P1, [315, 325]), ...at(AC2_P14, [225, 330], [495, 730]), ...at(AC2_P33, [0, 335]), ...at(ACB_P3, [0, 125], [270, 300], [1518, 1800]), ...at(ACB_P30, [0, 1725]), ...at(ACR_P1, [365, 590]), ...at(ACR_P16, [66, 212]), ...at(ACR_P21, [100, 445]), ...at(ACR_P23, [87, 1964]), ...at(ACR_P24, [23, 1922]), ...at(ACR_P29, [368, 400]), ...at(ACR_MS, [1465, 1500]), ...at(AC3_P1, [334, 720]), ...at(AC3_P4, [36, 455]), ...at(AC3_P15, [19, 668]), ...at(AC3_P19, [225, 430]), ...at(AC3_P23, [60, 795], [1027, 1090]), ...at(AC3_P27, [18, 815], [990, 1005], [1616, 1660]), ...at(AC3_P30, [17, 1102]), ...at(AC4_P2, [355, 375]), ...at(AC4_P8, [389, 470]), ...at(AC4_P15, [120, 340], [1080, 1290]), ...at(AC4_P15, [930, 948]), ...at(AC4_P23, [527, 550]), ...at(AC4_P28, [580, 800]), ...at(AC4_P28, [236, 300])]
      },
      {
        id: "warren-vidic", title: "워렌 비딕", category: "인물",
        aliases: ["비딕", "Vidic", "Warren Vidic"],
        summary: "앱스테르고에서 애니머스로 데스몬드를 실험하는 박사.",
        body: "## 개요\n[[desmond|데스몬드]]를 [[animus|애니머스]]에 눕혀 실험한다. 협조하지 않으면 혼수 상태로 만들어 작업을 이어 가고, 끝나면 죽게 두겠다고 협박했다.\n\n## 유전 기억 연구\n30년 동안 연구한 끝에, DNA가 세대를 이어 내려온 유전 정보뿐 아니라 선조의 기억까지 담은 기록 보관소라는 사실을 알아냈다고 말한다.\n\n## 루시와의 갈등\n데스몬드를 더 오래 애니머스에 두려 하다가 이를 말리는 [[lucy-stillman|루시]]와 다툰다.\n\n## '재교육'\n데스몬드의 선조들이 '거의' 옳았다고 말한다. 부패는 암과 같아 종양만 잘라 내서는 시간을 버는 정도에 그치며, 포괄적이고 체계적인 개입, 즉 대중의 '재교육'이 필요하다고 주장한다. 자신의 해결책은 비밀이라며 밝히지 않는다.\n\n## 루시를 구함\n애니머스가 완성된 뒤 무장한 경비들이 [[lucy-stillman|루시]]를 해치려 하자 그들을 물리쳤다. 루시는 그가 행복한 사람도, 좋은 사람도 아니지만 자신의 목숨을 구했다고 말한다.\n\n## 레일라 마리노\n루시가 [[leila-marino|레일라 마리노]]의 죽음을 묻자 \"그녀는 자살했다\", \"이제 그만 덮어라\"라고 답장했다.\n\n## '질서'\n세상은 난장판이고 천 년이 지나도 사회는 야만적이라며, 세계에 필요한 것은 질서라고 말한다. 방향을 갈망하는 인류에게 어떻게 살아야 하는지 말해 주면 모든 갈등이 끝날 것이라고 한다. 데스몬드에게는 \"그게 어디 있는지 보여 주기만 하면 된다\"고 말한다.\n\n## '선물'\n의학, 기계, 철학의 획기적인 도약이 [[abstergo|앱스테르고]]와 그 전신에게서 나왔다고 말한다. 그것들은 발명한 것이 아니라 발견한 것이며, '우리 이전에 온 존재들로부터의 선물'이라고 한다.\n\n## 기사단\n[[lucy-stillman|루시]]에 따르면 비딕은 [[templars|기사단]]을 위해 일한다. 암살자들이 데스몬드를 구하러 올 것 같다는 연락을 받은 듯 서둘러 세션을 끝낸다.\n\n## 누군가에게 보고함\n이름이 나오지 않은 누군가에게 \"거의 다 끝나 갑니다\"라고 보고한다. 상대가 그것을 되찾고 일이 끝나면 어떻게 되느냐고 묻자 \"그는 처리될 것\"이라고 답한다. 상대는 내일 아침까지 진행 보고서를 원한다고 한다.\n\n## 애니머스와 역사\n누구나 책을 쓰고 원하는 내용을 넣을 수 있다며 보고 읽는 모든 것을 믿지 말라고 한다. 애니머스는 오해의 여지가 없어 특별하다고 말한다.\n\n## 구출 시도 진압\n암살자들이 연구소를 공격하자 데스몬드가 불러들인 것으로 의심한다. 진압한 뒤, 지난 한 해 동안 [[assassins|암살단]] 거주지를 수색해 왔으니 데스몬드를 위해 올 암살자는 남아 있지 않다고 말한다.\n\n## 지도 획득\n애니머스로 유물의 지도를 보고 \"드디어 찾았다\"며 상대에게 보고한다. 데스몬드를 죽이려 했지만 루시의 만류로 미뤄진다. 상대는 데스몬드가 더 이상 필요 없다는 확신이 들면 그때 죽이라고 결정한다.\n\n## '프로젝트 책임자 #9'\n[[alan-rikkin|리킨]]의 '분석' 메일이 '프로젝트 책임자 #9' 받은 편지함에 와 있다. 비딕의 메일함을 보다가 열린 화면이다. 리킨은 그에게 미첼-헤지스 통신기 하나를 계속 갖고 있으라고 한다.\n\n## 압박\n리킨은 결과를 내지 못하면 실험체 17을 포기하겠다고 압박하고, 루시 문제도 그에게 책임지라고 한다.\n\n## 16호의 기록 (어쌔신 크리드 II)\n루시에 따르면 비딕 박사는 16호의 애니머스 기록 일부를 따로 표시해 두었고, [[vault|지하금고]]에 대해서도 알고 있었던 것 같다.\n\n## 은신처 습격 (어쌔신 크리드 II)\n경비병들을 이끌고 암살단의 은신처에 쳐들어와 데스몬드를 데려가려 한다. 루시에게 한 번 살려 줬는데 은혜를 이렇게 갚느냐고 하고, 함께 실험을 하던 건 루시였다고 쏘아붙인다. 데스몬드에게 경비병들이 모두 쓰러지자, 자네가 이겼지만 곧 자네도 끝날 거라고 말한다.\n\n## 요원 훈련 (어쌔신 크리드: 브라더후드)\n루시에 따르면 비딕은 애니머스 데이터로 앱스테르고 요원들을 훈련시키고 있으며, 이는 앱스테르고가 전면적인 공격을 준비하고 있다는 뜻이다.\n\n## 데스몬드를 붙잡다 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 '데스몬드의 여행'에서, 바텐더로 일하던 데스몬드를 찾아와 정보가 필요하다며 그가 암살자이고 고용주가 원하는 것이 그의 머릿속에 봉인되어 있다고 말한다.\n\n## 실험체 16 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 '잃어버린 기록'에서 [[subject-16|클레이 카츠마렉]]을 실험체 16이라 부르며 애니머스 세션을 강요한다. 선악과를 보면 즉시 알리라고 하고, [[ezio|에지오]] 아디토레에 대한 보고서를 가져오라고 한다. 대답하면 실험이 끝난 뒤에도 풀려날 수 없을 것이라며 클레이를 위협한다.\n\n## 데스몬드와 루시에 대한 계획\n'잃어버린 기록'에서 실험체 16의 데이터로 데스몬드 마일즈를 완벽한 후보로 찾았다고 하고, 루시에게 데스몬드를 빼내 암살자들에게 데려가 선악과로 인도받으면 가져오라고 지시한다.\n\n## 최후 (어쌔신 크리드 III)\n2012년 12월 [[william-m|윌리엄 마일즈]]를 붙잡고, 데스몬드에게 선악과를 주면 아버지를 무사히 돌려보내겠다는 영상을 보냈다. 앱스테르고 시설에 들어온 데스몬드에게 협조를 구하고자 초대했건만 폭력으로만 대응한다며 그를 죽이고 선악과를 가져오라고 명령했다. 크로스가 죽자 그는 자신에게 아들 같은 존재였다고 했고, 선악과와 루시처럼 데스몬드가 우리에게서 빼앗아 갔다며, 우리는 세상을 돕고 구원하려 했는데 너희는 우리가 악당이라는 잘못된 믿음에 사로잡혀 있다고 했다. 선악과를 넘기라고 하던 중 경비병들이 서로를 쏘아 쓰러졌고, 데스몬드에게 처치되었다. 윌리엄은 그가 애니머스의 선구자이지만 대신할 사람은 얼마든지 있다고 했다.\n\n## 현대의 언급 (어쌔신 크리드 III)\n윌리엄 마일즈는 비딕과 일시적으로라도 타협할 수 없느냐는 데스몬드의 물음에 서로의 안위를 지키는 데 연연하면 아무것도 얻지 못할 것이라고 했다. 비딕이 죽은 뒤 [[shaun-hastings|션]]은 그의 죽음과 에덴의 사과 때문에 앱스테르고가 눈 발사 날짜를 맞출 수 없었다고 썼다.\n\n## 클레이의 기록 (어쌔신 크리드: 레벨레이션)\n2008년 1월 바티칸 시의 앱스테르고 연구 시설 '애니머스 프로젝트'에 대한 첫 분기 브리핑을 썼다. 2010년 루시는 클레이에게, 자신이 실험체 15의 실험을 진행하는 동안 비딕은 경영진과 바쁘게 움직이고 있다고 썼고, 2012년에는 보안 기록을 지워서 비딕이 침입 흔적을 찾지 못할 것이라고 썼다.\n\n## 탈출 이후 (어쌔신 크리드 II)\n탈출하던 루시는 데스몬드에게 비딕과 템플 기사단은 문제의 일부분일 뿐이라고 했다. 루시는 실험체 16이 비딕이 자리를 비운 사이 시스템을 해킹했다고 보았다.\n\n## 몬테리지오니에서의 걱정 (어쌔신 크리드: 브라더후드)\n루시는 놈들이 밖에서 찾는 동안 지하에 갇혀 있는 게 싫다며 비딕은 포기하지 않을 거라고 걱정했다.\n\n## 대체 이니셔티브\n1981년 4월의 '실험체 제로' 음성 파일에서 아일린 보크는 비딕이 사티쉬를 자기 연구팀에 데려가려 하고, 전남편 칼에게 연락해 자기 애니머스에 넣어 먼저 유물을 찾으려 한다며 분노했다.\n\n## 앱스테르고 엔터테인먼트 직원 안내서 (어쌔신 크리드 IV)\n2013년 [[abstergo|앱스테르고]] 엔터테인먼트 직원 안내서의 연표 그림에는 비딕의 말이라며 \"We change the world. Every day, in a hundred different ways.\"(우리는 매일 백 가지 방법으로 세상을 바꾼다)라는 문구가 실려 있다. 안내서의 'DNA 메모리: 작동 방식'에는 누군가는 동물의 본능이라고도 하지만 워렌 비딕 박사가 이것을 유전자 메모리라고 이름 지었다고 적혀 있다.\n\n## 실험체 제로 – 음성 파일 1 (어쌔신 크리드 IV)\n앱스테르고의 2013년 8월 16일 기록에 따르면, 비딕은 2012년 12월 살해되었고 그의 집에서 160시간이 넘는 릴 테이프가 나왔다. 1980년부터 1981년까지 동료 아일린 보크를 본인 동의 없이 도청 장치로 녹음한 것이다. 아일린은 비딕이 싼값에 엄청난 약속을 하며 연구비를 열 배나 받는다고 불평했고, 그의 애니머스 기술이 필요하다고 했다.\n\n## 샘플 2 (어쌔신 크리드 IV)\n2013년 앱스테르고 엔터테인먼트 이사진의 이메일에서 [[olivier-garneau|올리비에 가노]]는 샘플 2가 80년대 초반 비딕이 앱스테르고 인더스트리의 젊은 기술자일 때 직접 수집한 것이라며, 회사가 비딕 박사의 DNA를 뒤지는 걸 곱게 보지 않을 거라고 했다. 샘플 2는 잔 다르크 재판에 참여한 인물로 알려졌다.",
        sources: [...at(AC1_MB1, 300, 335, 400, 420, 2370), ...at(AC1_MB2A, 15, 30, 45, 60), ...at(AC1_MB3B, 2535, [2740, 2745], 2970), ...at(AC1_MB3A, 35, 53, 68, 84, 110), ...at(AC1_MB4A, 36, [74, 82]), ...at(AC1_MB4C, 1697, 1756), ...at(AC1_MB5B, [2055, 2066]), ...at(AC1_MB6A, [61, 113]), ...at(AC1_MB6B, [1574, 1661]), ...at(AC1_MB7, [1141, 1229]), ...at(AC1_MS, [4442, 4485], [4184, 4290], [2835, 2875]), ...at(AC2_P14, [348, 370]), ...at(AC2_P33, [60, 230]), ...at(ACB_P14, [16, 45]), ...at(ACR_P24, [1600, 1660]), ...at(ACR_P28, [255, 1200]), ...at(ACR_P29, [360, 802]), ...at(AC3_P27, [44, 75], [542, 815], [902, 915]), ...at(AC3_P19, [17, 680]), ...at(AC3_P30, [85, 120]), ...at(ACR_P31, [255, 320]), ...at(ACR_P31, [320, 345]), ...at(ACR_P31, [355, 410]), ...at(AC2_P1, [540, 570], [574, 640], [659, 690], [704, 750], [802, 807]), ...at(AC2_P4, [8, 26], [412, 470], [503, 532], [540, 605]), ...at(ACB_P6, [6, 315]), ...at(AC4_P15, [414, 782]), ...at(AC4_P2, [270, 312]), ...at(AC4_P27, [587, 1092]), ...at(AC4_P15, [1800, 1830])]
      },
      {
        id: "lucy-stillman", title: "루시 스틸먼", category: "인물",
        aliases: ["루시", "스틸만", "Lucy Stillman"],
        summary: "앱스테르고에 잠입한 암살단원으로 데스몬드를 탈출시켰지만, 어쌔신 크리드: 레벨레이션의 '잃어버린 기록'에서 템플 기사단 편으로 돌아선 이중 첩자였음이 드러난다.",
        body: "## 개요\n[[warren-vidic|비딕]]과 함께 [[desmond|데스몬드]]의 [[animus|애니머스]] 실험을 지켜본다. 어쌔신 크리드 1편 영상의 한글 자막에서 비딕은 그녀를 '스틸만 양'이라고 부른다.\n\n## 데스몬드를 걱정함\n- 데스몬드를 너무 오래 애니머스에 두면 안 된다며 비딕을 말린다.\n- 무리하게 밀어붙이면 데스몬드가 무너질 것이라고 경고한다.\n- 데스몬드에게서 [[assassins|암살단]] 공동체에서 자란 과거를 듣는다.\n\n## 기한\n데스몬드에게 실험의 기한이 일주일이고 이제 6일 남았다고 털어놓는다. 무엇을 찾는지는 끝내 말하지 않지만, 애니머스의 번역 기능과 [[abstergo|앱스테르고]]에 대해서는 알려 준다.\n\n## 이메일\n루시의 받은 편지함에는 비딕에게 보낸 메일이 있다. 주차장에서 주운 비딕의 출입 키 펜을 돌려주며, 보안팀이 발견했다면 컴퓨터 접근 코드를 모두 바꾸느라 적어도 하루는 문을 닫았을 것이라고 주의를 준다. 메일 날짜는 9월 2~3일이다(연도는 나오지 않는다).\n\n## 앱스테르고에 오기까지\n- 박사 과정을 마칠 무렵, 대학은 그녀의 연구를 사이비 과학이라 부르며 받아 주지 않았다. 다른 대학과 회사에서도 마찬가지였다.\n- 돈도 시간도 떨어졌을 때 [[warren-vidic|비딕]]에게서 편지를 받았다. 학부 때부터 그녀의 경력을 지켜봤다는 내용이었다.\n- 앱스테르고에서 애니머스 프로젝트를 돕는 일을 제안받았다. 제품이 출시될 때까지 6개월에서 1년 정도 회사의 '손님'으로 지내야 한다는 조건이었다.\n- 애니머스가 완성되자 무장한 경비 세 명이 자는 그녀를 끌어냈다. 그중에는 함께 점심을 먹던 리처드도 있었다. 죽을 뻔했지만 비딕이 막아 주었다.\n- 애니머스를 직접 만들지는 않았지만 조립을 감독했다.\n\n## 레일라 마리노\n회사에 [[leila-marino|레일라 마리노]]의 죽음에 대해 물었지만 답을 얻지 못했다. 이메일에 \"그녀는 내 친구였다\"고 썼다.\n\n## 기사단에 대해 털어놓음\n데스몬드에게 그가 [[templars|기사단]]에게 잡혀 있고, 비딕과 자신도 그들을 위해 일한다고 알려 준다. 떠나면서 \"질문에 대한 답은 바로 당신 앞에 있어요. 어디를 봐야 할지 알아야 할 뿐이에요\"라고 남긴다.\n\n## 회사의 경계\n[[alan-rikkin|앨런 리킨]]은 비딕에게 루시가 또 들쑤시고 있으니 처리하라는 메일을 보냈다.\n\n## 데스몬드에게 털어놓음\n비딕이 자리를 비운 사이 데스몬드를 애니머스에서 꺼내, 그들이 데스몬드의 마지막 기억에 접근하면 모든 것을 바꾸려 할 것이라고 알려 준다. 비딕에게는 \"여기는 모두 '덴버'입니다\"라고 둘러댄다. 영어 음성에 따르면 '덴버'는 사고가 일어난 덴버 국제공항 지하 시설을 가리킨다.\n\n## 믿음을 가져요\n데스몬드의 부모가 살던 사막 공동체는 이미 비어 있었다며 부모님이 도망쳤을 것 같다고 말한다. 절망한 데스몬드에게 \"믿음을 가져요\"라고 한다. 업로더 자막에 따르면 이때 약지를 접어 암살단을 뜻하는 몸짓을 보인다.\n\n## 데스몬드를 살림\n상대가 데스몬드를 처리하려 하자, 그의 기억이 더 필요할 수 있다며 막는다. 업로더 설명 자막에 따르면, 어쌔신 크리드 1편 엔딩 뒤 이메일에서 비딕에게 [[bleeding-effect|혼입 효과]]를 설명한다.\n\n## 비밀 메일\n9월 6일 메일에서 루시는 이름 없는 상대와 'DIA 사건'에 대한 정보를 주고받는다. 위성이 '유물을 위한 [[eye-abstergo-satellite|저궤도 송신기]]'이며 성공하면 그들이 모든 것을 지배할 것이라고 알리고, 구조대를 보내 달라고 요청한다. 그 메일은 스팸처럼 위장되어 있었다.\n\n## 실험체 16 보고서\n9월 8일 비딕에게 실험체 16의 혼입 효과 보고서를 보내며, 실험체들을 더 조심히 다뤄야 하고 죽일 필요가 없다고 호소한다.\n\n## 탈출을 이끔 (어쌔신 크리드 II)\n피를 묻힌 채 데스몬드를 깨워 앱스테르고를 탈출한다. 감시 카메라에 예전 화면을 반복시켜 데스몬드의 밤 산책을 숨겨 왔다고 밝힌다. 숨은 거처의 [[shaun-hastings|션]], [[rebecca-crane|레베카]]와 7년 만에 다시 만난다. 앱스테르고에서 가져온 메모리 코어를 [[rebecca-crane|레베카]]에게 건넨다.\n\n## 암살단의 처지\n\"우린 이미 이 전쟁에서 밀리고 있어요\"라며, 데스몬드를 혼입 효과로 훈련해 암살자로 만들 계획을 밝힌다.\n\n## 16호에 대한 자책 (어쌔신 크리드 II)\n[[subject-16|16호]]를 애니머스에 무리하게 들어가게 한 게 자신이라고 털어놓는다. 데스몬드는 그녀의 잘못이 아니라고 위로한다. 이후 동료 팀을 잇달아 잃어 여덟 명이 사라졌다며 불안해한다.\n\n## 은신처를 떠나다 (어쌔신 크리드 II)\n비딕이 은신처를 습격하자 데스몬드와 함께 맞서고, 비딕에게 자신을 살려 준 건 실험을 계속하기 위해서였다고 말한다. 북쪽 별장으로 피하며, 템플 기사단보다 더 무서운 것이 있다고, 지구 자기장이 약해지면 지구 전체가 불안해질 수 있다고 걱정한다.\n\n## 몬테리지오니 (어쌔신 크리드: 브라더후드)\nP.O.E.가 [[temple-treasure|에덴의 조각]]이라고 설명하고, [[minerva|미네르바]]가 말한 신전을 찾으려면 [[ezio|에지오]]의 선악과가 필요하다고 한다. 실험체 15가 임신 중이라 태아의 아버지와 어머니 양쪽 메모리가 경쟁하는 패턴을 보였다고 설명한다. 데스몬드와 함께 지하 통로로 [[sanctuary|성소]]에 들어가고, 환영을 본 데스몬드에게 현재에 집중하라고 한다.\n\n## 9월 17일 주간 일정 이메일 (어쌔신 크리드: 브라더후드)\n2012년 9월 17일 데스몬드에게 '주간 일정' 이메일을 보낸다. 요일마다 애니머스 세션은 전원, 청소와 장보기, 주간 보초 교대를 나누어 적었고, 금요일에는 션이 아침 회식을 준비한다고 적었다.\n\n## 은신처의 이메일 (어쌔신 크리드: 브라더후드)\n데스몬드가 자다가 소리를 지른다는 레베카의 메일에, 자신도 들었지만 목표가 곧 다가오는 이상 어떻게 할 방법이 없고 끔찍하다는 것도 알지만 어쩔 수 없는 일이라고 답한다. 미니 냉장고의 요구르트 2개가 사라지자 메일을 보내고, 다음 주 청소를 모두 션에게 맡긴다.\n\n## 앱스테르고 네트워크\n앱스테르고의 예전 비밀번호 중 아직 먹히는 것이 있어 데이터를 입수하지만, 네트워크 깊이 들어가지는 못한다고 한다.\n\n## 지쳐 가는 루시\n밤에 은신처 밖에서 데스몬드에게 바깥세상과 완전히 단절된 느낌이라며, 에덴의 조각을 찾아 헤매느라 인생의 거의 10년이 날아갔다고 털어놓는다. 데스몬드가 자신을 이곳으로 데려와 세상을 보는 법을 가르쳐 준 루시라면 절대 포기하지 않을 거라고 격려하자, 자신이 그를 제법 잘 훈련시킨 것 같다며 웃는다. 앱스테르고에서 논리회로를 보내 레베카가 애니머스 복제품을 만들 수 있게 했다.\n\n## 윌리엄 M.의 이메일 (어쌔신 크리드: 브라더후드)\n'[[william-m|윌리엄 M.]]'이라는 인물이 루시에게 데스몬드를 계속 지켜보고 문제가 될 만한 것을 보면 보고하라고 한다. 루시가 두고 간 테이프를 분석한 그는 데스몬드의 진행 상황이 좋다면서도, 두 사람이 친해졌으니 정 때문에 목표가 위태로워지지 않게 조심하라고 한다. 루시는 가족이 그립다는 레베카에게 그렇기 때문에 그녀가 선택된 것이라고 다독인다.\n\n## 신전에서 (어쌔신 크리드: 브라더후드)\n2012년 10월 10일, 템플 기사단 위성 발사까지 72일이 남았다고 짚는다. [[colosseum|콜로세움]] 아래 신전에서 선악과를 작동시킨 데스몬드가 목소리의 뜻대로 움직여 숨겨진 칼로 루시를 찌른다.\n\n## 죽음 이후 (어쌔신 크리드: 레벨레이션)\n애니머스 속 섬에서 실험체 16은 데스몬드에게 서두르면 루시의 장례식에 시간을 맞출 수 있을 거라고 말한다.\n\n## 장례\n어쌔신 크리드: 레벨레이션에서 션은 레베카에게 루시의 장례가 이미 치러져 [[rome|로마]] 외곽의 작은 묘지에 묻혔다고 전한다.\n\n## 데스몬드에 대한 마음\n어쌔신 크리드: 레벨레이션에서 션은 루시가 데스몬드를 좋아했다고 자신에게 말했다고 전한다. [[william-m|윌리엄]]은 루시와 데스몬드가 어렸을 때 각각 훈련시켰다고 한다.\n\n## 앱스테르고 잠입 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 '잃어버린 기록'에서 [[william-m|윌리엄]]에 따르면, 루시는 앱스테르고에 잠입하도록 훈련받아 17살 때부터 암살단 외부에서 자랐고 기록도 모두 삭제되었다. 2011년 실험체로 잠입한 클레이 카츠마렉을 밤에 애니머스에 접속하게 하고, 충분한 정보가 모이면 빼내기로 되어 있었다. 비딕은 그녀를 '스틸만 양'이라 부르며 클레이를 다시 애니머스에 넣으라고 한다.\n\n## 비딕의 지시 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 '잃어버린 기록'에서 클레이 카츠마렉이 엿들은 비딕의 말에 따르면, 루시의 암살자 신분은 속임수였다. 비딕은 데스몬드의 애니머스 실험이 순조롭지 않으면 루시가 그를 앱스테르고에서 빼내 암살자들에게 데려가 비밀을 털어놓게 하고, 데스몬드가 선악과로 인도하면 그것을 가져오라고 지시한다. 그는 루시가 템플 기사단의 명령에 잘 따라 주었으며 그 충성을 잊지 않겠다고 한다.\n\n## 클레이에게 쓴 편지들 (어쌔신 크리드: 레벨레이션)\n2010년 7월 루시는 클레이에게 실험체 15의 실험을 진행하고 있다며 그가 들어오면 꼭 보호해 주겠다고 썼다. 2012년 7월에는 [[william-m|윌리엄]]이 우리를 이용하고 있으며 앱스테르고는 사람들을 돕고자 한다고 쓰고, 클레이의 침입 기록을 지웠지만 그를 떠나게 할 수는 없다고 했다.\n\n## 이중 첩자 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 '잃어버린 기록'에 따르면 루시는 암살단의 잠입 요원이었지만 템플 기사단 편으로 돌아섰다. 클레이 카츠마렉이 엿들은 비딕의 말에서 루시의 암살자 신분은 속임수일 뿐이며, 그녀는 데스몬드를 앱스테르고에서 빼내 암살자들에게 데려간 뒤 선악과로 인도받으면 그것을 템플 기사단에 가져올 계획이었다. 비딕은 그녀가 템플 기사단의 명령을 잘 따랐고 그 충성을 잊지 않겠다고 한다. 2012년 7월 클레이에게 쓴 편지에서도 루시는 [[william-m|윌리엄]]이 우리를 이용한다며 앱스테르고 편에 서고, 클레이가 떠나지 못하게 한다. 클레이는 이 사실을 알고 '함정이야'라고 한다.\n\n## 루시에 대한 이야기 (어쌔신 크리드 III)\n2012년 사원에서 데스몬드는 레베카에게, 루시를 죽였을 때 [[juno|주노]]에게 완전히 제어당했지만 어떤 면에서는 그녀를 순순히 받아들인 것 같다며, 그것이 루시를 막지 않으면 앱스테르고가 선악과를 차지하고 우리를 전부 죽일 것이라는 걸 보여 주었다고 했다. 루시처럼 스파이였다는 크로스에 대해 레베카는 루시는 선택을 했지만 크로스는 달랐다고 했다. 데스몬드는 자신이 루시를 죽였으며 강한 힘이 만류했지만 자신이 선택한 일이라고 했다. 비딕은 선악과도 루시도 데스몬드가 우리에게서 빼앗아 갔다고 했다.\n\n## 데스몬드의 후회 (어쌔신 크리드: 레벨레이션)\n애니머스 섬에서 데스몬드는 루시도 자신이 뭔가 했다면 달라졌을지 모르겠다고 했다.\n\n## 애니머스 개조\n비딕에 따르면 루시는 애니머스를 개조해 데스몬드가 더 오래 머물 수 있게 했다.\n\n## 그 밖의 이야기 (어쌔신 크리드: 브라더후드)\n클러스터 화면에서 나온 데스몬드에게 네트워크에서 이탈했었다며 어디 있었느냐고 물었고, 클러스터를 모두 푼 뒤에는 '기적은 실행의 힘이다'라는 게 무슨 뜻이냐고 물었다.",
        sources: [...at(AC1_MB1, 180, 210, 2370, 2480, 2560), ...at(AC1_MB2B, 2175, 2205, 2240, 2340, 2385), ...at(AC1_MB3B, 2580, 2600, 2640, 2655, 2685, 2700, 2740, 2925), ...at(AC1_MB4C, [1748, 1756], [1826, 1829], 2351), ...at(AC1_MB5B, 2098, [2111, 2116], 2202, 2220), ...at(AC1_MB6B, [1704, 1750]), ...at(AC1_MB7, [1199, 1215], 1674), ...at(AC1_MS, [3335, 3465], [5010, 5020]), ...at(AC2_P1, [377, 411], [608, 640], [953, 998], [837, 940]), ...at(AC2_P14, [51, 112], [320, 430], [800, 865]), ...at(AC2_P33, [0, 335]), ...at(ACB_P3, [0, 60], [270, 300]), ...at(ACB_P6, [155, 210]), ...at(ACB_P11, [100, 155]), ...at(ACB_P14, [45, 62]), ...at(ACB_P20, [25, 200]), ...at(ACB_P23, [300, 400]), ...at(ACB_P30, [480, 1725]), ...at(ACR_P1, [540, 590]), ...at(ACR_P3, [136, 147]), ...at(ACR_P6, [98, 140]), ...at(ACR_P28, [30, 700]), ...at(ACR_P29, [700, 802]), ...at(ACR_P31, [320, 410]), ...at(ACR_P29, [700, 802]), ...at(AC3_P19, [17, 680]), ...at(AC3_P23, [23, 1294]), ...at(AC3_P27, [18, 815]), ...at(AC3_P27, [870, 2340]), ...at(ACR_P16, [21, 212]), ...at(AC1_MB4A, [7, 36], [52, 62], [74, 86]), ...at(ACB_P4, [1961, 2345]), ...at(ACB_P33, [1498, 2098])]
      },

      // ---------- 장소·물건 ----------
      {
        id: "masyaf", title: "마시아프", category: "장소",
        aliases: ["Masyaf", "마샤프"],
        summary: "암살단의 본거지. 산 위의 요새와 그 아래 마을로 이루어져 있다.",
        body: "## 개요\n[[assassins|암살단]]의 본거지다. 요새 탑의 도서관에서 [[al-mualim|알 무알림]]이 암살단을 이끈다. 요새 안에서는 무기 사용이 제한된다. 요새 안뜰에서는 [[rauf|라우프]]가 훈련생들에게 검술을 가르친다.\n\n## 공방전\n[[robert-de-sable|로베르]]의 [[templars|템플 기사단]] 군이 마을을 습격했다. 암살단은 함정으로 적을 물리쳤다. 이때 [[masun|마순]]이 문을 열어 기사단을 들여보냈다.\n\n## 공방전 이후\n마을 사람들은 습격으로 많은 것을 잃었다. 마순은 마을에서 알 무알림을 '마시아프의 미친 사람'이라 부르며 반란을 선동했다.\n\n## 홀린 마시아프\n알 무알림이 유물로 마을 주민들과 암살자들을 홀렸다. 그들은 \"스승님께서 보여 주시는 것만이 존재한다\"며 [[altair|알타이어]]를 공격했다. [[malik|말릭]]의 부하들이 요새를 점령하고, 알타이어는 요새 정원에서 알 무알림과 맞섰다.\n\n## 1511년 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 한국어 자막에서는 '마샤프'로 나온다. [[ezio|에지오]]에 따르면 1511년에는 암살자들의 고향이 아니게 된 지 거의 300년이 지났다. 요새 성벽 아래에는 알타이어의 도서관이 숨겨져 있다고 전해지며, 템플 기사단은 요새를 점령하고 일꾼들을 시켜 지하의 거대한 문을 부수려 했다. 문에는 열쇠 구멍들이 있고, 템플 기사단은 그중 열쇠 하나를 오스만 술탄의 궁전 아래에서 찾았다.\n\n## 알타이어의 도서관\n1512년 에지오는 다섯 마샤프 열쇠로 도서관 문을 연다. 에지오에 따르면 알타이어는 성에 의지하는 것이 오만의 상징이자 적들의 이정표라고 보았다. [[darim|다림]]에 따르면 이곳은 도서관이 아니라 피난처였고, 알타이어의 책들은 폴로와 알렉산드리아로 보내졌다. 안에는 의자에 앉은 채 숨진 알타이어와 선악과가 있었다.",
        sources: [...at(AC1_MB1, 1360, 1560, 1710, 2120), ...at(AC1_MB2A, 405, 540, 750, 1080), ...at(AC1_MB7, [71, 100], [278, 286], [389, 400]), ...at(ACR_P2, [53, 1000]), ...at(ACR_P20, [84, 720])]
      },
      {
        id: "temple-treasure", title: "에덴의 조각", category: "물건",
        aliases: ["신전의 보물", "보물", "유물", "솔로몬 신전의 보물", "Piece of Eden"],
        summary: "기사단이 솔로몬 신전 아래에서 찾아낸 유물. 바라보는 자의 마음과 정신을 지배한다.",
        body: "## 개요\n[[al-mualim|알 무알림]]은 [[templars|템플 기사단]]가 솔로몬 신전 아래에서 무언가를 찾았다고 보고 [[altair|알타이어]]에게 회수를 맡겼다. 처음에는 정체가 밝혀지지 않았지만, 어쌔신 크리드 1편 Memory Block 5에서 알 무알림이 '기사단의 유물인 에덴의 조각'이라고 밝힌다.\n\n## 행방\n- 알타이어는 회수에 실패했다.\n- [[malik|말릭]]이 이를 가지고 [[masyaf|마시아프]]로 돌아와 알 무알림에게 건넸다.\n- [[robert-de-sable|로베르]]는 이것을 되찾으려고 마시아프를 습격했다.\n\n## 알 무알림의 대답\n알타이어가 솔로몬 사원에서 말릭이 되찾아 온 유물이 무엇이며 로베르가 왜 그토록 되찾으려 했는지 묻는다. 알 무알림은 때가 되면 기사단의 임무가 드러났듯 유물의 본질도 드러날 것이라며, 지금은 그것이 기사단이 아니라 우리 손에 있다는 데 안심하라고 답한다. 어쌔신 크리드 1편 영상의 한글 자막은 '유물'이라고 부른다.\n\n## 정체\n[[al-mualim|알 무알림]]은 이것을 '기사단의 유물인 에덴의 조각'이라 부르며 \"유혹이다\"라고 말한다. 알타이어의 눈에는 평범한 은 덩어리처럼 보인다.\n\n## 알 무알림이 말한 역사\n- [[adam|아담]]과 [[eve|이브]]를 내쫓았다.\n- 막대기를 뱀으로 바꾸고, 홍해를 가르고 닫았다.\n- 에리스가 트로이 전쟁에 사용했다.\n- 가난한 농부가 이것으로 물을 와인으로 바꿨다.\n\n## 힘\n이것을 든 자는 바라보는 자의 마음과 정신을 지배한다. 사람들은 이를 '맛본 자'라고 말한다.\n\n## 기사단의 계획\n[[templars|기사단]]의 계획은 이 유물에 달려 있었다. [[garnier|가니에르]]의 사람들은 약초로 유물의 효과를 흉내 낸 실험이었고, 도시의 지배자들은 시민을 '완벽한 시민, 완벽한 군인'으로 만들려 했다. 알 무알림은 기사단이 유물을 다시 노리지 못하게 잠가 두었다고 말한다.\n\n## 현대의 행방 (영어 음성 기준)\n[[lucy-stillman|루시]]에 따르면 마시아프의 유물은 그들이 가지고 있었지만 덴버의 지하 시설에서 일어난 '사고'로 파괴되었다. 유물은 하나가 아니며, 그들은 [[desmond|데스몬드]]의 조상이 다른 유물들의 위치를 보여 주기를 바란다. 루시는 그들이 이 '기사단 유물'로 우리가 사는 방식, 생각하는 방식, 존재하는 방식을 모두 바꾸려 한다고 말한다.\n\n## 알 무알림의 관심\n로베르에 따르면 알 무알림도 유물에 관심이 있고, 다만 그것을 나눌 생각이 없을 뿐이다.\n\n## 환상의 힘\n[[al-mualim|알 무알림]]은 홍해가 갈라진 것도, 물이 와인으로 변한 것도, 트로이 전쟁도 모두 유물이 만든 환상이었다고 말한다. 그는 유물로 마시아프 사람들을 홀리고, 알타이어와 싸울 때 환영을 만들어 냈다.\n\n## 지도\n알 무알림이 죽은 뒤 알타이어가 유물을 들자 빛나는 지구 모양의 지도가 떠올랐다. 현대의 [[warren-vidic|비딕]]은 이 지도를 보고, 유물이 적어도 여섯 개이며 그중 적어도 두 개는 지금은 없는 대륙에 있다고 보고한다.\n\n## 회사 메일 속 유물 (이메일 원문)\n- [[alan-rikkin|리킨]]의 '분석' 메일은 데스몬드가 찾는 유물을 '에덴의 조각(3번)'이라 부르고, '2번'은 DIA 위성 사고로 잃었다고 쓴다.\n- 같은 메일에 필라델피아 프로젝트의 유물, [[tunguska|퉁구스카 사건]]의 유물, 성배, 미첼-헤지스 통신기도 나온다. 성배를 뺀 그리스도와 관련된 다른 유물들은 '에덴의 조각에서 나온 문학적 장치'라고 한다.\n- 발신자 불명의 메일 'I KNOW'는 '금속 공'이 열리자 사람들이 서로를 죽였다고 쓴다.\n\n## 에덴의 조각 34 (어쌔신 크리드 II)\n다섯 번째 문양 퍼즐에서 'ID: 에덴의 조각 34 - 지팡이'가 나온다. 역사 속 인물들이 지닌 물건이 에덴의 조각이라는 암시다.\n\n## 에덴의 조각 66과 25 (어쌔신 크리드 II)\n일곱 번째 문양에서는 'ID: 에덴의 조각 66 - 수의'가, 여덟 번째 문양에서는 잔 다르크 그림에서 '에덴의 조각 25'가 나온다. 여덟 번째 문양은 지팡이 없는 황제가 힘을 잃었다고 말한다.\n\n## 에덴의 조각 4 (어쌔신 크리드 II)\n열한 번째 문양에서 [[nikola-tesla|니콜라 테슬라]] 사진 속에 '에덴의 조각 4'가 나온다. 크로아티아에서 찾아냈고, 그들은 그의 연구실에서 찾게 될 거라는 말이 함께 나온다.\n\n## PE4, 에덴의 조각 4 (어쌔신 크리드 II)\n열두 번째 문양의 에디슨 편지에 따르면 니콜라 테슬라가 PE4로 전 세계 정보망을 만들려 했다. 헨리 포드의 편지에는 PE4를 유럽으로 보냈고, 그것을 가진 자가 점령을 시작하면 전쟁이 일어날 거라고 적혀 있다. PE는 에덴의 조각(Piece of Eden)을 줄여 쓴 말로, PE4는 에덴의 조각 4를 가리킨다.\n\n## 퉁구스카 (어쌔신 크리드 II)\n열여섯 번째 문양의 편지에 따르면, 그들은 황제에게서 어떤 물건을 탈취해 퉁구스카에서 사용법을 알아내려 했다. 편지는 니콜라에게 때가 되면 그가 발명한 전기로 그 물건을 없애 달라고 부탁한다. 여덟 번째 문양에서도 라스푸틴이 퉁구스카에 그것을 가져갔다는 문장이 나온다.\n\n## 선악과 (어쌔신 크리드 II)\n1488년 [[venice|베네치아]]에서 [[rodrigo-borgia|로드리고 보르지아]]에게서 빼앗은 물건이다. 역사 자료에서는 에덴의 조각이라 부르고, 로드리고는 '선악과'라고 불렀다. 악한 자들에게 넘어가서는 안 되며, 신념이 강하지 않은 이들을 미치게 만들 수도 있다고 한다. [[machiavelli|마키아벨리]]는 이것을 [[forli|포를리 요새]]로 가져가 지키라고 한다.\n\n## 빼앗긴 선악과\n1488년 포를리에서 체코 [[orsi|오르시]]가 선악과를 빼앗아 달아나고, [[ezio|에지오]]가 그를 처단한 직후 검은 옷의 인물([[savonarola|사보나롤라]]로 보인다)이 가져간다.\n\n## 교황의 지팡이 (어쌔신 크리드 II)\n역사 자료는 [[vault|지하금고]]를 열려면 두 개의 열쇠, 곧 두 개의 에덴의 조각이 필요하다고 했다. 하나는 선악과, 다른 하나는 교황의 지팡이였다. 에지오는 로드리고에게서 지팡이를 빼앗아 선악과와 함께 써서 바티칸 아래의 지하금고를 연다.\n\n## 알타이어의 선악과\n알타이어는 선악과의 기능을 지배와 조종이라 적었고, 그 속에서 불기둥과 무너진 철탑 같은 미래의 환영을 보았다. 파괴하려 했지만 부서지지 않아 섬의 숨겨진 금고에 봉인하기로 했다.\n\n## 마리오에게 맡겨진 선악과 (어쌔신 크리드: 브라더후드)\n1499년 12월 바티칸을 빠져나온 에지오는 [[rome|로마]]의 지붕 위에서 선악과를 [[mario-auditore|마리오]]에게 건넨다.\n\n## 빼앗긴 선악과 (어쌔신 크리드: 브라더후드)\n[[monteriggioni|몬테리지오니]] 습격 때 마리오가 보관하던 선악과를 [[cesare-borgia|체자레 보르지아]]가 손에 넣는다.\n\n## P.O.E. (어쌔신 크리드: 브라더후드)\n루시는 P.O.E.가 에덴의 조각을 말한다고 설명하고, [[minerva|미네르바]]가 에지오의 선악과를 만졌을 때 그것을 조금 바꾸어 놓았다고 한다. [[rebecca-crane|레베카]]에 따르면 에지오는 1507년쯤 그것을 숨겼다.\n\n## 체자레와 로드리고의 손에서 (어쌔신 크리드: 브라더후드)\n[[leonardo|레오나르도]]에 따르면 체자레는 선악과를 레오나르도에게 맡겨 작동법을 연구하게 했지만, 로드리고가 그것을 빼앗아 가 지금은 어디 있는지 모른다.\n\n## 되찾은 선악과 (어쌔신 크리드: 브라더후드)\n로드리고가 숨겨 둔 선악과를 [[lucrezia-borgia|루크레치아]]가 체자레에게 알려 주지만, 에지오가 산 피에트로 안뜰에서 먼저 찾아낸다. 에지오가 선악과를 들어 올리자 체자레의 경비병들이 서로를 죽인다.\n\n## 숨겨진 선악과 (어쌔신 크리드: 브라더후드)\n에지오는 선악과로 [[viana|비아나]]에 있는 체자레를 찾아낸다. 체자레가 죽은 뒤 에지오는 선악과를 빛나는 고대 통로 안에 두고 나오고, 통로는 닫힌다.\n\n## 신전의 선악과 (어쌔신 크리드: 브라더후드)\n2012년 데스몬드 일행은 [[colosseum|콜로세움]] 아래 신전에서 에지오가 숨긴 선악과를 찾는다. 데스몬드가 집어 들자 그의 DNA와 교감해 작동하고, 여러 문양을 띄운 뒤 데스몬드의 몸을 움직이게 한다.\n\n## 사원의 문 (어쌔신 크리드 III)\n2012년 10월 31일 데스몬드가 동굴 속 [[grand-temple|사원]]의 벽 앞에서 선악과를 꺼내 들자 빛나는 무늬가 퍼지며 문이 열린다. 안쪽 문도 선악과로 연다.\n\n## 헤이덤의 부적 (어쌔신 크리드 III)\n[[shaun-hastings|션]]은 2012년 11월 1일 메일에서 [[haytham-kenway|헤이덤]]의 부적이 기술적으로는 에덴의 조각이 맞지만 열쇠와 같은 역할을 하는 것이라며, 엄청난 힘을 가진 위험한 물건을 생각했는데 그렇지 않아 실망했다고 한다. 다만 부적이 중요한 물건이라 뭔가 쓸모가 있을 것 같다고 했다.\n\n## 앱스테르고의 연구 (1985년)\n[[abstergo|앱스테르고]] 문서에 따르면 연구가 훨씬 빨리 진척되어, 강도는 훨씬 약하지만 네트워크를 통해 P.O.E.(에덴의 조각)의 기능을 모방할 수 있는 동작 시제품이 벌써 완성되었다.",
        sources: [...at(AC1_MB1, 1080, 1620, 1695, 2020), ...at(AC1_MB4B, [3177, 3192]), ...at(AC1_MB5A, [119, 170], [187, 193], [2419, 2422]), ...at(AC1_MB5B, 2116, 2132, 2160, 2180, 2210), ...at(AC1_MB6B, [1383, 1388]), ...at(AC1_MB7, [824, 857], 1130, [1160, 1196]), ...at(AC1_MS, [4442, 4485], 2795), ...at(AC2_P8, [1065, 1075]), ...at(AC2_P11, [255, 270], [893, 953]), ...at(AC2_P13, [1325, 1345]), ...at(AC2_P15, [1430, 1450], [1565, 1600]), ...at(AC2_P22, [460, 500]), ...at(AC2_P25, [16, 105]), ...at(AC2_P26, [685, 870]), ...at(AC2_P32, [390, 420], [1680, 1720], [2010, 2040]), ...at(AC2_P33, [370, 492], [840, 900], [1090, 1115]), ...at(ACB_P1, [875, 905]), ...at(ACB_P2, [1200, 1215], [1560, 1580]), ...at(ACB_P3, [0, 55]), ...at(ACB_P16, [1255, 1275]), ...at(ACB_P27, [1904, 2063]), ...at(ACB_P29, [7, 850]), ...at(ACB_P30, [1560, 1725]), ...at(AC3_P1, [400, 520]), ...at(AC3_P4, [151, 157]), ...at(ACB_P32, [1388, 1400])]
      },

      // ---------- 기술·게임 시스템 ----------
      {
        id: "animus", title: "애니머스", category: "기술",
        aliases: ["Animus", "애니무스"],
        summary: "DNA 속 선조의 유전 기억을 3차원으로 재생하는 장치.",
        body: "## 개요\n[[warren-vidic|비딕]]은 애니머스를 '유전자 기억을 삼차원으로 만들어 주는 프로젝터'라고 설명한다. 사람의 DNA에는 자신의 기억뿐 아니라 선조의 기억도 담겨 있고, 애니머스로 이를 해독해 읽을 수 있다.\n\n## 문제점\n원하는 기억으로 곧장 들어가려 하면 사용자의 무의식이 거부해 기억에서 튕겨 나온다. 그래서 동기화할 수 있는 기억부터 시작해 차츰 나아가야 한다.\n\n## 관련 문서\n- [[synchronization|동기화]]\n- [[desmond|데스몬드 마일즈]]\n\n## 번역 기능\n애니머스는 중요하다고 판단한 대사를 현대 영어로 옮겨 준다. 그래서 과거 인물들이 가끔 현대식으로 말하는 시대착오가 생긴다. [[lucy-stillman|루시]]는 더 사실적으로 만들 수도 있지만 알아듣기 어려울 것이라고 말한다.\n\n## 과열\n작업 도중 이상한 온도가 측정되며 과열되어 멈춘다. [[abstergo|앱스테르고]]의 엔지니어 팀이 만들었고, [[lucy-stillman|루시]]가 조립을 감독했다.\n\n## 개조\n[[lucy-stillman|루시]]가 애니머스를 개조해 데스몬드가 더 오래 머물 수 있게 되었다.\n\n## 역사와의 차이\n데스몬드는 애니머스에서 본 것이 역사책과 다를 때가 있다고 말한다. 비딕은 기록은 누구나 쓸 수 있지만 애니머스는 오해의 여지가 없다고 답한다.\n\n## 실험체 번호\n애니머스는 데스몬드를 'subject 17(실험체 17)'로 부른다.\n\n## 애니머스 2.0\n[[rebecca-crane|레베카 크레인]]이 돌보는 [[assassins|암살단]]의 애니머스다. 레베카는 '공주님'이라 부르며 앱스테르고 것보다 낫다고 말한다. 화면에는 '[[subject-16|실험체 16]] · 비밀 정보'와 '실험체 17 · 데스몬드 마일즈'가 함께 뜨고, 메모리를 비교한 뒤 접속한다.\n\n## 앱스테르고의 애니머스들\n연구동의 한 방에 애니머스가 잔뜩 놓여 있었다. 데스몬드는 \"대체 얼마나 많이 있는 거야?\"라고 묻는다.\n\n## 은신처의 애니머스\n레베카에 따르면 은신처의 애니머스 복제품은 루시가 앱스테르고에서 보내 준 논리회로로 만들었다. 회로도로도 알 수 없는 부분은 레베카가 대강 맞췄다.\n\n## 소프트웨어 업데이트 (어쌔신 크리드 III)\n레베카는 데스몬드가 [[constantinople|콘스탄티노폴리스]](레벨레이션의 기억)에 있는 동안 애니머스의 소프트웨어를 업데이트했다며, 깨어난 데스몬드에게 간단한 테스트를 진행한다. 동기화가 적정 수준에 도달하자 이제 세계를 구축할 수 있다고 한다.\n\n## 애니머스 오메가 (어쌔신 크리드 IV)\n앱스테르고 엔터테인먼트의 특허 기술인 조상 기억 연구 툴이다. 앱스테르고 엔터테인먼트 직원 안내서에 따르면 최초의 애니머스는 1978년에 만들어졌다.\n\n## DNA 메모리: 작동 방식 (어쌔신 크리드 IV)\n2013년 [[abstergo|앱스테르고]] 엔터테인먼트 직원 안내서에 따르면, DNA에는 조상의 인생이 기록되어 있고 [[warren-vidic|워렌 비딕]] 박사가 이것을 유전자 메모리라고 이름 지었다. 애니머스는 유전자 메모리를 삼차원으로 구성하는 장치로, 과거를 비추는 창처럼 역사를 경험할 수 있지만 바꿀 수는 없고, 편집할 때는 조금 손이 간다고 한다. 예전에는 자기 조상의 기억만 체험할 수 있었지만, 지금은 앱스테르고 엔터테인먼트가 쓸 만한 샘플을 가진 대상이라면 그 조상의 기억도 연구할 수 있다고 한다. 작업 단계는 목표 확인, 추출, 연구, 편집의 네 단계다. 부작용은 미미하다고 하면서, 사실은 아무도 모른다는 농담 뒤에 매우 안전하고 문서로도 기록된 과정이라고 덧붙인다.",
        sources: [...at(AC1_MB1, 365, 380, 420, 440), ...at(AC1_MB2B, 2265, 2280), ...at(AC1_MB3B, 2525, 2580), ...at(AC1_MB4A, [12, 16]), ...at(AC1_MB6A, [37, 56], [105, 113]), ...at(AC1_MB1, 506), ...at(AC2_P1, [428, 449], [1184, 1220], [659, 690]), ...at(ACB_P20, [25, 40]), ...at(AC3_P1, [701, 718], [925, 935]), ...at(AC4_P2, [270, 280], [471, 501]), ...at(AC4_P2, [290, 312])]
      },
      {
        id: "synchronization", title: "동기화", category: "기술",
        aliases: ["싱크", "Synchronization"],
        summary: "애니머스 사용자가 선조의 기억과 얼마나 일치하는지 나타내는 값.",
        body: "## 개요\n동기화 막대는 사용자가 선조의 기억과 얼마나 맞아떨어지는지 보여 준다. 동기화가 완전히 깨지면 [[animus|애니머스]]가 마지막으로 동기화된 지점으로 되돌린다.\n\n## 올리는 법과 잃는 법\n- 올라감: 목표를 완수하거나 눈에 띄지 않게 행동할 때\n- 떨어짐: 무고한 사람을 죽이거나, 너무 높은 곳에서 떨어지거나, 전투에서 다칠 때\n\n선조가 따르던 [[assassins|암살단]] 신조대로 행동하면 동기화를 유지하는 데 도움이 된다.",
        sources: at(AC1_MB1, 520, 540, [980, 990])
      },
      {
        id: "eagle-vision", title: "독수리의 눈", category: "기술",
        aliases: ["Eagle Vision", "이글 비전", "매의 눈"],
        summary: "주변 사람들의 의도를 알아보는 선조의 감각.",
        body: "## 개요\n어쌔신 크리드 1편 [[animus|애니머스]] 튜토리얼은 이것을 선조가 주변 사람들의 의도를 이해하도록 도운 '여섯 번째 감각'이라고 소개한다. 영상 화면에는 영어로 'Eagle Vision'이라고 나온다.\n\n## 색깔의 의미\n- 흰색: 정보\n- 노란색: 암살 표적\n- 빨간색: 병사\n- 파란색: 아군\n\n가만히 서 있고 완전히 [[synchronization|동기화]]된 상태에서만 쓸 수 있다.\n\n## 데스몬드\n어쌔신 크리드 1편 엔딩에서 [[desmond|데스몬드]]는 맨눈으로 방바닥과 벽의 빛나는 글씨와 그림을 본다.\n\n## 표기\n어쌔신 크리드 II의 게임 한글 자막은 이 능력을 '매의 눈'이라고 옮긴다. [[lucy-stillman|루시]]는 [[bleeding-effect|혼입 효과]]로 보이는 심볼과 코드에 매의 눈을 쓰라고 말한다.\n\n## 에지오\n[[ezio|에지오]]는 매의 눈으로 아버지 사무실의 숨겨진 문을 찾는다. 화면 안내에는 '매의 눈을 사용하여 주변 상황에 대한 정보를 습득합니다'라고 나온다.",
        sources: [...at(AC1_MB1, 940, 965), ...at(AC1_MB7, [1250, 1313]), ...at(AC2_P1, [1150, 1160]), ...at(AC2_P3, [710, 725])]
      },
      {
        id: "hidden-blade", title: "히든 블레이드", category: "기술",
        aliases: ["Hidden Blade"],
        summary: "암살에 쓰는 숨겨진 칼날.",
        body: "## 개요\n어쌔신 크리드 1편 [[animus|애니머스]] 튜토리얼에서 표적을 고정하고 히든 블레이드를 고른 뒤, 병사에게 다가가 조용히 암살하는 법을 배운다. 시체가 발견되면 주변 병사의 경계 상태가 바뀐다.\n\n## 알타이어\n강등되며 장비를 빼앗긴 [[altair|알타이어]]는 배신자 [[masun|마순]]을 처단한 뒤 검과 함께 히든 블레이드를 되찾는다.\n\n## 에지오의 칼날 (어쌔신 크리드 II)\n[[paola|파올라]]가 감옥에서 가져다준 아버지의 검과 손목 보호구에 들어 있던 장치다. 고장 나 있던 것을 [[leonardo|레오나르도 다빈치]]가 함께 온 암호 문서를 해독해 고쳤다. 예전에는 착용자가 약지를 잘라야 했지만, 문서에 따르면 개선되어 그럴 필요가 없어졌다.\n\n## 독 칼날 (어쌔신 크리드 II)\n레오나르도가 [[codex|코덱스]] 도안으로 칼날에 독을 넣을 수 있게 만들어 준다. 독은 의사에게서 다시 채울 수 있다.\n\n## 알타이어의 개량 (어쌔신 크리드 II 역사 자료)\n알타이어는 손가락을 잘라야만 쓸 수 있던 암살검을 고쳐 철 보호구를 더했고, 다른 암살자들은 그가 새 금속을 주조했다고 믿었다. 이후 독을 쓰는 검과, 작은 물체를 쏘는 손목 화기도 만들었다.\n\n## 두 번째 칼날\n1500년 레오나르도는 공방에서 [[ezio|에지오]]에게 두 번째 숨겨진 칼날을 만들어 주었다.",
        sources: [...at(AC1_MB1, 740, 780), ...at(AC1_MB2A, 1050, 1065), ...at(AC2_P4, [1118, 1145], [1281, 1343]), ...at(AC2_P9, [1677, 1715]), ...at(AC2_P33, [762, 800], [1000, 1020], [1145, 1170]), ...at(ACB_P16, [1196, 1380])]
      },
      {
        id: "investigation", title: "조사 방법", category: "기술",
        aliases: ["엿듣기", "소매치기", "심문", "Eavesdrop", "Pickpocket", "Interrogation"],
        summary: "암살자가 표적에 대한 정보를 모으는 수단. 엿듣기, 소매치기, 심문이 있다.",
        body: "## 개요\n강등 전에는 다른 암살자들이 [[altair|알타이어]] 대신 표적을 추적해 주었다. 강등 뒤로는 스스로 추적해야 한다. [[al-mualim|알 무알림]]이 붙여 준 암살자가 알타이어에게 이 방법들을 다시 일깨운다.\n\n## 방법\n- **엿듣기 (Eavesdrop)**: 근처 벤치에 앉아 표적의 대화를 엿듣는다.\n- **소매치기 (Pickpocket)**: 걷고 있는 사람에게서 물건을 몰래 빼낸다.\n- **심문 (Interrogation)**: 표적을 외딴 곳까지 따라가 말할 때까지 때린다.\n\n## 사용 예\n배신자를 찾을 때 마을 사람들의 대화를 엿듣고, 바구니 직공의 편지를 소매치기하고, [[masun|마순]]을 심문했다.\n\n## 다마스쿠스에서\n[[tamir|타미르]]를 조사할 때는 [[rafiq|라피크]]가 알려 준 장소들을 돌며 엿듣기와 소매치기로 정보를 모으고, 지부 소속 정보원의 이야기도 들었다. 정보원은 시장 남동쪽 출구 근처에 경비병과 사이가 나쁜 무리가 모이니, 그들과 친해지면 도움이 될 것이라고 알려 준다.\n\n## 시민 구하기와 조력자\n경비병에게 괴롭힘당하는 시민을 구하면 도움을 받을 수 있다. 조사 완료 화면은 '시장을 빠져나올 때 도움을 줄 도시의 조력자를 찾아라'라고 안내한다.\n\n## 조사 완료 화면\n조사를 하나 마칠 때마다 'Investigation Complete' 화면에 짧은 요약이 뜬다. [[damascus|다마스쿠스]]에서 [[abul-nuqoud|아불 누쿠드]]를 조사할 때는 6개 중 3개를 마쳐야 암살 기억이 열렸다.\n\n## 실패\n소매치기를 들키면 'Memory Update Failed'가 뜨고, 몸을 숨기거나 잠시 기다려야 다시 시도할 수 있다.\n\n## 정보원 호위\n[[jerusalem|예루살렘]]에서는 경비병에게 쫓기는 정보원을 목적지까지 안전하게 호위하는 '정보원 경호 챌린지'가 있었다. 정보원은 보답으로 경비병에게서 빼낸 물건을 건넨다.\n\n## 섞여들기와 소매치기 (어쌔신 크리드 II)\n[[paola|파올라]]의 사람들이 [[ezio|에지오]]에게 군중 속에 섞여드는 법을 가르친다. 파올라는 훔친 뒤에는 절대 망설이지 말고 바로 자리를 떠나라고 한다.",
        sources: [...at(AC1_MB2A, 225, 330, 375, 570, 735, 765), ...at(AC1_MB2B, 675, 1050, 1280, 1305), ...at(AC1_MB4A, 720, 1329, 1802), ...at(AC1_MB4B, 600), ...at(AC1_MB4C, 220, 247, 440), ...at(AC2_P4, [707, 719], [1014, 1047])]
      },
      {
        id: "masun", title: "마순", category: "인물",
        aliases: ["Masun"],
        summary: "마시아프의 문을 열어 기사단을 들여보낸 암살단 내부의 배신자.",
        body: "## 배신\n[[masyaf|마시아프]] 공방전 때 문을 열어 [[templars|기사단]]을 들여보냈다. 요새 안의 누군가와 편지를 주고받았고, 바구니 직공이 공격 직전에 그에게 편지를 전했다.\n\n## 선동\n공격 뒤 마을에서 \"오늘의 공격은 시작일 뿐\"이라며, [[al-mualim|알 무알림]]이야말로 배신자이니 '마시아프의 미친 사람'에게 맞서 일어서자고 선동했다.\n\n## 최후\n[[altair|알타이어]]에게 심문당하자 \"우리는 기사단을 섬긴다. 기사단의 명분은 정당하다\"고 말했다. 알 무알림 앞에서도 \"유일하게 아쉬운 것은 그들이 실패했다는 것\"이라며 뉘우치기를 거부해 처형되었다.",
        sources: at(AC1_MB2A, 405, 420, 735, 750, 840, 880, [895, 900])
      },
      {
        id: "jamal", title: "자말", category: "인물",
        aliases: ["Jamal"],
        summary: "알 무알림이 마순을 도운 사람과 관련해 언급한 인물.",
        body: "## 개요\n[[masun|마순]]이 처형된 뒤 [[altair|알타이어]]가 그를 도운 사람은 어떻게 되느냐고 묻는다. [[al-mualim|알 무알림]]은 무지나 두려움 때문에 잘못을 저지른 사람은 구할 수 있지만 타락한 의지를 가진 사람은 반드시 파괴해야 한다고 답한다. 그러면서 \"곧 우리는 자말이 어떤 사람인지 보게 될 것\"이라고 말한다.\n\n어쌔신 크리드 1편 영상에서는 그 이상 나오지 않는다.",
        sources: at(AC1_MB2A, 915, [930, 940])
      },
      {
        id: "nine-targets", title: "아홉 명의 표적", category: "임무",
        aliases: ["9명의 표적", "아홉 개의 이름", "목록"],
        summary: "알 무알림이 알타이어에게 준 목록. 죽여야 할 아홉 명의 이름이 적혀 있다.",
        body: "## 개요\n[[al-mualim|알 무알림]]은 이들을 역병을 퍼뜨리고 전쟁을 일으키는 자들이라고 부른다. 그들의 권력과 영향력이 땅을 타락시키고 십자군 전쟁을 계속되게 한다고 말한다. 이들을 죽이면 이 지역과 [[altair|알타이어]] 자신 모두에게 평화의 씨앗을 심게 되고, 그렇게 구원받을 수 있다고 한다.\n\n## 처단한 순서\n1. [[tamir|타미르]]: [[damascus|다마스쿠스]]의 무기 상인\n2. [[garnier|가니에르 드 나플라우스]]: [[acre|아크레]]의 [[hospitaller|기사단 병원]] 그랜드 마스터\n3. [[talal|탈랄]]: [[jerusalem|예루살렘]]에서 사람들을 납치한 자\n4. [[abul-nuqoud|아불 누쿠드]]: 다마스쿠스의 상인왕\n5. [[william-of-montferrat|몽페라트의 윌리엄]]: 아크레의 섭정\n6. [[majd-addin|마아드 아딘]]: 예루살렘의 섭정\n7. [[jubair|주바이르]]: [[salahuddin|살라딘]]의 수석 학자 (다마스쿠스)\n8. [[sibrand|시브란드]]: [[teutonic-order|튜턴 기사단]]의 리더 (아크레)\n9. [[robert-de-sable|로베르 드 사블레]]: 템플 기사단의 지도자 ([[arsuf|아수프]]에서 결투로 처단)\n\n알 무알림은 타미르 다음 표적으로 아크레나 예루살렘에 가라고 했고, 알타이어는 아크레부터 갔다. 세 명을 처단한 뒤 알 무알림은 \"아홉 중 셋이 죽었다\"고 확인했다.\n\n\n## 마지막 표적\n주바이르를 처단한 뒤 알 무알림은 \"단 한 사람만이 우리와 우리의 궁극적인 목표 사이를 막고 있다\"고 말한다. 그 사람이 로베르 드 사블레였다.\n\n## 열 번째 사람\n로베르는 유물을 찾은 사람이 아홉이 아니라 열 명이었고, 열 번째가 [[al-mualim|알 무알림]]이라고 밝힌다.\n\n## 정체\n알 무알림은 표적들이 모두 [[robert-de-sable|로베르 드 사블레]]의 대의에 충성을 맹세한 [[templars|기사단]]이며, 피의 맹세로 연결되어 있다고 밝힌다.\n\n## 서로 연결된 표적들\n타미르는 죽기 전 자신은 혼자 움직인 것이 아니라 '한 조각'에 불과하며, 알타이어가 곧 '다른 이들'을 알게 될 것이라고 말한다. [[talal|탈랄]]도 죽기 전 '우리 조직'은 충분히 강해서 자신이 죽어도 일이 멈추지 않는다고 말한다.\n\n## 연대\n아불 누쿠드도 죽기 전 '새로운 세상'을 말하며, 알타이어에게 \"넌 우리를 막을 수 없다\"고 했다.",
        sources: [...at(AC1_MB2A, [952, 960], 975, 990), ...at(AC1_MB2B, 1890, 1905, 2160), ...at(AC1_MB3A, 209, 2958), ...at(AC1_MB4A, 182, 240, [2572, 2575], 2961), ...at(AC1_MB4B, 2563, 3087, 3104), ...at(AC1_MB4C, 1395), ...at(AC1_MB5A, [212, 215], 2350, 2438), ...at(AC1_MB5B, 1567), ...at(AC1_MB6A, [167, 175], [2033, 2046]), ...at(AC1_MB6B, [1300, 1334])]
      },
      {
        id: "tamir", title: "타미르", category: "인물",
        aliases: ["Tamir"],
        summary: "다마스쿠스 알 실라흐 수크를 다스린 무기 상인. 아홉 명의 표적 중 첫 번째로 처단되었다.",
        body: "## 개요\n[[al-mualim|알 무알림]]이 [[nine-targets|아홉 명의 표적]] 가운데 '첫 번째로 쓰러질 사람'으로 지목한 [[damascus|다마스쿠스]]의 암시장 상인이다.\n\n## 무기 상인\n[[souk-al-silaah|알 실라흐 수크]]를 다스리며 무기와 갑옷을 팔아 재산을 모았다. 대장장이, 상인, 자본가들의 지원을 받는 '이 땅에서 가장 큰 죽음의 상인'이다. 시장에서 일생 최대의 거래를 준비하고 있었다.\n\n## 잔혹함\n주문량을 맞추기 어렵다고 호소하는 상인에게 \"게으르거나 무능한 사람의 변명\"이라며 다그치다가, 그 자리에서 찔러 죽인다. 그러고는 \"시체는 그대로 둬라\"라고 말한다.\n\n## 최후\n[[altair|알타이어]]에게 암살당한다. 죽어 가며 \"나는 단순한 죽음의 상인이 아니라 훨씬 고귀한 대의를 섬긴다\"고 말한다. 또 자신은 '형제들'처럼 맡은 역할이 있는 한 조각일 뿐이며, 다른 이들이 알타이어를 가만두지 않을 것이라고 경고한다.\n\n## 알타이어의 보고\n알타이어는 타미르가 [[al-mualim|알 무알림]]을 잘 아는 듯이 말했고, 자신의 임무에 더 큰 의미가 있는 것처럼 굴었다고 전한다.\n\n## 역할\n알타이어는 타미르가 무기를 준비했다고 정리하고, 알 무알림은 그것이 '전쟁'을 위한 것이었다고 답한다.",
        sources: [...at(AC1_MB2A, 990), ...at(AC1_MB2B, 1365, 1380, 1500, 1560, 1590, 1890, 1905, 1920), ...at(AC1_MB3A, 170), ...at(AC1_MB5A, [179, 184])]
      },
      {
        id: "rafiq", title: "라피크", category: "직책",
        aliases: ["Rafiq", "지부장", "Bureau Leader"],
        summary: "도시마다 있는 암살단 지부를 맡은 사람.",
        body: "## 개요\n[[al-mualim|알 무알림]]은 [[altair|알타이어]]에게 도시에 도착하면 [[assassins|암살단]] 지부를 찾아가 라피크와 이야기하라고 한다. 알 무알림이 새를 보내 그의 도착을 미리 알려 둔다.\n\n## 임무 허가\n알타이어는 라피크의 허락 없이는 임무를 시작할 수 없다. 알타이어는 시간 낭비라며 반발하지만, 알 무알림은 \"이건 네 실수에 대한 대가\"이며 이제는 자신뿐 아니라 암살단원 모두에게 답해야 한다고 말한다.\n\n화면의 목표 문구는 'Speak with the Bureau Leader in Damascus'다.\n\n## 지부의 규칙\n- 도시에서 쫓기게 되면 지부로 돌아와 몸을 피할 수 있다.\n- 다만 적이 너무 가까이 쫓아오면, 따돌릴 때까지 지부의 문은 닫혀 있다. 적을 안으로 끌어들이는 것은 형제단을 위태롭게 하는 일이기 때문이다.\n- 조사를 마치고 계획을 보고하면 라피크가 [[al-mualim|알 무알림]]의 표식을 주고 임무를 허락한다.\n\n## 다마스쿠스의 라피크\n[[altair|알타이어]]를 반갑게 맞고 [[tamir|타미르]] 조사를 안내한다. 타미르가 죽은 뒤에는 고마움과 존경을 표하며, 승전보를 알 무알림에게 전하겠다고 한다. 어쌔신 크리드 1편 영상에서 이름은 나오지 않는다.\n\n## 예루살렘의 라피크\n[[jerusalem|예루살렘]] 지부는 [[malik|말릭]]이 맡고 있다.\n\n## 아크레의 라피크\n\"작은 새가 자네의 방문을 알려 줬다\"며 알타이어를 맞는다. [[garnier|가니에르]]를 처단한 뒤 알타이어가 의문을 털어놓자 \"자네가 할 일은 궁금해하는 것이 아니라 행하는 것\"이라고 다그친다. 어쌔신 크리드 1편 영상에서 이름은 나오지 않는다.\n\n## 다마스쿠스의 라피크 (다시 방문)\n[[abul-nuqoud|아불 누쿠드]]를 노리는 알타이어에게 \"깨지고 강등당한 것만 빼고, 다른 암살자들의 험담만 빼고 다 부럽다\"며 너스레를 떤다. 아불을 처단하고 돌아온 알타이어가 의심을 내비치자, 상인왕이 원래 독특했다며 광기 탓으로 돌린다.\n\n## 아크레의 라피크 (다시 방문)\n[[william-of-montferrat|윌리엄]] 표적을 맡은 알타이어에게 [[acre|아크레]]의 정치 사정을 알려 주며 \"자네의 행동 하나하나가 이 영지의 미래를 바꾼다\"고 말한다. 윌리엄을 처단한 뒤 알타이어가 의문을 품자 \"뱀의 말을 믿어서는 안 된다\"고 답한다.\n\n## 다마스쿠스의 라피크 (세 번째 방문)\n\"[[damascus|다마스쿠스]]의 영웅이 오셨구만!\"이라며 반긴다. [[jubair|주바이르]]가 처단된 뒤에는 \"무지가 악을 키운다\", \"주바이르 같은 사람들은 방향성을 잃은 사람들을 악하게 바꾸기 쉽다\"고 말한다.\n\n## 아크레의 라피크 (세 번째 방문)\n우리 대의를 위한 알타이어의 헌신을 의심한 것을 사과한다. [[sibrand|시브란드]] 처단 뒤 불안해하는 알타이어에게, 후회와 불확실과 동정은 포용해야 하며 이런 감정들이 사람으로 만들어 준다고 말한다. \"자네처럼 능숙한 이를 도운 것만으로도 영광\"이라고 한다.",
        sources: [...at(AC1_MB2A, [1000, 1032], 1380), ...at(AC1_MB2B, 690, 735, 765, 780, 2040, 2130, 2145), ...at(AC1_MB3B, 840), ...at(AC1_MB3A, 1232, [2978, 2981]), ...at(AC1_MB4A, 418, 430, 442, [2816, 2820]), ...at(AC1_MB4B, 92, 151, 2980), ...at(AC1_MB5A, 307, 2240, 2263), ...at(AC1_MB5B, [71, 73], 1966, [1986, 1991], 2016)]
      },
      {
        id: "damascus", title: "다마스쿠스", category: "장소",
        aliases: ["다마스커스", "Damascus"],
        summary: "첫 번째 표적 타미르가 있는 도시.",
        body: "## 개요\n[[nine-targets|아홉 명의 표적]] 중 첫 번째인 [[tamir|타미르]]가 있는 도시다. 어쌔신 크리드 1편 영상의 한글 자막에서는 '다마스커스'로 적었다.\n\n## 가는 길\n[[altair|알타이어]]는 [[masyaf|마시아프]]에서 말을 타고 '왕국(Kingdom)' 지역을 지나 다마스쿠스로 향한다. 도착하면 [[assassins|암살단]] 지부의 [[rafiq|라피크]]를 만나야 한다.\n\n## 도시\n- 기억 지도 화면에 인구가 약 45,323명으로 나온다.\n- 부자 구역(Rich District), 가난한 구역(Poor District), 중간 구역(Middle District)으로 나뉜다.\n- 가난한 구역에만 전망 지점이 9곳 있다.\n- 무기 시장 [[souk-al-silaah|알 실라흐 수크]]가 있다.\n\n## 귀족 구역과 상인왕\n[[abul-nuqoud|아불 누쿠드]]는 귀족 구역(Rich District)에서 지냈다. 라피크는 조사할 곳으로 서쪽의 오마야드 모스크와 사루자 수크, 북서쪽의 [[salahuddin|살라딘]]의 성채를 꼽았다.\n\n## 주바이르의 분서\n[[jubair|주바이르]]가 학자들을 시켜 도시의 모든 글을 모아 불태웠다. 그는 마드라사 알 칼라사에서 회의를 열었다.",
        sources: [...at(AC1_MB2A, 990, 1380, 1395, 1620), ...at(AC1_MB2B, 0, 270, 1380), ...at(AC1_MB4A, 459, [473, 479], 720), ...at(AC1_MB5A, 1459, 1561)]
      },
      {
        id: "rauf", title: "라우프", category: "인물",
        aliases: ["Rauf"],
        summary: "마시아프의 암살자. 훈련생들에게 검술을 가르친다.",
        body: "## 마시아프 귀환\n솔로몬 신전 작전에서 돌아온 [[altair|알타이어]]를 반갑게 맞는다.\n\n## 공방전\n[[masyaf|마시아프]] 공방전 때 알타이어에게 \"저쪽에 서 있게\"라며 위치를 알려 준다.\n\n## 훈련 교관\n\"내 학생들이 검을 어떻게 휘두르는지 잘 이해하지 못하는 것 같네\"라며 강등된 알타이어에게 시범을 부탁한다.",
        sources: [...at(AC1_MB1, 1360, 2025), ...at(AC1_MB2A, 1080)]
      },
      {
        id: "souk-al-silaah", title: "알 실라흐 수크", category: "장소",
        aliases: ["수크 알 실라흐", "Souk Al-Silaah", "무기 시장"],
        summary: "다마스쿠스의 무기 시장. 타미르가 다스렸다.",
        body: "## 개요\n[[damascus|다마스쿠스]]에 있는 시장으로, [[tamir|타미르]]가 다스리며 무기와 갑옷을 거래했다. 어쌔신 크리드 1편 영상의 한글 자막에서는 '알 실라흐 수크'로 적었다.\n\n## 타미르 암살\n타미르가 일생 최대의 무기 거래를 위한 회의를 이곳에서 열었다. 그가 일에 정신이 팔린 틈에 [[altair|알타이어]]가 그를 암살했다.",
        sources: at(AC1_MB2B, 1380, 1425, 1500, 1890)
      },
      {
        id: "jerusalem", title: "예루살렘", category: "장소",
        aliases: ["Jerusalem"],
        summary: "세 번째로 처단한 표적 탈랄이 있던 도시. 말릭이 지부를 맡고 있다.",
        body: "## 개요\n[[altair|알타이어]]는 [[masyaf|마시아프]]에서 말을 타고 '왕국' 지역을 지나 예루살렘으로 간다. 화면의 목표 문구는 'Speak with Bureau Leader in Jerusalem'이다.\n\n## 암살단 지부\n지부 입구는 지붕에 있다. [[malik|말릭]]이 지부를 맡고 있다.\n\n## 도시\n[[malik|말릭]]이 [[talal|탈랄]] 조사 장소로 꼽은 곳은 무슬림 구역과 유대인 구역 경계의 시장, 이슬람 사원 근처, 성 안나 교회 앞이다. 탈랄의 창고는 북쪽의 바르비칸 안에 있다.\n\n## 섭정\n[[al-mualim|알 무알림]]은 [[majd-addin|마아드 아딘]]을 '예루살렘의 섭정'이라고 소개한다.\n\n## 처형대\n솔로몬 신전 서쪽 끝에 처형대가 있다. [[majd-addin|마아드 아딘]]이 이곳에서 공개 처형을 벌였다.",
        sources: [...at(AC1_MB3B, 75, 825, 885, 1480), ...at(AC1_MB4A, 240), ...at(AC1_MB4C, 560, 1080)]
      },
      {
        id: "talal", title: "탈랄", category: "인물",
        aliases: ["Talal"],
        summary: "예루살렘 시민을 납치해 노예로 판다고 알려진 자. 알타이어에게 처단되었다.",
        body: "## 개요\n거리에서는 \"힘든 시기지만 일할 의지만 있으면 보상받는다. 탈랄이 베푼다\"는 외침으로 사람들을 모은다. 사람들이 하나둘 사라지는데도 경비병은 손을 놓고 있다.\n\n## 알타이어의 조사\n- 탈랄의 부하는 탈랄이 사람들을 '여정'에 대비시키고 있으며, 창고에 가뒀다가 때가 되면 [[acre|아크레]]로 보낸다고 털어놓는다.\n- [[malik|말릭]]에게 보고된 내용: [[jerusalem|예루살렘]] 시민을 납치해 노예로 팔고, 북쪽 바르비칸 안의 창고를 근거지로 삼으며, 대상(카라반)을 준비하고 있다.\n\n## 최후\n창고에서 [[altair|알타이어]]를 기다리고 있었다. 자신이 문을 열고 길을 터 알타이어를 불러들였다고 말한 뒤 부하들과 함께 덤볐다. 죽어 가며 이렇게 주장한다.\n- 자신은 노예상이 아니라 그들을 돕고 싶었다. 자신도 도움을 받았기 때문이다.\n- 데려간 사람은 거지, 매춘부, 중독자, 나병 환자로, 노예로도 쓸 수 없는 이들이었다. 팔려고가 아니라 구하려고 데려갔다.\n- 자신의 역할은 끝났지만 '우리 조직'은 충분히 강해서 자신이 죽어도 일이 멈추지 않는다.\n- [[assassins|암살단]]만 성지에 계획을 품은 것이 아니다.\n\n알타이어는 \"넌 죽고 망가진 이들이 있는 전쟁에서 이득을 봤다\"고 답한다.\n\n## 역할\n알타이어는 탈랄이 [[garnier|가니에르]]에게 사람들을 '보급'했다고 정리한다.",
        sources: [...at(AC1_MB3B, 640, 1020, 1320, 1340, 1480, 1825, 1870, 2240, 2255, 2270, 2285), ...at(AC1_MB3B, 75), ...at(AC1_MB5A, 177)]
      },
      {
        id: "leila-marino", title: "레일라 마리노", category: "인물",
        aliases: ["Leila Marino", "레일라"],
        summary: "앱스테르고의 전 직원. 2007년 9월에 죽었고, 기록은 봉인되어 있다.",
        body: "## 개요\n[[lucy-stillman|루시]]의 이메일로만 등장한다. 영상 업로더의 설명 자막은 그녀를 루시의 전임자라고 소개한다.\n\n## 죽음을 둘러싼 이메일\n- 루시는 레일라가 2007년 9월에 죽었고 사고였다고 들었지만, 검시관 기록이 봉인되어 있다고 쓴다. 자살이라면 왜 이렇게 민감한 정보로 다루느냐고 묻는다.\n- 회사 담당자 낸시 닐롭은 이 직원이나 퇴사 경위에 대해 말할 권한이 없다고 답하고, [[alan-rikkin|앨런 리킨]]을 참조로 넣는다.\n- 루시는 \"그녀는 내 친구였다. 무슨 일이 있었는지 알고 싶을 뿐\"이라고 다시 쓴다.\n- [[warren-vidic|비딕]]은 \"그녀는 자살했다. 노이만이라는 녀석과의 관계 때문이었다\"며 그만 덮으라고 답한다.\n\n이메일 날짜는 9월 4일이다(연도는 나오지 않는다).\n\n## 더 나온 이메일 (업로더 설명 자막 기준)\n- 루시가 앨런 리킨에게 친구 레일라에 대한 정보를 요청했다.\n- 레일라에 대해 묻는 루시에게 비딕이 일이나 하라고 답했다.\n\n## 이메일 원문 기준 정리 (현대 파트 모음)\n- 루시가 2007년 9월에 죽은 전 직원으로 레일라를 언급하며, '사고'였다지만 검시관 기록이 봉인되었다고 쓴다.\n- 회사 담당자 낸시 닐롭은 '이 직원이나 회사를 떠난 경위'에 대해 말할 권한이 없다고 답한다.\n- 비딕은 \"노이만이라는 애와의 관계 때문에 자살했다\"고 쓴다.\n- 루시는 9월 5일 메일에서 '5년이 지났는데도'라고 쓴다.\n- 비딕은 회의실에서 루시에게 \"레일라처럼 되고 싶나?\"라고 말했다(영어 음성).",
        sources: [...at(AC1_MB3B, 2835, 2850, 2865, 2925, 2940, 2970), ...at(AC1_MB4C, 1918, 2230), ...at(AC1_MB5B, 2329), ...at(AC1_MS, [1748, 1890], 2409, [400, 470])]
      },
      {
        id: "garnier", title: "가니에르 드 나플라우스", category: "인물",
        aliases: ["가니에르", "Garnier de Naplouse"],
        summary: "아크레 기사단 병원의 그랜드 마스터. 아홉 명의 표적 중 두 번째로 처단되었다.",
        body: "## 개요\n[[acre|아크레]]에 있는 [[hospitaller|기사단 병원]]의 그랜드 마스터로, 병원 구역 안에서 지낸다.\n\n## 소문\n벽 안에서 무고한 시민들로 잔혹한 실험을 한다고 한다. 대부분은 [[jerusalem|예루살렘]]에서 데려온 사람들로, 다른 도시에서 데려와 의심을 피하려 한 것으로 보인다.\n\n## 병원 마당에서\n도망치려던 환자가 붙잡혀 오자 부하들에게 \"찾아오라고 했지 죽이라고 하지는 않았다\"고 꾸짖는다. 하지만 환자가 \"저자가 영혼을 가져갔다\"고 울부짖자 \"이렇게 하는 걸 내가 좋아한다고 생각하나? 하지만 선택지는 없다\"며 두 다리를 부러뜨리라고 명령한다.\n\n## 최후\n[[altair|알타이어]]에게 암살당한다. 죽어 가며 '내 아이들'은 어떻게 되느냐고 묻는다. 알타이어가 그들이 풀려나 집으로 돌아갈 것이라 하자, \"무슨 집? 하수구? 사창가? 그들을 빼낸 감옥?\"이라며 그들에게는 스스로 결정할 의지가 없다고 말한다. 불장난을 하고 싶어 하는 아이에게 원하는 대로 하라고 하겠느냐는 비유도 든다. 알타이어가 그들은 아이가 아니라 다 큰 어른이라고 하자, \"내가 그렇게 생각하는 것이 아니라 확실히 아는 것\"이라고 답한다.\n\n## 실험의 정체\n[[al-mualim|알 무알림]]은 가니에르의 사람들이 '실험'이었고, 약초로 유물의 효과를 흉내 내 언제든 대비하려 했다고 밝힌다.",
        sources: [...at(AC1_MB3A, 1242, [1946, 1955], 2519, 2553, 2571, 2583, 2758, 2772, [2792, 2802], 2839), ...at(AC1_MB5A, [170, 172])]
      },
      {
        id: "acre", title: "아크레", category: "장소",
        aliases: ["Acre", "에이커"],
        summary: "두 번째 표적 가니에르가 있던 도시.",
        body: "## 개요\n[[altair|알타이어]]가 [[tamir|타미르]] 다음으로 찾아간 도시다. 기억 지도에는 '아크레 지부장과 이야기하기'와 '[[jerusalem|예루살렘]] 지부장과 이야기하기'가 함께 목표로 떠 있었다.\n\n## 조사 장소\n[[rafiq|라피크]]가 꼽은 곳은 북쪽의 공공 정원 터, 북서쪽의 버려진 시장, 서쪽의 마리아 교회다.\n\n## 기사단 병원\n북서쪽에 [[hospitaller|기사단 병원]]이 있고, [[garnier|가니에르]]가 그 안에서 지낸다. 도시 곳곳에 'Hospitalier Flag'라는 수집품이 있다.\n\n## 영주\n[[al-mualim|알 무알림]]은 [[william-of-montferrat|몽페라트의 윌리엄]]을 '아크레의 영주'라고 소개한다. 리차드 왕은 아크레에서 승리를 거둔 뒤 예루살렘으로 남진할 준비를 하고 있다.\n\n## 섭정 윌리엄\n[[king-richard|리차드 왕]]이 전쟁을 하는 동안 [[william-of-montferrat|몽페라트의 윌리엄]]이 섭정을 맡았다. 어쌔신 크리드 1편 영상에서 리차드는 그를 '날 대신해서 통치하는 아크레의 섭정'이라고 부른다. 윌리엄이 죽은 뒤 라피크는 알타이어가 아크레를 그의 손에서 구했다고 말한다.\n\n## 조사 장소\n이번에 라피크가 꼽은 곳은 남서쪽 리차드의 성채 앞 시장, 같은 방향의 성 십자가 성당, 서쪽의 체인 지역과 구호 지역 경계다.\n\n## 시브란드\n알 무알림은 남은 기사단원 중 한 명인 [[sibrand|시브란드]]가 아크레에 있다고 말한다.\n\n## 항구\n[[sibrand|시브란드]]가 아크레 항구를 운영했다. 그는 부두를 봉쇄하고 배를 징발했으며, 항구에서는 모든 선박을 비우고 [[teutonic-order|튜턴 기사단]]의 명령을 따르라는 포고가 들렸다. 라피크가 꼽은 조사 장소는 동쪽 부두, 북동쪽 예배당, 북쪽 성 요한 문 앞이다.\n\n## 표기\n어쌔신 크리드 II의 한글 자막에서는 '에이커'로 나온다.",
        sources: [...at(AC1_MB3A, 555, [1257, 1263], 1942, 2430), ...at(AC1_MB4A, 196, 243), ...at(AC1_MB4B, 108, [162, 176], 2019, 2956), ...at(AC1_MB5A, 215), ...at(AC1_MB5B, 42, [54, 61], 385, 1077), ...at(AC2_P14, [506, 510], [686, 690])]
      },
      {
        id: "hospitaller", title: "기사단 병원", category: "조직",
        aliases: ["Hospitalier", "호스피탈러"],
        summary: "아크레에 있는 기사단의 병원. 가니에르가 그랜드 마스터로 있었다.",
        body: "## 개요\n어쌔신 크리드 1편 영상의 한글 자막은 [[garnier|가니에르]]를 '기사단 병원의 그랜드 마스터'라고 소개한다. 화면의 수집품 이름은 'Hospitalier Flag'다.\n\n## 병원 안\n흰 옷을 입은 환자들이 마당에 모여 있고, 검은 옷의 수도사들과 경비병이 지킨다. 도망치려던 환자는 붙잡혀 와 다리가 부러졌다. [[altair|알타이어]]는 이곳을 \"치료가 아니라 고통의 장소\"라고 말했다.",
        sources: at(AC1_MB3A, 1242, 2430, 2496, 2583, 2990)
      },
      {
        id: "abul-nuqoud", title: "아불 누쿠드", category: "인물",
        aliases: ["아불", "상인왕", "Abu'l Nuqoud", "다마스쿠스의 상인왕"],
        summary: "다마스쿠스에서 가장 부유한 '상인왕'. 아홉 명의 표적 중 네 번째로 처단되었다.",
        body: "## 개요\n[[al-mualim|알 무알림]]은 그를 '다마스쿠스에서 가장 부유한 사람'이라고 소개한다. [[damascus|다마스쿠스]]의 [[rafiq|라피크]]는 '상인왕'이라 부르며, 귀족 구역에서 호화롭게 지낸다고 말한다.\n\n## 소문과 조사\n- 거리에서는 그가 매주 사람들에게 문을 열어 베푼다는 칭송이 들린다.\n- 알타이어가 심문한 사람은 그가 수치심 때문에 숙소에 틀어박혀 지내고, 연회 때만 나와 사람들을 내려다본다고 말한다.\n- 알타이어는 그가 다마스쿠스 사람들의 돈을 빼돌려 사사로이 쓴다고 보고한다.\n\n## 연회\n손님들에게 [[salahuddin|살라딘]]의 전쟁을 지원한 관용에 건배하다가, 수군거림을 다 들었다며 그들을 몰아세운다. 모든 고통은 두려움과 증오에서 나온다고 말하고, \"나는 또 다른 대의에 맹세했다. 모두가 평화롭게 살 새로운 세상\"이라고 외친다. 알타이어의 보고에 따르면 손님들을 독살했다.\n\n## 최후\n[[altair|알타이어]]에게 암살당한다. 자신의 본질 때문에 다스리던 사람들에게 멸시당했고, \"나를 혐오하는 신을 위한 전쟁에 왜 돈을 대야 하지?\"라며 복수가 아니라 양심 때문이었다고 말한다. 누구를 따르느냐는 물음에는 \"때가 되면 알게 될 것이다. 이미 알고 있을지도\"라고 답한다. 또 \"넌 우리를 막을 수 없다. 우리는 새로운 세상을 맞이하게 될 것\"이라는 말을 남긴다.",
        sources: at(AC1_MB4A, 235, 426, 459, 1500, 1740, 1885, 2259, 2273, [2373, 2376], 2509, 2526, [2563, 2575], 2805)
      },
      {
        id: "majd-addin", title: "마아드 아딘", category: "인물",
        aliases: ["Majd Addin", "마이드 아딘", "마이드", "마즈드 아딘"],
        summary: "예루살렘의 섭정. 아홉 명의 표적 중 여섯 번째로 처단되었다.",
        body: "## 개요\n[[al-mualim|알 무알림]]이 '[[jerusalem|예루살렘]]의 섭정'이라고 소개한다. [[salahuddin|살라딘]]과 [[king-richard|리차드 왕]]이 없는 동안 도시를 다스리는 자들 가운데 하나로, [[nine-targets|표적]]으로 지목되었다.\n\n## 섭정이 되기까지\n[[malik|말릭]]에 따르면 [[salahuddin|살라딘]]이 없는 사이 스스로 예루살렘의 지도자 역할을 맡았고, 공포와 협박으로 원하는 것을 얻는다. 그 자리에 대한 진정한 자격은 없다. 일꾼들은 살라딘 대신 임명된 자들이 하나같이 때 이른 죽음을 맞았고, 결국 한때 서기였던 마아드 아딘에게 자리가 넘어갔다고 수군거린다.\n\n## 공개 처형\n솔로몬 신전 서쪽의 처형대에서 매춘부, 도둑, 도박꾼, 이단자로 몬 사람들을 공개 처형하며 \"모두가 위협받고 있다\"고 외쳤다. 그의 부하에 따르면 처형당하는 자들은 범죄자가 아니라 그와 '그가 함께 일하는 자들'의 계획에 위험한 사람들이었다.\n\n## 최후\n처형대에서 [[altair|알타이어]]에게 암살당한다. \"조직은 도시를 원했고, 나는 권력을 원했다\"며 반체제 인사들이 질서를 어지럽힌다고 했다. 사람들을 죽인 것은 믿음이 달라서가 아니라 \"죽일 수 있어서, 재밌었기에\"였고, \"나는 신과 같았다\"고 말한다.\n\n## 표기\n어쌔신 크리드 1편 영상의 한글 자막에서는 '마이드 아딘'으로 적었다.\n\n## 장례\n예루살렘에서 장례가 치러졌다. 이맘은 그가 살해당했다며 범인이 그 자리에 있다고 외쳤다. [[robert-de-sable|로베르]]와 템플 기사단원들이 그를 애도하러 온다는 소문이 돌았다.",
        sources: [...at(AC1_MB4A, 227, 240), ...at(AC1_MB4C, [43, 53], 560, 880, 1169, 1222, 1377, [1396, 1405], 1419, 1431, 1447), ...at(AC1_MB4C, 39), ...at(AC1_MB6A, [1569, 1572], [1805, 1914])]
      },
      {
        id: "william-of-montferrat", title: "몽페라트의 윌리엄", category: "인물",
        aliases: ["윌리엄", "William of Montferrat"],
        summary: "아크레의 섭정. 아홉 명의 표적 중 다섯 번째로 처단되었다.",
        body: "## 개요\n[[al-mualim|알 무알림]]이 '[[acre|아크레]]의 영주'라고 소개한다. [[salahuddin|살라딘]]과 [[king-richard|리차드 왕]]이 없는 동안 도시를 다스리는 자들 가운데 하나로, [[nine-targets|표적]]으로 지목되었다.\n\n## 아크레의 섭정\n[[king-richard|리차드 왕]]이 전쟁을 하는 동안 섭정으로 임명되었다. 아들 [[conrad|콘래드]]와 리차드의 사이가 나빠, 리차드는 그를 '손님'으로 아크레에 머물게 했다. 알타이어는 이를 인질이라고 불렀다. 광장에서는 \"왕의 덕목에는 윌리엄이 어울린다\"는 연설이 들린다.\n\n## 리차드와의 언쟁\n사라센 포로 3000명을 처리한 일로 리차드에게 \"맹세를 짓밟았다\"는 비난을 듣는다. 리차드가 떠난 뒤 \"새로운 세상에는 저자 같은 사람의 자리가 없을 것\"이라고 중얼거린다.\n\n## 최후\n요새에서 [[altair|알타이어]]에게 암살당한다. 아크레를 아들에게 넘기려 했다는 말은 부정했다. 아들은 멍청이고 리차드는 실체 없는 믿음에 눈이 멀었다며 \"아크레는 그들 누구에게도 속하지 않는다\"고 말한다. 음식을 빼앗고 사람들을 강제로 부린 것은 '새로운 시대'를 준비하게 하려던 것이라고 했다. 마지막으로 알타이어가 도시를 해방하기는커녕 망칠 것이고, 결국 자신을 비난하게 될 것이라는 말을 남긴다.",
        sources: [...at(AC1_MB4A, 227, 243), ...at(AC1_MB4B, 108, 130, 144, 741, 1965, 2022, 2045, [2564, 2571], [2591, 2599], [2633, 2643])]
      },
      {
        id: "salahuddin", title: "살라딘", category: "인물",
        aliases: ["Salah Al'din", "Saladin", "살라후딘"],
        summary: "리차드 왕과 맞서는 쪽의 지도자. 무너진 아르수프 성채에 병력을 모으고 있다.",
        body: "## 개요\n[[al-mualim|알 무알림]]은 [[king-richard|리차드 왕]]의 남진을 살라딘도 분명 알고 있어서, 무너진 아르수프 성채에 병력을 모으고 있다고 말한다. [[altair|알타이어]]가 두 사람을 모두 죽여 전쟁을 끝내자고 하자, 알 무알림은 군대가 흩어져 더 큰 혼란이 올 것이라며 반대한다.\n\n## 언급\n- [[damascus|다마스쿠스]]에는 '살라딘의 성채'가 있다.\n- [[abul-nuqoud|아불 누쿠드]]의 연회 손님들은 살라딘의 전쟁에 돈을 댔다.\n\n아직 직접 등장하지 않았다.\n\n## 기사단의 위협\n알 무알림은 리차드든 살라딘이든 기사단에 반대하는 자는 누구든 파괴될 것이라고 말한다.\n\n## 수석 학자\n[[jubair|주바이르]]는 살라딘의 수석 학자였다.\n\n## 아수프 전투\n리차드에 따르면 결투가 끝난 그 순간에도 살라딘이 부하들을 죽이고 있었다. 알타이어는 살라딘도 이 전쟁이 끝나기를 원할 것이라고 말한다.\n\n## 표기\n일반적인 한국어 표기는 '살라딘'이다. 어쌔신 크리드 1편과 II 영상의 한글 자막에서는 '살라후딘'으로 적었다.\n\n## 예루살렘의 빈자리\n[[malik|말릭]]에 따르면 살라딘이 없는 사이 [[majd-addin|마아드 아딘]]이 스스로 그 역할을 맡았다. 일꾼들은 살라딘 대신 임명된 자들이 하나같이 때 이른 죽음을 맞았고 그 자리가 한때 서기였던 마아드 아딘에게 넘어갔다고 수군거렸다. [[robert-de-sable|로베르]]는 리차드와 살라딘에게 공동의 적인 [[assassins|암살단]]에 맞서 연합하자고 간청하러 [[arsuf|아수프]]로 갔다.",
        sources: [...at(AC1_MB4A, [202, 213], 479, 2261), ...at(AC1_MB4B, [3127, 3129]), ...at(AC1_MB5A, 325), ...at(AC1_MB6B, [1459, 1473], [1508, 1514]), ...at(AC1_MB4A, 202), ...at(AC1_MB4C, [33, 91]), ...at(AC1_MB4C, 140, [242, 247], 560, 605, 840, 880, 905, 932), ...at(AC1_MB6A, [2271, 2341], [2346, 2365], [2371, 2393])]
      },
      {
        id: "king-richard", title: "리차드 왕", category: "인물",
        aliases: ["리처드 왕", "King Richard"],
        summary: "아크레에서 승리한 뒤 예루살렘으로 남진을 준비하는 왕.",
        body: "## 개요\n[[al-mualim|알 무알림]]은 리차드 왕이 [[acre|아크레]]의 승리에 힘입어 [[jerusalem|예루살렘]]을 향해 남진할 준비를 하고 있다고 말한다. 알 무알림은 [[salahuddin|살라딘]]과 함께 그를 죽이는 것에 반대했다.\n\n## 언급\n게임 화면의 수집품 'King Richard Flag'에도 이름이 나온다.\n\n## 등장\n아크레에서 [[william-of-montferrat|윌리엄]]과 언쟁을 벌인다. 사라센 포로 3000명이 죽은 일로 그를 꾸짖으며 \"설마 내 왕관이라도 원하는가\"라고 묻고, 싸워야 할 전장이 있다며 떠난다.\n\n## 아수프의 결투\n[[altair|알타이어]]와 [[robert-de-sable|로베르]]가 서로를 고발하자 \"이 판단을 나보다 더 현명한 자의 손에 맡기겠다\"며 결투로 정하게 한다. 결투 후 알타이어와 대화하며, 백성들은 자기들이 원하는 것을 모르기에 우리 같은 자에게 의지한다고 말한다. 살라딘이 그 순간에도 부하들을 죽이고 있다며 전장으로 돌아간다.\n\n## 로베르의 간청\n알타이어에 따르면 로베르는 리차드와 살라딘에게 공동의 적인 [[assassins|암살단]]에 맞서 연합하자고 간청하러 [[arsuf|아수프]]로 갔다.",
        sources: [...at(AC1_MB3A, 540), ...at(AC1_MB4A, 196, 213), ...at(AC1_MB4B, 1965, 1997, [2017, 2024]), ...at(AC1_MB6B, [955, 1009], [1414, 1431], [1473, 1530]), ...at(AC1_MB6A, [2271, 2341], [2346, 2365], [2371, 2393])]
      },
      {
        id: "conrad", title: "콘래드", category: "인물",
        aliases: ["Conrad"],
        summary: "몽페라트의 윌리엄의 아들. 리차드 왕과 사이가 나쁘다.",
        body: "## 개요\n[[acre|아크레]]의 [[rafiq|라피크]]에 따르면 [[king-richard|리차드]]와 대부분의 문제에서 의견이 맞지 않는다. 대중 앞에서는 예의를 지키지만 서로에게 악의가 있다는 말이 많다. 아크레의 사라센 포로 거래 이후 티레로 돌아갔다.\n\n## 아버지의 평가\n[[altair|알타이어]]가 [[william-of-montferrat|윌리엄]]이 아크레를 콘래드에게 넘기려 했다고 하자, 윌리엄은 \"내 아들은 왕국은커녕 제 수족도 못 가누는 멍청이\"라고 말한다.\n\n아직 직접 등장하지 않았다.",
        sources: at(AC1_MB4B, [112, 130], [2564, 2571])
      },
      {
        id: "alan-rikkin", title: "앨런 리킨", category: "인물",
        aliases: ["리킨", "Alan Rikkin"],
        summary: "앱스테르고 이메일에 이름이 나오는 인물.",
        body: "## 개요\n이메일로만 등장한다.\n- 레일라 마리노 관련 문의 메일에서 회사 담당자가 그를 참조로 넣었다.\n- [[lucy-stillman|루시]]가 그에게 친구 [[leila-marino|레일라]]에 대한 정보를 요청했다.\n- 그는 [[warren-vidic|비딕]]에게 루시가 또 들쑤시고 있으니 처리하라고 했다.\n\n회사 안에서의 정확한 직책은 아직 나오지 않았다.\n\n## 이메일 원문으로 확인된 것\n- 루시의 메일에 10월 4일까지 자리를 비운다는 자동 답장을 보냈지만, 같은 날 비딕에게 루시를 처리하라는 메일을 따로 보냈다. 비서는 오브리 제이컵스다.\n- 비딕에게 [[desmond|실험체 17]](데스몬드)을 포기하고 다른 실험체를 쓸 수 있다고 압박한다.\n- 실험체 12~16의 기록을 검토한 '분석' 메일을 보내고, \"이해의 아버지께서 성공으로 인도하시길\"이라는 [[templars|템플 기사단]]의 말로 끝맺는다.\n\n## 비딕의 보고 상대 (어쌔신 크리드)\n어쌔신 크리드 1편에서 [[warren-vidic|비딕]]이 진행 상황을 보고하던 이름이 나오지 않은 상대는 어쌔신 크리드 위키에 따르면 리킨이다. 그는 시간이 얼마 없다며 내일 아침까지 진행 보고서를 원했고, 유물들의 위치가 담긴 지도를 얻었다는 비딕의 보고에 각 장소로 팀을 보내 확인하고 나머지도 모두 회수하라고 했다. 데스몬드는 필요한 건 다 얻었다며 죽이라고 했지만, [[lucy-stillman|루시]]가 그의 기억이 필요할 수도 있다고 하자 더 이상 필요 없다고 확신이 들 때 죽이라고 했다.\n\n## 블랙 플래그\n2013년 무렵 [[abstergo|앱스테르고]] 엔터테인먼트의 [[olivier-garneau|올리비에 가노]]에게 전화를 걸었고, 올리비에는 다 잘 되고 있다고 답했다. 영상에서는 '앨런'이라고만 불리며, 앨런 리킨이라는 것은 어쌔신 크리드 위키에 따른다.",
        sources: [...at(AC1_MB3B, 2865), ...at(AC1_MB4C, 1918, 2351), ...at(AC1_MB5B, 2329), ...at(AC1_MS, [2835, 2875], [4184, 4290], [4442, 4485]), ...at(AC1_MB5B, [2055, 2071], [2098, 2132], [2196, 2202]), ...at(AC1_MB7, [1141, 1144], [1160, 1196]), ...at(AC1_MB7, [1195, 1229], 1237), ...at(AC4_P8, [260, 270])]
      },
      {
        id: "jubair", title: "주바이르", category: "인물",
        aliases: ["Jubair"],
        summary: "살라딘의 수석 학자. 다마스쿠스의 글을 불태웠다. 아홉 명의 표적 중 일곱 번째로 처단되었다.",
        body: "## 개요\n[[rafiq|라피크]]에 따르면 [[salahuddin|살라딘]]의 수석 학자다. [[al-mualim|알 무알림]]은 그를 [[damascus|다마스쿠스]]에 있는 [[templars|기사단]]원이라고 말한다.\n\n## 분서\n학자들을 조직해 거리에서 빛과 불꽃, 죄 사함, 새로운 세계를 설교하게 했다. 사악한 자들이 만든 거짓 지식이라며 도시의 모든 글을 모아 불태웠고, 반대하는 학자도 죽였다. 알타이어에 따르면 불 속으로 들어간 것은 책만이 아니라 반대하는 자들도였다.\n\n## 주장\n- 사람들은 스스로보다 글에 더 의존하며, 이것이 사람을 나약하고 멍청하게 만든다.\n- 잉크 방울로 쓰인 단어를 의심 없이 믿지만, 누가 왜 그것을 썼는지는 생각하지 않는다.\n- 불꽃으로부터 '하나의 지혜로 다스려지는, 진실과 통합의 시대'가 탄생할 것이다.\n\n## 최후\n[[altair|알타이어]]에게 암살당한다. \"네가 구하려고 애쓴 책들과 내가 다른 게 뭐지?\"라고 묻고, 십자군과 살라딘의 군대를 부추긴 것도 고대 두루마리였다며 \"나 역시 작은 희생을 만들었다\"고 말한다.",
        sources: at(AC1_MB5A, 218, 325, [338, 343], 1561, [1602, 1611], 1647, 1954, [2077, 2099], 2272)
      },
      {
        id: "sibrand", title: "시브란드", category: "인물",
        aliases: ["Sibrand"],
        summary: "튜턴 기사단의 리더. 아크레 항구를 운영했다. 아홉 명의 표적 중 여덟 번째로 처단되었다.",
        body: "## 개요\n[[al-mualim|알 무알림]]이 남은 [[templars|기사단]]원 두 명 가운데 하나로 꼽은 인물로, [[acre|아크레]]에 있다. [[jubair|주바이르]]가 처단된 뒤 알 무알림은 단 한 사람만이 남았고, 그가 죽으면 [[robert-de-sable|로베르 드 사블레]]가 마침내 상처를 입을 것이라고 말한다.\n\n## 튜턴 기사단의 리더\n아크레 [[rafiq|라피크]]에 따르면 새롭게 [[teutonic-order|튜턴 기사단]]의 리더로 임명되었고, [[venice|베네치아]] 구역에 살며 아크레 항구를 운영한다. 배 100척 가까이를 징발해 해상 봉쇄를 준비했다.\n\n## 공포\n죽음이 다가온다는 사실에 미쳐 가며 공포에 잠식되었다. 부두를 봉쇄하고 그 안에 숨어 배를 기다렸다. 성직자를 암살자로 의심해 죽이며 \"[[william-of-montferrat|윌리엄]]과 [[garnier|가니에르]]는 너무 자신에 차 있어서 목숨을 잃었다\"고 말했다.\n\n## 최후\n[[altair|알타이어]]에게 암살당한다. 죽음 뒤에는 아무것도 없고 \"이 삶이 우리의 전부\"라는 것이 두렵다고 말한다. 자신의 역할은 해상을 봉쇄해 왕과 여왕들이 증원을 보내지 못하게 하는 것이었고, 목적은 사람들을 '신앙의 폭정에서 자유롭게 하는 것'이라고 했다. \"난 명령을 따랐고 대의를 믿었을 뿐이다, 너처럼\"이라는 말을 남긴다.",
        sources: [...at(AC1_MB5A, [212, 215], [2343, 2350], 2438), ...at(AC1_MB5B, 42, 470, [1063, 1069], 1238, [1286, 1293], 1576, [1599, 1617], 1631)]
      },
      {
        id: "teutonic-order", title: "튜턴 기사단", category: "조직",
        aliases: ["Teutonic Order"],
        summary: "시브란드가 리더로 있던 기사단. 아크레 항구를 장악했다.",
        body: "## 개요\n[[acre|아크레]] [[rafiq|라피크]]에 따르면 [[sibrand|시브란드]]가 새롭게 이 기사단의 리더로 임명되었다.\n\n## 아크레에서의 활동\n항구에서는 모든 선박을 비우고 튜턴 기사단의 명령을 따르라는 포고가 들렸다. 영어 음성에 따르면 선장들은 튜턴 기사단 대표에게 출두해 재배치를 받아야 했다.",
        sources: at(AC1_MB5B, 42, 385, 405)
      },
      {
        id: "maria", title: "마리아", category: "인물",
        aliases: ["Maria"],
        summary: "마아드 아딘의 장례에서 로베르 드 사블레 행세를 한 여자. 훗날 알타이어의 아내가 된다.",
        body: "## 개요\n[[majd-addin|마아드 아딘]]의 장례에서 [[robert-de-sable|로베르]]의 갑옷을 입고 대역을 맡았다. 이름은 어쌔신 크리드 1편 영상 업로더의 자막에서 화자 이름 '마리아'로 나온다. 대사 속에서 이름이 불리지는 않는다.\n\n## 알타이어와의 대화\n- 로베르가 도망칠 시간이 필요했고, 기사단은 [[altair|알타이어]]가 올 것을 알았다고 말한다.\n- 로베르는 사라센과 십자군이 힘을 합쳐 [[assassins|암살단]]에 맞서도록 간청하러 [[arsuf|아수프]]로 갔다고 알려 준다.\n- 알타이어가 처치한 '아홉'이 양측의 희생자였으니, 그가 암살단을 공동의 적으로 만들었다고 말한다.\n\n알타이어는 그녀가 표적이 아니라며 살려 준다. \"쫓아올 필요가 없다, 넌 이미 늦었으니\"라는 말을 남긴다. 알타이어는 [[malik|말릭]]에게 \"여자였다. 이상하지, 나도 안다\"며 이 일은 다음에 이야기하자고 한다.\n\n## 데스몬드의 꿈 (어쌔신 크리드 II)\n[[desmond|데스몬드]]가 꾼 꿈에서 [[acre|아크레]]의 탑 꼭대기에 있다가 알타이어와 만나고, 둘은 함께 건초 더미로 떨어진다.\n\n## 알타이어의 아내 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 세 번째 [[masyaf|마샤프]] 열쇠 기억에서 알타이어의 아내로 나온다. 두 아들 [[darim|다림]]과 세프를 두었고, 몽골의 위협에 맞서느라 알타이어와 함께 10년 동안 마샤프를 떠나 있었다. 1228년 마샤프에 돌아와 복수를 원하는 알타이어에게 명예롭게 조직을 되찾아야 한다고 말리고, 30년 전 알타이어가 [[abbas|압바스]]를 남겨 두었기에 암살자들의 존경을 얻었다고 한다. 어떻게 아느냐는 물음에 최고의 이야기꾼과 결혼했다고 답한다. 압바스와 맞서는 자리에서 칼에 찔려 숨진다.\n\n## 목소리\n홀로 남은 말년의 알타이어는 선악과가 무엇을 말하느냐며 그것을 내려놓으라고 애원하던 마리아의 목소리를 떠올렸다.",
        sources: [...at(AC1_MB6A, [1976, 1990], [2000, 2018], [2025, 2058], [2297, 2305]), ...at(AC2_P14, [660, 730]), ...at(ACR_P13, [1214, 1841]), ...at(ACR_P20, [494, 660])]
      },
      {
        id: "arsuf", title: "아수프", category: "장소",
        aliases: ["Arsuf"],
        summary: "로베르 드 사블레가 리차드와 살라딘을 만나러 간 곳.",
        body: "## 개요\n로베르의 대역에 따르면 [[robert-de-sable|로베르]]는 사라센과 십자군이 힘을 합쳐 [[assassins|암살단]]에 맞서도록 간청하러 아수프로 갔다. [[altair|알타이어]]도 그를 쫓아 아수프로 향한다.\n\n## 언급\n어쌔신 크리드 1편 Memory Block 4에서 [[al-mualim|알 무알림]]은 [[salahuddin|살라딘]]이 '무너진 아르수프 성채'에 병력을 모으고 있다고 말했다. 어쌔신 크리드 1편 영상마다 한글 자막 표기가 다르다(아르수프/아수프).\n\n## 결투\n알타이어는 아수프 전장을 뚫고 [[king-richard|리차드 왕]] 앞에 나섰다. 이곳에서 로베르와 결투해 그를 처단했다.",
        sources: [...at(AC1_MB4A, 202), ...at(AC1_MB6A, [2020, 2026], [2386, 2393]), ...at(AC1_MB6B, [834, 902], [1300, 1308])]
      },
      {
        id: "subject-16", title: "실험체 16", category: "인물",
        aliases: ["클레이 카츠마렉", "Subject 16"],
        summary: "데스몬드보다 먼저 애니머스 실험을 받은 것으로 보이는 사람.",
        body: "## 개요\n어쌔신 크리드 1편 엔딩에서 [[desmond|데스몬드]]는 방바닥과 벽에 남은 빛나는 글씨와 그림을 보고, 자신보다 먼저 누가 여기 갇혀 있었는지 묻는다. [[lucy-stillman|루시]]의 보고서는 실험체 16이 '벽의 글씨'를 남겼다고 쓴다.\n\n이름은 아직 나오지 않았다.\n\n## 실험체 17\n데스몬드는 [[animus|애니머스]] 음성에서 '실험체 17'로 불린다.\n\n## 루시의 보고서 (이메일 원문)\n9월 8일 루시가 [[warren-vidic|비딕]]에게 보낸 '실험체 16번' 보고서에 따르면, 애니머스에 오래 노출되어 [[bleeding-effect|혼입 효과]]가 생겼다. 그는 자기 삶과 조상의 삶을 구별하지 못하게 되었고, 그의 방에서 '사건'이 있었다. 그의 조상 하나는 고대 극동의 중요한 사건에 관련된 것으로 보이고, 그가 남긴 벽의 글씨는 일반적인 설명으로는 풀리지 않는다고 한다.\n\n## 다른 실험체\n[[alan-rikkin|리킨]]은 '실험체 12~16'의 애니머스 기록을 검토했다고 쓴다. 실험체 12의 데이터는 필라델피아 프로젝트와 관련이 있다.\n\n## 애니머스 기록 (어쌔신 크리드 II)\n애니머스 화면에 실험체 16의 정보는 '비밀 정보'로 표시된다. 탈출 중 데스몬드는 [[abstergo|앱스테르고]]의 다른 애니머스를 보고 \"16호? [[ezio|에지오]]… 아디…\"라고 중얼거린다.\n\n## 숨겨진 문양 (어쌔신 크리드 II)\n애니머스 2.0에 옮겨진 메모리 코어에 그의 데이터가 들어 있었다. 르네상스 이탈리아 곳곳에 [[glyphs|문양]]을 숨겨 두고, \"우리는 지금까지 속아 왔다\"며 증거를 20개 조각으로 나눠 암호화했다고 말한다. [[rebecca-crane|레베카]]는 앱스테르고 벽에 피로 쓴 징표가 이 문양을 찾으라는 신호였다고 본다.\n\n## 루시가 말한 16호 (어쌔신 크리드 II)\n심할 땐 며칠씩 애니머스 안에 방치되었다. 비딕 박사가 표시해 둔 기록에 따르면 고대 아프리카에서 중동을 거쳐 이탈리아까지 여러 조상을 거쳤고, 마지막에는 이탈리아에 집착했다. 이후 기록 일부는 사라졌다. 데스몬드는 16호가 자기 피로 방을 도배했다고 말한다.\n\n## 열네 번째 문양의 목소리\n기계 속에 갇혀 계속 들어가라고 강요당한다며, 여러 시대의 기억이 뒤섞여 보인다고 말한다. 우리에게 이런 능력이 주어진 건 타고난 핏줄 때문이라고 한다.\n\n## 마지막 문양들의 목소리\n열여덟 번째 문양에서 시대를 넘나드는 고통이 자신을 눌러 온다고 하고, 스무 번째 문양에서는 '루시, 이제 더 기다리는 것은 의미가 없어. 난 떠날 준비가 됐어. 내가 칼을 드는걸 그녀가 보고 있거든'이라고 말한다.\n\n## 앱스테르고 해킹\n네 번째 문양의 목소리는 앱스테르고 중앙 시스템에 들어가는 게 점점 쉬워진다며, 이미 그 시대를 살아 본 것처럼 원하는 자료를 알 수 있다고 말한다.\n\n## 좌표가 된 암호 (어쌔신 크리드: 브라더후드)\n[[shaun-hastings|션]]에 따르면 실험체 16의 파일 끝에 있던 다섯 자리 암호들은 애니머스 안의 좌표와 완벽하게 들어맞는다.\n\n## 클러스터 (어쌔신 크리드: 브라더후드)\n실험체 16은 에지오의 기억 곳곳에 흔적을 남겼고, 이것을 찾으면 '클러스터' 퍼즐이 열린다. 첫 번째 클러스터는 [[pantheon|판테온]]에서 열린다.\n\n## 두 번째와 세 번째 클러스터\n[[colosseum|콜로세움]]의 두 번째 클러스터는 '보이지 않는 손'에 관한 문장과 노동을 담은 사진들, 세나토리오 궁전의 세 번째 클러스터는 1944년 앱스테르고 연설문으로 이어진다.\n\n## 네 번째 클러스터\n[[alviano-barracks|알비아노 막사]]의 네 번째 클러스터는 앨런 튜링과 기계에 관한 퍼즐, 1954년 6월 [[abstergo|앱스테르고]] 통화 기록으로 이어진다.\n\n## 다섯 번째 클러스터\n아벤티노 언덕의 다섯 번째 클러스터는 '난 누구지?'라는 목소리, 칠레와 살바도르 아옌데의 사진들, [[abstergo|앱스테르고]]의 남아메리카 기밀 문서로 이어진다.\n\n## 여섯 번째 클러스터\n[[castel-sant-angelo|산탄젤로 성]]의 여섯 번째 클러스터는 '입력 자료 90%가 사라졌습니다... 함정에 빠졌습니다'라는 목소리, 러시아의 개혁기 사진들, 옐친에게 보낸 편지와 1992년 앱스테르고 통화 기록으로 이어진다.\n\n## 일곱~아홉 번째 클러스터\n[[rosa-in-fiore|피어나는 장미]], 카스트라 프레토리아, 클라우디아 수로의 클러스터에서는 '감정 중추 활성화. 이제 알겠어', '난 혼자다… 난 무섭다', '집에 가고 싶어… 이 어둠 속에 날 두고 가지 마' 같은 목소리가 나온다. 2000년 12월 미국 연방 대법원의 편지, 1985년 9월 앱스테르고 연구부 편지, 컴스태틱과 게리의 통화 기록이 열린다.\n\n## 열 번째 클러스터와 '기적은 실행의 힘이다'\n열 번째 클러스터에서는 '날 죽여!', '시간이 거의 다 됐다, 데스몬드 마일즈. 난 길을 여는 방법을 알고 있다'는 목소리가 나온다. 클러스터를 모두 풀자 나타난 실험체 16은 데스몬드를 실험체 17이라 부르며, 그녀는 당신이 생각하는 그런 여자가 아니고 '에덴. 그녀는… 에덴에 있어. [[eve|이브]]를 찾아. 열쇠. 그녀의 DNA'라고 말한 뒤, 어둠 속에서 자신을 찾으라며 사라진다.\n\n## 애니머스 섬 (어쌔신 크리드: 레벨레이션)\n어쌔신 크리드: 레벨레이션 도입부에서 데스몬드의 지난 이야기를 들려주며, 그의 정신이 산산조각으로 흩어지고 있어 깨어날 방법을 찾지 못하면 영원히 자신을 잃게 될 것이라고 경고한다. 코마에 빠진 데스몬드가 애니머스 속 섬에서 깨어나자 그 앞에 나타나, 동기 결합을 찾아야 몸으로 돌아갈 수 있다고 알려 준다. 자신도 같은 일을 겪었지만 몸은 이미 벌레들의 먹이가 되어 애니머스 안에 남아 있다고 말한다.\n\n## 함께 가고 싶다는 부탁\n레벨레이션에서 데스몬드에게 출구를 찾을 때까지 함께 가게 해 달라며 더는 애니머스 안에 있고 싶지 않다고 하지만, 거절당하자 자신에게도 기회가 있었지만 날려 버렸다고 한다.\n\n## 희생\n레벨레이션에서 애니머스 섬이 삭제되기 시작하자 데스몬드를 끌어안고, 인간은 그저 기억의 집합체가 아니라 우리 삶의 이야기이자 스스로에게 남기는 전설이라고 외친다. 데스몬드를 구하려고 그를 동기 결합 쪽으로 밀어내며 '가!'라고 외친다.\n\n## 잃어버린 기록 (어쌔신 크리드: 레벨레이션)\n레벨레이션의 '잃어버린 기록' 기억에서 실험체 16의 이름이 클레이 카츠마렉으로 나온다. 장례 장면의 묘비에는 'CLAY KACZMAREK August 8, 2012.'가 새겨져 있다.\n\n### 어린 시절과 [[assassins|암살단]]\n어린 클레이는 아버지에게 수업 시간에 좋아하는 직업을 골랐다며 우주 비행사가 되고 싶다고 했고, 아버지는 녀석이 우주 비행사가 되고 싶다며 웃었다. 자라서는 역사 과제를 하던 중 아버지에게 정오에 지붕 타일을 다시 붙이라는 말을 듣는데, 아버지는 공학 학교만 마친 현장 주임의 아들이 1년 만에 6만 달러를 모았다며 그쪽에 돈이 있다고 했다.\n\n[[william-m|윌리엄]]은 클레이에게 '이제 자네에게 주어질 기회는 아무나 받는 게 아니다'라며, 초짜로서 스스로를 증명하면 일원으로 받아 주겠다고 했다. 그는 암살단이 인류의 자유를 훔쳐 가려는 자들로부터 그것을 지키며, 공공 기관이 아니고 명성을 얻으려 하지 않으며 어두운 곳에서 움직인다고 가르쳤다. 또 쉬운 길을 조심하라며 지식은 도전을 통해서만 성장하고, 그들은 교란하려 장애물을 던져 놓겠지만 목표를 놓치지 말라고 했다. 클레이가 스스로의 가치를 입증하자 윌리엄은 오늘부터 신조를 지키는 데 헌신하라며 '우리는 암살자'라고 했다. 윌리엄은 그에게 목표를 달성하고 나면 그곳에서 나오라고 당부하기도 했다.\n\n### 앱스테르고 잠입\n'잃어버린 기록'의 세 번째 기억 '앱스테르고'에서 [[william-m|윌리엄]]은 클레이에게 앱스테르고에 침입해 정보를 모은 뒤 빠져나오라고 한다. 그는 암살단이 수 세기 동안 비밀리에 인간 사회를 조종해 온 [[templars|템플 기사단]]과 전쟁을 치러 왔으며, 앱스테르고가 이 세계를 조종하는 보이지 않는 손의 선두에 서 있다고 설명한다. 클레이가 무엇을 찾아야 하느냐고 묻자, 윌리엄은 [[alan-rikkin|앨런 리킨]]의 컴퓨터에서 '애니머스 프로젝트'라는 프로그램에 대한 정보가 더 필요하다고 한다. 이후 윌리엄은 다음에는 더 깊숙이 침투해야 한다며, 앱스테르고가 인간의 DNA로 무엇을 찾으려는지 알아야 하니 도와주리라 믿는다고 한다.\n\n어린 클레이가 공학 프로그램에 들어갔다고 하자 아버지는 역시 내 아들이라며 기뻐했지만, 학교가 최상급이 아니라며 카츠마렉은 무언가를 만들지 책상 앞에 앉지 않는다고 했다. 클레이는 그곳에 엄청난 프로그래밍 부서가 있다고 맞섰다. 기억 속에서는 누군가 클레이에게 동료들에게 우리 세션에 대해 말한 적이 있느냐고 묻고, 클레이는 아니라고 답한다.\n\n### 앱스테르고 잠입과 [[juno|주노]]\n'잃어버린 기록'의 네 번째 기억 '스파이'에서, 윌리엄은 2011년 2월 1일에 클레이를 앱스테르고의 이탈리아 연구소에 실험체로 잠입시키기로 하고, 안에 있는 루시가 그를 애니머스에 접속하게 하고 빼내 주기로 한다. 비딕은 그를 실험체 16이라 부르며 애니머스 세션을 강요하고, 선악과와 에지오 아디토레에 대해 알아내려 한다. 다섯 번째 기억 '혼입 효과'에서는 주노가 나타나 에덴의 일을 보여 주고 데스몬드 마일즈를 도우라고 하지만 클레이는 거절한다. 그는 아버지에게 윌리엄, 레베카와 함께 가속기에서 일할 때보다 훨씬 좋은 일을 하고 있다고 했지만, 아버지는 돈 이야기만 했다.\n\n### 진실\n'잃어버린 기록'의 여섯 번째 기억 '진실'에서 클레이는 앱스테르고의 메인프레임에 들어가, 비딕이 데스몬드 마일즈를 다음 실험체로 찾았고 루시가 템플 기사단의 명령을 따르고 있다는 것을 엿듣고 '함정이야'라고 한다.\n\n### 여정의 끝\n'잃어버린 기록'의 마지막 기억에서 클레이는 주노에게 데스몬드 마일즈를 돕겠다고 답하고, 애니머스는 그의 DNA와 메모리 업로드를 마친 뒤 클레이 카츠마렉 구조를 격리한다. 기억 끝에는 '목요일, 1월 27일, 2011년. 2:00 PM'의 음성 메시지가 재생된다. 아버지는 너무 오래 서로 대화가 없었다며, 뒷문을 고치고 있고 여기를 훨씬 멋지게 만들려고 애쓰고 있으니 전화하라며, 네가 건강하길 빈다고 남긴다.\n\n### 잃어버린 기록의 문서들\n'잃어버린 기록'에는 클레이와 관련된 문서들이 남아 있다.\n- 어머니의 이메일: 해럴드 카츠마렉 앞으로 온 메일에서 어머니는 클레이가 일을 잘 하고 있다는 소식을 들었다고 하고, 럼주와 콜라를 마시고서야 이 이야기를 꺼낸다고 한다. 클레이처럼 해럴드를 용서할 수 없으며, 남편과 아들 두 남자아이를 돌보는 삶을 견딜 수 없다며 이 글을 읽을 때면 자신은 이미 떠났을 것이라고 쓴다.\n- 정신과 의사의 노트: 2007년 1월부터 2008년 4월까지 한 환자를 진료한 기록이다. 동료의 비판을 견디지 못하는 완벽주의, 아버지에 대한 감정을 동료들에게 돌리는 모습이 적혀 있다. 2007년 8월에는 갑자기 자신감을 보이고, 9월에는 '개인적인 이유'로 직장을 그만둔 뒤 새로운 직장의 훈련이 핵심이라고 주장했다. 2008년 4월에는 환자가 노트를 보여 달라고 했고, 의사는 잃어버린 서류 보관함 열쇠를 찾아야 한다고 적었다.\n\n### 백도어\n모든 판독 조각을 모으면 클레이는 아버지에게 '제가 있어야 할 곳과 목적을 찾았으니 걱정하지 마세요. 제가 도와줘야 하는 사람이 있어요. 무슨 일이 일어났든 아버지 잘못이 아니에요. 항상 사랑해요'라는 메시지를 보낸다. 이어 '관리자 권한 구성 클레이 카츠마렉', '작업 성공'이라는 표시가 뜬다.\n\n### 데이터베이스 카드\n레벨레이션의 애니머스 데이터베이스 카드 '실험체 16'에서 그는 데스몬드를 '17호'라 부르며 자신을 소개한다. 그는 이 꼴이 되기 전에 애니머스와 시뮬레이션 능력을 이용해 자신을 복제한 인공지능을 만들었고, 복제품 두 다스를 데이터뱅크 여기저기에 심어 두었다고 한다. 소문에 따르면 루시의 파트너이자 암살자였던 진짜 클레이는 스스로 손목을 그어 죽었다. 그는 데스몬드와 자신이 아주 먼 친척으로, 가계도 어딘가에서 섞였고 둘 다 에지오가 남긴 것에 연관되어 있다고 한다. 데스몬드는 여러 놀라운 혈통의 집합점이지만 자신은 데스몬드가 밟고 지나가야 하는 징검다리였을 뿐이라고 말한다.\n\n### 애니머스 기록 보관소\n'잃어버린 기록'은 'ACCESSING ANIMUS ARCHIVES', 'FRAGMENTED MEMORY LOCATED: CLAY KACZMAREK', 'DATE: OCTOBER 10, 2012.'라는 화면으로 시작하며, '앱스테르고는 실험체라고 알려진 17명을 대상으로 애니머스 프로그램의 실험을 진행해 왔다. 이 이야기는 실험체 16호의 이야기이다'라는 문구가 이어진다.\n\n## 현대의 언급 (어쌔신 크리드 III)\n레베카는 실험체 16과 무슨 일이 있었는지는 몰라도 데스몬드의 인내심이 늘었다고 했다. 레베카가 실험체 16호라고 하자 데스몬드는 실험체가 아니라 클레이라고 바로잡았다.\n\n## 애니머스 섬의 대화 (어쌔신 크리드: 레벨레이션)\n데스몬드가 구역 밖을 헤매고 다녀서 애니머스가 오류 방지 프로그램처럼 그를 찾아 다시 끌고 온 것이라고 설명했다. 데스몬드에게 도망친 것, 부모를 떠난 것, 생산적인 척하며 어려운 결정을 피한 것을 후회하느냐고 물었다.\n\n## 데스몬드의 메모\n[[desmond|데스몬드]]의 녹음 메모에 따르면, 데스몬드가 애니머스의 검은 방에서 깼을 때 클레이가 그곳에 앉아 조금씩 복구되는 중이었다. [[lucy-stillman|루시]] 이야기를 할 때 몹시 아파했고, 사라지기 직전 자신이 보고 겪은 기억을 데스몬드에게 넘겼다. 클레이는 [[adam|아담]]과 이브의 탈출, 초대 문명과 인류의 전쟁, [[minerva|미네르바]]·주노·[[jupiter|티니아]]의 계산을 봤다고 한다.\n\n## 데스몬드의 메모 1\n[[desmond|데스몬드]]는 녹음 메모에서 애니머스에서 클레이를 만났다며, 클레이가 16번 실험체였으니 자기 전임자인 셈이라고 했다. 클레이는 삭제되기 직전 자기가 배운 것과 본 것을 데스몬드에게 넘겨주었다. 데스몬드가 떠난 뒤 [[william-m|윌리엄]]이 클레이를 훈련시켰고, 클레이는 윌리엄을 진짜로 우러러봤다고 한다.",
        sources: [...at(AC1_MB7, [1290, 1313], 1684), ...at(AC1_MB1, 506), ...at(AC1_MS, [5010, 5020], 4450, 4460), ...at(AC2_P1, [428, 449], [734, 740]), ...at(AC2_P4, [440, 532]), ...at(AC2_P14, [90, 112], [330, 400]), ...at(AC2_P17, [1500, 1570]), ...at(AC2_P31, [860, 880]), ...at(AC2_P7, [873, 878]), ...at(ACB_P3, [1776, 1800]), ...at(ACB_P4, [1961, 2345]), ...at(ACB_P5, [664, 1764]), ...at(ACB_P8, [1691, 2072]), ...at(ACB_P10, [275, 931]), ...at(ACB_P15, [202, 1064]), ...at(ACB_P32, [71, 2391]), ...at(ACB_P33, [70, 2098]), ...at(ACR_P1, [202, 590]), ...at(ACR_P6, [47, 98]), ...at(ACR_P19, [65, 109]), ...at(ACR_P26, [46, 1585]), ...at(ACR_P27, [15, 1571]), ...at(ACR_P28, [10, 2106]), ...at(ACR_P29, [360, 802]), ...at(ACR_P30, [11, 1665]), ...at(ACR_P31, [35, 907]), ...at(ACR_MS, [1465, 2440]), ...at(AC3_P11, [24, 186]), ...at(AC3_P27, [2160, 2382]), ...at(ACR_P3, [14, 163]), ...at(ACR_P16, [21, 212]), ...at(AC4_P15, [120, 340]), ...at(AC4_P28, [650, 800])]
      },
      {
        id: "bleeding-effect", title: "혼입 효과", category: "기술",
        aliases: ["Bleeding Effect", "출혈 효과"],
        summary: "애니머스에 오래 노출되어 조상의 기억과 현실의 기억이 섞이는 현상.",
        body: "## 개요\n[[lucy-stillman|루시]]의 보고서(이메일 원문)에 따르면 [[animus|애니머스]]에 오래 노출되면 유전 구조에 'Bleeding Effect'가 생긴다. 유전 기억과 실시간 기억이 섞여 자기 삶과 조상의 삶을 구별하지 못하게 된다. 어쌔신 크리드 1편 영상의 한글 자막은 '혼입 효과'라고 옮겼다.\n\n## 사례\n- [[subject-16|실험체 16]]이 이 효과로 무너졌고, 그의 방에서 '사건'이 있었다.\n- 루시는 이것이 다중 인격이나 망상 장애와 비슷하며, 전생을 경험한다는 사람들이 자연스럽게 이런 일을 겪는 것일 수 있다고 본다. 증상은 사람마다 달라도 결국 정신을 잃는다고 한다.\n- 어쌔신 크리드 1편 엔딩에서 [[desmond|데스몬드]]가 방의 빛나는 글씨를 본 것도, 업로더 자막은 이 효과 때문으로 추측한다.\n\n## 훈련에 쓰기 (어쌔신 크리드 II)\n[[lucy-stillman|루시]]는 이 효과를 이용하면 데스몬드가 조상 [[ezio|에지오]]가 수년간 익힌 것을 며칠 만에 배울 수 있다고 말한다. 조상의 기억뿐 아니라 기술까지 흘러들어 온다고 한다.\n\n## 부작용 (어쌔신 크리드 II)\n[[rebecca-crane|레베카]]에 따르면 애니머스 안에 너무 오래 있으면 인지능력의 퇴화, 일시적인 환영, 다중 인식 문제가 생기고 실제와 가상을 구분하지 못하게 될 수 있다. 이후 데스몬드는 애니머스 밖에서 이상한 것들을 보고, 잠든 사이 [[altair|알타이어]]가 되는 꿈을 꾼다.\n\n## 에지오의 기술 (어쌔신 크리드 II 엔딩)\n은신처 습격 때 데스몬드는 에지오에게서 익힌 기술로 경비병들을 맨손과 칼로 쓰러뜨린다.\n\n## 사원 (어쌔신 크리드 III)\n[[grand-temple|사원]]의 빛으로 된 문 앞에서 데스몬드는 아버지 대신 옛날 차림의 [[james-holden|제임스 홀덴]]을 보고 쓰러진다. [[william-m|윌리엄]]은 사원이 혼입효과를 일으켜 데스몬드가 쓰러지고 발작을 일으켰다고 설명한다.\n\n## 다니엘 크로스\n레베카에 따르면 크로스는 처음 만났을 때부터 혼입 효과의 징후를 보였고, 애니머스 없이도 과거와 현재를 오가며 가끔 폭력적으로 변했다. 많은 치료법으로 증상을 제어했다고 생각했지만 그는 [[abstergo|앱스테르고]]에 돌아가 버렸다.",
        sources: [...at(AC1_MS, [5010, 5020]), ...at(AC1_MB7, 1674), ...at(AC2_P1, [880, 910], [1140, 1180]), ...at(AC2_P14, [59, 90], [305, 320], [495, 730]), ...at(AC2_P33, [130, 230]), ...at(AC3_P1, [627, 655]), ...at(AC3_P27, [2160, 2382])]
      },
      {
        id: "eye-abstergo-satellite", title: "아이-앱스테르고 위성", category: "기술",
        aliases: ["Eye-Abstergo", "위성", "저궤도 송신기"],
        summary: "앱스테르고가 12월 21일로 발사를 미룬 '올인원 통신 위성'. 실제로는 유물을 위한 송신기다.",
        body: "## 겉으로 알려진 것\n[[abstergo|앱스테르고]] 뉴스 메일에 따르면 아이-앱스테르고는 새 올인원 통신 위성을 막판 조정 때문에 12월 21일까지 미뤘고, 이전 세대보다 빠르고 안정적인 데이터 전송을 내세운다. [[alan-rikkin|리킨]]은 이를 '통화 품질 개선' 때문이라고 보도자료를 내겠다고 쓴다.\n\n## 실제 목적\n- [[lucy-stillman|루시]]의 비밀 메일: '유물을 위한 저궤도 송신기'이며 5년 전 조건 반응 실험의 연장이고, 성공하면 그들이 모든 것을 지배한다.\n- 리킨의 '분석' 메일: 위성이 일의 상당 부분을 해 주겠지만, 그 효과에 면역이거나 보호받는 자들은 따로 처리해야 한다.\n- 리킨은 감시가 심해졌으니 21일에 꼭 발사해야 한다고 쓴다.\n\n## DIA 사고\n덴버 국제공항(DIA)의 사고로 적어도 20명이 죽었고, 루시는 그곳을 발사지나 조립지로 본다. 리킨의 메일에서는 'DIA 위성 사고'로 [[temple-treasure|에덴의 조각]] 2번을 잃었다고 한다.\n\n## 발사 연기 (어쌔신 크리드 III)\n2012년 12월 19일 [[shaun-hastings|션 헤이스팅스]]의 메일에 따르면, 앱스테르고의 눈 발사는 무기한 연기되었다. [[warren-vidic|비딕]]의 죽음과 에덴의 사과가 아직 우리 손에 있어 그들은 날짜를 맞출 수 없었고 그들을 지휘할 사람도 없어서, 그 인공위성의 위협에서는 일단 벗어났다.\n\n## 발사 장소 (어쌔신 크리드: 브라더후드)\n2012년 고위 암살자들은 [[templars|템플 기사단]]의 위성 발사에 대한 정보를 모으느라 바빴고, 미국과 중국, 러시아의 시설 몇 군데로 가능성이 좁혀졌지만 아직 확실한 실마리는 없었다.",
        sources: [...at(AC1_MS, [2540, 2577], [3380, 3465], [3640, 3660], [4255, 4290], [4442, 4485]), ...at(AC3_P30, [85, 120]), ...at(ACB_P3, [1518, 1800])]
      },
      {
        id: "ezio", title: "에지오 아디토레 다 피렌체", category: "인물",
        aliases: ["에지오", "에지오 아우디토레", "Ezio Auditore da Firenze", "Ezio"],
        summary: "데스몬드의 조상. 어쌔신 크리드 II에서 애니머스로 따라가는 인물.",
        body: "## 개요\n[[lucy-stillman|루시]]가 [[desmond|데스몬드]]의 훈련을 위해 찾아낸 조상이다. 루시는 에지오의 발자취를 따라가면 그가 했던 모든 것을 배울 수 있다고 말한다. 어쌔신 크리드 II 영상의 게임 한글 자막은 '아디토레'로 적는다.\n\n## 탄생\n아디토레 가문에서 태어났다. 아버지는 그를 안고 \"너는 아디토레 가문의 사내란다. 너는 용사로 태어났어!\"라고 말하고, '에지오 아디토레 다 [[florence|피렌체]]'라는 이름을 지어 준다. 부모의 이름은 어쌔신 크리드 II 영상에서 나오지 않는다.\n\n## 1476년의 에지오\n피렌체에서 형 [[federico|페데리코]]와 어울리며 [[vieri-de-pazzi|비에리 데 파치]] 일당과 싸우고, [[cristina|크리스티나]]를 몰래 찾아가는 혈기 왕성한 청년이다. 아버지는 그런 모습이 젊을 때 자신과 똑같다고 한다. 아버지 일을 도와 [[lorenzo-medici|로렌조 메디치]]에게 서류를 전하고, 은행 일을 배우는 중이다.\n\n## 가족\n[[auditore-family|아디토레 가문]] 문서를 보라.\n\n## 가문의 몰락\n아버지와 형제들이 체포된 뒤 아버지의 숨겨진 상자에서 로브와 검을 꺼내 입는다. 우베르토를 믿고 서류를 맡기지만, 재판에서 배신당해 가족이 처형되는 것을 지켜본다. 이후 반역자의 한패로 쫓긴다.\n\n## 첫 번째 복수\n산타 크로체에서 [[uberto-alberti|우베르토]]를 처단하고, 아디토레 가문은 끝나지 않았다고 외친다. 이후 어머니와 누이를 데리고 [[monteriggioni|몬테리지오니]]의 [[mario-auditore|마리오 삼촌]]에게 향한다.\n\n## 암살자의 길\n몬테리지오니에서 삼촌 마리오에게 아버지가 암살자였다는 사실을 듣고 훈련을 받는다. 처음엔 스페인으로 떠나려 했지만 비에리를 처단하고, [[templars|템플 기사단]]의 수장 [[rodrigo-borgia|로드리고 보르지아]]와 맞서기로 한다. 아버지의 명단을 따라 템플 기사단원들을 처리하겠다고 한다.\n\n## 파치 음모를 막다\n두오모에서 부상한 로렌조 데 메디치를 구해 저택까지 데려가고, 베키오 궁전에서 [[francesco-de-pazzi|프란체스코 데 파치]]를 처단한다.\n\n## 음모자 추적\n로렌조에게서 파치 음모자들의 이름을 듣고, [[leonardo|레오나르도]]에게 독 칼날을 받는다. 몬테리지오니에서 마리오에게 회피를 배운다.\n\n## 음모자 처단\n[[san-gimignano|산 지미냐노]] 일대에서 [[francesco-salviati|살비아티]], [[stefano-da-bagnone|스테파노 다 바뇨네]], [[baroncelli|바론첼리]]를 차례로 처단하며 [[jacopo-de-pazzi|야코포]]의 행방을 캐묻는다.\n\n## 야코포의 최후\n[[antonio-maffei|마페이]]를 처단한 뒤 야코포를 미행해 템플 기사단의 모임을 엿본다. 두건 쓴 인물이 야코포를 찌른 뒤, 병사들과 싸우며 야코포의 최후를 맞이하게 한다.\n\n## 베네치아로 가는 길\n로렌조에게 메디치의 망토를 받고, 레오나르도와 함께 [[venice|베네치아]]로 향하다 습격을 받는다. 레오나르도를 먼저 보내고 혼자 싸운 뒤 [[forli|포를리]]에 이른다.\n\n## 카테리나\n통행권이 없어 베네치아행 배를 타지 못하던 중 강둑에 고립된 [[caterina|카테리나]]를 보트로 데려오고, 그녀 덕분에 배에 오를 수 있게 된다.\n\n## 베네치아\n1481년 레오나르도와 베네치아에 도착한다. 화살 맞은 [[rosa|로사]]를 구하고, 도둑 길드의 [[antonio|안토니오]]와 손잡아 [[emilio|에밀리오]]의 배신자들을 처치한다.\n\n## 세타 궁전\n붙잡힌 도둑들을 구출하고, 안토니오와 함께 궁수로 변장해 세타 궁전을 습격한다. 에밀리오 디 파르마를 처단하고 [[carlo-grimaldi|카를로 그리말디]]의 이름을 알아낸다.\n\n## 바바리고 사촌 형제의 음모\n카를로 그리말디와 [[silvio-barbarigo|실비오]]를 미행하다가, 바바리고 사촌 형제와 두건 쓴 '주군'이 [[mocenigo|몬체니고 도제]]를 독살하려는 계획을 엿듣는다.\n\n## 비행 기계와 두칼레 궁전\n레오나르도의 비행 기계를 타고 불길을 따라 두칼레 궁전으로 날아가지만, 몬체니고 도제는 이미 독살된 뒤였다. 도제 살해 누명을 쓰고, 카를로 그리말디를 처단한 뒤 달아난다.\n\n## 마르코 바바리고\n1486년 축제 기간에 [[teodora|테오도라]]의 도움을 받아 축제 경기를 치르고, [[dante|단테]]에게서 황금 가면을 훔쳐 파티에 들어간다. 도제 [[marco-barbarigo|마르코 바바리고]]를 처단한다.\n\n## 아르세날레\n곧 도제가 될 [[agostino-barbarigo|아고스티노 바바리고]]를 만나고, 실비오에게 맞설 군대를 모으려 [[bartolomeo|바르톨로메오 드 알비아노]]를 찾아가 철창에서 구해 낸다.\n\n## 실비오와 단테\n바르톨로메오의 부하들을 구해 내고, 아르세날레 작전으로 실비오 바바리고와 단테 모로를 처단한다. 실비오가 사이프러스로 떠나려 했다는 사실을 알게 된다.\n\n## 암살단 입단\n1488년, 아버지와 형제들이 죽은 지 10년 되는 생일에 모든 음모가 로드리고 보르지아의 [[vault|지하금고]] 찾기였다는 것을 깨닫는다. 베네치아에서 로드리고와 맞서고, 마리오 일행이 모두 암살자였다는 사실을 알게 된 뒤 [[assassins|암살단]]에 입단한다.\n\n## 포를리\n1488년 [[temple-treasure|에덴의 조각]]을 지키러 포를리로 가지만, [[orsi|오르시 일당]]의 공격을 받는다. 카테리나를 호위하고 요새를 지킨다.\n\n## 빼앗긴 선악과\n1488년 포를리에서 카테리나의 아이들을 구하고 체코 오르시를 처단하지만, 검은 옷의 수도사에게 선악과를 빼앗긴다. [[girolamo-riario|리아리오]]의 지도를 받고 그 수도사가 사보나롤라라는 단서를 얻는다.\n\n## 1497년 피렌체\n선악과를 되찾으러 피렌체로 돌아와, [[savonarola|사보나롤라]]를 따르는 선동자들을 하나씩 처치한다.\n\n## 선동자 처치\n항구, 논밭, 거리에서 사보나롤라를 따르는 선동자들을 차례로 처치한다.\n\n## 피렌체 시민들에게\n사보나롤라의 화형 뒤 군중 앞에서, 22년 전 바로 이 자리에서 가족이 죽는 걸 봐야 했고 복수심에 빠질 뻔했지만 동료들 덕분에 깨달음의 길을 찾았다고 말한다. 어떤 책이나 스승도 정답을 줄 수 없으니 스스로 길을 개척하라고 연설한다.\n\n## 지하금고와 미네르바\n역사 자료로 지하금고가 [[rome|로마]]에 있다는 걸 알아내고 바티칸에 잠입한다. 로드리고를 꺾고도 목숨은 거두지 않으며, 지팡이와 선악과로 지하금고를 열어 [[minerva|미네르바]]를 만난다. 미네르바는 에지오를 통해 데스몬드에게 말을 건넨다.\n\n## 브라더후드 데이터베이스\n어쌔신 크리드: 브라더후드의 데이터베이스 카드에 따르면 생년월일은 1459년, 직업은 암살자다. 아버지와 형제들이 처형된 뒤 피렌체에서 사라진 10대 시절의 에지오는 역사에 기록되어 있지 않지만, 어머니 마리아, 여동생 [[claudia|클라우디아]]와 함께 마리오 삼촌의 투스카니 빌라로 도망쳤다는 사실은 밝혀졌다. 그곳에서 암살자 훈련을 받고, 처형의 배후에 있던 템플 기사단의 지도자 로드리고 보르지아에게 접근하려고 주변 인물을 한 명씩 처리했다. 삼촌과 다른 암살자들의 도움으로 바티칸 지하의 고대 금고를 열어 신에게 다가가려는 로드리고의 계획을 알아냈고, 로드리고를 무찌른 뒤 홀로 금고에 들어가 미네르바의 영상과 대화를 나눴다.\n\n## 바티칸을 빠져나오다\n1499년 12월 지하금고를 나와 마리오와 함께 시스티나 예배당을 지나 탈출한다. 로마의 지붕 위에서 선악과를 마리오에게 건넨다.\n\n## 멘토 (어쌔신 크리드: 브라더후드)\n1503년 [[tiber-island|티베르 섬]]의 은신처에서 [[machiavelli|마키아벨리]]가 에지오를 암살단의 우두머리인 멘토로 세운다. 같은 자리에서 클라우디아를 암살단에 받아들인다.\n\n## 체자레의 체포와 떠남 (어쌔신 크리드: 브라더후드)\n1503년 12월 암살자들과 함께 [[cesare-borgia|체자레]]의 병력을 물리치고, 교황 율리우스 2세의 명으로 체자레가 체포되는 것을 지켜본다. 선악과로 체자레의 말이 헛소리가 아니었음을 알게 되자, 형제단은 자신이 없어도 살아남을 수 있다며 길을 떠나기로 한다.\n\n## 체자레의 최후 (어쌔신 크리드: 브라더후드)\n1507년 3월 [[viana|비아나]]에서 선악과로 체자레를 찾아내 쓰러뜨리고 성벽 아래로 던진다. 진정한 지도자는 자기가 다스리는 백성에게 힘을 실어 준다고 말한다. 이어 선악과를 빛나는 고대 통로 안에 두고 나온다.\n\n## 앱스테르고의 기록\n템플 기사단이 운영하는 앱스테르고가 만든 기록이라 템플 기사단 쪽 관점에서 쓰였다. 2013년 [[abstergo|앱스테르고]]의 유물 기록에는 [[altair|알타이르]]가 에지오에게 기억 정보를 전달하려고 메모리 봉인을 사용했다고 적혀 있다. '역사 속의 위인' 기록은 [[rodrigo-borgia|로드리고 보르지아]]가 숙적 에지오의 비방에 오랫동안 시달렸다고 소개한다.\n\n## 시장 분석 (어쌔신 크리드 IV)\n템플 기사단이 운영하는 앱스테르고가 만든 기록이다. 2013년 1월 15일 앱스테르고의 시장 분석은 에지오가 암살단에 빠져 미덕을 잃고 악을 수동적으로 받아들였으며, 고향을 멀리 떠나 타락한 신조를 퍼뜨렸다고 했다. 여전히 호색한의 모습이 남은 완벽한 선동가라며 개발하기에 위험한 인물이라고 결론지었다.",
        sources: [...at(AC2_P1, [490, 531], [894, 910]), ...at(AC2_P2, [10, 12], [992, 1046], [1525, 1550]), ...at(AC2_P3, [710, 770], [1106, 1131]), ...at(AC2_P5, [581, 615], [967, 1000]), ...at(AC2_P6, [739, 775], [954, 990], [1875, 1921], [2009, 2055]), ...at(AC2_P8, [503, 645], [1196, 1330]), ...at(AC2_P9, [76, 142], [1647, 1715], [1908, 2048]), ...at(AC2_P10, [121, 300], [952, 1042], [1365, 1440]), ...at(AC2_P11, [544, 690], [960, 1190], [1300, 1585]), ...at(AC2_P12, [110, 180], [813, 1155], [1150, 1300]), ...at(AC2_P13, [646, 885]), ...at(AC2_P15, [8, 12], [549, 625], [1669, 1762], [1897, 1930]), ...at(AC2_P16, [135, 720], [1540, 1615], [1726, 1760]), ...at(AC2_P17, [373, 975]), ...at(AC2_P19, [765, 915], [1420, 1460], [1590, 1751]), ...at(AC2_P20, [670, 1680], [2230, 2400]), ...at(AC2_P21, [155, 225], [1400, 1832]), ...at(AC2_P22, [600, 915], [1560, 1931]), ...at(AC2_P23, [28, 200], [1196, 1360], [1640, 1787]), ...at(AC2_P25, [57, 80], [140, 290], [1160, 1466]), ...at(AC2_P26, [160, 870], [985, 1310]), ...at(AC2_P27, [124, 335], [476, 1364]), ...at(AC2_P28, [130, 1790]), ...at(AC2_P29, [1341, 1430]), ...at(AC2_P32, [229, 430], [1829, 2325]), ...at(ACB_P1, [445, 465], [540, 720], [875, 905]), ...at(ACB_P26, [1929, 2152]), ...at(ACB_P28, [513, 836]), ...at(ACB_P29, [7, 850]), ...at(AC4_P15, [984, 1000], [1340, 1365]), ...at(AC4_P27, [415, 459])]
      },
      {
        id: "shaun-hastings", title: "션 헤이스팅스", category: "인물",
        aliases: ["션", "Shaun Hastings"],
        summary: "암살단의 정보 창고(전자 도서관)를 관리하는 사람.",
        body: "## 개요\n숨은 거처에서 7년 만에 돌아온 [[lucy-stillman|루시]]를 환영한다. [[desmond|데스몬드]]를 '그 악명 높은 17호'라고 부른다.\n\n## 하는 일\n- 정보 창고, 곧 전자 도서관을 관리한다. 데스몬드가 [[animus|애니머스]]에서 사람, 장소, 사건을 만나면 데이터베이스를 만들어 둔다.\n- 다른 암살자들을 전술적으로 지원한다. 그는 \"거기 있는 사람들은 수행하는 임무가 있고, 작은 것 때문에 목숨이 왔다 갔다 한다\"고 말한다.\n\n일을 방해받는 걸 싫어해 데스몬드에게 \"안녕 데스몬드, 꺼져 줄래\"라고 한다.\n\n## 몬테리지오니 (어쌔신 크리드: 브라더후드)\n에지오의 불안한 상태가 데스몬드에게 전이되어 메모리가 불안정해진 것일 수 있다고 보고, 승합차를 숨기고 데스몬드에게 전력을 끌어오는 일을 알려 준다. [[sanctuary|성소]] 벽의 숫자 1419, 1420, 1421을 조사하고, [[subject-16|실험체 16]]의 다섯 자리 암호가 애니머스 안의 좌표라는 것을 알아낸다.\n\n## 은신처의 이메일 (어쌔신 크리드: 브라더후드)\n요구르트를 먹었다는 의심에 헌신적인 동료에게 근거 없는 누명을 씌운다며 실망했다고 하고, [[rebecca-crane|레베카]]가 [[templars|템플 기사단]]이라고 받아친다. 레베카의 MP3 플레이어를 찾았다는 메일을 보낸다.\n\n## 일회용 패드 암호\n[[machiavelli|마키아벨리]]가 [[ezio|에지오]]에게 넘겨준 암호는 고유한 일회용 보안키가 있는 암호라 비밀번호 없이는 해독할 수 없다고 설명한다. 독립선언문의 단어에서 첫 글자만 따서 암호화한 문서는 독립선언문 없이는 풀 수 없다는 비유를 든다.\n\n## 세계 각지의 동료들 (어쌔신 크리드: 브라더후드)\n데스몬드에게 모스크바, 상파울루, 오사카 팀의 소식을 전한다. 모스크바 팀은 다른 [[temple-treasure|에덴의 조각]]에 대한 단서를 쫓고, 상파울루 팀은 정보가 새는 낌새가 있어 본부가 조사 중이며, 오사카 팀은 잠수를 타고 있다. 스칸디나비아인 후손인지 확인하려고 애니머스에 잠깐 들어가 보고 싶다고 루시에게 부탁한다.\n\n## 72의 비밀\n성소 벽의 1419, 1420, 1421이 '거룩한 네 글자', 곧 하나님의 72가지 이름이 기록된 모세 5경의 절을 가리키며, [[colosseum|콜로세움]] 건설도 72년에 시작되었다는 것을 알아내 신전 문의 암호를 푼다.\n\n## 키드 선장의 보물\n[[ratonhnhaketon|코너]]가 오크 섬에서 찾은 물건이 아마 최초 문명의 개인 방패로, 금속을 밀어내는 강력한 전자기장 때문에 [[william-kidd|키드]]가 무적이라고 불렸을 것이라고 했다.\n\n## 사원 (어쌔신 크리드 III)\n2012년 10월 31일 일행과 함께 사원에 도착했다. 빛으로 된 문을 보고 도면으로 보아 저것이 텅 비게 되면 종말이 시작되는 대비책 같은 것이라고 했다. 11월 9일 메일에서 [[william-m|윌리엄]]이 외교적인 사람은 아니지만 데스몬드를 무척 신경 쓰며 그가 16호와 함께 있을 때도 곁을 떠나지 않았다고 썼다. 첫 동력원이 필요하다며 데스몬드를 내보냈고, 11월 11일 메일에서 코너가 영혼의 여정에서 쓴 구체가 최초 문명의 것으로 시간을 계산하는 기능을 가진 것 같다고, 같은 날 저녁에는 [[minerva|미네르바]]와 [[jupiter|티니아]]는 어떻게 됐을까 궁금해했다. [[juno|주노]] 같은 존재가 아직 살아 있다면 최소한 7만 5천 살에서 8만 살이라는 건데 말도 안 된다고 했다. 다른 동력원을 찾아 레베카에게 항공편을 부탁했고, 정치가들이 창시자들의 의도를 들먹이는 것을 비판하며 [[george-washington|워싱턴]]과 [[thomas-jefferson|제퍼슨]] 같은 사람이 노예를 부리면서 자유와 평등을 위해 평생을 바친 건 극도의 위선이라고 했다. 윌리엄이 잡혀간 곳이 데스몬드를 잡아 두었던 이탈리아의 그곳이라고 알렸다. 사원에 만나를 만드는 기계가 있었다며 맛은 종이 맛이었다고 하고, 태양의 플레어가 점점 커지고 있다고 전했다. 클레이가 워싱턴을 템플 기사단이라고 한 것은 워싱턴이 선악과와 접촉했던 일을 가리키며 코너와 상관없는 훨씬 나중의 일이라고 추측했다. 12월 19일 메일에서 [[abstergo|앱스테르고]]의 눈 발사가 무기한 연기되었지만 사원의 문이 열릴 때까지 48시간도 안 남았다고 썼다.\n\n## 코마에 빠진 데스몬드 (어쌔신 크리드: 레벨레이션)\n레베카에게 루시의 장례가 이미 치러져 [[rome|로마]] 외곽의 작은 묘지에 묻혔다고 전했다. [[william-m|윌리엄]]이 데스몬드와 루시가 친구 이상으로 가까웠느냐고 묻자 루시가 데스몬드를 좋아했다고 자신에게 말했다고 했다. 윌리엄에게 그곳이 어디인지 알고 있지 않느냐고 물었고, 일행이 환자와 함께 로마로 돌아가는 의료팀으로 위장하자 자신은 신경외과 의사냐고 물었다.\n\n## 은신처 (어쌔신 크리드 II)\n데스몬드에게 르네상스 이탈리아 곳곳에서 찾은 이상한 문양을 조사해 달라고 부탁했다. 애니머스의 부작용은 제어만 잘하면 그리 나쁘지 않겠지만 지금까지 제대로 제어한 사람은 없었다고 했다. 지하 납골당의 석상을 보고 아디토레 빌라에 있던 것과 똑같다며 [[assassin-tombs|암살단의 무덤]] 중 하나를 찾은 것 같다고 했다. 은신처가 습격당하자 레베카와 함께 장비를 화물차로 옮겼고, [[vault|지하금고]]의 영상에 대해 사이비 과학처럼 들리지만 최초 문명을 이룬 이들에게 분명 끔찍한 일이 벌어졌고 미네르바가 두 번째 재앙이 내려올 것을 암시한 듯하다고 했다.\n\n## 몬테리지오니의 은신처 (어쌔신 크리드: 브라더후드)\n전화선이 없어 밖의 팀들과 연락하지 못한다고 했고, [[caterina|카테리나 스포르차]]가 [[florence|피렌체]]로 돌아가 자기 땅을 돌려 달라고 청원했지만 실패하고 그 뒤 폐렴으로 죽었다고 알려 주었다. 루시가 '기적은 실행의 힘이다'의 뜻을 묻자 허무주의에 대한 단상 같은 거냐고 했다.\n\n## 사원의 메일 (보충)\n2012년 10월 30일 데스몬드의 복귀를 축하하며 데이터베이스는 겉모습 말고는 변한 게 없다고 썼다. 11월 1일 [[haytham-kenway|헤이덤]]의 부적이 열쇠 역할을 하는 에덴의 조각이라고 했고, 같은 날 맞춤법 검사기가 영국식 철자를 미국식으로 바꾼다고 투덜댔다. 11월 20일 앱스테르고가 추적한 전력 공급원 대부분을 먼저 가져갔다고 썼고, 11월 28일에는 사람들이 숭배하는 미국 건국자들도 노예를 두고 성차별을 했다고 꼬집었다.\n\n## 블랙 플래그: 커피 판매대\n2013년 무렵 앱스테르고 엔터테인먼트 로비의 커피 판매대에서 일하며 이 일은 자기 기술보다 한참 낮다고 투덜댔다. [[rebecca-crane|레베카]]에게는 다음부터 공짜 커피는 없다고 했다.\n\n## 앱스테르고 해킹 (어쌔신 크리드 IV)\n2013년 11월 [[rebecca-crane|레베카]]와 함께 앱스테르고 엔터테인먼트의 분석가에게 연락해, 클라우드 서버 깊숙이 해킹하려고 [[john-abstergo-it|존]]을 골랐으며 존이 분석가에게 3급 보안 인가를 줬다고 밝혔다. 분석가가 원한다면 해킹을 계속하자고 했다.",
        sources: [...at(AC2_P1, [953, 976], [1000, 1065]), ...at(ACB_P3, [110, 125], [1230, 1300], [1548, 1575], [1776, 1800]), ...at(ACB_P11, [120, 170]), ...at(ACB_P14, [70, 100]), ...at(ACB_P23, [70, 310]), ...at(ACB_P30, [110, 165]), ...at(AC3_P34, [1661, 1690]), ...at(AC3_P1, [334, 642]), ...at(AC3_P4, [36, 455]), ...at(AC3_P11, [24, 186]), ...at(AC3_P15, [19, 792]), ...at(AC3_P19, [17, 680]), ...at(AC3_P23, [23, 1294]), ...at(AC3_P27, [18, 815]), ...at(AC3_P27, [870, 2382]), ...at(AC3_P30, [55, 120]), ...at(ACR_P3, [14, 163]), ...at(ACR_P6, [14, 140]), ...at(ACR_P16, [21, 212]), ...at(ACR_P19, [11, 109]), ...at(AC2_P4, [8, 26], [412, 470], [503, 532], [540, 605]), ...at(AC2_P14, [51, 112]), ...at(AC2_P7, [2253, 2270]), ...at(AC2_P33, [0, 250]), ...at(AC2_P33, [250, 335]), ...at(ACB_P6, [6, 315]), ...at(ACB_P20, [6, 105], [130, 200], [215, 272]), ...at(ACB_P33, [1498, 2098]), ...at(AC3_MOD, [962, 965], [1684, 1720], [3080, 3085], [4444, 4480]), ...at(AC4_P8, [500, 560]), ...at(AC4_P27, [274, 358])]
      },
      {
        id: "rebecca-crane", title: "레베카 크레인", category: "인물",
        aliases: ["레베카", "Rebecca Crane"],
        summary: "암살단의 애니머스 2.0을 돌보는 사람.",
        body: "## 개요\n숨은 거처에서 [[desmond|데스몬드]]를 맞는다. [[lucy-stillman|루시]]가 가져온 [[abstergo|앱스테르고]]의 메모리 코어를 받고, 그 데이터로 코드를 합치겠다고 한다.\n\n## 애니머스 2.0\n자신이 돌보는 '공주님'이 [[animus|애니머스]] 2.0이라고 말한다. [[templars|템플 기사단]]은 돈은 훨씬 많아도 열정도 경쟁력도 없어서, 자신이 그들보다 더 좋은 결과물을 더 빨리 뽑아낸다고 자랑한다.\n\n## 노출 수준 프로그램\n애니머스에 새 프로그램을 설치해, [[ezio|에지오]]가 얼마나 노출되어 있는지 익명 수준부터 완전 노출 수준까지 보여 주게 했다.\n\n## 메모리 속의 메모리 (어쌔신 크리드: 브라더후드)\n에지오가 1507년쯤 P.O.E.를 숨겼지만 그 DNA 서열에 접속하면 에지오가 다른 것을 기억하는 것 같다고 하고, [[abstergo|앱스테르고]]가 휴대전화 기지국으로 지상을 감시하고 있어 곧 들킬 거라고 걱정한다. [[sanctuary|성소]]에 애니머스를 다시 설치하고 V.R. 훈련 프로그램을 더한다. 메모리는 게놈에 기록된 순서대로 되살려야 한다고 설명한다.\n\n## 애니머스 경험\n자신도 한 번 애니머스에 들어가 봤는데, 조상이 프러시아 용병이라 총만 쏘다가 지루해 죽을 뻔했다고 말한다.\n\n## 은신처의 이메일 (어쌔신 크리드: 브라더후드)\n루시에게 데스몬드가 자는 도중에 크게 소리를 지르고 점점 심해지고 있다고 알린다. 루시의 요구르트가 사라지자 [[shaun-hastings|션]]이 둘 다 먹었다고 한다. 작은 검은색 MP3 플레이어를 잃어버려 모두에게 찾아 달라는 메일을 보낸다.\n\n## 암살단에 들어오기 전\n암살자들이 처음 접촉해 왔을 때 전자공학 전문가를 만나고 있었다고 한다. 애니머스의 번역 소프트웨어는 아직 버그가 많아, 이탈리아어는 가끔씩만 오류가 생기지만 독일어나 프랑스어는 조심해야 한다고 말한다.\n\n## 사원 (어쌔신 크리드 III)\n2012년 10월 31일 [[william-m|윌리엄 마일즈]], 데스몬드, 션과 함께 사원에 도착했다. 데스몬드가 [[constantinople|콘스탄티노폴리스]]에 있는 동안 애니머스의 소프트웨어를 업데이트했고, 데스몬드가 현장에 나가면 지역 보안 시스템을 해킹해 서로 연락하자고 했다. 11월 5일 메일에서 데스몬드의 건강 상태를 최우선으로 확인하고 있다며, [[subject-16|실험체 16]]과 무슨 일이 있었는지는 몰라도 데스몬드의 인내심이 늘었다고 썼다. 첫 동력원을 찾으러 나가는 데스몬드에게 앱스테르고가 우리를 찾고 있을 텐데 괜찮겠느냐고 걱정하며 원격 조종 카메라를 건넸다. 사원에서 누가 감시하는 것 같은 느낌을 떨칠 수 없다고 했고, [[minerva|미네르바]]가 에지오에게 한 것처럼 우리에게 말하는 것인지 궁금해했다. 루시는 선택을 했지만 크로스는 달랐다며, 앱스테르고가 크로스에게 끔찍한 짓을 저질렀다고 했다. 크로스는 처음 만났을 때부터 [[bleeding-effect|혼입 효과]]의 징후를 보였다고 했고, 윌리엄이 앱스테르고에 잡혀갔다는 소식을 데스몬드에게 알렸다. 12월 12일 메일에서는 열쇠를 못 찾거나 때를 놓치면 어쩌나 걱정하며 살고 싶다고 썼다.\n\n## 코마에 빠진 데스몬드 (어쌔신 크리드: 레벨레이션)\n[[william-m|윌리엄]]과 함께 코마에 빠진 데스몬드를 지키며, 그를 이 상태로 유지할 수 있는 것은 며칠, 기껏해야 일주일 정도라고 했다. 선악과를 살펴보는 윌리엄을 '빌'이라 부르며 불안해했고, 데스몬드는 그것을 쓸 수 있다고 생각하느냐고 물었다. 전용 제트기를 빌려 공항에서 션을 기다렸다. CPU는 거의 쉬고 있는데 시스템 모니터가 규칙적으로 요동치며 때로 85퍼센트까지 올라간다고 알렸고, 데스몬드의 뇌가 폭죽 다발처럼 빛나고 있다며 놀랐다. 마지막에 데스몬드의 박동이 안정되고 그가 움직인다고 외쳤다.\n\n## 은신처 (어쌔신 크리드 II)\n애니머스 안에 너무 오래 있으면 부작용이 생길 수 있다며, 인지능력의 퇴화, 일시적인 환영, 다중 인식 문제가 생기고 실제와 가상을 구분하지 못하게 될 수 있다고 알려 주었다. [[assassin-tombs|암살단의 무덤]]에 들어가는 방법을 찾아냈으니 무덤이 있는 곳을 데이터베이스에 표시해 두겠다고 했다. 은신처가 습격당하자 장비를 화물차로 옮겼고, 가는 길에도 애니머스를 쓸 수 있게 준비해 두었다.\n\n## 몬테리지오니의 은신처 (어쌔신 크리드: 브라더후드)\n지금은 전력이 괜찮지만 전선이 석기시대 유물 같다고 했고, 애니머스 복제품은 루시가 앱스테르고에서 보내 준 논리회로로 만들었다고 데스몬드에게 알려 주었다. 메일로 하얀색의 평범한 승합차가 건너편에 이틀째 서 있다가 사라졌다며 주위를 잘 살피라고 알렸다. 데스몬드가 클러스터를 모두 풀자 엄청난 양의 데이터가 보인다며 이상해했다. 성소의 문은 손잡이 없이 음성으로 열리게 되어 있다고 분석했고, 성소 벽의 문양이 [[vault|지하금고]] 문에 있는 문양과 같다고 했지만 전기가 끊겨 에지오의 메모리를 스캔해 암호를 찾을 수 없게 되었다.\n\n## 사원의 메일 (보충)\n2012년 10월 30일 데스몬드가 잠시 '갔었던' 사이에 애니머스 구동 시스템을 업그레이드했다며 조준, 자유 질주, 날씨 시스템, 빠른 이동, 지도 등 바뀐 점을 메일로 알렸다. 11월 19일에는 사원이 너무 춥다며 난로나 외투라도 있었으면 좋겠다고 하소연했다.\n\n## 앱스테르고 엔터테인먼트 (어쌔신 크리드 IV)\n2013년 무렵 앱스테르고 엔터테인먼트 몬트리올 본부의 로비에 택배원 차림으로 나타나 안내 데스크에서 소포를 받아 갔다.\n\n## 블랙 플래그: 커피 판매대\n2013년 무렵 앱스테르고 엔터테인먼트 로비의 커피 판매대에서 [[shaun-hastings|션]]을 만나 그의 커피가 형편없다고 놀렸다. 신입 분석가에게서 [[desmond|데스몬드]]의 시신 회수에 관한 영상 파일을 넘겨받았다. 이번에는 션이 그녀를 레베카라고 불렀다.\n\n## 앱스테르고 해킹 (어쌔신 크리드 IV)\n2013년 11월 [[shaun-hastings|션]]과 함께 분석가에게 연락해, 존을 이용해 앱스테르고를 해킹했다고 밝혔다.",
        sources: [...at(AC2_P1, [969, 998], [1184, 1220]), ...at(AC2_P5, [1010, 1030]), ...at(ACB_P3, [54, 80], [1630, 1750]), ...at(ACB_P6, [120, 140]), ...at(ACB_P11, [45, 170]), ...at(ACB_P14, [140, 185]), ...at(AC3_P1, [334, 941]), ...at(AC3_P4, [36, 455]), ...at(AC3_P11, [24, 186]), ...at(AC3_P15, [19, 668]), ...at(AC3_P19, [17, 680]), ...at(AC3_P27, [18, 815]), ...at(AC3_P27, [2160, 2382]), ...at(AC3_P30, [55, 120]), ...at(ACR_P1, [202, 210], [314, 336], [365, 590]), ...at(ACR_P3, [14, 163]), ...at(ACR_P6, [14, 140]), ...at(ACR_P19, [11, 109]), ...at(ACR_P21, [100, 445]), ...at(AC2_P14, [51, 112]), ...at(AC2_P7, [2253, 2270]), ...at(AC2_P33, [0, 250]), ...at(AC2_P33, [250, 335]), ...at(ACB_P20, [6, 105], [130, 200], [215, 272]), ...at(ACB_P23, [8, 420]), ...at(ACB_MS, [4328, 4352]), ...at(ACB_P33, [1498, 2098]), ...at(ACB_P30, [0, 170]), ...at(AC3_MOD, [910, 960], [3066, 3075]), ...at(AC4_P2, [150, 172]), ...at(AC4_P8, [500, 560]), ...at(AC4_P27, [274, 358])]
      },
      {
        id: "auditore-family", title: "아디토레 가문", category: "조직",
        aliases: ["아디토레", "아우디토레 가문", "Auditore"],
        summary: "에지오가 태어난 피렌체의 가문.",
        body: "## 가족 (1476년)\n- 아버지 [[giovanni-auditore|지오반니]]\n- 어머니 [[maria-auditore|마리아]]\n- 형 [[federico|페데리코]]\n- [[ezio|에지오]]\n- 여동생 [[claudia|클라우디아]]\n- 막내 동생 [[petruccio|페트루치오]]\n\n## 평판\n[[vieri-de-pazzi|비에리 데 파치]]는 \"아디토레 가문은 항상 허풍이 심하지만 말뿐\"이라고 비꼰다. 파치 가문과 사이가 나쁘다.\n\n## 22년 뒤\n에지오는 [[savonarola|사보나롤라]]의 화형 뒤, 딱 22년 전 바로 이 광장에서 가족들이 죽는 것을 봐야 했다고 말한다.",
        sources: [...at(AC2_P2, [427, 432], [1029, 1046], [1213, 1225], [1484, 1500], [1674, 1680], [1812, 1820], [1953, 1960]), ...at(AC2_P29, [1341, 1355])]
      },
      {
        id: "giovanni-auditore", title: "지오반니 아디토레", category: "인물",
        aliases: ["지오반니", "Giovanni Auditore"],
        summary: "에지오의 아버지.",
        body: "## 개요\n[[ezio|에지오]]의 아버지다. 은행 일을 하며 [[lorenzo-medici|로렌조 메디치]]와 서류를 주고받는다. 친구 [[uberto-alberti|우베르토 알베르티]]는 그를 '지오반니'라고 부른다.\n\n## 증인\n어머니 [[maria-auditore|마리아]]에 따르면 [[francesco-de-pazzi|프란체스코 데 파치]]의 혐의에 대한 증거를 가진 유일한 사람이라 증언하게 될 것이다.\n\n## 체포와 처형\n협력자들과 서류를 주고받으며 무언가를 준비하다 체포되어 베키오 궁전 감옥에 갇힌다. 이런 일이 올 줄은 알았지만 이렇게 빠를 줄은 몰랐다고 말한다. 에지오에게 사무실의 숨겨진 상자와 우베르토에게 줄 서류를 맡기지만, 재판에서 우베르토에게 배신당해 [[federico|페데리코]], [[petruccio|페트루치오]]와 함께 처형된다.\n\n## 암살자였던 아버지\n[[mario-auditore|마리오]]에 따르면 지오반니는 암살자였다. 에지오에게는 이를 숨겼다. 그 사건 전까지 동생 마리오와 함께 [[codex|코덱스]] 암호문을 찾아 해독해 왔다.\n\n## 프란체스코를 가둔 일\n[[shaun-hastings|션]]의 데이터베이스에 따르면, 지오반니는 프란체스코가 메디치를 제거하려는 것을 눈치채고 그를 감옥에 가두었다. 하지만 [[templars|템플 기사단]]이 손을 써 풀려났다. 로렌조는 지오반니를 명예와 신의를 아는 좋은 사람이었다고 말한다.\n\n## 아버지의 글\n[[bartolomeo|바르톨로메오]]는 트로이 목마 같은 속임수가 마음에 들지 않는다며, 에지오의 아버지가 쓴 '사람들이 서로 속이지 않는 날이 올 것이다'라는 글을 떠올렸다.",
        sources: [...at(AC2_P2, [992, 1046], [1192, 1241], [1377, 1393]), ...at(AC2_P3, [5, 26], [537, 594], [1053, 1110]), ...at(AC2_P6, [780, 790], [2132, 2145]), ...at(AC2_P8, [617, 627], [700, 712]), ...at(ACB_P22, [946, 1497])]
      },
      {
        id: "maria-auditore", title: "마리아 아디토레", category: "인물",
        aliases: ["Maria Auditore"],
        summary: "에지오의 어머니.",
        body: "## 개요\n[[ezio|에지오]]의 어머니다. 화가 [[leonardo|레오나르도]]는 그녀를 '마리아 님'이라 부른다. 레오나르도의 그림을 사러 작업실에 간다.\n\n## 대화\n에지오에게 자신을 표현할 무언가를 찾아보라고 권한다. [[vieri-de-pazzi|비에리]]와 싸운 일을 알고 있으며, [[francesco-de-pazzi|프란체스코 데 파치]]가 사람을 죽일 만큼 나쁜 사람이었는지는 몰랐다고 말한다.\n\n## 체포 이후\n경비들이 집에 들이닥쳤을 때 저항하다 큰 충격을 받는다. 하녀 [[annetta|아네타]]가 [[claudia|클라우디아]]와 함께 자기 언니 집으로 데려간다.\n\n## 침묵\n클라우디아에 따르면 집을 떠난 이후로 한마디도 하지 않는다. 에지오, 클라우디아와 함께 [[florence|피렌체]]를 떠난다.\n\n## 몬테리지오니\n클라우디아에 따르면 여전히 한마디도 하지 않고, 밤낮으로 [[petruccio|페트루치오]]가 모으던 깃털만 보고 있다. 페트루치오의 죽음을 받아들이지 못하는 것 같다.\n\n## 로마로 (어쌔신 크리드: 브라더후드)\n[[claudia|클라우디아]]와 함께 피렌체에 가지 않고 [[rome|로마]]로 와서 [[ezio|에지오]]를 만난다. 클라우디아가 [[rosa-in-fiore|피어나는 장미]]를 맡는 것을 반대하는 에지오에게 다른 방법이 있느냐고 묻는다.\n\n## 몬테리지오니를 떠나며\n1500년 로마로 떠나는 에지오에게 적들을 물리치되 [[assassins|암살단]]이 누구를 위해 싸우는지 잊지 말라고 당부했다.",
        sources: [...at(AC2_P2, [1317, 1393], [1484, 1525]), ...at(AC2_P3, [302, 326]), ...at(AC2_P5, [1242, 1250], [1454, 1495]), ...at(AC2_P6, [1106, 1120]), ...at(ACB_P8, [803, 862]), ...at(ACB_P2, [1620, 1913])]
      },
      {
        id: "federico", title: "페데리코 아디토레", category: "인물",
        aliases: ["페데리코", "Federico Auditore"],
        summary: "에지오의 형.",
        body: "## 개요\n[[ezio|에지오]]의 형이다. 다리 위 패싸움에 나타나 \"내 어린 동생이 이제 싸우는 법을 배웠나 보러 왔다\"며 함께 싸운다. 여자들과 와인에 돈을 다 써서 치료비도 없다.\n\n## 지붕 위에서\n에지오와 교회 지붕까지 달리기 시합을 하고, 좋은 삶을 살고 있다며 절대 변하지 않기를 바란다.\n\n## 최후\n1476년 아버지, [[petruccio|페트루치오]]와 함께 체포되어 처형된다.\n\n## 크리스티나 (브라더후드의 기억)\n1476년 에지오에게 한 여자를 가리키며, 남자들은 대부분 예쁜 여자 앞에서 주눅 들기 마련이니 용기를 내 말을 거는 사람이 미인을 차지한다고 부추겼다.",
        sources: [...at(AC2_P2, [155, 175], [265, 274], [532, 607]), ...at(AC2_P3, [281, 300], [1106, 1110]), ...at(ACB_P34, [8, 381])]
      },
      {
        id: "claudia", title: "클라우디아 아디토레", category: "인물",
        aliases: ["클라우디아", "Claudia Auditore"],
        summary: "에지오의 여동생.",
        body: "## 개요\n[[ezio|에지오]]의 여동생이다. 결혼을 약속했던 [[duccio|두치오]]가 바람을 피운다는 소문에 상처받는다. 에지오는 \"넌 그 녀석을 사랑했다고 믿었을 뿐\"이라며 두치오를 찾아간다.\n\n## 체포 이후\n아버지와 형제들이 끌려간 뒤 어머니와 함께 [[annetta|아네타]]의 언니 집으로 피한다.\n\n## 가족의 죽음을 알게 됨\n은신처에서 에지오에게 아버지와 형제들의 소식을 묻고, 그들이 죽었다는 말에 믿지 못한다. 에지오는 어머니를 잘 돌봐 달라고 부탁한다.\n\n## 몬테리지오니\n빌라에 머물기 싫다며 집에 가고 싶어 한다. 어머니가 한마디도 하지 않고 [[petruccio|페트루치오]]가 모으던 깃털만 보고 있다고 에지오에게 털어놓는다.\n\n## 빌라 장부\n삼촌의 지시로 빌라 수리 장부와 금고를 맡는다. 아버지가 계셨으면 책상에서 일하게 하지 않았을 거라며 투덜댄다.\n\n## 브라더후드 데이터베이스\n어쌔신 크리드: 브라더후드의 데이터베이스 카드에 따르면 생년월일은 1461년, 직업은 학생, 귀족이다. [[giovanni-auditore|지오반니]]와 마리아의 셋째 아이이자 장녀로 [[florence|피렌체]] 상류 사회에서 어린 시절을 보냈다. 아버지와 형제들이 살해된 뒤 에지오, 어머니와 함께 [[monteriggioni|몬테리지오니]]로 달아났다. 에지오가 복수를 시작하는 동안 기운을 잃은 어머니를 돌보았고, 몇 달 뒤 빌라의 재정을 맡으면서 여행을 다니는 에지오를 금전적으로 지원했다. 그녀의 보살핌 속에 마을은 발전했지만, 클라우디아는 사랑하는 세상과 단절된 채 지냈다. 1495년 7월 그녀는 '에지오의 모험담을 들으면 왜 나는 그렇게 살 수 없는지만 생각하게 돼. 이건 내가 어린 시절부터 꿈꿨던 삶이 아니야. 오빠는 나를 정말 세심하게 돌봐 주지만, 난 이 감옥에서 매일 절망을 마주할 뿐이야'라는 가슴 아픈 말을 남겼다.\n\n## 몬테리지오니를 떠나다\n습격 때 에지오에게서 [[mario-auditore|마리오 삼촌]]이 돌아가셨다는 말을 듣고, 어머니를 모시고 피렌체로 떠난다.\n\n## 피어나는 장미 (어쌔신 크리드: 브라더후드)\n[[florence|피렌체]]로 가지 않고 [[maria-auditore|어머니]]와 함께 [[rome|로마]]로 와서 [[ezio|에지오]]를 돕겠다고 한다. [[madam-solari|솔라리 마담]]이 죽자 [[mario-auditore|마리오]] 삼촌의 가게를 몇 년이나 운영했다며 [[rosa-in-fiore|피어나는 장미]]를 맡겠다고 나선다. 에지오가 혼자 해야 할 거라고 하자 20년 동안 늘 혼자였다고 답한다.\n\n## 협력자들의 보고\n[[caterina|카테리나]]가 다음 주에 [[castel-sant-angelo|카스텔로]]의 감옥으로 옮겨질 거라고 알리고, [[cesare-borgia|체자레]]와 [[rodrigo-borgia|로드리고]]가 마리오 삼촌의 죽음에 대가를 치러야 한다고 말한다.\n\n## 칼을 든 클라우디아\n매춘부들이 [[juan-borgia|물주]]의 돈을 가지고 돌아올 때 뒤를 밟아 피어나는 장미에 들이닥친 보르지아 경비병들을 단검으로 처치한다. 다시 하라고 해도 할 수 있다는 클라우디아에게 에지오는 제법 아디토레 가문답다고 한다.\n\n## 암살단 입단\n[[tiber-island|티베르 섬]]의 은신처에서 에지오의 권유로 [[assassins|암살단]]에 들어온다.\n\n## 에지오의 편지 (어쌔신 크리드: 레벨레이션)\n1511년부터 1512년까지 에지오는 [[masyaf|마샤프]]를 찾아가는 여정을 클라우디아에게 편지로 알렸다. [[acre|에이커]]에서 마샤프로 가는 길이 위험하다는 경고를 들었다는 것, 마샤프가 이미 [[templars|템플 기사단]]에게 점령당했고 도서관에 들어가려면 [[niccolo-polo|니콜로 폴로]]가 숨긴 열쇠가 필요하다는 것, [[constantinople|콘스탄티노폴리스]]와 [[yusuf-tazim|유수프]], 열쇠와 지도를 찾고 [[sofia-sartor|소피아]]의 도움을 받는다는 것, [[suleiman|쉴레이만]]과 친분을 맺고 [[janissaries|예니체리]] 안의 템플 기사단을 조사한다는 것, [[manuel-palaiologos|마누엘 팔라이올로고스]]를 의심한다는 것, [[cappadocia|카파도키아]]로 가며 [[cristina|크리스티나]]가 죽은 뒤 메말랐던 마음에 사랑이 돌아온 것 같다는 것, [[ahmet|아메드 왕자]]가 흑막이었다는 것을 차례로 썼다. 마지막 편지에서는 소피아와 함께 에이커에 있으며 다섯 개의 마샤프 열쇠를 가지고 내일 마샤프로 떠나 아버지의 잊혀진 꿈을 실현할 생각이라고 썼다.\n\n## 피어나는 장미의 일\n솔라리 마담이 죽자 마리오 삼촌의 가게를 몇 년이나 운영했다며 매음굴을 맡겠다고 나섰다. 물주에게 돈을 빌린 평의원 [[egidio-troche|에지디오 트로케]]를 캄피돌리오에서 찾아보라고 알렸고, 추기경 한 명에게 '압력'을 넣어 체자레가 시골에서 템플 기사단 추기경들을 만날 계획을 알아냈다.",
        sources: [...at(AC2_P2, [1674, 1699], [1778, 1786]), ...at(AC2_P3, [302, 326]), ...at(AC2_P5, [1233, 1305]), ...at(AC2_P6, [710, 715], [1106, 1120]), ...at(AC2_P7, [58, 115]), ...at(ACB_P2, [150, 163], [1820, 1880]), ...at(ACB_P8, [803, 982]), ...at(ACB_P12, [116, 170]), ...at(ACB_P21, [34, 105]), ...at(ACB_P26, [1929, 2080]), ...at(ACR_P2, [53, 225]), ...at(ACR_P4, [12, 63]), ...at(ACR_P7, [13, 62]), ...at(ACR_P10, [17, 60]), ...at(ACR_P12, [12, 63]), ...at(ACR_P14, [14, 63]), ...at(ACR_P17, [12, 76]), ...at(ACR_P18, [17, 76]), ...at(ACR_P20, [11, 84]), ...at(ACB_P8, [803, 862], [941, 982]), ...at(ACB_P18, [105, 135], [230, 757]), ...at(ACB_P28, [226, 513])]
      },
      {
        id: "petruccio", title: "페트루치오 아디토레", category: "인물",
        aliases: ["페트루치오", "Petruccio Auditore"],
        summary: "에지오의 막내 동생. 몸이 아프다.",
        body: "## 개요\n[[ezio|에지오]]의 막내 동생이다. 아파서 침대에서 쉬어야 하는데 밖에 나와 있다. 에지오에게 깃털을 모아 달라고 하고, 왜 필요한지는 때가 되면 말해 주겠다고 한다.\n\n## 최후\n1476년 아버지, [[federico|페데리코]]와 함께 체포되어 처형된다.",
        sources: [...at(AC2_P2, [1953, 1960], [2122, 2130]), ...at(AC2_P3, [281, 300], [1100, 1110])]
      },
      {
        id: "cristina", title: "크리스티나 베스푸치", category: "인물",
        aliases: ["크리스티나", "Cristina"],
        summary: "젊은 에지오가 사랑한 피렌체의 여인. 1498년 사보나롤라의 부하들에게 죽는다.",
        body: "## 개요\n[[ezio|에지오]]가 밤에 찾아가 함께 밤을 보낸다. 아침에 그녀의 아버지가 에지오를 발견하고 경비병을 부른다. 형 [[federico|페데리코]]와 아버지도 이 일을 알고 있다.\n\n## 크리스티나의 기억 (어쌔신 크리드: 브라더후드)\n브라더후드에서 되살아난 에지오의 기억에 따르면, 1476년 [[federico|페데리코]]의 부추김으로 말을 걸었다가 퇴짜를 놓지만, [[vieri-de-pazzi|비에리 데 파치]]에게서 자신을 구해 준 에지오에게 이름을 알려 준다. 데이터베이스 카드에는 '크리스티나 베스푸치'로 나온다. 같은 해 가족을 잃은 에지오가 장례를 치르도록 돕고, 함께 떠나자는 그를 가족 때문에 따라가지 못한 채 펜던트를 받는다.\n\n## 맨프레도와의 결혼\n1478년 [[florence|피렌체]]로 돌아온 에지오에게 아버지의 재촉으로 [[manfredo|맨프레도]]와 약혼했다고 알린다. 에지오는 도박 빚으로 죽을 뻔한 맨프레도를 구하고 좋은 남편이 되라고 다짐을 받는다. 1486년 [[venice|베네치아]] 축제에서 가면을 쓴 에지오와 재회하지만, 자신은 에지오밖에 없었다며 다시는 찾지 말라고 한다.\n\n## 죽음\n1498년 [[savonarola|사보나롤라]]의 부하들에게 쫓기다 치명상을 입고, 에지오의 품에서 펜던트를 보이며 숨을 거둔다.\n\n## 에지오의 편지 (어쌔신 크리드: 레벨레이션)\n1512년 에지오는 [[claudia|클라우디아]]에게 크리스티나가 죽고 나서 마음 어딘가가 메말라 있었지만 이제 사랑이 돌아온 것 같다고 고백했다.",
        sources: [...at(AC2_P2, [627, 640], [679, 745], [992, 1010]), ...at(ACB_P34, [8, 1651]), ...at(ACR_P17, [12, 76])]
      },
      {
        id: "duccio", title: "두치오", category: "인물",
        aliases: ["Duccio"],
        summary: "클라우디아와 결혼을 약속했지만 바람을 피운 남자.",
        body: "## 개요\n[[claudia|클라우디아]]와 결혼을 약속했지만 다른 여자에게 반지를 선물한다. 그 여자의 아버지는 '아디토레보다 훨씬 나은 사람을 찾을 수 있다'고 했다고 한다. [[ezio|에지오]]에게 혼이 난다.\n\n## 다시 만난 두치오 (어쌔신 크리드: 브라더후드)\n1506년 [[rome|로마]] 부두에서 다 빈치 그림을 사들인 [[florence|피렌체]] 상인으로 에지오와 다시 마주친다. 클라우디아를 모욕하다 에지오에게 쓰러지고, 그림의 행방을 털어놓는다.\n\n## 콘스탄티노플 (어쌔신 크리드: 레벨레이션)\n1511년 [[constantinople|콘스탄티노플]] 부두에서 [[sofia-sartor|소피아]]에게 수작을 걸다가 에지오를 보고 '악마'라며 달아난다. 에지오는 그를 몇 년 전 여동생에게 집적댔던 놈이라고 소개한다.",
        sources: [...at(AC2_P2, [1768, 1829]), ...at(ACB_P35, [2043, 2459]), ...at(ACR_P11, [63, 120])]
      },
      {
        id: "vieri-de-pazzi", title: "비에리 데 파치", category: "인물",
        aliases: ["비에리", "Vieri de' Pazzi"],
        summary: "파치 가문의 젊은이. 아디토레 가문과 앙숙이다.",
        body: "## 개요\n[[auditore-family|아디토레 가문]]의 이름을 모욕하고 불행을 떠넘겼다는 이유로 [[ezio|에지오]] 일당과 패싸움을 벌인다. 에지오의 여동생을 들먹이며 도발한다.\n\n## 아버지\n아버지 [[francesco-de-pazzi|프란체스코 데 파치]]는 사람을 죽인 혐의로 감옥에 있다. 에지오의 어머니는 비에리도 그 일로 괴로울 것이라고 말한다.\n\n## 매복\n[[monteriggioni|몬테리지오니]]로 가는 에지오 가족을 막아서지만 [[mario-auditore|마리오]]에게 쫓겨난다. 이후 에지오 때문에 몬테리지오니를 계속 괴롭힌다.\n\n## 산 지미냐노\n[[san-gimignano|산 지미냐노]]의 성문을 닫고 템플 기사단원들과 계획을 나눈다. 마리오도 동생이 있는 곳으로 보내 주겠다고 한다.\n\n## 최후\n에지오에게 처단된다. 마리오가 그의 몸에서 나온 프라 지오콘도의 편지를 에지오에게 준다. 편지에 따르면 경솔하고 아랫사람을 다치게 했지만, 사실은 아버지의 관심을 받고 싶어 했다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 [[florence|피렌체]]에서 두 번째로 유명한 은행 가문의 막내다. 아버지 돈을 무기와 진귀한 동물과 옷에 탕진했고, 경쟁심이 강해 보트, 승마, 달리기 시합을 모두 조작했다. 혹시라도 지면 상대 가족을 집으로 초대해 저녁을 대접했는데, 그게 승리자와 그 가족의 최후의 만찬이 되곤 했다.\n\n## 연도\n빌라 아우디토레 미술관의 초상화 설명에는 1477년에 죽었다고 나오지만, 위키에 따르면 1478년 4월 14일 [[san-gimignano|산 지미냐노]]에서 죽었다.\n\n## 크리스티나 (브라더후드의 기억)\n1476년 [[cristina|크리스티나]]의 집 앞에서 그녀를 괴롭히다 끼어든 에지오와 맞섰다.",
        sources: [...at(AC2_P2, [55, 98], [670, 690], [1192, 1205], [1356, 1370]), ...at(AC2_P6, [29, 125], [995, 1000], [1703, 1745], [1875, 1921], [2068, 2108]), ...at(AC2_P6, [1022, 1065]), ...at(AC2_P6, [1875, 1900]), ...at(ACB_P34, [8, 381])]
      },
      {
        id: "francesco-de-pazzi", title: "프란체스코 데 파치", category: "인물",
        aliases: ["프란체스코", "Francesco de' Pazzi"],
        summary: "비에리의 아버지. 두오모에서 줄리아노 데 메디치를 죽였고, 에지오에게 처단되었다.",
        body: "## 개요\n[[vieri-de-pazzi|비에리]]의 아버지다. 사람을 죽인 혐의로 감옥에 있다. [[uberto-alberti|우베르토 알베르티]]는 그가 감옥 안에서는 아무것도 할 수 없다며 지오반니를 안심시킨다. [[giovanni-auditore|지오반니]]가 증거를 가진 유일한 사람이라 증언하게 될 것이라고 한다.\n\n## 템플 기사단 (1476년)\n감옥에서 나와 [[san-gimignano|산 지미냐노]]에서 아들 비에리와 함께 [[templars|템플 기사단]] 회합에 참석한 것으로 보인다. 도시 안 병력을 정비해 공격 시점을 정하는 일을 맡는다. [[ezio|에지오]]는 그를 잡으러 [[florence|피렌체]]로 가겠다고 한다. 프라 지오콘도의 편지는 그에게 보낸 것이다.\n\n## 두오모 음모\n성당에서 베르나르도, 두건 쓴 인물 등과 회합하며 두오모 거사를 준비한다. 메디치는 눈치채지 못할 거라고 하다가, [[jacopo-de-pazzi|야코포]]에게서 아들이 어떻게 살해당했는지 벌써 잊었느냐는 꾸지람을 듣는다.\n\n## 두오모의 습격\n두오모에서 [[lorenzo-medici|로렌조]]의 동생 [[giuliano-medici|줄리아노]]를 찔러 죽이고, 로렌조의 가족도 모두 죽이겠다고 외친다.\n\n## 최후\n군대를 이끌고 메디치 저택 후방을 노리다가, 베키오 궁전에서 에지오에게 처단된다. 시신은 궁전에 매달린다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 새로 급부상한 메디치 가문이 세력을 뻗치던 도시에서 귀족으로 성장했지만, 은행에 의해 밀려나는 걸 지켜봐야만 했다. 수백 년간 피렌체를 쥐락펴락했지만 결국 그것마저 잃었다. [[rodrigo-borgia|로드리고 보르지아]]는 그에게 구세주 같았을 것이다. 템플 기사단의 간단한 부탁만 들어주면 중산계급을 영원히 자기 아래에 둘 수 있게 되었는데, 그 부탁은 메디치를 제거하라는 것이었다. 지오반니 아디토레가 눈치채고 그를 감옥에 가두었지만, 템플 기사단이 바로 손을 써서 풀려났다.",
        sources: [...at(AC2_P2, [1192, 1205], [1356, 1393]), ...at(AC2_P6, [1703, 1745], [2050, 2055], [2068, 2108]), ...at(AC2_P7, [2153, 2232]), ...at(AC2_P8, [170, 235], [1196, 1330], [675, 712])]
      },
      {
        id: "uberto-alberti", title: "우베르토 알베르티", category: "인물",
        aliases: ["알베르티", "Uberto Alberti"],
        summary: "지오반니의 친구였지만 재판에서 아디토레 가문을 배신했다. 에지오에게 처단되었다.",
        body: "## 개요\n[[giovanni-auditore|지오반니]]의 친구다. 지오반니는 [[ezio|에지오]]에게 '아빠 친구 우베르토 아저씨'라고 소개하고, 에지오는 '알베르티 장관님'이라고 부른다. [[francesco-de-pazzi|프란체스코 데 파치]]가 감옥에 있으니 걱정 말라며 지오반니를 안심시킨다.\n\n## 배신\n에지오가 가져온 서류를 받고 다음 날 재판에서 아버지와 형제들이 풀려날 것이라고 약속한다. 하지만 재판에서는 서류를 모른다고 잡아떼고, 지오반니와 공범들에게 사형을 선고한다. 지오반니는 그를 반역자라 부르고, 우베르토는 에지오도 한패라며 잡으라고 한다.\n\n## 복수의 표적\n에지오는 [[paola|파올라]]에게 우베르토 알베르티를 제거하러 가야 한다고 말한다. 파올라는 장관이 결코 쉬운 상대가 아니라고 경고한다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 역사책에서는 거의 성인으로 그려진 변호사였다. 그러나 템플 기사단 데이터베이스에는 그가 코시모 데 메디치에게 버림받은 뒤 복수를 별렀고, 그때 [[templars|템플 기사단]]이 나타났다는 기록이 있다. 지오반니의 영향력을 질투했고, 장관직에 오르자 복수를 시작했다.\n\n## 로렌조와의 대화\n산타 크로체 앞에서 [[lorenzo-medici|로렌조]]에게 '저희 쪽'도 보고 배운 게 있다며 위협한다. 로렌조가 파치를 뜻하느냐고 묻자 말을 아낀다.\n\n## 최후\n산타 크로체 회랑에서 베로키오의 작품 공개 행사에 왔다가 에지오에게 암살당한다. 죽기 전 \"결국 너도 똑같은 사람이 되고 말았군\"이라고 말한다.",
        sources: [...at(AC2_P2, [1192, 1241]), ...at(AC2_P3, [870, 942], [1053, 1131]), ...at(AC2_P4, [683, 690]), ...at(AC2_P5, [231, 285], [339, 375], [581, 615])]
      },
      {
        id: "lorenzo-medici", title: "로렌조 메디치", category: "인물",
        aliases: ["로렌조", "로렌조 데 메디치", "Lorenzo de' Medici"],
        summary: "피렌체의 군주. 1449년생이며 메디치 은행을 이끄는 메디치 가문의 수장.",
        body: "## 개요\n[[giovanni-auditore|지오반니]]는 로렌조 메디치가 검토할 서류를 메디치 은행에 가져다 주라고 한다. 1476년 [[ezio|에지오]]가 찾아갔을 때는 카레지 빌라에 가 있어 다음 날이 지나야 돌아온다고 했다.\n\n## 우베르토와의 대화\n산타 크로체 앞에서 [[uberto-alberti|우베르토]]가 그를 '스스로 [[florence|피렌체]]의 군주로 즉위하신 분'이라 비꼬자 그런 적 없다고 답한다. 우베르토가 '저희 쪽'을 말하자 파치를 뜻하느냐고 묻는다.\n\n## 파치의 음모\n파치 쪽은 내일 아침 두오모 미사 중에 메디치 가문을 노린다. [[la-volpe|라 볼페]]는 그들이 성공하면 로렌조를 잃고 피렌체가 파치의 손에 넘어갈 거라고 한다.\n\n## 두오모의 습격\n두오모에서 동생 [[giuliano-medici|줄리아노]]를 잃고 자신도 다친다. 에지오의 도움으로 저택에 피신해, 프란체스코와 그 가족을 모두 멸하리라 다짐한다. 지오반니를 명예와 신의를 아는 좋은 사람이었다고 회상하며, 에지오에게 도시를 구해 달라고 부탁한다.\n\n## 에지오와의 인연\n여섯 살 때 아르노 강에 빠졌다가 구해졌고, 그때부터 아디토레 집안과 좋은 인연이 시작되었다고 회상한다. 음모자들의 이름을 알려 주고, [[francesco-de-pazzi|프란체스코 데 파치]]가 갖고 있던 [[codex|코덱스 페이지]]를 에지오에게 선물한다.\n\n## 데이터베이스\n어쌔신 크리드 II의 데이터베이스 카드에 따르면 1449년생이다. 피렌체 공화국의 꿈을 지키면서도 시민들에게는 극히 최소한의 권한만 허락했으며, 르네상스 시대 피렌체의 황금기 동안 집권했다. 할아버지 코시모는 메디치 은행을 세워 유럽에서 가장 강력한 금융기관으로 키웠다. 어머니는 시인으로, 로렌조를 당대 예술가들에게 소개했다. 1469년 20살에 가문을 이끌게 되어 빠르게 피렌체 정부를 장악했고, 보티첼리와 미켈란젤로의 작품이 그의 보살핌 아래 탄생했다. 1492년 사망했으며, 그때는 거의 빈털터리였고 결국 수도승 [[savonarola|사보나롤라]]가 권력을 차지했다.\n\n## 션의 데이터베이스 (파치 음모)\n[[shaun-hastings|션]]에 따르면 [[stefano-da-bagnone|스테파노 다 바뇨네]]가 로렌조를 뒤에서 찔렀고, [[antonio-maffei|안토니오 마페이]]가 목을 베었다.\n\n## 메디치의 망토\n1480년 파치를 모두 처리했다는 에지오에게 고마워하며, 메디치 가문과 신실한 사이임을 증명하는 망토를 선물한다. 이 망토를 입고 있으면 도시경비대가 협조적일 거라고 한다.\n\n## 루크레치아의 말\n[[lucrezia-borgia|루크레치아 보르지아]]에 따르면 에지오의 사냥이 끝난 뒤 로렌조는 음모에 가담하지 않은 파치 사람들까지 재산을 빼앗고 감방에 처넣었으며, 여자들은 결혼을 금지당하고 가족의 비문은 지워져 역사책에서도 사라졌다.",
        sources: [...at(AC2_P2, [1029, 1046], [1107, 1126]), ...at(AC2_P5, [339, 375]), ...at(AC2_P7, [2196, 2210], [2356, 2405]), ...at(AC2_P8, [170, 235], [503, 645]), ...at(AC2_P9, [20, 142], [150, 162], [202, 228]), ...at(AC2_P12, [110, 180]), ...at(ACB_P13, [1218, 1265], [1266, 1515])]
      },
      {
        id: "leonardo", title: "레오나르도 다빈치", category: "인물",
        aliases: ["레오나르도", "Leonardo da Vinci", "다빈치"],
        summary: "피렌체의 화가이자 발명가. 에지오의 칼날을 고쳐 주었다.",
        body: "## 개요\n[[maria-auditore|마리아]]는 그를 재능이 아주 뛰어난 사람이라고 한다. [[ezio|에지오]]에게 그림 옮기는 일을 도움받으며, 그림도 좋지만 건축이나 해부학처럼 더 실체적이고 직접적인 일을 하고 싶다고 털어놓는다. 에지오와 또 만나고 싶다고 말한다.\n\n## 그냥 화가가 아니다\n[[paola|파올라]]는 그를 '그냥 화가가 아니'라고 소개한다. 에지오가 가져온 암호 문서를 해독해 아버지의 손목 칼날을 고쳐 주고, 이런 문서를 더 찾으면 가져와 달라고 부탁한다.\n\n## 경비대\n에지오를 만났다는 첩보로 경비대에게 맞지만, 그 학대에는 이미 익숙하다고 말한다. 연구를 위해 시에서 받은 시체들을 작업실에 두고 있다.\n\n## 2년 뒤\n에지오와 2년 만에 다시 만난다. 새 암호문에 담긴 스케치로 손목 보호구를 손봐 검을 막을 수 있게 해 준다. 조수 이름은 빈첸조다. 에지오에게 메르카토 근처 도둑굴을 알려 준다.\n\n## 독 칼날\n새 [[codex|코덱스 페이지]]로 독을 쓸 수 있는 칼날을 만들어 준다. 독이 떨어지면 의사를 찾아가라며, 약도 세게 쓰면 독이 된다고 말한다.\n\n## 베네치아로\n[[venice|베네치아]] 귀족의 부탁으로 초상화를 그리러 작업실을 통째로 베네치아로 옮긴다. 가는 길에 에지오를 만나 사람이 날 수 있는 기구를 만들고 있다고 털어놓는다. 보르지아의 부하들로 보이는 자들이 습격하자 에지오의 말에 따라 먼저 피한다.\n\n## 통행권\n부두에서 에지오와 다시 만나 큰 빚을 졌다고 고마워한다. 통행권이 없어 베네치아행 배에 오르지 못하다가, 에지오가 도운 [[caterina|카테리나]] 덕분에 배를 탈 수 있게 된다.\n\n## 베네치아의 작업실\n1481년 베네치아에 새 작업실을 차린다. 에지오가 가져온 또 다른 암호문을 두 줄의 순서를 바꾸고 왼쪽으로 다시 배열해 해독한다.\n\n## 비행 기계\n사람이 날 수 있는 기계를 만들었지만 실험해 본 적은 없었다. 에지오가 처음 날아 보지만 멀리 가지 못하자, 날개 아래 공기를 데우면 된다며 도시 곳곳에 불을 피워 두칼레 궁전까지 날아가는 방법을 떠올린다.\n\n## 손목 총\n1486년 베네치아에서 에지오가 가져온 도안을 보고, 검이 아니라 총기류에 가까운 아주 작은 손목 장치를 만든다.\n\n## 에덴의 조각\n[[rodrigo-borgia|로드리고]]에게서 빼앗은 물건을 살펴보며, 지구가 태양 주변을 공전하는 이유를 이보다 더 잘 설명할 수는 없을 것 같다고 한다.\n\n## 보르지아의 기술자 (어쌔신 크리드: 브라더후드)\n보르지아에게 강제로 징집되어 경비병의 무기와 전투 기계를 만들었다. 이를 감시하는 템플 기사단원들의 이름을 에지오에게 넘기고 발명품을 해체해 달라고 한다. [[cesare-borgia|체자레]]가 선악과를 맡겨 작동법을 연구하게 했지만 로드리고가 빼앗아 갔다고 한다. 바티칸에서는 보수를 아주 조금밖에 받지 못해, 에지오에게 재료비를 받고 예전 발명품들을 다시 만들어 준다. 두 사람은 남들 앞에서는 만난 적이 없는 척하기로 한다.\n\n## 기관총\n보르지아를 위해 만든 기관총은 에지오가 설계도를 불태우고 기관총 두 대를 모두 부수면서 사라진다.\n\n## 작별\n체자레가 체포된 뒤 에지오에게 선악과로 그의 말이 사실인지 알아보라고 건넨다. 에지오가 떠나며 돈을 선물로 건네자 작별 인사라면 필요 없다고 하지만, 후원자가 체포되었으니 결국 받는다.\n\n## 행방불명 (어쌔신 크리드: 브라더후드)\n1506년 [[rome|로마]]에서 선악과를 연구한 뒤 뇌리에 박힌 기호들을 피타고라스의 제자가 쓴 글에서 찾았고, 지하묘지에서 신전 입구를 발견했다. 그 직후 법의를 입은 신도들에게 끌려가며 공방 바닥에 '빌라. 그림'이라는 글을 남긴다.\n\n## 피타고라스의 신전 (어쌔신 크리드: 브라더후드)\n1506년 6월 22일(어쌔신 크리드 위키 날짜) 지하묘지에서 [[massimo|마시모]]에게 맞으면서도 신전 입구를 알려 주지 않는다. 에지오에게 구출된 뒤 함께 신전의 세 방을 지나, 선악과가 보여 준 기호로 마지막 문을 연다. 안의 벽에 떠오른 '43 39 19 N 75 27 42 W'를 피타고라스 기호가 아니라며 아무 의미 없는 숫자라고 한다. 이후 해부 연구, 루이 12세의 기술자 제안, 빌라 화재로 잃은 성 요한을 다시 그릴 계획을 이야기한다.\n\n## 예언 (1488년)\n두 장의 역사 자료 문서를 맞대어 보면 '두 번째 조각을 떠다니는 도시에 가져오면 선지자가 나타날 것이다'라는 문구가 보인다고 에지오에게 알려 주었다.",
        sources: [...at(AC2_P2, [1484, 1550], [1612, 1621]), ...at(AC2_P4, [1150, 1160], [1211, 1365], [1413, 1455]), ...at(AC2_P7, [589, 645], [726, 760]), ...at(AC2_P9, [1647, 1715]), ...at(AC2_P12, [240, 265], [813, 900], [1150, 1155]), ...at(AC2_P13, [646, 695], [845, 885]), ...at(AC2_P15, [330, 440]), ...at(AC2_P19, [765, 915], [1420, 1460]), ...at(AC2_P20, [71, 100]), ...at(AC2_P25, [16, 30]), ...at(ACB_P16, [1196, 1380]), ...at(ACB_P17, [435, 960]), ...at(ACB_P28, [728, 836]), ...at(ACB_P35, [18, 894]), ...at(ACB_P36, [1396, 2945]), ...at(AC2_P23, [10, 14], [28, 200])]
      },
      {
        id: "florence", title: "피렌체", category: "장소",
        aliases: ["피렌체 공화국", "Florence", "Firenze"],
        summary: "에지오가 태어나 자란 도시.",
        body: "## 개요\n어쌔신 크리드 II 시퀀스 1이 시작될 때 화면에 '피렌체 공화국 1476년'이 나온다. [[ezio|에지오]]의 이름 '에지오 아디토레 다 피렌체'도 피렌체에서 따왔다.\n\n## 등장한 곳\n- 메디치 은행\n- [[leonardo|레오나르도]]의 작업실\n- 다리 위 패싸움이 벌어진 곳, 교회 지붕\n\n## 베키오 궁전\n[[auditore-family|아디토레 가문]] 사람들이 끌려간 감옥이 시뇨리아 광장의 베키오 궁전에 있다. 그 앞 광장에서 재판과 처형이 열렸다.\n\n## 사보나롤라의 피렌체 (1497년)\n[[savonarola|사보나롤라]]가 선악과로 지도층을 사로잡아 도시를 장악한다. 다리가 막히고 사람들이 물건을 불에 던지며, 보르지아의 병사들도 들어와 있다.",
        sources: [...at(AC2_P1, [520, 531]), ...at(AC2_P2, 10, [1107, 1126], [1484, 1500]), ...at(AC2_P3, [294, 300], [1053, 1110]), ...at(AC2_P27, [110, 215], [476, 560], [800, 970])]
      },
      {
        id: "annetta", title: "아네타", category: "인물",
        aliases: ["Annetta"],
        summary: "아디토레 가문의 하녀.",
        body: "## 개요\n경비들이 아버지와 형제들을 끌고 간 뒤 [[ezio|에지오]]에게 이를 알린다. 어머니와 [[claudia|클라우디아]]를 자기 언니 집으로 데려간다. [[giovanni-auditore|지오반니]]는 감옥에서 \"아네타가 데려갔느냐\"고 묻는다.\n\n## 언니 파올라\n에지오를 두오모 북쪽에 있는 언니 [[paola|파올라]]의 집으로 안내한다.",
        sources: [...at(AC2_P3, [288, 326], [545, 548]), ...at(AC2_P4, [35, 62], [658, 665])]
      },
      {
        id: "paola", title: "파올라", category: "인물",
        aliases: ["Paola"],
        summary: "아네타의 언니. 에지오에게 섞여들기와 소매치기를 가르쳤다.",
        body: "## 개요\n[[annetta|아네타]]의 언니로, [[ezio|에지오]]의 어머니와 누이를 자기 집에 숨겨 준다. 그냥 '파올라'라고 부르라고 한다.\n\n## 가르침\n우베르토를 죽이러 가겠다는 에지오에게 죽이는 법이 아니라 살아남는 법을 가르쳐 주겠다고 한다. 자기 직업 때문에 신중함이 몸에 뱄다며, 그녀의 사람들을 통해 군중 속에 섞여드는 법과 소매치기를 가르친다.\n\n## 아버지의 유품\n같은 기술로 감옥에서 [[giovanni-auditore|지오반니]]의 검과 손목 보호구를 가져와 에지오에게 준다. 고장 난 장치는 [[leonardo|레오나르도 다빈치]]에게 가져가 보라고 한다. 왜 돕느냐는 물음에 동병상련이라고 답한다.\n\n## 떠나는 길\n우베르토의 위치를 알려 주고, 일이 끝나자 [[florence|피렌체]]를 떠나라고 한다. 수배 벽보를 떼고 포고자에게 뇌물을 주거나 거짓 증언한 관리들을 없애면 자유롭게 떠날 수 있다고 알려 준다. 에지오의 어머니와 누이를 가족처럼 돌보겠다고 약속한다.\n\n## 암살단\n1488년 [[venice|베네치아]]에서 [[rodrigo-borgia|로드리고]]를 놓친 뒤 우리가 원했던 것은 손에 넣었다고 말한다. 에지오는 이때 파올라도 암살자였다는 사실을 알게 된다.",
        sources: [...at(AC2_P4, [645, 720], [1014, 1037], [1105, 1160]), ...at(AC2_P5, [183, 213], [967, 1000]), ...at(AC2_P23, [1596, 1610], [1650, 1660])]
      },
      {
        id: "glyphs", title: "문양", category: "기술",
        aliases: ["글리프", "Glyph", "징표"],
        summary: "실험체 16이 애니머스 속 르네상스 이탈리아 곳곳에 숨겨 둔 표식.",
        body: "## 개요\n[[shaun-hastings|션]]이 르네상스 이탈리아 시대에서 발견한 이상한 징표로, [[rebecca-crane|레베카]]가 데이터베이스에 아이콘으로 표시하고 빛나게 해 두었다. [[ezio|에지오]]가 [[eagle-vision|매의 눈]]으로 살피면 컴퓨터 코드가 나오고, [[animus|애니머스]]에서만 열리는 암호 파일이 열린다.\n\n## 실험체 16의 증거\n[[subject-16|실험체 16]]은 증거를 20개 조각으로 나눠 각각 암호화해 숨겼다. 문양을 모두 찾으면 진실이 보이기 시작할 것이라고 한다.\n\n## 첫 번째 파일 '시작(태초)'\n명화 열 점 가운데 공통점을 가진 다섯 점을 골라내는 퍼즐이다. 화면 안내는 '이 신비로운 장면 중 다섯 장면은 중요한 유사점을 가진다'이다. 비너스의 탄생, 파리의 심판, 헤스페리데스 정원의 헤라클레스 등이 나온다. 풀면 '암호 찾기' 화면이 나온다. 업로더 챕터 제목에 따르면 이 문양은 '라 [[rosa|로사]] 콜타'에서 발견되었다.\n\n## 두 번째 문양\n'과거란 거미줄처럼 짜여진 연결고리들과 서로 연작점으로 이루어져 있다. 모든 것은 우연의 지배를 받고 있다'는 문구로 시작한다. 원형 이미지를 돌려 맞추는 퍼즐이다. 업로더 챕터 제목에 따르면 '산타 크로체'에서 발견되었다.\n\n## 세 번째 문양\n'권력은 절대 사라지지 않아. 전해질 뿐이지'라는 문구로 시작한다. 루즈벨트와 간디 사진 속에서 '남긴 물건'을 찾는 퍼즐이다. 업로더 챕터 제목에 따르면 '[[villa-auditore|빌라 아디토레]]'에서 발견되었다.\n\n## 네 번째 문양\n역사 사진 위에 '그의 벌어진 입은 죽음의 키스를 전한다' 같은 문장이 이어지는 퍼즐이다. 업로더 챕터 제목에 따르면 '메르카토 베키오'에서 발견되었다.\n\n## 다섯 번째 문양\n명화 속 인물들이 지닌 물건을 골라내는 퍼즐로, 'ID: [[temple-treasure|에덴의 조각]] 34 - 지팡이'가 나온다. 업로더 챕터 제목에 따르면 '산 [[lorenzo-medici|로렌조]]'에서 발견되었다.\n\n## 여섯 번째 문양\n제목은 '형제'. 카인 그림 조각을 맞추고 암호 52931을 찾으면 '진실' 영상 조각이 추가된다. 업로더 챕터 제목에 따르면 '몬테 올리베토 마지오레'에서 발견되었다.\n\n## 일곱 번째 문양\n명화를 순서대로 고르는 퍼즐로, 'ID: 에덴의 조각 66 - 수의'가 나온다. 업로더 챕터 제목에 따르면 '산타 마리아 아순타'에서 발견되었다.\n\n## 여덟 번째 문양\n니콜라스 2세와 잔 다르크 그림에서 '에덴의 조각 25'를 찾고, 라스푸틴과 퉁구스카 이야기가 나온다. 업로더 챕터 제목에 따르면 '토리 데 살부치'에서 발견되었다.\n\n## 아홉 번째 문양\n제목은 '모자 속임수'. 후디니, 간디, 케네디 사진과 'Dallas TX' 문서가 나오고, 암호 18916을 찾으면 '진실' 영상 조각이 추가된다. 업로더 챕터 제목에 따르면 '오스페달레 델리 이노센티'에서 발견되었다.\n\n## 열 번째 문양\n제목은 '아폴로'. 달 사진, 케네디의 말, 아폴로 11호 사진이 나온다. 업로더 챕터 제목에 따르면 '아바찌아 디 산 메르큐리알레'에서 발견되었다.\n\n## 열한 번째 문양\n니콜라 테슬라의 편지와 사진에서 '에덴의 조각 4'를 찾고 암호 61902를 얻는다. 업로더 챕터 제목에 따르면 '아밤포스토 베네치아노'에서 발견되었다.\n\n## 열두 번째 문양\n제목은 '업계의 거물들'. 에디슨과 헨리 포드의 편지에 PE4가 나온다. 업로더 챕터 제목에 따르면 '질다 데 라드리 디 [[venice|베네치아]]'에서 발견되었다.\n\n## 열세 번째 문양\n제목은 '\"나는 종말, 세계의 파괴자가 되었다\"'. [[abstergo|앱스테르고]]의 '실험 허가' 문서가 나온다. 업로더 챕터 제목에 따르면 '리알토 다리'에서 발견되었다.\n\n## 열네 번째 문양\n제목은 '혈통'. 신과 인간이 만나는 그림들을 고르고, 우리 능력은 타고난 핏줄 때문이라는 말이 나온다. 업로더 챕터 제목에 따르면 '캄파닐레 디 산 마르코'에서 발견되었다.\n\n## 열다섯 번째 문양\n제목은 '경비병'. 그림 고리를 돌려 '모든 폭군들의 죽음으로…'라는 문장을 완성하고, 세계 지도에 여러 역사 인물이 표시된다. 업로더 챕터 제목에 따르면 '산 지아코모 디 리알토'에서 발견되었다.\n\n## 열여섯 번째 문양\n제목은 '십자가'. 니콜라에게 보낸 편지와 퉁구스카 폭발 영상이 나온다. 업로더 챕터 제목에 따르면 '산 피에트로 디 카스텔로'에서 발견되었다.\n\n## 문양이 암시하는 역사\n문양은 현실 역사 뒤에 에덴의 조각과 [[templars|템플 기사단]]이 있었다는 것을 사진과 문장으로 내비친다. 장면으로 직접 보여 주지는 않는다.\n- 1926년 10월 31일 후디니의 죽음: 아홉 번째 문양에서 'RIP: 1926년 10월 31일. 후디니의 무덤' 사진이 '그들이 이 일을 사고처럼 보이도록 꾸몄다'는 문장과 함께 나온다.\n- 1948년 1월 30일 간디의 죽음: 아홉 번째 문양에서 '1946년, 간디' 사진 뒤에 'RIP: 1948년 1월 30일. 간디의 장례행렬' 사진이 나온다.\n- 케네디: 아홉 번째 문양의 'Dallas TX' 문서에 'J.F. 케네디 대통령의 뉴프런티어' 작전과 오스왈드, PE가 나온다. 열 번째 문양에는 케네디의 말이 나온다.\n- [[nikola-tesla|니콜라 테슬라]]: 열한 번째 문양의 편지와 워든클리프 타워 사진, 열여섯 번째 문양의 '니콜라'에게 보낸 편지가 나온다.\n- [[tunguska|퉁구스카]]: 여덟 번째 문양에 '라스푸틴이 퉁구스카에 그것을 가져갔다'는 문장이, 열여섯 번째 문양에 퉁구스카 폭발 영상이 나온다.\n- 잔 다르크와 니콜라 2세: 여덟 번째 문양에서 잔 다르크 그림 속 '에덴의 조각 25'와 '지팡이가 없는 황제는 아무 힘도 없었어'라는 말이 나온다.\n- 에디슨과 헨리 포드: 열두 번째 문양의 편지에 PE4가 나온다.\n- 아폴로 11호: 열 번째 문양에 '아폴로 11호의 사진이 대중에 공개됨'이 나온다.\n- 1945년 5월 2일 벙커: 열일곱 번째 문양의 앱스테르고 문서에 따르면 H는 벙커 안의 대역을 죽이고 에덴의 조각을 가지고 C와 만나기로 했지만 나타나지 않았다. 암호문은 대역이 벙커 안에서 살해당했다고 말한다. H는 1945년 5월 직전 베를린의 벙커와 대역이라는 단서로 보아 아돌프 히틀러로 추정되며, 어쌔신 크리드 위키도 이 문양을 근거로 히틀러가 대역을 죽이고 에덴의 조각을 템플 기사단 연락책에게 넘기려다 벙커를 나서던 중 [[assassins|암살단]]에게 암살되었다고 설명한다. C가 누구인지는 확실하지 않다.\n- 2012년 1월 신경 전달 물질 발견: 열여덟 번째 문양의 기사에 우 박사와 P.J. 트라우네로 박사의 발견이 나온다.\n- 1997년 1월 3일 인공 뼈: 스무 번째 문양의 앱스테르고 편지에 이디오피아의 팀 화이트 원정지 근처에 인공 뼈를 묻겠다는 계획이 나온다.\n\n## 열일곱~스무 번째 문양\n- 열일곱 번째 '벙커': 1945년 5월 2일자 앱스테르고 문서와 'THE DOUBLE WAS KILLED IN THE BUNKER' 암호문이 나온다.\n- 열여덟 번째 '신경 세포의 연접부': '2012년 1월, 사건 1' 기사에 인간의 몸 속에서 진화한 새로운 신경 전달 물질이 나온다.\n- 열아홉 번째 '네 번째 날': 태양을 담은 그림과 태양 사진에서 암호를 찾는다.\n- 스무 번째 '종의 기원': 1997년 1월 3일자 앱스테르고 편지에 인공 뼈를 묻어 진화의 연결고리를 꾸민다는 내용이 나온다.\n\n## 진실\n스무 개의 문양을 모두 풀면 '진실' 영상이 열린다. 기원전의 남자와 여자가 빛나는 공 모양의 물건을 들고 거대한 건물에서 달아나는 장면이다.",
        sources: [...at(AC2_P4, [8, 26], [412, 470], [503, 532], [540, 605]), ...at(AC2_P5, [719, 830]), ...at(AC2_P6, [445, 530]), ...at(AC2_P7, [844, 961]), ...at(AC2_P8, [901, 1091]), ...at(AC2_P10, [548, 935]), ...at(AC2_P11, [30, 275], [820, 953]), ...at(AC2_P12, [584, 790]), ...at(AC2_P13, [140, 355], [910, 1352]), ...at(AC2_P15, [1329, 1620]), ...at(AC2_P17, [1015, 1250], [1500, 1835]), ...at(AC2_P18, [1186, 1387]), ...at(AC2_P22, [422, 528]), ...at(AC2_P12, [600, 650]), ...at(AC2_P31, [367, 520], [635, 956])]
      },
      {
        id: "mario-auditore", title: "마리오 아디토레", category: "인물",
        aliases: ["마리오 삼촌", "마리오", "Mario Auditore"],
        summary: "에지오의 삼촌이자 암살단의 일원. 몬테리지오니 습격 때 목숨을 잃었다.",
        body: "## 개요\n[[ezio|에지오]]는 [[florence|피렌체]]를 떠나며 몬테리지오니에 빌라가 있는 마리오 삼촌에게 가겠다고 한다.\n\n## 등장\n[[vieri-de-pazzi|비에리]] 일당에게 막힌 에지오 가족을 구한다. [[monteriggioni|몬테리지오니]]와 [[villa-auditore|빌라 아디토레]]를 안내하고, 에지오에게 싸우는 법을 가르친다. 신앙은 없다고 말한다.\n\n## 암살단\n에지오에게 [[giovanni-auditore|지오반니]]가 암살자였다고 밝히고, [[templars|템플 기사단]]이 해체된 것이 아니라 음지로 숨어들었다고 설명한다. 비에리가 자신들을 괴롭히는 건 그가 기사단이고 자신들이 [[assassins|암살단]]이기 때문이라고 말한다.\n\n## 코덱스\n서재 벽에 형 지오반니와 함께 모은 암호문을 붙여 두고, [[altair|알타이어]]가 남긴 수수께끼를 풀려 한다.\n\n## 성소\n빌라 지하의 [[sanctuary|성소]]를 보여 주며, 증조할아버지가 암살단을 기리려 지은 곳이라고 설명한다. 알타이어의 갑옷을 주고 싶지만 방법을 모른다며, 어릴 적 이탈리아의 [[assassin-tombs|지하 무덤]]을 찾아다녔지만 소용없었다고 한다.\n\n## 회피 훈련\n[[jacopo-de-pazzi|야코포]] 일당의 명단을 받고 사람을 풀어 찾게 한다. 반격만으로는 템플 기사단에게 통하지 않는다며 에지오에게 회피를 가르친다. 부하들에게는 에지오가 직접 처리할 때까지 움직이지 말라고 명령하고, 외곽의 용병들을 데려가라고 한다.\n\n## 베네치아\n1488년 [[venice|베네치아]]에서 [[rodrigo-borgia|로드리고]]와 맞선 에지오를 도우러 나타난다. 자신들도 선지자가 나타나기를 바랐다며, 에지오가 바로 그 선지자일지 모른다고 한다. 해 질 녘 에지오의 암살단 입단식을 이끈다.\n\n## 로마로\n에지오가 [[vault|지하금고]]가 [[rome|로마]]에 있다는 걸 알아내자, 소란을 일으켜 에지오가 바티칸에 들어갈 수 있게 돕는다.\n\n## 바티칸 탈출 (어쌔신 크리드: 브라더후드)\n1499년 12월 지하금고에서 나온 에지오를 맞아 함께 바티칸을 빠져나온다. 로마의 지붕 위에서 에지오에게 결정은 스스로 내려야 한다며, 선악과를 자신에게 달라고 하고 받아 든다.\n\n## 최후 (어쌔신 크리드: 브라더후드)\n몬테리지오니로 돌아온 다음 날 새벽, 보르지아의 군대가 마을을 습격한다. 마리오는 정면 공격을 지휘하다 붙잡히고, 선악과를 빼앗긴 채 [[cesare-borgia|체자레 보르지아]]가 쏜 총에 맞는다. 에지오는 [[claudia|클라우디아]]에게 삼촌이 돌아가셨다고 전한다. 그 전날 밤에는 에지오가 로드리고를 살려 둔 이유는 모르겠지만 그의 판단을 믿는다고 말했다.\n\n## 그 뒤\n클라우디아는 마리오 삼촌의 가게를 몇 년이나 운영했다며 로마의 매음굴을 맡았다. 1507년 에지오는 체자레에게 마리오 아디토레에게서 훔친 선악과가 그를 찾아내게 해 주었다고 말했다.",
        sources: [...at(AC2_P5, [971, 980]), ...at(AC2_P6, [29, 125], [237, 420], [739, 870], [1192, 1200], [2132, 2205]), ...at(AC2_P7, [345, 438]), ...at(AC2_P9, [1824, 1932], [2017, 2048]), ...at(AC2_P23, [1440, 1460], [1640, 1787]), ...at(AC2_P32, [229, 430]), ...at(ACB_P1, [540, 720], [875, 905]), ...at(ACB_P2, [960, 990], [1550, 1625], [1850, 1865]), ...at(ACB_P8, [803, 862], [941, 982]), ...at(ACB_P29, [7, 850])]
      },
      {
        id: "monteriggioni", title: "몬테리지오니", category: "장소",
        aliases: ["Monteriggioni"],
        summary: "마리오 아디토레의 빌라가 있는 마을.",
        body: "## 개요\n[[mario-auditore|마리오]]에 따르면 이곳 사람들은 근면 성실하고, 시장은 물건이 다양하지 않아도 튼튼하고 믿을 만한 물건을 판다. 성당도 있다.\n\n## 피렌체와의 관계\n지금은 [[florence|피렌체]]의 원수지만 다음 해엔 동맹을 맺고, 그다음 해엔 다시 원수가 되는 일이 반복된다고 한다.\n\n## 빌라\n[[villa-auditore|빌라 아디토레]]가 이곳에 있다. 오랜 세력 다툼으로 손볼 곳이 많다.\n\n## 습격 (어쌔신 크리드: 브라더후드)\n[[ezio|에지오]]가 바티칸에서 돌아온 다음 날 새벽, 보르지아의 군대가 동쪽에서 마을을 공격한다. 마을 사람들은 대피하지만 정문이 뚫리고, 마리오가 목숨을 잃는다. 에지오 일행은 [[sanctuary|성소]]의 통로로 북쪽 성벽 밖으로 빠져나간다.\n\n## 2012년의 은신처\n[[shaun-hastings|션]]은 승합차를 마을에 숨겼고, [[desmond|데스몬드]]는 몬테리지오니 곳곳의 회로 상자를 찾아 빌라 아래 전선으로 전력을 끌어왔다.",
        sources: [...at(AC2_P6, [244, 340]), ...at(ACB_P2, [1077, 1913]), ...at(ACB_P6, [383, 390]), ...at(ACB_P3, [1100, 1500])]
      },
      {
        id: "villa-auditore", title: "빌라 아디토레", category: "장소",
        aliases: ["Villa Auditore"],
        summary: "몬테리지오니에 있는 아디토레 가문의 빌라.",
        body: "## 개요\n[[mario-auditore|마리오]]에 따르면 지어진 지 거의 200년이 되었고, 온갖 비밀을 간직한 별난 분이던 증조할아버지가 지었다. 눈을 똑바로 뜨고 보면 무언가를 발견할 수 있을지도 모른다고 한다. 꼭대기 층에 [[ezio|에지오]]의 방이 있다.\n\n## 서재와 코덱스 벽\n마리오의 서재 벽에 [[codex|코덱스]] 암호문들이 붙어 있다.\n\n## 재건\n[[claudia|클라우디아]]가 장부와 금고를 맡고, 마리오가 부른 건축가가 상점과 수리를 맡는다. 수리하면 찾는 사람이 늘어 수입이 오른다.\n\n## 성소\n지하에 [[sanctuary|성소]]가 있다.\n\n## 현대의 안내판 (어쌔신 크리드: 브라더후드)\n현대 [[monteriggioni|몬테리지오니]]의 'World Preservation Site' 안내판에 따르면, 1290년에 지어진 빌라 아디토레는 토스카나 시골에서 가장 사랑받는 명소 중 하나로, 수백 년 동안 몬테리지오니를 지키는 핵심이자 위대한 건축 혁신의 원천이었다. 1500년 교황 알렉산데르 6세의 군사 원정 중 파괴되었다.\n\n## 빌라의 그림\n[[salai|살라이]]에 따르면 [[leonardo|레오나르도]]는 빌라에 살 때 지하묘지 위치를 연구했고, 빌라의 그림들 가운데 레다와 성 요한만 불탔으며 나머지는 보르지아가 가져가 [[lucrezia-borgia|루크레치아 보르지아]]가 페라라 밖 남편의 저택에 가지고 있었다.\n\n## 현대의 은신처 (어쌔신 크리드: 브라더후드)\n2012년 [[desmond|데스몬드]] 일행이 도착한 아디토레 빌라는 [[templars|템플 기사단]]이 국경을 감시하고 있어 이탈리아에 남은 마지막 은신처였다.",
        sources: [...at(AC2_P6, [318, 340], [365, 420], [2132, 2145]), ...at(AC2_P7, [58, 115], [173, 233], [345, 380]), ...at(ACB_P6, [383, 390]), ...at(ACB_P35, [18, 894]), ...at(ACB_P3, [0, 125])]
      },
      {
        id: "san-gimignano", title: "산 지미냐노", category: "장소",
        aliases: ["San Gimignano"],
        summary: "비에리 데 파치가 성문을 닫고 지키던 도시.",
        body: "## 개요\n[[vieri-de-pazzi|비에리]]가 성문을 닫고 경비를 세워 두었다. [[mario-auditore|마리오]]와 [[ezio|에지오]]는 경비가 허술한 남쪽 문으로 쳐들어갔다. 이곳에서 [[templars|템플 기사단]]의 회합이 열렸고, 에지오가 비에리를 처단했다.\n\n## 음모자들의 은신처\n파치 음모가 실패한 뒤 대주교 [[francesco-salviati|살비아티]]와 [[baroncelli|베르나르도 바론첼리]]가 이곳에 숨었다가 에지오에게 처단된다. 탑 안에는 '토레 그로싸의 비밀' 무덤이 있다.\n\n## 마페이의 설교\n[[antonio|안토니오]] [[antonio-maffei|마페이]]는 이 지역에서 가장 높은 요새 위에서 \"산 지미냐노의 시민들이여! 회개하라!\"라고 외친다.",
        sources: [...at(AC2_P6, [995, 1000], [1208, 1265], [1703, 1745]), ...at(AC2_P10, [70, 95], [1294, 1320], [2200, 2245]), ...at(AC2_P11, [479, 497], [544, 560])]
      },
      {
        id: "rodrigo-borgia", title: "로드리고 보르지아", category: "인물",
        aliases: ["로드리고", "보르지아", "Rodrigo Borgia"],
        summary: "템플 기사단의 수장. 템플 기사단원들이 '주군'이라 부르는 두건 쓴 인물이다.",
        body: "## 개요\n[[mario-auditore|마리오]]에 따르면 파치 가문을 부하로 두고 있는 스페인 사람으로, 유럽에서 손꼽히는 유력 인사이자 [[templars|템플 기사단]]의 수장이다. [[ezio|에지오]]는 아버지와 형제가 죽은 것도 그 때문이라고 본다. 기회만 되면 에지오의 목숨도 노릴 것이라고 한다.\n\n템플 기사단원들이 '주군'이라 부르는 두건 쓴 인물이 바로 로드리고 보르지아다.\n\n## 파치와의 관계\n[[shaun-hastings|션]]에 따르면 메디치에게 밀려난 [[francesco-de-pazzi|프란체스코 데 파치]]에게 로드리고 보르지아는 구세주 같았을 것이다. 템플 기사단은 메디치를 제거하는 대가로 파치에게 중산계급을 영원히 아래에 둘 수 있게 해 주었다.\n\n## 마차 습격\n[[venice|베네치아]]로 가는 길에 에지오와 [[leonardo|레오나르도]]를 습격한 자들을 두고 로드리고 보르지아의 부하들인 듯하다는 말이 나온다.\n\n## 두건 쓴 '주군'\n템플 기사단원들이 '주군'이라 부르는 두건 쓴 인물로 여러 번 등장한다. 1488년 베네치아에서 에지오가 그를 '로드리고'라고 부르며 맞서면서 같은 인물임이 드러난다. 그 전에도 다음과 같은 단서가 있었다.\n- 마리오는 로드리고가 파치 가문을 부하로 둔 스페인 사람이자 템플 기사단의 수장이라고 했다.\n- 베네치아에서 [[silvio-barbarigo|실비오 바바리고]]가 '그 스페인 분'의 생각을 묻자 [[marco-barbarigo|마르코]]는 직접 물어보라고 하고, 곧 두건 쓴 인물이 나타나 '[[rome|로마]]에서 돌아오셨습니까?'라는 인사와 함께 '주군'으로 불린다.\n- 그는 파치가 [[florence|피렌체]] 일을 망쳤다며, 애송이 암살자에게 파치 가문이 무너졌다고 말한다.\n\n## '주군'이 나온 장면\n- 피렌체의 파치 음모 회합을 이끌며, 메디치를 얕보는 프란체스코를 꾸짖고 로마로 돌아가기 전 처리할 일이 있다며 떠난다.\n- [[jacopo-de-pazzi|야코포 데 파치]]가 '주군'이라 부르며 용서를 빌지만, 그를 찌르고 에지오를 병사들에게 맡긴다.\n- [[carlo-grimaldi|카를로 그리말디]]가 [[emilio|에밀리오]]에게 '주군께서 모임을 소집하셨다'며 사흘 후 산토 스테파노에서 모인다고 전한다.\n- 로마에서 돌아와 바바리고 사촌 형제와 카를로에게 [[mocenigo|몬체니고]] 도제를 독살하고 마르코를 도제에 앉히라고 지시한 뒤, 다시 로마로 돌아간다.\n\n## 베네치아의 대면\n1488년 사이프러스에서 가져온 상자를 받으러 직접 베네치아에 온다. 배달부로 변장한 에지오가 상자를 건네고 정체를 드러내자, 선지자는 이미 이곳에 와 있다고 말한다. 에지오의 형제들은 죽을 필요도 없었고 템플 기사단을 방해하는 자에게 경고하려던 것뿐이었다고 말하며, [[vault|지하금고]]에 숨겨진 물건은 자신이 차지할 거라고 한다. 결국 달아난다.\n\n## 교황 선출\n어쌔신 크리드 II 현대 파트에서 로드리고 보르지아가 1492년에 교황으로 선출되어, 에지오의 가장 큰 적수가 이탈리아에서 가장 강력한 인물이 되었다는 말이 나온다.\n\n## 교황 알렉산데르 6세\n[[shaun-hastings|션]]의 데이터베이스에 따르면 로드리고 보르지아는 '스페인 어르신'으로 알려진 인물로, 템플 기사단의 이름으로 이탈리아를 통일하려고 너무 많은 피를 흘렸다. 반대하는 자들은 조각조각 내서 죽였고, 기분이 좋을 때는 독살로 깔끔하게 끝내기도 했다. 교황 알렉산데르 6세가 된 뒤에는 템플 기사단에 반대하는 모든 도시와 전쟁을 벌였다. 소문에 따르면 엄청난 수의 첩들이 수레를 타고 바티칸으로 들어갔고, 이 모두가 사생아 [[lucrezia-borgia|루크레치아]]와의 특별한 관계 때문이었다고 한다. 공개적으로 방탕하게 지내면서도 적들을 뒤에서 조용히 없앴고, 권력에서 밀려날 때를 대비해 템플 기사단의 힘을 키우려 했다.\n\n## 바티칸의 결투\n시스티나 예배당에서 에지오를 찔러 쓰러뜨렸다고 여기지만, 에지오가 다시 일어나 교황의 지팡이와 선악과로 맞선 끝에 진다. 지하금고 앞에서는 맨손 싸움에서도 지는데, 금고 안에 신이 있다며 그 힘을 차지하고 싶었을 뿐이라고 말하고, 교황이 된 것도 금고에 접근하기 위해서였다고 한다. 에지오는 그를 죽이지 않는다.\n\n## 로마의 보르지아 (어쌔신 크리드: 브라더후드)\n[[machiavelli|마키아벨리]]는 로드리고 주위에 뱀 같은 자들과 살인범들이 가득하고, 딸 루크레치아조차 뛰어난 무기로 만들었다고 한다. 로드리고 한 명의 죽음으로는 아무것도 해결되지 않는다고도 말한다.\n\n## 체자레와의 갈등 (어쌔신 크리드: 브라더후드)\n[[juan-borgia|물주]]의 파티에서 [[cesare-borgia|체자레]]에게 이탈리아 정복은 아직 합의되지 않았으며, 자신들이 힘들게 굳혀 놓은 미묘한 힘의 균형이 흐트러질 위험이 있다고 경고한다. 체자레는 군대는 자기 관할이라며 듣지 않는다.\n\n## 죽음 (어쌔신 크리드: 브라더후드)\n돈과 군대를 잃은 체자레에게 돈을 줄 생각이 없다고 하고, [[monteriggioni|몬테리지오니]] 공격은 체자레가 내린 결정이었다며 책임을 지라고 다그친다. [[temple-treasure|에덴의 조각]]을 숨겨 두고 칸타렐라를 넣은 사과로 체자레를 독살하려 하지만, 루크레치아가 이를 알리자 체자레가 독이 든 사과를 로드리고의 입에 밀어 넣어 그를 죽인다.\n\n## 체자레와의 다툼\n1500년 [[castel-sant-angelo|산탄젤로 성]]에서 [[baron-de-valois|발루아 남작]]이 죽은 것을 아느냐며 체자레를 비꼬았고, 몬테리지오니 공격은 자신이 아니라 체자레가 내린 결정이었다며 이제 자기 행동에 책임을 지라고 했다.\n\n## 앱스테르고의 기록\n템플 기사단이 운영하는 앱스테르고가 만든 기록이라 템플 기사단 쪽 관점에서 쓰였다. 2013년 [[abstergo|앱스테르고]]의 '역사 속의 위인' 기록은 그를 이렇게 소개한다. 로데릭 란조르, 교황 알렉산데르 6세. 사제이면서 사치를 즐겼던 환락자 로드리고 보르지아는 1476년부터 죽는 순간까지 [[templars|템플 기사단]]의 그랜드 마스터 자리를 지켰다. 신념과 열정을 지닌 이 남자는 아주 오랫동안 숙적 [[ezio|에지오 아디토레]]의 비방에 시달렸으니, 이제 그의 진보적인 사고와 가족을 중요시했던 가치관을 기억하고 기념할 때라고 적혀 있다.",
        sources: [...at(AC2_P6, [2016, 2035]), ...at(AC2_P8, [690, 705]), ...at(AC2_P12, [891, 900]), ...at(AC2_P11, [1300, 1460]), ...at(AC2_P16, [1572, 1590]), ...at(AC2_P17, [640, 660], [720, 975]), ...at(AC2_P7, [2215, 2232]), ...at(AC2_P23, [1196, 1360], [1460, 1600]), ...at(AC2_P24, [29, 45]), ...at(AC2_P32, [262, 312], [1570, 1720], [1829, 2005]), ...at(ACB_P4, [975, 1000], [1590, 1610]), ...at(ACB_P19, [680, 710]), ...at(ACB_P27, [960, 1260]), ...at(ACB_P27, [960, 1330]), ...at(AC4_P15, [1340, 1365])]
      },
      {
        id: "jacopo-de-pazzi", title: "야코포 데 파치", category: "인물",
        aliases: ["야코포", "Jacopo de' Pazzi"],
        summary: "파치 가문을 이끄는 템플 기사단원. 파치 음모가 실패한 뒤 달아났다가, '주군'에게 찔리고 에지오에게 최후를 맞았다.",
        body: "## 개요\n[[templars|템플 기사단]] 회합에서 일이 모두 끝난 뒤 시민들이 동요하지 않게 하라는 역할을 맡는다. [[vieri-de-pazzi|비에리]]의 아버지로 보이는 인물이 회합을 이끄는 장면에서 이름이 불린다.\n\n## 도주\n[[ezio|에지오]]는 가족의 죽음과 [[lorenzo-medici|로렌조]] 습격이 모두 야코포 데 파치의 짓이라고 하지만, 야코포는 체포되기 전에 달아났다. [[mario-auditore|마리오]]도 며칠째 그를 찾고 있었다. 마리오의 부하들은 야코포의 부하들 위치를 찾아낸다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 재력의 상징이었고, 파치 가문을 이끌며 여러 금융 사업에 손을 댔다. 로렌조 데 메디치와는 동업자였고 사적으로는 나쁜 감정이 없었기에, 템플 기사단의 청부업자 4명을 고용해 일을 처리하게 했다. 그 넷은 [[baroncelli|베르나르도 바론첼리]], [[stefano-da-bagnone|스테파노 다 바뇨네]], [[antonio-maffei|안토니오 마페이]], [[francesco-salviati|프란체스코 살비아티]]다.\n\n## 행방의 단서\n살비아티는 그가 에지오가 올 걸 알고 있고 절대 모습을 드러내지 않는다고 한다. 스테파노 다 바뇨네는 '[[rome|로마]]의 신들의 그림자가 드리운 곳에서' 만난다고, 바론첼리는 모임이 소집되면 성당에서 모인다고 말한다.\n\n## 최후\n에지오에게 미행당해 옛 기둥들이 선 곳에서 두건 쓴 인물을 '주군'이라 부르며 용서를 빈다. 그 인물은 핑계만 늘어놓는다며 그를 찌르고, 에지오가 암살검으로 최후를 맞이하게 한다. 에지오는 그가 쓴 편지에 [[venice|베네치아]]가 적혀 있었다고 혼잣말한다.\n\n## 음모 회의\n두오모 거사를 앞두고 메디치가 멍청하고 거만해 눈치채지 못할 거라는 프란체스코에게, 적을 얕보지 말라며 아들이 어떻게 살해당했는지 벌써 잊었느냐고 꾸짖었다.",
        sources: [...at(AC2_P6, [1703, 1720]), ...at(AC2_P9, [76, 100], [166, 184], [1824, 1840], [2022, 2030]), ...at(AC2_P10, [286, 300], [1030, 1040], [1430, 1436]), ...at(AC2_P11, [1180, 1190], [1300, 1460]), ...at(AC2_P11, [1300, 1310]), ...at(AC2_P7, [2153, 2232])]
      },
      {
        id: "codex", title: "코덱스", category: "물건",
        aliases: ["코덱스 페이지", "암호문", "Codex"],
        summary: "알타이어가 남긴 암호 문서. 레오나르도 다빈치가 해독한다.",
        body: "## 개요\n[[leonardo|레오나르도 다빈치]]가 해독해 [[ezio|에지오]]의 칼날을 고친 문서처럼, 암호화된 문서들이다. 레오나르도는 이런 문서를 더 찾으면 가져다 달라고 했다.\n\n## 마리오의 코덱스 벽\n[[mario-auditore|마리오]]의 서재 벽에 [[giovanni-auditore|지오반니]]가 찾아 해독한 암호문들이 붙어 있다. 암호문끼리 이어지는 고리가 있어 지도처럼 보인다. 마리오에 따르면 [[temple-treasure|에덴의 조각]]을 가졌던 암살자 [[altair|알타이어]]가 쓴 것으로, 땅 아래 숨겨진 아주 오래되고 강력한 무언가를 알려 주려 했다.\n\n## 손목 보호구\n두 번째로 가져온 암호문은 고대 문자를 잘 활용해 해독이 어려웠다. 암살 기술에 관한 내용과 스케치가 있었고, 레오나르도는 이것으로 손목 보호구를 만들었다.\n\n## 독 칼날\n[[lorenzo-medici|로렌조]]가 준 코덱스 페이지는 지난번과 비슷한 방법으로 해독되었고, 독을 쓸 수 있는 검의 도안이었다.\n\n## 선지자\n마리오가 읽은 새 페이지에는 '오직 선지자만이 그것을 열 수 있다'는 말과 두 개의 에덴의 조각에 대한 이야기가 있다. 이것만으로는 뜻을 알 수 없다고 한다.\n\n## 베네치아의 암호문\n코덱스 페이지는 대부분 아무 때나 모아 레오나르도에게 가져가는 수집품이다. [[venice|베네치아]]의 새 작업실에서 레오나르도는 두 줄의 순서를 바꾸고 왼쪽으로 다시 배열하는 방법으로 새 암호문을 해독한다.\n\n## 두 장의 문서와 예언\n레오나르도가 두 장의 역사 자료 문서를 맞대어 보니 '두 번째 조각을 떠다니는 도시에 가져오면 선지자가 나타날 것이다'라는 문구가 나타났다. 앞서 마리오가 읽은 '선지자만이 그것을 열 수 있을 것이다', '에덴의 조각 2개'와 이어진다.\n\n## 리아리오의 지도\n[[caterina|카테리나]]의 전 남편 [[girolamo-riario|지롤라모 리아리오]]는 역사 자료 문서가 있는 모든 위치를 알아냈다고 자신했다. 카테리나는 [[vault|지하금고]]에는 이 지도 없이 갈 수 없다며 에지오에게 건넨다.\n\n## 손상된 메모리\n역사 자료 일부를 가진 채 메모리 데이터가 손상되어 화면에 '완료되지 않음'이 뜬다는 말이 나온다. 레오나르도는 또 다른 암호문을 반기며 글자를 바꿔 넣는 방법으로 해독한다.\n\n## 세계 지도\n모든 역사 자료를 서재 벽에 맞추자 세계 지도가 드러나고, 지하금고가 [[rome|로마]]에 있다는 것과 두 개의 열쇠가 필요하다는 것이 밝혀진다.\n\n## 알타이어의 역사자료 (어쌔신 크리드 II 엔딩)\n모든 역사 자료를 모으면 알타이어가 남긴 글 30쪽을 차례로 볼 수 있다. 2, 3, 10, 12, 15, 23쪽은 문서 없이 그림만 있다.\n- 1쪽: [[al-mualim|알 무알림]]을 없앤 뒤 유물과 씨름한 기록.\n- 4쪽: [[assassins|암살단]]의 세 가지 역설(평화를 추구하지만 암살이 도구이고, 열린 정신을 말하지만 복종을 요구하며, 맹신을 경계하지만 스스로 맹신에 빠진다)과 신조에 대한 물음.\n- 5쪽: 선행 인류는 어떤 존재이고 왜 이곳을 떠났는지, 유물은 남겨진 도구인지 버려진 장난감인지에 대한 물음.\n- 6쪽: [[robert-de-sable|로베르 드 사블레]]가 죽은 뒤의 [[templars|템플 기사단]]과 암살단의 개혁.\n- 7쪽: 아다를 잃은 이야기.\n- 8, 9쪽: 폭력과 진실에 대한 생각. 템플 기사단은 '새로운 세계의 질서'라는 교리로 세상을 재구성하려 하지만, 신조는 죽일 수 없고 언젠가 다시 발견된다.\n- 11쪽: 신화 속 인물들이 에덴의 조각으로 모습만 바뀐 한 사람일지도 모른다는 생각. 알 무알림은 예수가 실존 인물이고 군중 심리를 자극하는 데 뛰어났다고 했다.\n- 13쪽: 암살검 개선. 손가락을 자르지 않아도 되게 하고, 철 보호구를 더했다.\n- 14쪽: 억압받는 이들을 보며 [[masyaf|마시아프]]의 첨탑에서 관용과 평등, 교육을 논한 기록.\n- 16, 17쪽: 선악과 속에서 본 미래의 환영. 하늘까지 솟은 불기둥과 무너진 철탑.\n- 18쪽: 정체를 드러내지 않고 숨어 지내야 하는 이유.\n- 19쪽: 가볍고 강한 방어구를 만들었지만, 원수의 손에 넘어갈까 제조법을 지울지 고민한다.\n- 20쪽: 새로 불거진 유일신 신앙에 대한 비판.\n- 21쪽: 독의 재배와 증류, 독을 쓰는 검의 제작법.\n- 22쪽: 세상은 공처럼 둥글고 아직 발견되지 않은 땅이 많다는 지도.\n- 24쪽: 가족과 알 무알림, 언젠가 가질 아이들에 대한 생각.\n- 26쪽: 선악과를 섬의 숨겨진 금고에 봉인하기로 한다. 언젠가 문이 열리고 메시지가 전해지며 정해진 선지자를 만나게 될 것이라고 적는다.\n- 27쪽: 각지에서 모여든 이들이 첫 번째 신조 '아무 것도 진실이 아니다'를 발견했다는 이야기.\n- 28쪽: 암살검으로 작은 물체를 쏘는 손목 화기를 만들고, 폭약 제작법도 개선했다.\n- 29쪽: 동쪽에서 테무진, 곧 징기스칸의 군대가 몰려오자 그를 막으려 한다.\n- 30쪽: 죽음을 앞두고, 유물을 쓰지 않겠다는 맹세 앞에서 다시 흔들린다.\n\n## 니콜로 폴로에게 (어쌔신 크리드: 레벨레이션)\n1257년 알타이어는 [[niccolo-polo|니콜로 폴로]]에게 이 암호가 그가 묻고 싶은 많은 의문에 대한 답이 될 것이라며 건넸다.",
        sources: [...at(AC2_P4, [1281, 1343], [1350, 1365]), ...at(AC2_P6, [2132, 2205]), ...at(AC2_P7, [606, 645]), ...at(AC2_P9, [118, 142], [1662, 1680], [1857, 1885]), ...at(AC2_P15, [406, 440]), ...at(AC2_P23, [93, 150]), ...at(AC2_P26, [895, 935]), ...at(AC2_P30, [64, 108]), ...at(AC2_P32, [350, 420]), ...at(AC2_P33, [360, 1228]), ...at(ACR_P17, [1900, 2182])]
      },
      {
        id: "sanctuary", title: "성소", category: "장소",
        aliases: ["빌라 아디토레 성소", "Sanctuary"],
        summary: "빌라 아디토레 지하에 있는 암살단의 성소.",
        body: "## 개요\n[[mario-auditore|마리오]]에 따르면 증조할아버지가 [[assassins|암살단]]을 기리고 그 비밀을 지키려 지었다. 자유가 위험에 처했을 때 목숨을 아끼지 않고 자유를 수호했던 선대 암살자들의 석상이 있다.\n\n## 알타이어의 갑옷\n가운데에 [[altair|알타이어]]의 갑옷이 있다. 증조할아버지에 따르면 '완전한 때'가 이르기 전까지 열지 못한다.\n\n## 여섯 석상\n이탈리아 전역에 흩어진 [[assassin-tombs|지하 무덤]]에 몇백 년 전 이 여섯 석상이 있었다는 소문이 있다.\n\n## 알타이어의 갑옷 (어쌔신 크리드 II)\n여섯 개의 증표를 모두 모은 [[ezio|에지오]]는 성소에서 알타이어의 갑옷을 얻고, '감사합니다, 알타이어시여. 이 소중한 갑옷이 원수로부터 저를 지키도록 하소서'라고 기도한다.\n\n## 탈출 통로 (어쌔신 크리드: 브라더후드)\n[[monteriggioni|몬테리지오니]] 습격 때 에지오는 성소 안의 통로로 빠져나간다. 통로는 북쪽 성벽 밖으로 이어진다.\n\n## 현대의 성소 (어쌔신 크리드: 브라더후드)\n2012년 [[desmond|데스몬드]] 일행은 막힌 문 대신 지하 통로로 성소에 들어간다. 벽에는 에지오가 남긴 것으로 보이는 표식과 그 아래 1419, 1420, 1421이라는 숫자가 있다. 구조물이 튼튼하고 휴대전화 신호가 잡히지 않아 이곳에 [[animus|애니머스]]를 설치한다.\n\n## 지하금고의 문양\n2012년 [[rebecca-crane|레베카]]는 성소 벽의 문양이 [[vault|지하금고]] 문에 있는 문양과 같다고 했다.",
        sources: [...at(AC2_P7, [380, 438]), ...at(AC2_P23, [232, 340]), ...at(ACB_P2, [1708, 1810]), ...at(ACB_P3, [1080, 1240]), ...at(ACB_P30, [0, 170])]
      },
      {
        id: "assassin-tombs", title: "암살자의 무덤", category: "장소",
        aliases: ["암살단의 무덤", "지하 무덤"],
        summary: "이탈리아 전역에 흩어진 지하 무덤. 성소 석상과 관련된 보물이 있다고 한다.",
        body: "## 개요\n[[mario-auditore|마리오]]는 이탈리아 전역에 흩어진 지하 무덤에 몇백 년 전 [[sanctuary|성소]]의 여섯 석상이 있었고, 그 무덤들에 관련된 보물이 있다는 소문을 들었다고 한다. 어릴 적 찾아다녔지만 찾지 못했다.\n\n## 필수 무덤과 선택 무덤\n'노벨라의 비밀'은 본편 진행 중에 반드시 지나는 무덤이고, 나머지 무덤은 플레이어가 원하는 때에 들를 수 있는 선택 무덤이다. 아래 무덤 순서는 업로더가 플레이한 순서다.\n\n## 노벨라의 비밀\n[[florence|피렌체]]의 지하 납골당에서 첫 무덤을 지난다. [[shaun-hastings|션]]은 그곳 석상이 [[villa-auditore|빌라 아디토레]]에 있던 것과 똑같다고 하고, [[rebecca-crane|레베카]]가 무덤이 있는 곳을 데이터베이스에 표시해 둔다. 업로더 챕터 제목에 따르면 이 무덤은 '노벨라의 비밀'이고 다리우스의 증표가 있다.\n\n## 일 두오모의 비밀\n두오모 안에서 신부는 일꾼들에게 벽의 그림에서 떨어지고, 돔을 칠할 때 위에 있는 성물들을 건드리지 말라고 당부한다. [[ezio|에지오]]는 성당 안의 비계와 기둥을 높이 타고 올라가 무덤에 이르고 석관을 연다. 업로더 챕터 제목에 따르면 이 무덤은 '일 두오모의 비밀'이고 일타니의 증표가 있다.\n\n## 토레 그로싸의 비밀\n[[san-gimignano|산 지미냐노]]의 탑 안으로 들어가 경비병들을 피하고 쓰러뜨리며 높이 올라가 석관을 연다. 화면에 '토레 그로싸의 비밀' 동기화 완료가 뜬다. 업로더 챕터 제목에 따르면 웨이 유의 증표가 있다.\n\n## 라발디노의 비밀\n[[forli|포를리]]의 요새 아래 감옥과 통로를 지나며 경비병을 피하고 장치를 움직여 무덤에 이른다. 업로더 챕터 제목에 따르면 쿼란 갈의 증표가 있다.\n\n## 산 마르코의 비밀\n[[venice|베네치아]]의 산 마르코 대성당 안에서 경비병을 피해 장식과 기둥, 높은 창틀을 타고 오르내리며 길을 찾아 석관을 연다. 업로더 챕터 제목에 따르면 이 무덤은 '산 마르코의 비밀'이고 아뮤넷의 증표가 있다.\n\n## 비지타지오네의 비밀\n베네치아의 비지타지오네 성당 지하로 들어가 무덤을 찾는다. 업로더 챕터 제목에 따르면 이 무덤은 '비지타지오네의 비밀'이고 레오니우스의 증표가 있다.",
        sources: [...at(AC2_P7, [420, 438], [1252, 1260], [2253, 2270]), ...at(AC2_P9, [465, 510], [1225, 1240]), ...at(AC2_P10, [1522, 1560], [2200, 2245]), ...at(AC2_P12, [1558, 1600], [2270, 2320]), ...at(AC2_P18, [126, 1190]), ...at(AC2_P21, [441, 1401])]
      },
      {
        id: "la-volpe", title: "라 볼페", category: "인물",
        aliases: ["볼페", "La Volpe", "여우"],
        summary: "피렌체의 도둑. 이 도시에서 벌어지는 일을 다 안다.",
        body: "## 개요\n[[ezio|에지오]]의 주머니를 털어 달아났다가 붙잡힌다. 살인자, 망나니, 도둑이라 불리지만 그냥 '라 볼페'라고 부르라고 한다. 이 도시에서 벌어지는 일을 다 아는 게 자기 일이라고 한다. [[leonardo|레오나르도]]는 그를 '여우'라 부르며 메르카토 근처 도둑굴에 있다고 알려 준다.\n\n## 도움\n[[rome|로마]]에서 온 상인에게 들은 [[francesco-de-pazzi|프란체스코 데 파치]]의 비밀 모임을 알려 주고, 지하 납골당으로 엿들으러 가는 길을 안내한다. 파치가 성공하면 [[lorenzo-medici|로렌조]]를 잃고 [[florence|피렌체]]가 파치의 손에 넘어갈 거라고 걱정한다.\n\n## 암살단\n1488년 [[venice|베네치아]]에서 에지오와 함께 [[rodrigo-borgia|로드리고]]의 경비병들과 싸운다. 에지오는 이때 볼페도 암살자였다는 사실을 알게 된다.\n\n## 잠자는 여우 여관 (어쌔신 크리드: 브라더후드)\n로마에서 도둑 길드를 이끈다. 처음에는 [[machiavelli|마키아벨리]]가 교황 진영의 대사였고 [[cesare-borgia|체자레]]의 손님으로 여행했으며 빌라 공격 직전에 [[ezio|에지오]]를 버렸다며 그를 배신자로 의심한다. 에지오가 도둑 [[claudio|클라우디오]]의 목숨을 구한 뒤 에지오를 믿어 보기로 하고, 낡은 건물을 여관처럼 꾸민 '잠자는 여우 여관'에서 길드를 운영한다. 길드는 보르지아 경비들이 늘 지도록 손을 쓴 도박으로 수입을 얻는다. 에지오의 부탁으로 첩자들을 시켜 [[temple-treasure|선악과]]를 찾는다.\n\n## 물주와 피에트로\n체자레가 교황의 대금업자 아고스티노 치기가 아닌 '[[juan-borgia|물주]]'라는 사람과 거래한다고 알린다. [[lucrezia-borgia|루크레치아]]가 가까이하는 [[pietro|피에트로]]가 카스텔로 옆문 열쇠를 가지고 있다며 도둑들을 풀어 그의 위치를 알아봐 주겠다고 한다.\n\n## 마키아벨리를 향한 의심\n누군가 로드리고에게 카스텔로에 가지 말라고 경고했고, 마키아벨리가 피에트로 수색에 대해 물은 뒤 보르지아가 첩자들의 위치를 알게 되자, 빌라 습격과 카스텔로 일까지 모두 마키아벨리가 꾸민 일이라고 확신한다. 에지오는 그가 배신했다고 생각하지 않는다.\n\n## 오해가 풀리다\n마키아벨리를 직접 처치하려다 에지오에게 저지당하고, 진짜 배신자가 따로 있었다는 것을 알게 된다. 또 에지오에게 신세를 졌다고 하고, 마키아벨리에게 제대로 이야기해 본 지 오래됐다며 그를 데려간다.",
        sources: [...at(AC2_P7, [745, 760], [1011, 1095], [1220, 1241], [2356, 2405]), ...at(AC2_P23, [1460, 1530], [1650, 1660]), ...at(ACB_P10, [931, 1525]), ...at(ACB_P17, [1125, 1172]), ...at(ACB_P24, [93, 245]), ...at(ACB_P26, [1820, 1900])]
      },
      {
        id: "giuliano-medici", title: "줄리아노 데 메디치", category: "인물",
        aliases: ["줄리아노", "Giuliano de' Medici"],
        summary: "로렌조의 동생. 두오모에서 프란체스코 데 파치에게 살해되었다.",
        body: "## 개요\n[[lorenzo-medici|로렌조]]의 동생이다. 파치 음모 회합에서는 그가 미사에 빠지지 않게 해야 한다는 말이 나온다.\n\n## 최후\n두오모 앞에서 [[francesco-de-pazzi|프란체스코]]에게 \"배신자 놈\"이라 불리며 공격받고, 살려 달라고 애원했지만 죽임을 당한다.",
        sources: [...at(AC2_P7, [2192, 2200]), ...at(AC2_P8, [170, 200])]
      },
      {
        id: "poliziano", title: "폴리찌아노", category: "인물",
        aliases: ["Poliziano"],
        summary: "로렌조가 저택 문을 열라고 부른 사람.",
        body: "## 개요\n부상한 [[lorenzo-medici|로렌조]]가 저택에 도착해 \"폴리찌아노! 문을 열란 말이다!\"라고 외친다. 저택 안의 사람으로 보이며, 어쌔신 크리드 II 영상에서 더 나오지는 않는다.",
        sources: at(AC2_P8, [590, 600])
      },
      {
        id: "baroncelli", title: "베르나르도 바론첼리", category: "인물",
        aliases: ["바론첼리", "베르나르도", "베르나르도 반디니 디 바론첼리", "Bernardo Baroncelli", "Bernardo"],
        summary: "파치 음모에 가담한 템플 기사단 청부업자. 첫 일격을 맡았고, 산 지미냐노에서 에지오에게 처단되었다.",
        body: "## 개요\n[[lorenzo-medici|로렌조]]가 알려 준 음모자 중 한 명이다.\n\n## 파치 음모의 회합\n성당 회합에서 \"베르나르도\"라는 이름으로 나와, 검, 몽둥이, 도끼, 갑옷, 활까지 다 준비됐다고 보고한다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 이름은 베르나르도 반디니 디 바론첼리다. 사촌들이 유배된 일 때문에 메디치 가문을 증오하며 자랐다. 낮에는 파치의 은행에서 일했지만, 밤에는 템플 기사단원으로 살인도 서슴지 않았다. 파치 음모에서 첫 번째 일격을 맡았다.\n\n## 회합의 베르나르도와 같은 인물\n회합에서는 성 없이 \"베르나르도\"로만 불려서 어쌔신 크리드 II 영상만으로는 직접 확인되지 않는다. 어쌔신 크리드 위키에 따르면 회합에서 무기를 댄 베르나르도가 바로 바론첼리다.\n\n## 도주와 최후\n메디치가 그를 체포했지만 자막에 따르면 '콘스탄티노플레에서 이송 도중에' 탈출해 [[san-gimignano|산 지미냐노]]에 숨었다. 계속 도망치면 된다며 잠잘 곳을 걱정하다가 [[ezio|에지오]]에게 처단된다. 죽기 전 모임이 소집되면 성당에서 모인다고 말한다.",
        sources: [...at(AC2_P7, [2164, 2172]), ...at(AC2_P9, [100, 112], [184, 205]), ...at(AC2_P10, [1294, 1320], [1365, 1440]), ...at(AC2_P10, [0, 10])]
      },
      {
        id: "stefano-da-bagnone", title: "스테파노 다 바뇨네", category: "인물",
        aliases: ["스테파노", "바뇨네", "스테파노 다 바노네", "Stefano da Bagnone"],
        summary: "파치 음모에 가담한 템플 기사단 청부업자. 로렌조를 뒤에서 찔렀고, 수도원에서 에지오에게 처단되었다.",
        body: "## 개요\n[[lorenzo-medici|로렌조]]가 알려 준 음모자 중 한 명이다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 악질 중의 악질로, [[rome|로마]]에서 [[templars|템플 기사단]]의 해결사로 훈련받았다. 로렌조 데 메디치를 뒤에서 찌른 사람이다.\n\n## 제의를 입은 이유\n수도원에서 기도하자는 수도사에게 하느님의 존재를 비웃는다. 제의를 입은 건 메디치에게 접근하기 위해서였다고 말한다.\n\n## 최후\n수도원에서 [[ezio|에지오]]에게 처단된다. [[jacopo-de-pazzi|야코포]]의 행방을 묻자 '로마의 신들의 그림자가 드리운 곳에서' 만난다고 답한다.",
        sources: [...at(AC2_P9, [100, 112], [202, 214]), ...at(AC2_P10, [952, 1042]), ...at(AC2_P10, [0, 10])]
      },
      {
        id: "antonio-maffei", title: "안토니오 마페이", category: "인물",
        aliases: ["마페이", "Antonio Maffei"],
        summary: "파치 음모에 가담한 템플 기사단원. 로렌조의 목을 베었고, 산 지미냐노에서 에지오에게 처단되었다.",
        body: "## 개요\n[[lorenzo-medici|로렌조]]가 알려 준 음모자 중 한 명이다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 [[florence|피렌체]] 용병대가 악행을 저지른 볼테라 사건의 증인이었다. 마페이는 이를 로렌조의 탓으로 여겨, 복수하려고 [[templars|템플 기사단]]에 들어갔다. 결국 로렌조의 목을 벤 것이 마페이였다.\n\n## 최후\n[[san-gimignano|산 지미냐노]]에서 가장 높은 요새 위에 궁병들을 두고, 시민들에게 회개하라며 성경 구절을 외치고 화살을 쏜다. [[ezio|에지오]]에게 \"물러가라 악마야!\"라고 외치다 처단된다.",
        sources: [...at(AC2_P9, [100, 112], [211, 228]), ...at(AC2_P11, [479, 497], [544, 690])]
      },
      {
        id: "francesco-salviati", title: "프란체스코 살비아티", category: "인물",
        aliases: ["살비아티", "대주교 프란체스코 살비아티", "Francesco Salviati"],
        summary: "파치 음모에 가담한 대주교. 산 지미냐노에서 에지오에게 처단되었다.",
        body: "## 개요\n[[lorenzo-medici|로렌조]]가 알려 준 음모자 중 한 명인 대주교다. [[francesco-de-pazzi|프란체스코 데 파치]]와는 다른 인물이다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 자신이 [[florence|피렌체]]의 다음 대주교가 되리라 굳게 믿었지만, 로렌조는 그에게 협조적이지 않았다. 결국 [[templars|템플 기사단]]의 제안을 받아들였고, 병력을 이끌고 도시로 들어왔다.\n\n## 최후\n[[san-gimignano|산 지미냐노]]의 빌라에 숨어 있다가 [[ezio|에지오]]와 용병들의 습격을 받는다. 죽기 전 [[jacopo-de-pazzi|야코포]]는 에지오가 올 걸 이미 알고 있고 절대 모습을 드러내지 않는다고 말한다.",
        sources: [...at(AC2_P9, [100, 112], [226, 241]), ...at(AC2_P10, [70, 95], [121, 300]), ...at(AC2_P10, [0, 10])]
      },
      {
        id: "caterina", title: "카테리나 스포르차", category: "인물",
        aliases: ["카테리나", "카테리나 스포르자", "Caterina Sforza"],
        summary: "밀라노 공작의 딸이자 포를리 성주의 아내. 에지오가 강둑에서 구해 주었다.",
        body: "## 개요\n물 건너편 강둑에 고립되어 도와 달라고 외치던 여인이다. [[ezio|에지오]]가 보트를 저어 데리러 가서 선착장까지 태워 주고, 그녀는 자신을 카테리나라고 소개한다.\n\n## 베네치아행 배\n통행권이 없어 배를 타지 못하던 에지오와 레오나르도가 편안히 갈 수 있도록 말해 둔다. [[forli|포를리]]에 들르면 꼭 한번 대접하고 싶다고 한다.\n\n## 정체\n[[leonardo|레오나르도]]에 따르면 이름은 카테리나 스포르차로, 밀라노 공작의 딸이다. 남편은 포를리의 성주이고, 젊고 아름다운 외모만큼이나 힘 있고 위험한 여인이라고 한다.\n\n## 표기\n어쌔신 크리드 II 영상의 한글 자막에는 '카테리나 스포르자'로 나온다.\n\n## 포를리의 성주 부인\n1488년 포를리에서 에지오를 맞이한다. 남편이 다스리던 도시였지만 남편은 이제 세상에 없고, 그를 처음부터 별로였다고 말한다. [[machiavelli|마키아벨리]]에 따르면 남편 [[girolamo-riario|지롤라모 리아리오]]는 [[templars|템플 기사단]]에 협조하고 있었다. [[orsi|오르시 일당]]이 쳐들어오자 성벽 위에서 적들에게 거침없이 맞서고, 아이들 [[bianca-sforza|비앙카]]와 [[octaviano|옥타비아노]]를 걱정한다.\n\n## 아이들\n딸 비앙카와 아들 옥타비아노가 오르시 형제에게 붙잡히자, 협박에는 굴하지 않으면서 에지오에게 아이들을 데려와 달라고 한다. 이후 에지오에게 전 남편 리아리오의 지도를 건넨다.\n\n## 남편의 죽음\n[[shaun-hastings|션]]의 데이터베이스에 따르면 카테리나가 오르시 형제를 고용해 남편 지롤라모 리아리오를 죽였다.\n\n## 브라더후드 데이터베이스\n어쌔신 크리드: 브라더후드의 데이터베이스 카드에 따르면 생년월일은 1463년, 직업은 포를리의 백작 부인, 귀족이다. 밀라노의 궁에서 자라 여러 학문과 함께 아버지에게서 전쟁의 기술을 배웠고, 연금술과 사냥에 열정을 보였다. 1473년 교황의 조카 지롤라모 리아리오와 약혼해 14살에 결혼했다. 교황이 죽고 [[rome|로마]]가 약탈자들에게 넘어갔을 때는 임신 7개월의 몸으로 [[castel-sant-angelo|산탄젤로 성]]으로 피신해 바티칸을 지켜 냈다. 1484년 포를리로 옮겼고, 1488년 오르시 형제가 남편을 청부살인한 뒤 포를리와 이몰라의 최고 권력자가 되었다. 주변 군주들과 우호적인 관계를 맺고 세금 제도를 고치고 군대를 조직했으며, 해를 가한 자에게는 가족 전체를 멸할 만큼 무자비하게 복수했다. 1499년 [[cesare-borgia|체자레]]가 포를리를 교황령으로 복속시키려고 정복전을 일으켰다.\n\n## 몬테리지오니 (어쌔신 크리드: 브라더후드)\n에지오의 귀환을 축하하러 [[monteriggioni|몬테리지오니]]에 온다. 교황의 군대가 다시 포를리로 진군하고 있다며 에지오의 용병들에게 도움을 청한다. 그날 밤을 에지오와 함께 보내고, 습격이 시작되자 자기 병사들로 적을 포위하겠다고 나선다.\n\n## 산탄젤로 성 (어쌔신 크리드: 브라더후드)\n[[lucrezia-borgia|루크레치아]]에게 로마 시민들 앞으로 끌려 나오지만, 끝까지 시민들에게 자유를 맞이할 때가 올 거라고 외친다. 감옥에서 루크레치아에게 맞고, 경비병들을 꾀어 에지오가 그들을 쓰러뜨릴 틈을 만든다. 에지오에게 구출되어 빌라에서의 그날 밤은 포를리를 지키기 위한 일이었다고 털어놓고, [[tiber-island|티베르 섬]]의 마키아벨리에게로 먼저 달아난다.\n\n## 티베르 섬\n[[la-volpe|라 볼페]]가 티베르 섬으로 데려와 치료를 받는다. 체자레가 로마냐에서 대군을 지휘하고 있어 지금 공격해서는 접근할 수 없을 거라고 말한다.\n\n## 작별 (어쌔신 크리드: 브라더후드)\n포를리가 없으면 쓸모가 없다며 [[florence|피렌체]]로 가서 아이들과 함께 자신의 땅이 수복되기를 기다리겠다고 한다. 떠나면서 에지오에게 이제 그가 암살자들의 지도자이니 그들을 단결시켜 로마를 되찾으라고 하고, '암살자들에게 승리를!'이라고 외친다.\n\n## 죽음\n[[shaun-hastings|션]]에 따르면, 피렌체로 돌아가 자기 땅을 돌려 달라고 청원했지만 실패했고, 그 뒤 폐렴으로 죽었다.\n\n## 카스텔로\n1500년 붙잡힌 카테리나는 카스텔로의 감옥으로 옮겨질 예정이었다. 마키아벨리는 에지오가 카테리나를 데리고 카스텔로에서 도망칠 때 폭발을 일으킨 것이 자신이었다고 밝혔다.",
        sources: [...at(AC2_P13, [695, 885]), ...at(AC2_P14, [10, 35]), ...at(AC2_P14, [16, 23]), ...at(AC2_P12, [6, 10]), ...at(AC2_P25, [140, 290], [340, 540], [1130, 1160]), ...at(AC2_P26, [6, 100], [863, 935], [115, 140]), ...at(ACB_P2, [1020, 1030], [842, 862], [1077, 1180]), ...at(ACB_P13, [290, 2015]), ...at(ACB_P15, [1066, 1110]), ...at(ACB_P17, [1200, 1240]), ...at(ACB_P20, [40, 60]), ...at(ACB_P12, [116, 170]), ...at(ACB_P26, [1929, 2152])]
      },
      {
        id: "venice", title: "베네치아", category: "장소",
        aliases: ["베네치아 공화국", "Venezia", "Venice"],
        summary: "에지오가 1481년에 도착한 도시.",
        body: "## 개요\n화면에 '베네치아 공화국 1481년'이 나온다. [[leonardo|레오나르도]]는 리알토, 산 마르코, 아르세날레가 있는 아름다운 곳이라고 들뜬다. 알비세는 리알토 다리, 가장 오래된 교회인 산 지아코모 디 리알토, 시장, 세타 궁전을 소개한다.\n\n## 상인들\n알비세에 따르면 [[emilio|에밀리오 디 파르마]]가 상인들을 하나로 연합시키려 했지만 저항이 있었다. 시장에서는 자릿세를 낸 상인도 경비병에게 끌려간다.\n\n## 세타 궁전\n에밀리오 디 파르마의 궁전이었으나, [[antonio|안토니오]]와 도둑들이 점령한다.\n\n## 션의 데이터베이스: 산 마르코 대성당\n[[shaun-hastings|션]]의 데이터베이스에 따르면 산 마르코 대성당은 알렉산드리아에서 훔쳐 온 [[marco-barbarigo|마르코]] 성인의 유해를 보관하려고 828년에 지어졌고, 지금의 비잔틴 양식은 1063년에 완성되었다. 정면의 장식물은 대부분 [[templars|템플 기사단]]이 가져온 것이거나 거상들이 기부한 것이다.",
        sources: [...at(AC2_P12, [879, 890]), ...at(AC2_P15, [8, 12], [108, 330]), ...at(AC2_P16, [1685, 1725]), ...at(AC2_P18, [15, 25])]
      },
      {
        id: "rosa", title: "로사", category: "인물",
        aliases: ["Rosa"],
        summary: "베네치아 도둑 길드의 도둑. 벽타기에 능하다.",
        body: "## 개요\n세타 궁전 벽을 넘다가 화살에 허벅지를 맞는다. [[ezio|에지오]]와 함께 달아나 [[antonio|안토니오]]의 은신처에서 치료받는다. 안토니오는 로사를 딸보다 소중한 아이라고 한다.\n\n## 벽타기\n회복한 뒤 에지오에게 높이 뛰어오르는 벽타기를 가르쳐 달라는 부탁을 받고, 프랑코에게 시범을 보이게 한다.\n\n## 탑 꼭대기 경주\n높이 뛰어오르는 기술로 탑 꼭대기까지 경주하며 에지오를 시험하고, 가르칠 건 다 가르쳤다고 한다. 세타 습격에서는 안토니오가 들어올 수 있게 문을 연다.\n\n## 에지오의 생일 (1488년)\n생일을 맞은 에지오가 아버지와 형제들이 죽은 걸 본 지 딱 10년이 되었다며 아직 그 이유를 모르겠다고 털어놓자, 생일 선물로 사이프러스로 떠났던 배가 기록된 아르세날레 운송 목록을 건네며 그 배가 내일 돌아온다고 알려 주었다.",
        sources: [...at(AC2_P15, [549, 625], [1200, 1290], [1782, 1897]), ...at(AC2_P16, [723, 855], [1685, 1700]), ...at(AC2_P23, [10, 14], [28, 200])]
      },
      {
        id: "antonio", title: "안토니오", category: "인물",
        aliases: ["Antonio", "안토니오 아저씨"],
        summary: "베네치아 도둑들을 이끄는 인물. 에지오와 손을 잡았다.",
        body: "## 개요\n[[rosa|로사]]가 '안토니오 아저씨'라 부르는 도둑들의 우두머리다. [[florence|피렌체]]와 토스카나에서부터 [[ezio|에지오]]에 대한 소문을 들었다고 한다. 성은 어쌔신 크리드 II 영상에서 아직 나오지 않았다.\n\n## 동맹\n세타 궁전 일로 손해를 입었고, [[emilio|에밀리오]]와 같은 적을 둔 에지오에게 부하들을 도와 달라고 한다. 이후 에밀리오에게 넘어간 배신자들을 처리해 달라고 부탁한다.\n\n## 세타 점령\n에지오와 함께 에밀리오의 궁수들로 변장하고 세타 궁전을 습격해 점령한다. 에밀리오가 사람들에게서 빼앗은 것을 다시 돌려주자고 한다. [[carlo-grimaldi|카를로 그리말디]]가 원로회 중 한 명이라고 알려 준다.\n\n## 출신\n아버지는 구두 수선공, 어머니는 접시나 닦는 시녀였다. 열심히 공부했지만 귀족들은 출신 성분으로 사람을 판단했다고 한다. 진짜 [[venice|베네치아]]의 귀족은 좀도둑, 용병, 창녀인 자기들이라고 말한다.\n\n## 테오도라와 함께\n도르소두로의 [[teodora|테오도라 수녀]] 집에서 에지오를 다시 만난다. 황금 가면을 가진 자를 죽이지 말고 가면만 훔치라고 조언한다.",
        sources: [...at(AC2_P15, [1140, 1310], [1669, 1762], [1897, 1930]), ...at(AC2_P16, [1165, 1215], [1700, 1760]), ...at(AC2_P19, [115, 175]), ...at(AC2_P20, [366, 400], [1700, 1730])]
      },
      {
        id: "emilio", title: "에밀리오 디 파르마", category: "인물",
        aliases: ["에밀리오", "Emilio"],
        summary: "세타 궁전의 주인. 베네치아 상인들을 하나로 묶으려 했고, 에지오에게 처단되었다.",
        body: "## 개요\n알비세에 따르면 세타 궁전이 에밀리오 디 파르마의 집이다. 이곳 상인들을 하나로 연합시키려 했지만 저항하는 세력과 충돌이 있었다.\n\n## 안토니오와의 대립\n[[antonio|안토니오]]는 에밀리오가 궁전 경비를 더 강화할 거라고 한다. 에밀리오는 안토니오의 부하 몇몇을 뇌물과 협박으로 끌어들여 계획을 빼냈다.\n\n## 표기\n어쌔신 크리드 II 영상의 한글 자막에는 '에밀리오 디 파르마'로 나온다.\n\n## 최후\n도둑들에게 붙잡힌 이들을 처형하려다 실패하고, 세타 궁전을 습격당한다. [[carlo-grimaldi|카를로 그리말디]]에게서 주군이 모임을 소집했다는 말을 듣고 달아나려다 [[ezio|에지오]]에게 처단된다. 자신이 원한 건 단결, 안정, 치안뿐이었다고 말한다. [[florence|피렌체]]의 형제들에게 무기를 대고 있었다고 한다.",
        sources: [...at(AC2_P15, [269, 300], [1700, 1720], [1912, 1930]), ...at(AC2_P16, [90, 125], [1540, 1615], [1640, 1660]), ...at(AC2_P16, [1540, 1560])]
      },
      {
        id: "carlo-grimaldi", title: "카를로 그리말디", category: "인물",
        aliases: ["카를로", "Carlo Grimaldi"],
        summary: "베네치아 원로회의 한 사람. 몬체니고 도제를 독살하고 에지오에게 처단되었다.",
        body: "## 개요\n[[antonio|안토니오]]에 따르면 원로회 중 한 명이다. [[ezio|에지오]]는 그가 정부와 관련된 사람 같다고 한다.\n\n## 에밀리오와의 대화\n세타 궁전에서 [[emilio|에밀리오]]에게 암살자가 [[venice|베네치아]]에 와 있다고 경고한다. '주군'께서 모임을 소집했다며, 사흘 후 산토 스테파노에서 모인다고 전한다.\n\n## 도제 독살 계획\n[[mocenigo|몬체니고 도제]]와 가장 가까운 사람으로, 도제의 비위를 맞추려 애쓴다. '주군'의 계획에 따라 도제의 음식에 독을 타는 역할을 맡는다. 도제가 자기 말을 귀담아듣지는 않지만 경계하지도 않는다고 한다.\n\n## 최후\n두칼레 궁전에서 몬체니고 도제가 독이 든 잔을 마시게 한 뒤, 에지오를 살인자로 몰아세운다. 달아나다 에지오에게 처단된다. 죽기 전 우리 같은 사람들은 자신을 위한 최선을 선택할 뿐이라고 말한다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 모나코에서 큰 정치적 야망을 품고 왔고, 베네치아 귀족들에게 귀한 대접을 받으며 믿을 만한 사람으로 알려져 뒷거래에도 끼게 되었다. 원로회의 일원이 된 이야기가 유명하다. 원로회 회장이던 이그나시오 콘타리니의 집에 갔다가 그의 딸을 만났는데, 딸은 정략결혼을 피해 어려서부터 사랑한 하인의 아들과 밀라노로 도망치려 했다. 카를로는 배를 타고 밤에 도망치라고 했지만, 두 사람이 배에 오르자 이그나시오가 갑판에서 기다리고 있었다. 카를로는 콘타리니 가문에 대한 충성심으로 포상까지 받았다.",
        sources: [...at(AC2_P16, [1540, 1600], [1735, 1760]), ...at(AC2_P17, [373, 530], [720, 820]), ...at(AC2_P19, [518, 612], [612, 700], [1590, 1700])]
      },
      {
        id: "marco-barbarigo", title: "마르코 바바리고", category: "인물",
        aliases: ["마르코", "Marco Barbarigo"],
        summary: "몬체니고의 뒤를 이은 템플 기사단의 도제. 축제 밤에 에지오에게 처단되었다.",
        body: "## 개요\n[[silvio-barbarigo|실비오]]의 사촌이자 [[agostino-barbarigo|아고스티노]]의 형이다. 한국어 자막에서 실비오는 그를 '형님'이라 부른다. 성은 '바바리고 가문에서 다음 도제가 나오지 않을 수도 있다'는 말에서 나온다. 경호원 [[dante|단테]]를 두었다.\n\n## 도제 자리\n[[silvio-barbarigo|실비오]]와 누가 도제가 될지 다툰다. 두건 쓴 '주군'은 [[mocenigo|몬체니고 도제]]가 죽은 뒤 마르코가 그 자리를 차지하게 하라고 한다. 도제에게 쓸 독으로 칸타렐라를 구하겠다고 한다.\n\n## 도제가 되다\n몬체니고가 죽은 뒤 새 도제가 된다. [[antonio|안토니오]]는 그가 지난번 상대보다 훨씬 강하고 절대 궁전을 떠나지 않는다고 한다. 축제 밤에는 황금 가면을 가진 사람만 들어갈 수 있는 파티를 연다.\n\n## 최후\n축제 파티에서 연설한 뒤 [[ezio|에지오]]에게 처단된다. 아직 때가 이르지 않았다고 외친다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 형인 아고스티노는 위대한 업적으로 유명하지만, 마르코도 [[venice|베네치아]] 역사에 길이 남을 인물이다. 걸음마를 시작할 때부터 엄청난 고집을 부렸다고 전해지고, 원하는 건 뭐든 손에 넣어야 했다. 가문이 사들인 보석과 함선은 모두 마르코의 지시로 구매했다. 아내 카를로타는 원래 자신의 경호원 [[dante|단테 모로]]의 아내였다.\n\n## 동생 아고스티노\n동생 [[agostino-barbarigo|아고스티노]]는 마르코가 보르지아 놈들에게 놀아나더니 자초한 일이라고 말한다.\n\n## 속임수\n실비오를 처단한 뒤 에지오는 실비오가 마르코를 제거하고 도제가 되려던 게 아니라 베네치아를 떠나려 했던 것이며, 이 모든 게 속임수였다고 말했다.",
        sources: [...at(AC2_P17, [557, 720], [750, 860]), ...at(AC2_P20, [195, 220], [540, 560], [2230, 2400], [230, 262]), ...at(AC2_P21, [170, 185]), ...at(AC2_P22, [1840, 1931])]
      },
      {
        id: "silvio-barbarigo", title: "실비오 바바리고", category: "인물",
        aliases: ["실비오", "Silvio Barbarigo"],
        summary: "바바리고 가문 사람. 아르세날레에서 에지오에게 처단되었다.",
        body: "## 개요\n[[marco-barbarigo|마르코]]의 사촌으로, 한국어 자막에서는 마르코가 '동생'이라 부른다. [[carlo-grimaldi|카를로]]와 함께 다니며 도제를 끌어들이는 일을 재촉한다.\n\n## 도제 자리\n전체 작전을 계획한 사람이 도제 자리를 맡아야 한다며 사촌 마르코와 다툰다.\n\n## 축제의 경기\n축제 결투에서 [[dante|단테]]를 보내 [[ezio|에지오]]를 쓰러뜨리게 하고, 미리 손을 써 황금 가면이 단테에게 가게 한다.\n\n## 아르세날레\n마르코가 죽은 뒤 200명이 넘는 용병을 끌고 아르세날레로 쳐들어가고, 전체 군대를 주무를 권력을 갖고 있다. 부하들을 보내 [[bartolomeo|바르톨로메오]]를 잡아 가둔다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 부유한 상인의 아들로, 아버지가 가문의 재산을 상속받지 못하게 되면서 정치판에 등장했다. 그때부터 자신의 아버지를 죽인 삼촌을 위해 일해야 했다. 설득의 대가였던 실비오는 곧 삼촌의 조언자가 되었고, 소란조 가문이 바바리고 가문을 상대로 꾸민 음모를 미리 알아챘다. 그는 부활절 축하 파티를 열어 소란조 가문 사람들을 초대하고, 정원에 아이들을 위한 인형극을 마련한 뒤 부모들을 지붕으로 데려가 건배하는 척하며 장문마다 배치해 둔 궁병들에게 신호를 보냈다. 그 뒤 소란조 가문은 바바리고 가문에 덤빌 생각을 하지 못했다. 10년쯤 지나 실비오는 삼촌의 집을 차지했다. 역사책에는 삼촌이 침대에서 죽었다고 나온다.\n\n## 최후\n아르세날레에서 에지오의 가족을 조롱하다가 배를 타고 달아나려 한다. 배 위에서 에지오에게 처단되며, 도제 자리는 위장이었고 사이프러스가 목적지였다고 말한다.",
        sources: [...at(AC2_P17, [373, 530], [600, 690]), ...at(AC2_P20, [1500, 1645]), ...at(AC2_P21, [195, 215], [1435, 1445], [228, 300]), ...at(AC2_P22, [1560, 1720], [1720, 1860])]
      },
      {
        id: "dante", title: "단테 모로", category: "인물",
        aliases: ["단테", "Dante Moro"],
        summary: "마르코 바바리고의 경호원. 원래 도시경비대장이었다.",
        body: "## 개요\n[[marco-barbarigo|마르코]] 일행에게 누군가 쫓고 있다고 알린다. 마르코는 두 번이나 자기 목숨을 살린 친구로, 말수가 없는 걸 빼면 훌륭한 젊은이라고 한다.\n\n## 황금 가면\n축제 경기에서 [[silvio-barbarigo|실비오]]의 지시로 [[ezio|에지오]]와 싸우고, 실비오가 미리 손을 써 황금 가면의 주인으로 발표된다. 파티로 가던 중 에지오에게 가면을 도둑맞는다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 단테 모로는 도시경비대장이었고, [[venice|베네치아]]에서 명망 있는 가문의 독자였다. 마르코와 가까운 친구였지만, 마르코는 단테의 아내 카를로타를 탐냈다. 가톨릭 교리상 이혼할 수 없어 남편이 죽어야 했기에, 마르코는 단테를 죽이기로 한다. 단테는 몸에 세 번, 머리에 한 번 칼에 찔리고도 살아남았지만 뇌를 크게 다쳐 유아 수준의 지능을 갖게 되었다. 마르코는 친구의 아내를 얻고 단테를 영원히 자신의 노예로 두었다.\n\n## 최후\n아르세날레에서 실비오를 지키다가, 실비오에 이어 에지오에게 쓰러진다.",
        sources: [...at(AC2_P17, [686, 720]), ...at(AC2_P20, [1500, 1645], [1680, 1730], [258, 310]), ...at(AC2_P22, [1560, 1580], [1840, 1880])]
      },
      {
        id: "mocenigo", title: "몬체니고", category: "인물",
        aliases: ["몬체니고 도제", "도제", "Mocenigo"],
        summary: "베네치아의 도제. 카를로 그리말디에게 독살되었다.",
        body: "## 개요\n[[venice|베네치아]]의 도제다. [[carlo-grimaldi|카를로 그리말디]]가 가장 가까이 지내지만, 카를로의 말을 귀담아듣지 않는다고 한다.\n\n## 독살 계획\n두건 쓴 '주군'은 몬체니고 도제를 오늘 밤 없애고 [[marco-barbarigo|마르코 바바리고]]를 그 자리에 앉히려 한다. 카를로가 도제의 음식에 칸타렐라를 타기로 한다.\n\n## 표기\n어쌔신 크리드 II 영상의 한글 자막 표기 '몬체니고'를 따랐다.\n\n## 죽음\n두칼레 궁전에서 카를로 그리말디가 건넨 독이 든 잔을 마시고 죽는다. [[ezio|에지오]]가 마시지 말라고 외쳤지만 이미 늦었다.\n\n## 음모\n1488년 에지오는 몬체니고의 죽음도 [[vault|지하금고]]를 찾기 위한 [[rodrigo-borgia|로드리고 보르지아]]의 음모였다고 깨달았다.",
        sources: [...at(AC2_P17, [400, 470], [740, 860]), ...at(AC2_P19, [1590, 1640]), ...at(AC2_P19, [1590, 1600]), ...at(AC2_P23, [10, 14], [28, 200])]
      },
      {
        id: "teodora", title: "테오도라", category: "인물",
        aliases: ["테오도라 수녀", "Teodora"],
        summary: "베네치아 도르소두로의 수녀. 기녀 집을 운영한다.",
        body: "## 개요\n[[leonardo|레오나르도]]가 '수녀'라고 소개하며, '뭐, 수녀라고 부를 수도 있겠지'라고 덧붙인다. 도르소두로 구에서 기녀들을 거느린 집을 운영하고, [[antonio|안토니오]]와 아는 사이다.\n\n## 믿음\n자신은 이미 주님과 결혼했다고 말한다. 어린 시절 교회에 끌렸지만 신을 머리 속에만 두는 사람들에게 환멸을 느꼈고, 구원을 얻으려면 사랑하는 법부터 배워야 한다며 자신만의 교회를 만들었다고 한다.\n\n## 황금 가면\n[[marco-barbarigo|마르코]]의 축제 파티에 들어가려면 황금 가면이 필요하다고 알려 주고, 축제 경기와 가면 훔치기에서 기녀들로 [[ezio|에지오]]를 돕는다.\n\n## 암살단\n1488년 [[rodrigo-borgia|로드리고]]와의 싸움 뒤 [[mario-auditore|마리오]] 일행과 함께 모인 자리에 있다.",
        sources: [...at(AC2_P20, [200, 220], [366, 670], [1680, 1730]), ...at(AC2_P23, [1600, 1660])]
      },
      {
        id: "agostino-barbarigo", title: "아고스티노 바바리고", category: "인물",
        aliases: ["아고스티노", "Agostino Barbarigo"],
        summary: "마르코 바바리고의 동생. 마르코가 죽은 뒤 도제가 될 사람이다.",
        body: "## 개요\n[[antonio|안토니오]]가 [[ezio|에지오]] 덕분에 곧 [[venice|베네치아]]의 도제가 될 사람이라고 소개한다. 형 [[marco-barbarigo|마르코]]의 죽음에 대해서는 보르지아 놈들에게 놀아나더니 자초한 일이라고 말한다. [[shaun-hastings|션]]의 데이터베이스는 아고스티노가 위대한 업적으로 유명하다고 한다.\n\n## 승계\n40인회가 아직 그의 승계를 인정하지 않았고, [[silvio-barbarigo|실비오]]가 군대를 주무르고 있어 직권으로 그를 끌어내리지 못한다. 대신 에지오에게 [[bartolomeo|바르톨로메오 드 알비아노]]를 찾아가라고 한다.",
        sources: [...at(AC2_P20, [230, 240]), ...at(AC2_P21, [155, 225])]
      },
      {
        id: "bartolomeo", title: "바르톨로메오 드 알비아노", category: "인물",
        aliases: ["바르톨로메오", "Bartolomeo d'Alviano"],
        summary: "실비오 바바리고에게 원한이 많은 용병대장. 에지오가 철창에서 구해 주었다.",
        body: "## 개요\n[[agostino-barbarigo|아고스티노]]에 따르면 그와 그의 부하들은 [[silvio-barbarigo|실비오]]에게 쌓인 게 많고, 아르세날레 남쪽 군사 지역에 산다.\n\n## 철창 속의 전사\n실비오의 부하들에게 잡혀 철창에 갇혀 있으면서도, 손을 묶어도 너희쯤은 문제없다며 병사들에게 욕설을 퍼붓는다. 실비오를 조종하는 자가 누군지 안다고 하며, 그 얍삽한 녀석을 오래전부터 상대해 왔다고 말한다. [[ezio|에지오]]가 풀어 주자 함께 실비오의 병사들과 싸운다. 막사로 가면서 '비앙카는 아무 일 없겠지?'라고 걱정한다.\n\n## 비앙카\n바르톨로메오가 걱정하던 '비앙카'는 그의 검이다. 막사로 돌아와 검을 되찾고 '오, 내 사랑!'이라며 반긴다.\n\n## 아르세날레\n부하들을 되찾은 뒤 에지오와 함께 아르세날레 작전을 세운다. 실비오를 해치운 뒤 군사 지역을 되찾는다.\n\n## 베네치아의 싸움\n1488년 [[venice|베네치아]]에서 에지오와 함께 [[rodrigo-borgia|로드리고]]의 경비병들과 싸운다. 비앙카가 오늘 엄청 배가 고픈 모양이라고 외친다.\n\n## 사촌 파비오\n[[fabio-orsini|파비오 오르시니]]는 그의 사촌으로, 그에게서 에지오의 이야기를 많이 들었다고 한다.\n\n## 알비아노 막사 (어쌔신 크리드: 브라더후드)\n아내 [[pantasilea|판타실레아]]와 함께 [[alviano-barracks|알비아노 막사]]에 있다. 보르지아 군을 몰아낸 뒤 막사를 보강하고, [[ezio|에지오]]의 부탁으로 부하들을 시켜 [[cesare-borgia|체자레]]와 [[rodrigo-borgia|로드리고]]의 움직임을 감시하게 한다. 막사 아래층 경기에 돈을 걸기도 한다.\n\n## 판타실레아 구출 (어쌔신 크리드: 브라더후드)\n프랑스군이 막사를 공격하고 [[baron-de-valois|발루아 남작]]이 판타실레아를 인질로 잡자, 에지오의 계획대로 포로로 꾸며 프랑스군 진지에 들어간다. 속임수를 좋아하지 않는다며 에지오의 아버지가 쓴 '사람들이 서로 속이지 않는 날이 올 것이다'라는 말을 떠올린다. 아내를 구한 뒤 그녀에게 왕자님이라 불리자 이제 왕자다워져야겠다고 한다.",
        sources: [...at(AC2_P21, [210, 225], [1400, 1832]), ...at(AC2_P22, [4, 35], [915, 965], [1860, 1900]), ...at(AC2_P23, [1490, 1500]), ...at(ACB_P7, [1728, 1740]), ...at(ACB_P8, [1137, 1653]), ...at(ACB_P22, [78, 1712])]
      },
      {
        id: "machiavelli", title: "니콜로 마키아벨리", category: "인물",
        aliases: ["마키아벨리", "니콜로 디 베르나르도 데이 마키아벨리", "Niccolò Machiavelli"],
        summary: "암살단의 일원. 1488년 베네치아에서 에지오 앞에 처음 정체를 밝혔다.",
        body: "## 개요\n자신을 '니콜로 디 베르나르도 데이 마키아벨리'라고 소개하며, 인류의 발전을 수호하도록 훈련받은 [[assassins|암살단]]의 일원이라고 밝힌다.\n\n## 선지자\n선지자가 나타나지 않았다는 [[ezio|에지오]]에게, [[mario-auditore|마리오]]와 함께 에지오가 바로 우리가 쫓던 선지자일지도 모른다고 한다.\n\n## 포를리\n에지오에게 [[temple-treasure|에덴의 조각]]을 [[forli|포를리 요새]]로 가져가 지키라고 한다. [[girolamo-riario|지롤라모 리아리오]]가 [[templars|템플 기사단]]을 위해 나머지 역사 자료 문서들의 위치를 지도로 만들고 있었다고 알리고, [[orsi|오르시 일당]]이 노리는 것은 그 지도일 거라고 본다.\n\n## 포를리의 함정\n오르시 형제의 아이 납치가 방심하게 만들려는 함정이었고, 체코 오르시가 선악과를 가져갔다고 에지오에게 알린다.\n\n## 1497년 피렌체\n[[savonarola|사보나롤라]]가 선악과로 [[florence|피렌체]] 지도층을 사로잡았다고 에지오에게 알린다. 에지오가 선동자들을 처치하는 동안 [[la-volpe|라 볼페]], [[paola|파올라]]와 함께 시민운동을 조직하기로 한다.\n\n## 에지오와의 의견 충돌 (어쌔신 크리드: 브라더후드)\n에지오가 [[rodrigo-borgia|로드리고]]를 죽이지 않았다는 말에 놈을 죽였어야 했다며, 그 때문에 화를 당하게 될 거라고 한다. 과거 이야기로 다투려고 온 게 아니라며 당장 [[rome|로마]]로 떠난다.\n\n## 로마 (어쌔신 크리드: 브라더후드)\n1500년 1월 로마에서 살아남은 에지오를 만나, 보르지아 가문이 그가 살아 있다는 걸 알아서는 안 된다고 한다. [[cesare-borgia|체자레 보르지아]]에 대해 알려 주면서, 그가 의지를 실현하는 방법을 아는 자이며 오늘날 보기 어려운 미덕이라고 말한다. 로드리고 한 명의 죽음으로는 아무것도 바뀌지 않는다고 본다.\n\n## 비니치오\n마키아벨리의 정보원 비니치오는 편지를 가로채기로 되어 있었지만 나타나지 않는다. 마키아벨리는 바티칸의 공식 서신을 훔치려다 붙잡힌 남자를 쫓으라고 하고, 목욕탕에서 에지오를 기다리겠다고 한다.\n\n## 암호 편지와 터널\n에지오가 가져온 편지는 암호표로 쓰여 있어 읽을 수 없었다. 최근 경비를 피하려고 터널로 다니기 시작했지만 도시 쪽 출입구는 대부분 파괴되었다고 한다. 에지오를 [[fabio-orsini|파비오 오르시니]]에게 데려가고, 로마에 자신들 편에 설 지하 조직이 거의 없다는 이야기를 나눈다.\n\n## 라 볼페의 의심\n[[la-volpe|라 볼페]]는 마키아벨리가 교황 진영의 대사였고 체자레의 개인 손님 자격으로 여행했으며 빌라 공격 바로 전에 에지오를 버렸다며 그를 배신자로 의심한다. 트라스테베레에서 보르지아 경비병과 만나는 모습이 목격되지만, 에지오는 그가 배신자가 아니라고 보증한다.\n\n## 협력자들의 보고\n정보원에게서 체자레가 데려온 템플 기사단원들의 이름을 얻는다. 협력자들의 보고를 들은 뒤, 체자레와 로드리고를 기회가 있을 때만 처리하겠다는 에지오에게 [[vault|지하금고]]에서의 실수를 반복하지 말고 이번에는 반드시 죽여야 한다고 말한다.\n\n## 의심받는 행적\n에지오가 [[caterina|카테리나]]를 구하는 동안 자리를 비웠다가 뒤늦게 [[tiber-island|티베르 섬]]에 나타나, 에지오를 찾으러 다녀왔다고 한다. 로드리고는 보통 카스텔로에 있는데 이상하다고 말한다. 처음에는 시민을 신참으로 모집하겠다는 에지오의 생각에 진심이냐고 되묻지만, 결국 첫 신참을 모집해 보라고 한다.\n\n## 깊어지는 의심\n라 볼페는 누군가 로드리고에게 카스텔로에 가지 말라고 경고했고, 마키아벨리가 [[pietro|피에트로]] 수색에 대해 물은 직후 보르지아가 도둑 첩자들의 위치를 알아냈다며 그를 배신자로 의심한다. 에지오는 의심만으로 갈라서서는 안 된다고 한다.\n\n## 늘 에지오의 편\n배신자가 다른 사람으로 밝혀진 뒤, 에지오를 암살단의 멘토로 세운다. 에지오를 로마로 데려온 것도, 카스텔로에서 도망칠 때 폭발을 일으킨 것도, [[colosseum|콜로세움]]에서 그를 지킨 용병들도 자신이었다고 밝힌다. 언젠가 에지오에 대한 책을 쓸 생각이라고 한다.\n\n## 늘 그의 편\n[[pantasilea|판타실레아]]에 따르면 마키아벨리가 보내는 전서구마다 로마의 중요한 템플 기사단원의 이름이 매달려 있었다. 의심을 받던 그는 자신은 늘 에지오의 편이었다며, 에지오를 로마로 데려온 것도, 카테리나를 데리고 카스텔로에서 도망칠 때 폭발을 일으킨 것도, 콜로세움에서 그를 지켜 준 용병들도 자신이었다고 밝혔다. 2012년 [[shaun-hastings|션]]에 따르면 그가 에지오에게 넘겨준 암호는 일회용 패드 방식이었다.",
        sources: [...at(AC2_P23, [1630, 1660]), ...at(AC2_P25, [57, 80], [195, 215], [268, 280]), ...at(AC2_P26, [690, 720]), ...at(AC2_P27, [124, 335]), ...at(ACB_P2, [960, 990]), ...at(ACB_P4, [792, 1110], [1527, 1650]), ...at(ACB_P5, [248, 440]), ...at(ACB_P7, [1559, 1815]), ...at(ACB_P10, [954, 1085]), ...at(ACB_P12, [67, 170]), ...at(ACB_P15, [1066, 1200]), ...at(ACB_P24, [93, 245]), ...at(ACB_P26, [1760, 2152]), ...at(ACB_P8, [1532, 1560], [1585, 1653]), ...at(ACB_P26, [1929, 2152]), ...at(ACB_P14, [8, 190], [250, 275])]
      },
      {
        id: "orsi", title: "오르시", category: "인물",
        aliases: ["오르시 형제", "오르시 일당", "Orsi"],
        summary: "체코와 루도비코 오르시 형제. 1488년 포를리를 공격했다.",
        body: "## 개요\n[[caterina|카테리나]]에 따르면 그녀의 남편을 죽이는 일을 맡았던 자들이다. [[ezio|에지오]]는 오르시 같은 소인배들이 이런 일에 낄 이유가 없다며 배후에 스페인 놈([[rodrigo-borgia|로드리고 보르지아]])이 있다고 본다. [[machiavelli|마키아벨리]]는 그들이 노리는 것이 [[girolamo-riario|리아리오]]의 지도일 거라고 한다.\n\n## 협박과 최후\n카테리나의 아이들을 붙잡고 리아리오의 지도와 선악과를 요구한다. 루도비코 오르시는 등대에서 [[octaviano|옥타비아노]]를 인질로 잡다 에지오에게 쓰러지고, 체코 오르시는 선악과를 빼앗아 달아났다가 에지오에게 처단된다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 체코와 루도비코 오르시는 시골의 조용한 삶이 지겨워 대부업을 시작했는데, 빌린 돈을 갚지 않으면 그냥 죽여 버려 크게 성공했다. 카테리나 스포르차가 템플 기사단원이던 남편 지롤라모 리아리오를 청부살인하려고 이 형제를 고용했고, 형제는 말을 타고 집으로 가서 남편의 가슴을 찌르고 집안을 털어 시신을 시내 중심가에 버렸다. [[abstergo|앱스테르고]]의 자료에 따르면 로드리고 보르지아는 [[venice|베네치아]]에서 탈출한 뒤 [[temple-treasure|에덴의 조각]]과 카테리나의 목을 가져오라며 이 형제를 고용했고, 아이들 납치는 형제의 생각이었다.",
        sources: [...at(AC2_P25, [255, 285]), ...at(AC2_P26, [6, 100], [500, 870], [100, 160])]
      },
      {
        id: "savonarola", title: "지롤라모 사보나롤라", category: "인물",
        aliases: ["사보나롤라", "프라 사보나롤라", "Girolamo Savonarola"],
        summary: "선악과로 1497년 피렌체를 장악한 도미니크회 수사. 시민들에게 끌려 나가 화형대에서 최후를 맞았다.",
        body: "## 개요\n습지대 수도원의 수도사에 따르면 손가락이 하나 없고, 한때 그들과 함께 지냈다. 오래전 암자로 가서 쉬라는 권유를 받았고, [[florence|피렌체]]의 산토 스피리토에서 공부했다. 1488년 [[forli|포를리]]에서 체코 [[orsi|오르시]]가 쓰러진 뒤 선악과를 가져간 검은 옷의 인물이 그로 보인다.\n\n## 션의 데이터베이스\n[[shaun-hastings|션]]에 따르면 페라라에서 온 도미니크회 수사로, 부유한 자들이 가난한 자들을 압박하고 사제들이 면죄부를 파는 세태를 보고 결국 미쳐 버렸다. 자신이 하느님의 도구라 여기며 피렌체에서 강론을 시작했고, 사람들은 광기에 빠졌다. 그는 모든 소유와 문명을 버리고 에덴으로 돌아가자고 외쳤다. [[temple-treasure|에덴의 조각]]으로 책과 그림, 악기 등을 모아 태워 버린 일이 유명한 '허영의 불꽃'이며, 결국 피렌체는 어둠에 빠졌다.\n\n## 로렌조 이후\n어쌔신 크리드 II의 데이터베이스 카드에 따르면 [[lorenzo-medici|로렌조 데 메디치]]가 1492년 사망한 뒤 사보나롤라가 권력을 차지했다.\n\n## 피렌체 장악 (1497년)\n선악과로 피렌체의 지도층을 사로잡아, 몇 주 만에 모두가 숭배하는 사람이 된다. 그를 따르는 선동자들은 메디치 가문을 비난하고, 붓과 펜 같은 물건을 악마의 잔재라며 불에 던지게 하고, 종말이 다가온다며 회개를 외친다. [[machiavelli|마키아벨리]]에 따르면 사람들은 자발적으로가 아니라 힘과 두려움 때문에 그를 따른다.\n\n## 선동자들\n그를 따르는 선동자들은 항구의 식량, 논밭의 건초 같은 자원을 틀어쥐고 사람들을 굴복시키려 한다. [[ezio|에지오]]에게 쓰러진 선동자들은 정신이 돌아온 듯 후회하는 말을 남기기도 하고, 한 선동자는 사보나롤라가 이상한 물건으로 자신에게 마법을 걸었을 거라고 말한다.\n\n## 몰락과 최후\n아홉 명의 선동자가 모두 처치되자 시민들에게 끌려 나가고, 광장에서 화형대에 묶여 불탄다. 에지오는 고통 속에 죽어 가는 그에게 다가가 마지막 자비를 베푼다.\n\n## 크리스티나의 죽음 (브라더후드의 기억)\n1498년 그의 부하들이 [[cristina|크리스티나]]의 집을 부수고 그녀를 뒤쫓았다.",
        sources: [...at(AC2_P9, [150, 162]), ...at(AC2_P26, [1210, 1310], [1310, 1385]), ...at(AC2_P27, [124, 335], [800, 970], [1135, 1300]), ...at(AC2_P28, [130, 420], [576, 1215], [1292, 1360], [1546, 1790]), ...at(AC2_P29, [934, 1100], [1254, 1463], [1341, 1350]), ...at(ACB_P34, [1465, 1651])]
      },
      {
        id: "tunguska", title: "퉁구스카", category: "사건",
        aliases: ["퉁구스카 사건", "Tunguska"],
        summary: "에덴의 조각과 관련된 실험이 있었다고 암시되는 곳. 어쌔신 크리드 1편과 II에서 언급된다.",
        body: "## 개요\n어쌔신 크리드 시리즈에서 세 번 언급된다. 장면으로 직접 보여 주지는 않는다.\n\n## 리킨의 메일 (어쌔신 크리드 1편)\n[[alan-rikkin|앨런 리킨]]의 '분석' 메일에 따르면 퉁구스카 사건은 [[assassins|암살단]]의 공격 결과로 보이며, 그 일로 연구소와 유물이 파괴되었다.\n\n## 여덟 번째 문양 (어쌔신 크리드 II)\n[[glyphs|문양]] 속 유럽 지도 위에 '라스푸틴이 퉁구스카에 그것을 가져갔다'는 문장이 뜨고, 지팡이가 없는 황제는 아무 힘도 없었다는 말이 이어진다.\n\n## 열여섯 번째 문양 (어쌔신 크리드 II)\n[[nikola-tesla|니콜라]]에게 보낸 편지에 따르면, 그들은 황제에게서 어떤 물건을 탈취해 퉁구스카에서 그 사용법을 알아내려는 실험을 하고 있었다. 편지는 때가 되면 니콜라가 발명한 전기로 그 물건을 없애 달라고 부탁한다. 이어 퉁구스카 폭발 영상이 나온다.",
        sources: [...at(AC1_MS, [4442, 4485]), ...at(AC2_P11, [880, 920]), ...at(AC2_P22, [460, 528])]
      },
      {
        id: "nikola-tesla", title: "니콜라 테슬라", category: "인물",
        aliases: ["테슬라", "니콜라", "Nikola Tesla"],
        summary: "어쌔신 크리드 II의 문양에 여러 번 나오는 발명가. 에덴의 조각과 관련된 편지들이 남아 있다.",
        body: "## 개요\n어쌔신 크리드 II의 [[glyphs|문양]]에 세 번 나온다. 장면으로 직접 등장하지는 않는다.\n\n## 열한 번째 문양\n'FROM NIKOLA TESLA'라는 편지에, 전선을 쓰지 않고 전기를 경제적으로 전달하는 기술이 인간에게 무엇보다 중요하며 지구에 평화와 통합을 가져다줄 것이라고 적혀 있다. 워든클리프 타워 건설 현장과 테슬라의 사진이 나오고, 사진 속에서 '[[temple-treasure|에덴의 조각]] 4'를 찾는다.\n\n## 열두 번째 문양\n에디슨이 모건에게 보낸 편지에 따르면, 테슬라는 PE4로 전 세계를 아우르는 정보망을 무상으로 구축하려 했다. 에디슨은 그의 실험에 대한 투자를 끊어 달라고 하고, 이미 미디어로 테슬라를 공격하기 시작했다고 쓴다.\n\n## 열여섯 번째 문양\n'니콜라'에게 보낸 편지에, 그들이 니콜라의 연구실과 업적에 무슨 짓을 했는지 알고 있다며, 황제에게서 탈취한 물건을 [[tunguska|퉁구스카]]에서 실험하고 있으니 때가 되면 그가 발명한 전기로 그 물건을 없애 달라고 적혀 있다.",
        sources: [...at(AC2_P13, [910, 1352]), ...at(AC2_P15, [1418, 1460]), ...at(AC2_P22, [460, 500])]
      },
      {
        id: "vault", title: "지하금고", category: "장소",
        aliases: ["금고", "바티칸 지하금고", "Vault"],
        summary: "역사 자료가 가리키던 장소. 바티칸 아래에 있으며, 두 개의 에덴의 조각으로 열린다.",
        body: "## 개요\n[[mario-auditore|마리오]]는 땅 아래 숨겨진 아주 오래되고 강력한 무언가를 [[altair|알타이어]]의 [[codex|역사 자료]]가 알려 주려 한다고 했다. [[ezio|에지오]]는 아버지와 형제들의 죽음까지 모두 [[rodrigo-borgia|로드리고 보르지아]]의 지하금고 찾기 때문이었다고 깨닫는다.\n\n## 위치와 열쇠\n역사 자료를 모두 맞추자 지하금고가 [[rome|로마]]에 있다는 것이 드러난다. 금고를 열려면 두 개의 [[temple-treasure|에덴의 조각]], 곧 선악과와 교황의 지팡이가 필요하다. 로드리고는 이 때문에 교황 자리를 노렸다.\n\n## 안에서 만난 것\n로드리고는 금고 안에 신이 있다고 믿었지만, 에지오가 금고를 열자 [[minerva|미네르바]]가 나타나 메시지를 전한다.\n\n## 피타고라스의 신전 (어쌔신 크리드: 브라더후드)\n1506년 에지오와 [[leonardo|레오나르도]]는 피타고라스의 신전 가장 안쪽 방에 들어간다. 에지오는 이 구조를 알 것 같다고 하고, 그가 받침대에 손을 대자 벽에 빛나는 기호와 숫자들이 떠오른다. 레오나르도는 '43 39 19 N 75 27 42 W'를 읽지만 아무 의미 없는 숫자라고 하고, 에지오는 그것이 우리 것이 아니라고 한다.\n\n## 지하금고를 둘러싼 이야기 (어쌔신 크리드 II)\n1488년 에지오는 [[mocenigo|몬체니고]]의 죽음, 메디치, 자기 아버지와 형제들의 죽음까지 모두 지하금고를 찾기 위한 로드리고 보르지아의 음모였다고 깨달았다. [[caterina|카테리나 스포르차]]는 선악과는 찾아낼 수 있겠지만 지하금고에는 [[girolamo-riario|리아리오]]의 지도 없이 갈 수 없다고 했다. [[lucy-stillman|루시]]는 [[warren-vidic|비딕]]도 지하금고에 대해 알고 있던 것 같다고 했고, 지하금고 속에 뭐가 있느냐는 [[desmond|데스몬드]]의 물음에 그가 본 것이 자신이 염려하던 모든 것을 증명해 주었다며 장기적으로 보면 [[templars|템플 기사단]]이 가장 무서운 상대가 아니라고 했다.\n\n## 브라더후드에서\n1499년 에지오는 지팡이와 선악과를 결합해 지하금고에 들어갔다고 동료들에게 이야기했고, [[machiavelli|마키아벨리]]는 지하금고에서의 실수를 반복하지 말고 이번에는 반드시 보르지아를 죽여야 한다고 했다.",
        sources: [...at(AC2_P6, [2132, 2205]), ...at(AC2_P32, [229, 430], [1829, 2060]), ...at(ACB_P36, [2830, 2945]), ...at(AC2_P23, [10, 14], [28, 200]), ...at(AC2_P26, [863, 935]), ...at(AC2_P14, [320, 430]), ...at(AC2_P33, [250, 335]), ...at(ACB_P2, [842, 995]), ...at(ACB_P12, [116, 170])]
      },
      {
        id: "minerva", title: "미네르바", category: "인물",
        aliases: ["Minerva", "메르바", "메라"],
        summary: "바티칸 지하금고에서 에지오를 통해 데스몬드에게 말을 건넨 '먼저 왔던 자'.",
        body: "## 개요\n[[ezio|에지오]]가 [[vault|지하금고]]를 열자 빛으로 된 모습으로 나타나 그를 '선지자'라고 부른다. 자신이 죽었을 때는 미네르바라고 불렸고, 그 전에는 메르바와 메라였다고 한다. 다른 이들도 [[juno|주노]]와 유니, [[jupiter|주피터]]와 티니아로 불렸다고 말한다.\n\n## 먼저 왔던 자들\n자신들은 신이 아니라 먼저 왔던 자들일 뿐이라고 한다. 그들이 만든 인류가 그들을 배반했고, 하늘의 일을 돌보지 못해 모든 것이 타 버렸다. 그래도 살아남을 수 있는 모습으로 인간을 만들어 세상에 다시 생명이 태어나게 했지만, 이제 그들은 죽어 가고 진실은 신화와 전설이 되었다.\n\n## 데스몬드에게 남긴 말\n에지오가 아니라 에지오를 통해 대화하려는 것이라며, 에지오는 그와 자신들을 잇는 고리라고 한다. 전쟁을 피하는 지혜를 가졌던 자들이 불로부터 세상을 지키려 준비한 다른 신전들을 찾으라고 하고, 십자가의 공격에 대비하라고 경고한다. 마지막으로 '나머지는 당신에게 맡기도록 하죠, [[desmond|데스몬드]]'라고 말한다.\n\n## 두 번째 재앙\n[[lucy-stillman|루시]] 일행은 미네르바가 두 번째 재앙이 내려올 것을 암시한 것으로 본다.\n\n## 시간의 결합 (어쌔신 크리드: 레벨레이션)\n레벨레이션에서 데스몬드에게 메시지를 남긴 먼저 온 자는, 시간의 결합의 계산은 늘 미네르바의 영역이었다고 한다. 그에 따르면 피난처들에서 모은 구원 방법들을 정리하고 시험하는 것은 그와 미네르바, 주노의 숙명이었지만, 여섯 번의 시도는 모두 실패했고 세상이 끝났다.\n\n## 사원 (어쌔신 크리드 III)\n2012년 12월 사원에서 데스몬드에게 장치를 만지지 말라며, 주노는 세상을 정복하려 했고 자신이 만든 눈을 그녀가 자신의 목적을 위해 이용했다고 했다. 수 세기 동안 티니아와 함께 문명의 불꽃을 다시 살릴 수 있다는 희망을 안고 세상을 돌았지만 결국 죽을 것이었고, 데스몬드가 이 장소를 찾아 작업을 이어 주길 바랐다고 했다. 종말은 막을 수 없으니 살아남으라고 했고, 주노를 해방시키느니 세상이 멸망하는 편이 낫다고 했다. 데스몬드가 결정을 내리자 이 실수의 결과는 살아서도 죽어서도 안고 가게 될 것이라고 했다.\n\n## 현대의 언급 (어쌔신 크리드 III)\n2012년 [[william-m|윌리엄 마일즈]]는 주노와 미네르바를 직접 본 적은 없지만 존재는 알았고 모든 것을 동원해 연구했다고 했다. [[shaun-hastings|션]]은 11월 11일 메일에서 우리를 종말의 파티로 초대한 미네르바와 티니아가 말도 없이 사라져 버렸다고 썼고, [[rebecca-crane|레베카]]는 미네르바가 에지오에게 한 것처럼 우리에게 말하는 것인지 궁금해했다. 사원에서 들은 이야기에 따르면 최초 문명은 미래를 보려 했지만 결과는 언제나 같았고, 미네르바만은 남아 관찰을 멈추고 여러 시간대에 걸쳐 데스몬드를 부르며 그만이 찾을 수 있는 곳에 메시지를 숨겨 두었다.\n\n## 에지오와 현대의 언급 (어쌔신 크리드: 브라더후드)\n1499년 에지오는 [[monteriggioni|몬테리지오니]]에서 미네르바가 태양에 대해, 오래전에 일어났던 재앙과 곧 닥쳐올 또 다른 재앙에 대해 말했다고 전했고, 그녀가 인류의 끔찍한 비극과 인류를 도울 잃어버린 신전들에 대해 말한 뒤 데스몬드를 부르고 사라졌다고 이야기했다. 2012년 윌리엄 마일즈는 미네르바가 마지막 테이프에서 말한 신전이 종말의 도래를 막는 유일한 방법일지도 모른다고 썼다.\n\n## 세 여신의 그림 (어쌔신 크리드 IV)\n[[abstergo|앱스테르고]]의 '신성한 과학' 발표 자료에서, 엘리자베스 제인 웨스턴의 남편 요하네스 레오는 존 디가 보낸 그림의 세 여신을 [[juno|주노]], 미네르바, 비너스라고 했다. 존 디의 편지에는 여신들도 진짜라고 적혀 있었다.",
        sources: [...at(AC2_P32, [2040, 2325]), ...at(AC2_P33, [300, 320]), ...at(ACR_P21, [100, 400]), ...at(AC3_P30, [231, 535]), ...at(AC3_P4, [36, 455]), ...at(AC3_P15, [690, 792]), ...at(AC3_P19, [17, 680]), ...at(AC3_P27, [870, 2340]), ...at(ACB_P2, [13, 145]), ...at(ACB_P2, [842, 995]), ...at(ACB_P23, [8, 420]), ...at(ACB_MS, [4328, 4352]), ...at(AC4_P27, [1440, 1526])]
      },
      {
        id: "cesare-borgia", title: "체자레 보르지아", category: "인물",
        aliases: ["체자레", "Cesare Borgia"],
        summary: "보르지아 가문 사람. 몬테리지오니를 습격해 마리오를 죽이고 선악과를 빼앗았다.",
        body: "## 개요\n갑옷을 입은 보르지아 가문 사람이다. 교황이 [[ezio|에지오]]와 [[assassins|암살단]]에 대해 알려 주었다고 말한다.\n\n## 몬테리지오니 습격\n보르지아 군대를 이끌고 [[monteriggioni|몬테리지오니]]를 습격한다. 선악과를 손에 든 채 붙잡힌 [[mario-auditore|마리오]]를 [[leonardo|레오나르도]]가 만들어 준 총으로 쏘고, 너무 많은 피가 뿌려졌으니 이제는 청소할 순서라며 이건 우리 가문이 보내는 초대장이라고 말한다. 에지오도 그의 총에 맞아 다친다.\n\n## 포를리 정복전\n[[caterina|카테리나 스포르차]]의 데이터베이스 카드에 따르면 1499년 [[forli|포를리]]를 교황령으로 복속시키려고 정복전을 일으켰다.\n\n## 마키아벨리의 설명\n[[machiavelli|마키아벨리]]에 따르면 교황군의 수장으로, 야망이 넘치고 무자비하며 권력을 차지하려고 형제를 살해했다. 강력한 오르시니와 콜로나 가문이 그의 발아래 굴복했고, 프랑스 왕도 그의 편이다. 이탈리아 전체를 노리고 있으며, 그의 로마냐 정복이 성공을 거두면서 보르지아 가문의 권력이 커졌다.\n\n## 카스텔로를 떠나다 (어쌔신 크리드: 브라더후드)\n부하들에게 교황은 잊고 자신에게 복종하라며 [[rome|로마]]가 계획 전체를 떠받치는 기둥이라고 하고, 바티칸은 곧 쓸모없어질 지친 노인들의 모임이라고 한다. [[lucrezia-borgia|루크레치아]]에게 이탈리아의 왕좌를 차지하면 그녀를 왕비로 삼겠다고 한 뒤 우르비노로 떠난다.\n\n## 물주의 파티 (어쌔신 크리드: 브라더후드)\n[[juan-borgia|물주]]의 파티에서 곧 이탈리아 통일을 축하하게 될 거라고 연설한다. 이탈리아 정복은 합의된 적이 없고 힘의 균형이 흐트러질 수 있다는 [[rodrigo-borgia|로드리고]]에게, 군대는 자기 관할이니 자기가 결정하겠다고 맞선다.\n\n## 교회마저 (어쌔신 크리드: 브라더후드)\n프란체스코 트로케에게 이탈리아를 통일하려면 모든 기관이 자신의 손안에 있어야 하며, 교회가 협조하지 않으면 통째로 없애 버리겠다고 한 뒤 [[micheletto|미켈레토]]를 시켜 그를 죽인다. 루크레치아는 자기 것이라며 그녀의 연인 [[pietro|피에트로]]를 죽이게 한다.\n\n## 아버지를 죽이다 (어쌔신 크리드: 브라더후드)\n돈과 군대를 잃고 카스텔로로 돌아와, 자신을 독살하려던 아버지 로드리고에게 독이 든 사과를 먹여 죽인다. 자신이 왕비라는 루크레치아에게 너는 내 여동생에 지나지 않는다며 목을 졸라 선악과의 위치를 알아내지만, 에지오가 먼저 선악과를 차지한다. 로드리고의 독 때문에 몸이 약해져 있다.\n\n## 몰락 (어쌔신 크리드: 브라더후드)\n1503년 9월 시골에서 [[templars|템플 기사단]] 추기경들을 모아 로마를 수복하자고 하지만, 추기경들은 델라 로베레를 교황으로 선출하기로 했다며 보르지아의 돈은 더러운 돈이 되었다고 한다. 1503년 12월 로마 정문 앞에 병력을 모으지만 에지오와 암살자들에게 패하고, 교황 율리우스 2세의 명으로 살인, 내통, 근친상간, 학대의 죄목으로 체포된다. 쇠사슬로는 자신을 속박할 수 없고 사람의 손으로는 자신을 죽일 수 없다고 외친다.\n\n## 최후 (어쌔신 크리드: 브라더후드)\n1507년 3월 [[viana|비아나]]에서 나바라군을 통솔하다가 에지오에게 쓰러진다. 끝까지 자신은 죽을 수 없으며 로마와 이탈리아, 스페인이 모조리 자기 것이라고 외친다. 인간은 자신을 죽일 수 없다고 하자, 에지오는 그렇다면 운명의 손에 맡기겠다며 그를 성벽 아래로 던진다.\n\n## 로물루스의 추종자들 (어쌔신 크리드: 브라더후드)\n추기경 프란치스코 데 보르하의 서신에 따르면, 교황과 총사령관 체자레는 로물루스의 추종자들에게 보내는 연설문에 암살자들을 공격해야 한다는 로물루스의 전언을 넣게 하고, 사제장들에게 플로린을 대 주었다.\n\n## 그 밖의 이야기\n[[bartolomeo|바르톨로메오]]에 따르면 체자레는 루이 왕을 설득해 전군을 파견해 자신을 상대하게 했고, 프랑스가 이탈리아를 지배하는 걸 구경만 하는 것이 아니라 스스로 왕이 되려 했다. 로드리고가 죽은 뒤에는 자신은 환자라며 미켈레토가 곧 군대를 이끌고 도착할 것이라고 했고, 로마의 정문 앞에서는 병사들에게 그들이 자신과 나란히 통일 이탈리아를 다스리게 될 거라고 연설했다.",
        sources: [...at(ACB_P2, [1550, 1625], [1029, 1030]), ...at(ACB_P4, [960, 1110]), ...at(ACB_P13, [640, 990]), ...at(ACB_P19, [650, 710]), ...at(ACB_P26, [70, 150]), ...at(ACB_P27, [960, 2063]), ...at(ACB_P28, [226, 728]), ...at(ACB_P29, [7, 780]), ...at(ACB_P31, [3078, 3092]), ...at(ACB_P22, [78, 380]), ...at(ACB_P22, [946, 1497]), ...at(ACB_P28, [3, 226]), ...at(ACB_P28, [513, 728])]
      },
      {
        id: "rome", title: "로마", category: "장소",
        aliases: ["Roma", "Rome"],
        summary: "보르지아 가문과 템플 기사단의 중심이 된 도시.",
        body: "## 개요\n[[ezio|에지오]]가 1500년 1월 도착한 도시다. 화면에 '로마 1500년 1월'이 나온다. [[machiavelli|마키아벨리]]는 로마가 보르지아와 [[templars|템플 기사단]]의 중심이라고 한다.\n\n## 보르지아의 로마\n[[cesare-borgia|체자레]]의 로마냐 정복이 성공하고 보르지아 가문의 권력이 커지면서, 그들은 도시에서 원하는 곳을 자기 소유로 만들었다.",
        sources: at(ACB_P4, [64, 80], [1090, 1110], [1590, 1610])
      },
      {
        id: "lucrezia-borgia", title: "루크레치아 보르지아", category: "인물",
        aliases: ["루크레치아", "Lucrezia Borgia"],
        summary: "로드리고 보르지아의 딸.",
        body: "## 개요\n[[machiavelli|마키아벨리]]에 따르면 [[rodrigo-borgia|로드리고]]의 딸로, 로드리고는 그녀조차 뛰어난 무기로 만들어 버렸다. 하지만 빌라 공격을 이끈 [[cesare-borgia|체자레]]에 비하면 약과라고 한다.\n\n## 션의 데이터베이스\n어쌔신 크리드 II의 로드리고 데이터베이스에 따르면, 엄청난 수의 첩들이 바티칸으로 들어간 것은 모두 사생아 루크레치아와의 특별한 관계 때문이었다는 소문이 있다.\n\n## 카테리나와 카스텔로 (어쌔신 크리드: 브라더후드)\n[[rome|로마]] 시민들 앞에 '[[forli|포를리]]의 창녀' [[caterina|카테리나 스포르차]]를 끌고 나오고, 감옥에서 그녀를 쇠막대로 때린다. 체자레와는 연인 사이로, 체자레가 이탈리아의 왕좌를 차지하면 그의 왕비가 될 거라는 말을 듣는다. 체자레가 자신의 남편을 죽였다고 하며, 다른 남자와의 밀회를 체자레에게 일부러 알리게 한다. [[ezio|에지오]]에게 인질로 붙잡혀, 파치 가문이 몰락한 뒤 로렌초가 그들을 어떻게 대했는지 들먹이며 에지오를 위선자라고 부른다. 결국 카테리나에게 열쇠를 빼앗기고 감방에 갇혀 기절한다.\n\n## 아버지의 죽음 (어쌔신 크리드: 브라더후드)\n아버지 로드리고가 체자레를 독살하려 한다고 알리지만, 체자레는 아버지를 죽인 뒤 선악과의 위치를 숨긴 그녀의 목을 조른다. 자신이 왕비라고 하자 체자레는 여동생에 지나지 않는다고 한다. 체자레가 떠난 뒤 에지오에게 그가 산 피에트로의 안뜰로 갔다고 알려 준다.\n\n## 페라라 (어쌔신 크리드: 브라더후드)\n1506년 페라라 밖 남편의 저택에서 공작부인으로 지낸다. 아버지가 막아 주던 자들이 자신의 목을 노린다며 두려워하고, 자신은 고향과 가족을 빼앗긴 외부인이자 고아라고 말한다. 빌라에서 가져온 [[leonardo|레오나르도]]의 그림들을 팔았다고 털어놓고, 하나 남은 수태고지를 에지오에게 내준다.\n\n## 체자레의 집착\n체자레는 [[micheletto|미켈레토]]에게 루크레치아는 자기 것이니 아무도 가질 수 없다고 했다.",
        sources: [...at(AC2_P32, [262, 312]), ...at(ACB_P4, [985, 1000]), ...at(ACB_P13, [290, 1765]), ...at(ACB_P27, [1100, 1270]), ...at(ACB_P35, [894, 1564]), ...at(ACB_P26, [3, 150])]
      },
      {
        id: "followers-of-romulus", title: "로물루스의 추종자", category: "조직",
        aliases: ["로물루스 추종자", "Followers of Romulus"],
        summary: "늑대 가죽을 두르고 로마에서 횡포를 일삼는 이교도 무리.",
        body: "## 개요\n늑대 가죽을 두른 무리로, [[machiavelli|마키아벨리]]에 따르면 한 달째 [[rome|로마]]에서 횡포를 일삼고 있다. 이들 때문에 사람들이 교황의 군대에 지원하고 있으며, 마키아벨리는 [[rodrigo-borgia|보르지아]]가 이들을 지원하고 있을 거라고 보지만 증거가 부족하다고 한다.\n\n## 습격\n트라얀의 목욕탕 근처의 마키아벨리에게 편지를 전하러 가던 [[ezio|에지오]]를 습격했다가 13명 모두 쓰러진다.\n\n## 네로의 전당\n에지오는 습격자들의 본거지를 찾아 네로의 황금 궁전 유적 속 '네로의 전당'으로 들어간다. 고대 유적을 따라 로물루스 사당까지 가면 '로물루스의 두루마리'와 열쇠를 얻는다. 이 열쇠들로 로물루스 추종자의 비밀 보물 방을 열 수 있다.\n\n## 로물루스의 두루마리 1\n'최고의 장비인 가문의 방어구를 여기에 남긴다. 이것을 찾는 자는 전투에서 힘을 얻을 것이다.' 이어 글씨체가 바뀌어 '우리가 이를 찾아 황금의 문 뒤에 보관했다. 철문을 열 수 있는 여섯 개의 열쇠를 우리 형제들에게 나누어주었다. 이것은 로물루스의 유품으로 알려져 사람들의 경배를 받을 것이다'라고 적혀 있다.\n\n## 시체 속의 늑대들\n[[ezio|에지오]]는 로물루스 추종자들의 지도자를 찾아 또 다른 소굴로 들어간다. 추종자들은 에지오를 보고 위층으로 달아난다. 에지오를 둘러싼 추종자들이 '들으소서, 로물루스여. 이 침입자를 어찌 하면 좋겠나이까?' 하고 묻자, 에지오는 그를 통해 말하는 것은 [[rodrigo-borgia|보르지아]]일 뿐 그들의 신이 아니라고 하지만, 추종자들은 로물루스가 암살자는 죽어야 한다고 한다며 덤벼든다. 에지오는 소굴 끝의 사당에서 두 번째 두루마리와 열쇠를 얻는다.\n\n## 로물루스의 두루마리 2\n'나는 다리가 풀려 주저앉았다. 손을 뻗어 앞에 있는 안경을 쥐려는데 숨이 턱턱 막혀왔다. 바로 이 동굴이 내 꿈에 나타나던 동굴이었다. 꿈 속에서 숱한 밤을 이 동굴을 탐험하며 보낸 것이다. 이 동굴을 나는 찾아나서야만 했다.' 이어 '결심했다. 우리는 바로 여기서 의회를 개최할 것이다. 우리는 여기서 우리의 적이자 친우, 영원한 독재자의 몰락을 꾀할 것이다. 우리 마흔 명, 모두 평의원, 모두 자유주의자이다. 카시우스는 내게 계획을 세우는 임무를 맡겼으나, 아직은 생각해둔 계획이 없다'라고 적혀 있다.\n\n## 6번째 날\n[[ezio|에지오]]는 로물루스 사당을 찾아 폐허가 된 성당 같은 건물을 지난다. 사당 앞을 막은 큰 문은 샹들리에로 십자가를 쓰러뜨려 부수고, 사당에서 세 번째 두루마리와 열쇠를 얻는다.\n\n## 로물루스의 두루마리 5\n'우리는 동굴에서 한 번 더 모였지만, 아우들에게는 내가 발견한 것을 숨겼다. 나는 내 계획을 전한다. 그중에는 내가 생각해낸 것도 있지만, 내가 본 환영에 의해 정해진 것도 있다. 나는 실제적인 계획을 세웠다. 우리는 이탈을 방지하고 모두가 이 거사에 몸 바치도록 하기 위해 무리를 지어 공격할 것이다. 우리는 시저를 평의회로 꾀어낼 것이며, 그곳에는 놈의 동료들은 들어오지 못한다. 나는 환영을 통해 마르스의 날인 오늘 공격을 개시해야 한다는 것, 오늘에야말로 나의 결의가 시험당할 것이며 망설여서는 안 된다는 것을 깨달았다.' 이어 '나는 폭력적인 사람은 아니나, 가문에 가보로 내려오는 단검을 품고 있다. 토가는 걷어 올리고 축전에 참석하러 간다'라고 적혀 있다.\n\n## 늑대에게 던져진\n[[ezio|에지오]]를 둘러싼 추종자들의 지도자는 로물루스가 그를 죽이라 하셨으며 레무스가 그러했듯 암살자도 고통받아야 한다고 외친다. 에지오는 그들이 [[rodrigo-borgia|보르지아]]에게서 암호화된 편지를 받는다는 것을 알고 있다며 해독표가 어디 숨겨져 있는지 대라고 하지만, 지도자는 거부하고 달아난다. 에지오는 그를 쫓아가 처치하고 사당에서 두루마리를 얻는다.\n\n## 로물루스의 두루마리 3\n'첫 번째 의회가 막을 내렸다. 문제는 분명한데, 해결책은 정해지지 않았다. 시저는 평의회를 멀리하고, 마치 자기가 클레오파트라라도 되는 양 거만하게 외국 군주들과 결탁하고 있다. 시저는 거만하게 앉아서 우리에게 이야기하고, 우리가 우려를 표명해도 비웃을 뿐이다. [[cesare-borgia|체자레]]는 사기꾼과 거짓말쟁이, 로마 내정과는 관계가 없는 사람들로 자기만의 평의회를 구성했다. 내 아우들은 피에 굶주려 있지만, 나는 아직 피를 흘려도 될지 확신이 없다.' 이어 '아우들이 떠난 후, 나는 동굴 깊은 곳을 탐험하다가, 나를 그토록 끌어당기던 것의 흔적을 찾아냈다. 속삭이는 소리. 바닥의 갈라진 틈으로 새어나오는 불빛. 출입구가 있지만 퍼즐로 잠겨 있다. 해법을 찾아야만 한다'라고 적혀 있다.\n\n## 무리의 우두머리\n에지오는 추종자들의 지도자들과 보르지아 대장이 나누는 이야기를 엿듣는다. 지도자들은 '로물루스'의 이름만 말하면 새로 뽑은 사람들이 복종한다고 하고, 대장은 예상대로 자신들의 예언이 사람들을 움직인다며 함께 새로운 종교 화합을 이룰 것이라고 한다. 에지오가 모습을 드러내자 대장은 추종자들을 부추겨 싸우게 하고, 늑대를 섬기는 자를 위해 하늘에 자리가 마련될 거라고 외친다. 그런 거짓말은 보르지아에게서 배웠느냐는 에지오에게 대장은 거짓말을 하는 건 에지오라고 하고, 해독표를 넘기라는 말에 줄 건 죽음밖에 없다고 답하다가 쓰러진다. 이 사당의 두루마리 4는 그림으로만 되어 있다.\n\n## 양의 탈을 쓴 늑대\n미사가 끝난 성당에서 에지오는 보르지아 편의 추기경이 추종자에게 설교문을 써서 신전 안에 놓아둘 테니 열정적으로 설교하라고 이르고, 추종자에게서 열쇠를 받는 것을 본다. 추종자는 추종자들이 신이 명령을 내린다고 믿고 무엇이든 할 것이라고 한다. 에지오에게 쫓기던 추기경은 로물루스의 추종자들이 교황의 사리사욕을 위해 일한다는 에지오의 말에, 그들은 무지하고 자신들은 깨어 있으며 그들의 만행이 사람들을 교회의 품으로 인도할 것이라고 한다. 탑에 몰린 추기경은 에지오가 사람들이 질서를 지키도록 하는 유일한 기관에 맞서 싸우고 있다고 하고, 에지오는 그들의 정의는 정의가 아니라고 답한다. 추기경은 탑에서 떨어져 죽는다.\n\n## 로물루스의 두루마리 6\n'시저는 죽었다. 다름아닌 자기 나라 사람들, 한때는 친구라고 생각했던 사람들에게 스물 세 번이나 찔려서. 그가 죽은 것은 지금까지 한 일 때문이 아니라 앞으로 할 일 때문이다. 나는 죄책감에 사로잡혔다. 나와 눈이 마주친 시저가 비로소 자신의 가혹한 운명을 담담히 받아들였기 때문이다. 내가 보았던 그 환영을, 시저는 내 눈에서 본 것일까?'\n\n## 복호화된 로물루스 서신\n'즉시 배포할 것. 교황 성하와 총사령관 체자레 각하께서, 지금까지 자네가 받은 연설문에 암살자들을 공격해야만 한다는 로물루스의 전언을 추가하기를 바라시네. 겁에 질린 로마 시민을 교회 문턱으로 보내는 일을 잘 해냈듯이, 이번에는 로마에서 암살자를 몰아내는 일을 해야 하네. 자네와 다른 사제장들이 찾아갈 수 있도록, 평소와 같은 양의 플로린을 은행에 맡겨두겠네. 하나님과 함께 나아가게. 추기경 프란치스코 데 보르하'\n\n## 로물루스의 보물\n여섯 개의 열쇠를 모은 에지오는 보물 방의 철문을 열고, 가문의 방어구와 함께 '브루투스의 단검'을 얻는다.",
        sources: [...at(ACB_P7, [138, 290]), ...at(ACB_P7, [291, 1559]), ...at(ACB_P7, [1559, 1580]), ...at(ACB_P9, [1078, 1567]), ...at(ACB_P25, [128, 1562]), ...at(ACB_P31, [15, 3324])]
      },
      {
        id: "fabio-orsini", title: "파비오 오르시니", category: "인물",
        aliases: ["파비오", "Fabio Orsini"],
        summary: "바르톨로메오의 사촌. 로마의 암살자들에게 티베르 섬의 빈 창고를 빌려준다.",
        body: "## 개요\n[[bartolomeo|바르톨로메오]]의 사촌으로, 그에게서 [[ezio|에지오]]의 이야기를 많이 들었다고 한다. [[machiavelli|마키아벨리]]와 에지오에게 [[tiber-island|티베르 섬]]의 빈 창고를 빌려준다.\n\n## 로마냐로\n로마냐로 떠날 준비를 하겠다며, 지금은 [[cesare-borgia|체자레]]가 자신들을 통제하고 있지만 곧 자유를 찾게 될 거라고 말한다.",
        sources: at(ACB_P7, [1724, 1758])
      },
      {
        id: "rosa-in-fiore", title: "피어나는 장미", category: "장소",
        aliases: ["피어나는 장미 매음굴"],
        summary: "로마의 매음굴. 솔라리 마담이 죽은 뒤 클라우디아가 운영한다.",
        body: "## 개요\n[[rome|로마]]의 매음굴로, [[machiavelli|마키아벨리]]에 따르면 추기경이나 지체 높은 로마 사람들이 자주 찾는 곳이다. 주인은 [[madam-solari|솔라리 마담]]이었다.\n\n## 클라우디아의 매음굴\n솔라리 마담이 노예상인에게 죽은 뒤 [[claudia|클라우디아]]가 운영을 맡는다. [[ezio|에지오]]가 수리를 마친 뒤 로마에서 가장 인기 있는 매음굴이 되었고, 클라우디아는 아가씨들에게 가르친 기술의 목록을 가지고 있다. 에지오는 매춘부들을 시켜 [[caterina|카테리나 스포르차]]를 찾게 한다.",
        sources: [...at(ACB_P7, [1790, 1800]), ...at(ACB_P8, [326, 365]), ...at(ACB_P8, [803, 862]), ...at(ACB_P8, [941, 982])]
      },
      {
        id: "madam-solari", title: "솔라리 마담", category: "인물",
        aliases: ["솔라리"],
        summary: "피어나는 장미의 주인. 노예상인에게 붙잡혀 있다가 죽는다.",
        body: "## 개요\n[[rosa-in-fiore|피어나는 장미]]의 주인이다. [[machiavelli|마키아벨리]]는 이곳의 마담이 게을러서 부탁을 들어주기보다 파티에나 쫓아다닐 거라고 했다.\n\n## 죽음\n루치아와 함께 노예상인들에게 배로 납치되었고, 노예상인들은 [[tiber-island|티베르 섬]] 근처에서 몸값을 요구한다. [[ezio|에지오]]가 몸값을 가지고 찾아오지만, 노예상인은 [[cesare-borgia|체자레]]에게나 말해 보라며 그녀를 죽인다.",
        sources: [...at(ACB_P7, [1790, 1800]), ...at(ACB_P8, [326, 716])]
      },
      {
        id: "tiber-island", title: "티베르 섬", category: "장소",
        aliases: ["티베르 섬 은신처"],
        summary: "로마의 섬. 파비오 오르시니가 빌려준 창고가 로마 암살단의 은신처가 된다.",
        body: "## 개요\n[[fabio-orsini|파비오 오르시니]]가 [[machiavelli|마키아벨리]]와 [[ezio|에지오]]에게 이곳의 빈 창고를 빌려주었다. 어쌔신 크리드: 브라더후드 시퀀스 3은 에지오가 이 은신처에 들어서는 장면으로 시작한다.\n\n## 협력자들의 보고처\n에지오는 [[claudia|클라우디아]]에게 [[caterina|카테리나 스포르차]]의 위치를, [[bartolomeo|바르톨로메오]]에게 [[cesare-borgia|체자레]]와 [[rodrigo-borgia|로드리고]]에 대한 정보를 가지고 이곳으로 오라고 한다. [[madam-solari|솔라리 마담]]을 붙잡은 노예상인들도 이 섬 근처에 있었다.",
        sources: [...at(ACB_P7, [1738, 1745]), ...at(ACB_P8, [0, 40]), ...at(ACB_P8, [356, 362]), ...at(ACB_P8, [975, 982]), ...at(ACB_P8, [1643, 1653])]
      },
      {
        id: "pantasilea", title: "판타실레아 발리오니", category: "인물",
        aliases: ["판타실레아", "Pantasilea Baglioni"],
        summary: "바르톨로메오의 아내. 전략의 중요성을 강조한다.",
        body: "## 개요\n[[bartolomeo|바르톨로메오]]의 아내다. 남편이 자리를 비운 사이 [[ezio|에지오]]에게 막사가 보르지아와 프랑스 양쪽에서 공격받고 있으며, 보르지아 진영이 약하니 그들을 물리치면 프랑스 쪽에 힘을 모을 수 있다고 털어놓는다. 그것이 부인이 남편을 도울 수 있는 최소한의 방법이라고 한다.\n\n## 전서구\n남편이 공격적인 성향이지만 전술도 그만큼 중요하다며, [[machiavelli|마키아벨리]]가 보낸 전서구마다 [[rome|로마]]의 중요한 [[templars|템플 기사단]]원의 이름이 매달려 있다고 알려 준다.\n\n## 납치와 구출\n[[baron-de-valois|발루아 남작]]에게 인질로 잡혔다가 에지오에게 구출된다. 남편이 자신을 구했다며 그를 자신의 왕자님이라 부른다.",
        sources: [...at(ACB_P8, [1160, 1212]), ...at(ACB_P8, [1623, 1653]), ...at(ACB_P22, [230, 1712])]
      },
      {
        id: "alviano-barracks", title: "알비아노 막사", category: "장소",
        aliases: ["바르톨로메오의 막사"],
        summary: "바르톨로메오 드 알비아노와 그의 용병들이 머무는 막사.",
        body: "## 개요\n[[bartolomeo|바르톨로메오]]와 그의 용병들이 머무는 막사다. 보르지아와 프랑스 양쪽에서 공격받았지만, [[ezio|에지오]]가 보르지아 대장 [[battista-borgia|바티스타 보르지아]]를 쓰러뜨리고 보르지아 탑을 불태운 뒤 보강되었다.\n\n## 보강 이후\n날마다 사람들이 입대하며, 게시판에는 뛰어난 전사들의 순위가 적혀 있다. 아래층에서는 경기가 열린다.",
        sources: [...at(ACB_P8, [1137, 1440]), ...at(ACB_P8, [1532, 1620])]
      },
      {
        id: "castel-sant-angelo", title: "산탄젤로 성", category: "장소",
        aliases: ["산탄젤로"],
        summary: "로마의 성. 체자레와 교황이 머물고, 카테리나 스포르차가 갇히게 될 감옥이 있다.",
        body: "## 개요\n[[rome|로마]]에 있는 성이다. [[caterina|카테리나 스포르차]]는 교황이 죽고 로마가 약탈자들에게 넘어갔을 때 임신 7개월의 몸으로 이 성으로 피신해 바티칸을 지켜 냈다.\n\n## 보르지아의 성 (어쌔신 크리드: 브라더후드)\n[[bartolomeo|바르톨로메오]]에 따르면 [[cesare-borgia|체자레]]가 교황과 함께 이곳에 있다. [[claudia|클라우디아]]는 카테리나가 다음 주에 카스텔로에 있는 감옥으로 옮겨질 거라고 알린다.\n\n## 카테리나 구출\n[[ezio|에지오]]가 성에 숨어들어 감옥에 갇힌 카테리나를 구해 낸다. 두 사람이 달아난 뒤 성 쪽에서 연기가 솟는다.\n\n## 다 빈치 그림 전시회 (어쌔신 크리드: 브라더후드)\n1506년 이곳에서 다 빈치 그림의 비공개 전시회가 열렸다. 초대장이 있어야 아래층에 들어갈 수 있었고 위층은 추기경만 올라갈 수 있었다. 에지오는 아가씨들과 함께 들어가 [[leonardo|레오나르도]]의 그림 두 점을 빼돌렸다.\n\n## 잠입\n레오나르도는 산탄젤로에 잠입한 게 에지오라는 걸 알고 있었다. 1500년 에지오는 [[lucrezia-borgia|루크레치아]]의 연인 [[pietro|피에트로]]에게서 받은 열쇠로 산탄젤로 성에 숨어들었다.",
        sources: [...at(ACB_P2, [1026, 1029]), ...at(ACB_P12, [116, 140]), ...at(ACB_P13, [640, 2135]), ...at(ACB_P36, [17, 914]), ...at(ACB_P16, [1196, 1380]), ...at(ACB_P26, [1573, 1929]), ...at(ACB_P27, [296, 960])]
      },
      {
        id: "forli", title: "포를리", category: "장소",
        aliases: ["포를리 요새"],
        summary: "로마냐 지방의 도시. 카테리나 스포르차가 다스리던 요새 도시다.",
        body: "## 개요\n성벽과 대포로 무장한 요새 도시로, [[caterina|카테리나 스포르차]]의 남편 [[girolamo-riario|지롤라모 리아리오]]가 다스리던 곳이다. 카테리나는 백 년 전부터 있던 대포를 보여 주며 도시를 안내한다.\n\n## 카테리나와 포를리\n어쌔신 크리드: 브라더후드의 데이터베이스 카드에 따르면, 카테리나는 1484년 가족과 함께 포를리로 이사한다. 1488년 남편 지롤라모가 [[orsi|오르시 형제]]에게 청부살인된 뒤에는 포를리와 이몰라의 최고 권력자가 된다.\n\n## 에지오의 첫 방문 (어쌔신 크리드 II)\n[[venice|베네치아]]로 가던 [[ezio|에지오]]는 로마냐에서 습격을 뚫은 뒤 지도에 '포를리'로 나오는 도시에 들어선다. 카테리나는 에지오에게 포를리에 들르면 꼭 대접하고 싶다고 한다.\n\n## 오르시의 공격 (어쌔신 크리드 II)\n1488년 [[machiavelli|마키아벨리]]는 에지오에게 [[temple-treasure|선악과]]를 포를리 요새로 가져가라고 한다. 에지오가 도착하자 오르시 일당이 쳐들어와 도시 전체가 공격당하고, 카테리나는 성벽 위에서 여긴 내 도시, 우리 집이라며 적들에게 맞선다. 오르시 형제는 카테리나의 아이들을 붙잡고 리아리오의 지도와 선악과를 요구하며, 결국 체코 오르시가 선악과를 빼앗아 간다.\n\n## 체자레의 정복 (어쌔신 크리드: 브라더후드)\n데이터베이스 카드에 따르면 1499년 [[cesare-borgia|체자레]]가 포를리를 교황령으로 복속시키려고 정복전을 일으킨다. 포를리를 빼앗긴 카테리나는 [[rome|로마]]로 끌려오고, 구출된 뒤에는 포를리가 없으면 자신은 쓸모가 없다며 [[florence|피렌체]]로 가서 땅이 수복되기를 기다리겠다고 한다.",
        sources: [...at(AC2_P12, [1150, 1160]), ...at(AC2_P13, [695, 885]), ...at(AC2_P25, [16, 140]), ...at(AC2_P25, [340, 540]), ...at(AC2_P26, [6, 100]), ...at(ACB_P2, [1026, 1029]), ...at(ACB_P13, [1693, 1760]), ...at(ACB_P17, [1200, 1240])]
      },
      {
        id: "egidio-troche", title: "에지디오 트로케", category: "인물",
        aliases: ["에지디오", "Egidio Troche"],
        summary: "로마의 평의원. 체자레의 물주에게 빚을 져 경비병에게 시달린다.",
        body: "## 개요\n[[rome|로마]]의 평의원으로, [[claudia|클라우디아]]에 따르면 [[cesare-borgia|체자레]]의 [[juan-borgia|물주]]에게 돈을 빌려 [[rosa-in-fiore|피어나는 장미]]에 올 때마다 불평한다. 형 프란체스코는 교황의 궁무처장이다.\n\n## 가로채인 편지\n형에게서 체자레가 로마냐에서 꾸미는 계획을 듣고 [[venice|베네치아]] 대사에게 편지를 써서 경고했지만, 그중 한 통을 체자레가 가로챈 모양이다. 편지 일을 알게 된 형과는 그 뒤로 말을 하지 않는다.\n\n## 무너진 평의회\n체자레가 권력을 쥔 뒤로 평의회는 할 일이 없어졌고, 에지디오는 도박과 술, 여자에 빠졌다. 예전에는 불법 학대나 아동 유기 같은 현실적인 문제를 청원했지만 이제는 여자옷 소매 폭이나 정한다고 한탄한다. [[ezio|에지오]]는 그가 도박 빚을 갚으려고 거짓된 이유로 모금을 한다고 지적한다.\n\n## 에지오와의 약속\n에지오가 빚진 돈을 대신 갚아 주는 대신, 로마의 정치판을 지켜보다가 보르지아를 돕는 자들에 대해 알게 되면 피어나는 장미의 클라우디아에게 알려 주기로 한다.\n\n## 형의 죽음\n[[cesare-borgia|체자레]]는 형 프란체스코가 에지디오에게 로마냐 전쟁 계획을 흘린 일을 따진 뒤, [[micheletto|미켈레토]]를 시켜 그를 목 졸라 죽이고 시체를 티베르 강에 버리게 한다.",
        sources: [...at(ACB_P17, [1135, 1150]), ...at(ACB_P18, [230, 757]), ...at(ACB_P18, [757, 790]), ...at(ACB_P26, [70, 150])]
      },
      {
        id: "pantheon", title: "판테온", category: "장소",
        aliases: ["Pantheon"],
        summary: "로마의 고대 신전. 천장 가운데에 구멍이 뚫린 돔 건물이다.",
        body: "## 개요\n[[rome|로마]]의 고대 신전으로, 돔 천장 가운데에 구멍이 뚫려 있다.\n\n## 첫 번째 클러스터\n[[ezio|에지오]]가 이곳에서 [[subject-16|실험체 16]]이 남긴 흔적을 찾자 첫 번째 클러스터가 열린다.\n\n## 물주의 돈 (어쌔신 크리드: 브라더후드)\n[[juan-borgia|물주]]의 부하들은 [[egidio-troche|에지디오 트로케]]를 판테온으로 데려와 돈을 받는다. [[luigi|루이지]]가 이곳에서 물주의 모든 고객에게 받은 돈을 세다가, 지붕 구멍으로 들어온 에지오에게 처치된다.",
        sources: [...at(ACB_P4, [1961, 2345]), ...at(ACB_P18, [1090, 1324])]
      },
      {
        id: "juan-borgia", title: "후안 보르지아", category: "인물",
        aliases: ["물주"],
        summary: "체자레에게 돈을 대던 '물주'. 1503년 자신의 파티에서 에지오에게 암살된다.",
        body: "## 개요\n[[cesare-borgia|체자레]]가 거래하던 '물주'로, [[la-volpe|라 볼페]]는 처음에 그를 물주라는 이름으로만 알고 있었다. 평의원 [[egidio-troche|에지디오 트로케]] 같은 이들에게 돈을 빌려주고, 부하들을 시켜 빚을 받아 낸다.\n\n## 물주의 파티\n트라스테베레에서 성대한 파티를 열고, 매춘부에게 자신을 후안 보르지아라고 소개한다. 권력이 좋은 건 사과를 보면 따면 되고 말릴 사람도 없기 때문이라며 나무는 다 자기 것이라고 말한다.\n\n## 죽음\n파티장에서 [[ezio|에지오]]에게 암살된다. 죽어 가면서 자신이 느끼고 보고 맛본 것에 한 치의 후회도 없으며 사람들에게 원하는 걸 줬을 뿐이라고 하고, 에지오는 대가 없이 얻은 즐거움은 스스로 소멸하는 법이라고 답한다.",
        sources: [...at(ACB_P17, [1125, 1140]), ...at(ACB_P19, [440, 560]), ...at(ACB_P19, [980, 1010])]
      },
      {
        id: "baron-de-valois", title: "발루아 남작", category: "인물",
        aliases: ["발루아"],
        summary: "체자레를 돕는 프랑스군 사령관. 1503년 에지오에게 암살된다.",
        body: "## 개요\n[[cesare-borgia|체자레]]가 루이 왕을 설득해 [[bartolomeo|바르톨로메오]]를 상대하게 한 프랑스군의 사령관이다. 바르톨로메오는 그가 체자레가 프랑스의 이탈리아 지배를 구경만 할 거라 믿지만, 체자레는 스스로 왕이 되려 한다고 본다.\n\n## 판타실레아 납치\n[[alviano-barracks|알비아노 막사]]를 공격하고, [[pantasilea|판타실레아]]를 인질로 잡아 바르톨로메오에게 새벽에 무기를 버리고 진지로 오라고 요구한다. 곧 이탈리아 전체가 프랑스어를 하게 될 거라고 말한다.\n\n## 죽음\n포로로 꾸민 바르톨로메오에게 별 볼 일 없는 가문 주제에 콧대가 높다고 하지만, 바르톨로메오는 돈으로 작위를 산다고 고귀해지는 게 아니라고 맞선다. 판타실레아를 끌고 달아나다 [[ezio|에지오]]에게 처치된다. 에지오는 존경은 물려받거나 돈으로 사는 것이 아니라 스스로 얻는 것이라고 말한다.\n\n## 죽음 이후\n[[leonardo|레오나르도]]에 따르면 남작은 진지에서 암살당한 채 발견되었고, 프랑스군은 [[rome|로마]]에서 퇴각하고 있다. 암살자의 소행이라는 소문이 돌자 에지오는 뜬소문은 듣지 말라고 한다.\n\n## 죽은 뒤\n[[rodrigo-borgia|로드리고]]는 체자레에게 발루아 남작이 죽은 것을 아느냐며 비꼬았다.",
        sources: [...at(ACB_P22, [78, 380]), ...at(ACB_P22, [1420, 1470]), ...at(ACB_P22, [1640, 1660]), ...at(ACB_P24, [650, 670]), ...at(ACB_P27, [960, 1330])]
      },
      {
        id: "micheletto", title: "미켈레토", category: "인물",
        aliases: [],
        summary: "체자레 보르지아의 살인자. 라 볼페는 그를 로마 최고의 살인자라고 부른다.",
        body: "## 개요\n[[cesare-borgia|체자레]]의 명령을 받는 살인자로, [[la-volpe|라 볼페]]는 그를 [[rome|로마]] 최고의 살인자이며 아무도 그를 피할 수 없다고 말한다.\n\n## 프란체스코 트로케\n체자레의 명령으로 교황의 궁무처장 프란체스코 트로케를 목 졸라 죽인다.\n\n## 피에트로 암살\n체자레에게서 [[lucrezia-borgia|루크레치아]]의 연인 [[pietro|피에트로]]를 죽이라는 명령을 받고, 부하들을 연극 배우로 변장시켜 살인을 사고로 위장하려 한다. [[colosseum|콜로세움]]의 수난극에서 백부장으로 분장해 피에트로를 노리지만 [[ezio|에지오]]에게 쓰러진다. 피에트로가 마신 포도주에 이미 독을 탔다고 말하지만, 에지오는 그를 죽이지 않고 다른 자가 권력을 얻도록 돕는 자는 자기 자신을 파멸시키는 법이라고 말한다.\n\n## 체자레의 기대\n[[rodrigo-borgia|로드리고]]가 죽은 뒤 체자레는 미켈레토가 곧 군대를 이끌고 도착하면 암살자들이 순식간에 무너질 거라고 했다.",
        sources: [...at(ACB_P24, [355, 375]), ...at(ACB_P26, [3, 150]), ...at(ACB_P26, [600, 960]), ...at(ACB_P26, [1500, 1573]), ...at(ACB_P28, [3, 226])]
      },
      {
        id: "colosseum", title: "콜로세움", category: "장소",
        aliases: ["콜로세오"],
        summary: "로마의 고대 원형 경기장.",
        body: "## 개요\n[[rome|로마]]의 고대 원형 경기장이다.\n\n## 두 번째 클러스터\n[[ezio|에지오]]가 이곳에서 [[subject-16|실험체 16]]이 남긴 흔적을 찾자 두 번째 클러스터가 열린다.\n\n## 수난극\n1503년 이곳에서 예수 수난극이 열린다. [[micheletto|미켈레토]]는 백부장으로 분장해 예수 역을 맡은 [[pietro|피에트로]]를 노리지만, 에지오와 신참 암살자들이 배우로 변장해 무대에 올라 피에트로를 구해 낸다. [[machiavelli|마키아벨리]]는 수난극에서 예수 그리스도가 사흘 먼저 부활했다는 모양이라고 농담한다.\n\n## 지하 (어쌔신 크리드: 브라더후드)\n2012년 [[desmond|데스몬드]]가 선악과를 찾아 콜로세움 지하로 들어간다. [[shaun-hastings|션]]에 따르면 경기장 지하에는 검투사들을 가두는 감옥과 우리를 위로 올려 보내는 기계 장치가 있었다.",
        sources: [...at(ACB_P5, [664, 1334]), ...at(ACB_P26, [925, 1640]), ...at(ACB_P26, [1870, 1880]), ...at(ACB_P30, [180, 500])]
      },
      {
        id: "viana", title: "비아나", category: "장소",
        aliases: [],
        summary: "1507년 체자레 보르지아가 최후를 맞은 곳.",
        body: "## 개요\n1507년 3월 전투가 벌어진 곳이다. 병사들 사이에서는 [[cesare-borgia|체자레 보르지아]]가 나바라군을 통솔한다는 말이 오간다.\n\n## 체자레의 최후\n[[ezio|에지오]]는 불타는 마을과 폐허를 지나 성벽 위에서 체자레를 따라잡아 쓰러뜨리고, 운명의 손에 맡기겠다며 그를 성벽 아래로 던진다.",
        sources: [...at(ACB_P29, [7, 780])]
      },
      {
        id: "santa-maria-aracoeli", title: "아라코엘리의 산타 마리아 교회", category: "장소",
        aliases: ["산타 마리아 아라코엘리"],
        summary: "로마의 교회. 그 아래에 선악과가 놓인 고대 신전이 있다.",
        body: "## 개요\n[[shaun-hastings|션]]에 따르면 복도를 따라 줄지어 선 기둥은 [[rome|로마]] 폐허에서 가져온 것이며, 교회는 주노 여신의 옛 신전 위에 지어졌다고 한다.\n\n## 지하의 신전\n2012년 [[desmond|데스몬드]]가 교회 안의 장치를 작동시키자 설계도에 없던 받침대가 나타나고, 그 위에 손을 얹자 승강장이 일행을 지하의 신전 입구로 데려간다. 음성으로 열리는 문은 '칠십이'라는 말에 열리고, 신전 가운데에는 [[ezio|에지오]]가 숨긴 [[temple-treasure|선악과]]가 있다.",
        sources: [...at(ACB_P30, [830, 1725])]
      },
      {
        id: "manfredo", title: "맨프레도", category: "인물",
        aliases: [],
        summary: "크리스티나 베스푸치의 남편.",
        body: "## 개요\n[[cristina|크리스티나]]의 약혼자로, 1478년 도박 빚 때문에 새로 지은 다리 끝으로 끌려갔다가 [[ezio|에지오]]에게 구출된다. 에지오에게 크리스티나를 사랑한다고 맹세하고, 도박을 끊고 좋은 남편이 되겠다고 약속한다.\n\n## 이후\n1486년 크리스티나와 함께 [[venice|베네치아]] 축제에 온다. 1498년 [[savonarola|사보나롤라]]의 부하들이 집을 부수고 크리스티나를 뒤쫓을 때 쓰러져 있다가 에지오에게 그 사실을 알린다.",
        sources: [...at(ACB_P34, [961, 1215]), ...at(ACB_P34, [1465, 1530])]
      },
      {
        id: "salai", title: "살라이", category: "인물",
        aliases: ["지안 지아코모"],
        summary: "레오나르도 다 빈치의 조수.",
        body: "## 개요\n[[leonardo|레오나르도]]의 조수로, '지안 지아코모'라는 이름으로 불리면 대답하지 않는다. 글을 읽지 못하며, 레오나르도가 글을 가르쳐 주겠다고 했다고 한다. 레오나르도가 인색해서 사정해야 돈을 준다고 불평한다.\n\n## 레오나르도가 사라진 날\n1506년 '잠자는 여우'에서 주사위 게임을 하다 [[ezio|에지오]]를 따라 나선다. 레오나르도가 지하묘지에서 피타고라스의 신전 입구를 찾았다고 알려 주고, 사라진 레오나르도가 남긴 '빌라. 그림'이라는 글을 보고 빌라의 그림들이 [[lucrezia-borgia|루크레치아 보르지아]]에게 있다고 알려 준다. 그림 한 점은 레오나르도의 것이라 속여 미술상에게 팔았다고 털어놓는다.\n\n## 그림 해독\n레오나르도가 글씨를 거꾸로 쓰고 사라지는 잉크로 실험했던 것을 떠올려, 에지오에게 그 힘을 써 보라고 한다. 에지오가 지하묘지 입구를 찾아내자 레오나르도를 구해 달라고 한다. 신전에서 에지오는 레오나르도에게 살라이가 조수로 적격이라며 인정한다고 말한다.",
        sources: [...at(ACB_P35, [18, 894]), ...at(ACB_P36, [914, 1396])]
      },
      {
        id: "massimo", title: "마시모", category: "인물",
        aliases: [],
        summary: "헤르메스교 신도들을 이끈 인물. 1506년 에지오에게 처단된다.",
        body: "## 개요\n[[hermeticists|헤르메스교]] 신도들의 주인으로, [[leonardo|레오나르도]]와는 한때 같은 이상을 품었던 사이다. 레오나르도가 신전에서 나오며 그를 마시모라고 부른다.\n\n## 레오나르도의 그림\n1506년 신도들은 그를 '주인님'이라 부르며 레오나르도의 그림을 모았다. 그는 그림이 대단한 지성이 깃든 손으로 그려졌다며 소중히 다뤄 실마리를 찾으라고 했다. 레오나르도는 마시모를 보내 그림을 찾게 한 덕분에 그들의 진도를 늦출 수 있었다고 말한다.\n\n## 최후\n지하묘지에서 레오나르도를 때리며 피타고라스의 신전 입구를 캐묻는다. 지식으로 사람들을 계급과 왕국, 동물적 감정에서 해방하겠다며, 신전에 있는 피타고라스의 단일자로 인류를 신으로 만들 수 있다고 한다. 나타난 [[ezio|에지오]]에게 레오나르도를 설득해 달라고 했다가 거절당하고, 에지오에게 처단된다. 숨을 거두며 암살자는 지식의 적이냐고 묻는다.",
        sources: [...at(ACB_P35, [1564, 2043]), ...at(ACB_P36, [1396, 1880]), ...at(ACB_P36, [1905, 1915])]
      },
      {
        id: "hermeticists", title: "헤르메스교", category: "조직",
        aliases: [],
        summary: "헤르메스의 가르침을 따르며 피타고라스의 신전을 찾던 법의 차림의 신도들.",
        body: "## 개요\n비슷한 법의를 입은 신도들로, 헤르메스의 가르침을 따른다. 신전 문을 열면 진정한 르네상스가 일어나 헤르메스의 가르침이 온 세상에 알려질 것이라고 믿는다. 신도들은 우두머리 [[massimo|마시모]]를 '주인님'이라 부른다.\n\n## 다 빈치의 행방불명\n1506년 [[rome|로마]]에서 [[leonardo|레오나르도]]를 노리고 [[ezio|에지오]]와 [[salai|살라이]]를 공격하며, 레오나르도를 납치하고 그의 그림들을 사 모으거나 빼앗는다. 그림 한 점을 넘기지 않으려던 [[patrizio|파트리치오]]를 죽이기도 한다.\n\n## 선서와 단일자\n레오나르도가 '하늘에서 이루어지듯, 지상에서도 이루어지리라'라고 하자 마시모는 이를 헤르메스교의 선서라고 부른다. 그들은 피타고라스의 신전에 모든 자연과 사물에 연결된 근원인 수, 피타고라스의 단일자가 있다고 믿었다. 신전 안에서 숫자를 읽은 레오나르도는 헤르메스교가 틀렸으며 그 숫자는 아무 의미가 없다고 말한다.",
        sources: [...at(ACB_P35, [18, 894]), ...at(ACB_P35, [1564, 2459]), ...at(ACB_P36, [1396, 1880]), ...at(ACB_P36, [2884, 2900])]
      },
      {
        id: "william-m", title: "윌리엄 마일즈", category: "인물",
        aliases: ["윌리엄 M."],
        summary: "데스몬드 마일즈의 아버지이자 암살단의 지도자. 루시와 션에게 지시를 내리고, 코마에 빠진 데스몬드를 지켜본다.",
        body: "## 개요\n어쌔신 크리드: 브라더후드의 헤파이스토스 이메일 네트워크에 '윌리엄 M.'이라는 이름으로 나오고, 현대 파트에서는 '윌리엄'으로 불린다. 레벨레이션 끝에서 깨어나는 [[desmond|데스몬드]]를 '아들아'라고 부르고, 어쌔신 크리드 III에서는 자막에 화자 이름 '윌리엄 마일즈'가 표시되며 데스몬드 마일즈를 '내 아들'이라고 부른다.\n\n## 이메일 (어쌔신 크리드: 브라더후드)\n2012년 9~10월 [[lucy-stillman|루시]]에게 그녀의 마지막 이메일 때문에 걱정된다며 데스몬드를 계속 지켜보다가 문제가 될 만한 것을 보면 보고하라고 하고, 돌아오면 데스몬드를 다시 테스트하겠다고 한다. 이후 루시가 두고 간 테이프를 분석해 보니 데스몬드의 진행 상황이 아주 좋다며 두 사람이 정 때문에 목표를 위태롭게 하지 않도록 조심하라고 하고, [[minerva|미네르바]]가 말한 신전이 종말의 도래를 막는 유일한 방법일지도 모른다고 쓴다.\n\n[[shaun-hastings|션]]에게는 세계 각지 팀의 위치와 활동을 알리며 모스크바, 상파울루, 오사카 팀의 소식을 전하고, 아직 다른 사람과 공유하지 않았다며 덴버 팀의 위치가 확인되지 않아 또다시 팀 하나를 잃은 것 같다고 덧붙인다.\n\n## 코마에 빠진 데스몬드\n브라더후드 엔딩 뒤, [[ezio|에지오]]가 1506년의 일을 기억해 내려 하자 데스몬드의 심박수가 올라가 진정제를 투여하려는 사람을 말리고, 잃어버린 데이터가 거기 있을 것이라며 계속하게 한다. 기억이 끝난 뒤에야 진정제를 투여해도 된다고 하지만, 데스몬드는 이미 일종의 코마 상태에 빠진 뒤였다.\n\n어쌔신 크리드: 레벨레이션에서는 [[rebecca-crane|레베카]]와 함께 코마 상태의 데스몬드를 지켜보며, [[animus|애니머스]]가 안정되어 있고 신호도 좋다며 애니머스는 자기 일을 하고 나머지는 데스몬드가 할 것이라고 한다.\n\n## 선악과\n레벨레이션에서 선악과를 손에 넣고 오래 기다려 온 물건이라며 살펴본다. 자신은 그것을 제대로 사용할 만한 사람이 아니라고 말한다. 레베카는 그를 '빌'이라고 부른다.\n\n## 루시와 데스몬드의 스승\n레벨레이션에서 데스몬드와 루시가 어렸을 때 각각 훈련시키는 데 많은 시간을 쏟았다고 말하며, 루시는 놀라운 여자였고 그녀의 죽음이 정말 슬프다고 한다.\n\n## 템플 기사단보다 먼저\n레벨레이션에서 션에게 무엇을 찾을지는 모르지만 그게 무엇이든 [[templars|템플 기사단]]이 가져서는 안 된다고 한다. 데스몬드의 유전자에 첫 번째 문명의 DNA가 천만 명에 한 명꼴로 높게 포함되어 있다고 설명한다.\n\n## 데스몬드의 깨어남\n레벨레이션 끝에 코마에서 깨어나는 아들 데스몬드에게 내 말이 들리느냐며 '아들아?'라고 부른다.\n\n## 데스몬드의 어린 시절\n레벨레이션의 '데스몬드의 여행'에서, 검은 언덕의 '농장'에서 자란 어린 데스몬드에게 '아무것도 진실이 아니며, 모든 것이 허용된다'는 신조와 그들이 우리 모두가 죽을 때까지 멈추지 않을 것이라는 말을 들려준다. 아침마다 데스몬드를 깨워 수련시키며 '집중해, 데스몬드!', '힘, 속도, 민첩함이 필요해. 변명은 안 된다'고 다그쳤고, 템플 기사단은 어디에나 있으며 사람들이 잠든 사이 [[abstergo|앱스테르고]]는 악몽을 만든다고 했다.\n\n## 클레이 카츠마렉\n레벨레이션의 '잃어버린 기록'에서 [[subject-16|실험체 16]] 클레이 카츠마렉을 [[assassins|암살단]]에 받아들이고, 암살단은 인류의 자유를 지키며 어두운 곳에서 움직인다고 가르친다. 클레이에게 목표를 달성하고 나면 그곳에서 나오라고 당부한다.\n\n## 앱스테르고 잠입 지시\n클레이 카츠마렉에게 앱스테르고에 침입해 [[alan-rikkin|앨런 리킨]]의 컴퓨터에서 '애니머스 프로젝트'의 정보를 빼 오게 하고, 앱스테르고가 인간의 DNA로 무엇을 찾으려는지 알아내려 더 깊숙이 침투해야 한다고 한다.\n\n## 회상 (어쌔신 크리드 III)\n어쌔신 크리드 III 도입부에서 윌리엄은 사람들이 종말을 말할 때 우리는 그들의 입단속을 시키거나 웃어넘길 뿐 결코 진지하게 받아들이지 않았지만 어쩌면 그러지 말아야 했을지도 모르겠다고 말하며, 아들 데스몬드 마일즈가 납치된 일부터 이야기를 시작한다. 그에 따르면 데스몬드는 야망도 목표도 미래의 계획도 없었고, 가진 것이라고는 바라지도 않았던 유산뿐이었으며 그 때문에 죽을 뻔했다. 납치범들은 데스몬드를 이용해 [[temple-treasure|선악과]]를 찾으려 했는데, 에덴의 조각이라 불리는 이 유물들은 전 세계에 흩어진 고대 기술의 단편으로 하나하나가 위험하며 대부분 데스몬드를 납치한 단체가 가지고 있다. 윌리엄은 사람들이 아는 [[abstergo|앱스테르고]]를 우리는 [[templars|템플 기사단]]이라 부르며, 서로 수천 년 동안 싸워 왔다고 한다. 지금은 템플 기사단이 우세하지만 그보다 더 큰 문제가 닥쳐오고 있어 막을 방법을 찾지 못하면 인류 전체가 멸망할 것이며, 모든 것은 데스몬드에게 달려 있다고 한다. 데스몬드는 [[animus|애니머스]]로 자신의 유산을 발견하고 다른 선조를 이용해 짧은 시간에 수십 년의 경험을 익혔으며, 2012년 12월 21일이 빠르게 다가오고 있다고 한다. 먼저 온 자들이 데스몬드를 [[grand-temple|사원]]으로 이끌었고, 그는 [[altair|알타이어]]의 지식과 [[ezio|에지오]]의 능력, 그리고 선악과를 가지고 있다며 그의 이름은 데스몬드 마일즈, 우리를 종국으로 인도한 자라고 말한다.\n\n## 사원 (어쌔신 크리드 III)\n2012년 10월 31일 데스몬드와 함께 사원에 도착한다. 데스몬드가 혼입효과로 쓰러지자 그를 애니머스에 넣었고, 사원이 데스몬드와 교감하려는 것 같아 그 연결을 끊지 않으려 했다고 설명한다.\n\n## 사원에서의 다툼 (어쌔신 크리드 III)\n사원에서 데스몬드에게 최초의 문명이 우리와 소통하려는 것 자체가 행운이라고 하고, [[juno|주노]]와 미네르바를 직접 본 적은 없지만 존재는 알았다며 모든 것을 동원해 연구했다고 말한다. 인사를 하러 온 데스몬드에게는 지금은 더 중요한 일이 있다며, 다들 고군분투하는 동안 그는 쓸데없는 일을 하며 시간을 허비했다고 한다. 데스몬드는 또 한 대 치려느냐며 이번엔 가만있지 않겠다고 한다.\n\n## 이메일 (어쌔신 크리드 III)\n2012년 10월 30일 일행에게 보낸 메일에서, 그 열쇠를 가능한 빨리 찾아야 하니 집중해 달라고 하고, 자신과 상의하지 않고 사원을 탐색하지 말며 항상 헤드셋을 착용하라고, 안 그래도 일손이 부족하니 인원에 손실이 생겨서는 안 된다고 한다.\n\n## 데스몬드를 때리다 (어쌔신 크리드 III)\n[[haytham-kenway|헤이덤]]이 템플 기사단이라는 것을 본 뒤, 데스몬드가 아버지도 템플 기사단보다 나을 것이 없다고 하자 그를 때려 쓰러뜨렸다. 다시는 그런 개자식들과 똑같이 취급하지 말라며, 지금까지 한 일은 전부 데스몬드를 위한 것이었고 우리는 함께 해야 하며 시간이 얼마 없다고 했다.\n\n## 11월의 이메일 (어쌔신 크리드 III)\n2012년 11월 8일 데스몬드에게 우리가 오물 구덩이에 들어가 있는 상황이라며 우리끼리 싸운다고 일이 달라지지는 않으니 임무에 집중해 달라고, 문에 빨리 가까워질수록 우리의 삶을 즐길 순간도 빨리 다가온다고 쓰고 '아버지가'라고 서명했다. [[shaun-hastings|션]]은 11월 9일 데스몬드에게 윌리엄이 외교적인 사람은 아니지만 데스몬드를 무척 신경 쓰며, 데스몬드가 16호와 함께 있을 때(레벨레이션의 코마 상태) 곁을 떠나지 않고 같은 방에서 잤다고 전했다.\n\n## 사과와 휴전 (어쌔신 크리드 III)\n2012년 11월 말 데스몬드를 그렇게 다그쳐서는 안 됐다며 사과하고, 형편없는 아버지였던 것은 미안하지만 악의는 없었으며 너는 내 아들이고 너를 사랑한다며 휴전을 청했다. 데스몬드의 어머니는 괜찮으며 이 일 때문에 따로 지내기로 했다고 했다. 템플 기사단과의 화해는 여러 차례 시도했지만 한쪽이 굴복하지 않으면 불가능했고, 보낸 첩자들은 너무 약해서 변절하거나 너무 강해서 위장을 하지 못했다고 했다. 데스몬드가 사라졌을 때 매일 밤 그를 찾아 헤맸으며, 앱스테르고가 먼저 찾은 것은 접근성이 좋았기 때문이라고 했다. 11월 25일 메일에서는 다른 지부와 함께 앱스테르고를 감시하고 있다고 썼다.\n\n## 카이로로 (어쌔신 크리드 III)\n2012년 12월 션이 카이로 박물관의 동력원을 찾자, 데스몬드에게 열쇠를 찾아야 하니 여기 있으라며 자신이 카이로에 가겠다고 했다. 크로스를 걱정하는 데스몬드에게 아무 일도 없을 것이라며 곧 돌아오겠다고 했다.\n\n## 앱스테르고에서 구출되다 (어쌔신 크리드 III)\n2012년 12월 카이로에 갔다가 앱스테르고에 붙잡혀 이탈리아의 시설에 갇혔다. [[warren-vidic|비딕]]이 애니머스에 넣으려 했지만 전송을 방해하고 가만히 있는 등의 방법으로 저항했다. 데스몬드가 비딕을 처치하고 그를 구하자, 겨우 자기 하나 구하려고 왜 위험을 감수했느냐고 했다. 사원으로 돌아와 데스몬드가 일이 끝나면 집에 오셨으면 한다고 하자 그럼 정말 좋겠다고 했다. 신의 의지는 불가해하다며 메뚜기에게 설명하는 모습을 상상해 보라고 했고, 루시를 죽였다는 데스몬드에게 그건 선악과 때문이며 주노의 소행이었다고 했다.\n\n## 아들의 최후 (어쌔신 크리드 III)\n2012년 12월 사원에서 데스몬드가 장치에 손을 대려 하자 같이 가자며 다른 방법을 찾아보자고 했다. 데스몬드는 시간이 없다며 그를 내보냈다.\n\n## 템플 기사단과의 화해 (어쌔신 크리드 III)\n템플 기사단과 화해를 시도해 본 적이 있느냐는 데스몬드의 물음에 여러 차례 있었지만 너무 달라서 한쪽이 굴복하지 않으면 불가능하다고 했다. [[charles-lee|찰스 리]]가 헤이덤에게서 부적을 가져가자 그 부적은 이제 헤이덤에게 없다며 문제가 생겼다고 했다.\n\n## 클레이의 기록 (어쌔신 크리드: 레벨레이션)\n클레이의 팀이 이탈리아에 있는 앱스테르고의 새 연구소로 간다며 그들이 애니머스 장치로 무엇을 개발하는지 알고 싶다고 했다. 루시는 클레이에게 보낸 편지에서 윌리엄이 템플 기사단과의 전쟁에서 자신이 해치는 사람들의 인생을 생각하지 않고 우리를 이용하고 있다며, 그런 사람을 어떻게 믿겠느냐고 썼다.\n\n## 이집트로 (어쌔신 크리드 III)\n2012년 12월 8일 데스몬드에게, 자신이 이집트로 가는 게 위험하다는 걸 알고 있으며 크로스가 기다리고 있을지도 모르지만 마지막 전력 공급원을 얻을 기회라면 얻어야 한다고, 네가 태어나기 전부터 그 개자식들과 싸워 왔다고 썼다.\n\n## 데스몬드의 기억\n[[desmond|데스몬드]]의 녹음 메모에 따르면, 데스몬드가 14살 때쯤 가벼운 발걸음으로 걷는 법을 가르치려고 방에서 몰래 다가와 어깨를 두드려 보라고 했다. 데스몬드가 실패했을 때 아무 말도 하지 않았지만, 데스몬드는 몇 년 뒤에야 윌리엄이 시계를 보던 동작이 힌트였고 자신을 이기게 해 준 것이었다고 깨달았다.\n\n## 데스몬드의 메모 (어쌔신 크리드 IV)\n2013년 앱스테르고가 회수한 [[desmond|데스몬드]]의 녹음 메모는 아빠에게 남긴 것이다. 데스몬드는 10년쯤 전 아빠가 시키던 훈련을 떠올리며, 지금은 아빠 말을 한 마디 한 마디 다 믿는다고 했다. 데스몬드가 떠난 뒤 윌리엄이 [[subject-16|클레이]]를 훈련시켰고, 데스몬드는 아빠가 클레이를 데리고 있었다는 게 기쁘다고 했다.",
        sources: [...at(ACB_P23, [8, 420]), ...at(ACB_MS, [4328, 4352]), ...at(ACB_MS, [4366, 4400]), ...at(ACB_P35, [36, 60]), ...at(ACB_P36, [2945, 2962]), ...at(ACR_P1, [202, 210]), ...at(ACR_P1, [314, 336]), ...at(ACR_P3, [14, 45]), ...at(ACR_P6, [98, 140]), ...at(ACR_P16, [21, 212]), ...at(ACR_P21, [400, 425]), ...at(ACR_P23, [440, 1964]), ...at(ACR_P26, [112, 1585]), ...at(ACR_P27, [30, 1420]), ...at(AC3_P1, [141, 334], [358, 382], [627, 720]), ...at(AC3_P4, [213, 256], [336, 383], [118, 122]), ...at(AC3_P9, [29, 105]), ...at(AC3_P11, [144, 164]), ...at(AC3_P19, [205, 475]), ...at(AC3_P23, [1268, 1294]), ...at(AC3_P27, [18, 30], [810, 1010], [1595, 1625]), ...at(AC3_P30, [540, 555]), ...at(AC3_P19, [17, 680]), ...at(AC3_P28, [975, 1510]), ...at(ACR_P28, [10, 1420]), ...at(ACR_P31, [355, 410]), ...at(AC3_MOD, [7129, 7131]), ...at(AC4_P15, [1080, 1290]), ...at(AC4_P28, [580, 800])]
      },
      {
        id: "pietro", title: "피에트로", category: "인물",
        aliases: [],
        summary: "루크레치아 보르지아의 연인인 연극배우. 산탄젤로 성 옆문의 열쇠를 가지고 있었다.",
        body: "## 개요\n[[lucrezia-borgia|루크레치아]]가 가까이하는 연극배우로, [[castel-sant-angelo|산탄젤로 성]]의 옆문 열쇠를 가지고 있다. [[la-volpe|라 볼페]]는 도둑들을 풀어 그의 위치를 알아봐 주겠다고 한다.\n\n## 콜로세움의 수난극\n1503년 [[cesare-borgia|체자레]]는 루크레치아와의 관계를 알고 [[micheletto|미켈레토]]를 보내 그를 죽이려 한다. [[colosseum|콜로세움]]의 연극에서 십자가에 매달린 예수 역을 맡은 그는 포도주를 받아 마셨다가 독에 당한다. [[ezio|에지오]]는 신참들과 함께 그를 십자가에서 내려 콜로세움을 빠져나오고, 의사는 칸타렐라라며 해독제를 먹인다. 에지오가 체자레가 그와 루크레치아 사이를 알고 있다고 하자, 그는 카스텔로의 열쇠를 넘긴다. 에지오는 이 열쇠로 산탄젤로 성에 숨어든다.",
        sources: [...at(ACB_P17, [1085, 1172]), ...at(ACB_P24, [73, 660]), ...at(ACB_P26, [600, 960]), ...at(ACB_P26, [1573, 1929]), ...at(ACB_P27, [296, 400])]
      },
      {
        id: "claudio", title: "클라우디오", category: "인물",
        aliases: [],
        summary: "로마 도둑 길드의 한 도둑의 아들.",
        body: "## 개요\n[[la-volpe|라 볼페]]가 이끄는 [[rome|로마]] 도둑들 가운데 한 도둑의 아들이다.\n\n## 이중간첩\n1500년 도둑들이 경비병을 덮쳤을 때 다치고, 경비병들이 그를 쏘려 하자 라 볼페와 [[ezio|에지오]]가 경비병들을 막는다. 겁에 질린 그를 에지오가 군중 속에 섞여 경비를 피해 데려가 부두에서 라 볼페와 함께 기다리던 아버지와 다시 만나게 한다. 클라우디오의 목숨을 구해 준 것에 고마워한 라 볼페는 에지오가 믿는 [[machiavelli|마키아벨리]]를 자신도 믿어 보겠다고 한다.",
        sources: [...at(ACB_P10, [1085, 1290]), ...at(ACB_P10, [1395, 1525])]
      },
      {
        id: "luigi", title: "루이지", category: "인물",
        aliases: [],
        summary: "물주의 고객 돈을 세고 운반하던 인물.",
        body: "## 개요\n[[juan-borgia|물주]] 밑에서 고객들의 돈을 받아 세고 물주에게 전달하던 인물이다.\n\n## 최후\n1503년 [[egidio-troche|에지디오]]에게서 돈을 받아 간 뒤, [[pantheon|판테온]]에서 모든 고객의 돈을 세다가 평의원을 없애러 가려는 순간 [[ezio|에지오]]에게 처치된다. 에지오는 그의 갑옷으로 갈아입고 그로 변장해 돈을 물주의 파티로 옮기지만, 곧 그가 판테온에서 시신으로 발견되었다는 소식이 전해진다.",
        sources: [...at(ACB_P18, [757, 1870]), ...at(ACB_P19, [0, 45])]
      },
      {
        id: "battista-borgia", title: "바티스타 보르지아", category: "인물",
        aliases: [],
        summary: "알비아노 막사 지역을 지키던 보르지아 대장.",
        body: "## 개요\n1500년 [[alviano-barracks|알비아노 막사]] 부근 보르지아 탑의 대장이다. [[ezio|에지오]]에게 쓰러지고, 에지오가 탑을 불태워 이 지역에서 보르지아의 영향력이 사라진다.",
        sources: at(ACB_P8, [1212, 1440])
      },
      {
        id: "patrizio", title: "파트리치오", category: "인물",
        aliases: [],
        summary: "루크레치아에게서 다 빈치의 그림을 받은 남자. 1506년 헤르메스교 신도에게 살해된다.",
        body: "## 개요\n[[lucrezia-borgia|루크레치아]]가 특별한 사람이었다고 말한 인물로, 그녀에게서 [[leonardo|레오나르도]]의 그림 한 점을 받았다.\n\n## 최후\n1506년 바티칸 근처에서 그림을 [[hermeticists|헤르메스교]] 신도에게 넘기려 하며, 다른 남자와 결혼하고도 그런 선물을 한 루크레치아를 욕하고 그녀의 스페인 핏줄을 탓한다. 신도들의 주인 [[massimo|마시모]]에게 나무람을 듣고 마음을 바꿔 그림을 바닥에 내던지자, 신도가 그를 찔러 죽인다.",
        sources: [...at(ACB_P35, [894, 1564]), ...at(ACB_P35, [1564, 2043])]
      },
      {
        id: "octaviano", title: "옥타비아노", category: "인물",
        aliases: [],
        summary: "카테리나 스포르차의 아들.",
        body: "## 개요\n[[caterina|카테리나]]의 아들로, [[bianca-sforza|비앙카]]의 동생이다.\n\n## 포를리 공방전\n1488년 [[orsi|오르시 일당]]이 [[forli|포를리]]를 공격했을 때 바깥에서 놀다가 붙잡힌다. 오르시 형제는 아이들을 돌려주는 대가로 [[girolamo-riario|리아리오]]의 지도와 선악과를 요구한다. 루도비코 오르시가 그를 등대에 가둬 두지만, [[ezio|에지오]]가 등대를 올라가 그를 구한다.",
        sources: [...at(AC2_P25, [1095, 1466]), ...at(AC2_P26, [6, 100]), ...at(AC2_P26, [160, 685])]
      },
      {
        id: "bianca-sforza", title: "비앙카 (카테리나의 딸)", category: "인물",
        aliases: [],
        summary: "카테리나 스포르차의 딸.",
        body: "## 개요\n[[caterina|카테리나]]의 딸로, [[octaviano|옥타비아노]]의 누나다.\n\n## 포를리 공방전\n1488년 [[orsi|오르시 일당]]이 [[forli|포를리]]를 공격했을 때 동생과 함께 바깥에서 놀다가 붙잡힌다. [[ezio|에지오]]가 도시 바깥 마을을 뒤져 그녀를 구하자, 고맙다면서도 동생이 등대에 갇혀 있다고 알린다.",
        sources: [...at(AC2_P25, [1095, 1466]), ...at(AC2_P26, [160, 685])]
      },
      {
        id: "girolamo-riario", title: "지롤라모 리아리오", category: "인물",
        aliases: ["리아리오"],
        summary: "카테리나 스포르차의 남편. 템플 기사단에 협조했고, 1488년 청부살인을 당한다.",
        body: "## 개요\n교황의 조카로, 1473년 [[caterina|카테리나]]와 약혼하고 그녀가 14살이 되던 해에 결혼한다. 그가 다스리던 [[forli|포를리]]는 그가 죽은 뒤 카테리나가 맡는다.\n\n## 리아리오의 지도\n[[machiavelli|마키아벨리]]에 따르면 [[templars|템플 기사단]]에 협조해 나머지 역사 자료 문서들이 있는 곳을 지도로 만들고 있었다. 1488년 [[orsi|오르시 형제]]는 카테리나의 아이들을 붙잡고 이 지도와 선악과를 요구했고, 카테리나는 이후 [[ezio|에지오]]에게 지도를 건넨다.\n\n## 죽음\n어쌔신 크리드: 브라더후드의 데이터베이스 카드에 따르면 1488년 오르시 형제에게 청부살인을 당한다. 카드는 남편에게 원한을 품은 누군가의 사주라고 하고, [[shaun-hastings|션]]의 데이터베이스는 카테리나가 오르시 형제를 고용했다고 한다.",
        sources: [...at(AC2_P25, [140, 290]), ...at(AC2_P26, [6, 100]), ...at(ACB_P2, [1022, 1030])]
      },
      {
        id: "eve", title: "이브", category: "인물",
        aliases: [],
        summary: "에덴의 조각 이야기와 실험체 16의 말에 거듭 나오는 이름.",
        body: "## 개요\n여러 작품에서 [[temple-treasure|에덴의 조각]]과 함께 언급되는 이름이다. 정체는 영상에서 아직 밝혀지지 않았다.\n\n## 언급\n- 어쌔신 크리드: 1191년 [[al-mualim|알 무알림]]은 에덴의 조각이 [[adam|아담]]과 이브를 내쫓았다고 말한다.\n- 어쌔신 크리드 II: 1488년 선악과를 두고 이브의 선악과, 허락되지 않은 지식에 관한 것이냐는 물음이 나온다.\n- 어쌔신 크리드: 브라더후드: [[subject-16|실험체 16]]은 [[desmond|데스몬드]]에게 '에덴. 그녀는… 에덴에 있어. 이브를 찾아. 열쇠. 그녀의 DNA…'라고 말한다.\n- 어쌔신 크리드: 레벨레이션: 클레이는 아담이 '이브, 이건 무슨 장치지?'라고 묻고 이브가 '만져 봐요, 아담.'이라고 답하는 장면을 이야기한다.\n- 어쌔신 크리드: 리버레이션: 1777년 무렵 [[aveline|아블린]]이 목걸이를 끼운 [[prophecy-disk|예언의 원반]]에서 세대를 걸친 전쟁을 통해 이브가 우리를 인도할 것이며 인류의 노예 상태를 끝내기 위해 위대한 희생과 슬픔이 있을 것이라는 목소리가 흘러나왔다.",
        sources: [...at(AC1_MB5A, [92, 104]), ...at(AC2_P25, [16, 105]), ...at(ACB_P33, [1498, 2098]), ...at(ACR_P28, [1420, 2106]), ...at(ACL_P10, [1240, 1265])]
      },
      {
        id: "leandros", title: "레안드로스", category: "인물",
        aliases: [],
        summary: "1511년 마샤프를 점령한 템플 기사단의 대장. 에지오에게 처단되었다.",
        body: "## 개요\n[[templars|템플 기사단]] 병사들을 이끌고 [[masyaf|마샤프]] 요새를 점령한 대장이다. 일꾼들을 시켜 요새 아래의 거대한 문을 부수게 했고, 마샤프 열쇠들의 위치가 적힌 [[niccolo-polo|니콜로 폴로]]의 일지를 늘 가지고 다녔다.\n\n## 최후\n1511년 3월 마샤프에 온 [[ezio|에지오]]를 교수대에 세우지만 놓친다. 일지를 지키려 마차로 달아나다 추격 끝에 에지오를 절벽 아래로 떨어뜨리지만, 살아 돌아온 에지오에게 마을의 탑 꼭대기에서 처단된다. 죽기 전 템플 기사단이 이미 마샤프 열쇠 하나를 찾았으며, 자신들이 원하는 것은 대신전으로 가는 방향뿐이라고 말한다.",
        sources: [...at(ACR_P2, [597, 960]), ...at(ACR_P2, [960, 1317]), ...at(ACR_P2, [1317, 2111])]
      },
      {
        id: "yusuf-tazim", title: "유수프 타짐", category: "인물",
        aliases: ["유수프"],
        summary: "콘스탄티노플 암살단을 이끄는 암살자.",
        body: "## 개요\n[[constantinople|콘스탄티노플]] [[assassins|암살단]]의 우두머리로, 스스로를 '유수프 타짐 다 이스탄불'이라 부른다. 이탈리아어 이름을 외우기 어려워한다.\n\n## 에지오와의 만남\n1511년 5월 콘스탄티노플에 도착한 [[ezio|에지오]]를 '마스터이자 멘토'라 부르며 맞이하고, 갈라타 지구와 암살단 본거지를 안내한다. [[templars|템플 기사단]]이 비잔티움 제국의 부활을 꿈꾸며 세력을 키우고 있다고 알려 주고, 에지오에게 갈고리 암살검과 그 사용법을 가르친다.\n\n## 은신처 싸움\n1511년 갈라타와 그랜드 바자 은신처가 동시에 공격받자 에지오에게 갈라타를 맡기고 바자로 간다. 바자 은신처를 지키지 못했지만 늘어난 군세로 에지오와 함께 되찾는다. 중국인에게서 배운 폭탄 제조를 새 취미로 삼고 있으며, 에지오에게 '누가 멘토인지 궁금해진다'고 농담한다.\n\n## 폭탄과 니콜로 폴로\n에지오에게 폭탄 만드는 법을 가르치고, [[niccolo-polo|니콜로 폴로]]의 일지를 보고 마르코 폴로의 아버지냐고 묻는다. 옛 폴로 교역소를 찾으려는 에지오에게 바자의 [[piri-reis|피리 레이스]]를 소개한다.\n\n## 죽음\n1512년 4월 [[ahmet|아메드]]가 [[sofia-sartor|소피아]]를 노리던 때, 소피아의 책방에서 칼에 꽂힌 채 숨진 모습으로 에지오에게 발견된다. 에지오는 그에게 안식을 얻었다며 편히 잠들라고 하고, 그를 죽인 자를 치러 암살자들을 이끈다. 이후 에지오는 그가 아끼던 암살자에게 그의 자리를 잇게 한다.",
        sources: [...at(ACR_P4, [226, 553]), ...at(ACR_P4, [553, 1175]), ...at(ACR_P5, [8, 1294]), ...at(ACR_P7, [1058, 1340]), ...at(ACR_P18, [244, 1000])]
      },
      {
        id: "constantinople", title: "콘스탄티노플", category: "장소",
        aliases: ["콘스탄티노폴리스", "이스탄불"],
        summary: "유럽과 아시아가 만나는 오스만 제국의 도시.",
        body: "## 개요\n유럽과 아시아가 만나는 도시로, 1511년에는 오스만 제국의 땅이다. 한 학생은 이곳을 모든 종족과 신념이 모이는 곳이라 하고, [[yusuf-tazim|유수프]]는 세계의 교차점이며 많은 이들이 다스렸지만 완전히 정복된 적은 없다고 한다. 현지에서는 '이스탄불'이라고도 부른다.\n\n## 갈라타\n수 세기 동안 유럽과 아시아 고아들의 집이었던 지구로, 다양한 사람들이 모여 사는 덕분에 [[assassins|암살단]]이 본거지로 삼고 있다.\n\n## 니콜로 폴로의 열쇠\n[[ezio|에지오]]에 따르면 300년 전 [[niccolo-polo|니콜로 폴로]]가 [[masyaf|마시아프]] 도서관의 열쇠 다섯 개를 이곳에 숨겼다.\n\n## 템플 기사단\n비잔티움 제국의 마지막 황제를 따르던 자들의 남은 핏줄로 이루어진 [[templars|템플 기사단]]이 세력을 키우고 있다. 비잔티움 제국 시절 암살자들은 발견되는 즉시 처형되었다.\n\n## 암살단 은신처\n암살단은 갈라타와 그랜드 바자 등 도시 곳곳에 은신처를 두고 있으며, 템플 기사단에게 빼앗기면 지휘관을 처치하고 탑에 신호탄을 밝혀 되찾는다. 1511년 [[bayezid|술탄 베야지트]]는 도시 북서쪽 멀리서 아들 [[selim|셀림]]과 전쟁 중이었고, 지진이 일어난 뒤로 몇 년째 도시를 떠나 있었다.\n\n## 예레바탄 저수지\n니콜로 폴로의 옛 교역소 아래 통로는 예레바탄 저수지로 이어진다. 1511년 템플 기사단 병사들은 열세 달째 이곳을 뒤지고 있었고, 에지오는 이곳에서 마샤프 열쇠 하나를 찾았다. 유수프에 따르면 암살단은 바자의 도둑들, 무기고 근처의 용병들, 콘스탄틴 구역의 로마니들을 아군으로 모으고 있으며, 도시 아래에 터널 네트워크를 두고 있다.\n\n## 오스만 왕실\n1511년 술탄 베야지트는 아들 [[ahmet|아메드]]를 다음 술탄으로 지목했지만, 술탄의 정예 부대 예니체리는 그의 다른 아들 셀림을 지지한다. 셀림의 아들 [[suleiman|쉴레이만]]은 열일곱 살로 케페의 수장이다. [[topkapi|톱카프 궁전]] 아래에서는 템플 기사단이 마샤프 열쇠 하나를 찾았다.",
        sources: [...at(ACR_P4, [12, 63]), ...at(ACR_P4, [64, 553]), ...at(ACR_P4, [553, 1175]), ...at(ACR_P5, [760, 1294]), ...at(ACR_P8, [150, 1365]), ...at(ACR_P10, [123, 1409])]
      },
      {
        id: "vali", title: "발리", category: "인물",
        aliases: [],
        summary: "한때 암살자였던 남자. 1511년 콘스탄티노플에서 암살자들이 사라지는 일과 관련되어 있다.",
        body: "## 개요\n견습 암살자에 따르면 한때 암살자였다. 1511년 [[constantinople|콘스탄티노플]]에서 많은 암살자가 사라지자, 견습생은 그 이유를 안다며 에지오를 서쪽 공원으로 불렀다.\n\n## 감시병\n[[ezio|에지오]]에게 쫓기자 '오직 바보만이 싸우지 않는다'며 맞서다 달아난다. 견습생은 그가 잡히거나 죽을 때까지 이 도시에서 누구도 안전하지 않을 거라고 한다.\n\n## 최후\n1511년 견습 암살자에 따르면 은신처에서 암살자 둘을 납치하고 [[assassins|암살단]]의 자산을 [[templars|템플 기사단]]에게 넘기라고 요구했다. 이는 암살자들을 본부에서 끌어내려는 계략이었다. 본부에 나타났다가 달아나던 중 에지오의 견습생에게 처치된다. 그는 투르크가 왈라키아로 진군했을 때 암살단이 아무것도 하지 않아 더는 신조를 믿을 수 없었다고 말했다.",
        sources: [...at(ACR_P7, [601, 1058]), ...at(ACR_P9, [1426, 1950])]
      },
      {
        id: "piri-reis", title: "피리 레이스", category: "인물",
        aliases: [],
        summary: "콘스탄티노플 바자의 지도 제작자이자 폭탄 전문가. 암살단을 돕는다.",
        body: "## 개요\n해군 항해사였으며, 1511년에는 지도 제작을 위해 잠시 바자에 나와 있다. 군 생활 동안 포격과 폭발물을 배웠고 [[assassins|암살단]]을 돕고 있으며, 살상용, 전술용, 교란용, 그리고 특별한 폭탄을 다룬다.\n\n## 에지오와의 만남\n[[yusuf-tazim|유수프]]가 보낸 [[ezio|에지오]]를 유수프가 떠들던 [[florence|피렌체]] 사람이라며 알아보고, [[niccolo-polo|니콜로 폴로]]의 옛 교역소가 [[hagia-sophia|아야소피아]] 서쪽에 있다고 알려 준다.\n\n## 출항\n1511년 항구를 빠져나가려는 에지오를 배에서 맞으며 그다지 영리한 접근 방법은 아니라고 했다.",
        sources: [...at(ACR_P7, [1290, 1465]), ...at(ACR_P15, [1762, 2276])]
      },
      {
        id: "niccolo-polo", title: "니콜로 폴로", category: "인물",
        aliases: [],
        summary: "마르코 폴로의 아버지. 알타이어의 도서관 열쇠 다섯 개를 콘스탄티노플에 숨겼다.",
        body: "## 개요\n[[yusuf-tazim|유수프]]에 따르면 마르코 폴로의 아버지다. [[ezio|에지오]]에 따르면 1511년으로부터 300년 전, [[masyaf|마시아프]]의 [[altair|알타이어]] 도서관에 들어가는 열쇠 다섯 개를 [[constantinople|콘스탄티노플]]에 숨겼다.\n\n## 일지\n그의 일지 '비밀 십자군'에는 열쇠 다섯 개가 언급되어 있다. 1511년 마시아프를 점령한 [[leandros|레안드로스]]가 늘 가지고 다녔으며, 에지오가 그를 처단하고 손에 넣었다. 콘스탄티노플에는 그의 옛 교역소가 [[hagia-sophia|아야소피아]] 서쪽에 남아 있다.\n\n## 저수지의 열쇠와 지도\n1511년 에지오는 그의 옛 교역소 아래 예레바탄 저수지에서 그가 숨긴 마샤프 열쇠 하나와 지도를 찾았다. 에지오에 따르면 그는 책들을 도시 곳곳에 숨겼고, 지도가 그 위치를 알려 준다.\n\n## 알타이어의 열쇠\n레벨레이션의 다섯 번째 마샤프 열쇠 기억에서, 1257년 마샤프에서 알타이어에게 [[codex|코덱스]]를 받는다. 콘스탄티노폴리스로 돌아가 길드를 세운 뒤 [[venice|베네치아]]로 돌아갈 계획이었고, 아들 마르코는 아직 어렸다. 몽골군이 쳐들어온 날 알타이어에게서 각각 하나의 메시지가 담긴 열쇠들을 받아 잘 지키고 필요하면 숨겨 달라는 부탁을 받는다.",
        sources: [...at(ACR_P2, [1317, 2111]), ...at(ACR_P4, [12, 63]), ...at(ACR_P7, [1270, 1340]), ...at(ACR_P8, [150, 1300]), ...at(ACR_P17, [1900, 2182])]
      },
      {
        id: "sofia-sartor", title: "소피아 사르토", category: "인물",
        aliases: ["소피아"],
        summary: "콘스탄티노플에서 책방을 하는 베네치아 출신 여인. 니콜로 폴로의 지도를 해독해 에지오를 돕는다.",
        body: "## 개요\n어릴 때 부모와 함께 [[constantinople|콘스탄티노플]]에 살다가 [[venice|베네치아]]와 오스만의 전쟁으로 떠났지만, 다시 돌아와 [[niccolo-polo|니콜로 폴로]]의 옛 교역소 자리에서 책방을 한다. 1511년 로도스 섬에서 [[ezio|에지오]]와 같은 배를 타고 왔다.\n\n## 니콜로 폴로의 지도\n가게 안의 숨겨진 통로로 내려갔다 돌아온 에지오가 지도를 보여 주자, 여백의 문양과 천 년 넘게 보기 어려웠던 희귀한 책들의 제목에 관심을 보인다. 에지오의 부탁으로 지도를 해독해 책을 찾는 일을 돕기로 하고, 일이 끝나면 책을 빌려 달라고 한다.\n\n## 세상의 네 번째 부분\n부두에서 [[duccio|두치오]]에게 시달리다 에지오의 도움을 받는다. 에지오가 찾아다 준 소포는 마르틴 발트제뮐러의 지도 인쇄본으로, 아메리고 베스푸치가 기록한 새 땅이 그려져 있다. 약속대로 지도를 해독해 첫 번째 책의 위치를 알려 주고, 세상이 잃어버린 지식인 책들의 사본을 만들고 싶다고 한다.\n\n## 작은 심부름\n아드리아노플의 새 인쇄소에 동행해 달라고 부탁하고, 마지막 암호를 푸는 대가로 흰 튤립을 부탁한다. 에지오는 콘스탄티노플을 떠나며 [[yusuf-tazim|유수프]]에게 그녀를 보살펴 달라고 부탁한다.\n\n## 에지오의 고백\n1512년 에지오는 [[claudia|클라우디아]]에게 보내는 편지에서 [[cristina|크리스티나]]가 죽은 뒤 메말랐던 마음에 소피아에 대한 사랑이 돌아왔다고 고백한다. [[ahmet|아메드]]는 [[masyaf|마샤프]] 열쇠에 대해 더 잘 아는 사람으로 소피아를 지목한다.\n\n## 인질\n1512년 4월 아메드에게 붙잡혀 갈라타 탑에서 마샤프 열쇠와 맞바뀌는 인질이 된다. 에지오에게 구출된 뒤 함께 마차를 몰아 아메드를 쫓고, [[selim|셀림]]이 아메드를 처단한 뒤 에지오에게 옳은 일을 했다고 말한다.\n\n## 마샤프\n1512년 5월 에지오와 함께 다섯 열쇠를 가지고 마샤프에 오른다. 에지오에게 [[assassins|암살단]]의 신조와 암살자로 살아온 삶에 대해 묻고, 도서관에 들어가는 그에게 꼭 살아서 나오라고 한다.\n\n## 갈라타 은신처의 도서관\n어쌔신 크리드: 레벨레이션에서 에지오가 니콜로 폴로가 숨긴 책들을 모두 모으면 볼 수 있는 장면이다. 소피아는 배달할 것이 있어 갈라타에 왔다가 자신을 지나쳐 걸어가는 에지오를 불러 세운다. 에지오는 이곳이 일종의 학교라며 소피아를 데려가, 희귀한 책들을 모아 둔 도서관을 보여 준다. 소피아는 책들이 아름답고 다양하다며 감탄하고, 이 사람들이 학생이냐는 물음에 에지오는 비슷하다고 답한다. 소피아가 문학 선생이 필요하면 자신을 알려 달라고 하자, 에지오는 그들이 무언가 읽을 시간이 난다면 꼭 그렇게 하겠다고 한다. 소피아는 책들 가운데 초서를 보고 멋지다고 한다.\n\n## 에지오의 편지\n에지오는 클라우디아에게 보낸 편지에서 열정과 활력이 넘치는 소피아와 함께 일하는 게 행복하지만 아직 자신이 여기 머무는 이유와 진짜 소명은 말하지 않았다고 썼고, 이후에는 사랑하는 소피아의 기억을 가슴에 묻은 채 [[cappadocia|카파도키아]]로 간다고 썼다. 1512년 마지막 편지에서는 소피아가 이제 숙련된 모험가이자 먼 여행의 좋은 동반자라고 썼다. 소피아는 알리기에리 단테의 작품을 읽고 있다고 했다.",
        sources: [...at(ACR_P8, [45, 150]), ...at(ACR_P8, [1211, 1300]), ...at(ACR_P11, [63, 564]), ...at(ACR_P15, [1762, 2100]), ...at(ACR_P17, [12, 1900]), ...at(ACR_P18, [708, 1650]), ...at(ACR_P20, [84, 494]), ...at(ACR_P25, [160, 237]), ...at(ACR_P12, [12, 63]), ...at(ACR_P17, [12, 76]), ...at(ACR_P20, [11, 84]), ...at(ACR_P14, [1475, 1995])]
      },
      {
        id: "suleiman", title: "쉴레이만", category: "인물",
        aliases: ["쉴레이만 왕자"],
        summary: "오스만 술탄 베야지트의 손자이자 셀림의 아들. 1511년 열일곱 살로 케페의 수장이다.",
        body: "## 개요\n술탄의 손자이자 케페의 수장으로, 1511년 열일곱 살이다. 아버지는 [[selim|셀림]]이고 삼촌은 [[ahmet|아메드]] 왕자다. 자신을 학생이라고 소개한다.\n\n## 에지오와의 만남\n1511년 5월 [[constantinople|콘스탄티노플]]로 가는 배에서 [[ezio|에지오]]와 이야기를 나누며, 콘스탄티노플의 몰락이 아니라 점령이라고 고쳐 말한다. 순례에서 돌아와 [[topkapi|톱카프 궁전]]에서 연 연회에서 비잔티움 [[templars|템플 기사단]]의 습격을 받고, 악사로 변장한 에지오에게 구출된다.\n\n## 예니체리와 비잔티움\n[[janissaries|예니체리]]가 다음 술탄으로 정해진 아메드에게 불만을 품고 자신의 아버지 셀림을 지지한다고 설명한다. 습격을 막지 못한 [[tarik-barleti|타릭 바레티]]의 조사를 직접 맡고, 에지오에게 비잔티움을 찾는 일을 도와 달라고 한다.\n\n## 타릭 처단 명령\n삼촌 아메드와 체스를 두며 할아버지가 그를 다음 술탄으로 선택했으니 그 말이 곧 법이라고 한다. 타릭이 [[manuel-palaiologos|마누엘 팔라이올로고스]]에게 총을 팔았다는 에지오의 말에, 할아버지에 대한 노골적인 반역은 죽음이라며 정보를 얻은 뒤 그를 죽이라고 한다.\n\n## 타릭의 진실\n에지오에게서 타릭이 배신자가 아니었다는 말을 듣고 너무 빠른 결단을 내렸다며 자책한다. 아메드가 타릭 살해의 배후로 몰릴 것을 걱정하며 찾아오자, 에지오를 유럽인 조언자 '마르첼로'로 소개한다. 에지오에게 [[cappadocia|카파도키아]]로 가는 배편을 마련해 준다.\n\n## 삼촌의 정체\n1512년 4월 아메드를 미행해 그가 템플 기사단임을 알게 된다. 세상은 여러 색과 문양으로 이루어진 융단이며 지도자는 그것을 축복해야 한다고 하고, 에지오에게 가능하다면 삼촌을 살려 달라고 부탁한다.",
        sources: [...at(ACR_P4, [96, 200]), ...at(ACR_P10, [123, 1167]), ...at(ACR_P10, [1167, 1409]), ...at(ACR_P14, [112, 595]), ...at(ACR_P15, [1407, 1762]), ...at(ACR_P18, [470, 708])]
      },
      {
        id: "ahmet", title: "아메드", category: "인물",
        aliases: ["아메드 왕자"],
        summary: "오스만 술탄 베야지트의 총애를 받는 아들. 다음 술탄으로 지목되었다.",
        body: "## 개요\n술탄의 총애를 받는 아들로, [[suleiman|쉴레이만]]의 삼촌이다. 술탄이 형이 아니라 자신을 다음 술탄으로 지목했다고 말한다.\n\n## 타릭과의 갈등\n1511년 [[topkapi|톱카프 궁전]] 습격 뒤 [[janissaries|예니체리]] 대장 [[tarik-barleti|타릭 바레티]]의 무능함이 반역에 가깝다고 꾸짖고, 이 공격이 자신을 무능해 보이게 하려는 것이 아니냐고 의심한다. 타릭은 그가 신앙 없는 자들과 형제애를 운운하는 약한 사람이라 술탄의 그릇이 아니라고 답한다.\n\n## 템플 기사단\n1512년 [[cappadocia|카파도키아]]에서 [[manuel-palaiologos|마누엘]]이 죽은 뒤 [[ezio|에지오]] 앞에 나타나 자신이 템플 기사단임을 드러낸다. 아버지와 아들, 형제들이 의미 없이 피를 흘리는 것에 지쳤으며 인류가 하나의 정신처럼 생각하고 행동해야 진정한 평화가 온다고 한다. 대신전의 비밀이 그것을 가르쳤고 [[altair|알타이어]]가 자신들을 그곳으로 이끌 것이라며, [[masyaf|마샤프]]의 열쇠를 얻으려고 [[sofia-sartor|소피아]]를 노린다.\n\n## 최후\n1512년 4월 소피아를 인질로 잡고 갈라타 탑에서 마샤프 열쇠와 맞바꾼다. 쉴레이만을 비잔티움에게 납치되게 해 자신이 구해 영웅이 되려 했다고 인정한다. 열쇠를 들고 달아나다 에지오와 소피아에게 따라잡히고, 술탄이 된 형제 [[selim|셀림]]에게 절벽 아래로 내던져진다.",
        sources: [...at(ACR_P10, [790, 830]), ...at(ACR_P10, [1167, 1409]), ...at(ACR_P17, [1615, 1900]), ...at(ACR_P18, [470, 1650])]
      },
      {
        id: "tarik-barleti", title: "타릭 바레티", category: "인물",
        aliases: ["타릭"],
        summary: "오스만 술탄의 정예 부대 예니체리의 대장.",
        body: "## 개요\n술탄의 정예 부대 예니체리의 대장이다. [[suleiman|쉴레이만]]에 따르면 강하고 명예롭지만 야망이 있으며, 쉴레이만의 아버지 [[selim|셀림]]에게 충성한다.\n\n## 톱카프 궁전 습격\n1511년 비잔티움 [[templars|템플 기사단]]이 [[topkapi|톱카프 궁전]]의 연회를 습격했을 때 자리를 비웠다. [[ahmet|아메드]]에게 무능함을 꾸짖고 반역을 의심받자, 아메드는 술탄의 그릇이 아니라고 맞선다. [[ezio|에지오]]는 그가 궁전을 지키지 못한 점에 주목한다.\n\n## 바자와 무기고\n1511년 바자에서 셀림이 곧 돌아오기를 기도하고, 제국이 병들었으며 [[bayezid|베야지트]]는 늙었다고 한다. [[janissaries|예니체리]]를 이끌고 무기고 문에서 [[manuel-palaiologos|마누엘]]을 만나, 그가 물건에 만족하면 화물을 원하는 곳으로 운반해 주겠다고 한다.\n\n## 최후\n1511년 예니체리로 변장한 에지오에게 병영에서 처단된다. 죽기 전, 반역이 아니라 비잔티움 템플 기사단을 [[cappadocia|카파도키아]]에서 매복해 치려 했다고 밝히며 그곳을 찾을 증거를 넘기고, 고향을 지켜 달라고 부탁한다.",
        sources: [...at(ACR_P10, [1015, 1040]), ...at(ACR_P10, [1167, 1409]), ...at(ACR_P12, [110, 900]), ...at(ACR_P14, [595, 1309])]
      },
      {
        id: "abbas", title: "압바스", category: "인물",
        aliases: [],
        summary: "마시아프의 암살자. 알 무알림이 죽은 뒤 알타이어와 맞섰다.",
        body: "## 개요\n[[masyaf|마시아프]] [[assassins|암살단]]의 암살자로, [[altair|알타이어]]와 함께 자랐다. 알타이어에 따르면 누구보다 [[al-mualim|알 무알림]]을 사랑하지 않았고 자신의 불행과 아버지의 자살까지 그의 탓으로 돌렸지만, 압바스는 아버지가 영웅이었다고 한다.\n\n## 1189년\n어쌔신 크리드: 레벨레이션의 첫 마샤프 열쇠 기억에서 십자군이 마시아프를 공격하자 알타이어에게 배신당했다고 알리는 암살자로 나온다. 대본상 이 암살자가 압바스지만, 한국어 자막에서는 이름이 불리지 않는다.\n\n## 멘토의 경야\n1191년 알타이어가 알 무알림을 쓰러뜨린 뒤 그를 의심하고, 알 무알림의 시신을 화장하려는 알타이어를 사람의 몸을 태우는 것은 금기라며 막는다. 알타이어가 평생 신조를 조롱해 왔다고 비난하고, 선악과를 쥘 자격이 없다며 직접 손을 대지만 그 힘에 휘말려 용서를 빈다.\n\n## 1228년의 압바스\n세 번째 마샤프 열쇠 기억에 따르면, 1228년에는 마샤프의 암살자들이 오직 그의 명령을 따른다. [[templars|템플 기사단]]이 키프로스의 보관소를 탈환할 때 지원군을 보내지 않았고, 알타이어의 막내아들 세프를 처형했다. 알타이어에 따르면 30년 전 선악과를 훔치려 했으며, [[malik|말릭]]도 그가 죽였다. 알타이어에게 선악과를 요구하다 그가 조종당하고 있다며 죽이라고 명령하고, 달아나는 알타이어에게 선악과를 손에 넣고 가족의 불명예를 갚겠다고 외친다.\n\n## 최후\n세 번째·네 번째 마샤프 열쇠 기억에 따르면, 1247년 82세의 알타이어가 마샤프로 돌아오자 암살자들이 그를 따르지 않는다. 알타이어는 압바스의 아버지가 자신이 열 살 때 찾아와 가족을 배신한 것을 용서해 달라고 한 뒤 스스로 목을 그었다고 밝힌다. 압바스는 다음 생에서 아버지를 만나 진실을 알게 될 것이며 그때 알타이어와 빚을 청산하겠다고 말하고 숨을 거둔다.\n\n## 앱스테르고의 평가 (어쌔신 크리드 IV)\n템플 기사단이 운영하는 [[abstergo|앱스테르고]]가 만든 기록이다. 2012년 12월 26일 앱스테르고의 시장 분석에서 연구원들은 압바스의 주장이 알타이어보다 더 설득력 있었다며 압바스의 후손을 찾아 달라고 요청했다.",
        sources: [...at(ACR_P11, [1590, 1976]), ...at(ACR_P13, [1214, 1841]), ...at(ACR_P15, [754, 1407]), ...at(AC4_P28, [375, 408])]
      },
      {
        id: "manuel-palaiologos", title: "마누엘 팔라이올로고스", category: "인물",
        aliases: ["마누엘"],
        summary: "콘스탄티노플에서 예니체리 대장 타릭과 무기를 거래한 노인. 팔라이올로고스 혈통의 회복을 노린다.",
        body: "## 개요\n[[constantinople|콘스탄티노플]]에서 20년을 하찮은 취급을 받으며 살았다고 말하는 노인이다. 함께 있던 남자는 팔라이올로고스의 혈통이 회복되면 누가 그 자리에 올려 주었는지 잊지 말라고 한다.\n\n## 무기 거래\n1511년 [[janissaries|예니체리]] 대장 [[tarik-barleti|타릭]]과 무기고 문에서 만나, 직접 물건을 보고 품질을 확인하기 전에는 돈을 내주지 않겠다고 한다. 무기고에서 물건에 만족하자 배로 옮기게 하고, 이번 주 안에 타릭에게 지도를 그려 주겠다고 약속한다. '냉소적이지 않은 믿음은 빈 허울일 뿐', '대 로마 제국은 하루아침에 이루어지지 않았다'는 말을 한다.\n\n## 비잔티움 황제의 조카\n[[ezio|에지오]]에 따르면 몰락한 비잔티움 황제의 조카이며, 에지오는 그가 [[templars|템플 기사단]]의 리더일 것이라고 의심한다. [[suleiman|쉴레이만]]은 비잔티움의 마지막 황제가 콘스탄티누스 팔라이올로고스였다며 그 계승자가 군대를 무장시키는 것을 걱정한다. 타릭에게서 산 총은 그의 군대가 주둔한 [[cappadocia|카파도키아]]로 보내졌다.\n\n## 최후\n1512년 3월 카파도키아의 지하 도시에서 군대를 훈련시키다, 에지오가 터뜨린 화약으로 도시가 혼란에 빠지자 비잔티움인이 이 땅의 주인이라고 외친다. 에지오에게 쓰러지며 자신이 콘스탄틴의 계승자가 될 것이었다며, 오스만이든 비잔티움이든 모든 템플 기사단은 하나라고 말한다. 그 뒤 [[ahmet|아메드]]는 그를 팔라이올로고스의 마지막 후예라 부르며 [[masyaf|마샤프]] 원정을 맡길 사람이 아니었다고 한다.",
        sources: [...at(ACR_P12, [700, 843]), ...at(ACR_P12, [843, 900]), ...at(ACR_P12, [1173, 1608]), ...at(ACR_P14, [14, 1000]), ...at(ACR_P17, [1382, 1900])]
      },
      {
        id: "darim", title: "다림", category: "인물",
        aliases: [],
        summary: "알타이어와 마리아의 큰아들.",
        body: "## 개요\n[[altair|알타이어]]의 큰아들이다. 동생 세프가 [[abbas|압바스]]의 명령으로 처형되었다.\n\n## 1228년 마샤프\n어쌔신 크리드: 레벨레이션의 세 번째 [[masyaf|마샤프]] 열쇠 기억에서, 아버지가 4일 전에 보낸 편지를 받고 마샤프로 달려온다. 어머니 [[maria|마리아]]가 죽었다는 말을 듣고, 압바스가 동생을 죽였다는 아버지의 말에 언젠가 그 대가를 치르게 하겠다고 한다. 아버지와 함께 압바스의 암살자들을 피해 마샤프를 빠져나간다.\n\n## 잃어버린 유산\n1257년 아버지의 책들을 일부는 폴로에게 보내고 나머지는 알렉산드리아로 가져가기로 한다. 마샤프 도서관이 도서관이 아니라 피난처임을 깨닫고, 가족과 함께 잘 살라는 아버지의 말을 듣고 떠난다.\n\n## 몽골군의 습격\n알타이어가 [[niccolo-polo|니콜로 폴로]]에게 [[codex|코덱스]]를 건넬 때, 몽골군 선봉대가 침입해 마을이 습격받고 있다고 알렸다.",
        sources: [...at(ACR_P13, [1214, 1841]), ...at(ACR_P20, [494, 560]), ...at(ACR_P17, [1900, 2182])]
      },
      {
        id: "dilara", title: "딜라라", category: "인물",
        aliases: [],
        summary: "오스만 스파이. 카파도키아에서 에지오와 함께 비잔티움 템플 기사단을 쳤다.",
        body: "## 개요\n[[tarik-barleti|타릭]]이 [[cappadocia|카파도키아]]에 보낸 오스만 스파이들 가운데 한 명이다. 동료들이 비잔티움에게 붙잡히자 노예 옷을 입고 탈출했다.\n\n## 카파도키아\n1512년 3월 매춘부로 위장했다가 붙잡혀 [[shahkulu|샤쿨루]]가 맡은 감옥에 갇히지만, [[ezio|에지오]]에게 구출된다. 동료들을 고문한 샤쿨루를 죽이겠다고 나서고, 에지오가 그를 처치한 뒤 동료 야노스를 구한다. 자신들이 비잔티움에 넘긴 총은 대부분 고장 난 것이었지만 화약은 진짜였다고 알려 준다.",
        sources: [...at(ACR_P17, [76, 516]), ...at(ACR_P17, [516, 1105])]
      },
      {
        id: "shahkulu", title: "샤쿨루", category: "인물",
        aliases: [],
        summary: "비잔티움 템플 기사단에 가담한 투르크 변절자. 카파도키아에서 에지오에게 처단되었다.",
        body: "## 개요\n[[dilara|딜라라]]는 그를 투르크 변절자라 부른다. [[manuel-palaiologos|마누엘]]에 따르면 술탄이 그의 사람들에게 굴욕을 주었다. 1511년 무기고에서 마누엘에게 팔라이올로고스 혈통이 회복되면 누가 그 자리에 올려 주었는지 잊지 말라고 했던 사람도 대본상 그다.\n\n## 카파도키아\n1512년 [[cappadocia|카파도키아]]에서 감옥을 맡아 오스만 포로들을 고문했고, 마누엘에게 병사들이 총을 다루는 훈련에 몇 주면 된다고 보고한다. 총탄이 뚫지 못할 만큼 두꺼운 갑옷을 입었지만 [[ezio|에지오]]에게 처단된다.",
        sources: at(ACR_P17, [516, 1105])
      },
      {
        id: "selim", title: "셀림", category: "인물",
        aliases: [],
        summary: "술탄 베야지트의 아들이자 쉴레이만의 아버지. 1512년 술탄이 되어 형제 아메드를 처단했다.",
        body: "## 개요\n[[bayezid|술탄 베야지트]]의 아들로, [[ahmet|아메드]]의 형제이자 [[suleiman|쉴레이만]]의 아버지다. [[janissaries|예니체리]]의 지지를 받았으며, 예니체리들은 그를 비잔티움, 맘루크, 사파위의 위협에 맞설 용기가 있는 전사라고 불렀다.\n\n## 아버지와의 전쟁\n1511년 [[constantinople|콘스탄티노플]]을 떠나 도시 북서쪽에서 아버지 베야지트와 전쟁을 벌이고 있었다. 예니체리 대장 [[tarik-barleti|타릭]]은 그가 도시로 돌아오기를 기도했다.\n\n## 술탄\n1512년 4월 군대를 이끌고 나타나, 자신이 술탄이 되었다며 아버지가 결정했다고 선언한다. 살려 달라는 아메드를 절벽 아래로 내던지고, 아들 쉴레이만의 지지가 없었다면 보자마자 죽였을 것이라며 [[ezio|에지오]]에게 이곳을 떠나 다시는 돌아오지 말라고 한다.",
        sources: [...at(ACR_P14, [595, 1309]), ...at(ACR_P18, [1450, 1650])]
      },
      {
        id: "hagia-sophia", title: "아야소피아", category: "장소",
        aliases: ["하기아 소피아"],
        summary: "콘스탄티노플의 대성당. 지하에 이샤크 파샤의 갑옷이 숨겨진 암살자 무덤이 있다.",
        body: "## 개요\n[[constantinople|콘스탄티노플]]의 대성당이다. [[niccolo-polo|니콜로 폴로]]의 옛 교역소는 그 서쪽에 있고, [[sofia-sartor|소피아]]는 에지오에게 그 동쪽 공원에서 만나자고 했다.\n\n## 하기아 소피아의 비밀\n어쌔신 크리드: 레벨레이션에서 [[ezio|에지오]]는 콘스탄티노플 곳곳에 흩어진 열 장의 잃어버린 회고록 페이지를 모아 숨겨진 장소를 찾는다. 그 장소는 아야소피아로, 에지오는 성당 안의 높은 곳을 오르고 지하로 내려가 암살자 무덤을 열고 이샤크 파샤의 갑옷을 얻는다. 화면 설명에 따르면 이샤크 파샤는 후기 오스만의 고관이자 시파히 기병대이면서 동시에 암살자였고, 그의 갑옷은 강한 금속으로 덧대어져 대부분의 총알이나 투사체를 막아낼 정도로 단단하다.",
        sources: at(ACR_P22, [6, 514])
      },
      {
        id: "juno", title: "주노", category: "인물",
        aliases: ["유니"],
        summary: "먼저 온 자들 가운데 한 명. 클레이 카츠마렉 앞에 나타나 데스몬드 마일즈를 도우라고 했다.",
        body: "## 개요\n먼저 온 자들 가운데 한 명이다. 어쌔신 크리드 II에서 [[minerva|미네르바]]는 다른 이들도 주노와 유니, [[jupiter|주피터]]와 티니아로 불렸다고 말한다.\n\n## 구원의 시험\n어쌔신 크리드: 레벨레이션의 시간의 결합에서 [[desmond|데스몬드]]에게 메시지를 남긴 먼저 온 자에 따르면, 피난처들에서 모은 구원 방법들을 정리하고 시험하는 것은 그와 미네르바, 주노의 숙명이었다.\n\n## 클레이 카츠마렉\n레벨레이션의 '잃어버린 기록'에서 [[animus|애니머스]] 속의 [[subject-16|클레이 카츠마렉]] 앞에 나타나 '한때 주노라고 불렸던' 자신이 길을 보여 주겠다며 에덴의 일을 기억하라고 한다. 클레이에게 데스몬드 마일즈를 도우라고 하고, 그가 거절하자 이 메시지는 수천 년 동안 주인을 기다려 왔으며 곧 약속이 이루어질 것이라고 한다.\n\n## 여정의 끝\n'잃어버린 기록'의 마지막 기억에서 클레이 카츠마렉이 데스몬드 마일즈를 돕겠다고 하자, 그들이 우리가 고통받은 만큼 고통받아야 한다고 말한다.\n\n## 콜로세움 아래의 목소리\n어쌔신 크리드: 브라더후드의 마지막에 [[colosseum|콜로세움]] 아래 신전에서 [[desmond|데스몬드]]에게만 들리던 여인의 목소리는 그의 몸을 움직이지 못하게 하고 숨겨진 칼로 [[lucy-stillman|루시]]를 찌르게 했다. 레벨레이션에서 애니머스 섬에 깨어난 데스몬드는 루시의 죽음을 듣고 '내가 그런 게 아니야. 그 목소리! 주노! 그녀가 날 조종했어!'라고 외친다.\n\n## 열쇠 (어쌔신 크리드 III)\n2012년 10월 31일 [[grand-temple|사원]]의 빛으로 된 문 앞에 선 데스몬드에게 '열쇠... 열쇠를 찾아야 한다...'라고 말한다. 애니머스에서 깨어난 데스몬드는 주노가 열쇠의 위치를 알려 주려고 혼입효과를 일으킨 것 같다며, 그녀가 자신에게 말을 한다고 한다.\n\n## 일행 앞에 나타나다 (어쌔신 크리드 III)\n[[shaun-hastings|션]]이 2012년 10월 31일 일행에게 보낸 메일에 따르면 최근 주노가 종종 나타나 공중에 떠다니며 데스몬드를 잘 지켜라, 열쇠를 찾아라 등을 말하고 사라졌다. 션은 처음엔 녹화된 홀로그래픽인 줄 알았지만, [[william-m|윌리엄]]이 어떤 단어로 부르자 주노가 고개를 돌려 그를 노려보았다고 한다. 션은 그것이 과거에서 접촉해 오는 것인지, 의식의 일부가 남아 있는 것인지, 사악한 정령처럼 사과 안에 있는 것인지 모르겠다고 했다.\n\n## 라둔하게둔의 넥서스 (어쌔신 크리드 III)\n1769년 [[ratonhnhaketon|라둔하게둔]]이 [[clan-mother|원로]]에게서 받은 구슬을 쥐자 나타나 '어서 와라, 수호자여'라고 했다. 이곳은 넥서스라고 알려진 장소로 모든 가능성을 가늠해 올바른 길을 택하게 한다고 했다. 그가 도착하기를 수 세기 동안 기다렸다며, 그가 '그'에게 마지막 조각을 가져다줄 자이고 그러면 그가 문을 열 것이라고 했다. 비밀리에 힘을 키워 이 땅을 정복하려는 무리가 성공하면 성소가 파괴될 것이라며, 우리의 일을 방해하려는 자들로부터 성소를 보호하라고 했다. 라둔하게둔에게 그를 가르칠 사람을 찾게 될 것이라며 한 문양을 보여 주었다.\n\n## 11월의 이메일 (어쌔신 크리드 III)\n[[shaun-hastings|션]]은 2012년 11월 14일 데스몬드에게 주노가 데스몬드에게 다시 광명을 찾아 주려는 것 같다며 그녀와 싸우지 말라고 썼다. 같은 날 저녁에는 주노 때문에 생각해 봤다며 미네르바와 티니아는 어떻게 됐는지 궁금하다고 썼다. 이 무렵 발신자가 이진수로 표시된 메일들이 데스몬드에게 왔다.\n\n## 사원의 이야기 (어쌔신 크리드 III)\n2012년 12월 사원을 둘러보는 데스몬드에게 먼저 온 자들의 시도들을 들려주었다. 네 개의 탑으로 태양의 분노를 해소하려 했지만 끝마치지 못했고, 세상을 감쌀 방어막은 절반 크기로도 만들 수 없었으며, 생각이 현실이 되는 원리로 하늘에 보낸 장치는 제어할 수 없었다. 미래를 보려 했지만 결과는 언제나 같았고, 미네르바만 남아 여러 시간대에 걸쳐 데스몬드를 부르며 메시지를 숨겨 두었다. 춥고 어두운 세상에서 스스로를 바꾸려 했을 때 남편 아이타가 자원했지만, 그는 기계에 묶여 정신이 불안정해졌고 몇 주, 몇 달을 애원했다. 마지막으로 그들은 방법을 찾았지만 너무 늦었다며, 데스몬드에게는 시간이 있으니 열쇠를 찾아 과거를 돌아보라고 했다. 데스몬드는 저 문 너머의 것이 무엇이든 주노에게 득이 되는 것이라고 했다.\n\n## 부적을 숨겨라 (어쌔신 크리드 III)\n1782년 이후 텅 빈 [[kanatahseton|카나타세둔]]에 돌아온 코너가 구슬을 쥐자, 네가 돌아오기를 너무나 오래 기다렸다며 그것을 숨기라고, 그리하면 이윽고 전처럼 돌아가리라고 했다. 코너의 동족들의 목적을 코너가 이루어 냈으며 그것이 가장 중요하다고 했고, 만족이란 없지만 그래도 달라진 것이 있다며 그 부적을 아무도 찾을 수 없는 곳에 숨기라고 했다.\n\n## 해방 (어쌔신 크리드 III)\n2012년 12월 사원에서 데스몬드에게 그의 손길이 세상을 구할 불꽃이라고 했다. 미네르바는 주노가 세상을 정복하려고 눈을 이용했으며 그녀를 풀어 주면 안 된다고 했지만, 주노는 장치를 만지지 않으면 어떤 미래가 오는지 보여 주었다. 데스몬드가 장치에 손을 대 목숨을 잃자 사원에서 풀려나, 네가 할 일을 잘 해 주었다, 데스몬드라며 이제 내가 나설 차례라고 했다.\n\n## 감시 (어쌔신 크리드 III)\n[[rebecca-crane|레베카]]가 사원에서 누가 감시하는 것 같다고 하자 데스몬드는 어떤 형태로든 주노에게 감시당하고 있다고 했다. 데스몬드에 따르면 루시를 죽였을 때 그를 제어한 것은 정확히는 주노가 아니라 어떤 프로그램에 가까웠다.\n\n## 블랙 플래그에서\n2013년 [[abstergo|앱스테르고]] 엔터테인먼트의 서버 룸에서 분석가에게 말을 걸었다. 신전을 너무 빨리 열었지만 우연이 아니었다며, [[desmond|데스몬드]]가 목숨을 던진 덕분에 후손들이 살아남았다고 했다. 자기 힘은 유기체에 머무르기에 불충분하다며 유물과 표본을 더 모아 자기를 다시 온전하게 만들어 달라고 했다. 영상에서는 이름 없이 '그녀'라고만 불리며, 주노라는 것은 위키에 따른다.\n\n## 존의 말\n2013년 11월 [[john-abstergo-it|존]]은 분석가를 통해 주노를 봤으며 그녀가 분석가의 몸을 차지하길 바랐지만, 무언가 잘못되어 그녀가 다시 떠돌고 있다고 했다. 그녀의 종족이 인간을 도구로 만들었고, 세상은 그녀의 귀환을 맞을 준비가 거의 되었다고 했다.\n\n## 세 여신의 그림\n앱스테르고의 '신성한 과학' 발표 자료에서, 요하네스 레오는 존 디가 보낸 그림의 세 여신을 주노, [[minerva|미네르바]], 비너스라고 했다.",
        sources: [...at(AC2_P32, [2040, 2325]), ...at(ACR_P21, [190, 215]), ...at(ACR_P28, [1430, 2106]), ...at(ACR_P30, [27, 40]), ...at(ACB_P30, [1300, 1725]), ...at(ACR_P1, [552, 568]), ...at(AC3_P1, [620, 625], [681, 700]), ...at(AC3_P4, [124, 148]), ...at(AC3_P12, [155, 360]), ...at(AC3_P15, [712, 792]), ...at(AC3_P27, [1168, 2100]), ...at(AC3_P29, [1340, 1452]), ...at(AC3_P30, [203, 830], [1051, 1060]), ...at(AC3_P19, [17, 680]), ...at(AC3_P23, [23, 1294]), ...at(AC4_P23, [0, 10], [501, 587]), ...at(AC4_P27, [24, 121]), ...at(AC4_P27, [1440, 1526])]
      },
      {
        id: "janissaries", title: "예니체리", category: "조직",
        aliases: [],
        summary: "오스만 술탄의 정예 부대. 1511년에는 다음 술탄으로 셀림을 지지했다.",
        body: "## 개요\n[[suleiman|쉴레이만]]에 따르면 술탄의 정예 부대로, 대장은 [[tarik-barleti|타릭 바레티]]다. 술탄 [[bayezid|베야지트]]에게 충성하지만, 그가 다음 술탄으로 [[ahmet|아메드]]를 정한 것에 불만을 품고 [[selim|셀림]]을 지지한다. 병사들은 셀림만이 비잔티움, 맘루크, 사파위의 위협에 맞설 용기가 있는 전사라며 술탄이 사자가 아닌 고양이를 골랐다고 수군거렸다.\n\n## 콘스탄티노플의 예니체리\n1511년 바자에서 수입품이라는 이유로 상인들의 물건을 빼앗아 원성을 샀고, [[ezio|에지오]]와 [[yusuf-tazim|유수프]]는 이 분노를 부추겨 무기고 문을 열었다. [[topkapi|톱카프 궁전]] 연회에서 비잔티움 [[templars|템플 기사단]]의 습격을 막지 못해 아메드에게 무능하다는 꾸지람을 들었다. 에지오는 예니체리로 변장해 병영에 잠입했고, 타릭이 죽은 뒤 예니체리는 골든 혼 입구에 사슬을 쳐 항구를 봉쇄했다. 1512년에는 에지오를 체포할 정보에 1만 아케의 현상금을 걸었다.",
        sources: [...at(ACR_P10, [123, 1409]), ...at(ACR_P12, [110, 1173]), ...at(ACR_P14, [112, 1309]), ...at(ACR_P15, [1762, 2276]), ...at(ACR_P18, [76, 470])]
      },
      {
        id: "bayezid", title: "베야지트", category: "인물",
        aliases: ["술탄 베야지트"],
        summary: "1511년 오스만 제국의 술탄. 아들 셀림과 전쟁을 벌였다.",
        body: "## 개요\n1511년 오스만 제국의 술탄으로, [[ahmet|아메드]]와 [[selim|셀림]]의 아버지이자 [[suleiman|쉴레이만]]의 할아버지다. 다음 술탄으로 아메드를 지목했다.\n\n## 셀림과의 전쟁\n[[yusuf-tazim|유수프]]에 따르면 1511년 도시 북서쪽 멀리서 아들 셀림과 전쟁을 벌이고 있었고, 지진이 일어난 뒤로 몇 년째 [[constantinople|콘스탄티노플]]을 떠나 있었다. 유수프는 그가 물러나면 [[templars|템플 기사단]]이 극단적인 행동을 할지도 모른다고 걱정했고, [[janissaries|예니체리]] 대장 [[tarik-barleti|타릭]]은 제국이 병들었고 베야지트는 늙었다고 한탄했다. 1512년 셀림은 자신이 술탄이 되었다며 아버지가 결정했다고 선언한다.",
        sources: [...at(ACR_P4, [64, 553]), ...at(ACR_P5, [760, 1294]), ...at(ACR_P12, [110, 843]), ...at(ACR_P14, [112, 595]), ...at(ACR_P18, [1450, 1650])]
      },
      {
        id: "cappadocia", title: "카파도키아", category: "장소",
        aliases: [],
        summary: "아나톨리아 내륙의 지역. 1512년 마누엘 팔라이올로고스의 군대가 지하 도시에 주둔했다.",
        body: "## 개요\n[[ezio|에지오]]에 따르면 아나톨리아 내륙에 있다.\n\n## 비잔티움의 지하 도시\n1511년 [[tarik-barleti|타릭]]은 [[manuel-palaiologos|마누엘]]에게 판 총들이 그의 군대가 주둔한 카파도키아에 도착했다고 했고, 죽기 전 그곳의 비잔티움을 찾을 수 있는 증거를 에지오에게 넘겼다. 1512년 3월 에지오는 카파도키아의 지하 도시에 잠입해 [[dilara|딜라라]]를 구하고 [[shahkulu|샤쿨루]]와 마누엘을 처단했으며, 다섯 번째 [[masyaf|마샤프]] 열쇠를 손에 넣었다. 그 직후 [[ahmet|아메드]]가 나타나 자신이 템플 기사단임을 드러냈다.",
        sources: [...at(ACR_P14, [595, 1309]), ...at(ACR_P17, [12, 1900])]
      },
      {
        id: "topkapi", title: "톱카프 궁전", category: "장소",
        aliases: ["톱카프"],
        summary: "콘스탄티노플의 오스만 궁전. 그 아래에서 템플 기사단이 마샤프 열쇠 하나를 찾았다.",
        body: "## 개요\n[[constantinople|콘스탄티노플]]에 있는 오스만 왕실의 궁전이다.\n\n## 마샤프 열쇠\n[[ezio|에지오]]에 따르면 [[templars|템플 기사단]]은 다섯 개의 [[masyaf|마샤프]] 열쇠 가운데 하나를 톱카프 궁전 아래에서 찾았다. [[sofia-sartor|소피아]]는 [[niccolo-polo|니콜로 폴로]]의 책 가운데 하나가 톱카프에 있다고 했다.\n\n## 왕자의 연회\n1511년 [[suleiman|쉴레이만]] 왕자가 순례에서 돌아와 이곳에서 문화 전시회를 열었고, 비잔티움 템플 기사단이 연회를 습격했다. 악사로 변장해 들어간 에지오가 쉴레이만을 구했다.",
        sources: [...at(ACR_P7, [1058, 1465]), ...at(ACR_P8, [1211, 1365]), ...at(ACR_P10, [123, 1167]), ...at(ACR_P13, [172, 508])]
      },
      {
        id: "grand-temple", title: "사원", category: "장소",
        aliases: [],
        summary: "데스몬드와 일행이 2012년 10월 31일 찾아간 동굴 속의 사원. 먼저 온 자들이 데스몬드를 이곳으로 이끌었다.",
        body: "## 개요\n숲속 동굴 깊은 곳에 있는 사원이다. 어쌔신 크리드 III 영상의 한글 자막은 '사원'이라고 옮겼다.\n\n## 윌리엄의 말\n[[william-m|윌리엄 마일즈]]에 따르면 먼저 온 자들이 [[desmond|데스몬드]]를 이곳으로 이끌었고, 그를 통해 자신들을 이끌었다. 데스몬드는 [[altair|알타이어]]의 지식과 [[ezio|에지오]]의 능력을 갖추고 [[temple-treasure|에덴의 선악과]]를 손에 든 채 이 사원 입구에 섰다.\n\n## 사원에 들어가다\n입구 동굴의 벽에는 낙서와 오래된 그림이 있었고, 데스몬드가 선악과를 꺼내 들자 빛나는 무늬가 퍼지며 문이 열렸다. 안쪽 문도 선악과로 연 데스몬드는 큰 방에서 빛나는 정육면체를 주워 장치에 끼웠고, 그러자 사원 곳곳에 불이 들어오며 안쪽에 빛으로 된 거대한 문이 드러났다. 그 문 앞에서 데스몬드는 [[juno|주노]]의 목소리를 듣고 [[bleeding-effect|혼입효과]]를 일으켜 쓰러졌다. [[william-m|윌리엄]]은 사원이 데스몬드와 교감하려는 것 같다고 보았고, 데스몬드는 찾아야 할 것이 열쇠라고 말했다.\n\n## 연도\n도착 장면의 차량 계기판에 '10.31.12'가 표시된다. 어쌔신 크리드 위키는 그 뒤의 단기 재교육 날짜를 2012년 10월 30일로 적고 있다.\n\n## 카운터\n[[shaun-hastings|션]]은 빛으로 된 문에 표시된 것을 보고, 도면으로 보아 저것이 텅 비게 되면 종말이 시작되는 것 같다고 했다. 2012년 11월 무렵 데스몬드는 이제 두 달도 남지 않았다고 말했다.\n\n## 탐색\n[[william-m|윌리엄]]은 2012년 10월 30일 메일에서 자신과 상의하지 않고 사원을 탐색하지 말라고 했다.\n\n## 헤이덤 켄웨이 (1755)\n어쌔신 크리드 위키에 따르면 1755년 [[kaniehtio|카니에티오]]가 [[haytham-kenway|헤이덤 켄웨이]]를 데려간 동굴은 이 사원의 입구다. 헤이덤은 문양이 새겨진 벽 앞에서 부적을 대 보았지만 아무 일도 일어나지 않았고, 카니에티오는 여기엔 이 방밖에 없다고 했다. 헤이덤은 동지들에게 '신전'은 벽화가 그려진 동굴에 지나지 않았지만 선구자들의 그림과 문구가 있었다고 전했다.\n\n## 동력원\n[[shaun-hastings|션]]에 따르면 사원은 배터리 같은 것으로 작동하는 듯하며, 데스몬드가 들어올 때 하나를 찾았지만 사원 안에는 더 이상 없다. 션은 [[abstergo|앱스테르고]]의 데이터베이스와 상호 참조해 대체품을 찾아보려 했다.\n\n## 동력원을 찾아서\n2012년 11월 [[shaun-hastings|션]]은 동력원 하나의 위치를 찾았고, 데스몬드가 맨해튼에서 그것을 가져왔다. 션은 데스몬드에게 동력을 공급할 소켓을 찾아보라고 했다. [[rebecca-crane|레베카]]는 사원 외부에 카메라를 설치해 두었다.\n\n## 주노의 감시\n2012년 11월 [[rebecca-crane|레베카]]는 누가 감시하는 것 같다고 했고, 데스몬드는 어떤 형태로든 [[juno|주노]]에게 감시당하고 있다고 했다. 아직 들어가 보지 못한 방들도 많다고 했다. [[shaun-hastings|션]]은 11월 20일 메일에서 앱스테르고가 추적한 대부분의 전력 공급원을 먼저 가져갔다고 썼다.\n\n## 최초 문명의 마지막 연구\n데스몬드에 따르면 최초 문명은 작업 막바지에 새로운 육체를 만들어 컴퓨터에 자신들의 정신을 담으려 했지만 실패를 거듭했다. 2012년 12월 션은 카이로 박물관에 전시된 세 번째 동력원을 찾았고, [[william-m|윌리엄]]이 그것을 가지러 떠났다.\n\n## 먼저 온 자들의 시도\n[[juno|주노]]의 목소리에 따르면 먼저 온 자들은 이곳에서 탑, 방어막, 생각을 하나로 모으는 장치, 미래를 보는 일, 몸을 바꾸는 일, 새 그릇에 정신을 담는 일 등 여러 해결책을 시도했지만 모두 실패했다. [[shaun-hastings|션]]은 사원에서 만나를 만드는 기계를 찾았는데 맛은 종이 맛이었다고 했다. 데스몬드에 따르면 그들은 어느 시점에서 이곳을 떠나야 했다.\n\n## 장치 (어쌔신 크리드 III)\n2012년 12월 데스몬드가 부적으로 빛의 장벽을 열자 길 끝에 구형 장치가 있었다. 데스몬드가 장치에 손을 대 목숨을 잃었고, 세계 전역에 북극광 같은 것이 나타나며 재앙이 잦아들었다. 주노는 이곳에서 풀려났다. [[shaun-hastings|션]]은 12월 19일 메일에서 사원의 문이 열릴 때까지 48시간도 안 남았다고 했다.",
        sources: [...at(AC3_P1, [276, 334], [334, 642], [650, 700]), ...at(AC3_P4, [388, 445], [118, 122]), ...at(AC3_P8, [700, 920]), ...at(AC3_P9, [112, 145]), ...at(AC3_P15, [19, 46], [655, 668]), ...at(AC3_P19, [28, 75], [197, 205]), ...at(AC3_P23, [998, 1012], [1268, 1294]), ...at(AC3_P27, [1026, 1063], [1168, 2100], [1833, 1845]), ...at(AC3_P30, [22, 1102])]
      },
      {
        id: "james-holden", title: "제임스 홀덴", category: "인물",
        aliases: ["홀덴"],
        summary: "헤이덤 켄웨이의 마부. 사원에서 쓰러지기 직전의 데스몬드가 아버지 대신 그의 모습을 보았다.",
        body: "## 개요\n어쌔신 크리드 III에서 [[grand-temple|사원]]의 [[bleeding-effect|혼입효과]]로 쓰러지기 직전의 [[desmond|데스몬드]]가 아버지 [[william-m|윌리엄]] 대신 본 남자다. 자막에 '제임스 홀덴'이라는 이름이 나오며, 삼각 모자를 쓴 옛날 차림으로 데스몬드에게 '선생님?'이라고 부른다.\n\n## 헤이덤 켄웨이의 마부\n1754년 [[haytham-kenway|헤이덤 켄웨이]]를 마차로 [[theatre-royal|왕립 극장]]에 데려다주며 초대장을 챙기라고 했고, 공연이 끝난 뒤 헤이덤을 태우고 플릿 로의 브라이드 가로 향했다. 데스몬드가 사원에서 본 홀덴은 헤이덤의 기억 속 인물이다.",
        sources: [...at(AC3_P1, [629, 633]), ...at(AC3_P2, [46, 70], [607, 625])]
      },
      {
        id: "haytham-kenway", title: "헤이덤 켄웨이", category: "인물",
        aliases: ["헤이덤"],
        summary: "데스몬드가 애니머스로 기억을 체험한 18세기의 템플 기사단원이자 코너의 아버지. 1781년 조지 요새에서 아들 코너에게 처치되었다.",
        body: "## 개요\n[[desmond|데스몬드]]가 어쌔신 크리드 III에서 [[animus|애니머스]]로 기억을 체험하는 인물이다. 자막에 '헤이덤'으로 표시되며, 스스로 '헤이덤 켄웨이'라고 소개한다. 레지널드 버치의 데이터베이스 카드에 따르면 아버지의 이름은 에드워드다.\n\n## 왕립 극장\n1754년 코벤트 가든의 [[theatre-royal|왕립 극장]]에서 [[reginald-birch|레지널드 버치]]와 만나 관람실의 표적을 죽이고 그의 목에서 물건 하나를 가져왔다. 이 공연은 어렸을 때 아버지를 따라 한 번 와 본 적이 있다고 한다. 버치는 그 물건이 최초 인류가 세운 보관소의 문을 열어 줄 열쇠라고 했고, 헤이덤에게 미국으로 가서 보관소를 찾으라며 동지 다섯 명의 이름이 적힌 종이를 건넸다.\n\n## 프로비던스 호\n보스턴으로 가는 [[providence|프로비던스 호]]에서 [[graves|그레이브스]], [[quill|퀼]]과 맞붙었고, 선장 [[samuel-smythe|새뮤얼 스미스]]의 부탁으로 반란의 조짐을 조사했다. 반란은 없었고 [[louis-mills|루이스 밀즈]]가 오페라의 일을 이유로 추격선을 불러들인 것이었다. 헤이덤은 밀즈를 쓰러뜨리고 숨긴 칼로 스미스를 위협해 배를 폭풍 속으로 몰게 했으며, 폭풍 속에서 [[james-providence|제임스]]를 구했다.\n\n## 보스턴\n1754년 [[boston|보스턴]]에 도착해 [[charles-lee|찰스 리]]의 안내를 받았고, 잡화점 앞에서 [[benjamin-franklin|벤자민 프랭클린]]을 만났다. 찰스에게서 버치가 보낸 명단의 윌리엄 존슨이 그린 드래곤 술집에서 기다린다는 말을 들었다. 어쌔신 크리드 위키는 보스턴 도착을 1754년 7월 8일로 적고 있다.\n\n## 동지들을 모으다\n1754년 [[green-dragon|그린 드래곤 술집]]에서 [[william-johnson|윌리엄 존슨]]을 만나 도난당한 그의 연구를 [[thomas-hickey|토마스 힉키]], [[charles-lee|찰스 리]]와 함께 되찾았다. 존슨은 부적의 그림이 카니아게하가를 나타낸다고 했다. 이어 명단에 있는 [[benjamin-church|벤자민 처치]]를 찾아 [[silas-thatcher|사일러스 태처]]의 부하 [[cutter|커터]]에게서 구했다. 찰스에게 자란 환경이 특이했다며, 우리 조직에서 통찰력은 기본이라고 말했다.\n\n## 찰스와의 대화\n보스턴이 마음에 드느냐는 물음에 찰스가 프랑스와 스페인도 이곳을 노린다며 그냥 또 다른 전쟁터가 아니냐고 하자, 헤이덤은 인간이 걷는 정복의 길은 잔인하고 무참하며 모든 인류의 역사는 분쟁과 정복으로 점철되어 있다고, 점점 더 많은 것을 바라는 끝없는 욕망이라고 했다. 언젠가 그것을 극복할 날이 오길 바란다는 찰스에게는 자네가 기도하는 동안 자신은 행동하겠다고 했다.\n\n## 에드워드 브라독\n1754년 [[edward-braddock|에드워드 브라독]]에게서 [[john-pitcairn|존 핏케언]]을 데려갔다. 예전에는 브라독을 형제라고 부를 정도였다고 하며, 핏케언에게 베르겐오프좀 포위 이후 브라독이 변했다고 이야기했다. 이어 [[southgate-fort|사우스게이트 요새]]에 잠입해 포로들을 풀어 주고 [[silas-thatcher|사일러스 태처]]를 쓰러뜨렸다.\n\n## 카니에티오\n1754년 겨울 모호크 족 포로들을 대피시킨 여인 [[kaniehtio|카니에티오]]를 찾아 렉싱턴 외곽으로 갔다. 부적을 보여 주자 그녀는 그 문양을 본 적이 있지만 금기라 말할 수 없다고 했고, 헤이덤은 그녀의 일족을 내쫓은 [[edward-braddock|에드워드 브라독]]을 죽이겠다고 했다. 브라독의 야영지에서 두케인 요새로의 진군 계획이 담긴 지도를 훔쳤다.\n\n## 템플 기사단\n1755년 [[charles-lee|찰스 리]]를 입단시키며 '자네는 [[templars|템플 기사단]]일세'라고 말해, 헤이덤과 동지들이 말해 온 '조직'이 템플 기사단임이 드러났다. 이를 본 데스몬드는 '잠깐, 뭐?!'라고 놀랐다.\n\n## 브라독의 최후\n1755년 [[kaniehtio|카니에티오]]가 모은 원주민들의 기습을 틈타 영국군으로 변장해 [[edward-braddock|에드워드 브라독]]에게 다가갔고, 도망치는 그를 쫓아가 처치한 뒤 그의 반지를 빼냈다. 카니에티오의 안내로 찾아간 동굴은 벽화가 그려진 곳일 뿐 부적으로 열리는 것은 없었고, 헤이덤은 그곳에서 카니에티오와 입을 맞췄다.\n\n어쌔신 크리드 위키에 따르면 이 동굴은 [[grand-temple|사원]]의 입구였다.\n\n## 아들\n[[kaniehtio|카니에티오]]의 독백에 따르면 그녀의 아들 [[ratonhnhaketon|라둔하게둔]]은 아버지를 닮았고, 카니에티오는 가끔 헤이덤이 그립다고 했다. 그녀는 헤이덤의 눈이 세상을 정복하려는 야욕에 사로잡혀 있었다고 회상했다.\n\n## 1770년 보스턴\n의사당 앞 소란 속에 한 남자와 함께 있었고, [[achilles|아킬레스]]는 그를 알아보고 확실히 문제가 생기겠다고 했다. 아들 [[ratonhnhaketon|라둔하게둔]]은 그를 보고 '저게 내 아버지...?'라고 했다. 발포가 시작된 뒤 라둔하게둔에게 병사들을 보냈다. 아킬레스에 따르면 헤이덤은 템플 기사단의 모든 것을 총괄하는 사람이다.\n\n## 션의 조사 (어쌔신 크리드 III)\n[[shaun-hastings|션]]은 2012년 11월 13일 데스몬드에게 헤이덤의 암살검이 어디서 만들어졌는지 100% 확신할 수는 없다며, 처음에는 헤이덤이 암살자였다고 생각했지만 사실은 그의 아버지가 암살자였고 헤이덤은 상당히 어렸을 때부터 템플 기사단이 되었으며, 아마 그 칼은 템플 기사단이 되기 전에 누군가에게 받았을 것이라고 썼다.\n\n## 1776년\n브라이드웰 감옥에서 토마스 힉키를 풀어 주며 더 이상 실수는 용납할 수 없다고 했고, 옆방의 암살자는 찰스와 함께 처리하라고 했다. 힉키에 따르면 코너를 재판 없이 처형하도록 리와 함께 조치를 취했다.\n\n## 코너와의 휴전 (1777년)\n오래된 교회에서 코너를 덮쳤다가, 템플 기사단은 왕을 위해 싸우는 것이 아니라 자유와 정의, 그리고 독립을 원한다고 했다. 존슨은 땅을 지키기 위해서였고 핏케언은 외교를 강화하려 했지만 코너가 망치는 바람에 전쟁이 시작되었으며, [[george-washington|워싱턴]]은 형편없는 지도자라 사라지는 편이 낫다고 했다. 벤자민 처치는 더 이상 내 형제가 아니라며 그를 처단하기 위해 코너에게 휴전을 제안했고, 넌 내 아들이니 네 무지를 깨우쳐 줄 수 있을지도 모르겠다고 했다. 처치의 부하를 쏘아 죽였고, 용병 야영지에서 붙잡혔다가 코너의 도움으로 풀려나자 뉴욕으로 오라고 했다.\n\n## 코너와의 동행 (1778년)\n뉴욕에서 코너에게 템플 기사단은 질서, 목적, 통솔만을 원하며, 대륙 의회는 자유를 외치는 소음일 뿐이고 워싱턴을 택한 것은 특권층의 결정이라고 했다. 코너를 경비병에게 내 아들이라고 소개했다. 카니에티오가 살해당했다는 말을 듣고 유감이라 했고, 찰스 리에게 그런 명령을 내린 적이 없으며 도리어 선도 지역을 더 이상 찾지 말라고 했다고 했다. 처치의 부하를 약속한 건 저쪽이라며 죽였고, [[aquila|아킬라]]를 타고 처치를 쫓아 붙잡아 꿈을 망가뜨린 대가를 치르라고 했다.\n\n## 결별 (1778년)\n코너와 함께 영국군 지휘관들을 붙잡아 심문한 뒤 모두 죽였다. 폭압과 불의는 징후일 뿐 원인은 인간의 나약함이라고 했다. 워싱턴의 개인 서신을 집어 들어, 워싱턴이 원주민 마을을 불태우고 몰살시키라는 편지를 보냈으며 14년 전에도 그랬다고 폭로했다. 코너는 그와 이제 끝이라고 했고, 찰스 리가 저지른 모든 일은 그의 명령에 따른 것이라며 자신을 따르든지 대적하고 죽든지 선택하라고 경고했다.\n\n## 최후 (1781년)\n1781년 조지 요새에서 찰스 리를 찾는 코너 앞에 나타나 리는 이미 떠났다고 했다. 리는 보다 나은 미래를 약속할 수 있는 인물이며 양에겐 양치기가 필요하다고 했고, 템플 기사단은 코너의 동족을 해치지도 왕권을 지지하지도 않았다고 했다. 우리 조직은 깨달음에서 비롯되었기에 교리도 세뇌도 필요 없으며, 템플 기사단은 절대 무너지지 않는다고 했다. 코너에게 처치되며, 잘못했다고 사과할 생각은 없고 후회하지도 눈물을 흘리지도 않을 것이라고 하면서도, 그래도 네가 자랑스럽다며 진작에 널 죽였어야 하는 건데라고 했다. 데스몬드 일행은 그가 더 이상 부적을 지니고 있지 않음을 알게 되었다.",
        sources: [...at(AC3_P2, [46, 2134]), ...at(AC3_P3, [30, 530]), ...at(AC3_P5, [11, 2130]), ...at(AC3_P6, [35, 1725]), ...at(AC3_P7, [15, 1622]), ...at(AC3_P8, [60, 1010]), ...at(AC3_P8, [700, 760]), ...at(AC3_P10, [17, 61]), ...at(AC3_P13, [1270, 1418], [883, 895]), ...at(AC3_P15, [732, 740]), ...at(AC3_P22, [41, 66], [1229, 1236]), ...at(AC3_P24, [425, 1070]), ...at(AC3_P25, [42, 1543]), ...at(AC3_P26, [300, 655], [1312, 1460]), ...at(AC3_P28, [1232, 1480])]
      },
      {
        id: "reginald-birch", title: "레지널드 버치", category: "인물",
        aliases: ["버치"],
        summary: "1705년에 태어난 런던의 상인. 1754년 헤이덤 켄웨이에게 미국으로 가서 보관소를 찾으라고 지시했다.",
        body: "## 개요\n1754년 [[theatre-royal|왕립 극장]]에서 [[haytham-kenway|헤이덤 켄웨이]]를 만나 관람실의 표적을 가리켰다. 그 뒤 헤이덤이 가져온 물건을 열쇠라 부르며, 책에 나온 내용이 사실이라면 최초 인류가 세운 보관소의 문을 열어 줄 것이라고 했다. 헤이덤에게 미국으로 가서 보관소를 찾아 그 안의 것들을 가져오라고 하며 동지 다섯 명의 이름이 적힌 종이를 건넸고, 보스턴행 배편을 예약해 두었다.\n\n## 애니머스 데이터베이스\n- 출생 1705년.\n- [[london|런던]] 상인의 아들이자 그 자신도 런던 상인이다. 젊을 때부터 사업을 시작해 20대 중반에 이미 여러 척의 상선으로 식민지 미국과 차 무역을 했고, 다른 사람들과 함께 [[providence|프로비던스 호]]의 공동 소유자이기도 했다. 런던의 상류층 클럽인 화이트의 일원이었다.\n- 헤이덤을 만났을 때 그의 아버지 [[edward-kenway|에드워드]]와 일하고 있었고, 헤이덤이 어릴 때 화이트에서 서로 소개받았다. 헤이덤의 교육을 맡았으며, 1730년대에 헤이덤이 유럽을 여행할 때 함께 다닌 것으로 보인다. 둘의 우정은 헤이덤이 성인이 된 뒤에도 이어진 것으로 여겨진다.\n\n## 찰스 리에게 맡긴 일\n[[charles-lee|찰스 리]]에 따르면 버치는 그에게 헤이덤이 알려 주는 만큼만 알면 된다고 했고, 명단을 보내며 이 사람들을 찾으라고 했다.",
        sources: [...at(AC3_P2, [127, 235], [625, 760]), ...at(AC3_P3, [30, 317])]
      },
      {
        id: "john-harrison", title: "존 해리슨", category: "인물",
        aliases: ["해리슨"],
        summary: "1754년 레지널드 버치의 모임에서 보관소가 있을 지역을 계산한 인물.",
        body: "## 개요\n1754년 [[reginald-birch|레지널드 버치]]가 [[haytham-kenway|헤이덤 켄웨이]]를 부른 모임에서, 계산으로 지도 위에 최초 인류의 보관소가 있을 지역을 짚었다. 헤이덤이 범위가 너무 넓다고 하자 조금 더 좁힐 수 있었더라면 좋았을 거라며 미안해했다.",
        sources: at(AC3_P2, [687, 705])
      },
      {
        id: "louis-mills", title: "루이스 밀즈", category: "인물",
        aliases: ["밀즈"],
        summary: "프로비던스 호의 선원. 오페라의 일을 이유로 헤이덤 켄웨이를 추격하는 배를 불러들였다.",
        body: "## 개요\n[[providence|프로비던스 호]]의 선원이다. 1754년 갑판에서 [[graves|그레이브스]]와 [[quill|퀼]]이 [[haytham-kenway|헤이덤]]과 싸울 때 말렸고, 선장에게는 운동을 했을 뿐이라고 둘러댔다. 헤이덤에게는 선장이 식량과 월급을 줄이고 위험한 화물을 실어 나르며 선원들을 몰아붙였다고 말했다.\n\n## 배신\n대서양 33일째, 하부 갑판에서 헤이덤을 기다리다가 오페라에서 그런 짓을 하고도 쉽게 도망칠 수 있을 줄 알았느냐며 우리가 추적하지 않을 줄 알았느냐고 했다. 항복하면 명예를 지켜 주겠다고 했지만 헤이덤과의 결투 끝에 쓰러졌다. 헤이덤에 따르면 반란은 없었고, 추격선을 불러들인 것은 밀즈 혼자였다.",
        sources: at(AC3_P2, [870, 1030], [1234, 1277], [1640, 1770])
      },
      {
        id: "samuel-smythe", title: "새뮤얼 스미스", category: "인물",
        aliases: [],
        summary: "프로비던스 호의 선장이자 공동 소유주.",
        body: "## 개요\n1754년 [[providence|프로비던스 호]]의 선장이다. [[animus|애니머스]] 데이터베이스에 따르면 배의 공동 소유주 가운데 한 명이었고, 선원들에게 잔인하고 밥도 잘 안 주는 선장으로 유명했다.\n\n## 헤이덤 켄웨이와의 항해\n[[haytham-kenway|헤이덤]]이 선원들과 싸우자 그를 탓했지만, 반란을 계획하는 선원들이 있는 것 같다며 헤이덤에게 조사를 부탁했다. 추격선이 나타나자 헤이덤을 선실로 보냈고, 반란이 아니라 [[louis-mills|루이스 밀즈]]가 헤이덤을 노리고 배를 불러들였다는 것을 듣고는 헤이덤을 넘겨주려 했다. 숨긴 칼로 위협하는 헤이덤에게 밀려 배를 폭풍 속으로 몰았고, 이후 입항을 준비했다.",
        sources: at(AC3_P2, [830, 834], [1007, 1112], [1142, 1154], [1569, 1640], [1760, 1880], [2053, 2065])
      },
      {
        id: "graves", title: "그레이브스", category: "인물",
        aliases: [],
        summary: "프로비던스 호의 선원. 헤이덤 켄웨이에게 시비를 걸었다가 쓰러졌다.",
        body: "## 개요\n1754년 [[providence|프로비던스 호]]의 선원이다. 갑판에서 [[haytham-kenway|헤이덤]]에게 여긴 당신 같은 인간이 올 곳이 아니라며 싸움을 걸었다가 쓰러졌고, 다시 덤볐다가 칼까지 꺼냈지만 빼앗겼다. 이후 헤이덤이 찾아오자 또 싸우고 싶어 안달이 났느냐며 꺼지라고 했다.",
        sources: at(AC3_P2, [870, 1035], [1178, 1183])
      },
      {
        id: "quill", title: "퀼", category: "인물",
        aliases: [],
        summary: "프로비던스 호의 선원. 그레이브스와 함께 헤이덤 켄웨이와 싸웠다.",
        body: "## 개요\n1754년 [[providence|프로비던스 호]]의 선원이다. [[graves|그레이브스]]가 쓰러지자 [[haytham-kenway|헤이덤]]이 이 배의 주인 행세를 한다며 덤볐고, 말리는 [[louis-mills|밀즈]]에게 누구 편이냐고 했다. 헤이덤에게 쓰러진 뒤에는 그에게 해 줄 말 따위는 없다고 했다.",
        sources: at(AC3_P2, [939, 955], [1224, 1226])
      },
      {
        id: "james-providence", title: "제임스 (프로비던스 호)", category: "인물",
        aliases: [],
        summary: "프로비던스 호의 선원. 헤이덤 켄웨이에게 선원들의 동태를 알려 주었고, 폭풍 속에서 헤이덤에게 구조되었다.",
        body: "## 개요\n1754년 [[providence|프로비던스 호]]의 선원이다. 외과 의사에 따르면 [[haytham-kenway|헤이덤]]보다 먼저 배 안의 문제에 대해 묻고 다녔다. 헤이덤에게 한밤중에 갑판에 모이는 선원들을 보았고 그들이 선장을 싫어한다고 알려 주었으며, 그저 식민지까지 살아서 갔으면 좋겠다고 했다.\n\n## 폭풍\n폭풍 속에서 선장의 지시로 주 돛대에 올랐다가 벼락에 부러진 돛대에 매달렸고, 헤이덤에게 구조되어 고맙다고 했다.",
        sources: at(AC3_P2, [1335, 1425], [1898, 1980])
      },
      {
        id: "providence", title: "프로비던스 호", category: "물건",
        aliases: ["프로비던스"],
        summary: "1748년에 건조된 영국 상선. 1754년 헤이덤 켄웨이를 태우고 보스턴으로 향했다.",
        body: "## 개요\n[[animus|애니머스]] 데이터베이스에 따르면 많은 영국 상선 가운데 하나로, 전투가 아닌 상업을 위한 배였다. 대포는 해적이나 사략선으로부터 스스로를 지키기 위한(필요하면 다른 배를 나포하기 위한) 것이었다. 1748년에 건조되어 몇 년 동안 영국과 미국 식민지 사이를 오갔고, 가끔 서인도도 들렀으며 주로 차, 당밀, 의류를 실어 날랐다. 선장은 배의 공동 소유주 가운데 한 명인 [[samuel-smythe|새뮤얼 스미스]]였다. [[reginald-birch|레지널드 버치]]의 데이터베이스 카드에 따르면 버치도 이 배의 공동 소유자였다.\n\n## 1754년의 항해\n[[haytham-kenway|헤이덤 켄웨이]]를 태우고 [[boston|보스턴]]으로 향했다. 항해 중 선원들의 불만이 쌓였고, [[louis-mills|루이스 밀즈]]가 추격선을 불러들였다. 헤이덤의 강요로 배는 폭풍 속으로 들어갔고, 이후 안개 속에서 육지에 다다랐다.",
        sources: at(AC3_P2, [812, 834], [1544, 2134])
      },
      {
        id: "theatre-royal", title: "왕립 극장", category: "장소",
        aliases: [],
        summary: "코벤트 가든의 극장. 1754년 헤이덤 켄웨이가 이곳에서 표적을 죽였다.",
        body: "## 개요\n어쌔신 크리드 III 화면에 '코벤트 가든, 왕립 극장'으로 표시되는 극장이다. 1754년 이곳에서 게이의 작품이 재연되었다.\n\n## 1754년\n[[haytham-kenway|헤이덤 켄웨이]]는 이곳에서 [[reginald-birch|레지널드 버치]]를 만났고, 무대 뒤를 지나 위쪽 관람실의 표적에게 다가가 그를 죽였다. 살인이 알려지자 극장 안은 소란에 빠졌다.\n\n## 거지의 오페라\n[[animus|애니머스]] 데이터베이스에 따르면 '거지의 오페라'는 1728년에 [[london|런던]]에서 초연된 최초의 오페라 가운데 하나로, 알렉산더 포프와 조너선 스위프트의 친구였던 존 게이가 썼다. 뉴게이트 감옥을 배경으로 상류층인 척하는 범죄자들을 주인공으로 삼아 정부와 귀족을 풍자했다.",
        sources: at(AC3_P2, [80, 625])
      },
      {
        id: "london", title: "런던", category: "장소",
        aliases: [],
        summary: "영국의 도시. 레지널드 버치가 활동한 곳이다.",
        body: "## 개요\n[[reginald-birch|레지널드 버치]]의 데이터베이스 카드에 따르면 버치는 런던 상인의 아들이자 런던 상인이었고, 런던의 상류층 클럽인 화이트의 일원이었다. [[animus|애니머스]] 데이터베이스에 따르면 '거지의 오페라'가 1728년 런던에서 초연되었다.",
        sources: at(AC3_P2, [210, 235], [384, 400])
      },
      {
        id: "charles-lee", title: "찰스 리", category: "인물",
        aliases: [],
        summary: "존과 이사벨라 부부의 아들이자 템플 기사단원. 헤이덤의 뒤를 이어 식민지 템플 기사단을 이끌었고, 1782년 코너에게 처치되었다.",
        body: "## 개요\n1754년 [[boston|보스턴]] 부두에서 [[haytham-kenway|헤이덤 켄웨이]]를 마스터 켄웨이라 부르며 맞이했다. 헤이덤에 따르면 존과 이사벨라 부부의 아들이다. [[edward-braddock|에드워드 브라독]]과 함께 일하게 되어 있었지만 브라독이 아직 미국에 도착하지 않아, 그때까지 헤이덤 밑에서 배우고 싶다고 했다. 조직에서 일하게 된다면 헤이덤만 한 멘토는 없을 것이라고 했다.\n\n## 명단\n[[reginald-birch|레지널드 버치]]에게서 명단을 받아 그 사람들을 찾고 있었으며, 버치는 헤이덤이 알려 주는 만큼만 알면 된다고 했다. 헤이덤을 [[green-dragon|그린 드래곤 술집]]으로 안내하며 윌리엄 존슨이 그곳에서 기다리고 있다고 전했다. 헤이덤은 충성을 증명하면 계획도 알게 될 것이라고 했다.\n\n## 헤이덤과 함께\n1754년 [[william-johnson|윌리엄 존슨]]의 연구를 되찾는 일에 함께했고, [[benjamin-church|벤자민 처치]]가 명단에 있다고 알려 주었다. 헤이덤에게 보스턴에는 알 수 없는 매력이 있다며, [[london|런던]] 같은 세련됨은 없지만 사람들이 성실하고 정직하며 개척정신이 있다고 했다.\n\n## 브라독에게 돌아가다\n1754년 겨울 [[kaniehtio|카니에티오]]의 행방을 찾아냈다. [[edward-braddock|브라독]] 장군이 다시 돌아오라고 해서 거절했지만 소용이 없었고, 헤이덤은 시키는 대로 하라며 자신이 그를 해방시킬 방법을 찾겠다고 했다. 늑대를 쏘아 카니에티오가 달아나자 헤이덤은 그를 브라독에게 돌려보냈다.\n\n## 브라독 원정대\n1755년 헤이덤의 뜻에 따라 [[edward-braddock|브라독]]에게 돌아가 그의 부대에 있었고, 기습 때 헤이덤을 노린 적을 쐈다.\n\n## 템플 기사단 입단\n같은 해 [[green-dragon|그린 드래곤 술집]]에서 헤이덤 앞에 서서 조직의 규율을 준수하고 비밀을 누설하지 않으며 죽을 때까지 맹세를 지키겠다고 맹세했다. 헤이덤은 그의 손가락에 반지를 끼워 주며 '자네는 [[templars|템플 기사단]]일세'라고 했다.\n\n## 1760년\n[[william-johnson|윌리엄 존슨]], [[thomas-hickey|토마스 힉키]]와 함께 숲에서 [[ratonhnhaketon|라둔하게둔]]을 붙잡아 장로들에게 물을 것이 있다며 마을의 위치를 물었다. 침을 뱉은 라둔하게둔의 목을 조르며 넌 먼지 같은 존재라고 했고, 이름을 묻자 찰스 리라고 답하며 찾아올 때를 기다리겠다고 했다.\n\n## 1770년 의사당 사건\n1770년 [[boston|보스턴]]의 의사당 앞 소란 속에서 하늘로 총을 쏘았고, 이어 영국군이 군중을 향해 발포했다.\n\n## 필라델피아 (1775년)\n1775년 6월 16일 필라델피아에서 [[samuel-adams|새뮤얼 애덤스]]가 조지 워싱턴보다 이 일에 어울리는 자는 없다고 하자 자신은 생각이 조금 다르다고 했다. 이름을 부르는 코너에게 우리가 아는 사이였느냐고 했다. [[george-washington|워싱턴]]에 따르면 지휘관 자리에서 밀려난 것을 탐탁지 않아 했다.\n\n## 브라이드웰과 공개 처형 (1776년)\n브라이드웰 감옥에서 코너를 붙잡아, 워싱턴은 약해 빠졌고 혈통도 군 경력도 보잘것없으니 죽어야 하고 코너도 마찬가지라고 했다. 몇 년 전 숲속에 있던 꼬마가 코너였음을 알아보았다. 공개 처형장에서 군중에게 코너가 장군을 살해하려 했다며 정의의 이름으로 처단할 수밖에 없다고 했다.\n\n## 몬머스 (1778년)\n[[kanatahseton|카나타세둔]]에서 '분출하는 물'이라 불리며 [[kanentokon|카나도곤]]과 몇몇을 데려갔고, 카나도곤에게 애국자들이 동족을 없애려 하며 코너가 그들을 돕는다고 말했다. 카나도곤에 따르면 애국자들의 계획을 폭로하러 몬머스로 갔다. 몬머스 전투에서 대비 중에 나타나 지휘권을 빼앗고 돌격을 명령한 뒤 사라졌으며, 코너는 그가 후퇴를 강요해 부하들을 사지로 내몰고 워싱턴의 지휘권을 박탈하려 했다고 했다.\n\n## 최후 (1782년)\n헤이덤이 죽은 뒤 조직을 이끌었다. 헤이덤의 장례식에서 영국군은 퇴각을 준비하고 애국자의 지도자들도 곧 우리를 따르거나 제거될 것이라고 했다. 붙잡힌 코너에게 헤이덤이 자신의 안전을 우려해 조지 요새에서 내보냈다며, 코너가 아끼는 모든 것을 파괴한 뒤 죽이겠다고 했다. 퍼레이드의 일을 듣고 불안해하며 나라를 뜨려 했고, 부두에서 코너에게 우리를 와해시켜도 다시 일어날 것이라며 계속 싸우는 이유가 뭐냐고 물었다. 내륙의 한 술집에서 코너에게 술잔을 내민 뒤 처치되었고, 코너는 그의 목에서 부적을 가져갔다.",
        sources: [...at(AC3_P3, [41, 157], [489, 530]), ...at(AC3_P5, [354, 1063], [1131, 1140], [1211, 1289]), ...at(AC3_P7, [138, 148], [381, 425], [538, 550]), ...at(AC3_P8, [140, 195], [455, 465], [880, 1000]), ...at(AC3_P10, [525, 665]), ...at(AC3_P13, [1350, 1380]), ...at(AC3_P18, [1655, 1720]), ...at(AC3_P22, [960, 1110], [1349, 1415]), ...at(AC3_P26, [1625, 1660], [1795, 1810], [1935, 1960], [2205, 2230]), ...at(AC3_P29, [80, 210], [720, 760], [1050, 1300])]
      },
      {
        id: "benjamin-franklin", title: "벤자민 프랭클린", category: "인물",
        aliases: ["프랭클린"],
        summary: "1706년 보스턴에서 태어난 발명가이자 교섭가. 1754년 보스턴에서 헤이덤 켄웨이를 만났다.",
        body: "## 개요\n1754년 [[boston|보스턴]]의 잡화점 앞에서 도둑을 맞은 뒤 [[haytham-kenway|헤이덤 켄웨이]]를 만났다. 강도에게 빼앗긴 서류 더미를 되찾았지만 페이지가 빠져 있다며, 그것이 자신이 처음으로 쓴 연감이라고 했다. 가던 길을 멈추고 늙은이를 돕는 헤이덤을 보고 보스턴 사람이 아니라고 했고, 없어진 페이지를 찾으면 가게로 찾아오라고 했다.\n\n## 애니머스 데이터베이스\n- 출생 1706년.\n- 발명가, 교섭가, 그리고 독립선언문에 서명한 사람 가운데 한 명이다.\n- 1706년 보스턴에서 비누 장인의 열 번째 아들로 태어났다. 1718년 형 밑에서 견습 인쇄공으로 일을 시작했고, 필명(사일런스 도굿)으로 쓴 칼럼이 인기를 끌면서 형과의 관계가 나빠졌다. 1723년 필라델피아로 떠나 인생의 대부분을 그곳에서 보냈다.\n- 1757년 펜 가족과 법정 싸움을 벌이던 펜실베이니아를 위해 [[london|런던]]으로 파견되었다. 식민지에 대한 영국의 압제에 맞섰고 결국 독립만이 해결책이라고 보았는데, 이 때문에 끝까지 왕당파였던 아들 윌리엄(뉴저지 총독)과 갈등을 빚었다.\n- 과학자로서 이중 초점 렌즈와 더 효율적인 나무 난로를 발명했다.\n\n## 독립선언 (1776년)\n독립선언서에 서명하는 자리에서 단결하지 않으면 결국 각개격파를 당할 것이라고 했다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 [[george-washington|워싱턴]] 왕 밑에서 보스턴을 다스렸고, 병사들은 그를 가혹하다고 했다. 시민들까지 처형하라는 워싱턴의 명령에 잔인하지 않느냐고 했다가 헌신을 증명하라는 말을 들었다. [[israel-putnam|퍼트넘]]에게 지휘권이 넘어간 날 항구에서 [[ratonhnhaketon|라둔하게둔]]에게 붙잡혔고, 워싱턴의 힘에 조종당해 괴물이 되었었다며 잘못을 되돌리고 왕을 없애는 데 헌신하겠다고 했다.\n\n## 보스턴 탈출\n[[samuel-adams|애덤스]] 앞에서 지난 일을 전부 끔찍한 일이라고 인정했다. 자신이 워싱턴의 궁전을 방어할 특별한 방법을 고안했다며 그것을 뚫을 금속과 설계도를 준비했고, 미국군 병사로 변장해 라둔하게둔과 함께 [[robert-faulkner|폴크너]]에게 가서 [[aquila|아킬라]]로 보스턴을 빠져나갔다.\n\n## 뉴욕\n아킬라가 침몰한 뒤 해안에서 워싱턴과 마주쳐 다시 네 힘에 굴복하지 않겠다고 했고, [[kanentokon|카나도곤]] 덕분에 살아남았다. 라둔하게둔이 하늘 여행을 하는 동안 곁을 지켰고, 그의 눈이 변한 것을 걱정했다.",
        sources: [...at(AC3_P3, [207, 317], [320, 358]), ...at(AC3_P22, [1743, 1752]), ...at(AC3_TY3, [139, 245], [1875, 2108]), ...at(AC3_TY4, [42, 130], [300, 370], [900, 1130]), ...at(AC3_TY5, [715, 840], [1110, 1140])]
      },
      {
        id: "boston", title: "보스턴", category: "장소",
        aliases: [],
        summary: "미국 식민지의 도시. 1754년 헤이덤 켄웨이가 프로비던스 호를 타고 도착했다.",
        body: "## 개요\n[[haytham-kenway|헤이덤 켄웨이]]가 1754년 [[providence|프로비던스 호]]를 타고 도착한 미국 식민지의 도시다. 어쌔신 크리드 III 화면에 '시퀀스 2 보스턴 1754년'이 표시된다. [[animus|애니머스]] 데이터베이스에 따르면 [[benjamin-franklin|벤자민 프랭클린]]이 1706년 이곳에서 태어났다.\n\n## 1754년\n[[reginald-birch|레지널드 버치]]는 헤이덤에게 보스턴행 배편을 예약해 주었다. 부두에서 [[charles-lee|찰스 리]]가 헤이덤을 맞이했고, 헤이덤은 보스턴이 정말 활기찬 도시라고 했다. 헤이덤은 그린 드래곤 술집에 머물게 되었다.\n\n## 1754년의 일들\n헤이덤 켄웨이는 [[green-dragon|그린 드래곤 술집]]에 머물며 [[william-johnson|윌리엄 존슨]], [[thomas-hickey|토마스 힉키]]를 만났고, 부두 창고에서 [[benjamin-church|벤자민 처치]]를 구했다.\n\n## 1770년\n화면에 '시퀀스 5 보스턴 1770년'이 표시된다. 시민들은 동의 없이 매일 새로운 세금이 부과되고 새 법령이 선포된다며 성토했다. 의사당 앞에 모인 군중에게 [[thomas-preston|토마스 프레스턴]]이 해산을 명령했지만 시민들은 물러서지 않았고, 곧 영국군이 군중을 향해 발포했다. [[samuel-adams|새뮤얼 애덤스]]에 따르면 석공들이 도시 지하 전체에 터널 망을 깔아 두었다.",
        sources: [...at(AC3_P3, [30, 157], [320, 340], [489, 530]), ...at(AC3_P5, [11, 2130]), ...at(AC3_P13, [1040, 1418], [1700, 1710])]
      },
      {
        id: "william-johnson", title: "윌리엄 존슨", category: "인물",
        aliases: [],
        summary: "아일랜드 태생으로 모호크 족과 연을 맺은 템플 기사단원. 1774년 카나타세둔의 땅을 사들이려다 코너에게 처치되었다.",
        body: "## 개요\n1754년 [[green-dragon|그린 드래곤 술집]]에서 [[haytham-kenway|헤이덤 켄웨이]]를 만났다. [[charles-lee|찰스 리]]에 따르면 [[reginald-birch|레지널드 버치]]의 명단에 있는 사람이며, 조직의 표식을 보고 서슴없이 다가왔다. 조수는 [[thomas-hickey|토마스 힉키]]다.\n\n## 지난 이야기\n헤이덤에게 들려준 바에 따르면 아일랜드 태생으로, 기독교 신자인 부모 밑에서 배우며 자라 제한이 많았다. 그래서 개신교로 개종하고 삼촌의 청에 따라 이곳에 왔다. 삼촌은 카니아게하가와 거래를 원하면서도 무역로 위가 아닌 동떨어진 곳에 정착했고, 존슨은 모은 돈으로 땅을 사 집과 농장, 상점, 제분소 등을 세웠다. 시작은 간소했지만 위치가 좋아 결과가 크게 달라졌고, 그렇게 모호크 족과 연을 맺었다. 그들이 소유한 신성한 땅에 고분과 숲의 공터, 숨겨진 동굴은 있지만 헤이덤이 말한 것과 일치하는 장소나 이상한 불빛, 금속 따위는 없었다고 한다.\n\n## 연구\n연구가 도난당해 헤이덤의 도움으로 상자를 되찾았다. 헤이덤이 보여 준 부적의 그림이 인디언 말로 카니아게하가를 나타낸다고 했다. 이후 계측과 지도가 정확하지 않아 지역 주민들의 도움을 받으려면 신뢰를 얻어야 한다고 했다.\n\n## 사일러스 태처\n헤이덤이 대영제국이 프랑스를 몰아내려면 원주민과 동맹을 맺어야 하는데 노예로 삼는다니 이해가 안 된다고 하자, 존슨은 [[silas-thatcher|사일러스]]가 돈만 밝히는 놈이라고 했다. 예전에 지역 주민들과 의회를 열어 프랑스는 그들을 도구로 이용하고 외면할 것이라며 신뢰를 구했지만, 사일러스가 영국군 제복을 입고 요새를 관리하고 있으니 자신은 사기꾼처럼 보였을 것이라고 했다.\n\n## 1760년\n[[charles-lee|찰스 리]], [[thomas-hickey|토마스 힉키]]와 함께 숲에서 [[ratonhnhaketon|라둔하게둔]]을 붙잡았고, 그에게 시키는 대로 하는 게 좋다고 했다.\n\n## 카나타세둔의 땅 (1773년)\n[[kanentokon|카나도곤]]에 따르면 1773년 백인들이 [[kanatahseton|카나타세둔]]에 와서 땅을 팔 것이며 연맹의 동의도 얻었다고 했고, 이 일을 벌인 자가 윌리엄 존슨이다. [[boston|보스턴]]에서 매매를 준비했다. [[william-molineux|윌리엄 몰리뉴]]에 따르면 차를 밀반입해 팔았고, [[samuel-adams|새뮤얼 애덤스]]는 존슨이 밀수로 번 돈으로 땅을 인수하려 한다고 보았다. 존슨을 위해 일하는 징수원도 있었다.\n\n## 최후 (1774년)\n1773년 보스턴 차 사건 때 부두 건너편에서 차 상자가 버려지는 것을 지켜보았다. 1774년 땅을 살 돈을 가지고 돌아와 카나타세둔의 장로들과 회담했지만, 장로들은 스탠윅스와 존슨이 경계선을 옮긴 일을 기억한다며 떠나라고 했다. 존슨이 위협하며 원주민들을 해치려 하자 코너가 그를 처치했다. 죽기 전 땅을 [[templars|템플 기사단]]에게 바치려 한 것은 원주민들을 보호하기 위해서였다며, 식민지 사람들도 땅이 필요해지면 달라질 것이고 자신은 그걸 막을 수 있었다고 했다.",
        sources: [...at(AC3_P5, [115, 180], [216, 320], [1006, 1058], [1088, 1140], [1152, 1207]), ...at(AC3_P10, [525, 590]), ...at(AC3_P16, [80, 115], [520, 545], [1120, 1145]), ...at(AC3_P17, [610, 650], [990, 1305])]
      },
      {
        id: "thomas-hickey", title: "토마스 힉키", category: "인물",
        aliases: ["힉키"],
        summary: "아일랜드에서 태어난 영국 군인이자 템플 기사단에 가담한 인물. 1776년 워싱턴 암살 음모를 꾸미다 코너에게 처치되었다.",
        body: "## 개요\n[[william-johnson|윌리엄 존슨]]의 조수다. 1754년 존슨의 도난당한 연구를 찾아 도적 거점을 찾아냈고, [[haytham-kenway|헤이덤]], [[charles-lee|찰스 리]]와 함께 상자를 되찾았다. [[london|런던]] 억양이 거슬린다고 하는 등 말투가 거칠고, 전리품을 챙기려 하다가 찰스에게 핀잔을 들었다. 존슨에게 자신을 계속 쓰려면 보수를 두 배로 올려 달라고 전해 달라고 했다.\n\n## 그린 드래곤 술집\n납치된 인디언들을 구해 주면 지역 주민의 신뢰를 얻을 수 있다고 제안했다. 헤이덤에게 특이한 것에 대한 소문은 들었지만 믿을 만한 것은 없고, 전리품을 처분하는 암시장에서도 이상한 광경이나 광채에 대한 이야기는 못 들었다고 했다. 헤이덤에게 큰 빚을 졌으니 계속 알아보겠다고 했다.\n\n## 애니머스 데이터베이스\n- 출생: 알 수 없음.\n- 아일랜드에서 태어난 영국 군인이다. 1752년 [[boston|보스턴]]으로 이주했고, 얼마 지나지 않아 윌리엄 존슨의 요청으로 그의 개인 호위로 고용되었다.\n- 프랑스-아메리카 원주민 전쟁 때까지 존슨 밑에서 일했지만 몇 번 난동을 부린 뒤 군대를 떠났다. 1760년 이후 몇 년 동안 역사에서 사라졌는데, 윌리엄 존슨의 집에 있는 지불 장부에 'T.H.'라는 서명이 있어 존슨을 위해 스파이로 일했던 것으로 보인다.\n\n## 1760년\n[[charles-lee|찰스 리]]와 함께 붙잡은 [[ratonhnhaketon|라둔하게둔]]을 보고 야만인치고 똑똑하다고 했다.\n\n## 워싱턴 암살 음모 (1776년)\n[[benjamin-tallmadge|벤자민 탤미지]]에 따르면 뉴욕에서 위조 단체를 운영하고 있었다. 1776년 은신처에 들이닥친 [[ratonhnhaketon|코너]]에게 너희 족속들이 아직도 남아 있다니 잘못된 것은 바로잡아야 한다며 부하들을 시키고 달아났지만 붙잡혔다. [[george-washington|워싱턴]]이 죽으면 리를 승격시킬 수밖에 없다고 했고, 이어 병사들에게 화폐 위조 혐의로 코너와 함께 체포되었다.\n\n## 최후 (1776년)\n브라이드웰 감옥에서 헤이덤 일행의 도움으로 사면을 받는 듯했지만, 벤자민 탤미지 때문에 워싱턴 암살 혐의로 조사를 받게 되어 감옥에 남았다. 찰스 리와 함께 코너를 붙잡아 워싱턴 살해 피의자로 몰았다. 공개 처형 날 군중 속에서 워싱턴을 노렸지만 코너에게 처치되었다. 죽기 전 [[templars|템플 기사단]]은 돈과 권력을 가졌으니 함께했을 뿐이고, 돈을 받았으니 일을 했을 뿐 이유 따위에는 관심도 없었다고 했다.",
        sources: [...at(AC3_P5, [190, 202], [354, 1063], [1088, 1140], [1294, 1362]), ...at(AC3_P10, [565, 570]), ...at(AC3_P21, [275, 290], [655, 805]), ...at(AC3_P22, [20, 115], [1030, 1110], [1210, 1240], [1449, 1580])]
      },
      {
        id: "catherine-kerr", title: "캐서린 커", category: "인물",
        aliases: [],
        summary: "그린 드래곤 술집에서 일하는 여인.",
        body: "## 개요\n1754년 [[green-dragon|그린 드래곤 술집]]에서 [[cornelius-douglass|코넬리우스 더글라스]]에게 거짓말쟁이에 사기꾼이라며 소리치다가, [[haytham-kenway|헤이덤]]과 [[charles-lee|찰스 리]]를 보고는 먹을 것이나 마실 것, 방이 필요하냐고 물었다. [[thomas-hickey|토마스 힉키]]는 그녀를 불러 술을 달라고 했다.",
        sources: at(AC3_P5, [28, 42], [1095, 1103])
      },
      {
        id: "cornelius-douglass", title: "코넬리우스 더글라스", category: "인물",
        aliases: [],
        summary: "그린 드래곤 술집의 사람. 헤이덤 켄웨이와 찰스 리의 짐을 방에 가져다 놓았다.",
        body: "## 개요\n1754년 [[green-dragon|그린 드래곤 술집]]에서 [[catherine-kerr|캐서린 커]]와 다투던 중 [[haytham-kenway|헤이덤]]과 [[charles-lee|찰스 리]]를 맞았다. 마스터 리와 켄웨이의 짐은 이미 가져다 놓았다며 다른 것이 필요하냐고 물었다.",
        sources: at(AC3_P5, [45, 62])
      },
      {
        id: "benjamin-church", title: "벤자민 처치", category: "인물",
        aliases: [],
        summary: "레지널드 버치의 명단에 있던 탐색의 명수이자 템플 기사단원. 1777년 템플 기사단을 배반해 보급품을 빼돌렸고, 1778년 코너에게 처치되었다.",
        body: "## 개요\n[[charles-lee|찰스 리]]에 따르면 탐색의 명수이자 명단에 있는 사람이다. 이웃들에 따르면 의사가 되려는 사람이지만 술에 취해 다녀 평판이 좋지 않았다.\n\n## 사일러스 태처\n1754년 [[silas-thatcher|사일러스 태처]]에게 붙잡혀 부두 창고로 끌려갔다. 사일러스가 보호해 준 대가를 치르라고 하자 보호해 달라고 한 적이 없다며 거절했고, 사일러스는 [[cutter|커터]]에게 그를 맡기고 떠났다. 커터가 고문을 시작하려 할 때 [[haytham-kenway|헤이덤 켄웨이]]가 커터를 처치하고 그를 구했다.\n\n## 사일러스 태처의 최후\n1754년 헤이덤 일행과 함께 [[southgate-fort|사우스게이트 요새]]에 잠입했고, 헤이덤에게 쓰러진 사일러스에게 약속은 지킨다고 했다며 그를 쐈다.\n\n## 의술\n헤이덤이 왜 의술을 택했느냐고 묻자, 좋은 일을 해낼 수 있기 때문이라고 하면서도 자신이 따르는 것은 더 현실적인 돈이라고 했다. 목숨만큼 장사하기 좋은 상품은 없다며, 돈이 없으면 다른 사람에게 가서 도움을 받으라고 했다. 헤이덤은 이기적이라고 했다.\n\n## 1760년\n[[charles-lee|찰스 리]] 일행과 함께 숲에서 [[ratonhnhaketon|라둔하게둔]]을 붙잡았을 때, 이건 또 뭐냐며 그에게 총을 겨누었다. 어쌔신 크리드 III 영상의 한글 자막에는 이 대사의 화자가 [[william-johnson|윌리엄 존슨]]으로 잘못 표시되어 있다.\n\n## 1773년\n마서즈비니어드 섬의 술집에서 [[nicholas-biddle|니콜라스 비들]]과 함께 있다가, 찰스 리의 행방을 묻는 [[ratonhnhaketon|코너]]에게 그런 말투로 말하면 겁먹을 것 같으냐고 했다.\n\n## 배신 (1777년)\n[[george-washington|조지 워싱턴]]에 따르면 왕당파에게 아군의 정보를 누설하는 편지를 보내려다 잡혔고, 전쟁을 피하기 위한 전략이었다고 했지만 형편없는 거짓말이었다. 감옥에서 출소한 뒤 행방이 묘연해졌고, 그 무렵 포지 계곡 야영지로 오던 보급품 운송대가 사라졌다. [[haytham-kenway|헤이덤]]은 그가 더 이상 형제가 아니라며 처단하려 했다. 그의 부하들은 보급품을 빼돌렸고, 그는 다시 감옥에 잡혀가기 싫어 뉴욕에 숨어 지낸다고 했다.\n\n## 최후 (1778년)\n뉴욕의 양조장에 숨은 것처럼 꾸며 헤이덤과 코너를 매복으로 맞았고, 그의 부하는 처치가 웰컴 호를 타고 마르티니크로 떠났다고 했다. [[aquila|아킬라]]의 추격 끝에 붙잡혀 헤이덤에게 맞았고, 코너에게 처치되었다. 죽기 전 보급품은 섬에 있다고 했고, 모든 것은 관점에 따라 달리 보이며 국왕에게도 명분이 있고 코너의 적들에게도 명분이 있을 것이라고 했다.\n\n## 추격\n헤이덤에 따르면 그를 쫓는 아킬라보다 하루 이상 앞질러 가고 있었다.",
        sources: [...at(AC3_P5, [1131, 1140], [1394, 1440], [1471, 1530], [1986, 2130]), ...at(AC3_P6, [35, 70], [660, 775], [1675, 1700]), ...at(AC3_P10, [525, 535]), ...at(AC3_P14, [1100, 1110]), ...at(AC3_P24, [245, 280], [440, 445], [895, 905]), ...at(AC3_P25, [485, 610], [1340, 1518]), ...at(AC3_P25, [829, 1543])]
      },
      {
        id: "silas-thatcher", title: "사일러스 태처", category: "인물",
        aliases: ["사일러스"],
        summary: "영국군 제복을 입고 요새를 관리하는 인물. 원주민을 노예로 삼고, 벤자민 처치에게 보호의 대가를 요구했다.",
        body: "## 개요\n[[thomas-hickey|토마스 힉키]]에 따르면 원주민을 납치하는 자가 있고, [[william-johnson|윌리엄 존슨]]은 사일러스가 돈만 밝히며 왕실에 어떤 해가 가든 신경 쓰지 않는다고 했다. 존슨에 따르면 영국군의 제복을 입고 요새를 관리하고 있다.\n\n## 벤자민 처치\n1754년 부두 창고에서 [[benjamin-church|벤자민 처치]]에게 보호해 준 대가를 치르라고 했다. 처치가 거절하자 [[cutter|커터]]에게 손과 혀 등을 모두 잘라 버리라고 하고, 자신은 비위가 약하다며 끝나면 오라고 하고 자리를 떴다.\n\n## 최후\n1754년 [[haytham-kenway|헤이덤 켄웨이]] 일행이 [[southgate-fort|사우스게이트 요새]]의 포로들을 풀어 주자 요새를 봉쇄하고 문으로 다가오는 자는 모조리 죽이라고 명령했다. 헤이덤에게 쓰러진 뒤 [[benjamin-church|벤자민 처치]]의 총에 죽었다.",
        sources: [...at(AC3_P5, [1152, 1207], [1986, 2075]), ...at(AC3_P6, [1515, 1700])]
      },
      {
        id: "cutter", title: "커터", category: "인물",
        aliases: [],
        summary: "사일러스 태처의 부하. 벤자민 처치를 고문하려다 헤이덤 켄웨이에게 처치되었다.",
        body: "## 개요\n[[silas-thatcher|사일러스 태처]]의 부하다. 영국군 병사들에 따르면 그가 나서면 조용히 끝나지 않는다. 1754년 부두 창고에서 [[benjamin-church|벤자민 처치]]의 손이나 혀를 자르겠다고 하고, 귀부터 자르려다가 [[haytham-kenway|헤이덤 켄웨이]]에게 처치되었다.",
        sources: at(AC3_P5, [1814, 1837], [2014, 2125])
      },
      {
        id: "green-dragon", title: "그린 드래곤 술집", category: "장소",
        aliases: ["그린 드래곤"],
        summary: "보스턴의 술집. 1754년 헤이덤 켄웨이와 동지들이 머물렀다.",
        body: "## 개요\n[[boston|보스턴]]의 술집이다. [[charles-lee|찰스 리]]에 따르면 주인은 괴짜지만 방이 넓고 캐묻지 않는다. 1754년 [[haytham-kenway|헤이덤 켄웨이]]가 이곳에 머물렀고, [[william-johnson|윌리엄 존슨]]과 [[thomas-hickey|토마스 힉키]]도 이곳에 방을 잡았다. [[catherine-kerr|캐서린 커]]와 [[cornelius-douglass|코넬리우스 더글라스]]가 일하고 있다.\n\n## 그 뒤\n헤이덤 일행은 이곳에 모여 [[southgate-fort|사우스게이트 요새]] 잠입 계획을 세웠고, [[edward-braddock|브라독]] 원정을 앞두고 술을 마셨다. 1782년 찰스 리의 용병은 포로를 구하거든 이곳으로 오라며 마스터와 함께 기다리겠다고 했고, [[ratonhnhaketon|코너]]는 이곳에서 찰스 리의 행방을 캐냈다.",
        sources: [...at(AC3_P5, [11, 180], [1006, 1140]), ...at(AC3_P6, [787, 1725]), ...at(AC3_P8, [60, 700]), ...at(AC3_P29, [14, 560]), ...at(AC3_P29, [685, 760])]
      },
      {
        id: "john-pitcairn", title: "존 핏케언", category: "인물",
        aliases: ["핏케언"],
        summary: "영국군 장교. 1754년 헤이덤 켄웨이가 에드워드 브라독에게서 데려가 마지막 일원으로 삼았고, 1775년 벙커힐 전투 중 코너에게 처치되었다.",
        body: "## 개요\n[[charles-lee|찰스 리]]에 따르면 [[haytham-kenway|헤이덤]]이 찾던 마지막 일원이다. 1754년 [[edward-braddock|에드워드 브라독]]에게 배신자로 몰렸고, 탈영한 것이 아니라 애머스트의 명령으로 왔다고 했지만 인장이 찍힌 편지는 없었다. 헤이덤이 브라독의 병사들을 쓰러뜨리고 그를 데려갔다.\n\n## 브라독에 대해\n헤이덤에게 브라독과의 과거를 물었고, 이야기를 들은 뒤 그를 막아야 한다고 했다. [[southgate-fort|사우스게이트 요새]] 잠입에서는 [[thomas-hickey|토마스 힉키]]와 함께 떨어져서 따라가며 헤이덤 일행을 지켰다.\n\n## 렉싱턴과 콩코드 (1775년)\n[[ratonhnhaketon|코너]]의 독백에 따르면 [[william-johnson|윌리엄 존슨]]의 시체에서 발견된 편지에 애국자의 무기와 보급품을 없애 버리라는 명령이 적혀 있었고 수신인이 존 핏케언이었다. [[paul-revere|폴 리비어]]에 따르면 애덤스와 [[john-hancock|핸콕]]이 숨어 있는 렉싱턴을 공격한 뒤 콩코드로 진격할 계획이었다. 1775년 4월 19일 렉싱턴에서 민병대에게 해산하라고 했고, 콩코드에서 민병대가 다리를 지켜 내자 후퇴했다. [[samuel-adams|새뮤얼 애덤스]]에 따르면 이후 수천의 병력과 함께 [[boston|보스턴]]에 자리를 잡았고 벙커힐 주둔지에 있었다.\n\n## 최후 (1775년)\n벙커힐 전투 때 몰튼 힐에서 장교들에게 우리가 바랐던 것이 전쟁은 아니며 무엇을 위해서 형제들을 죽이고 있는지 물었다. [[ratonhnhaketon|코너]]에게 처치되었다. 죽기 전 애덤스와 핸콕을 죽이려던 것이 아니라 협상하려 했을 뿐이며 상의할 일이 많았다고, 그들이 무기를 버리고 전쟁을 막아야 하며 영국군에게도 같은 요청을 했다고 했다. 우리가 조종하는 것이 나았을 것이라며, 코너는 검술 실력은 훌륭하지만 생각은 어리고 결국 그로 인해 더 많은 희생이 뒤따를 것이라고 했다. 그가 지니고 있던 편지에는 [[george-washington|워싱턴]] 사령관을 살해할 계획이 적혀 있었다.",
        sources: [...at(AC3_P6, [80, 485], [512, 655], [950, 1700]), ...at(AC3_P18, [14, 50], [212, 235], [1090, 1100], [1525, 1530], [1725, 1765]), ...at(AC3_P20, [910, 1065], [1140, 1174])]
      },
      {
        id: "edward-braddock", title: "에드워드 브라독", category: "인물",
        aliases: ["브라독"],
        summary: "영국군 장군. 한때 헤이덤 켄웨이가 형제라 부르던 조직의 일원이었다.",
        body: "## 개요\n영국군 장군이다. [[charles-lee|찰스 리]]는 헤이덤과 함께 다니기 전 그의 대리인이었다. 1754년 [[john-pitcairn|존 핏케언]]을 배신자라 부르며 넘겨주지 않았고, [[haytham-kenway|헤이덤]]에게 늑대는 무리를 지어 다니기도 한다고 했다. 정찰을 다니며 돈벌이나 식량에 관심이 많은 새로 온 사람들이 사는 곳을 노렸다. 헤이덤이 핏케언을 데려가자 병사들을 시켜 모두 묶으려 했지만 실패했고, 헤이덤은 지금보다 좋은 사람이었기에 이번에는 살려 두지만 또 방해하면 용서하지 않겠다고 했다.\n\n## 헤이덤의 이야기\n헤이덤에 따르면 브라독은 한때 우리 조직의 일원이었고, 헤이덤은 그를 절친한 친구이자 용감하고 올곧은 사람이라고 생각했다. 하지만 베르겐오프좀 포위 이후 모든 것이 변했다. 프랑스에게 요새를 빼앗기고 항구에서 보트로 탈출하려 할 때 한 청년과 가족들이 같이 가게 해 달라고 부탁했는데, 브라독이 거절하자 청년이 그를 비겁자라 비난했고 브라독은 청년과 가족들을 모두 죽였다. 이후 몇 차례 작전에서 그는 아군은 물론 민간인과 무고한 사람까지 장애물이 된다고 여기면 모조리 죽이며 그것이 더 효과적인 해결책이라고 맹신했다. 헤이덤은 그가 다시 예전처럼 이성을 찾으리라는 헛된 희망을 품고 있다고 했다.\n\n## 불독\n[[kaniehtio|카니에티오]]에 따르면 그의 병사들이 모호크 족을 땅에서 내쫓았고, 그는 불독이라 불린다. 병사들에 따르면 1754년 겨울 또 다른 원정을 준비하며 전진기지로 떠났다. [[george-washington|조지 워싱턴]]에 따르면 프랑스군과의 휴전 제안을 거절했고, 두케인 요새로 갈 군대를 모았다. 같은 해 [[charles-lee|찰스 리]]에게 다시 돌아오라고 했다.\n\n## 최후\n1755년 원정에서 [[george-washington|조지 워싱턴]]에게 프랑스가 떠나지 않으면 죽이겠다고 했고, 이견을 보인 병사를 쏘아 죽였다. [[kaniehtio|카니에티오]]가 모은 원주민들의 기습 속에 도망치다가 [[haytham-kenway|헤이덤 켄웨이]]에게 처치되었다. 죽기 전 헤이덤에게 우리는 전우라고 했고, 검을 더 적극적으로 휘둘렀다면 훨씬 나은 세상이 되었을 것이라고 했다. 헤이덤은 그의 반지를 빼내 [[charles-lee|찰스 리]]에게 끼워 주었다.",
        sources: [...at(AC3_P6, [130, 485], [517, 645]), ...at(AC3_P7, [400, 425], [745, 760], [875, 900], [1220, 1310]), ...at(AC3_P8, [240, 700], [990, 1000])]
      },
      {
        id: "kaniehtio", title: "카니에티오", category: "인물",
        aliases: [],
        summary: "모호크 족 여인. 1754~1755년 헤이덤 켄웨이와 함께 브라독에 맞섰고, 아들 라둔하게둔을 낳았다. 1760년 카나타세둔이 불탈 때 최후를 맞았다.",
        body: "## 개요\n1754년 [[silas-thatcher|사일러스 태처]]의 [[southgate-fort|사우스게이트 요새]]로 끌려가던 원주민 여인이다. 자막에 이름이 '카니에티오'로 표시된다. 따로 호위가 붙어 있었고, [[haytham-kenway|헤이덤]]은 그녀가 사일러스에게 매우 중요한 사람인가 보다고 했다. 헤이덤이 포로들을 도우러 왔다고 하자 풀어 달라고 했고, 요새 안에서 약속대로 풀려나자 달아났다.\n\n## 헤이덤과의 만남\n1754년 겨울 렉싱턴 외곽에서 문제를 일으키던 중 [[haytham-kenway|헤이덤]]에게 쫓겼다. 헤이덤에게 자신을 카니에티오라고 소개하며 그냥 지오라고 부르라고 했다. 헤이덤이 보여 준 부적의 문양을 다른 곳에서 본 적이 있지만 금기라서 말할 수 없다고 했다. 마을의 병사들이 일족을 땅에서 내쫓았으며 불독이라는 자가 지휘한다고 했고, 헤이덤과 함께 [[edward-braddock|에드워드 브라독]]을 죽이기로 했다. 헤이덤을 믿지 않는다고 하면서도 술집 싸움에서 다친 그를 지혈해 주었다. 브라독의 군대를 근처 강에서 습격하자며 동료들을 모으러 갔다.\n\n## 브라독 원정대\n1755년 아베나키 족, 레나피 족, 쇼니 족 등 브라독을 쫓아내고 싶어 하는 여러 부족 사람들을 모아 원정대를 기습했다. 어느 부족이냐는 헤이덤의 물음에 혼자라고 답했다. [[george-washington|조지 워싱턴]]이 헤이덤을 쏘자 워싱턴을 붙잡아 헤이덤이 브라독을 쫓게 했다.\n\n## 벽화가 그려진 동굴\n약속대로 헤이덤을 동굴로 데려갔다. 벽화는 이 세상을 만든 요티지손의 이야기라고 설명했고, 헤이덤과 입을 맞췄다.\n\n## 아들\n독백에 따르면 시간이 흘러 배 속에서 아이가 자랐고, 아이는 아버지를 닮았지만 이방인처럼 보이지 않았으며 마을 사람들은 그를 제 자식처럼 아꼈다. 카니에티오는 가끔 [[haytham-kenway|헤이덤]]이 그립고 그가 자기 방식대로 자신을 사랑했는지도 모르지만, 그의 눈은 세상을 정복하려는 야욕에 사로잡혀 있었고 그와 [[templars|템플 기사단]]이 세상 모든 것을 지배하게 될 거라고 믿었다고 회상했다. 가장 두려운 것은 언젠가 아들에게서도 그런 야욕을 발견하게 될지 모른다는 것이었다.\n\n## 최후\n1760년 [[kanatahseton|카나타세둔]]이 불타던 날, 무너진 집에 깔린 채 아들 [[ratonhnhaketon|라둔하게둔]]에게 어서 떠나라고, 마음 굳게 먹고 용감해져야 한다고, 언제까지나 네 곁에 있을 것이라고 했다. 마지막으로 '사랑한다'고 말했다.\n\n## 헤이덤의 말\n1778년 [[haytham-kenway|헤이덤]]은 코너에게 그녀가 자신을 어떻게 설명했을지, 그녀와 함께였다면 어떤 삶을 살았을지 늘 궁금했다고 했다. 그녀의 죽음을 듣고는 [[charles-lee|찰스 리]]에게 그런 명령을 내린 적이 없다고 했다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 살아 있는 모습으로 라둔하게둔을 깨웠다. 워싱턴이 권력에 미쳐 버렸다며 그를 막으려 홀을 훔치려다 실패했고, 그 때문에 동족들이 화를 입었다며 자신을 탓했다. [[clan-mother|원로]]가 대왕 버드나무 차를 만들려 하자 광기를 일으킨다며 반대하고 아들에게 절대 마시지 말라고 했다. 라둔하게둔에게 아버지가 죽기 전에 남긴 것을 건넸고, 마을을 불태우는 워싱턴에게 맞서다 쓰러졌다. 원로에 따르면 5개월 뒤에는 이미 죽은 뒤였다.",
        sources: [...at(AC3_P6, [960, 1015], [1180, 1195]), ...at(AC3_P7, [860, 1035], [1110, 1180], [1604, 1622]), ...at(AC3_P8, [86, 230], [570, 600], [690, 815]), ...at(AC3_P10, [17, 61], [740, 850]), ...at(AC3_P25, [418, 475]), ...at(AC3_TY1, [69, 1400], [1471, 1475])]
      },
      {
        id: "southgate-fort", title: "사우스게이트 요새", category: "장소",
        aliases: ["사우스게이트"],
        summary: "사일러스 태처가 책임지던 요새. 1754년 헤이덤 켄웨이 일행이 잠입해 포로들을 풀어 주었다.",
        body: "## 개요\n[[benjamin-church|벤자민 처치]]에 따르면 왕국군의 지휘관 [[silas-thatcher|사일러스 태처]]가 책임자로 있던 요새다. 사일러스의 부하는 백 명 정도로 절반 이상이 영국군이었고, 원주민 포로들이 갇혀 있었다.\n\n## 1754년\n[[haytham-kenway|헤이덤 켄웨이]] 일행은 영국군으로 변장해 포로를 실은 마차와 함께 정문을 통과했고, 몰래 포로들을 풀어 준 뒤 요새를 봉쇄한 병사들과 싸웠다. 사일러스는 벤자민 처치의 총에 죽었다.",
        sources: at(AC3_P6, [55, 70], [787, 1725])
      },
      {
        id: "george-washington", title: "조지 워싱턴", category: "인물",
        aliases: ["워싱턴"],
        summary: "1754년 에드워드 브라독의 야영지에 있던 영국군 장교. 1775년 애국자 측의 총사령관이 되었다.",
        body: "## 개요\n1754년 [[edward-braddock|에드워드 브라독]]의 야영지에서 한 병사에게 브라독 장군이 휴전 제안을 거절했다고 전했다. 브라독은 외교로는 해결이 안 되고 프랑스군에게 철수할 기회를 줄 뿐이라고 했다고 한다. 워싱턴은 병력을 나눠 너무 멀리 왔고 브라독이 충동적으로 행동해 병사들을 위험에 빠뜨릴까 걱정이라며, 불독의 아집 때문에 병사들의 가족에게 암울한 소식을 전하기는 싫다고 했다. 브라독이 두케인 요새로 갈 군대를 모으고 있으며 지휘막사에 계획의 사본이 있다고 했고, [[haytham-kenway|헤이덤 켄웨이]]가 이 대화를 엿듣고 지도를 훔쳤다.\n\n## 브라독 원정대\n1755년 원정 중 [[edward-braddock|브라독]] 곁에 있었고, 헤이덤 켄웨이가 브라독에게 총을 겨누자 헤이덤의 말을 쐈다. 이어 [[kaniehtio|카니에티오]]에게 붙잡혔다.\n\n## 총사령관 (1775년)\n1775년 6월 16일 필라델피아에서 중요한 소명을 맡겨 준 데 감사하며, 자신에게 부여된 자리를 자기 자신과 동일시하지 않는다는 점을 기억해 달라고 했다. [[samuel-adams|새뮤얼 애덤스]]는 그를 새로운 총사령관이라며 [[ratonhnhaketon|코너]]에게 소개했다. 렉싱턴에서 샘과 존을 구한 코너에게 자네 같은 사람이 더 많으면 좋겠다고 했고, [[charles-lee|찰스 리]]가 지휘관 자리에서 밀려난 것을 탐탁지 않아 한다고 했다.\n\n## 포지 계곡 (1777년)\n포지 계곡의 야영지에서 코너에게 보급품 운송대가 사라졌다며 감옥에서 출소한 배신자 [[benjamin-church|벤자민 처치]]가 관련이 있을 것이라고 했다. 코너가 찾아보겠다고 하자 왜 돕느냐고 물었다. [[haytham-kenway|헤이덤]]은 그가 참전한 전투가 거의 대부분 패배로 끝난 형편없는 지도자이며, 포지 계곡의 일만 봐도 알 수 있다고 했다.\n\n## 몬머스와 원주민 (1778년)\n코너에게 영국군의 행군 소식을 듣고 군대를 몬머스로 움직이겠다고 했다. 헤이덤이 그의 개인 서신을 읽어, 동맹을 맺은 현지인들이 영국군과 일한다는 보고를 받고 그들의 마을을 불태우고 몰살시키라는 편지를 보낸 사실이 드러났다. 14년 전의 일을 묻자 그건 7년 전쟁이었다고 했다. 몬머스 전투 뒤 찰스 리의 배신을 고하는 코너에게 일단 조사해 보겠다며, 제대로 알아보지도 않고 처리하면 적들보다 나을 것이 없다고 했다.\n\n## 웨스트포인트 (1780년)\n컬퍼 링에게서 웨스트포인트에 침입자가 있다는 보고를 받고, 몬머스 이후 자신을 외면한 코너에게 달리 믿을 사람이 없다며 [[benedict-arnold|베네딕트 아놀드]]를 지켜 달라고 부탁했다. 아놀드가 배반하고 달아나자 애국자의 영웅이 배신을 했다면 이제 누굴 믿을 수 있겠느냐고 했다.\n\n## 워싱턴 왕\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 홀을 손에 넣고 왕이 되어, 자기 힘의 근원이자 상징인 홀을 훔치려 한 카니에티오를 찾으려고 변경을 습격했다. 렉싱턴에서 라둔하게둔에게 정신 나간 야만인이 하나 더 있다며 자신의 이성은 그 어느 때보다 명료하다고 했고, [[israel-putnam|퍼트넘]] 장군과 아놀드 장군의 충성을 받은 뒤 카니에티오의 마을을 불태우고 카니에티오를 쓰러뜨렸다.\n\n## 피라미드\n뉴욕에 거대한 피라미드 모양의 궁전을 지었다. 해안에서 [[kanentokon|카나도곤]]에게 습격당해 겁에 질렸고, 홀을 주워 든 병사에게 다시는 손대지 말라고 했다. 시민들이 피라미드를 공격하자 내가 바로 시민이며 그들을 위해 일생을 희생해 자유를 쟁취했는데 아직도 반항한다며 이건 미친 짓이라고 했다.\n\n## 연설\n뉴욕의 피라미드 앞에서 시민들에게 전쟁의 황폐함과 식량 부족과 범죄는 [[thomas-jefferson|제퍼슨]]의 선동적인 살인자들이 꾸민 일이라며, 병사를 모집하고 함대를 구축해 영국을 습격하고 영국 사람들을 노예로 삼아 미합중국을 가장 강력한 군주의 나라로 만들겠다고 했다.\n\n## 선악과를 버리다\n[[tyranny-king-washington|워싱턴 왕의 폭정]]은 그의 손에 들어온 선악과가 보여 준 환상이었다. 현실로 돌아오자 코너에게 가져가라며 자신은 그걸 원하지 않는다고, 바위라도 묶어서 바다 밑바닥으로 던져 버리라고 했다. 이후 집무실에서 공화국의 중심에 선 강력한 사람이 왕의 이름을 받아야 한다는 의문의 남자의 제안을 조국에 닥칠 최악의 사태가 될 것이라며 거절했다.\n\n## 선악과를 얻다\n요크타운에서 사로잡은 장교로부터 뭔지 모를 매력이 있는 물건을 얻었지만, 그 장교가 누구인지는 기억하지 못했다. 그 사과가 만든 꿈 때문에 미쳐 버릴 것 같다며 코너를 찾아가 도움을 청했다.\n\n## 그 밖의 이야기\n벙커힐에서 코너가 [[john-pitcairn|핏케언]]에게서 가져온 편지에는 [[templars|템플 기사단]]이 그를 살해할 계획이 적혀 있었다. 1781년 무렵에는 찰스 리를 살려 두기로 했다. 2012년 [[shaun-hastings|션]]은 워싱턴과 제퍼슨 같은 사람이 노예를 부리면서 자유와 평등을 위해 평생을 바친 건 극도의 위선이라고 했고, 클레이가 워싱턴을 템플 기사단이라고 한 것은 워싱턴이 선악과와 접촉했던 일을 가리킨 것이라고 추측했다.",
        sources: [...at(AC3_P7, [1220, 1310]), ...at(AC3_P8, [243, 305], [555, 600]), ...at(AC3_P18, [1631, 1720]), ...at(AC3_P24, [232, 300], [472, 485]), ...at(AC3_P26, [1350, 1420], [2205, 2260]), ...at(AC3_P32, [20, 60], [1195, 1235]), ...at(AC3_TY1, [655, 720], [1256, 1440]), ...at(AC3_TY5, [743, 840], [1333, 1350]), ...at(AC3_TY6, [700, 840]), ...at(AC3_TY7, [1199, 1380]), ...at(AC3_TY8, [322, 481]), ...at(AC3_P20, [536, 1174]), ...at(AC3_P28, [13, 975]), ...at(AC3_P23, [23, 1294]), ...at(AC3_P27, [2160, 2382])]
      },
      {
        id: "ratonhnhaketon", title: "라둔하게둔", category: "인물",
        aliases: ["코너"],
        summary: "카니에티오와 헤이덤 켄웨이의 아들. 1760년 카나타세둔이 불타며 어머니를 잃었고, 1769년 아킬레스의 제자가 되어 '코너'라는 이름을 얻었다.",
        body: "## 개요\n[[kaniehtio|카니에티오]]의 아들이다. 카니에티오의 독백에 따르면 아버지를 닮았지만 이방인처럼 보이지는 않았고, 마을 사람들은 그를 제 자식처럼 아꼈다. 카니에티오는 이어 가끔 [[haytham-kenway|헤이덤]]이 그립다고 하며, 언젠가 아들에게서도 헤이덤과 같은 야욕을 발견하게 될까 두렵다고 했다.\n\n## 1760년\n[[kanatahseton|카나타세둔]]에서 친구들과 숨바꼭질을 하다가 [[william-johnson|윌리엄 존슨]], [[benjamin-church|벤자민 처치]], [[charles-lee|찰스 리]], [[thomas-hickey|토마스 힉키]]에게 붙잡혔다. 마을의 위치를 묻는 찰스의 얼굴에 침을 뱉었고, 목을 졸린 뒤 이름을 물어 찰스 리라는 답을 듣고는 그래야 찾을 테니까라고 했다. 정신을 잃었다 깨어나 돌아와 보니 마을이 불타고 있었고, 무너진 집에 깔린 어머니를 구하려 했지만 누군가에게 끌려 나왔다.\n\n## 1769년\n9년 뒤 친구 [[kanentokon|카나도곤]]에게 나무 오르는 법과 사냥을 가르쳤다. 이주해 오는 사람들이 점점 가까워진다며 우리가 움직이지 않으면, 싸우지 않으면 또 그런 일이 일어날 것이라고 했다. 사냥 중 곰에게 쫓기던 카나도곤을 구했다.\n\n## 주노와 문양\n1769년 [[clan-mother|원로]]가 건넨 구슬로 [[juno|주노]]를 만났다. 주노는 그를 수호자라 부르고 특별한 혈통이라며 성소를 보호해야 한다고 했고, 그를 가르칠 사람이 있다며 한 문양을 보여 주었다. 라둔하게둔은 계곡 바깥의 사람들이 돌아올 것이라며 가만히 기다리지 않겠다고 했고, 원로는 그를 보내 주며 동쪽에서 어머니를 도와준 남자가 만든 그 문양을 보았다고 알려 주었다.\n\n## 아킬레스의 제자\n1769년 집을 떠나 [[achilles|아킬레스]]를 찾아갔다. 회상에 따르면 집을 나와 산다는 건 생각보다 훨씬 힘들었고, 마을 사람들은 그가 원해서 이 길을 선택했다고 생각했지만 그것은 선택이 아닌 의무였으며 자신이 아니면 누가 하겠느냐고 여겼다. 거듭 쫓겨나면서도 떠나지 않았고, 밀렵꾼들에게서 그를 구한 아킬레스에게 받아들여졌다. [[templars|템플 기사단]]은 죽어야 한다며 자신의 아버지도 그러냐고 물었고, 아킬레스는 특히 그의 아버지가 모든 것을 총괄한다고 답했다.\n\n## 코너\n1770년 [[boston|보스턴]]에서 아킬레스가 그에게 '코너'라는 이름을 붙여 주었다. 의사당 앞에서 아버지 [[haytham-kenway|헤이덤]]을 처음 보았고, 발포 사건 뒤 수배되었다가 [[samuel-adams|새뮤얼 애덤스]]의 도움으로 빠져나왔다. 거짓말에 거짓말로 대응하는 것은 옳지 않다며 더 정직한 방법이 있을 것이라고 했다.\n\n## 숨긴 칼\n1770년 [[achilles|아킬레스]]에게서 템플 기사단과 맞서게 될 때 필요할 것이라며 숨긴 칼 한 쌍을 받았다. 강에 빠진 [[terry|테리]]를 구해 농장 근처에 제재소가 들어서게 했고, [[robert-faulkner|로버트 폴크너]]를 만나 [[aquila|아킬라]]를 수리했다.\n\n## 형제단\n회상에 따르면 몇 년 동안 공부와 훈련, 일을 하며 템플 기사단과 찰스 리, 아버지에 대해 배웠고, 인내와 자제를 익혔다. 1773년 아킬라의 첫 항해에서 [[benjamin-church|벤자민 처치]]를 다시 만났다. 돌아온 뒤 아킬레스에게서 로브를 받고 형제가 된 것을 환영받았다.\n\n## 윌리엄 존슨을 쫓다\n1773년 [[kanentokon|카나도곤]]에게서 윌리엄 존슨이 마을 땅을 팔려 한다는 소식을 듣고, 저택 앞 기둥에 도끼를 박아 넣으며 부족은 이렇게 전쟁의 시작을 알린다고 했다. [[achilles|아킬레스]]에게서 로프 다트를 받았다. 보스턴에서 [[samuel-adams|새뮤얼 애덤스]]와 노예 문제로 논쟁했고, [[stephane-chapheau|스테판 샤포우]]를 도와 그의 충성을 얻었다.\n\n## 보스턴 차 사건과 윌리엄 존슨의 최후\n1773년 자유의 아들들과 함께 그리핀즈 와프의 배에서 차 상자를 바다에 버렸고, 부두 건너편의 존슨, [[john-pitcairn|핏케언]], 찰스 리를 보며 마지막 상자를 던졌다. 아킬레스에게 존슨을 죽일 필요는 없었다고 했지만, 1774년 존슨이 돈을 가지고 돌아와 장로들을 위협하자 그를 처치했다. 죽어 가는 존슨에게 '얼굴 없는 자가 당신이 찾던 평화를 가져다주기를'이라고 말했다.\n\n## 렉싱턴과 콩코드\n1775년 [[paul-revere|폴 리비어]]와 함께 말을 타고 영국군의 진군을 알렸고, 렉싱턴에서 [[samuel-adams|새뮤얼 애덤스]]에게 핏케언이 그를 죽이려 한다고 경고했다. 콩코드에서는 민병대를 지휘해 다리를 지켜 냈다. 같은 해 필라델피아에서 [[charles-lee|찰스 리]]와 다시 마주쳤지만, 찰스는 그를 알아보지 못했다. 애덤스는 그에게 새로운 총사령관 [[george-washington|조지 워싱턴]]을 소개했다.\n\n## 존 핏케언의 최후\n1775년 벙커힐 전투에서 영국 배들을 무력화한 뒤 몰튼 힐로 정면 돌파해 [[john-pitcairn|존 핏케언]]을 처치했다. 사람들에게는 자유의지가 있다고 했고, 핏케언의 편지에서 워싱턴 사령관 살해 계획을 찾아냈다.\n\n## 토마스 힉키를 쫓다\n1776년 [[benjamin-tallmadge|벤자민 탤미지]]의 도움으로 뉴욕에서 워싱턴 암살 음모를 꾸미는 [[thomas-hickey|토마스 힉키]]를 쫓아 붙잡았지만, 화폐 위조 혐의로 힉키와 함께 체포되었다. 아킬레스와는 서로 칭찬에 인색하게 티격태격했다.\n\n## 브라이드웰과 공개 처형\n1776년 브라이드웰 감옥에서 [[mason-weems|메이슨 윔즈]]의 도움으로 탈출했지만 힉키와 찰스 리에게 다시 붙잡혀 워싱턴 살해 피의자로 몰렸다. 공개 처형장에서 풀려난 뒤 워싱턴을 노리던 힉키를 처치했다. 아킬레스는 워싱턴에게 템플 기사단에 대해 말하지 말라고 했다.\n\n## 헤이덤과의 휴전\n1777년 겨울 아킬레스와 언쟁 끝에 워싱턴에게 템플 기사단에 대해 알리기로 하고 포지 계곡으로 갔다. 사라진 보급품과 벤자민 처치를 쫓다가 아버지 [[haytham-kenway|헤이덤]]을 만나 휴전하고 함께 처치를 추적했다. 헤이덤이 처치의 부하를 쏘자 그를 죽일 필요는 없었다고 했다.\n\n## 벤자민 처치의 최후\n1778년 헤이덤과 함께 뉴욕의 양조장을 거쳐 아킬라로 처치를 쫓았다. 헤이덤에게 어머니가 찰스 리에게 살해당했다고 말하며 용서할 생각은 없다고 했다. 처치를 처치하며, 네 말은 진심일지 모르나 그렇다고 진실이 될 수는 없다고 했다.\n\n## 깨진 믿음\n1778년 아킬레스에게 사과하고 아버지와 힘을 합치려 했지만, 헤이덤이 포로들을 죽이고 워싱턴의 마을 공격 명령을 폭로하자 두 사람 모두에게 자신을 따르든지 대적하라고 경고했다. 찰스 리에게 속은 친구 [[kanentokon|카나도곤]]이 덤비자 어쩔 수 없이 그를 처치했다. 몬머스 전투에서 퇴각하는 병사들을 엄호했고, 찰스 리를 살려 두려는 워싱턴에게 이것이 마지막 선물이 될 것이라고 했다.\n\n## 아버지의 최후\n1781년 체서피크만에서 [[comte-de-grasse|그라세 제독]]을 도와 영국 함선을 막고, 그 대가로 받은 배들로 조지 요새를 포격하게 했다. 요새에서 찰스 리 대신 아버지 [[haytham-kenway|헤이덤]]과 맞서 그를 처치했고, '안녕히, 아버지'라고 말했다.\n\n## 찰스 리의 최후와 부적\n1782년 헤이덤의 장례식에서 붙잡혔다가 벗어나 찰스 리를 쫓았고, 내륙의 한 술집에서 그를 처치해 부적을 손에 넣었다. 왜 계속 싸우느냐는 찰스에게 아무도 그러지 않으니까라고 답했다. 이후 동족이 떠난 카나타세둔에서 주노의 말을 듣고, 농장 묘지의 'JNO. DAVENPORT' 묘비 아래에 부적을 묻었다.\n\n## 에필로그\n1783년 카나타세둔의 옛 자리에서 만난 사냥꾼에게서 동족들이 서쪽으로 떠났으며 뉴욕에서 온 사람들이 의회에서 토지 소유권을 인정받았다는 말을 들었다. 뉴욕의 부두에서 영국군이 떠나는 것을 환호하는 군중 속에 서서, 노예들이 팔려 가는 광경을 말없이 바라보았다.\n\n## 베네딕트 아놀드\n1780년 워싱턴의 부탁으로 다시는 부탁하지 말라고 하면서도 웨스트포인트에 가서 [[benedict-arnold|베네딕트 아놀드]]를 노린 스파이들을 처치했다. 이후 아놀드가 웨스트포인트를 영국군에게 넘기려 한 사실을 밝혀내고 요새를 지켰지만, 아놀드는 달아났다. 워싱턴에게 뿌린 대로 거두게 될 것이라고 했다.\n\n## 아킬레스의 죽음\n아킬레스의 부탁으로 영지 가장자리 동굴에서 최초의 식민지 암살자 존 드 라 투어의 갑옷을 찾아왔고, 아킬레스는 언젠가 그 갑옷을 넘겨주겠다고 했다. 아킬레스가 의자에 앉은 채 숨을 거두자 [[timothy|티모시 신부]]에게 장례식을 부탁하고 직접 무덤을 팠으며, 아킬레스가 남긴 편지를 받았다. 무덤 앞에서 당신이 자랑스러워할 사람이 되겠다고 했다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 숲에서 깨어나 살아 있는 어머니와 함께 워싱턴 왕의 군대로부터 콩코드와 렉싱턴의 사람들을 지켰다. 워싱턴이 자신이 알던 사람이 아니라며 혼란스러워했고, 마을이 불탈 때 워싱턴에게 쓰러졌다. 5개월 뒤 원로의 말을 듣고 대왕 버드나무에 올라 차를 마셨다.\n\n## 늑대의 힘\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서 대왕 버드나무 차로 늑대의 힘을 얻어 늑대 무리를 부르게 되었다. 붙잡힌 모호크 전사를 구했지만 그 사이 원로가 아놀드의 부하들에게 죽었고, 원로의 유언대로 아놀드를 처치했다. 그 직후 [[israel-putnam|퍼트넘]]에게 붙잡혀 보스턴으로 끌려갔다.\n\n## 독수리의 힘\n보스턴 감옥에서 빠져나와 카나도곤을 구했고, 카나도곤 대신 차를 마셔 독수리의 힘을 얻었다. 새뮤얼 애덤스를 도와 [[benjamin-franklin|프랭클린]]을 붙잡았다.\n\n## 곰의 힘\n뉴욕 앞바다에서 폴크너에게 할아버지 [[edward-kenway|에드워드]]가 거친 선원들과 바다를 누볐다고 들었다고 했다. 아킬라를 적의 기함에 들이받은 뒤 카나도곤이 죽자 다시 차를 마셔 곰의 힘을 얻었고, 그 뒤 눈의 색이 변했다. 피라미드를 공격한 [[thomas-jefferson|제퍼슨]]의 반란군이 후퇴하도록 도왔다.\n\n## 선악과를 바다에\n워싱턴 왕의 폭정은 워싱턴이 손에 넣은 선악과가 보여 준 환상이었다. 환상 속에서 워싱턴을 쓰러뜨린 뒤 선악과를 잡으라는 자신의 환영 앞에서 손을 뻗었다가 현실로 돌아왔고, 누구도 절대적인 힘을 소유할 수는 없다며 워싱턴에게서 받은 선악과를 아킬라에 싣고 가 바다에 던졌다.\n\n## 리버레이션\n1777년 무렵 뉴욕에서 아킬레스에게 이야기를 들었다며 [[aveline|아블린]]과 함께 왕당파 장교 [[george-davidson|데이비드슨]]을 쫓았다. [[assassins|형제단]]의 수단과 방법이 늘 옳다고 생각하느냐는 아블린의 물음에 자신의 손을 믿는다고 답했다.\n\n## 켄웨이 라인 (어쌔신 크리드 IV)\n[[abstergo|앱스테르고]] 엔터테인먼트의 [[olivier-garneau|올리비에 가노]]는 샘플 17 프로젝트의 켄웨이 라인 이야기를 듣고 헤이덤이냐 코너냐고 물었다.\n\n## 시장 분석 (어쌔신 크리드 IV)\n템플 기사단이 운영하는 앱스테르고가 만든 기록이다. 2013년 3월 23일 앱스테르고의 시장 분석은 라둔하게둔의 어린 시절에 순수한 매력이 있다고 보았지만, 모호크 문화와 언어가 일반 관객에게 문제가 될 거라고 했다. '코너 켄웨이'라는 이름은 일반 관객에게 너무 낯설다며 지워져 있고, 이 인물을 쓰지 않기로 했다.",
        sources: [...at(AC3_P10, [17, 1792]), ...at(AC3_P12, [50, 522]), ...at(AC3_P13, [22, 2233]), ...at(AC3_P14, [49, 1726]), ...at(AC3_P16, [12, 1213]), ...at(AC3_P17, [39, 1305]), ...at(AC3_P18, [14, 1775]), ...at(AC3_P20, [13, 1174]), ...at(AC3_P21, [13, 805]), ...at(AC3_P22, [12, 1785]), ...at(AC3_P24, [15, 1070]), ...at(AC3_P25, [405, 1543]), ...at(AC3_P26, [11, 2292]), ...at(AC3_P28, [13, 1475]), ...at(AC3_P29, [14, 1585]), ...at(AC3_P31, [13, 335]), ...at(AC3_P32, [20, 1247]), ...at(AC3_P35, [498, 640], [725, 1080]), ...at(AC3_TY1, [69, 1994]), ...at(AC3_TY2, [17, 1640]), ...at(AC3_TY3, [275, 2108]), ...at(AC3_TY5, [440, 1440]), ...at(AC3_TY7, [1160, 1405]), ...at(ACL_P9, [125, 784]), ...at(AC4_P2, [331, 338]), ...at(AC4_P28, [960, 1050])]
      },
      {
        id: "kanentokon", title: "카나도곤", category: "인물",
        aliases: [],
        summary: "라둔하게둔의 친구. 1778년 찰스 리의 말에 속아 코너에게 덤볐다가 처치되었다.",
        body: "## 개요\n[[ratonhnhaketon|라둔하게둔]]의 친구다. 1760년 [[kanatahseton|카나타세둔]]에서 라둔하게둔을 불러 숨바꼭질을 했다. 1769년에는 라둔하게둔에게서 나무 오르는 법과 사냥을 배웠고, 곰에게 쫓기다가 라둔하게둔에게 구조되었다. 자신이 훌륭한 사냥꾼은 못 될 것 같다고 했지만 많은 사냥감을 잡아 좋은 스승을 둔 덕이라고 했다.\n\n## 최후 (1778년)\n[[charles-lee|찰스 리]]를 따라 다른 사람들과 함께 땅을 빼앗으려는 자들을 몰아내러 나섰다. 찰스 리에게서 애국자들이 동족을 없애려 하고 코너가 그들을 돕는다는 말을 듣고, 쫓아온 코너가 동족을 배신했다며 칼을 들고 덤볐다가 코너에게 처치되었다. 죽기 전 찰스 리가 애국자들의 계획을 폭로하러 몬머스로 갔으며, 혁명이 끝나고 영국의 왕이 승리하면 우리는 안전할 것이라고 했다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 샘 [[samuel-adams|애덤스]]의 반란에 참여했다가 노예를 풀어 주려다 붙잡혀 [[boston|보스턴]] 감옥에 갇혔다가 라둔하게둔에게 구출되었다. [[george-washington|워싱턴]]을 쓰러뜨리려면 정령의 힘이 필요하다며 차를 마시려 했지만 라둔하게둔이 대신 마셨다.\n\n## 보스턴 넥\n애덤스와 함께 보스턴 넥으로 갔다가 [[israel-putnam|퍼트넘]]의 함정에 빠져 붙잡혔고, 손가락이 잘렸다. 퍼트넘에게 고문당하다 인질로 끌려 나왔지만 라둔하게둔이 퍼트넘을 처치해 구출되었고, [[aquila|아킬라]]를 타고 뉴욕으로 향했다.\n\n## 죽음 (워싱턴 왕의 폭정)\n뉴욕의 해안에서 [[benjamin-franklin|프랭클린]] 앞에 나타난 워싱턴을 덮쳐 토마호크로 내리치려 했지만, 병사들의 총검과 총탄에 쓰러져 숨을 거두었다. 프랭클린에 따르면 그는 자신이 한 일을 속죄하고 싶어 했고, 프랭클린의 생명을 살렸으며 워싱턴을 거의 죽일 뻔했다.\n\n## 땅을 둘러싼 소식 (1773~1774년)\n백인들이 와서 마을의 땅을 팔 것이고 연맹의 동의도 얻었다며 마을을 떠나라고 했다는 소식을 코너에게 전했다. 이후 [[william-johnson|윌리엄 존슨]]이 땅을 살 돈을 가지고 돌아와 장로들과 만나고 있다며, 장로들에게 거절하라고 했지만 코너가 개입하지 않으면 그의 뜻대로 될 것 같다고 했다.",
        sources: [...at(AC3_P10, [103, 470], [857, 1792]), ...at(AC3_P26, [1625, 1835]), ...at(AC3_TY3, [337, 640]), ...at(AC3_TY4, [82, 100], [700, 720], [1464, 1601]), ...at(AC3_TY5, [735, 840]), ...at(AC3_P16, [12, 820]), ...at(AC3_P17, [740, 1305])]
      },
      {
        id: "kanatahseton", title: "카나타세둔", category: "장소",
        aliases: [],
        summary: "라둔하게둔과 카니에티오가 살던 마을. 1760년 불탔다.",
        body: "## 개요\n어쌔신 크리드 III 화면에 '시퀀스 4 카나타세둔 1760년'으로 표시되는 마을로, [[kaniehtio|카니에티오]]와 아들 [[ratonhnhaketon|라둔하게둔]]이 살았다. 카니에티오는 아이들에게 계곡 너머로는 가지 말라고 했다.\n\n## 1760년\n[[charles-lee|찰스 리]] 일행은 숲에서 라둔하게둔을 붙잡아 장로들에게 물을 것이 있다며 마을의 위치를 물었다. 같은 날 마을이 불탔고, 카니에티오는 무너진 집 안에서 최후를 맞았다.\n\n## 성지\n[[clan-mother|원로]]에 따르면 마을은 성지에 있으며, 마을 사람들은 성지의 존재를 숨기는 것을 무엇보다 중요한 의무로 여겨 숲을 벗어나지 않고 다른 카니아게하가의 전쟁에도 함께하지 않았다.\n\n## 떠난 사람들\n1782년 이후 코너가 돌아왔을 때 마을은 텅 비어 있었고, 집 안에는 구슬이 든 상자만 남아 있었다. 코너는 믿었던 자들이 동족들을 쫓아냈다고 했고, [[juno|주노]]는 코너가 동족들의 목적을 이루어 냈다고 했다.\n\n## 1783년\n사냥꾼에 따르면 마을 사람들은 서쪽으로 떠난 지 좀 되었고, 뉴욕에서 온 사람들이 의회에서 이곳의 토지 소유권을 인정받았다.",
        sources: [...at(AC3_P10, [78, 850]), ...at(AC3_P12, [50, 110]), ...at(AC3_P29, [1320, 1452]), ...at(AC3_P31, [140, 200])]
      },
      {
        id: "clan-mother", title: "원로", category: "인물",
        aliases: [],
        summary: "카나타세둔의 원로. 성지를 숨기는 의무를 지켜 왔고, 1769년 라둔하게둔을 마을에서 떠나보냈다.",
        body: "## 개요\n[[kanatahseton|카나타세둔]]의 원로로, 어쌔신 크리드 III 자막에 '원로'로 표시된다. [[ratonhnhaketon|라둔하게둔]]은 그녀를 '족장님'이라 부르며, 1769년 그는 족장님이 오늘 밤에 쓸 재료를 모아 오라고 했다고 말했다.\n\n## 성지와 구슬\n1769년 라둔하게둔에게 마을이 성지에 있으며 그 존재를 숨기는 것이 무엇보다 중요한 의무였다고 알려 주었다. 상자에서 꺼낸 구슬을 '문'이라며 건넸고, 라둔하게둔은 그것으로 [[juno|주노]]를 만났다.\n\n## 라둔하게둔을 보내다\n주노가 보여 준 문양을 그린 라둔하게둔에게, 이 땅을 지키겠다고 맹세했지만 세상은 변해 가고 평생 숨어 지낼 수는 없다며 그를 보내 주었다. 동쪽으로 가면 원하던 것을 찾을 것이며, 그곳에서 라둔하게둔의 어머니를 도와준 남자가 만든 그 문양을 보았다고 했다. 고귀한 마음을 가졌지만 너무 기대하지는 말라고 당부했다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 [[george-washington|워싱턴]] 왕의 군대에 맞서려면 대왕 버드나무의 힘이 있어야 살아남는다며 전사들에게 차를 만들게 했고, 반대하는 [[kaniehtio|카니에티오]]와 다투었다. 5개월 뒤 동굴에서 깨어난 라둔하게둔에게 어머니는 죽었다며 대왕 버드나무에 올라 그 정수를 마시라고 했다.\n\n## 죽음 (워싱턴 왕의 폭정)\n[[benedict-arnold|아놀드]]의 부하들이 라둔하게둔의 뒤를 따라와 습격하자 쓰러졌다. 라둔하게둔에게 차의 힘을 존중하라며 어머니의 걱정은 현명했다고 하고, 먼저 아놀드를, 그다음 워싱턴을 죽이라는 말을 남기고 숨을 거두었다.\n\n## 찰스 리 (1778년)\n코너에게 분출하는 물, 곧 찰스 리라고 불리는 사람이 [[kanentokon|카나도곤]]과 다른 사람들을 데려가 땅을 빼앗으려는 자들을 몰아내러 갔다고 전했다.",
        sources: [...at(AC3_P12, [50, 160], [420, 522]), ...at(AC3_TY1, [1041, 1100], [1444, 1620]), ...at(AC3_TY2, [679, 740]), ...at(AC3_P26, [1312, 1835])]
      },
      {
        id: "achilles", title: "아킬레스", category: "인물",
        aliases: [],
        summary: "외딴 저택에 사는 노인. 1769년 라둔하게둔을 받아들여 암살자로 훈련시키고 '코너'라는 이름을 붙여 주었으며, 농장과 모든 것을 코너에게 남기고 숨을 거두었다.",
        body: "## 개요\n외딴 저택에 사는 노인으로, 지팡이를 짚고 다닌다. [[clan-mother|원로]]가 [[ratonhnhaketon|라둔하게둔]]에게 동쪽에서 그 문양을 보았다고 한 곳이 이 저택이다. 저택은 언제 무너져도 이상하지 않을 만큼 낡았지만, 고쳐서 뭐 하느냐며 재료도 없다고 했다.\n\n## 라둔하게둔을 받아들이다\n1769년 훈련시켜 달라고 찾아온 라둔하게둔을 거듭 쫓아냈다. 영웅이 되어 세상을 구하고 싶겠지만 그러다 죽는 수가 있고 세상은 변했다고 했다. 밤에 저택을 노린 밀렵꾼들이 라둔하게둔을 덮치자 그들을 처치했다. 라둔하게둔이 말하는 정령이 [[ezio|에지오]]가 봉인을 풀었을 때부터 몇 세기 동안 [[assassins|암살단]]을 괴롭혔다고 하며, 암살단과 [[templars|템플 기사단]]에 대해 들려주었다. 지하실의 로브 앞에서 라둔하게둔을 훈련시켜 주겠다고 했다.\n\n## 템플 기사단에 대해\n템플 기사단은 항상 조종하기를 원하며, 식민지에서 과거를 버리고 새로 시작할 기회를 발견해 영국을 지지한다고 했다. 라둔하게둔의 아버지가 모든 것을 총괄하는 사람이라고 했다. 라둔하게둔의 회상에 따르면 템플 기사단의 우두머리가 그의 아버지라는 것을 알려 준 사람도 아킬레스였다.\n\n## 코너\n1770년 [[boston|보스턴]]에 가서, 원주민보다는 스페인이나 이탈리아 사람으로 보이는 게 낫고 어느 쪽이든 자신보다는 잘 어울릴 것이라며 라둔하게둔에게 '코너'라는 이름을 붙여 주었다. 때로는 '사실'과 '진실'이 다를 수도 있다고 했다. 이어 의사당 앞에서 [[haytham-kenway|헤이덤]]을 알아보고 라둔하게둔에게 그와 같이 있던 자를 쫓게 했다. [[samuel-adams|새뮤얼 애덤스]]에게 코너를 보스턴에서 탈출시켜 달라고 부탁했다.\n\n## 형제단의 칭호\n1770년 코너에게 숨긴 칼 한 쌍을 주었다. 장부의 옛 기록은 열병이 생기기 전, 템플 기사단이 오기 전, 모든 게 틀어지기 전의 것이라고 했다. 1773년 코너에게 로브를 입히며, 예전 같았으면 의식을 치렀겠지만 우리는 그런 것에 연연하는 성격이 아니라고, 필요한 능력과 분명한 목적의식을 갖추었으니 칭호를 내려 주겠다며 형제가 된 것을 환영한다고 했다.\n\n## 공개 처형 (1776년)\n처형장의 군중 속에서 코너에게 넌 혼자가 아니라고 했고, 풀려난 코너에게 도끼를 건넸다. 필라델피아에서 결말이 안 좋을 줄 알았지만 여기까지 해낼 줄은 몰랐다고 하며, [[george-washington|워싱턴]]에게 템플 기사단에 대해 말하면 의심 때문에 모든 것이 무너지고 [[charles-lee|찰스 리]]가 공격할 것이라며 그에게 말하지 말라고 했다.\n\n## 코너와의 언쟁 (1777년)\n코너가 워싱턴에게 템플 기사단에 대해 모두 알리기로 하자 반대하며 매일 언쟁을 벌였다. 암살자는 은밀하게 움직여야 한다고 했고, 템플 기사단이 나라를 휘어잡는 것을 손 놓고 지켜만 보았다는 코너에게 그를 만류한 것은 그가 아무것도 몰랐기 때문이고 삶은 동화와는 달라서 모두가 행복해질 수는 없다고 했다.\n\n## 코너의 사과 (1778년)\n코너의 사과에 그의 말은 냉혹하지만 진실을 담고 있었다며, 템플 기사단에게 주도권을 넘겨주고 말아 조직에 죄를 지었다고 했다. 코너가 아버지와 힘을 합치자고 하자, 헤이덤이 들어는 주겠지만 이해하고 동의하겠느냐고 했다.\n\n## 병상 (1781년)\n1781년 병상에 누워, 워싱턴이 리를 살려 두었다는 코너에게 그가 살아 있는 한 모두가 위험하며 네 아버지도 마찬가지라고 했다. 형제단을 위해서가 아니라 네 동족과 템플 기사단에게 위협받는 모든 이들을 위해서라도 둘 다 처치해야 한다며, 한낱 감정 때문에 모든 노력을 수포로 돌리지 말라고 했다.\n\n## 농장의 기록\n코너에게 미래의 세대는 우리가 살았던 시대를 세밀하게 조사하지 않을까 싶다며, 농지 주변에 일어나는 일들을 기록해 두면 사람들이 이 변화의 시대를 어떻게 살았는지에 대한 생생한 이야기가 될 테니 가치가 있을 것이라고 했다.\n\n## 암살자의 갑옷\n영지의 가장자리 동굴에 있는 상자를 가져다 달라며, 직접 가고 싶지만 늙은 몸으로는 힘들다고 했다. 오직 자신만이 찾을 수 있는 곳에 보관했지만 너무 오랜 시간이 지났다고 했다. 상자 속 옷은 식민지에 왔던 최초의 암살자인 존 드 라 투어의 갑옷으로, 한때는 자신이 입기도 했다며 그 갑옷을 입고 좋은 일도 무척 괴로운 일도 있었다고 했다. 이 갑옷은 형제단의 역사를 상징하며 오랫동안 이 땅의 사람들을 지켜 왔다는 증거이니, 언젠가 코너에게 넘겨줄 생각이고 이것을 잘 지켜 내는 것이 코너의 의무라고 했다. 이후 벽난로 선반 위에 걸어 둘 그림이 뉴욕의 집에 있다며 큰 화재로 없어졌을 수도 있지만 가져다 달라고 했다.\n\n## 죽음\n코너가 그림을 가져왔을 때 아직은 아니라며 거들지 않았다. 코너가 돌아왔을 때 의자에 앉은 채 숨을 거둔 뒤였고, 코너는 [[timothy|티모시 신부]]에게 그가 평화롭고 품위 있게 눈을 감았다고 전했다. 남긴 편지에서 직접 작별을 고하고 싶었지만 시간이 기다려 주지 않았다며 이 땅과 모든 것을 코너에게 남긴다고 했다. 이곳의 집단은 장차 국가의 축소판이 될 수 있지만 크고 강해질수록 분열하기 쉽고 지키기 어려워진다며, 코너의 변함없는 끈기와 정직함 때문에 코너는 한 사람이 질 수 있는 이상의 책임을 지게 되었지만 다름 아닌 코너라면 가능하다고 했다. 코너 덕분에 모든 것을 잃어버리지 않았다는 희망을 가지게 되었다며, 자신의 몸은 강이 내려다보이는 언덕 위에 묻어 달라고 했다. 장례식에서 티모시 신부가 그를 기렸고, 코너는 당신이 자랑스러워할 사람이 되겠다고 했다.\n\n## 그 밖의 이야기\n코너에게 승표, 곧 로프 다트를 보여 주며 샤오 윤에게 공급받은 도구 가운데 하나라고 했다. 존슨을 처치한 뒤 성취감을 느낄 줄 알았는데 후회만 남는다는 코너에게 세상에 가벼운 목숨은 없으니 그래야 한다고 하고, 진정한 자유를 얻으려면 템플 기사단을 모두 제거해야 하며 그의 아버지까지도 그렇다고 했다. 찰스 리나 아버지를 추적하는 동안 폴 리비어나 렉싱턴과 콩코드의 사람들은 어찌 되겠느냐며, 그의 투쟁이 곧 식민지 주민들의 투쟁이니 하나를 구하면 다른 하나도 구하는 셈이라고 했다.",
        sources: [...at(AC3_P13, [118, 905], [905, 1340], [1430, 1445]), ...at(AC3_P14, [49, 117], [547, 580], [1648, 1726]), ...at(AC3_P22, [1318, 1325], [1655, 1730]), ...at(AC3_P24, [50, 145]), ...at(AC3_P26, [71, 150]), ...at(AC3_P28, [74, 175]), ...at(AC3_P35, [137, 170], [190, 230], [498, 640], [725, 1080]), ...at(AC3_P16, [12, 820]), ...at(AC3_P18, [14, 1068]), ...at(AC3_P21, [13, 805])]
      },
      {
        id: "samuel-adams", title: "새뮤얼 애덤스", category: "인물",
        aliases: ["애덤스", "샘"],
        summary: "보스턴의 인물. 1770년 아킬레스의 부탁으로 코너를 보스턴에서 탈출시켰다.",
        body: "## 개요\n1770년 [[achilles|아킬레스]]의 부탁으로 [[ratonhnhaketon|코너]]를 [[boston|보스턴]]에서 탈출시켰다. 인쇄업자는 그를 '샘'이라고 불렀다.\n\n## 코너를 돕다\n의사당 일로 수배된 코너에게 수배 전단지를 없애게 하고, 돈을 받으면 우리 편이 될 [[cyrus|사이러스]]를 매수해 범인이 창백한 피부의 중년 신사라는 소문을 퍼뜨리게 했다. 검문소를 피해 석공들이 도시 지하에 깔아 둔 터널로 코너를 이끌었고, 인쇄업자에게 부탁해 코너의 악명을 줄였다. 항구에서 항만 관리소장에게 말하면 코너를 고향으로 데려다줄 것이라고 했다.\n\n## 거짓말에 대해\n코너가 거짓말에 거짓말로 대응하는 것이라며 불편해하자, 놈들이 먼저 시작했고 자신은 그저 이용하는 방법을 알려 준 것뿐이라고 했다. 자신도 코너만 할 때는 그랬으니 더 성장하게 될 것이라고 했다.\n\n## 1773년\n[[william-johnson|윌리엄 존슨]]을 찾는 [[ratonhnhaketon|코너]]를 [[william-molineux|윌리엄 몰리뉴]]와 [[stephane-chapheau|스테판 샤포우]]에게 소개했다. 노예를 부리느냐는 코너의 말에 슈리는 문서상으로는 자유의 몸이라며, 우선 우리의 권리를 지키는 데 집중해야 다른 문제에도 신경 쓸 수 있다고 했다. 존슨이 밀수로 번 돈으로 땅을 인수하려 한다며 코너에게 부두로 가서 차를 수몰시키라고 했다.\n\n## 다과회\n1773년 '이 회의는 조국을 구하기 위해 더 이상 할 수 있는 일이 없소'라는 신호와 함께 자유의 아들들을 이끌고 그리핀즈 와프의 배에서 차를 바다에 버렸다. 자유의 아들들은 영국에 경고를 보내고 코너는 윌리엄 존슨의 자금을 박탈하는 것이라며 코너에게 지휘를 맡겼다.\n\n## 여론 (1775년)\n렉싱턴에서 처음 총을 쏜 사람이 왕당파였다는 소식을 신문으로 퍼뜨려야 한다고 했다. 처음 쏜 사람이 누구인지는 아무도 모른다는 코너에게, 대중이 이것이 정당방위라고 믿게 하지 않으면 반역이 된다며 이 전쟁은 가슴과 이성 속에서도 싸워야 하고 생명을 구하기 위한 약간의 연극은 부정한 것이 아니라고 했다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 [[george-washington|워싱턴]]이 변하자 두 번째 반란을 이끌었다. 화약이 떨어지자 보스턴을 떠나기 전에 동지들을 풀어 주려 했고, 라둔하게둔에게 [[benjamin-franklin|프랭클린]]을 유인해 달라고 했다.\n\n## 보스턴 넥 (워싱턴 왕의 폭정)\n프랭클린이 사촌 존을 죽이고 올드 노스 교회를 불태웠다며 죽이려 했지만 라둔하게둔의 말을 들었다. 맨해튼의 [[thomas-jefferson|제퍼슨]] 반란군과 합류하려고 보스턴 넥을 돌파하려다, [[israel-putnam|퍼트넘]]이 퍼뜨린 소문에 속아 함정에 빠져 목숨을 잃었다.\n\n## 1776년\n브라이드웰 감옥에서 [[charles-lee|찰스 리]]는 코너를 대륙 의회에서 온 애덤스의 개였던 녀석이라고 불렀다. 공개 처형장에서 코너가 살아나자 애덤스는 다시 한 번 우리를 구원했다며, 사령관은 뉴욕을 지키기 위해 떠났고 우리는 반드시 독립을 선언해야 한다고 했다.",
        sources: [...at(AC3_P13, [1418, 2233]), ...at(AC3_P16, [205, 560]), ...at(AC3_P17, [60, 130], [580, 600]), ...at(AC3_P20, [23, 90]), ...at(AC3_TY3, [1405, 1545]), ...at(AC3_TY4, [28, 130], [430, 520], [820, 840]), ...at(AC3_P22, [12, 1785])]
      },
      {
        id: "thomas-preston", title: "토마스 프레스턴", category: "인물",
        aliases: [],
        summary: "1770년 보스턴 의사당 앞에서 군중에게 해산을 명령한 영국군 장교.",
        body: "## 개요\n1770년 [[boston|보스턴]]의 의사당 앞에서 모인 시민들에게 다시 말하지만 해산하라며 이런 식의 집회는 금지되어 있다고 했다. 소란을 피워 봤자 좋을 것 없으며 집으로 돌아가면 전부 용서해 주겠다고 했지만, 시민들은 그가 지은 죄를 실토하기 전엔 못 간다며 물러서지 않았다. 이어 군중을 향한 발포가 일어났다.",
        sources: at(AC3_P13, [1246, 1268])
      },
      {
        id: "cyrus", title: "사이러스", category: "인물",
        aliases: [],
        summary: "보스턴의 신문팔이. 돈을 받고 새뮤얼 애덤스의 편이 되었다.",
        body: "## 개요\n[[samuel-adams|새뮤얼 애덤스]]에 따르면 적절한 대가를 받으면 우리 편이 되는 사람이다. 1770년 애덤스에게 돈을 받고, 의사당에서 총을 쏜 사람이 변장하고 있었으며 현장 근처에서 가발과 화장품이 발견되었고 창백한 피부의 중년 신사가 장총을 들고 도망가는 걸 본 목격자도 있다고 외쳤다. 그 전에는 [[ratonhnhaketon|코너]]를 보고 살인자가 아니냐고 했다.",
        sources: at(AC3_P13, [1596, 1645])
      },
      {
        id: "robert-faulkner", title: "로버트 폴크너", category: "인물",
        aliases: ["폴크너", "바비 폴크너"],
        summary: "아킬라의 선장. 1770년 코너를 만나 아킬라를 수리했고, 코너에게 항해를 가르쳤다.",
        body: "## 개요\n해변의 오두막에 살던 뱃사람으로, [[achilles|아킬레스]]를 '영감님'이라 부른다. 1770년 아킬레스가 [[ratonhnhaketon|코너]]를 소개하며 그 물건을 복구하러 왔다고 하자, [[aquila|아킬라]]가 대서양에서 가장 빠르며 약간의 애정만 있으면 다시 날아다닐 것이라고 했다. 코너에게 목재를 가져오면 선원은 자신이 모으겠다고 했다.\n\n## 아킬라의 첫 항해\n수리를 마친 아킬라에서 코너에게 키를 잡게 하고 항해법을 가르쳤다. 배에 오를 때는 왼발부터 내밀면 재수가 없다며 오른발을 먼저 내디디라고 했다. 마서즈비니어드 섬의 술집에서 [[david-clutterbuck|데이비드]]와 [[richard-clutterbuck|리처드 클러터벅]]에게 말도 없이 떠나서 미안하다며 어디 간다고 알릴 수 없었다고 했다. [[nicholas-biddle|니콜라스 비들]]에게는 '바비 폴크너'라고 불렸다. 코너에게 비들이 장교 후보생이 되기 전에는 평범한 선원이었다고 알려 주었고, 영국 프리깃과의 싸움을 지휘했다.\n\n## 키드 선장의 편지\n월콧 요새에서 운 좋은 렘 같은 해적들의 문서가 저기 있을 것이라며 코너가 사라지고 10분 뒤 요새를 포격했다. 편지를 가져온 코너에게 늦었다며 빌어먹을 문서는 어디 있느냐고 다그쳤다. 데드 체스트에서는 이곳이 아벨 오엔스가 불행한 죽음을 맞은 배의 무덤이라고 알려 주었다.\n\n## 오크 섬\n코너가 모은 조각에 적힌 섬이 수없이 항해했던 오크 섬이라는 것을 알아보았다. 오크 섬에서 [[kidd-letters|키드 선장의 보물]]을 둘러싼 미스터리 때문에 불안하다며, [[william-kidd|키드]]가 숨긴 건 도대체 뭘까 하고 물었다. 동굴에서 나온 코너가 금화 하나만 가져오자 나머지는 벌써 다 털린 것이냐고 물었다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 [[benjamin-franklin|프랭클린]]의 부하들에게 아킬라를 빼앗겼다. 라둔하게둔이 배를 돌려받게 해 주겠다고 하자 선원을 모아 아킬라를 되찾고 라둔하게둔, 프랭클린, [[kanentokon|카나도곤]]을 태워 뉴욕으로 향했다.\n\n## 뉴욕 해전\n뉴욕 앞바다에서 적의 깃발로 위장한 아킬라를 몰며 멋진 해전이 얼마나 날 흥분시키는지 잊고 있었다고 했다. 라둔하게둔이 배를 적의 기함에 들이받기 전에 선원들과 함께 배를 버렸다.\n\n## 처치 추격과 체서피크 해전\n1778년 처치를 쫓는 [[haytham-kenway|헤이덤]]에게 이 녀석을 좀 믿어 보라고 했다. 1781년 체서피크 해전에서 대포가 전부 망가진 아킬라를 코너에게서 넘겨받았다.",
        sources: [...at(AC3_P14, [405, 520], [770, 1650]), ...at(AC3_P33, [130, 160], [689, 705], [755, 768]), ...at(AC3_P34, [741, 772], [1143, 1640]), ...at(AC3_TY4, [1087, 1290]), ...at(AC3_TY5, [173, 655]), ...at(AC3_P25, [829, 1543]), ...at(AC3_P28, [13, 975])]
      },
      {
        id: "aquila", title: "아킬라", category: "물건",
        aliases: ["아킬라 호"],
        summary: "로버트 폴크너가 돌보던 배. '북해의 유령'으로 불리며, 1773년 코너가 수리해 다시 항해했다.",
        body: "## 개요\n[[robert-faulkner|로버트 폴크너]]가 '북해의 유령'이라 부르는 배다. 폴크너에 따르면 대서양에서 가장 빠르고, 험한 풍랑에서도 12노트로 갈 수 있으며, 상태만 좋으면 여기서부터 싱가포르까지 어떤 배도 다 제쳐 버릴 수 있다. 1770년에는 수리가 필요한 상태였고, [[achilles|아킬레스]]는 그것을 '어떤 물건'이라 불렀다.\n\n## 다시 날다\n[[ratonhnhaketon|코너]]가 가져온 목재로 수리를 마친 뒤, 폴크너는 코너에게 키를 맡기며 아킬라가 다시 날기 시작했다고 기뻐했다. 마서즈비니어드 섬에서 대포와 포대 사수를 구했고, 돌아오는 길에 영국 프리깃들과 싸워 이겼다. 폴크너는 대포가 많지 않지만 추가로 설치할 공간은 충분하다고 했다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 [[boston|보스턴]] 항구에 묶여 있다가 라둔하게둔이 밧줄을 끊어 풀려났고, 폴크너와 선원들이 되찾아 뉴욕으로 향했다.\n\n## 침몰\n뉴욕 앞바다에서 포가 고장 나자 라둔하게둔이 선원들을 내보낸 뒤 적의 기함에 들이받았다.\n\n## 처치 추격과 체서피크 해전\n1778년 [[haytham-kenway|헤이덤]]과 코너는 아킬라를 타고 배신한 처치를 쫓았다. 1781년 코너는 아킬라로 체서피크만에 가서 영국 함선이 요크타운에 가지 못하도록 싸웠고, 대포가 전부 망가지자 폴크너에게 배를 맡기고 홀로 적의 전함에 올랐다.",
        sources: [...at(AC3_P14, [434, 500], [770, 1650]), ...at(AC3_TY4, [1087, 1601]), ...at(AC3_TY5, [640, 715]), ...at(AC3_P25, [829, 1543]), ...at(AC3_P28, [13, 975])]
      },
      {
        id: "godfrey", title: "고프리", category: "인물",
        aliases: [],
        summary: "벌목꾼. 1770년 강에 빠진 테리를 코너가 구해 준 뒤 농장 근처에 제재소를 열게 되었다.",
        body: "## 개요\n[[terry|테리]]와 함께 벌목을 하던 사람이다. 1770년 테리가 강에서 통나무에 매달려 떠내려가자 [[ratonhnhaketon|코너]]에게 도움을 청했고, 코너가 테리를 구했다. 근처에 제재소를 열고 싶다고 하자 코너가 언덕 위 저택 근처의 적당한 장소를 알려 주었다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 [[thomas-jefferson|제퍼슨]]이 뉴욕의 군사 구역에 배치한 사람으로, 처형당하기 직전 라둔하게둔에게 구출되었다. 탑에 불을 붙여 화약고 위로 떨어뜨리자고 제안하고 화약통을 배치했다.",
        sources: [...at(AC3_P14, [118, 280]), ...at(AC3_TY6, [1050, 1210])]
      },
      {
        id: "terry", title: "테리", category: "인물",
        aliases: [],
        summary: "벌목꾼. 1770년 강에서 통나무에 매달려 떠내려가다 코너에게 구조되었다.",
        body: "## 개요\n[[godfrey|고프리]]와 함께 벌목을 하던 사람이다. 1770년 강에서 통나무에 매달려 떠내려가다가 [[ratonhnhaketon|코너]]에게 구조되었다.",
        sources: at(AC3_P14, [169, 280])
      },
      {
        id: "amanda-bailey", title: "아만다 베일리", category: "인물",
        aliases: ["맨디"],
        summary: "마서즈비니어드 섬의 술집 사람. 로버트 폴크너와 오랜 사이다.",
        body: "## 개요\n마서즈비니어드 섬의 술집에 있는 사람으로, [[robert-faulkner|로버트 폴크너]]는 그녀를 '맨디 양'이라 부른다. 1773년 폴크너에게 섬을 떠난 지 몇 년이나 지났느냐고 했고, [[ratonhnhaketon|코너]]와 [[nicholas-biddle|니콜라스 비들]]이 맞서자 여기서는 안 된다며 폴크너 일행을 내보냈다.",
        sources: at(AC3_P14, [1040, 1130])
      },
      {
        id: "david-clutterbuck", title: "데이비드 클러터벅", category: "인물",
        aliases: [],
        summary: "아킬라의 포대 사수. 리처드 클러터벅과 함께 로버트 폴크너의 부름에 다시 바다로 나섰다.",
        body: "## 개요\n[[richard-clutterbuck|리처드 클러터벅]]과 함께 마서즈비니어드 섬에 있던 포대 사수다. 1773년 [[robert-faulkner|로버트 폴크너]]에게 도대체 어디 가 있었느냐고 했고, 다시 함께 항해하자는 제안을 받아들였다. [[aquila|아킬라]]의 첫 사격 연습과 영국 프리깃과의 싸움에서 포격을 맡았다.",
        sources: at(AC3_P14, [1061, 1100], [1227, 1350])
      },
      {
        id: "richard-clutterbuck", title: "리처드 클러터벅", category: "인물",
        aliases: [],
        summary: "아킬라의 포대 사수. 데이비드 클러터벅과 함께 로버트 폴크너의 부름에 다시 바다로 나섰다.",
        body: "## 개요\n[[david-clutterbuck|데이비드 클러터벅]]과 함께 마서즈비니어드 섬에 있던 포대 사수다. 1773년 쉬는 중이라며 [[robert-faulkner|로버트 폴크너]]의 제안을 받아들이고 사람들도 좀 모아 보겠다고 했다.",
        sources: at(AC3_P14, [1075, 1095], [1280, 1285])
      },
      {
        id: "nicholas-biddle", title: "니콜라스 비들", category: "인물",
        aliases: ["비들"],
        summary: "1773년 마서즈비니어드 섬에서 벤자민 처치와 함께 있던 젊은 선원.",
        body: "## 개요\n1773년 마서즈비니어드 섬의 술집에서 [[benjamin-church|벤자민 처치]]와 함께 있었다. [[ratonhnhaketon|코너]]가 처치에게 [[charles-lee|찰스 리]]의 행방을 묻자 일어섰고, [[robert-faulkner|로버트 폴크너]]에게 직업을 유모로 바꿨느냐며 선원이 적성에 안 맞는다는 사실을 깨달았느냐고 비웃었다. 폴크너에 따르면 장교 후보생이 되기 전에는 평범한 선원이었다.",
        sources: at(AC3_P14, [1100, 1190])
      },
      {
        id: "peg-leg", title: "페그 레그", category: "인물",
        aliases: [],
        summary: "키드 선장의 편지를 가지고 있는 늙은 뱃사람. 장신구와 바꿔 코너에게 편지를 건넸다.",
        body: "## 개요\n해변 오두막 근처에 있는 늙은 뱃사람이다. [[william-kidd|키드 선장]]을 만난 적이 있다며 그가 근육질이었고 손을 부서져라 흔들며 악수했다고 떠벌렸다. 1773년 [[ratonhnhaketon|코너]]에게 자신이 전부 가지고 있다며 필요한 걸 가져오면 다 주겠다고 했다. [[robert-faulkner|로버트 폴크너]]에 따르면 키드 선장에게서 편지를 받았다고 떠들어대는 퇴물로, 헛소리만 늘어놓지만 해가 되지는 않는다.\n\n## 키드 선장의 편지\n코너에게 키드 선장이 보물을 남기고 그 장소를 네 명의 해적에게 편지로 남겨 놓았다고 했다. 그들을 볼 수 있겠느냐는 코너에게 아직 그렇게 영리하지는 않구먼이라며, 개척자들이 좋아하는 장신구를 가져오면 편지를 주겠다고 교환을 제안했다. 이후 코너가 장신구를 가져올 때마다 편지를 하나씩 건넸다.",
        sources: [...at(AC3_P14, [590, 640], [1600, 1640]), ...at(AC3_P33, [31, 117], [724, 733], [977, 987])]
      },
      {
        id: "daniel-cross", title: "다니엘 크로스", category: "인물",
        aliases: [],
        summary: "앱스테르고의 첩자였던 전직 암살자. 2012년 12월 앱스테르고 시설에서 발작을 일으켰고 데스몬드에게 처치되었다.",
        body: "## 개요\n[[shaun-hastings|션 헤이스팅스]]에 따르면 전직 암살자로 같은 편이었지만, 조직을 와해시키기 위해 잠입한 [[abstergo|앱스테르고]]의 첩자였다는 것이 밝혀졌다.\n\n## 맨해튼\n2012년 11월 맨해튼 남쪽의 펜트하우스에서 동력원을 손에 넣은 [[desmond|데스몬드]] 앞에 나타나, 예상했던 것과는 좀 다르다며 최근 압박을 많이 느낀 모양이라고 했다. 누구냐는 물음에 아버지에게 물어보라고 했고, 데스몬드를 죽이면 안 되지만 손봐주는 것도 안 된다는 말은 없었다며 총을 겨누었지만 데스몬드에게 제압당했다. 션은 앱스테르고가 네트워크를 염탐하던 자신을 발견하고 크로스를 보낸 것 같다고 보았다.\n\n## 레베카의 말\n[[rebecca-crane|레베카]]에 따르면 오랜 세월을 함께한 소중한 사람이었고 지금과는 다른 사람이었다. [[lucy-stillman|루시]]는 선택을 했지만 크로스는 달랐다며, 문서를 읽어 보면 앱스테르고가 그에게 끔찍한 짓을 저질렀고, 그는 혼자였으며 믿었던 사람들은 그를 이용했다고 했다. 레베카에 따르면 1년 전 습격에서 그를 믿고 도우려던 한나가 사람들을 탈출시키려고 뒤를 지키며 그를 설득하려 했지만 그에게 살해당했다. [[william-m|윌리엄]]은 크로스를 처음 만났을 때 그도 진심으로 보였다고 했다.\n\n## 경기장 (2012년)\n데스몬드가 두 번째 동력원을 찾으러 간 경기장에 앱스테르고 요원들과 함께 있었고, 데스몬드를 발견하자 처치하라고 외쳤다.\n\n## 최후 (2012년)\n2012년 12월 이탈리아의 앱스테르고 시설에서 [[desmond|데스몬드]]에게 선악과를 내놓으라며 총이 있는 자신 앞에서 칼 한 자루만 들고 다니느냐고 했다. 갑자기 지금은 아니라며 아직 할 일이 남았다고 중얼거리고 꺼지라고 외치며 발작했고, 데스몬드에게 처치되었다. [[warren-vidic|비딕]]은 그가 자신에게 아들 같은 존재였으며 병약하긴 했지만 전도유망했다고 했다. 레베카에 따르면 처음 만났을 때부터 [[bleeding-effect|혼입 효과]]의 징후를 보였고, [[animus|애니머스]] 없이도 과거와 현재를 오가며 가끔 폭력적으로 변했으며, 애니머스 안에서 자라 너무 심하게 노출되었다.",
        sources: [...at(AC3_P15, [584, 655]), ...at(AC3_P19, [82, 165], [450, 456]), ...at(AC3_P23, [194, 198], [729, 732]), ...at(AC3_P27, [414, 470], [680, 700], [2190, 2232])]
      },
      {
        id: "stephane-chapheau", title: "스테판 샤포우", category: "인물",
        aliases: ["스테판"],
        summary: "보스턴의 요리사. 1773년 세금 징수원들에게 맞서다 코너를 만났고, 그에게 충성을 약속했다.",
        body: "## 개요\n[[william-molineux|윌리엄 몰리뉴]]의 새 사업을 운영하는 요리사다. 1773년 집 앞에서 세금 징수원과 영국군 병사들에게 '세금 징수원'이라는 도둑놈들이 뭐라 하든 여기는 내 집이라며 맞섰고, [[ratonhnhaketon|코너]]의 도움을 받았다. 저판 놈들이 아무리 덤벼 봤자 상대가 안 된다며 에일이라도 사 주고 싶지만 지금은 바쁘다고 했다.\n\n## 열받은 주방장\n같은 해 집을 털리자 물건을 되찾겠다며 뛰쳐나가 영국군 병사들과 싸웠다. 더러운 놈들이 캐나다에서 아버지를 빼앗아 가더니 이제 [[boston|보스턴]]에서는 재산을 털어 간다고, 우리는 영국인도 왕의 신민도 아닌 자유인이라고 외쳤다. 광장에서 징수원을 칼로 찔렀는데, 그는 영국 의회가 아니라 [[william-johnson|윌리엄 존슨]]을 위해 일한다고 했다. 사람들이 자신의 말에 귀 기울인 건 진실을 외쳤기 때문이라며, 물건 따위는 중요하지 않다고 하고 코너에게 충성을 약속했다.\n\n## 조지 요새 (1781년)\n뉴욕 부두에서 코너를 맞았고, 터널에서 [[lafayette|라파예트]]에게 누구나 왕이 되고 싶어 한다며 세습을 막아야 한다고, 후계자가 없으면 대중에게 다시 기회가 올 것이라고 했다. 조지 요새 공격에 동참하겠다고 했다.\n\n## 다과회 (1773년)\n보스턴 다과회에서 대중의 분노를 이용하자는 몰리뉴의 말에 코너가 말만 하면 그대로 하겠다고 했다.",
        sources: [...at(AC3_P16, [308, 375], [460, 500], [880, 1213]), ...at(AC3_P28, [957, 1040]), ...at(AC3_P17, [39, 650])]
      },
      {
        id: "william-molineux", title: "윌리엄 몰리뉴", category: "인물",
        aliases: ["몰리뉴"],
        summary: "보스턴의 술집 주인. 1773년 윌리엄 존슨이 차를 밀반입하고 있다고 알렸다.",
        body: "## 개요\n[[samuel-adams|새뮤얼 애덤스]]가 1773년 [[ratonhnhaketon|코너]]에게 소개한 술집의 소유자로, [[stephane-chapheau|스테판 샤포우]]가 그의 새 사업을 운영한다. 징수원들이 점점 더 난폭해진다며 대책을 강구해야 한다고 했다. [[william-johnson|윌리엄 존슨]]이 차를 밀반입하고 있으며, 그의 부하가 인장이 찍힌 차를 팔려고 했지만 거부했다고 했다. 존슨을 만난 적은 없다고 했다.\n\n## 다과회 (1773년)\n[[boston|보스턴]] 다과회에서 코너에게 신호를 기다리고 있다고 했고, 새뮤얼 애덤스의 외침이 신호라고 했다. 부두에 경비병들이 있자 대중의 분노를 이용하자고 했다.",
        sources: [...at(AC3_P16, [458, 520]), ...at(AC3_P17, [39, 650])]
      },
      {
        id: "paul-revere", title: "폴 리비어", category: "인물",
        aliases: [],
        summary: "보스턴의 인물. 1773년 새뮤얼 애덤스에게 행동해야 한다고 했고, 보스턴 차 사건에 함께했다.",
        body: "## 개요\n1773년 [[boston|보스턴]]에서 [[samuel-adams|새뮤얼 애덤스]]를 '샘'이라 부르며 시위만으로는 부족하고 편지만 보낼 게 아니라 행동해야 한다고 했다. 애덤스가 불만에는 공감하지만 벌집을 건드리고 싶지는 않다고 하자, 왕당파 놈들은 우리가 무슨 짓을 해도 마찬가지라고 했다. 같은 해 그리핀즈 와프에서 차를 버릴 때 상비군이 온다고 외쳤다.\n\n## 한밤의 여행 (1775년)\n1775년 [[achilles|아킬레스]]를 통해 [[ratonhnhaketon|코너]]에게 지원을 요청했다. [[john-pitcairn|핏케언]]이 렉싱턴을 공격한 뒤 콩코드로 진격할 것이라며, 코너와 함께 찰스 강을 건너 말 한 필을 같이 타고 마을들을 돌며 영국군이 온다고 알렸다. [[william-dawes|윌리엄 도스]]에게는 육로로, 로버트 뉴먼에게는 크라이스트 교회의 등불 신호를 맡겼다. 이후 콩코드로 가던 중 붙잡혔다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 [[thomas-jefferson|제퍼슨]]의 친구로, 도시의 미국군의 경계를 늦추려 집집마다 다니며 사람들의 믿음과 지원을 얻었지만 3일간 사라졌다. 라둔하게둔이 그의 일을 이어받았다.",
        sources: [...at(AC3_P16, [205, 225]), ...at(AC3_P18, [110, 1068], [1250, 1254]), ...at(AC3_TY6, [500, 535])]
      },
      {
        id: "john-parker", title: "존 파커", category: "인물",
        aliases: [],
        summary: "1775년 렉싱턴의 민병대를 이끈 인물.",
        body: "## 개요\n1775년 4월 19일 렉싱턴에서 민병대에게 자리를 잡으라며 먼저 사격하지는 말고 대기하되 놈들이 전쟁을 원한다면 대응하라고 했다. [[john-pitcairn|존 핏케언]]의 부대와 총격이 오가는 가운데 일부 민병대가 달아나자 겁쟁이 자식들이라며 화를 냈다. [[ratonhnhaketon|코너]]에게 콩코드의 지휘자에게 보여 주라며 무언가를 건넸고, 그 지휘자는 아마 [[james-barrett|제임스 바렛]]일 것이라고 했다.",
        sources: at(AC3_P18, [1080, 1145])
      },
      {
        id: "james-barrett", title: "제임스 바렛", category: "인물",
        aliases: ["바렛"],
        summary: "1775년 콩코드의 민병대를 이끈 인물.",
        body: "## 개요\n1775년 4월 19일 콩코드에서 렉싱턴이 공격당했다는 [[ratonhnhaketon|코너]]의 말에 이미 부하들을 소집해 두었다며 영웅 놀이 하는 풋내기는 필요 없다고 했지만, [[william-dawes|윌리엄 도스]]가 코너를 보증하자 그에게 지휘를 맡겼다. 부하들은 좋은 사람들이지만 훈련된 군인이 아니라고 했다. 민병대가 다리를 지켜 낸 뒤 [[john-pitcairn|존 핏케언]]은 다음 계획을 위해 정비하고 있을 것이라고 했다.",
        sources: at(AC3_P18, [1215, 1625])
      },
      {
        id: "william-dawes", title: "윌리엄 도스", category: "인물",
        aliases: ["도스"],
        summary: "1775년 폴 리비어와 함께 영국군의 진군을 알린 인물.",
        body: "## 개요\n[[paul-revere|폴 리비어]]가 1775년 [[ratonhnhaketon|코너]]에게 소개한 사람으로, 육로로 이동하며 영국군의 진군을 알렸다. [[samuel-adams|새뮤얼 애덤스]]에게도 소식을 전했다. 콩코드에서 [[james-barrett|제임스 바렛]]에게 코너를 보증했고, 리비어가 붙잡혔지만 위기에 익숙한 친구라 무사할 것이라고 했다.",
        sources: at(AC3_P18, [198, 265], [1002, 1010], [1234, 1254])
      },
      {
        id: "samuel-prescott", title: "새뮤얼 프레스콧", category: "인물",
        aliases: [],
        summary: "1775년 폴 리비어에게 영국군의 진군 소식을 듣고 병력을 소집한 인물.",
        body: "## 개요\n1775년 [[paul-revere|폴 리비어]]와 [[ratonhnhaketon|코너]]가 한밤중에 찾아가자 영국군이 쳐들어왔다는 소식을 듣고 병력을 소집하기로 했다. 리비어는 그에게 뭔가 좀 걸치라고 했다.",
        sources: at(AC3_P18, [940, 955])
      },
      {
        id: "israel-putnam", title: "이스라엘 퍼트넘", category: "인물",
        aliases: ["퍼트넘"],
        summary: "1775년 벙커힐 전투에서 애국자 측 병력을 이끈 장군.",
        body: "## 개요\n1775년 브리즈힐의 야영지에서 주둔지를 벙커힐에 세웠어야 했다며, 브리즈힐은 도시와 가까워 포격의 우려가 있다고 다투었다. [[ratonhnhaketon|코너]]가 [[john-pitcairn|존 핏케언]]을 찾는다고 하자, 배가 공격을 중단하면 핏케언이 모습을 드러낼 것이라고 했고, 성공하면 깃발을 올리겠다는 코너에게 장례식은 성대히 치러 주겠다고 했다.\n\n## 벙커힐 전투\n병사들에게 적의 흰자위가 보일 때까지 사격하지 말라고 연설했지만, 코너에게는 전부 거짓말이었다고 했다. 정면으로 핏케언에게 접근하겠다는 코너에게 오늘만 벌써 두 번째 무모한 제안이라며 무식하면 용감하다고 했다. 너무 많은 희생을 치렀다며 후퇴 명령을 내렸고, 진짜 중요한 건 [[boston|보스턴]]이라고 했다. 코너가 핏케언에게서 가져온 편지에서 [[george-washington|워싱턴]] 사령관의 살해 계획을 알게 되었다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 워싱턴 왕에게 충성을 맹세한 장군이다. 병사들에 따르면 자기 부하를 머스킷으로 쏘아 죽였다. 포지 계곡에서 [[benedict-arnold|아놀드]]를 만나러 갔다가 아놀드를 처치한 라둔하게둔을 쓰러뜨렸고, 그를 워싱턴에게 선물로 바쳐 [[benjamin-franklin|벤자민 프랭클린]]을 내치고 보스턴을 차지하려 했다.\n\n## 보스턴\n붙잡은 라둔하게둔을 워싱턴에게 선물로 바쳤고, 워싱턴은 반란을 진압하면 프랭클린과 퍼트넘 중 누가 더 나은 책임자인지 생각해 보겠다고 했다. 이후 워싱턴의 선언서로 프랭클린 위에 서게 되었다.\n\n## 최후 (워싱턴 왕의 폭정)\n경비대장이 반란군 편이라는 소문을 퍼뜨려 [[samuel-adams|애덤스]]와 반란군을 보스턴 넥에 몰아넣고 학살했다. 붙잡은 [[kanentokon|카나도곤]]을 인질로 라둔하게둔에게 투항을 요구했다가 처치되었다. 죽기 전 그 끔찍한 일들은 홀 때문이었지만 변명할 수는 없다며, 모두가 악에 빠져 있고 그 사과 때문이라고 했다.",
        sources: [...at(AC3_P20, [245, 310], [550, 690], [1100, 1174]), ...at(AC3_TY2, [788, 800], [1125, 1142], [1545, 1640]), ...at(AC3_TY3, [150, 270], [1885, 1920]), ...at(AC3_TY4, [476, 840], [1464, 1540])]
      },
      {
        id: "william-prescott", title: "윌리엄 프레스콧", category: "인물",
        aliases: [],
        summary: "1775년 브리즈힐의 애국자 야영지에서 이스라엘 퍼트넘과 주둔지 위치를 두고 다툰 지휘관.",
        body: "## 개요\n1775년 브리즈힐의 애국자 야영지에서 [[israel-putnam|이스라엘 퍼트넘]]이 주둔지를 벙커힐에 세웠어야 했다고 하자, 상황에 맞지 않는 명령이었기 때문에 할 수 없이 적절한 결정을 내렸을 뿐이라고 맞섰다. 어쌔신 크리드 III 영상의 한글 자막에는 화자가 '미국군 병사'로 표시되지만, 어쌔신 크리드 위키에 따르면 이 인물은 윌리엄 프레스콧이다. 같은 해 [[paul-revere|폴 리비어]]가 깨운 [[samuel-prescott|새뮤얼 프레스콧]]과는 다른 인물이다.",
        sources: at(AC3_P20, [245, 290])
      },
      {
        id: "benjamin-tallmadge", title: "벤자민 탤미지", category: "인물",
        aliases: ["탤미지"],
        summary: "아버지가 암살자였던 인물. 1776년 코너가 토마스 힉키를 쫓는 일을 도왔다.",
        body: "## 개요\n[[achilles|아킬레스]]에 따르면 아버지가 조직의 일원이었다. 1776년 [[ratonhnhaketon|코너]]에게 총사령관 암살 음모의 범인으로 [[thomas-hickey|토마스 힉키]]를 지목하고 함께 뉴욕으로 갔다. 누구나 평등하고 자유로운 세상을 원한다며, 아버지는 뛰어난 암살자였다지만 자신은 언젠가 자식을 갖고 싶고 두 가지 인생을 사는 것은 쉽지 않아 다른 길을 선택했다고, 그래도 힘 닿는 데까지 돕겠다고 했다. 힉키가 도시에서 위조 단체를 운영하고 있으니 그 조직의 정보원을 찾아내면 그를 체포할 수 있다고 했다.\n\n## 브라이드웰\n[[charles-lee|찰스 리]]에 따르면 토마스 힉키는 탤미지 덕분에 [[george-washington|조지 워싱턴]] 암살 혐의로 조사를 받게 되었다.",
        sources: [...at(AC3_P21, [167, 320]), ...at(AC3_P22, [12, 1120])]
      },
      {
        id: "mason-weems", title: "메이슨 윔즈", category: "인물",
        aliases: ["윔즈"],
        summary: "1776년 브라이드웰 감옥에서 코너의 탈옥을 도운 죄수.",
        body: "## 개요\n1776년 브라이드웰 감옥의 죄수로, 다른 죄수들은 항상 언변과 술수로 문제를 피해 온 그를 '족제비 윔즈'라 불렀다. 탈옥을 위해 3개월 동안 열쇠를 만들었다. [[ratonhnhaketon|코너]]가 [[george-washington|조지 워싱턴]]의 살인을 막으려다 왔다고 하자, 워싱턴은 대단히 용감하고 충성스러우며 비할 데 없는 성품과 흔들림 없는 신념을 가진 우리의 구세주라며 그를 비방하는 자들은 얼간이이자 반역자라고 했다. 코너에게 그 열쇠로 관리인의 진짜 열쇠를 바꿔치기하게 하고, 관리인에게 접근하려면 싸움을 걸어 탄광에 보내져야 한다고 알려 주었다. [[thomas-hickey|힉키]]가 중요한 죄수를 가두는 방에 있다고 알려 주었고, 코너는 일을 마무리 짓거든 보답하겠다고 했다.",
        sources: at(AC3_P22, [135, 180], [298, 890])
      },
      {
        id: "john-hancock", title: "존 핸콕", category: "인물",
        aliases: ["핸콕"],
        summary: "애국자 측 인물. 1775년 렉싱턴에서 새뮤얼 애덤스와 함께 숨어 있었고, 1776년 독립선언서 서명 자리에 있었다.",
        body: "## 개요\n[[paul-revere|폴 리비어]]에 따르면 1775년 [[samuel-adams|새뮤얼 애덤스]]와 함께 렉싱턴에 숨어 있었고, [[john-pitcairn|존 핏케언]]이 이들을 노렸다. 1776년 독립선언서에 서명하는 자리에서 이제 우리는 단결해야만 한다고 했다.\n\n## 핏케언의 말\n벙커힐에서 핏케언은 애덤스와 핸콕을 죽이려던 것이 아니라 협상하려 했을 뿐이라고 했다.",
        sources: [...at(AC3_P22, [1739, 1745]), ...at(AC3_P20, [536, 1174])]
      },
      {
        id: "lafayette", title: "라파예트 후작", category: "인물",
        aliases: ["라파예트"],
        summary: "프랑스인 귀족으로 애국자 측 지휘관. 1777년 포지 계곡에서 코너와 이야기를 나눴고, 1778년 몬머스 전투에서 코너와 함께 싸웠다.",
        body: "## 개요\n1777년 포지 계곡의 야영지에서 [[ratonhnhaketon|코너]]에게 여태까지 자신이 한 일에 대해 어떻게 생각하느냐고 물었다. 코너가 병사들의 사기가 높으니 그가 있어서 다행이라고 하자, 칭찬이 과하다며 주님께서는 자신의 여정이 명확하지 않았음을 알고 계셨다고 했다. 영국 첩자들을 피해서 여장을 했다고 하며, 조지 왕이 보르도에서 그를 저지한 전례가 있었고 당시 그가 빅투와르라는 선박을 구입했는데 배를 압류하고 그를 체포하겠다고 으름장을 놓았지만, 천성이 고집쟁이라 굴복할 수 없어 배표를 매수해 스페인행 배편에 승선했다고 했다. 코너는 대의를 위한 그의 노력은 누구도 의심할 여지가 없으며 그 상황이었으면 자신도 같은 결정을 내렸을 것이라고 했다.\n\n## 몬머스 전투 (1778년)\n몬머스에서 [[charles-lee|찰스 리]]가 대비 중에 나타나 지휘권을 빼앗고 돌격을 명령한 뒤 사라졌다고 했다. 몰려오는 적을 보고 후퇴를 명령했고, 코너에게 뛰어난 병사들을 호위로 붙여 주었다. [[george-washington|워싱턴]]에게 코너의 이야기는 사실이며 리가 전장에서 정말 이상한 행동을 했다고 증언했다.\n\n## 조지 요새 (1781년)\n[[comte-de-grasse|그라세 백작]]이 코너를 돕기로 했다고 전했고, 조지 요새로 통하는 무너진 터널을 정리했다. [[stephane-chapheau|스테판]]에게 신분이 낮고 노력해서 직위를 얻은 사람이라면 왕이 되겠다는 욕심은 없을 것이라고 했다.",
        sources: [...at(AC3_P24, [313, 380]), ...at(AC3_P26, [1880, 1965], [2195, 2240]), ...at(AC3_P28, [194, 270], [978, 1035])]
      },
      {
        id: "comte-de-grasse", title: "그라세 제독", category: "인물",
        aliases: ["그라세 백작", "그라세"],
        summary: "프랑스 함대의 제독. 1781년 체서피크만에서 코너의 도움을 받고, 조지 요새 공격에 배를 내주었다.",
        body: "## 개요\n[[lafayette|라파예트 후작]]은 '그라세 백작'이 코너를 돕는 데 동의했다고 전했다. 1781년 체서피크만에서 [[ratonhnhaketon|코너]]를 만나, 비할 데 없는 함대와 선장을 약속받았는데 배 한 척과 요상한 차림의 애송이라니라고 했지만 선택의 여지가 없다며 영국 함선이 요크타운에 가지 못하도록 막으라고 했다. 코너가 홀로 전함을 무너뜨리자 라파예트의 칭찬이 사실이었다며, 영국 기를 단 배 다섯 척을 뉴욕 항에 보내 달라는 부탁을 미친 짓이라도 약속은 약속이라며 들어주었다.",
        sources: at(AC3_P28, [203, 210], [328, 360], [877, 975])
      },
      {
        id: "diana-burgess", title: "다이아나", category: "인물",
        aliases: [],
        summary: "1781년 병상의 아킬레스를 돌보던 여인.",
        body: "## 개요\n1781년 농장의 저택에서 [[ratonhnhaketon|코너]]에게 [[achilles|아킬레스]]가 그를 보자고 한다고 전했다. 아킬레스는 그녀가 만든 형편없는 수프나 약병보다 코너가 슬퍼하는 모습이 더 버티기 힘들다고 했다.",
        sources: at(AC3_P28, [74, 100])
      },
      {
        id: "benedict-arnold", title: "베네딕트 아놀드", category: "인물",
        aliases: ["아놀드"],
        summary: "웨스트포인트를 지휘하던 애국자 측 대장. 1780년 웨스트포인트를 영국군에게 넘기려다 발각되어 달아났다.",
        body: "## 개요\n1780년 웨스트포인트의 지휘관이다. [[george-washington|조지 워싱턴]]은 컬퍼 링에게서 그를 노린 침입자가 있다는 보고를 받고 [[ratonhnhaketon|코너]]를 보냈다. 코너가 스파이들을 처치하자 그에게 군수물자 운반을 맡겼는데, 병사들은 왜 요새의 화약과 총을 절반씩이나 보내느냐며 불만을 가졌고, 이를 말한 병사는 명령 불복종과 배반 혐의로 군사 법정에 세우겠다는 협박을 받았다.\n\n## 배반\n[[john-andre|존 앤더슨]]에게 클린턴이 동의했으며 자신의 몫의 보상만 남았다며 편지를 맡겼다. 앤더슨이 붙잡혀 편지가 드러나자, 코너는 그것이 클린턴 대장에게 2만 파운드를 받고 웨스트포인트를 영국군에게 항복한다는 내용이라고 했다. 아놀드는 요새를 모함하려는 음모라며 새러토가에서의 행동이 자신이 애국자라는 것을 말해 준다고 했다. 영국군이 요새를 공격하는 혼란 속에 달아났고, 워싱턴은 수배는 하겠지만 애국자의 영웅이 배신했다면 누굴 믿을 수 있겠느냐고 했다.\n\n## 워싱턴 왕의 폭정\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서는 워싱턴 왕에게 충성을 맹세한 장군으로, 그의 부하들이 원주민 마을을 습격했다. 포지 계곡 근처의 요새에서 라둔하게둔에게 처치되었는데, 라둔하게둔을 본 적이 없다며 워싱턴의 사과가 부하들을 조종해 자신은 제정신이 아니었고 웨스트포인트에는 가 본 적도 없다고 했다. 워싱턴은 미쳤고 괴물일 뿐이라며 [[boston|보스턴]]에서 [[benjamin-franklin|벤자민 프랭클린]]을 찾아 풀어 주라는 말을 남겼다.",
        sources: [...at(AC3_P32, [20, 60], [326, 390], [425, 450], [590, 720], [966, 1247]), ...at(AC3_TY2, [690, 700], [1455, 1520])]
      },
      {
        id: "john-andre", title: "존 앤더슨", category: "인물",
        aliases: ["앙드레"],
        summary: "베네딕트 아놀드의 편지를 운반하던 영국군 장교. 진짜 이름은 앙드레로, 1780년 붙잡혔다.",
        body: "## 개요\n1780년 웨스트포인트 옆 캠프에 있던 사람으로, [[benedict-arnold|베네딕트 아놀드]]와 은밀히 만나 클린턴이 동의했는지 물었다. 아놀드는 그에게 편지를 맡기며 일이 끝나면 앙드레 소령으로 만들어 주겠다고 했다. 영국군 제복으로 갈아입고 가다가 미국군 병사들에게 멈춰 서게 되자 자신은 영국군 장교라고 했다가, 그들이 영국군이 아니라는 말에 시험이었다며 애국자의 장교라고 둘러댔다. [[ratonhnhaketon|코너]]가 수색하게 해, 진짜 이름이 앙드레이며 영국군으로서 아놀드 대신 편지를 운반하고 있었다는 것이 드러났다. [[george-washington|워싱턴]]은 앙드레 소령이 죗값을 치를 것이라고 했다.",
        sources: at(AC3_P32, [460, 470], [650, 966], [1205, 1212])
      },
      {
        id: "kidd-letters", title: "키드 선장의 편지", category: "물건",
        aliases: ["키드 선장의 보물"],
        summary: "키드 선장이 숨긴 보물의 장소를 네 명의 해적에게 나눠 남긴 편지. 페그 레그가 장신구와 바꿔 코너에게 건넸다.",
        body: "## 개요\n[[peg-leg|페그 레그]]에 따르면 [[william-kidd|키드 선장]]은 어딘가에 수많은 보물을 남겨 놓고 그 장소를 네 명의 해적에게 편지로 남겨 놓았으며, 그들을 찾으면 보물을 찾을 수 있다. 페그 레그는 [[ratonhnhaketon|코너]]에게 개척자들이 좋아하는 장신구를 가져오면 편지를 주겠다며 교환을 제안했고, 코너가 장신구를 가져올 때마다 편지를 하나씩 건넸다.\n\n## 월콧 요새\n[[robert-faulkner|로버트 폴크너]]는 요새가 버려진 것 같지 않다며, 운 좋은 렘 같은 해적들이 탈출하지는 않았겠지만 그들의 문서도 아마 저기 있을 것이라고 했다. 코너는 자신이 사라지고 10분을 기다렸다가 요새를 포격하라고 하고 절벽으로 요새에 숨어들었다. 영국군 병사들은 아무 의미도 없는 섬에 경비를 서러 보내졌다며 대장이 뭔가 잘못해서 여기로 보내진 것이라고 불평했고, 대장은 '대장이 폴란드에서 온 명령 때문에 여기 있다'는 이야기를 그만하라며 독립군에 대항해 월콧 요새를 지키는 것이 명령이라고 다그쳤다. 코너는 감옥 바닥에서 '독수리의 둥지 아래'라고 적힌 편지 조각을 찾았고, 그때 [[aquila|아킬라]]의 포격이 시작되어 대장이 죽고 요새가 무너지는 가운데 빠져나왔다.\n\n## 데드 체스트의 보물\n폴크너는 배의 무덤인 이곳이 아벨 오엔스가 불행한 죽음을 맞은 곳이라며 그가 남긴 것들을 찾을 수 있겠지만 도굴꾼들이 무덤을 좋아하니 조심하라고 했다. 코너는 아벨 오엔스의 배가 가라앉은 곳에서 먼저 편지를 집어 든 용병과 싸워 '늑대 굴 근처에'라고 적힌 조각을 손에 넣었다.\n\n## 유령선\n코너는 폴크너의 예상이 맞을지도 모르겠다며 어째서 아무도 북서쪽에 통로가 있다는 걸 믿지 않았을까 생각하면서 눈 덮인 북쪽을 지났다. 그곳에서 키드 선장의 갑판수였다가 선장이 된 헨드릭 반 데 훌의 처음이자 마지막 배인 옥타비우스를 발견했고, 그의 시신 곁에서 편지를 찾아 '당신은 한 번도 예상하지 못한 항로였을 거야, 헨드릭. 고통이 짧았기를'이라고 했다. 가라앉는 배에서 빠져나온 코너가 얻은 조각에는 '바위가 나란히 있는 곳'이라고 적혀 있었다.\n\n## 미친 의사의 성채\n[[ratonhnhaketon|코너]]에 따르면 요셉 팔머가 자마이카에서 패배한 뒤 이 성을 지었고, 폴크너가 말한 문서는 아마 루이스 허친슨의 개인 박물관에 있을 것이었다. 코너는 이 장소가 꽤나 사악해 보인다며 허친슨이 살짝 미쳐 버렸을지도 모르겠다고 했고, 성 안의 기록들을 단서로 길을 찾아 '불타버린 나무 가까이에'라고 적힌 조각을 손에 넣었다.\n\n## 세로스의 폐허\n폴크너는 아무 일도 없었으면 좋겠다며 배에서 기다렸고, 코너는 섬의 신전에 찾는 것이 있을 것이라며 키드의 보물은 아마 저 피라미드 안에 있을 것이라고 했다. 코너는 이 신전이 아직 도굴당하지 않았다는 게 놀랍지 않다며 보물이 있는 방으로 가는 길을 찾아 조각을 얻었다.\n\n## 오크 섬\n코너는 조각들이 한 편지의 조각들이며 섬으로 가는 길을 담고 있지만 기호는 여전히 찾기 어렵다고 했고, [[robert-faulkner|로버트 폴크너]]는 그곳이 수없이 항해했던 별것 없는 섬인 오크 섬이라고 했다. [[peg-leg|페그 레그]]는 실제로 뭔가를 찾을 거라니까? 하며 웃었다. 오크 섬에서 폴크너는 키드 선장의 보물이 존재할 가능성이나 그걸 둘러싼 미스터리가 사실은 하찮은 것일지도 모른다는 생각이 들어 불안하다며, 이 모든 문서가 우리를 이 섬으로 향하게 했으니 키드가 숨긴 건 도대체 뭘까 하고 물었다. 그는 편지에 적힌 '독수리의 둥지 아래, 늑대의 동굴 주변에, 불타버린 나무 가까이에, 서로 다른 바위가 나란히 있는 곳 아래에 묻혀 있다'를 되새겼고, 코너는 기호들을 찾아 장소를 알아냈다. 큰 바위를 화약으로 날려 버린 뒤 그 아래 동굴로 내려간 코너는 이것이 키드 선장이 오랫동안 고통받았다는 증거라며 놀라워했고, 그곳에서 찾은 물건을 가지고 무너지는 동굴을 빠져나왔다. 폴크너가 그게 다냐며 금화 하나 말고는 없었느냐고, 나머지는 벌써 다 털린 것이냐고 묻자, 코너는 어떻게 이런 건지는 모르겠지만 키드가 이걸 그렇게 아낀 이유는 알겠다고 했다.\n\n## 션의 설명\n[[shaun-hastings|션 헤이스팅스]]는 그 물건이 아마 최초 문명의 것으로 그들이 개인적인 방패로 이용했을 것이라며, 각종 금속을 밀어내는 강력한 전자기장을 확인할 수 있고 그것 때문에 키드가 무적이라고 불렸을 것이라고 했다. 주머니에 들어 있다면 총알 정도는 가볍게 튕겨 낼 테니 써먹기 딱 좋겠다고 했다.",
        sources: [...at(AC3_P33, [31, 117], [130, 760], [755, 990], [993, 1264]), ...at(AC3_P34, [16, 1690])]
      },
      {
        id: "norris", title: "노리스", category: "인물",
        aliases: [],
        summary: "농장 근처 광산에서 일하는 사람. 아킬레스의 부탁으로 폭탄을 들고 코너와 함께 동굴 입구의 바위를 치웠다.",
        body: "## 개요\n농장 근처의 광산에서 일한다. [[achilles|아킬레스]]가 영지의 가장자리 동굴에 있는 상자를 가져다 달라며 노리스와 같이 가라고 하자, [[ratonhnhaketon|코너]]는 바위를 치우려면 무엇을 준비해야 하느냐고 물었고 노리스는 폭탄을 가져가자고 했다. 가는 길에 미리암이 흥미롭다며 퓨마를 잡았다고, 강하고 유능하다며 남편은 없느냐고 물었고, 코너가 자기 관심사는 아니라고 하자 그런 여자는 본 적이 없다며 직접 알아봐야겠다고 했다. 폭탄으로 바위를 날린 뒤 안전해 보이지 않으니 조심하라며 광산으로 돌아갔다.",
        sources: at(AC3_P35, [263, 350])
      },
      {
        id: "timothy", title: "티모시 신부", category: "인물",
        aliases: [],
        summary: "농장의 신부. 1781년 아킬레스의 장례식을 이끌었다.",
        body: "## 개요\n[[ratonhnhaketon|코너]]에게서 [[achilles|아킬레스]]가 숨을 거두었다는 말을 듣고 그것참 안됐다고 했고, 장례식을 준비해 모두를 모았다. 장례식에서 기도와 설교는 이 자리에 맞지 않을 것이라며, 아킬레스는 신을 섬기는 사람은 아니었지만 적어도 자신의 신은 아니었다고, 하지만 그는 우리를 인도하는 힘을 확고하게 믿었고 이제 감사하게도 평화를 찾았다고 했다. 그가 명예롭고 위엄 있는 삶을 누렸던 절벽 위에 누워 있으며, 이곳의 모두가 그에게 의지하며 자라 왔고 그와 유대를 맺었다고 했다. 편히 쉬시길, 노인이여, 그리고 진정 원하던 안식을 얻으시길이라고 기렸다.",
        sources: at(AC3_P35, [841, 1050])
      },
      {
        id: "tyranny-king-washington", title: "워싱턴 왕의 폭정", category: "사건",
        aliases: ["워싱턴 왕"],
        summary: "홀을 손에 넣고 왕이 된 조지 워싱턴이 다스리는 세계. 결말에서 워싱턴의 손에 들어온 선악과가 코너와 워싱턴에게 보여 준 환상이었음이 드러난다.",
        body: "## 개요\n영상은 '권력은 부패한다. 절대 권력은 절대 부패한다'라는 19세기 액턴 경의 말로 시작한다. 이 세계에서 [[george-washington|조지 워싱턴]]은 홀을 가진 '워싱턴 왕'으로 불리며, 병사들은 그를 국왕 폐하라고 부른다.\n\n## 에피소드1: 악명 — 각성\n숲에서 잠든 [[ratonhnhaketon|라둔하게둔]]을 [[kaniehtio|카니에티오]]가 깨운다. 라둔하게둔이 어머니가 돌아가신 줄 알았다고 하자 카니에티오는 아직 꿈을 꾸고 있느냐며 우린 같이 왔고 자신은 언제나 여기 있었다고 한다. 머리를 꼰 모호크 여자를 찾으라는 국왕 폐하의 명령을 받은 미국군 병사들이 원주민 여인을 도둑으로 몰아 때리자, 두 사람은 병사들을 처치한다. 카니에티오가 왜 워싱턴이 이 변경까지 부하들을 보냈느냐고 다그치자 병사는 인디언 여자를 잡아 오라는 명령이었다고 한다. 라둔하게둔이 워싱턴은 더 이상 총사령관이 아니고 마운트 버넌으로 돌아갔다고 하자, 카니에티오는 그건 꿈에 불과하며 워싱턴은 오래전에 권력에 미쳐 버렸고 자신이 그를 막으려 했지만 실패해 이제 그의 분노가 동족들에게까지 손을 뻗었다고 한다. 원주민 여인은 워싱턴 왕의 부하들이 콩코드로 진군해 모든 사람을 죽이며 카니에티오를 찾고 있다고 알린다.\n\n콩코드에서 병사들은 그 여자가 어디 있는지만 말하면 살려 주고 거부하면 타 죽는다며 사람들을 가둔 교회에 불을 지르고, 두 사람은 병사들을 처치하고 사람들을 풀어 준다. 대포 공격을 피해 언덕의 대포를 빼앗아 왕의 군대를 물리치자 라둔하게둔은 후퇴한다며 기뻐하지만, 카니에티오는 워싱턴의 군대는 후퇴하지 않고 오직 전진 아니면 죽음뿐이라며 렉싱턴으로 가자고, 자신이 그 홀을 가지고 왔어야 했다고 한다. 렉싱턴에서 워싱턴은 카니에티오를 가리켜 자기 힘의 근원이자 상징인 이것을 훔치려 했다며, 너희와 너희 마을을 없애 버리겠다고 한다. 라둔하게둔이 우리가 함께 이루어 낸 것들을 생각해 이성을 찾으라고 하자, 워싱턴은 정신 나간 야만인이 하나 더 있다며 자신의 이성은 그 어느 때보다 명료하다고 하고 상병에게 처리하라고 한다. 두 사람은 화약통에 불을 붙이려는 병사들을 막아 낸다.\n\n카니에티오는 그가 마을 전체를 없애려 한다며 다 자기 잘못이라고 한다. 라둔하게둔은 자신이 아는 워싱턴은 적어도 이성적인 사람이며 저 자는 자신이 한때 친구라고 불렀던 사람이 아니라고 하고, 카니에티오는 네가 언제 저 괴물하고 만났다는 거냐고 묻는다. 라둔하게둔은 내가 알던 렉싱턴은 위대한 승리를 거둔 장소였는데 이젠 절망만 가득하다고 한다. 두 사람은 마을로 돌아가 미친 왕이 마을을 박살 내려 한다고 경고한다. 모호크 전사들은 족장님이 대왕 버드나무 가지를 모아 오라고 했다고 하고, 카니에티오는 그 차는 광기를 일으키고 건강에 치명적인 위험을 초래한다며 반대한다. 카니에티오는 라둔하게둔에게 대왕 버드나무의 어린 가지를 달여 만든 차를 마시면 힘을 얻지만 육체가 강해지는 만큼 정신이 피폐해진다며, 타고난 성향이 거친 네게 더 큰 영향을 미칠 테니 절대 마시지 말라고 한다. [[clan-mother|원로]]는 수천 명이 우리를 죽이러 올 것이라며 대왕 버드나무의 힘이 있어야만 살아남을 수 있다고 하고, 카니에티오는 왕처럼 제정신이 아니라며 내 아들은 절대 마시지 않을 것이라고 한다. 원로는 그럼 너처럼 그도 죽게 될 것이라고 한다.\n\n카니에티오는 싸우는 것 외의 방법으로, 라둔하게둔의 아버지가 오래전 죽기 전에 그를 위해 남긴 것을 꺼내며 그가 비밀스러운 결사의 일원이었다고 한다. 라둔하게둔은 아버지가 어떤 사람이었는지 그 조직도 안다며 이게 도움이 될 것이라고, 이건 전부 잘못됐고 이런 일들은 일어나서는 안 된다고 한다. 워싱턴은 [[israel-putnam|퍼트넘 장군]]과 [[benedict-arnold|아놀드 장군]]에게 우리들의 강철 주먹으로 이 나라에 자유를 가져올 수 있다고 믿는다며 충성을 묻고, 두 사람은 충성을 맹세한다. 마을이 불타는 가운데 카니에티오는 워싱턴에게 덤비지만 그는 너의 숨통을 끊어 놓겠다며 그녀를 쓰러뜨린다. 워싱턴은 라둔하게둔에게 넌 자유의 세력에 대적하는 것이라며 그것을 빼앗고, 이건 덤이라며 그를 쓰러뜨린다.\n\n## 하늘 여행\n'5개월 후', 동굴에서 깨어난 라둔하게둔에게 원로는 형제가 준비해 준 안전한 곳이라며, 마을은 [[george-washington|조지 왕]]이 불태웠고 고집 센 어머니는 이미 죽었다고 한다. 원로는 워싱턴 왕이 어떻게 그 홀을 얻었는지는 모르지만 지금 그가 그걸 가지고 있고 아무도 그를 막을 수 없으며, 어머니가 그에게서 홀을 훔치려 한 것이 그를 더욱 분노하게 해 동족들은 죽고 국경의 사람들은 살해당하고 감옥에 들어갔다고 한다. 대왕 버드나무의 힘이 우리를 살렸다며, 어머니의 실수를 바로잡으려면 남쪽 산 꼭대기의 대왕 버드나무에 올라 새로 난 가지를 찾아 그 정수를 마시고 싸울 힘을 얻어 미친 [[george-washington|조지 왕]]에게 보여 주라고 한다. 모호크 전사는 그 힘을 마시고 우리와 함께하자고 한다. 라둔하게둔은 붉은 버드나무 아래에서 전사들과 헤어져 홀로 나무에 오르고, 미안해요 어머니, 이 모든 걸 이해하려면 반드시 워싱턴과 대화해야 한다며 차를 마신다. 환상 속에서 그는 늑대들을 따라 엘크의 심장 박동 소리를 쫓아 사냥한다.\n\n## 한 남자와 늑대 무리\n환상에서 깨어난 [[ratonhnhaketon|라둔하게둔]]은 이 모든 게 꿈이었을 뿐인가 하고 놀라고, 병사들에게 빼앗긴 토마호크를 되찾으며 누구도 날 막을 수 없다고 한다. 모호크 전사는 미국군을 추적하다 형제와 흩어졌다며 붙잡혔을까 걱정된다고 하고, 라둔하게둔은 그렇게 위대한 전사를 잃을 수는 없다며 돕겠다고 한다. 라둔하게둔은 아직 온기가 남은 노인의 시체와 연기가 나는 불을 살피고, 하늘 여행에서 늑대를 만난 것 같다고 한다. 전투 후 죄수들이 언덕 위로 올라갔다는 것을 알아낸 라둔하게둔에게 전사는 늑대처럼 냄새를 잘 맡는다고 하고, 정령 동물을 불러 달라고 한다. 늑대 무리가 병사들을 쓰러뜨리자 살아남은 병사는 사슴을 사냥했을 뿐이라며 원주민을 끌고 간 거친 군인들은 따로 있고, 볼을 가로지르는 큰 문신이 있는 용사를 본 적이 있다고 한다. 라둔하게둔은 야영지의 병사들을 처치하고 붙잡힌 형제를 구한다. 형제는 네가 우릴 찾아낼 줄 알았다며 라둔하게둔에게 감사해야 한다고 하고, 라둔하게둔은 족장님께 말씀드려야 한다며 이젠 뭐든지 할 수 있겠다고 한다.\n\n## 복수의 길\n돌아온 라둔하게둔에게 [[clan-mother|원로]]는 아놀드의 부하들이 네 뒤를 따라왔고 네 형제들이 잘 싸웠지만 적이 너무 많았다고 한다. 차가 생명을 주었다는 라둔하게둔에게 원로는 힘을 얻겠지만 불사신은 되지 못한다며, 차의 힘을 존중하라고, 네 어머니가 그 위험을 걱정했던 건 현명한 판단이었다고 한다. 누구든지 쓰러뜨릴 수 있다는 라둔하게둔에게 원로는 먼저 아놀드를 쓰러뜨려 파괴 행위를 막고 그다음 워싱턴을 죽이라며, 네가 실패하면 아무도 할 수 없다고 하고 숨을 거둔다. 미국군 병사들은 전부 미쳐도 한참 미쳤다며 퍼트넘이 어제 자기 부하를 머스킷으로 쏘아 죽였다고, 그의 편에 서 있지만 그게 안전하다는 뜻은 아니라고 한다. 이들은 포지 계곡에 도착해 퍼트넘 장군에게 새 명령을 받아야 한다고 한다. 라둔하게둔은 노예 수레의 호송병들을 처치하고 원주민들을 풀어 주며 포지 계곡으로 가야 한다고 하고, 원주민 여인은 북쪽 난민 야영지의 사람들이 안전해지면 포지 계곡으로 가서 친절에 보답하겠다며, 아놀드의 테러와 파괴 행위로 슬퍼하는 다른 야영지들이 있을 것이라고 한다.\n\n## 정의 구현\n포지 계곡에서 원주민 여인은 경비병이 개와 함께 야영지 외곽을 순찰하며 몇 야드 떨어져 있어도 금방 알아채고 짖는다고 알려 주고, 라둔하게둔은 이미 보답했다며 그녀를 돌려보낸다. [[israel-putnam|이스라엘 퍼트넘]]은 아놀드와 직접 이야기하겠다며 안내원은 필요 없다고, 자신이 없을 때 사령관직을 대행하라며 무언가 잘못되면 아내가 과부 신세가 되었다는 연락을 받을 것이라고 한다. 라둔하게둔은 퍼트넘을 따라 요새에 이르고, 우리에 갇힌 곰을 풀어 병사들의 주의를 돌린 뒤 [[benedict-arnold|베네딕트 아놀드]]를 처치한다. 라둔하게둔이 이 배반 행각에 종지부를 찍을 때를 오랫동안 기다렸다며 한 번은 도망갔지만 오늘 너는 죽는다고 하자, 아놀드는 너는 누구냐며 한 번도 본 적이 없다고, 워싱턴의 사과가 부하들을 조종했다며 자신은 제정신이 아니었다고 한다. 웨스트포인트에서 한 짓은 바로 네 짓이라는 말에 아놀드는 그 요새에 가 본 적도 없다며, 워싱턴은 미쳤고 더 이상 인간이 아니라 괴물일 뿐이니 쓰러뜨려야 한다고, [[boston|보스턴]]에서 [[benjamin-franklin|벤자민 프랭클린]]을 찾으면 도와줄 테지만 먼저 그를 풀어 줘야 한다고 하고 숨을 거둔다. 그 순간 퍼트넘이 라둔하게둔을 쓰러뜨린다. 수레에서 깨어난 라둔하게둔에게 퍼트넘은 아놀드에게 실망했지만 쓰러지던 모습을 생각하니 웃음만 난다며, 곧 내 것이 될 도시 보스턴에 도착했다고, 워싱턴 님을 모욕하고 공격했던 자를 늑대 모자까지 씌워 선물로 바치면 벤자민 프랭클린 따위는 내치고 보스턴을 내게 주실 것이라고 한다. 라둔하게둔은 너희들 모두 미쳤다고 소리친다.\n\n## 에피소드2: 배반 — 프리즌 브레이크\n보스턴의 감옥에서 미국군 병사는 인도자가 우릴 살피시고 우린 왕을 사랑하며 폐하가 우리를 보살펴 주신다고 중얼거린다. [[israel-putnam|퍼트넘]]은 [[george-washington|워싱턴]]에게 선물이 있다며 마을 습격 때 맞섰던 놈 중 하나라고 [[ratonhnhaketon|라둔하게둔]]을 보여 주고, 워싱턴은 살아남았느냐며 놀란다. [[benjamin-franklin|벤자민 프랭클린]]이 자신도 반역자 샘 애덤스에게 가담한 야만인을 잡았다고 하자, 워싱턴은 두 놈을 목매달고 시민들 중에서도 몇 놈 골라 본보기로 처치하라고 한다. 프랭클린이 시민들까지는 좀 잔인하지 않느냐고 하자 워싱턴은 우리 자유를 지키고 우리를 노예로 삼으려 한 놈들을 죽이는 게 잔인하냐며 헌신을 증명하라고 하고, 퍼트넘에게 프랭클린이 나약해질까 걱정이라며 이 반란을 진압하면 누가 더 나은 책임자인지 생각해 보겠다고 한다. 라둔하게둔은 늑대의 힘으로 몸을 감춰 병사들을 감방에 가두고 빠져나오고, 옆 감방에서 [[kanentokon|카나도곤]]을 찾는다. 카나도곤은 라둔하게둔이 어머니와 함께 죽었다고 들었다며, 샘 애덤스의 반란에 참여했지만 우린 너무 적고 약했다고, 워싱턴은 사람들을 노예로 만들어 모든 것을 빼앗고 그 노예를 실어다 뉴욕에 자기 궁전을 지으려 하며, 노예를 조금 풀어 주려다 포위당해 붙잡혔다고 한다. 병사들은 프랭클린은 가혹하지만 퍼트넘은 더하다고 수군거린다.\n\n## 하늘 여행\n카나도곤은 라둔하게둔이 붉은 버드나무에서 가져온 차를 보고 그게 네 힘의 원동력이었다며, 워싱턴을 쓰러뜨리려면 정령의 힘이 필요하다고 마시려 한다. 라둔하게둔은 이 여행 때문에 어머니를 거역했다며 너무 위험하다고, 늑대의 도움을 받고도 포로가 되었다고 말리고, 모든 여행에서 길을 잃을 수도 있다며 자신이 가겠다고 한다. 차를 마신 라둔하게둔은 하늘 세계에서 독수리를 만나 그 힘을 얻는다.\n\n## 낙하 공격\n라둔하게둔은 독수리의 힘을 이용해 카나도곤과 함께 프랭클린을 공격한다. 프랭클린은 저 미친 야만인들을 죽이지 않으면 워싱턴 님이 우리 목을 날릴 것이라며 병사들을 다그친다. 라둔하게둔은 지붕 위에서 독수리처럼 날아들어 프랭클린을 찌른다. 가슴에서 피를 흘리며 쓰러진 프랭클린은 하얀 공간에서 여기가 어디냐며 이게 나인가, 드디어 제정신이 들었다고, 내가 무슨 짓을 한 거냐고 한다. 그때 워싱턴이 나타나 내 계획에 간섭하는 걸 더 이상 두고 보지 않겠다고 하고, 라둔하게둔은 유리 조각 같은 공간에서 늑대와 독수리의 힘으로 워싱턴과 싸운다. 워싱턴은 도망가 보라고 하고, 카니에티오는 왜 내게 반항하느냐며 널 지키려 했다고, 워싱턴은 넌 마을도 네 어미도 지키지 못했다며 전부 사라지라고 한다. 정신을 차린 라둔하게둔은 카나도곤에게 프랭클린을 잡았는데 워싱턴이 나왔다며 자신도 모르겠다고, 프랭클린을 놔둘 수는 없으니 워싱턴의 힘에서 해방시켜야 한다고 한다. 이후 프랭클린은 살아서 다시 등장한다.\n\n## 발송인에게 반송\n[[samuel-adams|새뮤얼 애덤스]]는 라둔하게둔이 누구든 추적할 수 있는 엄청난 사냥꾼이라고 들었다며, 자신은 몇 년 동안 자유를 위해 싸웠고 워싱턴이 우릴 새 시대로 인도할 거라 생각했지만 그는 변했고 다시 처음부터 시작해야 했다고, 두 번째 반란도 불안하다고 한다. 화약이 다 떨어졌다는 보고에 애덤스는 지금 보스턴을 떠나지 않으면 와해될 테니 그 전에 충성스러운 동지들을 풀어 줘야 한다며, 그동안 프랭클린을 유인할 사람이 필요하다고 한다. 라둔하게둔은 술집에서 체커를 두며 프랭클린이 퍼트넘에게 보내는 전언을 엿듣고, 이를 몰래 훔쳐 '퍼트넘 장군, 우리 각자의 위치와 권한에 대해 오해가 있는 것 같소. 항구에서 내일 밤 10시 사적인 미팅을 요청하오. 평소처럼 경비병이 우리 안전을 보장해 줄 거요. 친애하는 벤자민 프랭클린'이라는 내용을 확인한 뒤 되돌려 놓는다. 항구에서 병사는 프랭클린에게 퍼트넘 장군은 만날 수 없다며 워싱턴 폐하는 뉴욕의 반란을 처리하러 떠났다고, 퍼트넘이 폐하의 선언서를 전하라 했다고 한다. 프랭클린은 '이 증명서는 이스라엘 퍼트넘이 지금까지와 같이…'를 읽고 자신이 그에게 명령을 받느냐며 분노하다가, 경비병 대신 라둔하게둔을 발견한다. 라둔하게둔의 화살에 맞고 붙잡힌 프랭클린은 내가 괴물이 되었었다며 워싱턴의 거대한 힘이 정신을 혼미하게 했다고, 무언가에 조종당해 자의가 아니었으니 죽이지 말아 달라고 한다. 유일한 소원은 잘못을 되돌리는 것이며 왕을 없애는 데 헌신하겠다고, 워싱턴을 섬겨 와서 그의 습관을 잘 안다고 하자, 라둔하게둔은 일단 애덤스와 말해 봐야겠다고 한다.\n\n## 기개가 넘치는 자\n라둔하게둔이 포로라며 프랭클린을 데려오자 [[samuel-adams|새뮤얼 애덤스]]는 당장 끌고 가서 죽이라고 한다. 프랭클린은 돕고 싶다고 하지만 애덤스는 사촌 존을 죽인 살인자, 도체스터의 가족들, 올드 노스 교회를 불태우고 그 안의 사람을 전부 태워 죽인 일을 따지고, 프랭클린은 전부 끔찍한 일이라고 한다. 라둔하게둔은 워싱턴을 잡아야 일이 끝나며 프랭클린은 워싱턴을 잘 안다고 그를 감싼다. 프랭클린은 워싱턴이 뉴욕에 갔다고 하고, 애덤스는 맨해튼에 있는 제퍼슨의 반란군에 가담하면 왕을 협공할 수 있다고 한다. 카나도곤은 퍼트넘은 떠났고 보스턴 넥을 지키는 대장은 비밀리에 우리와 협력하고 있다고 하고, 애덤스는 병사들의 식량에 술을 타면 술에 취한 보스턴 넥 방어대를 돌파할 수 있다고 한다. 프랭클린은 워싱턴의 궁전을 방어할 특별한 방법을 자신이 고안했다며, 그것을 뚫으려면 특별히 무거운 금속이 필요하고 마을에 자신에게 충성하는 대장장이가 있다고 한다. 애덤스는 터무니없다면서도 뉴욕에서 볼 수 있기를 기대한다고 한다. 대장장이 빅 데이브는 그 금속을 말 편자로 써 버렸다며 그 말을 탄 사람은 지금 수도에 있을 것이라고 하고, 라둔하게둔은 그 말을 훔쳐 프랭클린에게 데려간다.\n\n## 움직이는 조각들\n프랭클린은 샘과 카나도곤이 보스턴 넥을 지키는 놈들에게로 떠났다며, 금속을 녹이려면 보험 삼아 어떤 장교에게 맡겨 둔 설계도가 필요하다고 한다. 술집에서 그 장교는 자신을 이기면 주겠다며 체커를 두자고 하고, 오늘 밤 보스턴 넥의 싸움은 학살에 가까웠다며 퍼트넘이 경비대장이 반란에 가담했다는 소문을 퍼뜨려 영국군들을 속여 보스턴 넥에 몰아넣고 뒤통수를 쳤다고, 자신이 거기 있었고 애덤스가 쓰러지는 걸 봤다고 한다. 라둔하게둔은 체커판으로 장교를 쓰러뜨리고 설계도를 챙긴다. 보스턴 넥에서 그는 카나도곤의 토마호크와 잘린 손가락, 피가 말라붙은 샘의 옷 조각을 찾고, 목격자는 반란군이 거의 4대 1로 압도당했다며 그런 학살극은 본 적이 없다고 한다. 라둔하게둔은 퍼트넘이 사격을 명령하고 애덤스를 권총으로 내리쳐 죽인 뒤 카나도곤의 토마호크로 카나도곤을 내리치는 장면을 그려 본다.\n\n## 풀려난 아킬라\n라둔하게둔은 프랭클린에게 보스턴 넥은 퍼트넘의 함정이었고 애덤스와 카나도곤은 전부 죽었다고 하고, 지상 경로가 모두 막혔으니 바다로 가야 한다고 한다. 프랭클린은 아주 좋은 배를 알지만 자신이 너무 알려져 있다고 하고, 미국군 병사의 옷으로 변장한 프랭클린을 라둔하게둔은 우습다고 한다. 라둔하게둔은 병사들에게 들키는 프랭클린을 지키며 [[robert-faulkner|로버트 폴크너]]에게 데려가고, 폴크너는 네 부하가 내 배를 훔쳤다며 프랭클린의 멱살을 잡는다. 라둔하게둔은 프랭클린이 지금은 반란군의 편이라며 배를 돌려받아야 하지 않겠느냐고 하고, 폴크너는 [[aquila|아킬라]]를 밧줄에서 풀어 주면 그동안 선원을 모으겠다고 한다.\n\n## 뉴욕으로의 탈출\n라둔하게둔은 폴크너와 선원들이 헤엄쳐 아킬라에 오르는 동안 부두의 병사와 저격수들을 막아 낸다. 그때 [[israel-putnam|퍼트넘]]이 살아 있는 [[kanentokon|카나도곤]]을 붙잡고 나타나 조금이라도 움직이면 이 놈은 죽는다며 부하들을 불러 투항하라고 하고, 카나도곤은 도망가라고 외친다. 라둔하게둔은 늑대의 힘으로 몸을 감춰 퍼트넘을 처치한다. 퍼트넘은 내가 그 끔찍한 일들을 했단 말이지, 그 홀 때문이었지만 변명할 수는 없다며, 모두가 악에 빠져 있고 그 사과 때문이라고 말한다. 아킬라에서 카나도곤은 네가 항구를 떠나는 게 마지막 기회란 걸 알고 있었고 그가 날 고문했다고 하고, 라둔하게둔은 신경 쓰지 말라고 한다. 육지가 보이자 두 사람은 수평선 위로 우뚝 솟은 거대한 피라미드 모양의 궁전을 바라본다. 화면에는 '뉴욕'이 나온다.\n\n## 심연의 바다\n카나도곤은 대체 어떤 사람이 저런 걸 지을 수 있겠느냐고 한다. 왕의 깃발을 달지 않은 [[aquila|아킬라]]에 함대가 다가오자, 라둔하게둔은 적선을 물리친 뒤 저들의 깃발을 모아 다른 배로 위장하자고 한다. 폴크너가 멋진 해전이 얼마나 날 흥분시키는지 잊고 있었다며 자네 아버지가 선원이었느냐고 묻자, 라둔하게둔은 할아버지 [[edward-kenway|에드워드]]가 거친 선원들과 함께 바다를 누볐다고 들었다며, 왕을 위해서가 아니었고 말하기에는 아주 긴 다른 시대의 이야기라고 한다. 기뢰밭을 지나 적 함대를 물리치지만 포가 고장 나 더 이상 화력이 없자, 라둔하게둔은 폴크너에게 전속력으로 배를 몰게 한 뒤 모두 배를 버리게 하고 해안에서 보자고 한다. 그리고 아킬라를 적의 기함에 들이받는다.\n\n## 에피소드3: 속죄 — 카나도곤의 죽음\n겨우 살아서 해안에 닿은 [[benjamin-franklin|프랭클린]] 앞에 [[george-washington|워싱턴]]이 말을 타고 나타나 가관이지 않느냐고 하고, 프랭클린은 다시 네 힘에 굴복하지 않겠다고 한다. 그때 [[kanentokon|카나도곤]]이 워싱턴을 덮쳐 토마호크로 내리치려 하지만, 병사들의 총검과 총탄을 맞고 워싱턴 위로 쓰러져 숨을 거둔다. 워싱턴은 이 놈을 떼어 놓으라고 하고, 홀을 주워 든 병사에게 다시는 손대지 말라고 한다. 프랭클린은 라둔하게둔에게 그는 자신이 한 일을 속죄하고 싶어 했고 내 생명을 살렸으며 워싱턴을 거의 죽일 뻔했다고 전한다.\n\n## 하늘 여행\n라둔하게둔은 토마호크보다 더 대단한 것이 필요하다며 차를 꺼낸다. 프랭클린이 자신이 만든 열쇠가 있다고 하자, 그런 장신구는 문을 여는 것밖에 못 한다며 동물의 정령은 우리가 모르는 걸 알고 있으니 그들에게 가면 가르쳐 줄 것이라고 한다. 하늘 세계에서 카니에티오는 어째서 이곳에 다시 돌아왔느냐며, 네가 사라지는 걸 모르느냐고, 넌 나를 거역했고 내 마지막 소망을 저버렸다고 한다. 라둔하게둔은 창에 찔린 거대한 곰을 구해 곰의 힘을 얻고, 금빛 병사들을 부리는 워싱턴의 환영을 물리친다. 깨어난 라둔하게둔에게 프랭클린은 초조했다며 자네 눈에 무슨 일이 있었느냐고 묻고, 라둔하게둔은 흩어져서 제퍼슨과 반란군을 찾자고 한다.\n\n## 푸른 바다의 이별\n프랭클린은 반란군들이 우리가 항구에서 워싱턴과 맞설 때 피라미드를 공격했다고 알리고, 라둔하게둔은 그들의 퇴로가 막혀 뿔뿔이 흩어지고 말 것이라며 그곳으로 간다. [[thomas-jefferson|토마스 제퍼슨]]은 워싱턴이 우릴 완전히 포위했다며 그 재주를 다시 써 달라고 하고, 라둔하게둔은 곰의 힘으로 관문들을 부숴 지원군을 막는다. 그 소란에 워싱턴은 시민들이 피라미드를 공격한다는 말을 듣고, 내가 바로 시민이며 스스로 자유를 위해 나를 던졌고 그들을 위해 일생을 희생해 영국을 몰아내고 자유를 쟁취했는데 아직도 반항한다며 이건 미친 짓이라고 한다. 병사는 당신은 우리 인도자라고 한다. 제퍼슨은 라둔하게둔이 부하들을 살렸다며 모두 흩어져 도시 속에 숨고 조금 후에 만나 다음 행동을 논의하자고 한다.\n\n## 식량 제공\n[[thomas-jefferson|제퍼슨]]은 라둔하게둔 같은 사람이 있다면 사람들을 쉽게 도울 수 있을 것이라고 하지만, 라둔하게둔은 자신의 목표는 워싱턴을 죽이는 것이고 나머지는 알 바 아니라고 한다. 제퍼슨은 뉴욕 사람들의 지지를 받지 못하면 워싱턴을 쓰러뜨릴 수 없다며, 그들은 굶주리고 있으니 식량을 주면 승리할 수 있지만 모든 식량은 타락한 도시 속에서도 가장 타락한 장교 존 핏츠윌리엄스가 관리한다고 한다. 핏츠윌리엄스는 돈이 없다는 시민에게 진짜 남자라면 훔쳐서라도 돈을 가지고 오라고 하고, 병사들은 국왕 폐하도 당근과 순무를 팔아서 얻는 이득을 나눠 먹고 있다고 수군거린다. 라둔하게둔은 핏츠윌리엄스를 처치하고, 수레 밑에 숨어 있던 워렌에게 토마스 제퍼슨이 배고픈 사람들을 위해 이 식량을 필요로 한다고 한다. 워렌은 수레를 몰아 사람들에게 토마스 제퍼슨 씨가 구해 주신 식량이라고 외치고, 라둔하게둔은 약간의 당근만으로 저들의 충성을 얻었다고 한다.\n\n## 일보 전진\n제퍼슨은 지난 3일간 사라졌던 친구 [[paul-revere|폴 리비어]]의 아내와 아들에게 안부를 전해 주고 왔을 뿐이라며, 리비어는 도시의 미국군의 경계를 늦추려 집집마다 다니며 사람들의 믿음과 지원을 얻었다고 한다. 라둔하게둔은 시민들이 우리를 위해 싸운다면 워싱턴 대신 새로운 지도자를 찾을 수 있을 것이라며 리비어의 일을 돕겠다고 하고, 제퍼슨은 이 나라는 민중들이 이끌어야 한다고 한다. 프랭클린과 함께 엿들은 워싱턴의 연설에서 워싱턴은 미합중국의 시민들이여 난 겸손한 마음으로 이 자리에 섰다며, 전쟁의 황폐함과 식량의 부족과 범죄는 제퍼슨의 선동적인 살인자들이 꾸민 일이고 이 반란을 없애는 일이 다가올 미래의 전초전이 될 것이라고 한다. 그리고 많은 병사를 모집하고 강력한 함대를 구축해 사악한 적 영국의 해안을 습격하고, 그들의 땅을 피로 물들이고 영국인들의 뼈는 곡식을 위한 비료로, 영국 사람들은 우리의 노예로 삼겠다며 우리나라는 가장 강력한 군주의 나라, 미합중국이 될 것이라고 한다. 라둔하게둔이 리비어의 일을 이어받자 시민들은 국왕을 끌어내리고 제퍼슨과 함께 자유를 위해 싸우자고 외친다.\n\n## 신호\n제퍼슨은 도시 전체가 봉기할 준비가 되었다며, 워싱턴이 영국과 싸울 때는 진심으로 그를 믿었지만 최근 몇 년 동안 그를 본 후 끌어내려야 한다고 생각했다고 한다. 군사 구역에 사람을 배치했다는 말에 라둔하게둔은 혁명의 시작을 신호로 알림과 동시에 그들의 화약을 전부 없애야 한다고 한다. 군사 구역에서 처형당할 뻔한 [[godfrey|고프리]]를 구하자 그는 조금만 더 빨리 올 수 없었느냐고 하고, 탑에 불을 붙여 화약고 위로 떨어뜨리자고 한다. 라둔하게둔은 탑에 불을 붙이고 고프리가 탑 아래에 모아 둔 화약통을 터뜨려 탑을 무너뜨린다.\n\n## 불의의 전당\n[[thomas-jefferson|제퍼슨]]은 계획이 잘 되었다며 워싱턴의 군대는 흩어졌고 궁전은 무방비 상태라고 하고, [[benjamin-franklin|프랭클린]]은 작동 방식은 까다롭지만 방어를 푸는 데 도움이 될 것이라며 열쇠를 건넨다. 피라미드 안에서 라둔하게둔은 강제로 열린 문과 느슨한 장치를 살피며 어머니가 이곳에서 워싱턴의 홀을 가지고 달아났던 길을 되짚고, 어머니는 워싱턴을 막지 못했지만 자신은 그를 어머니 곁으로 보낼 수 있을 것 같다고 한다. 동물 우리에서는 마른 핏자국과 이빨 자국을 찾고, 수문을 지나 열쇠로 옥좌의 방에 들어가 어머니가 시작한 일을 이제 끝낼 시간이라고 한다.\n\n## 피할 수 없는 대결\n피라미드 꼭대기에서 워싱턴은 결국 너로군이라고 한다. 라둔하게둔이 선악과를 주면 목숨은 살려 주겠다며 그게 당신을 조종하고 있고 당신은 선악과의 힘에 오염되었다고 하자, 워싱턴은 흥미로운 물음이라며 네가 그것을 가진다면 국가를 조종할 수 있느냐고 묻는다. 진정한 지배자는 민중이라는 대답에 워싱턴은 그럼 우리 둘 다 주인이 아니라며, 네가 이 힘을 가진다면 그들의 종이 될 것이냐 주인이 될 것이냐고 묻고, 대답하지 않자 내가 이곳의 유일한 왕이라고 한다. 라둔하게둔은 늑대와 독수리와 곰의 힘으로 싸워 유리 천장을 무너뜨리고 워싱턴을 쓰러뜨린다. 그러자 카나도곤은 자신이 워싱턴을 끌어내리려다 죽었다며 선악과를 쫓지 말라고, 카니에티오는 하늘 여행이 너를 파멸의 길로 이끌 것이라며 선악과를 위한 싸움을 그만두라고 하고, 옥좌에 앉은 암살자 복장의 코너는 이제 기회라며 선악과를 잡으라고 한다.\n\n## 현실\n라둔하게둔이 선악과에 손을 뻗는 순간 환상이 무너지고, 숲속에서 암살자 복장의 [[ratonhnhaketon|코너]]와 [[george-washington|워싱턴]]이 마주 선다. 코너가 사령관님이라고 하자 워싱턴은 가져가라며 자신은 그걸 원하지 않는다고 하고, 코너는 누구도 절대적인 힘을 소유할 수는 없다고 한다. 워싱턴은 바위라도 묶어서 바다 밑바닥으로 던져 버리라고 하고 말을 타고 떠난다. 집무실에서 워싱턴 앞에 의문의 남자가 나타나 교착 상태가 되었다며, 공화국은 수많은 당파들 사이에서 살아남을 수 없고 선출된 대표들 때문에 전쟁이 생겼으니 공화국의 약점을 보완할 강력한 사람이 중심에 서야 하며, 그가 왕의 이름을 받는다면 세상 사람들에게도 인정받을 것이라고 한다. 워싱턴은 솔직하게 대답하겠다며 자네의 제안은 조국에 닥칠 최악의 사태가 될지도 모르고 자네 방식에 동의하지 않는 사람을 찾을 수 없을지도 모르지만, 자네의 나라와 후손들이 걱정된다면 그러한 것들을 마음속에서 사라지게 하고 다시는 입 밖에 내지 말라고 한다. 아킬라에서 코너는 선악과를 바다에 던지고, 다 되었다며 돌아가자고 한다.\n\n## 시작 (메모리 유물)\n메모리 유물을 모두 모으면 이 이야기가 어떻게 시작되었는지 볼 수 있다. 워싱턴은 숲에서 코너를 찾아내 새로운 적들이 자신을 공격했고 굴복해야 할지도 모르겠다며, 꿈 때문에 미쳐 버릴 것 같다고 한다. 꿈속에서 그는 전쟁이 한창일 때 마운트 버넌의 집에서 마사와 함께 정원을 손질하며 평화롭고 만족스러웠고, 꿈에 코너도 나왔다고 한다. 요크타운에서 사로잡은 장교로부터 얻은 물건에 뭔지 모를 매력이 있어 가져왔지만 그 장교가 누구인지는 기억나지 않는다며, 이건 이 사과가 만든 꿈이라고 한다. 코너가 그것을 보려고 손을 대자 카니에티오가 라둔하게둔, 일어나라며 그를 깨우는 장면으로 이어진다.",
        sources: [...at(AC3_TY1, [29, 1994]), ...at(AC3_TY2, [17, 1640]), ...at(AC3_TY3, [17, 2108]), ...at(AC3_TY4, [19, 1601]), ...at(AC3_TY5, [19, 1484]), ...at(AC3_TY6, [20, 1294]), ...at(AC3_TY7, [20, 1405]), ...at(AC3_TY8, [322, 500])]
      },
      {
        id: "thomas-jefferson", title: "토마스 제퍼슨", category: "인물",
        aliases: ["제퍼슨"],
        summary: "워싱턴 왕의 폭정에서 맨해튼의 반란군을 이끄는 인물.",
        body: "## 개요\n[[tyranny-king-washington|워싱턴 왕의 폭정]]에서 맨해튼에 있는 반란군을 이끈다. [[samuel-adams|새뮤얼 애덤스]]는 제퍼슨의 반란군에 가담하면 왕을 협공할 수 있다고 했다. 라둔하게둔 일행이 항구에서 [[george-washington|워싱턴]]과 맞설 때 반란군을 이끌고 뉴욕의 피라미드를 공격했다가 포위되었고, [[ratonhnhaketon|라둔하게둔]]의 도움으로 주 관문을 통해 후퇴했다. 자네가 내 부하들을 살렸다며 모두 흩어져 도시 속에 숨어야 한다고, 조금 후에 만나서 다음 행동을 논의하자고 했다.\n\n## 봉기\n뉴욕 사람들의 지지 없이는 워싱턴을 쓰러뜨릴 수 없다며 라둔하게둔에게 굶주린 시민들에게 식량을 나눠 달라고 했고, 시민들은 그의 이름을 외쳤다. 사라진 친구 [[paul-revere|폴 리비어]]의 일을 라둔하게둔이 이어받자 이 나라는 민중들이 이끌어야 한다고 했다. 워싱턴이 영국과 싸울 때는 진심으로 그를 믿었지만 최근 몇 년 동안 그를 본 후 끌어내려야 한다고 생각했다며, 도시 전체의 봉기를 준비했다.\n\n## 현대의 언급\n2012년 [[shaun-hastings|션]]은 워싱턴과 제퍼슨 같은 사람이 노예를 부리면서 자유와 평등을 위해 평생을 바친 건 극도의 위선이라고 했다.",
        sources: [...at(AC3_TY5, [73, 75], [1145, 1440]), ...at(AC3_TY6, [20, 110], [500, 535], [1007, 1040]), ...at(AC3_P23, [23, 1294])]
      },
      {
        id: "aveline", title: "아블린 드 그랑프레", category: "인물",
        aliases: ["아블린"],
        summary: "어쌔신 크리드: 리버레이션의 주인공. 뉴올리언스에서 태어난 프랑스계·아프리카계 암살자로, 1759년 암살단에 들어갔다.",
        body: "## 개요\n어쌔신 크리드: 리버레이션의 주인공이다. 도입부의 [[abstergo|앱스테르고]] 화면은 그녀를 [[new-orleans|뉴올리언스]]에서 태어난 프랑스계·아프리카계 혈통으로, 1759년 [[assassins|암살단]]에 들어간 인물로 소개하고, 한글 자막은 두 신분 사회에 걸쳐 있는 18세기의 암살자라고 한다. 스승은 [[agate|아가테]]이고, 뉴올리언스에서는 [[gerald-blanc|제랄드 블랑]]과 함께 일한다.\n\n## 가족\n아버지는 무역 회사를 운영하며 아블린에게 숙녀라기보다 씩씩한 사내 같다고 한다. 새어머니는 아블린을 친딸이나 다름없다고 여기면서도 그녀의 평판을 걱정한다. 아블린은 어린 시절 시장에서 어머니를 잃어버린 악몽을 꾸며, 어머니가 남긴 목걸이를 보며 어머니가 자신을 잊었는지 사라졌는지 궁금해한다. 1768년 무렵 아버지는 친어머니의 이름이 [[jeanne|잔]]이라고 말하며 그녀의 일기장에서 나온 한 페이지를 아블린에게 건넸다.\n\n## 활동\n1765년 무렵 노예가 사라지는 농장에서 [[therese|테레즈]]를 구했고, 아버지 회사의 화물을 훔친 일의 배후로 [[de-ferrer|라파엘 호아킨 드 페레]]의 이름을 알아냈다. 총독 저택에서 페레와 총독 [[dabbadie|다바디]]의 거래를 엿들은 뒤 총독을 쓰러뜨렸다. 1766년 무렵 습지에서 [[elise-lafleur|엘리즈 라플뢰르]]와 함께 가짜 마칸달 [[baptiste|밥티스트]]를 쓰러뜨렸고, 그에게서 자신의 목걸이가 아가테를 배신하게 만든 여자의 것과 똑같다는 말을 들었다. 1768년 무렵에는 블랑이 마련한 창고를 형제단의 새 본부로 삼고, 다시 사라지기 시작한 사람들을 쫓아 스페인군 요새를 습격했다.\n\n## 변장\n노예 옷으로 갈아입으면 노예들 사이에 섞여 들 수 있어, 노예 복장이 준비된 의상실을 이용한다. 귀부인 복장일 때는 [[dominguez|도밍게스]] 선장 같은 이들을 매력으로 꾀어내기도 한다.\n\n## 연도 (어쌔신 크리드: 리버레이션)\n[[animus|애니머스]] 메모리 정보는 다바디 총독을 제거하고 2년이 흘렀다고 하지만, 위키는 아블린이 그다음 해에 [[agate|아가테]]의 연락을 받았다고 한다. 노예 조지를 구하는 장면에는 '1773 뉴올리언스'라는 화면이 나오지만, 위키에 따르면 1776년의 일이다.\n\n## 울로아와 멕시코\n1768년 무렵 [[ulloa|울로아]] 총독을 끌어내려고 블랑과 함께 폭동을 부추기고 화약 마차를 빼앗았으며, 스페인 군용선을 폭파했다. 아가테의 명령으로 울로아를 습격했지만 그를 살려 보냈고, 이 일로 아가테와 크게 다툰 뒤 적을 따라 멕시코로 가기로 했다. 1769년 무렵 블랑에게 무기를 맡기고 노예들 사이에 섞여 [[chichen-itza|치첸이차]]로 갔다. 그곳에서 [[de-ferrer|페레]]를 쓰러뜨리고 [[prophecy-disk|예언의 원반]] 반쪽을 찾았으며, 살아 있던 어머니 [[jeanne|잔]]을 만났다.\n\n## 귀향과 두 번째 원반\n1771년 뉴올리언스로 돌아와 [[vazquez|바스케스]]가 스페인 병사들을 매수하고 있다는 것을 알아냈다. 아가테에게 예언의 원반 반쪽을 보여 주었지만 아가테는 눈앞에서 치우라고 했다. 밀수꾼들과 함께 바스케스의 보급선을 약탈했다. 1772년 치첸이차로 돌아가 어머니 [[jeanne|잔]]에게서 지도를 받고 [[prophecy-disk|예언의 원반]] 나머지 반쪽을 손에 넣었다.\n\n## 스파이와 결말\n1776년 무렵 노예 조지를 구해 북쪽으로 보냈고, 같은 해 바스케스를 처치했지만 그는 스파이가 아니었으며, 그날 아버지가 세상을 떠났다. 1777년 뉴욕에서 [[ratonhnhaketon|코너]]와 함께 [[george-davidson|조지 데이비드슨]]을 쫓았고, 그의 단서로 새어머니 [[madeleine|마들렌]]이 스파이라는 것을 알아냈다. 스승 [[agate|아가테]]에게 알렸지만 아가테는 그녀를 공격한 뒤 스스로 몸을 던졌다. 아블린은 마들렌에게 맹세하고 예언의 원반을 건넸지만, [[erudito|에루디토]]가 보여 준 숨겨진 장면에서는 마들렌을 처치하고 목걸이를 원반에 끼웠다.\n\n## 앱스테르고의 소개 (어쌔신 크리드 IV)\n앱스테르고 엔터테인먼트 직원 안내서는 2012년 출시한 리버레이션을 [[templars|템플 기사단]]의 도움으로 빛을 찾은 타락한 암살자 아블린 드 그랑프레의 이야기라고 소개한다.\n\n## 역사 속의 위인 (어쌔신 크리드 IV)\n앱스테르고의 '역사 속의 위인' 자료는 [[madeleine|마들렌]]이 무너진 집에서 구해 낸 고아 아블린 드 그랑프레의 손에 생을 마감했다고 적고 있다.",
        sources: [...at(ACL_P1, [80, 100], [137, 370], [377, 2214]), ...at(ACL_P2, [30, 2400]), ...at(ACL_P3, [20, 2002]), ...at(ACL_P2, [30, 70]), ...at(ACL_P4, [52, 1677]), ...at(ACL_P5, [20, 2242]), ...at(ACL_P6, [39, 2042]), ...at(ACL_P7, [25, 876]), ...at(ACL_P8, [33, 1602]), ...at(ACL_P9, [25, 784]), ...at(ACL_P10, [19, 1278]), ...at(ACL_P8, [33, 760]), ...at(AC4_P2, [280, 290]), ...at(AC4_P28, [300, 330])]
      },
      {
        id: "gerald-blanc", title: "제랄드 블랑", category: "인물",
        aliases: ["블랑", "제랄드"],
        summary: "아블린 아버지의 무역 회사에서 일하는 사람. 아블린의 암살단 일을 돕는다.",
        body: "## 개요\n[[aveline|아블린]]의 [[philippe-de-grandpre|아버지]] 회사에서 일하며, 아버지는 그를 블랑 군이라고 부르며 믿는다. 아블린의 새어머니는 그가 아블린에게 청혼할 생각이 있는 것처럼 말하고, 아버지도 나중에 제랄드가 아블린의 남편이 될지도 모른다고 했다. 말끝을 '그...' 하고 자주 흐린다.\n\n## 암살단 일\n1765년 무렵 [[dominguez|도밍게스]]의 배에서 나온 문서에서 [[de-ferrer|라파엘 호아킨 드 페레]]의 이름을 알아보았고, [[agate|아가테]]의 연락책이 전한 정보를 아블린에게 알렸다. 총독 저택 근처의 집을 의상실로 사라며 돈을 내주었다. 1768년 무렵에는 창고를 [[assassins|형제단]]의 새 본부로 꾸며 아블린에게 보여 주고, 그녀를 위해 양산 무기를 만들어 주었으며, 마을 밖으로 빨리 가는 길을 마련했다.\n\n## 울로아와 멕시코\n1768년 무렵 자신은 예리한 블랑, 지루한 블랑, 평범한 회계사가 아니라며 화약 마차를 빼앗는 [[aveline|아블린]]의 길잡이로 따라나섰다. [[ulloa|울로아]]를 끌어내려고 스페인 군용선을 노리자고 제안했다. 1769년 무렵 멕시코로 떠나려는 아블린을 찾아가 그녀를 좋아한다고 털어놓았고, 멕시코행 배에 오르는 방법을 알려 주며 무기를 맡아 두었다.\n\n## 1771년\n돌아온 [[aveline|아블린]]에게 스페인인들이 우호적으로 바뀌었다면서도 스페인 병사들이 습지에서 문제를 일으킨다고 알리고, 맡아 두었던 무기를 돌려주었다.\n\n## 1776~1777년\n[[vazquez|바스케스]]를 찾는 아블린의 파트너로 함장의 무도회에 함께 갔다. 아블린의 아버지가 세상을 떠난 뒤 1777년 무렵 편지로 아블린을 뉴욕의 [[ratonhnhaketon|코너]]에게 보냈다. [[erudito|에루디토]]가 보여 준 결말에서 [[madeleine|마들렌]]을 처치한 아블린에게 다가왔다.",
        sources: [...at(ACL_P1, [785, 1044], [1044, 1310], [1506, 1839]), ...at(ACL_P3, [118, 357], [357, 1210]), ...at(ACL_P4, [52, 1000]), ...at(ACL_P5, [52, 300]), ...at(ACL_P6, [80, 180]), ...at(ACL_P8, [1034, 1120]), ...at(ACL_P9, [60, 80])]
      },
      {
        id: "agate", title: "아가테", category: "인물",
        aliases: [],
        summary: "아블린의 스승. 프랑수아 마칸달의 제자였으며 습지에 숨어 지낸다.",
        body: "## 개요\n[[aveline|아블린]]의 스승이다. 그가 일생을 바친 [[assassins|형제단]]의 지도자이자 사제였던 [[francois-mackandal|프랑수아 마칸달]]의 제자였다. 습지 깊은 곳에 숨어 지내며 편지와 단서로 아블린을 부른다. 연락책을 통해 정보를 모으며, 습지에 '사무실'을 두었다.\n\n## 가짜 마칸달\n1766년 무렵 마칸달을 사칭하는 자가 나타나자 아블린에게 그의 정체와 배후를 밝히라고 하며 마칸달의 바람총을 건넸다. 가짜 마칸달 [[baptiste|밥티스트]]는 아가테가 한때 자신의 제자였으며 바람총을 훔쳐 달아났고, 처음 자신을 배신한 것도 한 도둑 여자 때문이었다고 말했다. 아블린의 보고를 받은 아가테는 그 자가 자신을 끌어내지 못해 다행이라며, 그랬다면 형제단은 우리를 살려 두지 않았을 것이라고 했다.\n\n## 잔\n어쌔신 크리드: 리버레이션 영상의 [[animus|애니머스]] 메모리 정보에 따르면 아가테는 아블린의 어머니 잔을 알고 있었으면서 이 사실을 일부러 숨겼고, 이것이 드러나면서 스승과 제자 사이에 긴장감이 흐른다.\n\n## 결별\n1768년 무렵 묘지에서 [[aveline|아블린]]에게 네가 변심하는 나쁜 꿈을 꾸었다며 충성심을 보여 달라고 하고, 라 발리즈를 떠난 [[ulloa|울로아]] 총독을 기습해 죽이라고 명령했다. 아블린이 울로아를 살려 보내자 지시를 정면으로 위반했다며 분노했고, 아블린은 스승이 너무 죽이는 데 연연한다고 맞섰다. 아가테는 암살자가 절제를 못하면 어찌 되겠느냐며 후회하게 될 것이라고 했다. 이후 [[gerald-blanc|블랑]]에게 아블린이 멕시코에서 싸우게 될 것이라고 경고했다.\n\n## 원반\n1771년 무렵 [[aveline|아블린]]이 [[prophecy-disk|예언의 원반]] 반쪽을 보여 주자 원래 자리에 두었어야 했다며, 땅에 묻든 가루로 만들든 다시는 자신의 눈에 띄지 않게 하라고 했다. [[vazquez|바스케스]]의 병사들에게는 징표를 심어 두고 부두교의 저주처럼 보이게 하는 계획을 세웠다.\n\n## 최후\n1777년 무렵 아블린이 스파이가 양어머니라고 하자 부정한 피가 흐르는 가족이라며 독으로 아블린을 공격했다. 원반의 지식은 우리 모두를 파멸시킬 것이라 했고, 아블린의 어머니 곁에 머물렀어야 했다며 아블린이 뒤틀린 괴물이 되었다고 했다. 아블린이 도망치라고 하자 겁쟁이처럼 죽지 않겠다며 스스로 몸을 던졌다. 애니머스 메모리 정보는 그가 암살자로서 실패했을 뿐 아니라 아블린을 불신했다고 한다.\n\n## 이사진 이메일 (어쌔신 크리드 IV)\n2013년 [[abstergo|앱스테르고]] 엔터테인먼트의 크리스토퍼 다비는 아블린의 스승이었던 아가테가 아주 괴상한 데 빠져 있었다고 이메일에 적었다.",
        sources: [...at(ACL_P1, [1506, 1839]), ...at(ACL_P2, [30, 379], [1522, 2119], [2348, 2400]), ...at(ACL_P3, [20, 50]), ...at(ACL_P4, [960, 1677]), ...at(ACL_P6, [1040, 1420]), ...at(ACL_P10, [302, 742]), ...at(AC4_P15, [1850, 1870])]
      },
      {
        id: "de-ferrer", title: "라파엘 호아킨 드 페레", category: "인물",
        aliases: ["페레"],
        summary: "뉴올리언스에서 음모를 꾸미는 템플 기사단 쪽 인물. 총독과 가짜 마칸달을 뒤에서 움직였다.",
        body: "## 개요\n[[gerald-blanc|블랑]]이 알고 있던 이름으로, [[dominguez|도밍게스]]의 배에서 나온 문서에서 화물 도난의 배후로 드러났다. 도밍게스에 따르면 페레는 [[new-orleans|뉴올리언스]]를 오가는 운송비를 내는 사람이며 비밀이 많다.\n\n## 총독과의 거래\n1765년 무렵 총독 [[dabbadie|다바디]]에게 스페인인들을 장악하면 진정한 목적을 달성할 힘을 얻을 것이라며, 인력을 제공해 주면 산토도밍고에서와 같은 일은 다시 일어나지 않을 것이라고 했다. 만찬으로 돌아가며 [[assassins|형제단]]의 죽음을 위해 건배하자고 했다.\n\n## 밥티스트\n1766년 무렵 가짜 마칸달 [[baptiste|밥티스트]]와 손잡았다. 밥티스트가 뉴올리언스의 귀족들을 독으로 처리하고 노예들의 원수를 갚으면, 이 강을 진정으로 활용할 줄 아는 자가 강을 지배하게 될 것이라고 했고, 밥티스트는 그 뒤 [[templars|템플 기사단]]에 들어갈 예정이었다. [[agate|아가테]]는 페레가 나중에 대가를 치를 것이라고 했다. 이후 2년 동안 [[aveline|아블린]]은 그의 흔적을 찾지 못했고, 1768년 무렵 그가 뉴올리언스에 돌아왔다.\n\n## 치첸이차와 최후\n1769년 무렵 [[chichen-itza|치첸이차]]의 야영지에서 끌고 온 일꾼들에게 새로운 삶을 약속하는 연설을 했다. 감독관에게 쿠바에서부터 뉴올리언스까지 모든 일꾼들을 철저히 비밀을 지키며 쓸어 담았다며 그 분은 이미 실망했다고 하고, [[vazquez|바스케스]]가 곧 뉴올리언스에 도착한다고 했다. 탈출한 노예는 직접 처형하고 싶어 했으며, 마칸달이 겪었던 일이 다시 일어나면 안 된다며 독 대신 축제를 열기로 했다. 동굴에서 [[prophecy-disk|예언의 원반]]을 찾은 [[aveline|아블린]] 앞에 나타나 그녀가 자신의 경쟁자들을 제거해 주었다며 적만 아니었다면 친구로 삼았을 것이라고 했지만, 아블린에게 쓰러졌다.",
        sources: [...at(ACL_P1, [1506, 1839], [1839, 2214]), ...at(ACL_P2, [30, 215], [1522, 2348], [2348, 2400]), ...at(ACL_P3, [20, 50], [118, 357]), ...at(ACL_P5, [300, 1080], [1400, 1500], [1960, 2040])]
      },
      {
        id: "dabbadie", title: "다바디", category: "인물",
        aliases: ["다바디 총독"],
        summary: "뉴올리언스의 총독. 페레와 결탁했다가 아블린에게 쓰러졌다.",
        body: "## 개요\n[[new-orleans|뉴올리언스]]의 총독이다. 1765년 무렵 자신의 저택에서 [[de-ferrer|페레]]에게 원활한 식민지 양도를 위해 최선을 다하고 인원도 필요한 만큼 제공하겠지만 총독의 자리는 지켜야 한다고 했다.\n\n## 최후\n[[aveline|아블린]]에게 쓰러진 그는 기사단은 미래이며 [[templars|템플 기사단]]이 식민지를 프랑스 영토로 지킬 것이라고 했다. 페레가 왜 일꾼을 원하느냐는 물음에는 아무것도 모른다며 들고일어나기 쉬운 노예와 부랑자를 보냈을 뿐이라고 하고 숨을 거두었다. 1768년 무렵 아블린은 그를 처치했을 때 노예 실종이 끝난 줄 알았다고 회상했다.",
        sources: [...at(ACL_P1, [1839, 2214]), ...at(ACL_P3, [847, 1210])]
      },
      {
        id: "dominguez", title: "카를로스 도밍게스", category: "인물",
        aliases: ["도밍게스"],
        summary: "뉴올리언스를 오가는 배의 선장. 페레의 화물을 실어 날랐다.",
        body: "## 개요\n[[maxent|생 막생]]의 화물이 사라진 배의 선장이다. 1765년 무렵 [[aveline|아블린]]에게 화물은 가야 할 곳에 제대로 도착할 것이라며 와인을 권했고, 그 사이 아블린은 그의 문서를 훔쳤다. 1768년 무렵에는 술집에서 술에 취한 채 아블린에게 [[de-ferrer|페레]]가 [[new-orleans|뉴올리언스]]를 오가는 요금을 지불했을 뿐이라고 했다.\n\n## 군용선\n1768년 무렵 스페인 군용선에서 [[aveline|아블린]]과 다시 마주쳤다. 아블린을 마녀, 메두사라 부르며 부하들에게 체포하라고 했지만 부하들이 쓰러지자 살려 주면 술도 끊고 교회에도 가고 수도사처럼 살겠다고 빌었고, 아블린은 도망치라고 했다.",
        sources: [...at(ACL_P1, [1044, 1310]), ...at(ACL_P3, [118, 357]), ...at(ACL_P4, [770, 900])]
      },
      {
        id: "maxent", title: "생 막생", category: "인물",
        aliases: [],
        summary: "뉴올리언스의 상인. 배에서 화물을 도둑맞았다.",
        body: "## 개요\n1765년 무렵 배에서 화물을 도둑맞은 상인이다. 어떤 악마 같은 놈이 자신으로 변장해 서명까지 흉내 냈다며, 선원들이 뇌물을 받았다면 선장은 더할 것이라고 했다. [[aveline|아블린]]이 물건을 되찾자 고마워하며 아블린의 [[philippe-de-grandpre|아버지]]에게 보답하겠다고 했다.\n\n## 무도회\n1776년 무렵 함장의 무도회에서 스페인 총독이 물자를 공급하고 자신은 그걸 습지의 친구들에게 맡겨 옮긴다며 혁명은 사업에 유익하다고 했다. 딸 마리 펠리시테가 있다.",
        sources: [...at(ACL_P1, [1044, 1310], [1310, 1506]), ...at(ACL_P8, [1110, 1180])]
      },
      {
        id: "therese", title: "테레즈", category: "인물",
        aliases: [],
        summary: "노예가 사라지는 농장에서 아블린이 구한 노예.",
        body: "## 개요\n1765년 무렵 노예가 사라지는 농장의 노예로, 형제들과 이모에 이어 사라졌다. 헛간에 갇혀 있다가 [[aveline|아블린]]에게 구출되었고, 자신을 가둔 것은 농장 주인의 아들이라고 했다. 아블린의 새어머니가 그녀를 돌봐 주었다.\n\n## 치첸이차\n1769년 무렵 [[chichen-itza|치첸이차]]의 야영지에서 [[aveline|아블린]]과 다시 만났다. 안락한 집과 풍족한 음식이 있어 천국 같다며, 계약금을 다 벌면 언젠가 땅이 자신들의 것이 된다고 했다. 이곳을 떠난 사람은 없느냐는 물음에는 그런 식으로 말하면 안 된다고 했다.",
        sources: [...at(ACL_P1, [480, 790], [785, 1044]), ...at(ACL_P5, [370, 450])]
      },
      {
        id: "elise-lafleur", title: "엘리즈 라플뢰르", category: "인물",
        aliases: ["엘리즈"],
        summary: "루이지애나 습지의 밀수꾼. 아블린과 함께 가짜 마칸달 일당과 싸웠다.",
        body: "## 개요\n습지를 손바닥처럼 잘 아는 밀수꾼으로, [[roussillon|루시용]]과 함께 일한다. 밀수꾼이라는 말 대신 습지의 여왕, 무고한 자의 수호자, 카누 선생, 거래의 제왕이라고 불러 달라고 농담한다.\n\n## 루시용\n루시용이 예전에 자신의 목숨을 구해 주어 보답하려고 그의 '사업'을 도왔고, 그에게 속임수와 거래 기술을 배웠다고 한다. 둘은 연인 사이가 아니라고 펄쩍 뛴다. 루시용은 그녀가 다르게 불리기도 한다고 했다.\n\n## 활동\n1766년 무렵 [[aveline|아블린]]에게 구출된 뒤 [[baptiste|가짜 마칸달]] 일당의 본거지를 찾는 일을 도왔다. 마칸달 일당이 스페인인 총독이 왔을 무렵부터 나타났다고 했으며, [[san-danje|산단헤]]의 탈출한 노예들을 고용했다. 1768년 무렵에는 요새에서 사람들을 실은 호송대를 보았다고 알리고, 아블린과 함께 요새를 습격한 뒤 풀려난 사람들을 산단헤로 데려갔다.\n\n## 보급선\n1771년 무렵 부하들을 데려와 [[vazquez|바스케스]]의 보급선을 약탈했고, 아블린에게 경비병들을 처리해 달라고 부탁했다.",
        sources: [...at(ACL_P2, [379, 2119]), ...at(ACL_P3, [1210, 2002]), ...at(ACL_P6, [1680, 2030])]
      },
      {
        id: "roussillon", title: "루시용", category: "인물",
        aliases: [],
        summary: "엘리즈 라플뢰르와 함께 습지에서 밀수를 하는 동업자.",
        body: "## 개요\n[[elise-lafleur|엘리즈]]의 동업자다. 1766년 무렵 [[aveline|아블린]]에게 엘리즈를 소개하고 그녀가 본거지를 찾는 일을 돕게 했다. 마칸달의 의식 장소를 모르는 아블린에게 [[san-danje|산단헤]]의 [[houngan|주술사]]에게 약초를 전해 주라며 그가 습지의 모든 일을 꿰뚫고 있다고 알려 주었다. 엘리즈에 따르면 예전에 그녀의 목숨을 구해 주었다.\n\n## 보급선\n1771년 무렵 [[vazquez|바스케스]]가 보급선을 빼돌릴 계획이라는 것을 알리고, 폰차트레인 호수의 등대를 조작하자고 제안했다. 배가 진창에 갇히자 엘리즈와 함께 배를 약탈했다. 아블린과 처음 만났을 때는 너무 취해 있었다고 인정했다.",
        sources: [...at(ACL_P2, [379, 797], [1125, 1522], [1522, 2119]), ...at(ACL_P6, [1420, 1670], [1670, 2042])]
      },
      {
        id: "baptiste", title: "밥티스트", category: "인물",
        aliases: ["가짜 마칸달"],
        summary: "프랑수아 마칸달을 사칭한 자. 페레와 손잡았다가 아블린에게 쓰러졌다.",
        body: "## 개요\n1766년 무렵 습지에서 스스로를 [[francois-mackandal|프랑수아 마칸달]]이라고 부르며 추종자를 모은 사기꾼이다. 추종자들을 시켜 습지의 밀수 사업을 차지하려 했고, 성 요한 기념일 전야에 의식을 열었다. [[de-ferrer|페레]]는 그를 밥티스트라고 불렀다.\n\n## 정체\n마칸달은 자신의 스승이자 암살자였지만 한 여자가 배신하는 바람에 죽었다고 했다. [[agate|아가테]]는 한때 자신의 제자였으며 자신이 만든 바람총을 훔쳐 달아났다고 했다. [[new-orleans|뉴올리언스]]의 귀족들을 독으로 처리하고 노예들의 원수를 갚아 스승의 숙원을 이룬 뒤 [[templars|템플 기사단]]에 들어갈 예정이었다.\n\n## 최후\n[[aveline|아블린]]에게 쓰러지며 아가테가 처음 자신을 배신한 것도 그 도둑 여자 때문이었다며, 아블린의 목걸이가 그 여자의 것과 똑같다고 했다.",
        sources: at(ACL_P2, [215, 379], [797, 1125], [1522, 2119], [2119, 2348])
      },
      {
        id: "francois-mackandal", title: "프랑수아 마칸달", category: "인물",
        aliases: [],
        summary: "아가테의 스승. 형제단의 지도자이자 사제였으며 화형당했다.",
        body: "## 개요\n[[agate|아가테]]에 따르면 그가 일생을 바친 [[assassins|형제단]]의 지도자이자 사제였던 스승이며, 독의 달인이었다. 아가테가 아블린에게 준 바람총은 그가 쓰던 것이다. [[aveline|아블린]]은 진짜 마칸달은 화형당했다고 말했다. 그를 사칭한 [[baptiste|밥티스트]]는 마칸달이 자신의 스승이자 암살자였지만 한 여자가 배신하는 바람에 죽었다고 했다.",
        sources: at(ACL_P2, [215, 379], [1522, 2119])
      },
      {
        id: "houngan", title: "산단헤의 주술사", category: "인물",
        aliases: [],
        summary: "산단헤에 사는 주술사. 습지의 모든 일을 꿰뚫고 있다.",
        body: "## 개요\n[[roussillon|루시용]]에 따르면 [[san-danje|산단헤]]에 사는 '주술사'로 습지의 모든 일을 꿰뚫고 있다. 1766년 무렵 [[aveline|아블린]]에게 마칸달의 냄새가 폰차트레인 호숫가에서 난다고 알려 주고, 독침에 대비한 해독제를 주었다. 1768년 무렵에는 커다란 변화가 다가와 강대한 적을 만나게 될 것이라며 대상을 잠시 발작하게 만드는 새 독을 주었다.",
        sources: [...at(ACL_P2, [1522, 2119]), ...at(ACL_P3, [1210, 1622])]
      },
      {
        id: "erudito", title: "에루디토", category: "조직",
        aliases: [],
        summary: "앱스테르고가 숨기려는 진실을 보여 주겠다며 기억에 끼어드는 해커.",
        body: "## 개요\n어쌔신 크리드: 리버레이션에서 [[abstergo|앱스테르고]]가 숨기고 싶어 하는 것을 보여 주겠다며 기억에 끼어드는 목소리다. 1766년 무렵의 기억에서 [[baptiste|밥티스트]]를 처치한 뒤 진실을 찾는 걸 돕겠다며 특별 '에루디토'판이라는 숨겨진 장면을 보여 주었다. 그 장면에서 밥티스트와 [[de-ferrer|페레]]가 나눈 거래가 드러났다.\n\n## 치첸이차\n1769년 무렵의 기억에서 삭제되지 않은 것을 보여 주겠다며, 페레와 감독관이 탈출한 노예와 노예들을 달랠 축제를 이야기하는 숨겨진 장면을 보여 주었다.\n\n## 결말\n에루디토는 [[aveline|아블린]] [[philippe-de-grandpre|아버지]]의 고백을 담은 숨겨진 장면과, 아블린이 [[madeleine|마들렌]]을 처치하고 [[prophecy-disk|예언의 원반]]을 작동시키는 숨겨진 결말을 보여 주었다.",
        sources: [...at(ACL_P2, [2119, 2348]), ...at(ACL_P5, [1270, 1480]), ...at(ACL_P10, [1037, 1278])]
      },
      {
        id: "bouche", title: "부쉐", category: "인물",
        aliases: [],
        summary: "그랑프레 커피를 헐뜯는 전단지를 뿌린 차 상인.",
        body: "## 개요\n[[gerald-blanc|블랑]]에 따르면 와인에 물을 섞다가 두 번이나 들킨 상인이다. 1768년 무렵 그랑프레 커피가 신경을 상하게 한다며 전단지를 뿌렸다. [[aveline|아블린]]에게 붙잡히자 노예들이 도망쳐 매일 돈이 새어 나갔고 전 재산을 차 사는 데 털어 넣었다고 털어놓고 사과를 약속했다. 아블린은 그의 회사를 사들여 노예들에게 임금을 주기로 했다.",
        sources: at(ACL_P3, [847, 1210])
      },
      {
        id: "chrisfait", title: "크리스페", category: "인물",
        aliases: [],
        summary: "엘리즈가 고용했던 사람. 요새에서 온 호송대에 사슬로 묶여 있었다.",
        body: "## 개요\n[[elise-lafleur|엘리즈]]가 고용했던 사람이다. 1768년 무렵 요새에서 온 호송대에 사슬로 묶여 있었는데, 지난번 여행에서 요금을 내지 않고 도망간 일꾼들이 많아서일 뿐이며 일하는 곳에 가면 풀려날 것이라고, 남쪽으로 가서 자유로워지기 전까지는 살아 있어야 한다고 했다.",
        sources: at(ACL_P3, [1210, 1622])
      },
      {
        id: "new-orleans", title: "뉴올리언스", category: "장소",
        aliases: [],
        summary: "아블린이 태어나고 활동하는 도시.",
        body: "## 개요\n어쌔신 크리드: 리버레이션의 주 무대인 도시로, [[aveline|아블린]]의 고향이다. 대성당과 부두, 시장, 총독 저택이 있다. 1765년 무렵 총독 [[dabbadie|다바디]]가 다스렸고, [[de-ferrer|페레]]와의 대화에서 식민지 양도가 언급되었다. 1768년 무렵에는 사람들이 거리에서 납치와 고문을 따지며 몇 명이나 더 사라지느냐고 항의했다.",
        sources: [...at(ACL_P1, [80, 100], [377, 480], [1839, 2214]), ...at(ACL_P3, [357, 847])]
      },
      {
        id: "louisiana-bayou", title: "루이지애나 습지", category: "장소",
        aliases: [],
        summary: "뉴올리언스 밖의 습지. 아가테와 밀수꾼들이 지낸다.",
        body: "## 개요\n어쌔신 크리드: 리버레이션 영상에는 '1765 루이지애나 습지'라는 화면과 함께 습지는 위험한 만큼 많은 비밀을 간직하고 있다는 문구가 나온다. [[aveline|아블린]]의 스승 [[agate|아가테]]가 숨어 지내고, [[elise-lafleur|엘리즈]]와 [[roussillon|루시용]]이 밀수를 한다. 카누로 다니며 악어가 산다. 1766년 무렵 가짜 마칸달 [[baptiste|밥티스트]]의 본거지가 난파선 근처 등 곳곳에 있었고, 폰차트레인 호숫가에서 그의 의식이 열렸다. 스페인군 요새도 이 근처에 있다.",
        sources: [...at(ACL_P2, [52, 70], [797, 1125], [1522, 2119]), ...at(ACL_P3, [1622, 2002])]
      },
      {
        id: "san-danje", title: "산단헤", category: "장소",
        aliases: [],
        summary: "습지의 판자촌. 탈출한 노예들이 머물다 떠난다.",
        body: "## 개요\n[[elise-lafleur|엘리즈]]에 따르면 판자촌이라고 부르기도 뭐한 작고 허름한 곳이다. 탈출한 노예들이 머물다 떠나며, 엘리즈는 이곳 사람들을 고용했다. [[houngan|주술사]]가 산다. 1766년 무렵 [[baptiste|가짜 마칸달]]은 이곳 사람들에게 사악한 영향력을 끼쳤고, 1768년 무렵에는 이곳 사람들이 요새를 거쳐 작업선으로 끌려가려 했다.",
        sources: [...at(ACL_P2, [1125, 1522], [1522, 2119]), ...at(ACL_P3, [1210, 2002])]
      },
      {
        id: "ulloa", title: "울로아", category: "인물",
        aliases: ["울로아 총독"],
        summary: "루이지애나의 스페인 총독. 사람들을 멕시코로 보냈다가 아블린에게 붙잡혔다.",
        body: "## 개요\n어쌔신 크리드: 리버레이션에서 루이지애나의 스페인 총독이다. [[gerald-blanc|블랑]]에 따르면 도시로 오지 않고 라 발리즈에 숨어 지내며 거래에 많은 규제를 걸어 농장 주인들까지 불만이 컸다. [[animus|애니머스]] 메모리 정보는 그를 [[new-orleans|뉴올리언스]] 실종 사건들의 배후로 본다.\n\n## 습격\n1768년 무렵 폭동 속에 라 발리즈를 떠나 평화 협정을 맺으러 가다가 [[aveline|아블린]]의 기습을 받았다. 붙잡힌 노예와 노동자들을 해치지 않고 멕시코로 보냈을 뿐이라며 자신은 고문이라 이유는 모른다고 했고, 아내에게는 감옥이 포화 상태라 죄수를 호송하는 것이라고 말했다고 했다. 과학을 좋아해 남방 탐험대를 갖추고 있다며, 그 지역에 마야 문명의 것으로 생각되는 유물이 가득하다고 했다. 아블린에게 비밀 문서를 읽는 렌즈와 비밀 문서를 건네고 목숨을 건졌다. 아블린은 그를 고용한 사람들의 손아귀에 던져 준 것이라며 영원히 숨어 지내야 할 것이라고 했다.",
        sources: at(ACL_P4, [20, 50], [52, 200], [960, 1586])
      },
      {
        id: "chichen-itza", title: "치첸이차", category: "장소",
        aliases: [],
        summary: "멕시코의 유적지. 페레가 끌고 온 일꾼들을 부려 발굴을 했다.",
        body: "## 개요\n어쌔신 크리드: 리버레이션 영상에는 '1769 치첸이차'라는 화면이 나온다. [[de-ferrer|페레]]가 [[new-orleans|뉴올리언스]]와 쿠바 등지에서 비밀리에 데려온 노예와 일꾼들을 모아 둔 야영지가 있다. 페레는 그들에게 자유와 풍요, 평화가 함께하는 새로운 삶을 약속했고, 일꾼들은 계약금을 다 벌면 땅을 갖게 된다고 믿었다. 감독관은 고고학은 정교하고 섬세한 작업이라고 했다. 탈출하려는 사람은 붙잡혀 처벌받았다.\n\n## 동굴\n야영지 아래 동굴 깊은 곳에서 [[aveline|아블린]]은 [[prophecy-disk|예언의 원반]] 반쪽을 찾았다. 아블린의 어머니 [[jeanne|잔]]은 이곳에 처음 온 일꾼으로, 야영지 남쪽 가장자리에서 혼자 살았다.\n\n## 1772년\n어쌔신 크리드: 리버레이션 영상에는 '1772 치첸이차' 화면이 나온다. 아블린의 어머니 [[jeanne|잔]]은 이곳 사람들에게 자신이 필요하다며 남았다.\n\n## 앱스테르고의 장소 자료 (어쌔신 크리드 IV)\n[[templars|템플 기사단]]이 운영하는 [[abstergo|앱스테르고]]가 만든 기록이다. 2013년 '비밀 결탁자: 장소' 자료에 따르면 치첸이차는 콜럼버스 이전 마야 문명의 가장 큰 도시 중 하나였고, 인간의 반란에 맞서 최전선에서 싸운 초대 문명의 사람들이 기여한 곳이다. 카스틸로 사원과 세노테 사그라도 사이의 동굴과 터널은 초대 문명의 유물로 가득했으며, 18세기 [[madeleine|마들렌 드릴]]이 주도한 논란의 발굴에서 예언의 원반, 반지, 조각 같은 유물이 나왔다. 이 유물들은 토바 대재앙 몇 달 전 지구의 삶을 보여 준다고 하며, 앱스테르고는 멕시코 정부와 계약을 맺기 직전이라고 적혀 있다.",
        sources: [...at(ACL_P5, [300, 520], [520, 1500], [1500, 2242]), ...at(ACL_P7, [100, 115], [830, 876]), ...at(AC4_P28, [850, 870])]
      },
      {
        id: "jeanne", title: "잔", category: "인물",
        aliases: [],
        summary: "아블린의 친어머니. 아블린이 어릴 때 사라졌고, 1769년 치첸이차에서 다시 만났다.",
        body: "## 개요\n[[aveline|아블린]]의 친어머니로, 아블린이 차고 다니는 목걸이를 직접 만들었다. 아블린의 [[philippe-de-grandpre|아버지]]는 아블린이 친어머니처럼 고집이 세다고 하며 그녀의 일기장에서 나온 한 페이지를 아블린에게 주었다. 가짜 마칸달 [[baptiste|밥티스트]]는 [[agate|아가테]]가 처음 자신을 배신한 것이 한 도둑 여자 때문이었다며 그 여자가 아블린의 것과 똑같은 목걸이를 하고 있었다고 했다.\n\n## 치첸이차\n아블린이 구한 폰 족 남자에 따르면 잔은 [[chichen-itza|치첸이차]]에 최초로 도착한 일꾼이었고 야영지 남쪽 가장자리에서 혼자 살았다. 1769년 무렵 동굴을 빠져나온 아블린과 마주친 잔은 아블린을 지키려고 [[madeleine|마들렌]]에게 맡겨 두고 왔다며, 그들이 자신을 죽이고 심장을 꺼내 갔을 것이라 한시도 아블린을 떠나고 싶지 않았다고 했다. 그녀는 아가테가 자신을 죽이라고 아블린을 보낸 것이냐고 물었고, [[prophecy-disk|예언의 원반]]이 아가테의 손에 넘어가면 자신이 [[new-orleans|뉴올리언스]]를 떠나 찾아내고 지키려 했던 모든 것이 파괴된다고 경고했다. 아가테를 어떻게 아느냐는 물음에는 답하지 않고 떠났다.\n\n## 1772년\n치첸이차로 돌아온 [[aveline|아블린]]에게 아블린의 [[philippe-de-grandpre|아버지]]가 자신에게 자유를 주었지만 암살자들이 지켜보는 뉴올리언스에서는 진정으로 자유로울 수 없었고, 대신 다른 적을 만났다고 했다. 원반이 여기 있는 한 감시를 받아야 한다며 아블린에게 지도와 동굴에 남겨 둔 카누를 알려 주었다. 아블린이 원반을 가져오자 보고 싶지 않다고 했고, 이곳 사람들에게는 자신이 필요하다며 뉴올리언스로 돌아가지 않았다.\n\n## 아블린의 아버지\n1776년 무렵 병석의 아버지는 잔이 항상 목걸이를 소중히 여겼다며 후회를 꺼내려 했다. [[erudito|에루디토]]가 보여 준 숨겨진 장면에서 아버지는 아블린을 잔으로 여기고 할 수만 있다면 결혼했을 것이라고 했다. 아블린은 마들렌이 잔에게서 아이를 빼앗아 멀리 보내고 자유가 된 뒤에도 묶어 두었다고 했다.",
        sources: [...at(ACL_P3, [118, 357]), ...at(ACL_P5, [1080, 1500], [2160, 2242]), ...at(ACL_P7, [120, 200], [830, 876]), ...at(ACL_P8, [130, 150], [891, 1000])]
      },
      {
        id: "prophecy-disk", title: "예언의 원반", category: "물건",
        aliases: ["원반"],
        summary: "치첸이차의 동굴에서 아블린이 반쪽을 찾은 유물.",
        body: "## 개요\n1769년 무렵 [[aveline|아블린]]이 [[chichen-itza|치첸이차]]의 동굴 깊은 곳에서 그 반쪽을 찾았다. [[de-ferrer|페레]]는 아블린이 예언의 원반을 찾는 수고를 덜어 주었다고 했다. 아블린의 어머니 [[jeanne|잔]]은 원반이 절대 [[agate|아가테]]의 손에 넘어가서는 안 된다고 했다.\n\n## 나머지 반쪽\n1771년 무렵 [[agate|아가테]]는 아블린이 가져온 반쪽을 보고 원래 자리에 두었어야 했다며 그 용도와 위력을 아느냐고 했다. 1772년 아블린은 어머니 [[jeanne|잔]]의 지도를 따라 치첸이차의 동굴에서 나머지 반쪽을 손에 넣었다.\n\n## 작동\n1777년 무렵 아블린은 원반을 [[madeleine|마들렌]]에게 건넸다. [[erudito|에루디토]]가 보여 준 숨겨진 장면에서 원반은 마들렌의 손에서 작동하지 않았고, 아블린이 목걸이를 끼우자 세대를 걸친 전쟁을 통해 [[eve|이브]]가 우리를 인도할 것이며 인류의 노예 상태를 끝내기 위해 위대한 희생과 슬픔이 있을 것이라는 목소리가 흘러나왔다. [[agate|아가테]]는 원반의 지식이 모두를 파멸시킬 것이라고 했다.",
        sources: [...at(ACL_P5, [1960, 2242]), ...at(ACL_P6, [1050, 1080]), ...at(ACL_P7, [700, 800]), ...at(ACL_P10, [600, 660], [736, 1278])]
      },
      {
        id: "vazquez", title: "바스케스", category: "인물",
        aliases: [],
        summary: "스페인 병사들을 매수해 습지를 장악하려 한 인물. 페레가 그의 뉴올리언스 도착을 언급했다.",
        body: "## 개요\n1769년 무렵 [[de-ferrer|페레]]는 [[chichen-itza|치첸이차]]에서 바스케스가 곧 [[new-orleans|뉴올리언스]]에 도착한다고 했다. 1771년 무렵 [[aveline|아블린]]이 병영에서 찾은 편지에서 그는 모병관에게 충분한 인력이 있어야 광대한 습지를 장악할 수 있으니 필요하면 스페인 군대 전체를 고용해도 좋다고 했다. 아블린은 그가 스파이일지 의심했다. [[agate|아가테]]도 그가 스페인 군대를 매수하고 있다는 것을 알고 있었다. [[roussillon|루시용]]에 따르면 그는 보급선을 빼돌릴 계획이었지만, 아블린과 밀수꾼들이 먼저 배를 약탈했다.\n\n## 최후\n1776년 무렵 함장의 무도회에서 [[aveline|아블린]]에게 처치되었다. 홉턴에 따르면 스페인 총독이 애국자들에게 물자를 보내는 계획에 반대했다. 함장은 그가 군복만 입었지 군인이 아니라고 했다. 죽기 전 자신은 스파이가 아니라며, 그녀가 고통을 줄 것이라는 말을 남겼다.",
        sources: [...at(ACL_P5, [860, 890]), ...at(ACL_P6, [850, 900], [1100, 1120], [1450, 1480], [2010, 2020]), ...at(ACL_P8, [700, 740], [1034, 1500])]
      },
      {
        id: "madeleine", title: "마들렌", category: "인물",
        aliases: [],
        summary: "아블린의 새어머니. 템플 기사단 쪽의 '스파이'로 드러났다.",
        body: "## 개요\n[[aveline|아블린]]의 새어머니로, 아블린을 친딸이나 다름없다고 여기며 그녀의 평판을 걱정했다. 1765년 무렵 아블린이 구한 노예 [[therese|테레즈]]를 돌봐 주었다. 아블린의 어머니 [[jeanne|잔]]은 아블린을 지키려고 마들렌에게 맡겨 두고 왔다고 했다. 1776년 무렵 노예 [[george-davidson|조지]]를 북쪽으로 보내려다 발각되자 아블린에게 도움을 청했다. 1776년 무렵 아블린의 [[philippe-de-grandpre|아버지]]가 세상을 떠났을 때 무도회에 간 아블린을 꾸짖었고, 무덤 앞에서 우리 집은 언제나 열려 있다고 했다.\n\n## 정체\n1777년 무렵 아블린이 정체를 알고 있다고 하자, 아블린이 밤마다 지붕으로 나가는 것을 알고 있었다며 네가 살아 있는 이유는 내가 너를 필요로 하기 때문이라고 했다. [[de-ferrer|페레]]가 자신의 평화로운 식민지를 추악하게 만들었기에 그를 죽여야 했다고 했고, 아이를 가질 수 없었지만 아블린이 자신의 삶에 빛을 주었다며 함께하자고 했다. 아블린이 [[agate|아가테]]의 죽음을 알리고 [[prophecy-disk|예언의 원반]]을 건네자 맹세를 받고 그녀를 자매로 받아들였다.\n\n## 최후\n[[erudito|에루디토]]가 보여 준 숨겨진 장면에서, 원반이 작동하지 않자 아블린의 속임수를 알아챘다. 아블린은 마들렌이 디기탈리스로 아버지를 독살하고 [[jeanne|잔]]에게서 아이를 빼앗아 멀리 보냈다고 밝히며 그녀를 처치했다. 에루디토가 보여 준 [[philippe-de-grandpre|아버지]]의 고백에 따르면 아버지와 마들렌의 결혼은 사업의 일환이었고, 마들렌이 그를 설득했다.\n\n## 역사 속의 위인 (어쌔신 크리드 IV)\n[[templars|템플 기사단]]이 운영하는 [[abstergo|앱스테르고]]가 만든 기록이다. 2013년 앱스테르고의 '역사 속의 위인' 자료는 마들렌 드릴이 역사적으로 가장 간과된 지도자 중 하나로, 수백 명의 노예를 해방시켜 직접 건설을 감독한 열대의 안식처로 데려왔다고 소개한다. 1764년부터 1777년까지 남부 식민지에서 템플 기사단의 마스터였으며, 무너진 집에서 구해 낸 고아 [[aveline|아블린 드 그랑프레]]의 손에 가장 활동이 왕성하던 때 생을 마감했다고 적혀 있다. 같은 회사의 장소 자료는 18세기 마들렌이 주도한 논란의 발굴로 [[chichen-itza|치첸이차]]에서 예언의 원반, 반지, 조각 같은 유물이 나왔다고 한다.",
        sources: [...at(ACL_P5, [2160, 2242]), ...at(ACL_P8, [83, 312], [891, 1000], [1540, 1602]), ...at(ACL_P10, [77, 302], [736, 1278]), ...at(AC4_P28, [300, 330], [850, 870])]
      },
      {
        id: "george-davidson", title: "조지 데이비드슨", category: "인물",
        aliases: ["데이비드슨"],
        summary: "아블린이 구해 북쪽으로 보낸 노예. 나중에 왕당파 연대의 장교가 되어 아블린과 맞섰다.",
        body: "## 개요\n1776년 무렵 [[madeleine|마들렌]]이 북쪽으로 가는 길을 알려 준 노예로, 탈출하다 발각되었다가 [[aveline|아블린]]에게 구출되었다. 아블린은 그를 습지로 보냈고, 밀수꾼들의 물자를 받은 애국자 홉턴과 함께 북쪽으로 가게 했다. 그는 무슨 일이 있어도 홉턴과 함께 싸우겠다고 했다.\n\n## 데이비드슨 장교\n1777년 무렵 뉴욕의 요새에서 로드 던모어의 에티오피아 연대 소속 장교 데이비드슨으로 아블린과 다시 마주쳤다. 왕당파가 자신의 자유를 약속했다며, [[new-orleans|뉴올리언스]]에서는 노예를 돕더니 뉴욕에 와서 영웅 노릇을 한다고 아블린을 비꼬았다. 아블린에게 쓰러지며 자신의 운명은 자신이 선택하며 그것이 진정한 자유라고 했고, 스파이의 정체를 묻자 대답은 항상 당신 곁에 있었다는 말을 남겼다.",
        sources: [...at(ACL_P8, [83, 312], [372, 760]), ...at(ACL_P9, [60, 784])]
      },
      {
        id: "edward-kenway", title: "에드워드 켄웨이", category: "인물",
        aliases: ["에드워드"],
        summary: "어쌔신 크리드 IV: 블랙 플래그의 주인공. 1693년 웨일스의 스완지에서 태어난 사략선 선원 출신의 해적.",
        body: "## 개요\n어쌔신 크리드 IV: 블랙 플래그의 주인공이다. [[animus|애니머스]] 오메가 안내에 따르면 본명은 에드워드 제임스 켄웨이이며 1693년 3월 10일 웨일스의 스완지에서 태어났다. [[abstergo|앱스테르고]] 엔터테인먼트의 샘플 17 프로젝트에서 1차 연구 목표로 삼은 인물로, 앱스테르고 직원은 그를 '켄웨이 라인'의 해적이라고 부른다.\n\n## 캐롤린\n[[caroline|캐롤린]]에게 무기를 가진 상선을 약탈하는 일이 위험하냐는 물음을 받고, 필요하고 말고의 문제가 아니라 바람 들지 않는 집에서 하루 세끼 걱정 없이 먹을 수 있는 삶을 원한다고 했다. 약탈꾼들과 어울린 지 1년은 넘었고 2년은 아직 안 됐다고 하자, 캐롤린은 2년은 넘기지 말라며 약속하라고 했다.\n\n## 던컨 월폴 행세\n1715년 6월 보나비스타 곶 근처에서 탄 배가 폭발한 뒤, 함께 살아남은 [[duncan-walpole|던컨 월폴]]을 쓰러뜨리고 그의 옷을 입었다. 영국 병사들에게서 [[stede-bonnet|스티드 보넷]]을 구해 그의 배로 [[havana|하바나]]에 갔고, 보넷에게는 2년 동안 사략선 선원을 했다고 말했다. 하바나에서는 던컨 월폴 행세를 하며 [[laureano-torres|토레스]] 총독을 만나 [[templars|템플 기사단]]으로 맞이되었다. 선술집의 한 영국인은 그가 나소 쪽 해적들과 같이 있던 얼굴이라고 알아보았다.\n\n## 현자와 보물 함대\n1715년 7월 무렵 달아나던 현자 [[roberts|로버츠]]를 붙잡았다. 보상이 천 레알뿐이자 [[observatory|관측소]]를 찾아 팔면 서인도에서 가장 부유한 사략꾼이 될 것이라며 현자를 찾아갔지만, 감방은 비어 있었고 정체가 들통났다. 토레스의 명으로 보물 함대에 태워졌다가 [[adewale|아데웰]]과 함께 탈출해 범선을 빼앗았다.\n\n## 잭도우 호와 나소\n빼앗은 범선을 [[jackdaw|잭도우 호]]라고 부르고, [[adewale|아데웰]]을 갑판수로 삼았다. 1715년 9월 [[nassau|나소]]에서 옛 사략선 동료 [[edward-thatch|에드 대치]], [[benjamin-hornigold|벤 호니골드]], [[james-kidd|제임스 키드]]를 만나 선원을 모았고, [[observatory|관측소]]를 찾으면 스페인 배를 터는 것보다 수만 배 많은 보물을 얻을 거라고 했다. 호니골드에게 노략질을 배웠고, 평생 놀고먹을 건수를 찾아 고향으로 돌아가 땅을 사고 영향력을 행사할 사람이 되겠다고 했다.\n\n## 뒤 카스의 죽음\n대치와 함께 스페인 범선을 쫓다 그 범선이 [[julien-du-casse|뒤 카스]]의 섬으로 향하자, 하바나에서 자신의 배를 본 뒤 카스가 알아볼까 봐 어두워진 뒤 잠입했다. 선원들의 투표로 범선 탈취를 정하고 뒤 카스를 암살했으며, 자신이 살아 있다고 [[templars|템플 기사단]]에 알려지면 곤란하다고 했다.\n\n## 툴룸\n1716년 3월 [[great-inagua|그레이트 이나구아]]에서 [[james-kidd|키드]]에게 어렸을 때부터 남다른 [[eagle-vision|감각]]을 느껴 왔다고 했고, 결혼했지만 아내가 몇 년 전 자신을 버렸다고 했다. 하바나에서 [[laureano-torres|토레스]]에게 판 지도가 [[assassins|암살단]] 본거지를 가리킨다는 것을 알게 되었다. [[tulum|툴룸]]에서 [[ah-tabai|아흐 타바이]]에게 제압당했고, 사원의 조각상이 [[roberts|현자]]라는 것을 알아보았다. 키드의 다트로 붙잡힌 암살자들과 선원들을 구했지만, 아흐 타바이는 그에게 다시는 오지 말라고 했다. 키드에게서 서인도의 암살 계약을 맡았다.\n\n## 현자의 몸값\n1717년 1월 [[nassau|나소]]에서 [[charles-vane|베인]]에게 쿠바 총독의 금 이야기를 듣고 요새를 함락해, [[laureano-torres|토레스]]에게서 [[roberts|현자]]를 찾았다는 사람이 [[kingston|킹스턴]]의 노예 상인 [[laurens-prins|로렌스 프린스]]라는 말을 들었다. 토레스와 그의 금을 미끼로 프린스를 미행했지만 거래는 미뤄졌고, 프린스를 노리던 [[james-kidd|키드]]를 막았다. 이후 키드와 함께 프린스의 농장에 숨어들어 프린스를 암살했다. 자신의 동기는 오로지 돈 때문이라고 했다. 현자는 경보를 울리고 달아났고, 키드는 그에게 본명이 메리 리드라고 밝혔다.\n\n## 약과 찰스 타운\n1718년 1월 [[nassau|나소]]에 병이 돌자 [[benjamin-hornigold|호니골드]]와 [[edward-thatch|대치]]가 사면을 두고 다툴 때 대치 편을 들었고, 가라앉은 스페인 함대에서 잠수종으로 약을 찾자고 했다. 4월 무렵에는 [[adewale|아데웰]]에게 답은 정치가 아니라 부와 힘이라며 [[observatory|관측소]]를 찾아 영국을 통째로 사들이겠다고 했다. 궁지에 몰린 대치를 구하려 퀸 앤의 복수 호로 갤리온을 들이받았다. 5월 무렵 찰스 타운에서 공급 열쇠를 쥔 와이어트 선장을 암살하고 약을 가져왔다.\n\n## 나소를 떠나다\n1718년 7월 [[woodes-rogers|우즈 로저스]]가 [[kings-pardon|국왕의 사면]]을 들고 [[nassau|나소]]에 오자 몰래 그를 따라 요새에 들어갔다. 나소는 끝났다며 [[charles-vane|베인]]과 함께 영국군의 화약과 송진으로 [[jack-rackham|랙컴]]의 배를 화공선으로 만들기로 했고, 해적선을 침몰시키려던 [[peter-chamberlaine|챔벌레인]] 제독을 암살했다. [[jackdaw|잭도우 호]]로 화공선을 호위해 봉쇄를 뚫고 나왔다. 이때 [[caroline|캐롤린]]과 헤어지던 날을 떠올리며 집에 편지를 썼지만, 그녀는 신경도 쓰지 않을 거라고 했다.\n\n## 대치의 죽음과 표류\n1718년 10월 [[great-inagua|그레이트 이나구아]]에서 술에 빠져 지내다 [[james-kidd|키드]]에게 핀잔을 들었다. [[edward-thatch|대치]]를 찾아가 그의 은퇴를 존중했지만, 영국 해군의 기습으로 대치는 죽었다. [[charles-vane|베인]]과 함께 [[roberts|로버츠]]가 탄 [[princess|프린세스 호]]를 찾다가 [[jack-rackham|랙컴]]의 반란으로 배에 묶여 떠내려갔고, 1719년 2월 무렵 프로비덴시아 섬에 표류했다. 미쳐 버린 베인이 덤비자 그를 쓰러뜨리고 섬에 남겨 두었다.\n\n## 관측소를 찾아서\n1719년 5월 [[james-kidd|메리]]의 함께 현자를 찾자는 제안을 거절했다. [[kingston|킹스턴]]에서 [[benjamin-hornigold|호니골드]]와 [[woodes-rogers|로저스]]가 템플 기사단이라는 것을 알게 되었다. 1719년 6월 무렵 프린시페 섬에서 [[josiah-burgess|버제스]]와 [[john-cockram|코크램]]을 암살하고 [[roberts|바톨로뮤 로버츠]]를 구했다. 1719년 9월 로버츠와 함께 포르투갈 함대에서 [[blood-vial|피의 약병]]을 빼앗았고, 배신자 호니골드를 죽였다. 로버츠를 따라 [[observatory|관측소]]에 들어가 그 힘을 보고 바다의 제왕이 될 수 있다고 했지만, 로버츠에게 배신당했다. [[jackdaw|잭도우 호]]도 떠나 버렸다.\n\n## 감옥과 메리의 죽음\n1720년 11월 무렵 포트 로열의 재판에 끌려 나와, [[woodes-rogers|로저스]]와 [[laureano-torres|토레스]]에게 관측소의 위치를 대라는 협박을 받았다. 로저스는 그가 스완지 출신으로 아버지는 잉글랜드인, 어머니는 웨일스인이며 18세에 캐롤린 스콧과 결혼했으나 별거 중이라고 읊었다. 새장에 갇혀 있다가 [[ah-tabai|아흐 타바이]]의 도움으로 풀려나 [[james-kidd|메리]]와 [[anne-bonny|앤]]을 구하러 갔지만, 메리는 그의 품에서 숨을 거두었다.\n\n## 암살단으로\n1721년 4월 술에 취해 꿈속에서 로버츠, 호니골드, 대치, 메리, 캐롤린을 만났다. [[adewale|아데웰]]은 암살단을 찾아가라는 말을 남기고 떠났다. 1721년 [[tulum|툴룸]]의 암살단을 찾아가, 부와 명성을 얻었지만 곁에 사랑하는 사람이 아무도 없다고 털어놓고 메리의 부탁대로 자기가 저지른 일을 수습하겠다고 했다. 신조는 지혜의 시작일 뿐 최종적인 형태는 아닐지도 모른다고 했고, 스페인군의 공격을 함께 막아 암살단의 환영을 받았다.\n\n## 출생\n1693년 3월 10일 웨일스 스완지에서 버나드 켄웨이와 리넷 사이에서 태어났고, 열 살 때 가족이 브리스틀의 농장으로 옮겼다. 1711년 여름 [[caroline|캐롤린]] 스콧을 만나 1712년에 결혼했다.\n\n## 템플 기사단을 쫓아\n1721년 5월 암살단과 함께 [[woodes-rogers|로저스]]를 쫓았다. 루지에로 페라로라는 이탈리아인으로 변장해 킹스턴의 연회에 들어가 로저스를 습격했고, 그사이 브리스틀의 [[caroline|캐롤린]]에게 편지를 썼다. 1722년 2월 [[principe|프린시페 섬]]에서 [[roberts|로버츠]]를 쓰러뜨리고 [[crystal-skull|수정 해골]]을 받았다. 1722년 8월 하바나에서 [[el-tiburon|엘 티뷰론]]과 토레스의 대역을 쓰러뜨렸고, 1722년 9월 [[observatory|관측소]]에서 [[laureano-torres|토레스]]를 죽였다. 고향에 저질러 놓은 짓을 정리한 뒤 암살단에 들어가겠다고 했다.\n\n## 잉글랜드에서 온 편지\n1722년 토레스를 처치한 뒤 [[ah-tabai|아흐 타바이]]가 건넨 편지를 읽었다. 위키에 따르면 잉글랜드에서 온 편지다.",
        sources: [...at(AC4_P1, [177, 1366]), ...at(AC4_P2, [488, 501]), ...at(AC4_P3, [60, 2169]), ...at(AC4_P4, [100, 1506]), ...at(AC4_P5, [38, 1611]), ...at(AC4_P6, [25, 1560]), ...at(AC4_P7, [105, 1151]), ...at(AC4_P9, [30, 1616]), ...at(AC4_P10, [28, 1400]), ...at(AC4_P11, [48, 1400]), ...at(AC4_P12, [99, 637]), ...at(AC4_P13, [45, 1518]), ...at(AC4_P14, [60, 1090]), ...at(AC4_P16, [35, 1790]), ...at(AC4_P17, [17, 294]), ...at(AC4_P18, [26, 1521]), ...at(AC4_P19, [0, 536]), ...at(AC4_P20, [21, 1351]), ...at(AC4_P21, [30, 1579]), ...at(AC4_P22, [213, 1106]), ...at(AC4_P24, [28, 1704]), ...at(AC4_P25, [41, 1742]), ...at(AC4_P26, [20, 842]), ...at(AC4_P26, [820, 842])]
      },
      {
        id: "caroline", title: "캐롤린", category: "인물",
        aliases: [],
        summary: "에드워드 켄웨이가 사략선 일을 두고 약속을 나눈 여인.",
        body: "## 개요\n[[edward-kenway|에드워드]]에게 무기를 가진 상선을 약탈하는 일이 위험하냐고 묻고, 약탈꾼들과 어울린 지 2년은 넘기지 말라며 약속하라고 했다. 이 장면은 1715년 6월 에드워드가 탄 배가 폭발해 바다에 빠졌을 때 떠오른 기억으로 나온다.\n\n## 회상\n보물 함대로 끌려가며 정신을 잃은 에드워드의 기억에서, 캐롤린의 아버지는 캐롤린에게 에드워드는 육지에서도 바다에서도 잘하는 일이 하나도 없다고 했고, 에드워드는 캐롤린에게 배의 갑판에 서서 금화를 쏟아 내는 자신의 모습을 상상해 보라고 했다.\n\n## 나소에서\n[[benjamin-hornigold|호니골드]]는 고향으로 돌아갈 꿈을 꾸는 [[edward-kenway|에드워드]]에게 그 여자는 잊어버리라고 했다.\n\n## 떠남\n[[edward-kenway|에드워드]]의 꿈에서 캐롤린은 부모님이 같이 살자고 했다며 그를 떠났다. 에드워드는 [[james-kidd|키드]]에게 아내가 몇 년 전 자신을 버렸다고 했다.\n\n## 헤어지던 날\n1718년 7월 에드워드가 떠올린 기억에서, 캐롤린은 기분이 이상하다며 에드워드가 크게 다칠 것 같다고 했다. 에드워드가 돈을 잔뜩 모아 보내 주겠다고 하자, 그런 바보짓을 하러 간다면 아무것도 약속할 수 없다고 했다. 에드워드는 [[nassau|나소]]에서 그녀에게 편지를 썼지만, 그녀는 신경도 쓰지 않을 거라고 했다.\n\n## 꿈속의 캐롤린\n1720년 11월 무렵 [[woodes-rogers|로저스]]는 재판에서 에드워드가 18세에 캐롤린 스콧과 결혼했으나 지금은 별거 중이라고 했고, [[laureano-torres|토레스]]는 그녀가 요즘 잘 지내지 못하는 모양이라고 했다. 1721년 4월 에드워드의 꿈속에서 딱 2년이라고 약속하지 않았느냐며, 왜 그렇게 떠돌아다니느냐고 물었다.\n\n## 출생과 결혼\n1691년 브리스틀의 부유한 차 상인 집안에서 태어났다. 1711년 여름 [[edward-kenway|에드워드]]를 만났고, 아버지의 반대를 무릅쓰고 1712년에 결혼했다. 에드워드가 서인도 제도로 떠나기로 하자 임신한 몸으로 부모의 집으로 돌아갔고, 1720년 초 천연두에 걸려 여러 달 동안 앓았다.\n\n## 에드워드의 편지\n1721년 5월 [[edward-kenway|에드워드]]는 브리스틀 호킨스 레인의 캐롤린 스콧 켄웨이에게 편지를 썼다.",
        sources: [...at(AC4_P1, [417, 471]), ...at(AC4_P4, [760, 815]), ...at(AC4_P5, [1470, 1480]), ...at(AC4_P9, [30, 73], [97, 120]), ...at(AC4_P16, [35, 95]), ...at(AC4_P24, [60, 80], [1072, 1090]), ...at(AC4_P25, [400, 500])]
      },
      {
        id: "duncan-walpole", title: "던컨 월폴", category: "인물",
        aliases: ["월폴"],
        summary: "하바나 총독 토레스의 초대를 받고 가던 영국인. 에드워드에게 쓰러졌고, 에드워드가 그의 행세를 했다.",
        body: "## 개요\n1715년 6월 보나비스타 곶 근처에서 배가 폭발한 뒤 [[edward-kenway|에드워드]]와 함께 해변으로 떠밀려 왔다. [[havana|하바나]]로 데려다 주면 백 에스쿠도를 주겠다고 했다가 돈이 없다는 말에 총을 쏘고 달아났고, 에드워드에게 쓰러졌다. [[laureano-torres|토레스]] 총독이 그에게 보낸 편지에는 귀공이 속한 집단의 악명 높은 복장을 알아볼 수 있을 것이라고 적혀 있었다. 하바나의 경비병들은 그를 암살자라고 불렀고, [[julien-du-casse|뒤 카스]]는 그가 [[assassins|암살단]]에서 전향한다고 여겼다. 토레스는 그가 가져온 정보 덕분에 암살단이 곧 골칫거리가 되지 못할 것이라고 했다.\n\n## 옷\n[[edward-kenway|에드워드]]는 [[james-kidd|키드]]에게 자신의 옷을 시체한테서 구했다며, 얼마 전까지만 해도 자기 앞에서 시부렁거리던 녀석이었다고 했다.\n\n## 암살단의 배신자\n[[tulum|툴룸]]의 [[assassins|암살단]]원들은 그가 처음부터 자신들을 갖고 놀며 믿음을 배반했다고 했다. [[ah-tabai|아흐 타바이]]는 그를 암살자라고 부르며 그가 죽은 것은 유감스럽지 않다고 했다.\n\n## 소문\n1720~1721년 무렵 포트 로열의 군인들은 새장에 갇힌 [[edward-kenway|에드워드]]를 월폴이라고 부르며, 소문으로는 서인도 역사상 가장 지저분하고 어리석은 해적이라고 했다.",
        sources: [...at(AC4_P1, [550, 845]), ...at(AC4_P3, [1484, 2169]), ...at(AC4_P6, [845, 860]), ...at(AC4_P9, [1147, 1180], [1550, 1560]), ...at(AC4_P24, [161, 175])]
      },
      {
        id: "laureano-torres", title: "라우레아노 토레스 이 아얄라", category: "인물",
        aliases: ["토레스", "토레스 총독"],
        summary: "하바나의 총독이자 템플 기사단의 그랜드 마스터. 관측소를 찾고 있다.",
        body: "## 개요\n[[havana|하바나]]의 총독으로, [[woodes-rogers|로저스]]는 그를 그랜드 마스터 토레스라고 불렀다. [[duncan-walpole|던컨 월폴]]에게 하바나로 와 달라는 편지를 보냈다.\n\n## 관측소\n1715년 7월 [[edward-kenway|에드워드]], 로저스, [[julien-du-casse|뒤 카스]]를 [[templars|템플 기사단]]으로 맞이하며, 수십 년 전 위원회가 자신에게 서인도에서 잊혀진 [[observatory|관측소]]를 찾으라는 사명을 내렸다고 했다. 20년 동안 관측소를 찾아 왔으며, 단서를 아는 로버츠라는 현자를 붙잡아 두었다고 했다.\n\n## 현자\n1715년 7월 무렵 [[roberts|로버츠]]의 피를 유리병에 받고, 관측소를 찾을 열쇠를 손에 넣었으니 장소만 알면 된다고 했다. 에드워드에게 마야인들의 스승 [[ah-tabai|아흐 타바이]]를 없애는 계약을 마쳤느냐고 물었다. 현자가 사라진 뒤 에드워드의 정체를 알아채고 그를 보물 함대에 태워 세비야로 보내라고 했다.\n\n## 현자의 몸값\n1717년 1월 [[nassau|나소]] 근처 요새에서 [[edward-kenway|에드워드]]에게 붙잡혔다. 2년 전 [[roberts|현자]]를 생포해 오면 보상을 주겠다고 했는데 [[kingston|킹스턴]]의 노예 상인 [[laurens-prins|로렌스 프린스]]가 현자를 찾았다고 알려 와서 금으로 보상하려 했다고 털어놓았다. 에드워드에게 이용당해 킹스턴에서 프린스를 만났고, 작년에 총독을 사직했다고 했다. 프린스에게 노예제도는 장기적으로 스스로의 성공을 희생하게 될 거라고 했다. 이후 프린스의 저택으로 오다가 강도들에게 공격을 받았다는 소문이 돌았다.\n\n## 노예제에 대한 생각\n1719년 5월 [[kingston|킹스턴]]에서 그랜드 마스터로 불리며 [[woodes-rogers|로저스]]와 [[benjamin-hornigold|호니골드]]를 만났다. 로저스가 자기 노예선을 쓸 수 있었다고 하자 그런 역겨운 것은 치워 버리라고 하지 않았느냐고 했고, 육체를 노예로 만들면 정신은 반발하지만 정신을 노예로 만들면 육체는 자연스럽게 따라온다며 그게 효율적이라고 했다.\n\n## 포르투갈 함대와 관측소\n1719년 9월 포르투갈 군인들은 토레스라는 스페인 사람이 자기네 제독과 만났다고 수군댔다. [[roberts|바톨로뮤 로버츠]]가 빼앗은 [[blood-vial|피의 약병]]에는 그의 피도 있었다. 같은 달 관측소에 비친 모습에서 로저스에게 하원에 충성 서약과 피를 받는 의식을 제안하라고 했다.\n\n## 포트 로열의 재판\n1720년 11월 무렵 포트 로열의 재판에서 [[edward-kenway|에드워드]]에게 [[caroline|캐롤린]]이 요즘 잘 지내지 못하는 모양이라고 했고, 해적이 된 로버츠와 어울린다는 소문을 들었다고 했다. 로저스가 당분간은 대영제국이 그를 건드리지 않게 해 줄 수 있지만 협조하지 않으면 운명이 어찌 될지 잘 알 거라고 협박했다.\n\n## 대역과 최후\n1722년 8월 하바나에 통행금지령을 내렸다. [[edward-kenway|에드워드]]가 라 푼타 요새에서 죽인 사람은 그의 대역이었고, 토레스는 이미 서쪽의 [[observatory|관측소]]로 떠난 뒤였다. 1722년 9월 관측소에서 에드워드에게 너에게는 가족도, 친구도, 미래도 없다고 했고, 에드워드의 손에 죽었다.",
        sources: [...at(AC4_P1, [804, 845]), ...at(AC4_P3, [1920, 2169]), ...at(AC4_P4, [100, 300], [690, 760]), ...at(AC4_P11, [100, 120], [546, 634], [766, 1400]), ...at(AC4_P12, [194, 210]), ...at(AC4_P20, [440, 640]), ...at(AC4_P21, [545, 560], [1040, 1050]), ...at(AC4_P22, [880, 935]), ...at(AC4_P24, [70, 100]), ...at(AC4_P25, [1297, 1742]), ...at(AC4_P26, [400, 700])]
      },
      {
        id: "stede-bonnet", title: "스티드 보넷", category: "인물",
        aliases: ["보넷"],
        summary: "버베이도스의 농장주이자 상인. 에드워드에게 구출되어 함께 하바나로 갔다.",
        body: "## 개요\n1715년 6월 해적으로 몰려 영국 병사들에게 붙잡혔다가 [[edward-kenway|에드워드]]에게 구출되었다. 자신의 농장에서 나온 작물을 싣는 작은 범선을 가지고 있으며, 화물은 사탕수수, 당밀, 럼주 같은 것이라고 했다. [[havana|하바나]]에서 상인들을 만나려다 군인들에게 얻어맞고 설탕을 빼앗겼다.\n\n## 나소\n에드워드가 [[nassau|나소]]로 가서 원하는 삶을 살라고 권하자, 나소는 해적들이 우글거리는 저속한 곳이며 자신은 남편이자 아버지라 책임을 져야 한다고 했다. 몇 주 뒤 버베이도스로 돌아갈 예정이었다. 에드워드는 그에게 자신의 진짜 이름을 밝혔다.\n\n## 검은수염과 함께\n1718년 1월에는 한 달 전 [[edward-thatch|대치]]를 만나 합류해 그의 갤리선에 있었다. 4월 무렵 대치와 함께 해안에서 싸웠고, 책보다 몸으로 배우는 게 더 많다고 했다. 부자가 되려면 늘 피곤하게 걱정해야 하니 감당하지 못할 거라고 했다. 5월 무렵 찰스 타운에서는 자기 배를 갖고 있었고, 검은수염이 자신을 놓아주었다며 [[edward-kenway|에드워드]]와의 우정이 가장 소중한 발견이라고 했다.",
        sources: [...at(AC4_P1, [897, 1366]), ...at(AC4_P3, [60, 1400]), ...at(AC4_P13, [530, 600], [1300, 1518]), ...at(AC4_P14, [60, 120])]
      },
      {
        id: "woodes-rogers", title: "로저스", category: "인물",
        aliases: ["로저스 선장", "우즈 로저스", "로저스 총독"],
        summary: "해적 사냥에 나섰던 영국인 선장. 하바나에서 템플 기사단으로 맞이되었다.",
        body: "## 개요\n1715년 7월 [[havana|하바나]]의 총독 저택에서 [[edward-kenway|에드워드]]를 [[duncan-walpole|던컨 월폴]]로 알고 맞이했다. 몇 년 전 퍼시의 가장무도회에서 자신의 아내가 던컨을 만났다고 했다. 마다가스카르에서 14개월 동안 해적 사냥을 하며, 해적들에게 사면을 받아 돈 한 푼 없이 자유인으로 돌아가든지 교수형을 당하든지 선택하라고 했다고 한다. [[laureano-torres|토레스]]는 그를 [[templars|템플 기사단]]으로 맞이했다.\n\n## 잉글랜드로\n1715년 7월 무렵 현자 습격 사건 뒤 잉글랜드로 떠나며, 운이 좋다면 자신도 총독이 되어 돌아올 것이라고 했다.\n\n## 바하마 총독\n1718년 7월 영국 함대를 이끌고 [[nassau|나소]]에 와서, 자칭 총독이라는 [[charles-vane|베인]], [[benjamin-hornigold|호니골드]], [[edward-thatch|대치]]와 협상하겠다고 했다. 에드워드는 그를 우즈 로저스 선장이라며 마주치고 싶지 않은 사람이라고 했다. 해적에게 공정한 대우를 약속했고, 상인과 석공, 목수를 모아 요새를 수리하려 했다. 무기를 몰수하고 해적선을 침몰시키자는 [[peter-chamberlaine|챔벌레인]] 제독에게 천천히 설득하는 것이 가장 효과적인 무기라며, 폐하께서 총독으로 임명한 것은 자신이라고 했다. 요새에서 [[kings-pardon|국왕의 사면]]을 읽어 주며 그때까지 해적들은 나소에 억류된다고 했다. 영국군 사이에는 그가 스튜어트 왕가의 지지자라는 소문이 돌았고, 챔벌레인은 그를 이교도라고 욕했다.\n\n## 템플 기사단\n1719년 5월 [[kingston|킹스턴]]에서 [[benjamin-hornigold|호니골드]]에게, [[laureano-torres|토레스]] 말로는 관측소를 가동하려면 그 사람의 피가 필요하다고 했다. 모든 템플 기사단이 만일을 위해 피를 줬고 혈액은 토레스가 리우데자네이루의 템플 기사단 은신처로 가져갔다고 했다. 마다가스카르에서 해적을 사냥할 때는 사면을 제안해 설득했다고 했다. 현자를 데리러 자기 노예선을 보낼 수 있었다고 했다가 토레스에게 꾸중을 들었다.\n\n## 관측소에 비친 모습\n1719년 9월 [[observatory|관측소]]에서 그의 눈으로 본 모습에서, 토레스와 함께 하원에 국왕에 대한 충성 서약을 제안하고 그 의식에서 피를 받아 내자고 의논했다.\n\n## 포트 로열의 재판\n1720년 11월 무렵 포트 로열의 재판에서 [[edward-kenway|에드워드]]의 출신과 결혼을 읊고, 관측소의 위치를 말하면 당장 꺼내 주겠다고 했다.\n\n## 꿈속의 목소리\n1721년 4월 에드워드의 꿈속에서 이솝 우화의 독수리를 흉내 내다 양치기에게 붙잡힌 갈까마귀 이야기를 들려주었다.\n\n## 총독의 사임\n1721년 5월 킹스턴의 연회에서 심킨스를 위해 건배하며, 300명쯤 되는 해적이 사면을 받아들였지만 국왕은 자신을 해임했고 나소 복구 비용도 자기 돈으로 치렀다고 했다. 아내와 떨어져 산 지 5년 가까이 되었다고 했다. 이탈리아인으로 변장한 [[edward-kenway|에드워드]]에게 습격당해 상처를 입고, [[roberts|로버츠]]가 [[principe|프린시페 섬]]에 있다고 털어놓았다. 위키에 따르면 이때 죽지 않고 살아남았다.",
        sources: [...at(AC4_P3, [1548, 2169]), ...at(AC4_P4, [380, 410]), ...at(AC4_P16, [160, 820], [1380, 1790]), ...at(AC4_P20, [290, 600]), ...at(AC4_P22, [865, 935]), ...at(AC4_P24, [60, 100], [1017, 1072]), ...at(AC4_P25, [300, 718])]
      },
      {
        id: "julien-du-casse", title: "쥘리앵 뒤 카스", category: "인물",
        aliases: ["뒤 카스"],
        summary: "사람을 죽일 수 있는 것이라면 무엇이든 취급하는 밀수업자. 하바나에서 템플 기사단으로 맞이되었다.",
        body: "## 개요\n1715년 7월 [[havana|하바나]]의 총독 저택에서 [[edward-kenway|에드워드]]를 만나, 우리 쪽으로 전향한다는 말이 진심이길 바란다며 자신은 암살자를 좋아하지 않는다고 했다. 언젠가 총알 네 개를 총 하나에 장전할 수 있는 날이 오길 바란다고 했고, 기념품이라며 숨겨진 칼날들을 보여 주었다. 총, 칼, 대포, 수류탄 같은 사람을 죽일 수 있는 건 뭐든지 취급하는 밀수업자다. 진정한 현자는 45년 전에 사라졌다며 [[laureano-torres|토레스]]가 붙잡은 현자가 진짜인지 의심했다.\n\n## 죽음\n1715년 9월 무렵 스페인 범선을 거느리고 천연 요새인 섬에 주둔해 있었다. [[edward-kenway|에드워드]]는 자신의 배를 하바나에서 본 그가 알아볼까 봐 어두워진 뒤 잠입해, 돛대 위에서 뛰어내려 그를 찔렀다. 에드워드가 그가 준 선물로 보답하러 왔다고 하자, 그는 대담하지만 영리하진 못하다고 했다. 그는 [[templars|템플 기사단]]이 세계의 모든 제국을 무너뜨리고 기생충이 없는 자유롭고 개방된 세계를 만들 수 있다고 하고, 네가 발견한 지옥이 네가 만들어 낸 지옥이기를 바란다며 숨을 거두었다.\n\n## 저택과 열쇠\n[[great-inagua|그레이트 이나구아]]에 저택이 있었다. 1716년 3월 [[edward-kenway|에드워드]]는 뒤 카스가 갖고 있던 열쇠로 저택의 상자를 열었다. 키드가 템플 기사단이 모든 제국을 지배하려 한다고 하자 에드워드는 뒤 카스의 유언 같다고 했다.",
        sources: [...at(AC4_P3, [1575, 2169]), ...at(AC4_P7, [560, 600], [1050, 1140]), ...at(AC4_P9, [390, 450])]
      },
      {
        id: "observatory", title: "관측소", category: "장소",
        aliases: [],
        summary: "템플 기사단이 서인도에서 찾고 있는 잊혀진 장소.",
        body: "## 개요\n[[laureano-torres|토레스]]에 따르면 선구자들이 관측소라고 불렀던 서인도의 잊혀진 장소다. 그곳에는 세상의 누구든 장소 불문하고 찾아내 감시할 수 있는 천체 관측 기구 같은 도구가 있다는 소문이 있다. 토레스는 그 도구가 있으면 비밀도 거짓도 없이 순수한 정의만 남을 것이며, 제왕들은 몰락하고 성직자들은 몸을 사리며 전 세계의 마음과 정신이 [[templars|템플 기사단]]의 것이 될 것이라고 했다. 토레스는 20년 동안 관측소를 찾아 왔으며, 그 단서를 아는 로버츠라는 현자를 붙잡아 두었다.\n\n## 현자의 피\n[[julien-du-casse|뒤 카스]]에 따르면 옛날이야기에 관측소에 들어가려면 현자의 피가 있어야 한다. [[edward-kenway|에드워드]]는 관측소를 찾아 팔면 서인도에서 가장 부유한 사략꾼이 될 것이라고 했다.\n\n## 나소의 해적들\n[[james-kidd|제임스 키드]]는 관측소를 엘도라도나 젊음의 샘 같은 전설에 나오는, 보물이 숨겨진 신전이나 무덤 같은 곳이라고 했다. [[edward-thatch|에드 대치]]와 [[benjamin-hornigold|벤 호니골드]]는 환상일 뿐이라고 했다.\n\n## 다시 시작된 경쟁\n[[ah-tabai|아흐 타바이]]는 새 현자가 나타나 관측소를 향한 경쟁이 다시 시작되었다고 했다. 현대에는 [[olivier-garneau|올리비에 가노]]가 [[abstergo|앱스테르고]] 사내의 높은 분들의 요구로 신입 분석가에게 관측소에 관한 기억을 찾는 데 집중해 달라고 했다.\n\n## 부와 힘\n1718년 4월 무렵 [[edward-kenway|에드워드]]는 관측소를 찾아 영국을 통째로 사들이거나 왕과 제국을 다스리겠다고 했다. 2013년 [[laetitia-england|레티샤]]는 [[olivier-garneau|올리비에]]에게 [[assassins|암살단]], 템플 기사단, 관측소 정보를 찾아내라고 했다.\n\n## 프린세스 호\n1718년 [[charles-vane|베인]]은 [[edward-kenway|에드워드]]가 늘 말하는 관측소가 마음에 든다며 찾는 법을 물었고, 에드워드는 [[princess|프린세스 호]]의 [[roberts|로버츠]]를 찾으면 된다고 했다.\n\n## 관측소에 들어가다\n1719년 9월 [[roberts|바톨로뮤 로버츠]]는 [[edward-kenway|에드워드]]를 섬의 관측소로 데려가 자기 피로 문을 열었다. 8만 년이 지나 문이 열렸다고 했고, 이곳을 뱃사람들이 쓰는 커다란 망원경처럼 먼 곳을 보는 장치라고 했다. [[blood-vial|피의 약병]]을 넣으면 그 사람의 눈으로 지금 이 순간을 볼 수 있어, [[jack-rackham|랙컴]]과 [[woodes-rogers|우즈 로저스]]의 눈으로 본 모습이 나타났다. 로버츠는 이 장치에 빛을 주는 기계는 고대의 것일 뿐 물리적으로 존재하는 것이라고 했다. 1719년 5월 로저스는 [[laureano-torres|토레스]] 말로는 관측소를 가동하려면 그 사람의 피가 필요하다고 했다.\n\n## 토레스의 최후와 봉인\n1722년 9월 스페인 함대가 롱 베이의 만을 막았고, 군인들은 관측소의 방어 장치에 쓰러졌다. [[edward-kenway|에드워드]]는 이곳에서 [[laureano-torres|토레스]]를 죽였다. [[ah-tabai|아흐 타바이]]는 [[crystal-skull|수정 해골]]을 제자리에 돌려놓고 다른 현자가 나타날 때까지 관측소를 봉인했다.",
        sources: [...at(AC4_P3, [2046, 2169]), ...at(AC4_P4, [120, 135], [585, 620]), ...at(AC4_P5, [980, 1020]), ...at(AC4_P10, [580, 600]), ...at(AC4_P8, [234, 264]), ...at(AC4_P13, [1010, 1200]), ...at(AC4_P15, [1549, 1630]), ...at(AC4_P18, [995, 1015]), ...at(AC4_P22, [560, 1000]), ...at(AC4_P20, [300, 330]), ...at(AC4_P26, [20, 842])]
      },
      {
        id: "havana", title: "하바나", category: "장소",
        aliases: [],
        summary: "쿠바의 항구 도시. 토레스 총독이 다스린다.",
        body: "## 개요\n어쌔신 크리드 IV: 블랙 플래그 영상에는 '하바나, 쿠바 1715년 7월'이라는 화면이 나온다. [[laureano-torres|토레스]] 총독의 저택과 요새가 있다. 거리에는 해적의 해골이 든 우리가 걸려 있다.\n\n## 1722년의 하바나\n1722년 8월 [[laureano-torres|토레스]]는 누군가 자기를 쫓고 있다는 걸 알고 하바나에 통행금지령을 내렸다. [[edward-kenway|에드워드]]는 산 살바도르 데 라 푼타 요새에서 토레스의 대역과 [[el-tiburon|엘 티뷰론]]을 쓰러뜨렸다.",
        sources: [...at(AC4_P3, [60, 471]), ...at(AC4_P25, [1297, 1742])]
      },
      {
        id: "melanie-lemay", title: "멜라니 르메이", category: "인물",
        aliases: ["멜라니"],
        summary: "앱스테르고 엔터테인먼트 샘플 17 프로젝트의 감독관.",
        body: "## 개요\n[[abstergo|앱스테르고]] 엔터테인먼트의 샘플 17 프로젝트 감독관이다. 2013년 무렵 [[animus|애니머스]]에서 깨어난 신입 분석가를 맞이해 회사를 안내했다. 앱스테르고 엔터테인먼트가 곧 실제 역사 중에서 재미있는 부분만 편집한 보급판 애니머스 서버를 선보일 것이며, 그 첫 소재가 캐리비언의 해적들이라고 했다. 애니머스 오메가는 콘솔 조작에 문의사항이 있으면 담당 프로젝트 감독관인 멜라니 르메이에게 연락하라고 안내한다.\n\n## 환영 선물\n분석가에게 뛰어난 직원에게 주는 상이라며 환영 선물을 주었다. 회사에는 공식 보너스가 없어서 자신은 벌써 11개쯤 받았다고 했다.\n\n## 예고편\n2013년 [[edward-thatch|검은수염]]이 술을 마시고 해적들에게 이야기를 들려주다 갑판을 뛰어다니며 악마처럼 싸우는 예고편을 만들자는 아이디어를 분석가에게 들려줬다.\n\n## 보안 조치\n2013년 보안 침입이 잇따르자 분석가에게 극단적인 조치를 할 수밖에 없었다고 사과하고, [[olivier-garneau|올리비에]]가 시카고에서 실종됐다고 알렸다. 담당 팀이 1주일씩 갇혀 있는 것은 마음에 안 든다고 했다.\n\n## 존의 죽음\n2013년 11월 [[john-abstergo-it|존]]이 죽은 뒤, 주사의 양이 치사량에 한참 못 미쳤다고 분석가를 안심시켰다. 모든 증거가 분석가를 가리켰지만 범인은 존이었다고 하고, 완성된 예고편을 보여 주었다. 이후 [[laetitia-england|레티샤]]에게 그가 가슴에 여러 발을 맞고 죽었으며 결과를 최대한 빨리 보내겠다고 보고했다.\n\n## 이사진 이메일\n2013년 11월 6일 멜라니는 자신이 몇 년 동안 샘플 17 프로젝트 책임자였다며, 샘플 17의 부계와 모계에서 가장 흥미로운 시대 목록을 이사진에게 공유했다. 메일 서명은 '멜라니 르메이 * 프로젝트 코디네이터 * 샘플 17'이다.",
        sources: [...at(AC4_P2, [29, 501]), ...at(AC4_P8, [28, 78]), ...at(AC4_P15, [20, 80], [1375, 1460]), ...at(AC4_P23, [49, 100], [231, 280]), ...at(AC4_P27, [147, 257]), ...at(AC4_P28, [145, 186]), ...at(AC4_P15, [1755, 1800])]
      },
      {
        id: "olivier-garneau", title: "올리비에 가노", category: "인물",
        aliases: ["올리비에"],
        summary: "앱스테르고 엔터테인먼트의 CCO.",
        body: "## 개요\n[[melanie-lemay|멜라니]]에 따르면 [[abstergo|앱스테르고]] 엔터테인먼트의 임원으로, CCO다. 신입 분석가가 샘플 17 프로젝트의 켄웨이 라인을 맡는다는 말에 [[haytham-kenway|헤이덤]]이냐 코너냐고 묻고, 에드워드라는 답에 기대된다고 했다. 이어 멜라니에게 사무실에서 잠깐 이야기하자고 했다.\n\n## 관측소\n2013년 무렵 레티샤라는 사람과 통화하며 켄웨이 라인을 주력 프로젝트라고 했다. 신입 분석가에게 [[edward-kenway|에드워드]]에게 제임스 본드 같은 성격을 주면 어떨까 했고, 앱스테르고 사내의 높은 분들이 [[observatory|관측소]] 문제로 자신을 들볶는다며 관측소에 관한 기억을 빨리 찾아 달라고 했다.\n\n## 레티샤의 전화\n2013년 [[laetitia-england|레티샤]]와 켄웨이 프로젝트에 대해 통화했다. 레티샤는 [[assassins|암살단]], [[templars|템플 기사단]], [[observatory|관측소]] 정보를 찾는 게 올리비에의 일이며 오락거리는 더 큰 일을 위한 돈벌이 수단이라고 했다. 올리비에는 연구 실적을 두 배로 늘릴 자원이 없다고 했고, 통화 뒤 [[melanie-lemay|멜라니]]에게 시키는 대로 관측소에 집중하자고 했다. 그의 컴퓨터에는 에드워드 켄웨이의 '가상 해적 체험'을 첫 제품으로 하는 앱의 클로즈 베타 이메일이 있었다.\n\n## 실종\n2013년 [[melanie-lemay|멜라니]]는 올리비에가 이틀 전 시카고에 갔다가 실종되어 목격자가 없다고 했다.\n\n## 이사진 이메일\n올리비에는 앱스테르고 엔터테인먼트의 최고 크리에이티브 책임자(Chief Creative Officer)다. 2013년 11월 이사진 이메일에서 [[warren-vidic|비딕]] 박사의 DNA인 샘플 2를 조심하라고 경고하고, 자신이 퀘벡의 역사학자 프랑소와 자비에 가노와 친척이라고 했다. 11월 6일에는 시카고 주주총회(11월 15~17일)에 간다며 에드워드 켄웨이의 '가상 해적 체험'이 고객 클라우드 앱의 첫 제품이 된다고 알렸다. 한국어판 화면에는 이 메일의 날짜가 '2013년 12월 6일'로 나오지만, 영어 원문은 2013년 11월 6일이다.",
        sources: [...at(AC4_P2, [318, 351]), ...at(AC4_P8, [133, 266]), ...at(AC4_P15, [1375, 1830]), ...at(AC4_P23, [62, 72]), ...at(AC4_P15, [1755, 1930]), ...at(AC4_P15, [1770, 1780])]
      },
      {
        id: "adewale", title: "아데웰", category: "인물",
        aliases: [],
        summary: "보물 함대의 배에 에드워드와 함께 갇혀 있던 남자. 함께 탈출해 범선을 빼앗았다.",
        body: "## 개요\n1715년 7월 무렵 [[havana|하바나]]를 떠나는 보물 함대의 배에 [[edward-kenway|에드워드]]와 함께 묶여 있었다. 에드워드가 건넨 저녁으로 족쇄를 풀고 에드워드도 풀어 주었으며, 무기를 찾아 배를 탈취하자고 했다. 함대의 죄수들을 풀어 주면 함께 항해할 것이라고 했고, 허리케인이 다가오는 가운데 에드워드와 함께 범선을 빼앗아 폭풍을 빠져나왔다. [[nassau|나소]]에는 아직 가 본 적이 없다고 했다.\n\n## 갑판수\n[[edward-kenway|에드워드]]의 [[jackdaw|잭도우 호]]에서 갑판수를 맡았다. 선원들이 자신을 선장으로 받아들이지 않는 것은 공평하지 않은 놈들과 항해하다 보면 참아야 하는 일이라고 했다. 배의 화약과 대포 관리가 엉망이라며 좋은 장비와 관리가 필요하다고 조언했다.\n\n## 농장\n벡포드 일가와 드랙스 일당의 농장에서 일한 적은 없지만, 자그마한 농장에서 주로 사탕수수 즙을 끓이는 일을 했다고 했다. 끓는 즙이 피부에 닿으면 끈끈이처럼 들러붙어 타 버리고 흉터가 크게 남는다고 했다.\n\n## 잭도우 호라는 나라\n1717년 1월 [[edward-kenway|에드워드]]가 몫을 받으면 아프리카로 돌아가느냐고 묻자, 한 번도 가 보지 않은 곳으로 돌아갈 수는 없다며 자신은 트리니다드 출신으로 태어나면서부터 노예였다고 했다. 모든 시민의 이름을 알고 함께 일하는 [[jackdaw|잭도우 호]]라는 나라가 자신에게는 최선의 장소라고 했다. [[kingston|킹스턴]]에서는 에드워드가 가증스러운 노예 상인 [[laurens-prins|프린스]]와 거래하는 것을 불편해했다.\n\n## 누구를 위한 항해\n1718년 4월 무렵 부와 힘으로 [[observatory|관측소]]를 찾겠다는 [[edward-kenway|에드워드]]에게, 선원들을 위해 항해하는지 자신을 위해 항해하는지 물었다.\n\n## 화공선\n1718년 7월 [[nassau|나소]]의 봉쇄를 뚫을 때 화공선을 지키라고 했고, 봉쇄를 뚫자 오비어(흑마술)가 함께할 거라고 했다.\n\n## 노예선 추격\n1718년 노예선을 찾는 [[edward-kenway|에드워드]]에게 설마 인신매매를 하려는 건 아니냐고 물었다.\n\n## 지쳐 가는 선원들\n1719년 5월 백일몽 같은 이야기를 쫓는 일에 질렸고 선원들도 그렇다고 했다. 1719년 9월 [[benjamin-hornigold|호니골드]]가 쫓아오자, 정말로 템플 기사단보다 관측소가 더 중요하다고 확신하느냐며 [[roberts|로버츠]]와 인연을 끊고 [[assassins|암살단]]에게 말해 이곳을 지키게 하라고 했다.\n\n## 암살단으로 떠나다\n1721년 4월 해변에서 술에 취한 [[edward-kenway|에드워드]]를 깨우고 [[jackdaw|잭도우 호]]가 건재하다고 알려 주었다. 다른 데서 할 일이 있다며 이성과 감정이 모두 준비되면 암살단을 찾아가라는 말을 남기고 떠났다. 이후 [[tulum|툴룸]]의 암살단에 있었고, 에드워드에게 6년 전 그가 끼친 피해가 되돌릴 수 없었다며 암살단과 그 신조가 더 고결한 길이라고 느낀다고 했다.",
        sources: [...at(AC4_P4, [817, 1506]), ...at(AC4_P5, [38, 1020]), ...at(AC4_P6, [700, 1300]), ...at(AC4_P11, [211, 264], [776, 800]), ...at(AC4_P13, [1010, 1200]), ...at(AC4_P17, [120, 285]), ...at(AC4_P18, [1035, 1050]), ...at(AC4_P20, [225, 235]), ...at(AC4_P21, [1150, 1185]), ...at(AC4_P24, [1135, 1340], [1475, 1490])]
      },
      {
        id: "roberts", title: "바톨로뮤 로버츠", category: "인물",
        aliases: ["로버츠"],
        summary: "템플 기사단이 붙잡은 현자. 관측소의 단서를 알고 있다.",
        body: "## 개요\n[[laureano-torres|토레스]]에 따르면 한때 현자로 불렸던 남자로, 관측소의 단서를 알고 있다. 토레스는 그를 [[templars|템플 기사단]]과 [[assassins|암살단]]이 10년 넘게 찾아다니던 남자라고 했다. [[julien-du-casse|뒤 카스]]는 옛날이야기에 따르면 [[observatory|관측소]]에 들어가려면 현자의 피가 있어야 한다고 했고, 토레스는 그의 피를 [[blood-vial|유리병]]에 받았다.\n\n## 하바나\n1715년 7월 무렵 토레스의 저택으로 옮겨지던 중 암살단의 습격을 틈타 달아났지만 [[edward-kenway|에드워드]]에게 붙잡혔고, 에드워드에게 애완견 같다고 했다. 이후 감옥에 갇혔으나, 에드워드가 찾아갔을 때 감방은 비어 있었다.\n\n## 조각상\n1716년 무렵 [[tulum|툴룸]]의 사원 안에서 그를 닮은 수백 년 된 조각상이 발견되었다. [[edward-kenway|에드워드]]는 눈을 보면 그 사람이 확실하다고 했다. [[ah-tabai|아흐 타바이]]는 다른 현자가 나타나 [[observatory|관측소]]를 향한 경쟁이 다시 시작되었다고 했다.\n\n## 킹스턴\n1717년 무렵 [[kingston|킹스턴]]의 노예 상인 [[laurens-prins|로렌스 프린스]]의 저택에 있었다. [[james-kidd|키드]]에게 붙잡혔지만, [[edward-kenway|에드워드]]를 [[havana|하바나]]에서 본 템플 기사단이라고 했고 자신은 프린스 밑에서 일한다고 했다. 에드워드가 프린스가 그를 팔아넘기려 했다고 하자 세상에 믿을 놈이 하나 없다며 경보를 울리고 달아났다.\n\n## 프린세스 호\n1718년 [[edward-thatch|대치]]는 한 달 전에 들은 이야기라며 로버츠가 프린세스 호라는 노예선에서 일한다고 [[edward-kenway|에드워드]]에게 알려 주었다. 노예선 선장은 [[princess|프린세스 호]]가 몇 달에 한 번씩 [[kingston|킹스턴]]에서 나온다고 했다.\n\n## 프린시페 섬\n1719년 6월 무렵 아프리카의 프린시페 섬에서 [[edward-kenway|에드워드]]와 다시 만났다. 자기 선장 호웰이 포르투갈군의 매복에 죽었고, 이는 템플 기사단과 [[josiah-burgess|버제스]], [[john-cockram|코크램]]이 꾸민 일이며 이들이 하바나에서 자기를 데려간 자들이라고 했다. 에드워드가 둘을 암살하자 선원들 앞에서 해적이 되면 부유하고 자유롭게 살 수 있다고 연설해 선장이 되었고, 자기 이름이 바톨로뮤 로버츠라고 밝혔다. 두 달 뒤 리워드 제도 서쪽에서 도와주면 관측소의 해답을 주겠다고 했다.\n\n## 피의 약병\n1719년 9월 사람들은 모두 희생양이라고 했다. 포르투갈 깃발을 훔쳐 달고 함대에 숨어들어, 붙잡은 포르투갈 선장을 쓸모가 없다며 바다에 버렸다. 주력함을 빼앗아 템플 기사단이 모아 둔 [[blood-vial|피의 약병]]을 손에 넣었고, 짧고 즐겁게 사는 것이 자기 좌우명이라고 했다.\n\n## 관측소와 배신\n1719년 9월 이 장소에 관한 기억을 가지고 태어났다며 마치 전생의 기억 같다고 했고, 자기 피로 [[observatory|관측소]]의 문을 열었다. 8만 년이 지나 문이 열렸다고 했고, 약병 속 먼 옛날 사람들의 피는 이제 1레알의 가치도 없다고 했다. 자기 배에서 도박과 탈주를 금하고 위반하면 사형에 처하는 행동 강령을 만들었다고도 했다. 관측소로 [[jack-rackham|랙컴]]과 [[woodes-rogers|우즈 로저스]]의 눈으로 보는 모습을 보여 준 뒤, 자기 신조엔 충실함이란 없다며 에드워드를 공격했다. 에드워드의 목에 왕이 건 포상금을 받겠다며 그를 넘겼다.\n\n## 꿈속의 로버츠\n1721년 4월 술에 취한 [[edward-kenway|에드워드]]의 꿈속에 나타나, 해골 모양의 물건을 내밀며 네가 몇 년 동안 해내지 못한 일을 자기는 5분의 1도 안 걸려 해냈다고, 선량한 게 너의 병이라고 했다.\n\n## 최후\n1722년 2월 [[principe|프린시페 섬]]에서 [[edward-kenway|에드워드]]에게 쫓겨 로열 포춘 호가 무너졌다. 죽어 가며 자기를 기다리는 그녀와 신전, 아이타 이야기를 했고, 자신은 너무 일찍 태어났다며 이 몸을 없애 달라고 했다. [[crystal-skull|수정 해골]]을 에드워드에게 넘겨주고 숨을 거두었다.",
        sources: [...at(AC4_P3, [2100, 2140]), ...at(AC4_P4, [100, 380], [690, 740]), ...at(AC4_P10, [500, 660]), ...at(AC4_P12, [499, 637]), ...at(AC4_P18, [250, 1420]), ...at(AC4_P20, [940, 1351]), ...at(AC4_P21, [30, 1107]), ...at(AC4_P22, [213, 1106]), ...at(AC4_P24, [0, 15], [855, 970]), ...at(AC4_P25, [718, 1297])]
      },
      {
        id: "philippe-de-grandpre", title: "필리프 드 그랑프레", category: "인물",
        aliases: [],
        summary: "아블린의 아버지. 뉴올리언스의 무역 상인.",
        body: "## 개요\n[[aveline|아블린]]의 아버지로, [[new-orleans|뉴올리언스]]에서 무역 회사를 운영했다. 영상에는 이름이 나오지 않으며, 이름은 어쌔신 크리드 위키에 따른다. 아블린을 숙녀라기보다 씩씩한 사내 같다고 하면서도 아꼈고, [[gerald-blanc|제랄드 블랑]]을 믿고 일을 맡겼다. 아내는 [[madeleine|마들렌]]이다.\n\n## 잔\n1768년 무렵 아블린이 친어머니 [[jeanne|잔]]처럼 고집이 세다며, 잔의 일기장에서 나온 한 페이지를 아블린에게 건넸다. 잔은 그가 자신에게 자유를 주었지만 암살자들이 지켜보는 뉴올리언스에서는 진정으로 자유로울 수 없었다고 했다.\n\n## 병과 죽음\n1776년 무렵 병석에 누워, 잔이 항상 목걸이를 소중히 여겼다며 후회를 꺼내려 했다. [[erudito|에루디토]]가 보여 준 숨겨진 장면에서는 아블린을 잔으로 여기고, 할 수만 있다면 결혼했을 것이며 마들렌과의 결혼은 사업의 일환이었고 그녀가 자신을 설득했다고 털어놓았다. 1776년 10월 무렵 세상을 떠났고, 게임 속 데이터베이스에 따르면 1776년에 사망했다. 아블린은 마들렌이 디기탈리스로 그를 치료한다며 독살했다고 밝혔다.",
        sources: [...at(ACL_P1, [785, 1044], [1044, 1120], [1506, 1560]), ...at(ACL_P3, [118, 400]), ...at(ACL_P5, [60, 120]), ...at(ACL_P7, [120, 200]), ...at(ACL_P8, [83, 160], [891, 1000], [1540, 1602]), ...at(ACL_P10, [1180, 1230])]
      },
      {
        id: "adam", title: "아담", category: "인물",
        aliases: [],
        summary: "이브와 함께 언급되는 이름. 에덴의 조각 이야기에 거듭 나온다.",
        body: "## 개요\n[[eve|이브]]와 함께 언급되는 이름이다.\n\n## 언급\n- 어쌔신 크리드: 1191년 [[al-mualim|알 무알림]]은 [[temple-treasure|에덴의 조각]]이 아담과 이브를 내쫓았다고 말했다.\n- 어쌔신 크리드 II: 문양을 모두 풀었을 때 열리는 '진실' 영상에서, 벌거벗은 한 남자와 한 여자가 빛나는 문양이 새겨진 몸으로 거대한 건물 안을 달아나 빛나는 공 모양의 물건을 들고 빠져나간다. 어쌔신 크리드 위키에 따르면 이 남녀는 아담과 이브다.\n- 어쌔신 크리드: 레벨레이션: 클레이의 기억 속에서 아담이 '이브, 이건 무슨 장소야?'라고 묻고, 이브가 '만져 봐요, 아담'이라고 답한다.",
        sources: [...at(AC1_MB5A, [119, 170]), ...at(AC2_P31, [890, 956]), ...at(ACR_P28, [1420, 2106])]
      },
      {
        id: "jupiter", title: "주피터", category: "인물",
        aliases: ["티니아"],
        summary: "먼저 온 자들 가운데 한 명. 티니아라고도 불렸다.",
        body: "## 개요\n먼저 온 자들 가운데 한 명으로, 티니아라고도 불렸다.\n\n## 언급\n- 어쌔신 크리드 II: 1499년 [[minerva|미네르바]]는 다른 이들도 [[juno|주노]]와 유니, 주피터와 티니아로 불렸다고 했다.\n- 어쌔신 크리드: 레벨레이션: 시간의 결합 속에서 [[desmond|데스몬드]]가 만난 먼저 온 자들 가운데 한 남자다. 영상에는 이름이 나오지 않으며, 어쌔신 크리드 위키에 따르면 주피터다. 그는 시간의 결합이 생소한 곳이라 계산할 수 없으며 그것은 늘 미네르바의 영역이었다고 했다.\n- 어쌔신 크리드 III: 2012년 11월 [[shaun-hastings|션]]은 미네르바와 티니아는 어떻게 됐을까, 우리를 종말의 파티로 초대한 사람들인데 지금은 말도 없이 사라져 버렸다고 메일에 썼다. 사원의 결말에서는 수 세기 동안 티니아와 함께 문명의 불꽃을 다시 살릴 수 있다는 희망을 안고 세상을 돌았다는 말이 나온다.",
        sources: [...at(AC2_P32, [2040, 2325]), ...at(ACR_P21, [100, 445]), ...at(AC3_P15, [690, 792]), ...at(AC3_P30, [17, 1102])]
      },
      {
        id: "edward-thatch", title: "에드 대치", category: "인물",
        aliases: ["대츠", "검은수염", "에드워드 티치"],
        summary: "나소의 해적. 에드워드와 전쟁이 끝나기 전 함께 사략질을 했다.",
        body: "## 개요\n[[nassau|나소]]의 해적으로, [[edward-kenway|에드워드]]와 전쟁이 끝나기 전 함께 사략질을 했다. 1715년 9월 나소의 선술집에서 에드워드에게 [[adewale|아데웰]]을 소개받았다. [[observatory|관측소]] 이야기에는 동화 속 이야기보다 금이 중요하다고 했다.\n\n## 검은 깃발\n아무 표식도 없는 검정 깃발이 인간의 원초적 자유를 원하는 동맹을 나타낸다며 에드워드에게 깃발을 건넸다.\n\n## 해적 공화국\n나소를 왕과 성직자와 빚 수금업자의 손에 놀아나지 않는 해적 공화국이라고 했다. 방어가 미흡하다며 스페인 범선 엘 아르카 델 마에스트로 호를 훔쳐 모든 대포를 한쪽으로 모아 부두에 정박시켜 놓자고 했다. 범선을 쫓던 중 [[charles-vane|찰스 베인]]을 두고 친구라고 할 사이는 아니지만 오래 함께 일해 존경하지 않을 수 없다고 했다. 범선이 향한 섬은 뒤 카스라는 프랑스 대위가 주둔하는 천연 요새라고 했다.\n\n## 검은수염\n1717년 1월 [[nassau|나소]]에서 [[charles-vane|베인]]이 어마어마한 수염을 언제 길렀느냐고 하자, 이제부터 검은수염이라 불러 달라며 배에도 검은 깃발을 달 거라고 했다.\n\n## 약을 찾아서\n1718년 1월 [[nassau|나소]]를 자유인의 공화국이라 부르며 사면을 받자는 [[benjamin-hornigold|호니골드]]에게 꺼지라고 했다. 불붙은 도화선을 꽂은 모자를 쓰고 사냥감에게 공포심을 심어 주라고 했다. 약을 찾다가 영국 군함에 먼저 포를 쏴 궁지에 몰렸고, 평범하기만 해선 전설이 탄생하지 않는다고 했다. 부하 핸즈가 찾은 약에 '찰스 타운' 표시가 있어 한 달 후 그곳에서 만나자고 했다.\n\n## 찰스 타운 포위\n1718년 5월 무렵 인질을 잡고 찰스 타운 앞바다를 막은 채 약을 요구했지만 엿새째 답이 없었다. [[edward-kenway|에드워드]]가 약을 가져오자, 자기가 거의 쉰이라며 북쪽에 볼일이 있다고 하고 나소를 떠났다. 이 세상에서든 지옥에서든 다시 만나자고 했다.\n\n## 은퇴와 죽음\n1718년 10~11월 무렵 [[nassau|나소]]를 떠나 북쪽 해변에 머물며 은퇴하겠다고 했다. 이곳이 오크라코크라는 것은 위키에 따른다. [[charles-vane|베인]]은 크게 실망해 떠났고, 대치는 나소가 그렇게 되었으니 될 대로 되라지라고 했다. [[edward-kenway|에드워드]]에게는 [[roberts|로버츠]]가 프린세스 호라는 노예선에서 일한다고 알려 주었다. 영국 군인들은 그를 에드워드 티치라고 불렀고, 럼에 화약을 타 마시고 부하들 앞에서 황을 태워 담력을 시험한다고 수군댔다. 영국 해군이 해변을 기습하자 왕의 신하를 무덤으로 보내겠다며 맞서 싸웠고, 금이 없는 세상이라면 우리도 영웅이 될 수 있을 거라고 외치다 쓰러졌다. 에드워드는 그가 죽음의 럼주를 마셨다고 했고, 베인은 용맹했지만 마음이 약했다고 했다.\n\n## 기억 속의 대치\n1721년 4월 에드워드의 꿈속에서 자유를 위해 잔을 들라고 했다. 같은 해 [[anne-bonny|앤]]은 메리도, [[jack-rackham|랙컴]]도, 대치도 모두 죽어 버렸다고 했다.",
        sources: [...at(AC4_P5, [470, 1020]), ...at(AC4_P6, [25, 782]), ...at(AC4_P7, [105, 600]), ...at(AC4_P11, [86, 100]), ...at(AC4_P13, [45, 1518]), ...at(AC4_P14, [60, 1090]), ...at(AC4_P18, [190, 1000]), ...at(AC4_P24, [940, 960], [1652, 1670]), ...at(AC4_P23, [475, 480])]
      },
      {
        id: "benjamin-hornigold", title: "벤 호니골드", category: "인물",
        aliases: ["호니골드"],
        summary: "나소의 해적 선장. 에드워드에게 상선을 노략질하는 법을 가르쳤다.",
        body: "## 개요\n[[nassau|나소]]의 해적 선장으로, 자신을 호니골드 선장이라고 소개했다. [[edward-kenway|에드워드]]와 전쟁이 끝나기 전 함께 사략질을 했다. [[observatory|관측소]] 이야기에는 왕의 재산을 털어 그 백성에게 파는 게 우리가 돈 버는 방법이라며 꿈 깨라고 했다.\n\n## 노략질\n1715년 9월 무렵 에드워드에게 망원경으로 화물을 실은 상선을 찾아 가라앉지 않을 만큼만 공격한 뒤 화물을 빼앗는 법을 가르쳤다. 서인도의 왕이 되겠다는 에드워드에게 왕 같은 게 싫어서 나소로 온 것 아니냐고 했고, 잉글랜드의 [[caroline|그 여자]]는 잊어버리라고 했다.\n\n## 공화국\n나소가 사람들이 편안하고 자유롭게 사는 곳이 될 것이라고 했고, 공화국을 유지하려면 총도 필요하다며 에드워드와 함께 해군을 끌어내 군함을 약탈했다. 관리에게 뇌물을 주면 악명을 잠재울 수 있다고 알려 줬다.\n\n## 사면\n1718년 1월 [[nassau|나소]]에서 영국이 무장하고 돌아올 테니 해적질을 그만두고 몸을 사려야 한다고 했다. 나소에는 병들고 게으르고 멍청한 사람들밖에 안 보인다며 시체는 되살릴 수 없다고 했다. [[edward-thatch|대치]]에게 대포는 쏠 생각도 말라고 했다. 4월 무렵 배가 부서진 채 돌아와, 검은수염이 영국 군함에 먼저 포를 쐈으니 내버려 두라고 했다.\n\n## 사면을 받아들이다\n1718년 7월 [[woodes-rogers|로저스]]가 [[nassau|나소]]에 오자 먼저 나가 맞이했고, 에드워드와 [[jack-rackham|랙컴]]은 그를 겁쟁이라고 했다. 배려를 권리로 오해하지 말라고 하면서도 로저스의 말을 들었고, [[kings-pardon|국왕의 사면]]을 받아들이면 품위를 살릴 수 있다고 했다. 2년 전 정부를 만들 기회를 2년 만에 망쳤다며 같은 실수는 다시 하지 않겠다고 했다.\n\n## 템플 기사단\n1719년 5월 [[kingston|킹스턴]]에서 [[woodes-rogers|로저스]]와 함께 있었고, 자기도 [[laureano-torres|토레스]]에게 피를 줬다고 했다. 토레스에게 가장 유능한 [[josiah-burgess|버제스]]와 [[john-cockram|코크램]]을 [[principe|프린시페 섬]]으로 보내 현자를 데려오게 했다고 보고했다. [[edward-kenway|에드워드]]를 알아보고는 더 좋은 길을 찾았다며, [[templars|템플 기사단]]은 질서와 규율을 아는데 너는 그게 얼마나 중요한지 이해하지 못할 거라고 했다.\n\n## 죽음\n1719년 9월 에드워드를 쫓다가 '악마의 등뼈'라 불리는 바위 지대에서 배를 잃고 뭍으로 달아났다. 에드워드에게 나소를 떠난 뒤 사람을 죽이고 악행을 저지른 것 말고 무엇을 했느냐며, 지금처럼 살다가는 동료를 모두 잃고 교수대에 매달릴 거라고 했다. 에드워드는 그를 죽이고 세상에 독사 한 마리가 줄었다고 했다.\n\n## 기억 속의 호니골드\n1721년 4월 에드워드의 꿈속에서 보상과 약탈과 모험이 있다며 한 판 하겠느냐고 했다.",
        sources: [...at(AC4_P5, [470, 1611]), ...at(AC4_P6, [25, 782]), ...at(AC4_P13, [45, 300], [985, 1010]), ...at(AC4_P16, [190, 830]), ...at(AC4_P20, [290, 690]), ...at(AC4_P21, [1107, 1579]), ...at(AC4_P24, [933, 940]), ...at(AC4_P23, [474, 476])]
      },
      {
        id: "james-kidd", title: "메리 리드", category: "인물",
        aliases: ["제임스 키드"],
        summary: "제임스 키드라는 이름의 남자로 행세한 나소의 해적이자 암살자. 본명은 메리 리드다.",
        body: "## 개요\n[[nassau|나소]]의 해적으로, 제임스 키드라는 이름의 남자로 행세했다. 1717년 무렵 [[edward-kenway|에드워드]]에게 여자라는 것이 드러났고, 본명이 메리 리드라고 밝혔다. 1715년 9월 나소의 선술집에서 에드워드에게 [[adewale|아데웰]]을 소개받았다. 에드워드는 그를 죽은 [[william-kidd|윌리엄 키드]]의 사생아라며 얼굴은 아직 소년인데 아버지보다 열 배는 더 독하다고 했다.\n\n## 관측소\n[[observatory|관측소]]를 엘도라도나 젊음의 샘 같은 전설에 나오는 장소이며, 보물이 숨겨진 신전이나 무덤 같은 곳일 거라고 했다.\n\n## 벡포드의 농장\n근처 섬에 수십 개의 농장을 가진 벡포드라는 부자의 대리인을 에드워드에게 알려 주었고, 에드워드는 그를 따라가 농장의 창고를 약탈했다. 이후 해변의 모닥불 앞에서 거의 500명이 나소 해안의 형제 동맹에 참여하기로 맹세했다고 했다.\n\n## 암살단\n1716년 3월 [[great-inagua|그레이트 이나구아]]에서 [[edward-kenway|에드워드]]에게 [[eagle-vision|감각]]을 일깨워 주었고, 에드워드가 판 지도에 이름이 적힌 네 명의 [[templars|템플 기사단]]이 남은 열쇠를 가지고 있을 것이라고 했다. [[tulum|툴룸]]으로 에드워드를 불러 스승 [[ah-tabai|아흐 타바이]]에게 데려갔다. 자신이 [[assassins|암살단]]이며 신조는 '진실은 없다. 모든 것이 허용된다'라고 했다. 2, 3년 전 스페인 한 마을에서 아흐 타바이를 만났다고 했고, 에드워드에게 서인도의 암살 계약을 맡겼다. 당분간 툴룸이 자기 집이라고 했다.\n\n## 메리 리드\n1717년 무렵 [[kingston|킹스턴]]에서 [[laurens-prins|프린스]]를 1주일이나 미행하며 행동 하나하나를 기록했다. 프린스와 [[laureano-torres|토레스]] 두 표적을 한꺼번에 찾았지만 [[edward-kenway|에드워드]]에게 막혀 둘 다 놓쳤다. 에드워드와 함께 프린스의 농장에 숨어들 때 여자라는 것이 드러났고, 총에 맞은 척하며 경비들 틈으로 들어갔다. [[roberts|현자]]를 찾아냈지만 놓쳤다. 에드워드에게 엄마나 친구들은 자신을 메리 리드라고 부른다고 밝히고, 아무에게도 말하지 말라고 했다.\n\n## 그레이트 이나구아\n1718년 10월 [[great-inagua|그레이트 이나구아]]에서 술에 빠져 지내는 [[edward-kenway|에드워드]]를 찾아가, 이게 에드워드가 실험한 민주주의의 결과냐고, 부자가 되는 것 말고는 관심이 없느냐고 했다. 현실을 알려 주러 왔지만 물에 빠져 죽어 가는 쥐한테는 소용이 없다고 했다.\n\n## 현자를 함께 찾자는 제안\n1719년 5월 [[great-inagua|그레이트 이나구아]]에서 [[edward-kenway|에드워드]]가 [[jack-rackham|랙컴]]에게서 배를 되찾도록 도왔다. 더 좋은 일에 야심을 품으라며 함께 현자를 찾자고 했지만, 에드워드는 괴상한 신비주의는 취향이 아니라며 거절했다. 정직한 사람은 편안한 삶을 살지 못한다고 했다.\n\n## 관측소에 비친 모습\n1719년 9월 [[observatory|관측소]]에서 랙컴의 눈으로 본 [[nassau|나소]]에서 '짐'이라 불리며, [[anne-bonny|앤]]에게 진심으로 원하면 싸우는 법을 가르쳐 주겠다고 했다. 랙컴이 애송이라고 부르자 한 번만 더 그러면 가만두지 않겠다고 했다.\n\n## 재판과 죽음\n1720년 11월 무렵 자메이카 포트 로열에서 [[anne-bonny|앤 보니]]와 함께 해적 행위로 재판을 받아 교수형을 선고받았지만, 아이를 가졌다고 해 형 집행이 미뤄졌다. 감옥에서 아이를 낳은 뒤 병이 들었고, 아기는 군인들이 데려갔다. [[edward-kenway|에드워드]]와 [[ah-tabai|아흐 타바이]]가 구하러 왔지만, 날 내려놓고 자기 때문에 죽지 말라며 언제나 함께 있을 거라는 말을 남기고 에드워드의 품에서 숨을 거두었다. 죽기 전 에드워드에게 올바른 일을 하고 그가 저지른 일을 수습하라고 부탁했다. 아흐 타바이는 그녀가 에드워드를 아주 좋아했고 언젠가 암살단과 함께 싸울 거라는 희망을 품었다고 했다.\n\n## 연도\n재판 장면에는 '포트 로열, 자메이카 1720년 4월'이라는 화면이 나오지만, 위키에 따르면 메리와 [[anne-bonny|앤]]은 1720년 10월에 붙잡혔고 재판은 1720년 11월에 열렸다.",
        sources: [...at(AC4_P5, [470, 1020]), ...at(AC4_P6, [834, 1000]), ...at(AC4_P7, [105, 300]), ...at(AC4_P9, [73, 600], [1112, 1616]), ...at(AC4_P10, [28, 1400]), ...at(AC4_P11, [790, 1400]), ...at(AC4_P12, [99, 637]), ...at(AC4_P18, [26, 90]), ...at(AC4_P20, [21, 95]), ...at(AC4_P22, [805, 860]), ...at(AC4_P24, [28, 822], [1310, 1350]), ...at(AC4_P24, [28, 40])]
      },
      {
        id: "charles-vane", title: "찰스 베인", category: "인물",
        aliases: ["베인"],
        summary: "해적. 에드 대치는 그를 아주 무모한 녀석이라고 했다.",
        body: "## 개요\n1715년 9월 무렵 스페인 범선 엘 아르카 델 마에스트로 호를 작은 배들로 공격했다가 달아났다. [[edward-thatch|에드 대치]]는 그를 아주 무모한 녀석이라며, 친구라고 할 사이는 아니지만 이런 일을 오래 함께 해 와서 존경하지 않을 수 없다고 했다.\n\n## 나소\n1717년 1월 [[jack-rackham|랙컴]]과 함께 [[nassau|나소]]에 와서 새로운 리베탈리아라는 곳이 다른 도시와 똑같이 냄새가 고약하다고 했다. 쿠바 총독이 근처 요새에서 많은 금을 받을 거라는 소식을 전했다.\n\n## 사면\n1718년 1월 [[nassau|나소]]에서 영국의 사면은 나소를 치기 전의 속임수라고 했다.\n\n## 나소 탈출\n1718년 7월 [[kings-pardon|국왕의 사면]]을 두고 항복하느니 교수형이 낫다고 했다. [[edward-kenway|에드워드]]와 함께 화공선을 만들어 봉쇄를 뚫기로 하고, 지금은 선장 노릇을 못 하는 [[jack-rackham|랙컴]]의 배를 쓰자고 했다. 송진을 맡았고, 제독의 명령을 엿들은 뒤 그의 입을 막아야 한다고 했다. 봉쇄를 뚫고 나와서는 사면이나 먹으라며 총독을 조롱했다.\n\n## 대치의 죽음과 랙컴의 반란\n1718년 11월 은퇴하겠다는 [[edward-thatch|대치]]에게 실망해 떠났고, 대치가 죽자 용맹했지만 마음이 약했다고 했다. 자기 아버지는 사략 계약을 맺어 선장이 되겠다고 떠들다 바다에 나가기도 전에 술독에 빠져 죽었다고 했다. [[observatory|관측소]]가 마음에 든다며 [[edward-kenway|에드워드]]와 함께 [[princess|프린세스 호]]를 찾았지만, 합의를 어기고 상선과 노예선을 마구 포격하다 자기 배를 잃었다. 그사이 [[jack-rackham|랙컴]]이 부하들을 차지하고 반란을 일으켜 에드워드와 함께 배에 묶여 떠내려갔다.\n\n## 프로비덴시아 섬\n1719년 2월 무렵 에드워드와 함께 프로비덴시아 섬에 표류했다. 모든 게 에드워드의 망상 때문이라며 미쳐 가다 그를 죽이려 했지만 졌다. [[benjamin-hornigold|호니골드]]가 옳았는지도 모르겠다고 했고, 에드워드는 그를 섬에 남겨 두고 떠났다.\n\n## 감옥\n1720~1721년 무렵 포트 로열의 감옥에 갇혀 '국왕의 건강과 영원한 평화를 위해… 시체들 사이에 쓰러지리라'라는 노래를 부르고 있었다.",
        sources: [...at(AC4_P7, [440, 510]), ...at(AC4_P11, [49, 130]), ...at(AC4_P13, [45, 300]), ...at(AC4_P16, [780, 1790]), ...at(AC4_P17, [17, 294]), ...at(AC4_P18, [180, 1521]), ...at(AC4_P19, [0, 536]), ...at(AC4_P24, [433, 500]), ...at(AC4_P23, [475, 480])]
      },
      {
        id: "nassau", title: "나소", category: "장소",
        aliases: [],
        summary: "바하마의 항구. 해적들이 모여 해적 공화국을 이루고 있다.",
        body: "## 개요\n어쌔신 크리드 IV: 블랙 플래그 영상에는 '나소, 바하마 1715년 9월'이라는 화면이 나온다. 해적들이 모여드는 곳으로, [[edward-kenway|에드워드]]는 문명의 그림자도 없지만 언제나 즐거운 곳이라고 했다. 해변의 선술집에서 [[edward-thatch|에드 대치]], [[benjamin-hornigold|벤 호니골드]], [[james-kidd|제임스 키드]]가 모인다.\n\n## 해적 공화국\n호니골드는 나소가 사상 최초로 사람들이 편안하고 자유롭게 사는 곳이 될 거라고 했고, 대치는 왕과 성직자와 빚 수금업자의 손에 놀아나지 않는 해적 공화국이라고 했다. 1715년 9월 무렵 거의 500명이 나소 해안의 형제 동맹에 참여하기로 맹세했지만, 방어가 미흡해 왕이 공격하면 끝장이라는 걱정이 있었다. 2주일쯤 전 나타난 배 한 척의 사람들과 영국 군인들이 해적들을 괴롭히고 있었다.\n\n## 1717년\n1717년 1월 [[charles-vane|베인]]과 [[jack-rackham|랙컴]]이 찾아왔다. 에드워드는 여기는 누구나 정당한 몫을 받는 곳이라고 했고, [[edward-thatch|대치]]는 다만 남들이 하고 싶은 대로 하는 걸 방해하면 안 된다고 했다.\n\n## 1718년\n1718년 1월 나소에 병이 돌았고, 해적들은 영국의 사면을 두고 다퉜다. [[edward-thatch|대치]]는 나소를 자유인을 위한 자유로운 땅이자 해적들의 공화국이라고 했다.\n\n## 우즈 로저스의 도착\n1718년 7월 [[woodes-rogers|우즈 로저스]] 총독과 [[peter-chamberlaine|챔벌레인]] 제독이 영국 함대를 이끌고 와 항구를 봉쇄하고 [[kings-pardon|국왕의 사면]]을 발표했다. 로저스는 마을 광장이 돼지우리보다 더럽다고 했다. 사면을 받기 전까지 해적들은 나소에 억류되었고, [[edward-kenway|에드워드]]와 [[charles-vane|베인]]은 화공선으로 봉쇄를 뚫고 빠져나갔다.",
        sources: [...at(AC4_P5, [400, 1020]), ...at(AC4_P6, [25, 100]), ...at(AC4_P7, [105, 300]), ...at(AC4_P11, [48, 130]), ...at(AC4_P13, [45, 300]), ...at(AC4_P16, [160, 1790]), ...at(AC4_P17, [17, 294])]
      },
      {
        id: "jackdaw", title: "잭도우 호", category: "물건",
        aliases: ["잭도우"],
        summary: "에드워드 켄웨이의 범선. 보물 함대에서 빼앗았다.",
        body: "## 개요\n[[edward-kenway|에드워드]]가 1715년 7월 허리케인 속 보물 함대에서 [[adewale|아데웰]]과 함께 빼앗은 범선이다. 에드워드는 어릴 때 스완지에서 좋아하던 똑똑한 새의 이름을 따 잭도우라고 불렀고, 아데웰이 갑판수를 맡았다. [[benjamin-hornigold|호니골드]]는 자메이카 배라고 했다.\n\n## 정비\n아데웰은 처음 배를 얻었을 때 화약 심지가 엉망으로 쌓이고 화약통이 붙어 있었으며, 대포는 녹슬고 약실 밧줄은 썩어 있었다며 좋은 장비와 관리가 필요하다고 했다. 에드워드는 항만 관리소에서 배를 손봤다.\n\n## 시민들의 나라\n1717년 1월 [[adewale|아데웰]]은 잭도우 호를 모든 시민의 이름을 알고 모두 함께 일하는 나라라고 했다. [[edward-kenway|에드워드]]는 잭도우 호의 시민들을 위하여라며 요새를 공격했다.\n\n## 나소 탈출\n1718년 7월 [[nassau|나소]]의 봉쇄를 뚫을 때 화공선을 호위했다.\n\n## 대치의 마지막 싸움\n1718년 11월 영국 해군의 기습 때 바다에 빠진 [[edward-kenway|에드워드]]가 헤엄쳐 돌아왔다. 이어 로열 아프리카 사의 노예선을 추격했다.\n\n## 되찾은 배\n1719년 5월 [[edward-kenway|에드워드]]는 [[jack-rackham|랙컴]]에게서 잭도우 호를 되찾았다. 1719년 9월 [[observatory|관측소]]에서 에드워드가 나와 보니 잭도우 호는 떠나 버렸고, [[roberts|로버츠]]는 이것이 민주주의의 아름다움이라고 했다.\n\n## 건재한 배\n1721년 4월 [[adewale|아데웰]]은 에드워드에게 잭도우 호가 아직 건재하다고 알려 주었다.",
        sources: [...at(AC4_P5, [38, 470], [1050, 1611]), ...at(AC4_P11, [211, 270]), ...at(AC4_P17, [100, 294]), ...at(AC4_P18, [715, 1420]), ...at(AC4_P20, [21, 40]), ...at(AC4_P22, [1055, 1065]), ...at(AC4_P24, [1166, 1176])]
      },
      {
        id: "ah-tabai", title: "아흐 타바이", category: "인물",
        aliases: [],
        summary: "툴룸의 암살단을 이끄는 스승. 제임스 키드의 스승이다.",
        body: "## 개요\n[[assassins|암살단]]의 스승으로, [[james-kidd|제임스 키드]]의 스승이다. 1715년 7월 무렵 [[laureano-torres|토레스]]는 [[edward-kenway|에드워드]]에게 마야인들의 스승 아흐 타바이를 없애고 싶다고 했다. 키드는 2, 3년 전 스페인 한 마을에서 그를 만나 지혜로운 그를 신뢰하게 되었다고 했다.\n\n## 툴룸\n1716년 무렵 [[tulum|툴룸]]에서 에드워드를 제압하고, 암살자 [[duncan-walpole|월폴]]의 마지막 배신을 에드워드가 마무리 지었으며 [[havana|하바나]]에서 형제자매를 죽였다고 꾸짖었다. 에드워드가 [[roberts|현자]]의 얼굴을 알아볼 수 있는지 확인하게 했고, 사원의 조각상이 현자와 똑같다는 말에 다른 현자가 나타나 [[observatory|관측소]]를 향한 경쟁이 다시 시작되었다고 했다. 에드워드가 [[templars|템플 기사단]]에 판 지도 때문에 두 제국의 요원들이 본거지를 알게 되었다고 했고, 에드워드의 실수는 사면하지만 다시는 이곳에 오지 말라고 했다.\n\n## 에드워드를 구하다\n1720~1721년 무렵 [[james-kidd|메리]]와 [[anne-bonny|앤]]을 구하러 포트 로열에 와서, 새장에 갇힌 [[edward-kenway|에드워드]]를 풀어 주고 무기를 건넸다. 메리가 죽은 뒤 에드워드에게 아직 자질은 안 되겠지만 어울린다며 행운을 빌었다.\n\n## 툴룸의 방어\n1721년 [[tulum|툴룸]]을 찾아온 에드워드에게 이제 바꿀 때가 되었다고 했고, 메리가 그를 아주 좋아했다고 전했다. 스페인군의 공격을 에드워드와 함께 막아 내고 그를 환영했다.\n\n## 관측소의 봉인\n1721년 5월 [[edward-kenway|에드워드]]에게 암살단이 모든 도시에 정보원과 첩자를 두고 있다고 했다. 1722년 9월 [[crystal-skull|수정 해골]]을 [[observatory|관측소]]의 제자리에 돌려놓고, 다른 현자가 나타날 때까지 이곳을 봉인하며 열쇠를 버렸다. 사라진 [[blood-vial|피의 약병]]들을 템플 기사단보다 먼저 되찾아야 한다고 했다.",
        sources: [...at(AC4_P9, [1112, 1616]), ...at(AC4_P10, [563, 1400]), ...at(AC4_P24, [236, 290], [740, 800], [1255, 1704]), ...at(AC4_P25, [41, 170]), ...at(AC4_P26, [600, 842])]
      },
      {
        id: "laurens-prins", title: "로렌스 프린스", category: "인물",
        aliases: ["프린스"],
        summary: "자메이카에 사는 네덜란드 노예 상인. 암살단의 오랜 표적이다.",
        body: "## 개요\n네덜란드 노예 상인으로, [[james-kidd|제임스 키드]]에 따르면 자메이카에서 왕처럼 살고 있으며 [[assassins|암살단]]의 오랜 표적이다. 1716년 무렵 영국 군인들을 데리고 [[tulum|툴룸]]에 왔다. 군인들은 그가 해밀턴 총독의 마크의 편지를 가져왔으니 정중히 대해야 한다고 했다.\n\n## 현자의 몸값\n1717년 1월 [[laureano-torres|토레스]]는 [[roberts|현자]]를 찾았다고 알려 온 사람이 [[kingston|킹스턴]]에 사는 프린스라고 했다. 프린스는 1715년 11월 토레스에게서 처음 로버츠 이야기를 들었다고 했다. 토레스와 걸으며 기독교인을 노예로 만드는 것은 죄악이니 노예를 개종시키지 않는다고 했고, 헨리 모건이 1671년 파나마를 약탈할 때 함께 있었지만 이후 칼을 거두고 자본과 자원으로 돈을 벌었다고 했다. 미행을 눈치채고 거래를 미뤘다.\n\n## 죽음\n1717년 무렵 자신의 농장 정원에서 [[edward-kenway|에드워드]]에게 암살당했다. 에드워드가 오로지 돈 때문이라고 하자 나도 그랬다고 했다. 현자는 자신이 프린스 밑에서 일한다고 했고, 에드워드는 프린스가 그를 [[templars|템플 기사단]]에 팔아넘기려 했다고 했다.\n\n## 남은 피\n1719년 9월 [[roberts|바톨로뮤 로버츠]]는 템플 기사단이 모아 둔 [[blood-vial|피의 약병]] 가운데 그의 피를 보고 이제 쓸모없다고 했다.",
        sources: [...at(AC4_P10, [1030, 1160]), ...at(AC4_P11, [590, 600], [766, 1400]), ...at(AC4_P12, [99, 637]), ...at(AC4_P21, [1038, 1042])]
      },
      {
        id: "john-abstergo-it", title: "존 (앱스테르고 IT 담당)", category: "인물",
        aliases: ["IT 담당자 존"],
        summary: "앱스테르고 엔터테인먼트의 IT 담당자.",
        body: "## 개요\n[[abstergo|앱스테르고]] 엔터테인먼트의 IT 담당자로, 앱스테르고의 모든 기술 관련 문제를 맡고 있다고 했다. 신입 분석가의 [[animus|애니머스]] 워크스테이션을 수정했다.\n\n## 작은 부탁\n2013년 무렵 휴가 간 동료가 비디오 파일을 주기로 하고 잊어버렸다며, 분석가에게 자신의 1급 보안 인가를 주어 그 동료의 컴퓨터에서 파일을 꺼내 [[rebecca-crane|배달원]]에게 전하게 했다. 그 파일은 [[desmond|데스몬드 마일즈]]의 시신 회수에 관한 피셔의 보고 영상이었다. 존은 유쾌한 내용이 아니니 보지 않는 게 좋다고 했고, 동료 컴퓨터를 해킹하는 건 불법이니 매일 하지는 말라고 했다.\n\n## 주주총회 일정표\n2013년 분석가에게 2급 보안 등급을 주고 카메라 통제 장치를 해킹하게 했다. [[assassins|암살단]]에 [[templars|템플 기사단]]이라니 헛소리라면서도 주주총회 일정이 궁금하다며 [[olivier-garneau|올리비에]]의 사무실에서 일정표를 찾게 했다. 망설이는 분석가에게 해커라고 떠들고 다니겠다고 협박했고, 자신을 추적할 단서는 없지만 분석가의 흔적은 잔뜩 남겨 놨다고 했다. 나중에는 신경질을 부린 것을 사과했다.\n\n## 서버 룸\n2013년 분석가에게 3급 보안 등급을 주고 서버 룸의 해킹 기록을 지우게 했다. 자기는 IT 최고 책임자라 직접 지우면 의심을 받는다고 했다. 서버 룸에서 한 목소리가 분석가에게 말을 걸자, 그녀가 분석가의 머릿속에 살아 있어야 하는데 왜 몸을 차지하지 못했느냐며 분노했다.\n\n## 최후\n2013년 11월 분석가에게 [[juno|주노]]를 봤으며 그녀가 분석가의 몸을 차지하길 바랐다고 했다. 그녀의 종족이 인간을 도구로 만들었고, 자신이 다시 태어난 것도 그녀의 실험 덕분이라고 했다. 분석가에게 주사를 놓았지만, 들이닥친 보안 요원들의 총에 맞아 죽었다. 위키에 따르면 존은 아이타의 현자였으며, 2013년 11월 26일 몬트리올에서 죽었다. [[melanie-lemay|멜라니]]는 모든 증거가 분석가를 가리켰지만 범인은 존이었다고 했다. [[shaun-hastings|션]]과 [[rebecca-crane|레베카]]는 앱스테르고를 해킹하려고 존을 골랐다고 밝혔다.",
        sources: [...at(AC4_P2, [29, 501]), ...at(AC4_P8, [96, 610]), ...at(AC4_P15, [1480, 2045]), ...at(AC4_P23, [100, 310], [587, 618]), ...at(AC4_P27, [24, 358])]
      },
      {
        id: "great-inagua", title: "그레이트 이나구아", category: "장소",
        aliases: [],
        summary: "쥘리앵 뒤 카스가 주둔했던 천연 요새의 섬. 에드워드가 차지했다.",
        body: "## 개요\n어쌔신 크리드 IV: 블랙 플래그 영상에는 '그레이트 이나구아 1716년 3월'이라는 화면이 나온다. [[edward-thatch|에드 대치]]는 [[julien-du-casse|뒤 카스]]라는 프랑스 대위가 주둔하는 천연 요새라고 했다. 1715년 9월 무렵 [[edward-kenway|에드워드]]가 뒤 카스를 죽이고 만을 차지했다.\n\n## 오래된 섬\n에드워드는 여기 함대를 주둔시킬 수도 있고 손보면 고향 같은 느낌이 들 것이라고 했다. 섬에는 마야 유적과 뒤 카스의 저택이 있다.\n\n## 1718년 10월\n[[edward-kenway|에드워드]]가 은신처에서 술에 빠져 지내다 [[james-kidd|키드]]에게 핀잔을 들었다. 화면에 '그레이트 이나구아 1718년 10월'이 나온다.\n\n## 1719년 5월\n화면에 '그레이트 이나구아 1719년 5월'이 나온다. [[edward-kenway|에드워드]]는 [[james-kidd|메리]]와 [[jack-rackham|랙컴]]을 만났다.",
        sources: [...at(AC4_P7, [560, 1151]), ...at(AC4_P9, [73, 830]), ...at(AC4_P18, [26, 90]), ...at(AC4_P20, [21, 95])]
      },
      {
        id: "tulum", title: "툴룸", category: "장소",
        aliases: [],
        summary: "유카탄 반도의 암살단 본거지.",
        body: "## 개요\n유카탄 반도에 있는 [[assassins|암살단]]의 본거지로, [[ah-tabai|아흐 타바이]]와 [[james-kidd|제임스 키드]]가 머무는 곳이다. 고대 사원이 있으며, 그 안에는 [[roberts|현자]]를 닮은 수백 년 된 조각상이 있다. 1716년 무렵 [[edward-kenway|에드워드]]가 [[templars|템플 기사단]]에 판 지도 때문에 영국 군인들과 노예 상인 [[laurens-prins|로렌스 프린스]]가 이곳에 왔다.\n\n## 1721년의 툴룸\n[[edward-kenway|에드워드]]가 암살단을 찾아왔을 때 마을은 스페인군의 공격을 받고 있었다. 에드워드는 [[ah-tabai|아흐 타바이]]와 함께 공격을 막고 지휘관을 죽였다.",
        sources: [...at(AC4_P9, [790, 830], [1112, 1616]), ...at(AC4_P10, [28, 1400]), ...at(AC4_P24, [1255, 1704])]
      },
      {
        id: "william-kidd", title: "윌리엄 키드", category: "인물",
        aliases: ["키드 선장"],
        summary: "보물을 남긴 해적. 제임스 키드의 아버지로 불렸다.",
        body: "## 개요\n해적. 어쌔신 크리드 III 영상에서는 '키드 선장', 어쌔신 크리드 IV: 블랙 플래그 영상에서는 '윌리엄 키드'로 불린다. 두 사람이 같은 인물이라는 것은 어쌔신 크리드 위키에 따른다.\n\n## 블랙 플래그\n1715년 9월 무렵 [[edward-kenway|에드워드]]는 [[james-kidd|제임스 키드]]를 죽은 윌리엄 키드의 사생아라며 아버지보다 열 배는 더 독하다고 했다.\n\n## 키드 선장의 보물\n[[peg-leg|페그 레그]]는 키드 선장을 만난 적이 있다며 그가 근육질이었다고 했고, 키드 선장이 어딘가에 보물을 남기고 그 장소를 네 명의 해적에게 편지로 남겼다고 했다. [[ratonhnhaketon|코너]]가 찾은 유령선 옥타비우스의 헨드릭 반 데 훌은 키드 선장의 갑판수였다. [[robert-faulkner|로버트 폴크너]]는 오크 섬에서 키드가 숨긴 건 도대체 뭘까 하고 물었다. [[shaun-hastings|션]]은 코너가 오크 섬에서 찾은 물건이 아마 최초 문명의 개인 방패로, 금속을 밀어내는 전자기장 때문에 키드가 무적이라고 불렸을 것이라고 했다. 자세한 내용은 [[kidd-letters|키드 선장의 편지]] 참고.",
        sources: [...at(AC3_P14, [590, 640]), ...at(AC3_P33, [31, 117], [130, 760], [755, 990], [993, 1264]), ...at(AC3_P34, [16, 1690]), ...at(AC4_P6, [834, 850])]
      },
      {
        id: "kingston", title: "킹스턴", category: "장소",
        aliases: [],
        summary: "자메이카의 도시. 노예 상인 로렌스 프린스가 살던 곳이다.",
        body: "## 개요\n자메이카의 도시로, 노예 상인 [[laurens-prins|로렌스 프린스]]가 이곳에 살았다. 1717년 1월 [[laureano-torres|토레스]]는 [[roberts|현자]]를 찾았다고 알려 온 사람이 킹스턴에 사는 프린스라고 했다.\n\n## 현자의 거래\n1717년 무렵 [[edward-kenway|에드워드]]는 토레스와 금을 미끼로 이곳에서 프린스를 미행했다. 토레스는 킹스턴에 교회가 많다고 했다. [[james-kidd|키드]]는 목표물을 따라 킹스턴에 왔다고 했고, 에드워드와 함께 프린스의 농장에 숨어들었다. 에드워드는 농장의 정원에서 프린스를 암살했다.\n\n## 프린세스 호\n1718년 노예선 선장은 [[princess|프린세스 호]]가 몇 달에 한 번씩 킹스턴에서 나온다고 했다. [[jack-rackham|랙컴]]은 포로 하나를 킹스턴에 10파운드쯤 받고 팔겠다고 했다.\n\n## 템플 기사단의 만남\n1719년 5월 [[benjamin-hornigold|호니골드]], [[woodes-rogers|로저스]], [[laureano-torres|토레스]]가 이곳에서 만났다.\n\n## 로저스의 연회\n1721년 5월 [[woodes-rogers|로저스]]가 연회를 연 곳이다. [[edward-kenway|에드워드]]는 이탈리아인으로 변장해 연회에 들어가 로저스를 습격했다.",
        sources: [...at(AC4_P11, [590, 600], [766, 1400]), ...at(AC4_P12, [99, 637]), ...at(AC4_P18, [1418, 1470]), ...at(AC4_P20, [180, 690]), ...at(AC4_P25, [170, 718])]
      },
      {
        id: "blood-vial", title: "피의 약병", category: "물건",
        aliases: ["혈액 병"],
        summary: "선구자의 피를 담는 유리 정육면체. 템플 기사단은 현자의 피를 여기에 받았다.",
        body: "## 개요\n앱스테르고의 유물 기록에 '피의 약병'으로 나오는 유물이다. 블랙 플래그 본편에서는 이름 없이 유리병, 유리로 된 정육면체라고만 불리며, 이것이 피의 약병이라는 것은 위키에 따른다.\n\n## 현자의 피\n1715년 7월 무렵 [[laureano-torres|토레스]]는 [[observatory|관측소]]에 들어가려면 [[roberts|현자]]의 피가 필요하다며 그의 피를 유리병에 받았다. 1716년 [[edward-kenway|에드워드]]는 [[tulum|툴룸]]에서 [[templars|템플 기사단]]이 현자의 피를 유리로 된 정육면체에 넣었다고 했고, [[james-kidd|키드]]는 똑같은 것을 꺼내 보였다.\n\n## 앱스테르고의 기록\n템플 기사단이 운영하는 앱스테르고가 만든 기록이라 템플 기사단 쪽 관점에서 쓰였다. 2013년 [[abstergo|앱스테르고]]의 기록에 따르면, 1980년대 후반부터 앱스테르고가 복구에 관심을 가진 뒤 수십 개를 찾았지만 어떻게 쓰는지는 거의 알려지지 않았다. 원래 내용물이 무사히 남은 것은 3개뿐이고, 그중 하나만 선구자 DNA로 확인된 샘플을 담고 있다. 앱스테르고는 이른바 '원형 [[eve|이브]]'라고 부르는 샘플을 찾고 있으며, DNA의 반감기가 500년이라 쓸 만한 샘플이 적어도 250개, 실제로는 500개쯤 필요하다고 적혀 있다.\n\n## 블랙 플래그에서\n1719년 5월 [[woodes-rogers|로저스]]는 모든 템플 기사단이 만일을 위해 피를 줬다고 했다. 1719년 9월 [[roberts|바톨로뮤 로버츠]]는 포르투갈 함대의 주력함에 실린 피가 담긴 수정 유리병을 빼앗았고, 그 안에는 [[laurens-prins|로렌스 프린스]], 우즈 로저스, [[benjamin-hornigold|벤 호니골드]], [[laureano-torres|토레스]]의 피가 있었다. 관측소에서 로버츠는 또 다른 약병에 먼 옛날 사람들의 피가 담겨 있지만 이제는 1레알의 가치도 없다고 했다.\n\n## 하바나와 관측소\n1722년 8월 [[edward-kenway|에드워드]]는 토레스라고 적힌 약병의 피로 그가 보는 것을 보려 했지만, 그 약병에 든 것은 토레스 부관의 피였다. 1722년 9월 관측소에 있던 고대의 피가 담긴 약병들은 사라졌고, [[ah-tabai|아흐 타바이]]는 템플 기사단보다 먼저 되찾아야 한다고 했다.",
        sources: [...at(AC4_P4, [16, 420]), ...at(AC4_P10, [28, 557]), ...at(AC4_P15, [956, 968]), ...at(AC4_P21, [238, 260], [1030, 1050]), ...at(AC4_P22, [730, 760]), ...at(AC4_P25, [1297, 1742]), ...at(AC4_P26, [600, 842])]
      },
      {
        id: "jack-rackham", title: "잭 랙컴", category: "인물",
        aliases: ["랙컴", "칼리코 잭"],
        summary: "나소의 해적. 찰스 베인과 함께 다녔다.",
        body: "## 개요\n[[nassau|나소]]의 해적이다. 처음에는 '랙컴', '랙컴 씨'라고만 불리다가, 플레이18에서 베인이 '잭', '잭 랙컴'이라고 부른다.\n\n## 나소\n1717년 1월 [[charles-vane|찰스 베인]]과 함께 나소의 선술집에 와서, 나소는 누구나 하고 싶은 대로 하는 곳이라고 들었다고 했다.\n\n## 국왕의 사면\n1718년 7월 [[anne-bonny|앤]]과 농을 주고받다가 영국 배들이 들어오자 조지 왕이 자기들 장난에 싫증이 난 모양이라고 했고, [[woodes-rogers|로저스]]가 [[kings-pardon|국왕의 사면]] 때문에 왔다고 짐작했다. 먼저 나가 로저스를 맞이한 [[benjamin-hornigold|호니골드]]를 겁쟁이라고 욕했다. [[edward-kenway|에드워드]]와 베인은 나소를 빠져나가려고 지금은 선장 노릇을 못 하는 랙컴의 배를 화공선으로 쓰기로 했다.\n\n## 화공선\n화공선 준비가 끝나갈 무렵 화약 위에서 담배를 피우다 베인에게 얻어맞았다. 이 해적이 랙컴이라는 것은 위키에 따른다.\n\n## 반란\n1718년 11월 무렵 [[charles-vane|베인]]과 [[edward-kenway|에드워드]]가 노예선과 싸우는 동안 부하들과 회의를 했다며, 무모한 놈들보다 자기가 선장을 하는 게 낫다는 결론이 나왔다고 했다. 베인을 배신하고 두 사람을 배에 묶어 떠내려 보냈다. 이때 베인은 그를 '잭'이라고 불렀고, 떠내려가면서는 '잭 랙컴'이라고 이름을 부르며 배를 갈라 주겠다고 했다.\n\n## 사면\n1719년 5월 무렵 [[edward-kenway|에드워드]]의 배를 타고 두 달도 못 버티고 [[nassau|나소]]로 돌아가 사면을 받았다고 [[james-kidd|메리]]가 말했다. 그는 [[woodes-rogers|로저스]]가 자기가 저지른 짓을 다 알고 있었다고 했고, 에드워드는 배를 되찾았다.\n\n## 관측소에 비친 모습\n1719년 9월 [[roberts|바톨로뮤 로버츠]]는 [[observatory|관측소]]에 그의 피를 넣고 '칼리코 잭 랙컴'이라고 불렀다. 그의 눈으로 본 나소에서 [[anne-bonny|앤]]이 '짐'에게 싸우는 법을 가르쳐 달라고 하자, 내 여자한테 무슨 수작이냐며 화를 냈다.\n\n## 랙컴의 최후\n1721년 [[anne-bonny|앤]]은 국왕의 해군에 맞선 날 잭과 그 동료들이 술에 떡이 되지만 않았어도 이겼을 거라고 했고, 메리도, 랙컴도, 대치도 모두 죽어 버렸다고 했다. [[abstergo|앱스테르고]]의 내부용 예고편에는 '칼리코 잭'으로 소개되었다.",
        sources: [...at(AC4_P11, [48, 634]), ...at(AC4_P16, [85, 874], [874, 1297]), ...at(AC4_P17, [74, 100]), ...at(AC4_P18, [1430, 1521]), ...at(AC4_P20, [21, 95]), ...at(AC4_P22, [805, 860]), ...at(AC4_P24, [1641, 1670]), ...at(AC4_P23, [475, 476])]
      },
      {
        id: "peter-chamberlaine", title: "챔벌레인", category: "인물",
        aliases: ["챔벌레인 제독"],
        summary: "1718년 우즈 로저스와 함께 나소에 온 영국 해군 제독.",
        body: "## 개요\n1718년 7월 [[woodes-rogers|우즈 로저스]] 총독과 함께 영국 함대를 이끌고 [[nassau|나소]]에 온 제독이다. 영상에서는 '챔벌레인 제독'이라고만 불리며, 이름이 피터라는 것은 위키에 따른다.\n\n## 나소의 협상\n해적들은 폐하의 위엄에 그림자를 드리우는 신세계의 암과 같다며 폐하께서 뿌리 뽑고 싶어 하신다고 했다. 천천히 설득하겠다는 로저스와 달리 무기를 몰수하고 영국 국기를 달지 않은 배는 모조리 바다에 처박아야 한다고 맞섰다가, 총독은 자신이라는 로저스에게 입을 다물라는 말을 들었다. 요새에서 [[kings-pardon|국왕의 사면]]이 발표된 뒤에는 받아들이지 않으면 마을을 초토화하고 목을 자르겠다고 해적들을 위협했다.\n\n## 죽음\n반란을 우려해 총독의 뜻을 거스르고 그날 밤 북쪽 항구에 정박한 해적선을 모조리 침몰시키라고 명령했다. 군인들은 제독이 로저스를 이교도라고 욕한다고 수군댔다. 제독의 배에서 출항을 준비하던 중 [[edward-kenway|에드워드]]에게 암살당했다. 총독은 사면을 약속했다는 에드워드에게 해적들은 정직한 사람들의 몫을 갉아먹는 기생충이라고 했고, 이교도 같은 로저스 총독만 아니었으면 모두 돛대에 목매달았을 거라는 말을 남겼다.",
        sources: [...at(AC4_P16, [225, 800], [1306, 1790]), ...at(AC4_P17, [72, 75])]
      },
      {
        id: "kings-pardon", title: "국왕의 사면", category: "사건",
        aliases: ["왕의 사면"],
        summary: "1718년 영국 국왕이 바하마의 해적들에게 내린 사면.",
        body: "## 개요\n항복하는 해적의 죄를 용서해 주겠다는 영국 국왕의 사면이다. [[woodes-rogers|우즈 로저스]]가 [[nassau|나소]]에 와서 발표했다.\n\n## 소문\n1718년 1월 나소의 해적들은 영국의 사면을 두고 다투었다. [[charles-vane|베인]]은 나소를 치기 전의 속임수라고 했고, [[edward-thatch|대치]]는 버뮤다에서 온 선장에게 항복하는 해적은 사면해 준다는 말을 들었다고 했다. [[benjamin-hornigold|호니골드]]는 몸을 사리자고 했지만 대치는 사면을 받으려면 꺼지라고 했다.\n\n## 로저스의 포고\n1718년 7월 영국 함대를 이끌고 나소에 온 로저스는 요새에서 국왕의 포고를 읽었다. 1718년 9월 5일까지 대영제국이나 아일랜드의 장관, 해외의 총독이나 부총독에게 항복하는 해적은 1월 5일 이전에 저지른 해적 행위를 사면받는다. 모든 해군 장교와 총독, 요새와 해외 농장의 사령관들에게는 항복을 거부하거나 무시하는 해적을 잡아 없애라고 명했다. 로저스는 그때까지 해적들이 모두 나소에 억류될 것이며, 이 사면이 공개재판을 받지 않는 가장 확실한 방법이라고 했다.\n\n## 해적들의 선택\n호니골드는 사면을 받아들이면 품위를 살릴 수 있다고 했지만, 베인은 항복하느니 교수형이 낫다고 했다. 그날 밤 [[edward-kenway|에드워드]]는 사면을 약속했는데 남자의 약속은 아무것도 아니냐며 해적선을 침몰시키려던 [[peter-chamberlaine|챔벌레인]] 제독을 암살했고, 화공선으로 봉쇄를 뚫고 나온 베인은 사면이나 먹으라며 총독을 조롱했다.",
        sources: [...at(AC4_P13, [45, 300]), ...at(AC4_P16, [180, 820], [1700, 1760]), ...at(AC4_P17, [260, 275])]
      },
      {
        id: "george-i", title: "조지 1세", category: "인물",
        aliases: [],
        summary: "블랙 플래그 시대의 영국 국왕.",
        body: "## 개요\n블랙 플래그 시대의 영국 국왕이다. 영상에서는 '조지 왕', '국왕', '왕'이라고만 불리며, 조지 1세라는 것은 위키에 따른다. 어쌔신 크리드 III의 조지 왕(조지 3세)과는 다른 사람이다.\n\n## 국왕의 사면\n1718년 7월 [[woodes-rogers|우즈 로저스]]가 [[kings-pardon|국왕의 사면]]을 들고 [[nassau|나소]]에 오자, [[jack-rackham|랙컴]]은 조지 왕이 자기들 장난에 싫증이 난 모양이라고 했다. [[edward-kenway|에드워드]]는 [[peter-chamberlaine|챔벌레인]] 제독의 말을 두고 그건 조지 왕에게 어울리는 말이라고 했다.\n\n## 템플 기사단과 관측소\n1719년 5월 로저스는 [[observatory|관측소]]를 쓰려면 그 사람의 피가 필요하다며, 조지 왕을 몰래 살펴보려면 조지 왕의 피가 필요하다는 것이라고 설명했다. 1719년 9월 포르투갈 군인들은 조지 왕이 나소의 해적들을 소탕하라고 사람을 보냈는데 성과가 대단했다고 수군댔다. 같은 달 관측소에 비친 모습에서 로저스와 [[laureano-torres|토레스]]는 하원에 스튜어트 왕가 지지자에 반대하여 국왕에 대한 충성 서약을 하자고 제안하며, 그 의식에서 피를 받아 내자고 의논했다. [[roberts|바톨로뮤 로버츠]]는 에드워드의 목에 왕이 건 포상금이 어마어마하다고 했다.\n\n## 로저스의 해임\n1721년 5월 [[kingston|킹스턴]]의 정보원은 조지 왕이 로저스를 [[london|런던]]으로 불러들인다는 소문을 전했다. 로저스는 국왕이 자신을 해임했다고 했다.",
        sources: [...at(AC4_P16, [180, 300], [1700, 1760]), ...at(AC4_P20, [310, 330]), ...at(AC4_P21, [760, 770]), ...at(AC4_P22, [880, 925], [1070, 1080]), ...at(AC4_P25, [170, 718])]
      },
      {
        id: "josiah-burgess", title: "조시아 버제스", category: "인물",
        aliases: ["버제스"],
        summary: "벤 호니골드의 부하였다가 템플 기사단에 들어간 사략꾼.",
        body: "## 개요\n[[benjamin-hornigold|벤 호니골드]]의 부하였던 해적이다. 영상에서는 '버제스'라고만 불리며, 이름이 조시아라는 것은 위키에 따른다. [[john-cockram|코크램]]과 늘 함께 다녔다.\n\n## 나소\n1718년 7월 [[woodes-rogers|우즈 로저스]]가 [[nassau|나소]]에 오자 호니골드가 그를 불러 모았다.\n\n## 템플 기사단의 사략꾼\n1719년 5월 호니골드는 [[laureano-torres|토레스]]에게 가장 유능한 두 사람인 버제스와 코크램을 [[principe|프린시페 섬]]으로 보내 현자를 데려오게 했다고 보고했다. 빠른 배와 굳건한 심장을 지닌 사략꾼이라고 했다.\n\n## 죽음\n1719년 6월 무렵 [[roberts|바톨로뮤 로버츠]]는 [[templars|템플 기사단]]과 버제스, 코크램이 포르투갈군의 매복을 꾸며 자기 선장 호웰을 죽게 했고, 이들이 [[havana|하바나]]에서 자기를 데려간 자들이라고 했다. [[edward-kenway|에드워드]]가 둘을 암살하자, 버제스는 자기들을 받아 준 것은 왕도 나라도 아닌 템플 기사단이었다며 템플 기사단은 우리의 가족인데 네 가족은 어디 있느냐고 했다.",
        sources: [...at(AC4_P16, [180, 300]), ...at(AC4_P20, [620, 640], [956, 1245])]
      },
      {
        id: "john-cockram", title: "존 코크램", category: "인물",
        aliases: ["코크램"],
        summary: "벤 호니골드의 부하였다가 템플 기사단에 들어간 사략꾼.",
        body: "## 개요\n[[benjamin-hornigold|벤 호니골드]]의 부하였던 해적이다. 영상에서는 '코크램'이라고만 불리며, 이름이 존이라는 것은 위키에 따른다. [[josiah-burgess|버제스]]와 늘 함께 다녔다.\n\n## 나소\n1718년 7월 [[woodes-rogers|우즈 로저스]]가 [[nassau|나소]]에 오자 호니골드가 그를 불러 모았다.\n\n## 템플 기사단의 사략꾼\n1719년 5월 호니골드는 [[laureano-torres|토레스]]에게 가장 유능한 두 사람인 버제스와 코크램을 [[principe|프린시페 섬]]으로 보내 현자를 데려오게 했다고 보고했다.\n\n## 죽음\n1719년 6월 무렵 [[roberts|바톨로뮤 로버츠]]를 붙잡았다가, 로버츠가 탈출한 사실을 알고 있다는 이유로 [[edward-kenway|에드워드]]에게 암살당했다. 죽어 가며 우리를 습격하다니 진짜 암살자였다고, 자만심만 가득한 멍청이라던 호니골드의 말이 맞았다고 했다.",
        sources: [...at(AC4_P16, [180, 300]), ...at(AC4_P20, [620, 640], [956, 1245])]
      },
      {
        id: "anne-bonny", title: "앤 보니", category: "인물",
        aliases: [],
        summary: "나소의 선술집에서 럼을 따르던 여자.",
        body: "## 개요\n[[nassau|나소]]의 선술집에서 럼을 따르던 여자다. 영상에서는 '앤'이라고만 불리며, 성이 보니라는 것은 위키에 따른다.\n\n## 나소의 선술집\n1718년 1월 [[edward-kenway|에드워드]]에게 럼을 따랐다. 1718년 7월에는 집에 보낼 편지를 쓰는 에드워드에게 좀 더 부드럽게 써 보라고 했고, [[jack-rackham|랙컴]]과 농을 주고받았다.\n\n## 관측소에 비친 모습\n1719년 9월 [[observatory|관측소]]에서 랙컴의 눈으로 본 나소에서, 한 여자가 '짐'([[james-kidd|메리 리드]])에게 자기는 배를 모는 법을 모른다며 싸우는 법도 가르쳐 달라고 했다. 랙컴은 내 여자한테 무슨 수작이냐며 화를 냈다. 이 여자가 앤이라는 것은 위키에 따른다.\n\n## 재판\n1720년 11월 무렵 포트 로열에서 [[james-kidd|메리 리드]]와 함께 해적 행위로 재판을 받았다. 교수형이 선고되자 아이를 가졌다고 외쳐 형 집행을 미뤘고, 애를 낳자마자 또 임신하면 된다고 받아쳤다.\n\n## 메리의 죽음과 툴룸\n감옥에서 아이를 낳고 앓는 메리를 도와 달라고 외쳤다. [[edward-kenway|에드워드]]와 [[ah-tabai|아흐 타바이]]가 구하러 왔지만 메리는 숨을 거두었다. 1721년 [[tulum|툴룸]]의 [[assassins|암살단]]에 머물며 아이를 잃었고, 하느님이 아직 엄마 자격이 없다고 알려 준 것 같다고 했다. 메리와 함께 국왕의 해군에 맞섰다는 무용담은 모두 사실이며, 잭과 그 동료들이 술에 떡이 되지만 않았어도 이겼을 거라고 했다. 메리도, 랙컴도, 대치도 모두 죽어 버렸다며 쓸쓸해했다.\n\n## 메리의 이야기\n1721년 5월 메리의 아이 아버지는 함께 싸우다 죽은 젊은 남자였다고 했다. 1722년 9월 스페인 함대가 롱 베이를 막자 물통에 빗대어 상황을 이야기했다.",
        sources: [...at(AC4_P13, [45, 120]), ...at(AC4_P16, [35, 120]), ...at(AC4_P22, [805, 850]), ...at(AC4_P24, [28, 160], [490, 822], [1580, 1704]), ...at(AC4_P25, [100, 170]), ...at(AC4_P26, [20, 300])]
      },
      {
        id: "princess", title: "프린세스 호", category: "물건",
        aliases: [],
        summary: "현자 바톨로뮤 로버츠가 타고 있던 노예선.",
        body: "## 개요\n로열 아프리카 사의 노예선이다. 현자 [[roberts|바톨로뮤 로버츠]]가 이 배에서 일했다.\n\n## 현자를 찾아서\n1718년 11월 [[edward-thatch|대치]]는 한 달 전에 들은 이야기라며 로버츠라는 남자가 프린세스 호에서 일한다고 [[edward-kenway|에드워드]]에게 알려 주었다. 에드워드는 [[charles-vane|베인]]과 함께 로열 아프리카 사의 노예선을 붙잡아, 프린세스 호가 몇 달에 한 번씩 [[kingston|킹스턴]]에서 나온다는 것을 알아냈다. 1719년 5월 킹스턴의 노예상은 프린세스 호를 두 달 넘게 못 봤으니 곧 올 거라고 했다.\n\n## 로버츠의 배\n1719년 9월 로버츠는 다음 계획에 에드워드의 배와 자기 배 중 어느 것을 쓸지 물었다. 이때 로버츠의 배가 프린세스 호라는 것은 위키에 따른다.",
        sources: [...at(AC4_P18, [250, 290], [1000, 1420]), ...at(AC4_P20, [50, 70], [190, 230]), ...at(AC4_P21, [185, 195])]
      },
      {
        id: "el-tiburon", title: "엘 티뷰론", category: "인물",
        aliases: ["티뷰론"],
        summary: "토레스를 곁에서 지키는 거구의 남자.",
        body: "## 개요\n[[laureano-torres|토레스]] 총독을 따르는 거구의 남자다.\n\n## 하바나의 감옥\n1715년 7월 [[havana|하바나]]에서 현자를 만나러 간 [[edward-kenway|에드워드]]를 붙잡았다. 영상에서는 이름 없이 거구의 남자로 나온다.\n\n## 포트 로열의 재판\n위키에 따르면 1720년 11월 포트 로열의 재판에 [[woodes-rogers|로저스]], 토레스와 함께 있었다.\n\n## 최후\n1722년 8월 하바나의 경비병들은 엘 티뷰론이 요새에 있다고 하고, 그가 마커스라는 선원을 죽인 이야기를 나누었다. 산 살바도르 데 라 푼타 요새에서 에드워드와 싸워 쓰러졌다.",
        sources: [...at(AC4_P4, [560, 817]), ...at(AC4_P25, [1297, 1742])]
      },
      {
        id: "principe", title: "프린시페 섬", category: "장소",
        aliases: ["프린시페"],
        summary: "아프리카 해안의 작은 섬. 현자 로버츠가 머물던 곳이다.",
        body: "## 개요\n아프리카 해안의 작은 섬이다.\n\n## 현자를 찾아서\n1719년 [[benjamin-hornigold|호니골드]]는 프린시페라는 작은 섬으로 [[josiah-burgess|버제스]]와 [[john-cockram|코크램]]을 보냈다고 했다. 1719년 6월 [[edward-kenway|에드워드]]는 이 섬에서 [[roberts|로버츠]]를 만났고, 버제스와 코크램을 죽였다.\n\n## 로버츠의 최후\n1721년 5월 [[woodes-rogers|로저스]]는 로버츠가 프린시페 섬에 있다고 털어놓았다. 1722년 2월 에드워드는 이곳에서 로버츠의 로열 포춘 호를 쫓아 배에 올랐고, 로버츠는 숨을 거두었다.",
        sources: [...at(AC4_P20, [0, 1351]), ...at(AC4_P25, [600, 1297])]
      },
      {
        id: "crystal-skull", title: "수정 해골", category: "물건",
        aliases: [],
        summary: "수정으로 된 해골 모양의 유물. 관측소를 움직이는 데 쓰인다.",
        body: "## 개요\n수정으로 된 해골 모양의 유물이다. 2013년 [[abstergo|앱스테르고]]의 유물 기록에 이름이 나온다.\n\n## 꿈속의 해골\n1721년 4월 [[roberts|로버츠]]는 술에 취한 [[edward-kenway|에드워드]]의 꿈속에 나타나 해골 모양의 물건을 내밀었다. 이 물건이 수정 해골이라는 것은 위키에 따른다.\n\n## 로버츠의 최후\n1722년 2월 로버츠는 죽어 가며 수정 해골을 에드워드에게 넘겨주었다.\n\n## 관측소의 봉인\n1722년 9월 [[ah-tabai|아흐 타바이]]는 수정 해골을 [[observatory|관측소]]의 제자리에 돌려놓고, 다른 현자가 나타날 때까지 관측소를 봉인했다.",
        sources: [...at(AC4_P24, [855, 870]), ...at(AC4_P25, [1200, 1297]), ...at(AC4_P26, [700, 842])]
      },
      {
        id: "laetitia-england", title: "레티샤 잉글랜드", category: "인물",
        aliases: ["레티샤"],
        summary: "앱스테르고 엔터테인먼트의 올리비에와 멜라니가 보고하는 사람.",
        body: "## 개요\n[[abstergo|앱스테르고]] 엔터테인먼트의 [[olivier-garneau|올리비에]]와 [[melanie-lemay|멜라니]]가 통화로 보고하는 사람이다. 영상에는 '레티샤'라는 이름만 나오고, 성이 잉글랜드라는 것은 위키에 따른다.\n\n## 올리비에와의 통화\n2013년 올리비에는 레티샤와 통화하며, 구체적으로 폐기하라는 명령이 없는 이상 주력 프로젝트를 위험에 빠뜨릴 수 없다고 했다. 이후에도 올리비에와 켄웨이 프로젝트를 두고 통화했다.\n\n## 존의 죽음 뒤\n2013년 11월 [[john-abstergo-it|존]]이 죽은 뒤, 멜라니는 레티샤에게 그가 가슴에 여러 발을 맞고 죽었으며 데이터는 충분하니 결과를 최대한 빨리 보내겠다고 했다.",
        sources: [...at(AC4_P8, [28, 610]), ...at(AC4_P15, [120, 340]), ...at(AC4_P28, [145, 186])]
      },
    ]
  };
})();
