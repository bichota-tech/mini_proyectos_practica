var q = document.getElementById('q'),
	s = window.screen,
	w = q.width = s.width,
	h = q.height = s.height,
	p = Array(256).join(1).split(''),
	c = q.getContext("2d"),
	m = Math;

setInterval(function () {
	c.fillStyle = "rgba(9, 11, 14, 0.1)";
	c.fillRect(0, 0, w, h);
	c.fillStyle = "rgb(255, 0, 55)";
	p = p.map(function (v, i) {
		r = m.random();
		var str = "I LOVE YOU";
		c.font = "normal 15px monospace";
		c.fillText(str, i * 50, v);
		v += 18;
		var ret = v > 768 + r * 1e4 ? 0 : v
		return ret;
	});
}, 150);