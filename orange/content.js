/* ORANGE 운영 콘텐츠·설정 파일 (이 파일만 고치면 됩니다. index.html 은 고치지 않아도 됩니다)
   1) 서버 주소, 2) 파일이 들어가는 폴더, 3) 문장, 4) BOOK 1·BOOK 2 놀이 목록을 한곳에서 관리합니다.
   실제 파일을 넣을 때: 이 표의 파일 이름과 똑같은 이름으로 img, video, audio 폴더에 넣으면 끝입니다.
   놀이별 문장은 아래 표의 sid(문장 번호)로 바꿉니다.
   문장 번호와 문장 원문은 서버 Code.gs 의 SENTENCES, SENTENCES_B2 와 똑같아야 저장됩니다. (tools/check_content.py 로 대조) */

const CONFIG = {
  ENDPOINT: "https://script.google.com/macros/s/AKfycbzdk6kHDaV95awT3FL5Jyai9phoTTxAONc4tdQxkovxIg8QFXgr4FkGOFp2ug9Ham3L/exec",                    // ORANGE 전용 Apps Script 웹앱 주소(/exec 로 끝남). 비어 있으면 웹이 "저장 서버가 연결되지 않았어요"라고 알리고 이용을 막는다. RED 서버 주소를 넣지 마세요.
  CONSENT_VERSION: "bbo-v1",       // 서버 Code.gs 의 CONSENT_VERSION 과 같아야 한다. 동의 문구를 바꾸면 함께 올린다.
  CONTACT: "ajh7973@naver.com",
  MAX_REC_MS: 10000,
  UPLOAD_TIMEOUT_MS: 30000,
  IMAGE_AUDIO_DELAY_MS: 600,       // (그림 방식을 쓸 때만) 그림이 보인 뒤 대표 음성이 자동으로 나오기까지의 간격
  AUDIO_PRAISE: "",                // 칭찬 음성이 준비되면 "audio/praise.mp3" 처럼 적는다. 비어 있으면 소리 없이 화면만 바뀐다.
  STORAGE_PREFIX: "bbo_"           // 이 기기(브라우저)에 저장하는 값의 이름표. RED 웹과 섞이지 않게 다르게 둔다.
};

/* 파일이 들어가는 폴더 (웹 폴더 기준). 폴더를 옮길 때만 바꾼다. */
const PATHS = { image: "img/", video: "video/", audio: "audio/", icon: "img/icons/" };

/* ───── BOOK 1: 움직이는 영상 (영어 음성은 영상 안에 들어 있음. 영상이 끝나도 같은 음성을 다시 틀지 않는다. P5, P10 컬러링 제외) ─────
   id: 서버에 기록되는 PLAY 번호표(바꾸지 않는다)  no: 화면에 보이는 PLAY 번호  label: 번호 대신 카드에 보이는 이름(HELLO, BYE-BYE)
   name: 놀이 제목  icon: 그림이 없을 때 쓰는 이모지  sid: 문장 번호  vid: 영상 파일(video 폴더)
   aud: 비워 두면 "영상 다시 보기" 버튼. ico: 카드 아이콘 파일(img/icons 폴더, 선택)
   (플레이북 그림 + 대표 음성 방식도 코드에는 남아 있다: vid 대신 img 와 aud 를 적으면 그 방식으로 동작한다.) */
const SENTENCES = {
  o01: "It's an orange.", o02: "I want an orange.", o03: "It's a carrot.", o04: "I like a carrot.",
  o05: "It's a carrot. I like a carrot.",   /* P9 영상은 두 문장이 이어진다 */
  o06: "Hello!", o07: "Bye-bye!"           /* 영상 속 인사말과 같아야 한다 */
};
const PLAYS = [
  {id:"b1hello",  label:"HELLO", no:"", name:"인사하기", icon:"👋", sid:"o06", vid:"b1_hello.mp4", aud:"", ico:"", refInVideo:true},
  {id:"play01", no:1, name:"오렌지 놀이", icon:"🍊", sid:"o01", vid:"b1_p01.mp4", aud:"", ico:"", refInVideo:true},
  {id:"play02", no:2, name:"오렌지 놀이", icon:"🍊", sid:"o01", vid:"b1_p02.mp4", aud:"", ico:"", refInVideo:true},
  {id:"play03", no:3, name:"오렌지 놀이", icon:"🍊", sid:"o02", vid:"b1_p03.mp4", aud:"", ico:"", refInVideo:true},
  {id:"play04", no:4, name:"오렌지 놀이", icon:"🍊", sid:"o02", vid:"b1_p04.mp4", aud:"", ico:"", refInVideo:true},
  {id:"play06", no:6, name:"당근 놀이", icon:"🥕", sid:"o03", vid:"b1_p06.mp4", aud:"", ico:"", refInVideo:true},
  {id:"play07", no:7, name:"당근 놀이", icon:"🥕", sid:"o03", vid:"b1_p07.mp4", aud:"", ico:"", refInVideo:true},
  {id:"play08", no:8, name:"당근 놀이", icon:"🥕", sid:"o04", vid:"b1_p08.mp4", aud:"", ico:"", refInVideo:true},
  {id:"play09", no:9, name:"당근 놀이", icon:"🥕", sid:"o05", vid:"b1_p09.mp4", aud:"", ico:"", refInVideo:true},
  {id:"b1bye",    label:"BYE-BYE", no:"", name:"작별 인사", icon:"🌈", sid:"o07", vid:"b1_bye.mp4", aud:"", ico:"", refInVideo:true}
];

