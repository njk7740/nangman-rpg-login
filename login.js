// Hands a sign-in result to the game that asked for it. Nothing is stored or sent anywhere else.
// The state was made by the game server: "m.<random>" returns to the phone app,
// "w<port>.<random>" to the Windows game listening on this machine.
(function () {
  'use strict';
  var say = document.getElementById('say'), back = document.getElementById('back'), hint = document.getElementById('hint');
  var given = new URLSearchParams(location.search), tail = new URLSearchParams(location.hash.slice(1));
  function read(name) { return given.get(name) || tail.get(name) || ''; }
  var state = read('state'), code = read('code'), error = read('error');
  // The code should not stay in the address bar or the history.
  history.replaceState(null, '', location.pathname);

  var shape = /^(?:m|w(\d{4,5}))\.[A-Za-z0-9_-]{32,64}$/.exec(state);
  var port = shape && shape[1] ? Number(shape[1]) : 0;
  if (!shape || (shape[1] && (port < 1024 || port > 65535)) || (!code && !error) || code.length > 2048) {
    say.textContent = '로그인 정보가 없습니다. 게임에서 로그인을 다시 시작해 주세요.';
    return;
  }
  var out = new URLSearchParams();
  out.set('state', state);
  if (code) out.set('code', code);
  else out.set('error', error === 'access_denied' || error === 'user_cancelled_authorize' ? 'cancelled' : 'failed');
  var target = (port ? 'http://127.0.0.1:' + port + '/login?' : 'nangmanrpg://login?') + out.toString();

  if (!code) say.textContent = '로그인이 취소되었습니다. 게임으로 돌아가 주세요.';
  back.href = target;
  back.hidden = false;
  hint.hidden = false;
  location.href = target;
})();
