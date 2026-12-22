(function () {
	var FLAG = 'praiamob.contaParaOPrograma';
	var SEEN = 'praiamob.site.rescueSeen';
	var AUTHORIZE = 'https://xibutlplrzfowznidobo.supabase.co/auth/v1/authorize';
	var PROJECT = 'furniturecad.autosave';
	var NAME = 'furniturecad.autosaveName';

	var words = JSON.parse(document.getElementById('gateway-words').textContent);
	var spoken = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
	var lang = words.en ? 'en' : Object.keys(words)[0];
	for (var i = 0; i < spoken.length; i++) {
		var two = String(spoken[i]).slice(0, 2).toLowerCase();
		if (words[two]) {
			lang = two;
			break;
		}
	}
	var text = words[lang];
	var search = new URLSearchParams(location.search);
	var hash = location.hash.slice(1);
	var here = location.origin + location.pathname;

	function said(path) {
		var value = text;
		path.split('.').forEach(function (part) {
			value = value && value[part];
		});
		return typeof value === 'string' ? value : '';
	}

	function show(state) {
		document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
		document.querySelectorAll('[data-say]').forEach(function (node) {
			node.textContent = said(node.getAttribute('data-say'));
		});
		document.querySelectorAll('[data-state]').forEach(function (node) {
			node.hidden = node.getAttribute('data-state') !== state;
		});
	}

	function kept(key) {
		try {
			return sessionStorage.getItem(key);
		} catch (error) {
			return null;
		}
	}

	var failed = search.has('error') || /(^|&)error=/.test(hash);
	var arrived = /(^|&)access_token=/.test(hash);

	if (search.get('entrar') === 'app' && !arrived && !failed) {
		var word = search.get('vez') || '';
		try {
			sessionStorage.setItem(FLAG, /^[0-9a-f]{32}$/.test(word) ? word : '1');
		} catch (error) {
			show('failed');
			return;
		}
		show('signing');
		location.href = AUTHORIZE + '?provider=google&redirect_to=' + encodeURIComponent(here);
		return;
	}

	if (arrived || failed) {
		var asked = kept(FLAG);
		try {
			sessionStorage.removeItem(FLAG);
		} catch (error) {}
		history.replaceState(null, '', here);
		if (!arrived) {
			show('failed');
			return;
		}
		if (asked) {
			var link = 'praiamob://entrar#' + hash + (asked !== '1' ? '&vez=' + asked : '');
			document.getElementById('open-app').href = link;
			show('signed');
			location.href = link;
			return;
		}
		if (/(^|&)type=(signup|invite|email_change)(&|$)/.test(hash)) {
			show('confirmed');
			return;
		}
	}

	var found = [];
	var hidden = false;
	try {
		hidden = localStorage.getItem(SEEN) === '1';
		for (var at = 0; at < localStorage.length; at++) {
			var key = localStorage.key(at);
			if (!key || !(key === PROJECT || key.indexOf(PROJECT + '.') === 0)) continue;
			var project = localStorage.getItem(key) || '';
			var cabinets = (project.match(/"kind":\s*"cabinet"/g) || []).length;
			var walls = (project.match(/"kind":\s*"wall"/g) || []).length;
			var other = /"kind":\s*"(countertop|opening|point)"/.test(project);
			if (cabinets === 0 && !other && walls <= 2) continue;
			var saved = /"savedAt":\s*"?([^",}]+)/.exec(project);
			var when = saved ? new Date(isNaN(Number(saved[1])) ? saved[1] : Number(saved[1])) : null;
			found.push({
				text: project,
				name: (localStorage.getItem(NAME + key.slice(PROJECT.length)) || '').replace(/\.(projx|praiamob|promob)$/i, ''),
				when: when && !isNaN(when.getTime()) ? when : null,
				cabinets: cabinets
			});
		}
	} catch (error) {
		found = [];
	}

	if (found.length === 0 || (hidden && !search.has('projects'))) {
		if (search.has('stay')) show('choose');
		else location.replace('/' + lang + '/');
		return;
	}

	found.sort(function (a, b) {
		return (b.when ? b.when.getTime() : 0) - (a.when ? a.when.getTime() : 0);
	});
	var list = document.getElementById('rescued');
	found.forEach(function (project, index) {
		var name = project.name || said('rescue.project') + ' ' + (index + 1);
		var item = document.createElement('li');
		var about = document.createElement('span');
		var title = document.createElement('b');
		title.textContent = name;
		var detail = document.createElement('small');
		detail.textContent = (project.when ? said('rescue.saved') + ' ' + project.when.toLocaleDateString(lang === 'pt' ? 'pt-BR' : lang) + ' · ' : '') + project.cabinets + ' ' + said('rescue.items');
		about.appendChild(title);
		about.appendChild(detail);
		var download = document.createElement('a');
		download.textContent = said('rescue.download');
		download.href = URL.createObjectURL(new Blob([project.text], { type: 'application/json' }));
		download.download = name.replace(/[\\/:*?"<>|]/g, '-') + '.projx';
		item.appendChild(about);
		item.appendChild(download);
		list.appendChild(item);
	});
	document.getElementById('rescue-site').href = '/' + lang + '/';
	document.getElementById('rescue-hide').addEventListener('click', function () {
		try {
			localStorage.setItem(SEEN, '1');
		} catch (error) {}
		location.replace('/' + lang + '/');
	});
	show('rescue');
})();
