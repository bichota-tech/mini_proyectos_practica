[...document.querySelectorAll('.fancy-wipe')].forEach((el) => {
	const text = el.innerText;
	const classes = ['text', 'wipe-in', 'blur-in', 'blur-in-2'];
	const els = classes.map((v) => {
		const el = document.createElement('span');
		el.innerText = text;
		el.classList.add(v);
		return el;
	});
	el.innerText = '';
	el.classList.add('go');
	els.forEach((v) => el.append(v));
})