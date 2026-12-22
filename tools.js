(function () {
	var MOST = 3000;

	document.querySelectorAll('form[data-tool]').forEach(function (form) {
		var kind = form.getAttribute('data-tool');
		var locale = form.getAttribute('data-lang');
		var list = form.querySelector('.parts');
		var warning = form.querySelector('[data-warning]');
		var send = form.querySelector('[data-send]');

		function number(input) {
			var value = parseFloat(String(input ? input.value : '').replace(',', '.'));
			return isFinite(value) && value > 0 ? value : 0;
		}

		function setting(name) {
			return number(form.elements[name]);
		}

		function said(value, digits) {
			return value.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
		}

		function money(value) {
			return form.getAttribute('data-money') + ' ' + said(value, 2);
		}

		function show(name, text) {
			form.querySelector('[data-result="' + name + '"]').textContent = text;
			if (name === 'cost') form.querySelector('[data-line="cost"]').hidden = text === '';
		}

		function parts() {
			var found = [];
			list.querySelectorAll('[data-part]').forEach(function (row) {
				var part = { length: 0, width: 0, count: 0, long: 0, short: 0 };
				row.querySelectorAll('[data-of]').forEach(function (input) {
					part[input.getAttribute('data-of')] = number(input);
				});
				part.count = Math.floor(part.count);
				if (part.length && part.width && part.count) found.push(part);
			});
			return found;
		}

		function warn(name) {
			var text = name ? form.getAttribute('data-' + name) : '';
			warning.textContent = text;
			warning.hidden = !text;
		}

		function shelves(pieces, across, along, turn) {
			var boards = [];
			for (var i = 0; i < pieces.length; i++) {
				var ways = turn ? [[pieces[i][0], pieces[i][1]], [pieces[i][1], pieces[i][0]]] : [[pieces[i][0], pieces[i][1]]];
				ways = ways.filter(function (way) {
					return way[0] <= along + 1e-6 && way[1] <= across + 1e-6;
				});
				if (ways.length === 0) return null;
				var best = null;
				for (var b = 0; b < boards.length; b++) {
					for (var s = 0; s < boards[b].rows.length; s++) {
						var row = boards[b].rows[s];
						ways.forEach(function (way) {
							if (way[1] > row.deep + 1e-6 || way[0] > row.left + 1e-6) return;
							var lost = row.deep - way[1];
							if (!best || lost < best.lost) best = { row: row, way: way, lost: lost };
						});
					}
				}
				if (best) {
					best.row.left -= best.way[0];
					continue;
				}
				var low = ways.slice().sort(function (one, other) {
					return one[1] - other[1];
				})[0];
				var home = null;
				for (b = 0; b < boards.length && !home; b++) if (boards[b].left >= low[1] - 1e-6) home = boards[b];
				if (!home) {
					home = { left: across, rows: [] };
					boards.push(home);
				}
				home.left -= low[1];
				home.rows.push({ deep: low[1], left: along - low[0] });
			}
			return boards.length;
		}

		function boardsFor(found, length, width, saw, turn) {
			var pieces = [];
			found.forEach(function (part) {
				for (var i = 0; i < part.count && pieces.length < MOST; i++) pieces.push([part.length + saw, part.width + saw]);
			});
			var orders = [
				function (one, other) { return other[1] - one[1] || other[0] - one[0]; },
				function (one, other) { return other[0] - one[0] || other[1] - one[1]; },
				function (one, other) { return other[0] * other[1] - one[0] * one[1]; },
				function (one, other) { return Math.max(other[0], other[1]) - Math.max(one[0], one[1]); }
			];
			var least = null;
			orders.forEach(function (order) {
				var sorted = pieces.slice().sort(order);
				var turned = sorted.map(function (piece) { return [piece[1], piece[0]]; });
				[shelves(sorted, width, length, turn), shelves(turned, length, width, turn)].forEach(function (count) {
					if (count !== null && (least === null || count < least)) least = count;
				});
			});
			return least;
		}

		function boards(found) {
			var length = setting('boardLength');
			var width = setting('boardWidth');
			var saw = setting('saw');
			var trim = setting('trim') * 2;
			var area = found.reduce(function (sum, part) { return sum + part.length * part.width * part.count; }, 0);
			var count = found.length && length > trim && width > trim ? boardsFor(found, length - trim + saw, width - trim + saw, saw, !form.elements.grain.checked) : 0;
			warn(found.length === 0 ? 'empty' : count === null ? 'too-big' : '');
			show('boards', count ? said(count, 0) : '—');
			show('used', count ? said((area / (count * length * width)) * 100, 0) + '%' : '—');
			show('area', said(area / 1e6, 2) + ' m²');
			show('cost', count && setting('price') ? money(count * setting('price')) : '');
			return count ? said(count, 0) : '';
		}

		function banding(found) {
			var net = found.reduce(function (sum, part) { return sum + (part.length * part.long + part.width * part.short) * part.count; }, 0) / 1000;
			var full = net * (1 + setting('loss') / 100);
			var roll = setting('roll');
			warn(found.length === 0 ? 'empty' : '');
			show('meters', said(full, 1) + ' m');
			show('net', said(net, 1) + ' m');
			show('rolls', roll && full ? said(Math.ceil(full / roll - 1e-9), 0) : '—');
			show('cost', full && setting('price') ? money(full * setting('price')) : '');
			return full ? said(full, 1) + ' m' : '';
		}

		function work() {
			var result = kind === 'boards' ? boards(parts()) : banding(parts());
			send.hidden = !result;
			send.href = 'https://wa.me/?text=' + encodeURIComponent(form.getAttribute('data-title') + ': ' + result + '\n' + form.getAttribute('data-page'));
		}

		form.addEventListener('input', work);
		form.addEventListener('submit', function (event) {
			event.preventDefault();
		});
		form.addEventListener('click', function (event) {
			var button = event.target.closest('[data-do]');
			if (!button) return;
			var rows = list.querySelectorAll('[data-part]');
			if (button.getAttribute('data-do') === 'add') {
				var row = rows[rows.length - 1].cloneNode(true);
				row.querySelectorAll('input').forEach(function (input) {
					input.value = input.getAttribute('data-of') === 'count' ? '1' : '';
				});
				list.appendChild(row);
				row.querySelector('input').focus();
			} else {
				var gone = button.closest('[data-part]');
				if (rows.length > 1) gone.remove();
				else
					gone.querySelectorAll('input').forEach(function (input) {
						input.value = '';
					});
			}
			work();
		});
		work();
	});
})();
