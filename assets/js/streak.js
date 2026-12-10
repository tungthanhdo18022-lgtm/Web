/*
 * Practice time + streak. Global: Streak
 * Time comes straight from attempts (in progress and finished) — no separate
 * storage. A day counts once it reaches APP_CONFIG.streakDaySeconds (30 min).
 */
(function (global) {
  'use strict';
  var U = global.U;

  var Streak = {
    STREAK_DAY_SECONDS: ((global.APP_CONFIG || {}).streakDaySeconds) || 1800,
    dayKey: U.dayKey,

    secondsByDay: function () {
      var per = {};
      function add(spent) {
        Object.keys(spent || {}).forEach(function (d) { per[d] = (per[d] || 0) + (spent[d] || 0); });
      }
      global.Store.attempts().forEach(function (a) { add(a.spent); });
      global.Store.results().forEach(function (r) { add(r.spent); });
      return per;
    },

    info: function () {
      var per = Streak.secondsByDay(), goal = Streak.STREAK_DAY_SECONDS;
      var today = new Date(); today.setHours(0, 0, 0, 0);
      var todaySec = per[U.dayKey(today.getTime())] || 0;
      // Streak rule (user decision 2026-11-09): EVERY day with 30+ minutes
      // counts as 1 streak day, and the streak is the TOTAL - not a
      // consecutive run. A lone 30-minute day still adds 1.
      var days = 0, best = 0, run = 0;
      Object.keys(per).sort().forEach(function (k, i, arr) {
        if (per[k] < goal) { run = 0; return; }
        days++;
        var prev = i ? U.parseDay(arr[i - 1]) : null, cur = U.parseDay(k);
        run = prev && per[arr[i - 1]] >= goal && (cur - prev) / 864e5 === 1 ? run + 1 : 1;
        if (run > best) best = run;
      });
      return {
        days: days, best: best, totalDays: days,
        todaySeconds: todaySec, goal: goal,
        doneToday: todaySec >= goal, minutesLeft: Math.max(0, Math.ceil((goal - todaySec) / 60)),
        hasHistory: Object.keys(per).length > 0
      };
    }
  };

  global.Streak = Streak;
})(window);
