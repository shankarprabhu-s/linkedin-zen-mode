let filterInterval = null;

//! reset everything back to visible
function resetAll() {
	document
		.querySelectorAll('.update-components-text')
		.forEach((el) => (el.style.display = ''));
	document
		.querySelectorAll('.ivm-view-attr__img-wrapper')
		.forEach((el) => (el.style.display = ''));
	document
		.querySelectorAll('.media-player .video-s-loader__video-container')
		.forEach((el) => (el.style.display = ''));
	document
		.querySelectorAll('.fie-impression-container')
		.forEach((el) => (el.style.display = ''));
}

//! runs the filters based on current data
function runFilters(data) {
	if (filterInterval) clearInterval(filterInterval);

	filterInterval = setInterval(() => {
		//! reset first
		resetAll();

		//! hide description
		if (data.hideDescription)
			document
				.querySelectorAll('.update-components-text')
				.forEach((el) => (el.style.display = 'none'));

		//! hide images
		if (data.hideImages)
			document
				.querySelectorAll('.ivm-view-attr__img-wrapper')
				.forEach((el) => (el.style.display = 'none'));

		//! hide videos
		if (data.hideVideos)
			document
				.querySelectorAll('.update-components-linkedin-video__container')
				.forEach((el) => (el.style.display = 'none'));

		//! hide posts
		document.querySelectorAll('.fie-impression-container').forEach((post) => {
			//! promoted
			if (data.hidePromoted) {
				const subDesc = post.querySelector(
					'.update-components-actor__sub-description',
				);
				if (subDesc && subDesc.innerText.includes('Promoted')) {
					post.style.display = 'none';
					return;
				}
			}

			//! suggested
			if (data.hideSuggested) {
				const header = post.querySelector(
					'.update-components-header__text-view',
				);
				if (header && header.innerText.includes('Suggested')) {
					post.style.display = 'none';
					return;
				}
			}

			//! keyword filter
			if (data.keywords?.length > 0) {
				const text = post.innerText.toLowerCase();
				const shouldHide = data.keywords.some((k) =>
					text.includes(k.toLowerCase()),
				);
				if (shouldHide) post.style.display = 'none';
			}
		});
	}, 200);
}

//! load on page start
chrome.storage.local.get(
	[
		'hideDescription',
		'hideImages',
		'hideVideos',
		'hidePromoted',
		'hideSuggested',
		'keywords',
	],
	(data) => {
		runFilters(data);
	},
);

//! listen for changes when user hits apply
chrome.storage.onChanged.addListener((changes, area) => {
	if (area !== 'local') return;
	chrome.storage.local.get(
		[
			'hideDescription',
			'hideImages',
			'hideVideos',
			'hidePromoted',
			'hideSuggested',
			'keywords',
		],
		(data) => {
			runFilters(data);
		},
	);
});
