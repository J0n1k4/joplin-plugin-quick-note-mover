// Filter the list as the user types
document.addEventListener('input', (e) => {
	if (e.target.id !== 'nbSearch') return;

	const query = e.target.value.toLowerCase().trim();
	const visible = [];

	document.querySelectorAll('.nb-item').forEach(item => {
		const match = item.getAttribute('data-path').includes(query);
		item.style.display = match ? 'block' : 'none';
		if (match) visible.push(item);
		else item.querySelector('input').checked = false;
	});

	// Preselect the notebook if only one is left
	if (visible.length === 1) visible[0].querySelector('input').checked = true;
});

// Focus the search box and retry, so the on-screen keyboard opens
let focusedInput = null;

function focusSearch() {
	const input = document.getElementById('nbSearch');
	if (!input || input === focusedInput) return;
	focusedInput = input;

	[100, 300, 600].forEach(delay => setTimeout(() => {
		// Stop retrying once the user has started typing
		if (!input.isConnected || input.value) return;
		input.blur();
		input.focus();
	}, delay));
}

new MutationObserver(focusSearch).observe(document, { childList: true, subtree: true });
focusSearch();