/* ───── BOOK 2: 움직이는 영상 (영어 음성은 영상 안에 들어 있음. 영상이 끝나도 같은 음성을 다시 틀지 않는다) ─────
   vid: 영상 파일(video 폴더)   aud: 비워 두면 "영상 다시 보기" 버튼, 파일을 적으면 "다시 듣기" 버튼이 생긴다(영상 안 음성과 같은 녹음일 때만)
   label: 번호 대신 카드에 보이는 이름(HELLO, BYE-BYE). HELLO 는 맨 앞, BYE-BYE 는 맨 뒤. 순서를 강제하지 않는다. */
const SENTENCES_B2 = {
  b2o01: "It's an orange.", b2o02: "I want an orange.", b2o03: "I see an orange.", b2o04: "I like a rabbit.",
  b2o05: "Hello!", b2o06: "Bye-bye!"      /* 영상 속 인사말과 같아야 한다 */
};
const PLAYS_B2 = [
  {id:"b2hello",  label:"HELLO", no:"", name:"인사하기", icon:"👋", sid:"b2o05", vid:"b2_hello.mp4", aud:"", ico:"", refInVideo:true},
  {id:"b2play01", no:1, name:"오렌지 놀이", icon:"🍊", sid:"b2o01", vid:"b2_p01.mp4", aud:"", ico:"", refInVideo:true},
  {id:"b2play02", no:2, name:"오렌지 놀이", icon:"🍊", sid:"b2o01", vid:"b2_p02.mp4", aud:"", ico:"", refInVideo:true},
  {id:"b2play03", no:3, name:"오렌지 놀이", icon:"🍊", sid:"b2o02", vid:"b2_p03.mp4", aud:"", ico:"", refInVideo:true},
  {id:"b2play04", no:4, name:"오렌지 놀이", icon:"🍊", sid:"b2o02", vid:"b2_p04.mp4", aud:"", ico:"", refInVideo:true},
  {id:"b2play06", no:6, name:"오렌지 놀이", icon:"🍊", sid:"b2o03", vid:"b2_p06.mp4", aud:"", ico:"", refInVideo:true},
  {id:"b2play07", no:7, name:"오렌지 놀이", icon:"🍊", sid:"b2o03", vid:"b2_p07.mp4", aud:"", ico:"", refInVideo:true},
  {id:"b2play08", no:8, name:"토끼 놀이", icon:"🐰", sid:"b2o04", vid:"b2_p08.mp4", aud:"", ico:"", refInVideo:true},
  {id:"b2play09", no:9, name:"토끼 놀이", icon:"🐰", sid:"b2o04", vid:"b2_p09.mp4", aud:"", ico:"", refInVideo:true},
  {id:"b2bye",    label:"BYE-BYE", no:"", name:"작별 인사", icon:"🌈", sid:"b2o06", vid:"b2_bye.mp4", aud:"", ico:"", refInVideo:true}
];

/* ───── 아래는 건드리지 않는다: 위 표의 파일 이름에 폴더를 붙여 전체 경로를 만든다 ───── */
(function(){
  const j=(d,f)=>f? d+f : "";
  PLAYS.forEach(p=>{ p.image=j(PATHS.image,p.img); p.video=j(PATHS.video,p.vid); p.audio=j(PATHS.audio,p.aud); p.iconSrc=j(PATHS.icon,p.ico); });
  PLAYS_B2.forEach(p=>{ p.image=j(PATHS.image,p.img); p.video=j(PATHS.video,p.vid); p.audio=j(PATHS.audio,p.aud); p.iconSrc=j(PATHS.icon,p.ico); });
})();
