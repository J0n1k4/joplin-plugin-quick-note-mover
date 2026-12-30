import joplin from 'api';
import { ToolbarButtonLocation } from 'api/types';

joplin.plugins.register({
	onStart: async function() {
		const dialogHandle = await joplin.views.dialogs.create('quickNotebookFinderDialog');
			await joplin.views.dialogs.addScript(dialogHandle, './dialog.js');
		await joplin.views.dialogs.setButtons(dialogHandle, [
			{ id: 'ok', title: 'Move' },
			{ id: 'cancel', title: 'Cancel' }
		]);

		// Fetch all notebooks (paginated) and build their full paths
		async function getAllNotebooks() {
			let folders: any[] = [];
			let page = 1;
			let hasMore = true;

			while (hasMore) {
				const res = await joplin.data.get(['folders'], {
					fields: ['id', 'title', 'parent_id'],
					page: page,
				});
				folders = folders.concat(res.items);
				hasMore = res.has_more;
				page++;
			}

			const folderMap = new Map();
			folders.forEach(f => folderMap.set(f.id, f));

			const enriched = folders.map(f => {
				let path = f.title;
				let currentParentId = f.parent_id;
				while (currentParentId && folderMap.has(currentParentId)) {
					const parent = folderMap.get(currentParentId);
					path = `${parent.title} / ${path}`;
					currentParentId = parent.parent_id;
				}
				return { id: f.id, fullPath: path };
			});

			return enriched.sort((a, b) => a.fullPath.localeCompare(b.fullPath));
		}

		// Show the search dialog and return the chosen notebook ID
		async function pickNotebook(): Promise<string | null> {
			const notebooks = await getAllNotebooks();

			const esc = (s: string) => s
				.replace(/&/g, '&amp;')
				.replace(/</g, '&lt;')
				.replace(/>/g, '&gt;')
				.replace(/"/g, '&quot;');

			const listHtml = notebooks.map(nb => `
				<label class="nb-item" data-path="${esc(nb.fullPath.toLowerCase())}">
					<input type="radio" name="selectedFolderId" value="${nb.id}" />
					<span>${esc(nb.fullPath)}</span>
				</label>
			`).join('');

			const html = `
				<style>
					body {
						margin: 0;
						padding: 0;
						background-color: var(--joplin-background-color);
						color: var(--joplin-color);
						font-family: var(--joplin-font-family, sans-serif);
					}
					.container {
						width: 84vw;
						max-width: 480px;
						box-sizing: border-box;
					}
					#nbSearch {
						width: 100%;
						padding: 8px 10px;
						font-size: 16px;
						box-sizing: border-box;
						border: 2px solid #2d6bdf;
						border-radius: 6px;
						margin-bottom: 6px;
						outline: none;
						background-color: var(--joplin-background-color);
						color: var(--joplin-color);
					}
					/* Height chosen so the dialog fits above the on-screen keyboard */
					#nbList {
						height: 230px;
						overflow-y: auto;
						border: 1px solid var(--joplin-divider-color, #555);
						border-radius: 6px;
						-webkit-overflow-scrolling: touch;
					}
					.nb-item {
						display: block;
						cursor: pointer;
						font-size: 14px;
						line-height: 1.25;
					}
					.nb-item input {
						position: absolute;
						opacity: 0;
						pointer-events: none;
					}
					.nb-item span {
						display: block;
						padding: 8px 10px;
						border-bottom: 1px solid var(--joplin-divider-color, #444);
					}
					.nb-item input:checked + span {
						background-color: #2d6bdf;
						color: #ffffff;
					}
				</style>

				<div class="container">
					<input type="text" id="nbSearch" placeholder="Move to notebook (type to search)..." autofocus />
					<form name="main">
						<div id="nbList">${listHtml}</div>
					</form>
				</div>


			`;

			await joplin.views.dialogs.setHtml(dialogHandle, html);
			const result = await joplin.views.dialogs.open(dialogHandle);

			if (result.id !== 'ok') return null;
			return result.formData?.main?.selectedFolderId || null;
		}

		await joplin.commands.register({
			name: 'quickMoveNoteToNotebook',
			label: 'Move note to notebook...',
			iconName: 'fas fa-sign-in-alt',
			execute: async () => {
				const currentNote = await joplin.workspace.selectedNote();
				if (!currentNote) {
					await joplin.views.dialogs.showMessageBox('Open the note you want to move.');
					return;
				}

				const targetFolderId = await pickNotebook();
				if (targetFolderId) {
					await joplin.data.put(['notes', currentNote.id], null, {
						parent_id: targetFolderId
					});
				}
			},
		});

		await joplin.views.toolbarButtons.create(
			'quickMoveNoteBtn',
			'quickMoveNoteToNotebook',
			ToolbarButtonLocation.EditorToolbar
		);
	},
});