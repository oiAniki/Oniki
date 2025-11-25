"use strict"; // start of use strict

	/*==============================
	Menu
	==============================*/
	$('.header__btn').on('click', function() {
		$(this).toggleClass('header__btn--active');
		$('.header').toggleClass('header--active');
		$('.sidebar').toggleClass('sidebar--active');
	});

	/*==============================
	Filter
	==============================*/
	$('.filter__item-menu li').each( function() {
		$(this).attr('data-value', $(this).text().toLowerCase());
	});

	$('.filter__item-menu li').on('click', function() {
		var text = $(this).text();
		var item = $(this);
		var id = item.closest('.filter').attr('id');
		$('#'+id).find('.filter__item-btn input').val(text);
	});

	/*==============================
	Tabs
	==============================*/
	$('.profile__mobile-tabs-menu li').each( function() {
		$(this).attr('data-value', $(this).text().toLowerCase());
	});

	$('.profile__mobile-tabs-menu li').on('click', function() {
		var text = $(this).text();
		var item = $(this);
		var id = item.closest('.profile__mobile-tabs').attr('id');
		$('#'+id).find('.profile__mobile-tabs-btn input').val(text);
	});

	/*==============================
	Modal
	==============================*/
	$('.open-modal').magnificPopup({
		fixedContentPos: true,
		fixedBgPos: true,
		overflowY: 'auto',
		type: 'inline',
		preloader: false,
		focus: '#username',
		modal: false,
		removalDelay: 300,
		mainClass: 'my-mfp-zoom-in',
	});

	$('.modal__btn--dismiss').on('click', function (e) {
		e.preventDefault();
		$.magnificPopup.close();
	});

	/*==============================
	Select2
	==============================*/
	$('#quality').select2({
		placeholder: "Choose quality",
		allowClear: true
	});

	$('#country').select2({
		placeholder: "Choose country / countries"
	});

	$('#genre').select2({
		placeholder: "Choose genre / genres"
	});

	$('#subscription, #rights').select2();

	/*==============================
	Upload cover
	==============================*/
	function readURL(input) {
		if (input.files && input.files[0]) {
			var reader = new FileReader();

			reader.onload = function(e) {
				$('#form__img').attr('src', e.target.result);
				// Cover'ı article__cover'a gönder
				if (window.parent && window.parent.document) {
					var coverImg = window.parent.document.querySelector('.article__cover img');
					if (coverImg) {
						coverImg.src = e.target.result;
					}
				}
				// LocalStorage'a kaydet
				localStorage.setItem('articleCover', e.target.result);
			}

			reader.readAsDataURL(input.files[0]);
		}
	}

	/*==============================
	Upload thumbnail
	==============================*/
	function readURLThumbnail(input) {
		if (input.files && input.files[0]) {
			var reader = new FileReader();

			reader.onload = function(e) {
				$('#form__thumbnail').attr('src', e.target.result);
				// Thumbnail'i section__bg'ye gönder
				if (window.parent && window.parent.document) {
					var sectionBg = window.parent.document.querySelector('.section__bg');
					if (sectionBg) {
						sectionBg.setAttribute('data-bg', e.target.result);
						sectionBg.style.backgroundImage = 'url(' + e.target.result + ')';
					}
				}
				// LocalStorage'a kaydet
				localStorage.setItem('sectionBg', e.target.result);
			}

			reader.readAsDataURL(input.files[0]);
		}
	}

	$('#form__img-upload').on('change', function() {
		readURL(this);
	});

	$('#form__thumbnail-upload').on('change', function() {
		readURLThumbnail(this);
	});

	/*==============================
	Upload video
	==============================*/
	$('.form__video-upload').on('change', function() {
		var videoLabel  = $(this).attr('data-name');

		if ($(this).val() != '') {
			$(videoLabel).text($(this)[0].files[0].name);
		} else {
			$(videoLabel).text('Upload video');
		}
	});

	/*==============================
	Upload gallery
	==============================*/
	$('.form__gallery-upload').on('change', function() {
		var length = $(this).get(0).files.length;
		var galleryLabel  = $(this).attr('data-name');

		if( length > 1 ){
			$(galleryLabel).text(length + " files selected");
		} else {
			$(galleryLabel).text($(this)[0].files[0].name);
		}
	});

	/*==============================
	Scrollbar
	==============================*/
	var Scrollbar = window.Scrollbar;

	if ($('.sidebar__nav').length) {
		Scrollbar.init(document.querySelector('.sidebar__nav'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	if ($('.dashbox__table-wrap--1').length) {
		Scrollbar.init(document.querySelector('.dashbox__table-wrap--1'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	if ($('.dashbox__table-wrap--2').length) {
		Scrollbar.init(document.querySelector('.dashbox__table-wrap--2'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	if ($('.dashbox__table-wrap--3').length) {
		Scrollbar.init(document.querySelector('.dashbox__table-wrap--3'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	if ($('.dashbox__table-wrap--4').length) {
		Scrollbar.init(document.querySelector('.dashbox__table-wrap--4'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	if ($('.main__table-wrap').length) {
		Scrollbar.init(document.querySelector('.main__table-wrap'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	/*==============================
	Bg
	==============================*/
	$('.section--bg').each( function() {
		if ($(this).attr("data-bg")){
			$(this).css({
				'background': 'url(' + $(this).data('bg') + ')',
				'background-position': 'center center',
				'background-repeat': 'no-repeat',
				'background-size': 'cover'
			});
		}
	});

});
=======
$(document).ready(function () {
	"use strict"; // start of use strict

	/*==============================
	Menu
	==============================*/
	$('.header__btn').on('click', function() {
		$(this).toggleClass('header__btn--active');
		$('.header').toggleClass('header--active');
		$('.sidebar').toggleClass('sidebar--active');
	});

	/*==============================
	Filter
	==============================*/
	$('.filter__item-menu li').each( function() {
		$(this).attr('data-value', $(this).text().toLowerCase());
	});

	$('.filter__item-menu li').on('click', function() {
		var text = $(this).text();
		var item = $(this);
		var id = item.closest('.filter').attr('id');
		$('#'+id).find('.filter__item-btn input').val(text);
	});

	/*==============================
	Tabs
	==============================*/
	$('.profile__mobile-tabs-menu li').each( function() {
		$(this).attr('data-value', $(this).text().toLowerCase());
	});

	$('.profile__mobile-tabs-menu li').on('click', function() {
		var text = $(this).text();
		var item = $(this);
		var id = item.closest('.profile__mobile-tabs').attr('id');
		$('#'+id).find('.profile__mobile-tabs-btn input').val(text);
	});

	/*==============================
	Modal
	==============================*/
	$('.open-modal').magnificPopup({
		fixedContentPos: true,
		fixedBgPos: true,
		overflowY: 'auto',
		type: 'inline',
		preloader: false,
		focus: '#username',
		modal: false,
		removalDelay: 300,
		mainClass: 'my-mfp-zoom-in',
	});

	$('.modal__btn--dismiss').on('click', function (e) {
		e.preventDefault();
		$.magnificPopup.close();
	});

	/*==============================
	Select2
	==============================*/
	$('#quality').select2({
		placeholder: "Choose quality",
		allowClear: true
	});

	$('#country').select2({
		placeholder: "Choose country / countries"
	});

	$('#genre').select2({
		placeholder: "Choose genre / genres"
	});

	$('#subscription, #rights').select2();

	/*==============================
	Upload cover
	==============================*/
	function readURL(input) {
		if (input.files && input.files[0]) {
			var reader = new FileReader();

			reader.onload = function(e) {
				$('#form__img').attr('src', e.target.result);
			}

			reader.readAsDataURL(input.files[0]);
		}
	}

	$('#form__img-upload').on('change', function() {
		readURL(this);
	});

	/*==============================
	Upload video
	==============================*/
	$('.form__video-upload').on('change', function() {
		var videoLabel  = $(this).attr('data-name');

		if ($(this).val() != '') {
			$(videoLabel).text($(this)[0].files[0].name);
		} else {
			$(videoLabel).text('Upload video');
		}
	});

	/*==============================
	Upload gallery
	==============================*/
	$('.form__gallery-upload').on('change', function() {
		var length = $(this).get(0).files.length;
		var galleryLabel  = $(this).attr('data-name');

		if( length > 1 ){
			$(galleryLabel).text(length + " files selected");
		} else {
			$(galleryLabel).text($(this)[0].files[0].name);
		}
	});

	/*==============================
	Scrollbar
	==============================*/
	var Scrollbar = window.Scrollbar;

	if ($('.sidebar__nav').length) {
		Scrollbar.init(document.querySelector('.sidebar__nav'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	if ($('.dashbox__table-wrap--1').length) {
		Scrollbar.init(document.querySelector('.dashbox__table-wrap--1'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	if ($('.dashbox__table-wrap--2').length) {
		Scrollbar.init(document.querySelector('.dashbox__table-wrap--2'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	if ($('.dashbox__table-wrap--3').length) {
		Scrollbar.init(document.querySelector('.dashbox__table-wrap--3'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	if ($('.dashbox__table-wrap--4').length) {
		Scrollbar.init(document.querySelector('.dashbox__table-wrap--4'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	if ($('.main__table-wrap').length) {
		Scrollbar.init(document.querySelector('.main__table-wrap'), {
			damping: 0.1,
			renderByPixels: true,
			alwaysShowTracks: true,
			continuousScrolling: true
		});
	}

	/*==============================
	Bg
	==============================*/
	$('.section--bg').each( function() {
		if ($(this).attr("data-bg")){
			$(this).css({
				'background': 'url(' + $(this).data('bg') + ')',
				'background-position': 'center center',
				'background-repeat': 'no-repeat',
				'background-size': 'cover'
			});
		}
	});

	/*==============================
	Load Dashboard Stats
	==============================*/
	if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/admin/')) {
		fetch('/api/dashboard/stats')
			.then(response => response.json())
			.then(data => {
				$('.stats').eq(0).find('p').text(data.uniqueViews);
				$('.stats').eq(1).find('p').text(data.itemsAdded);
				$('.stats').eq(2).find('p').text(data.newComments);
				$('.stats').eq(3).find('p').text(data.newReviews);
			})
			.catch(error => console.error('Error loading dashboard stats:', error));
	}

	/*==============================
	Load Catalog Items
	==============================*/
	if (window.location.pathname.includes('catalog.html')) {
		fetch('/api/catalog/items')
			.then(response => response.json())
			.then(data => {
				const tbody = $('.main__table tbody');
				tbody.empty();
				data.forEach(item => {
					const row = `
						<tr>
							<td><div class="main__table-text">${item.id}</div></td>
							<td><div class="main__table-text"><a href="#">${item.title}</a></div></td>
							<td><div class="main__table-text main__table-text--rate"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22,9.67A1,1,0,0,0,21.14,9l-5.69-.83L12.9,3a1,1,0,0,0-1.8,0L8.55,8.16,2.86,9a1,1,0,0,0-.81.68,1,1,0,0,0,.25,1l4.13,4-1,5.68A1,1,0,0,0,6.9,21.44L12,18.77l5.1,2.67a.93.93,0,0,0,.46.12,1,1,0,0,0,.59-.19,1,1,0,0,0,.4-1l-1-5.68,4.13-4A1,1,0,0,0,22,9.67Zm-6.15,4a1,1,0,0,0-.29.88l.72,4.2-3.76-2a1.06,1.06,0,0,0-.94,0l-3.76,2,.72-4.2a1,1,0,0,0-.29-.88l-3-3,4.21-.61a1,1,0,0,0,.76-.55L12,5.7l1.88,3.82a1,1,0,0,0,.76.55l4.21.61Z"/></svg> ${item.rating}</div></td>
							<td><div class="main__table-text">${item.category}</div></td>
							<td><div class="main__table-text">${item.views}</div></td>
							<td><div class="main__table-text main__table-text--${item.status.toLowerCase()}">${item.status}</div></td>
							<td><div class="main__table-text">${item.createdDate}</div></td>
							<td>
								<div class="main__table-btns">
									<a href="#modal-status" class="main__table-btn main__table-btn--banned open-modal">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12,13a1.49,1.49,0,0,0-1,2.61V17a1,1,0,0,0,2,0V15.61A1.49,1.49,0,0,0,12,13Zm5-4V7A5,5,0,0,0,7,7V9a3,3,0,0,0-3,3v7a3,3,0,0,0,3,3H17a3,3,0,0,0,3-3V12A3,3,0,0,0,17,9ZM9,7a3,3,0,0,1,6,0V9H9Zm9,12a1,1,0,0,1-1,1H7a1,1,0,0,1-1-1V12a1,1,0,0,1,1-1H17a1,1,0,0,1,1,1Z"/></svg>
									</a>
									<a href="#" class="main__table-btn main__table-btn--view">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.92,11.6C19.9,6.91,16.1,4,12,4S4.1,6.91,2.08,11.6a1,1,0,0,0,0,.8C4.1,17.09,7.9,20,12,20s7.9-2.91,9.92-7.6A1,1,0,0,0,21.92,11.6ZM12,18c-3.17,0-6.17-2.29-7.9-6C5.83,8.29,8.83,6,12,6s6.17,2.29,7.9,6C18.17,15.71,15.17,18,12,18ZM12,8a4,4,0,1,0,4,4A4,4,0,0,0,12,8Zm0,6a2,2,0,1,1,2-2A2,2,0,0,1,12,14Z"/></svg>
									</a>
									<a href="#" class="main__table-btn main__table-btn--edit">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22,7.24a1,1,0,0,0-.29-.71L17.47,2.29A1,1,0,0,0,16.76,2a1,1,0,0,0-.71.29L13.22,5.12h0L2.29,16.05a1,1,0,0,0-.29.71V21a1,1,0,0,0,1,1H7.24A1,1,0,0,0,8,21.71L18.87,10.78h0L21.71,8a1.19,1.19,0,0,0,.22-.33,1,1,0,0,0,0-.24.7.7,0,0,0,0-.14ZM6.83,20H4V17.17l9.93-9.93,2.83,2.83ZM18.17,8.66,15.34,5.83l1.42-1.41,2.82,2.82Z"/></svg>
									</a>
									<a href="#modal-delete" class="main__table-btn main__table-btn--delete open-modal">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M10,18a1,1,0,0,0,1-1V11a1,1,0,0,0-2,0v6A1,1,0,0,0,10,18ZM20,6H16V5a3,3,0,0,0-3-3H11A3,3,0,0,0,8,5V6H4A1,1,0,0,0,4,8H5V19a3,3,0,0,0,3,3h8a3,3,0,0,0,3-3V8h1a1,1,0,0,0,0-2ZM10,5a1,1,0,0,1,1-1h2a1,1,0,0,1,1,1V6H10Zm7,14a1,1,0,0,1-1,1H8a1,1,0,0,1-1-1V8H17Zm-3-1a1,1,0,0,0,1-1V11a1,1,0,0,0-2,0v6A1,1,0,0,0,14,18Z"/></svg>
									</a>
								</div>
							</td>
						</tr>
					`;
					tbody.append(row);
				});
			})
			.catch(error => console.error('Error loading catalog items:', error));
	}

	/*==============================
	Load Comments
	==============================*/
	if (window.location.pathname.includes('comments.html')) {
		fetch('/api/comments')
			.then(response => response.json())
			.then(data => {
				const tbody = $('.main__table tbody');
				tbody.empty();
				data.forEach(comment => {
					const row = `
						<tr>
							<td><div class="main__table-text">${comment.id}</div></td>
							<td><div class="main__table-text"><a href="#">${comment.author}</a></div></td>
							<td><div class="main__table-text">${comment.text}</div></td>
							<td><div class="main__table-text">${comment.date}</div></td>
							<td><div class="main__table-text main__table-text--${comment.status.toLowerCase()}">${comment.status}</div></td>
							<td>
								<div class="main__table-btns">
									<a href="#modal-status" class="main__table-btn main__table-btn--banned open-modal">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12,13a1.49,1.49,0,0,0-1,2.61V17a1,1,0,0,0,2,0V15.61A1.49,1.49,0,0,0,12,13Zm5-4V7A5,5,0,0,0,7,7V9a3,3,0,0,0-3,3v7a3,3,0,0,0,3,3H17a3,3,0,0,0,3-3V12A3,3,0,0,0,17,9ZM9,7a3,3,0,0,1,6,0V9H9Zm9,12a1,1,0,0,1-1,1H7a1,1,0,0,1-1-1V12a1,1,0,0,1,1-1H17a1,1,0,0,1,1,1Z"/></svg>
									</a>
									<a href="#modal-delete" class="main__table-btn main__table-btn--delete open-modal">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M10,18a1,1,0,0,0,1-1V11a1,1,0,0,0-2,0v6A1,1,0,0,0,10,18ZM20,6H16V5a3,3,0,0,0-3-3H11A3,3,0,0,0,8,5V6H4A1,1,0,0,0,4,8H5V19a3,3,0,0,0,3,3h8a3,3,0,0,0,3-3V8h1a1,1,0,0,0,0-2ZM10,5a1,1,0,0,1,1-1h2a1,1,0,0,1,1,1V6H10Zm7,14a1,1,0,0,1-1,1H8a1,1,0,0,1-1-1V8H17Zm-3-1a1,1,0,0,0,1-1V11a1,1,0,0,0-2,0v6A1,1,0,0,0,14,18Z"/></svg>
									</a>
								</div>
							</td>
						</tr>
					`;
					tbody.append(row);
				});
			})
			.catch(error => console.error('Error loading comments:', error));
	}

	/*==============================
	Load Reviews
	==============================*/
	if (window.location.pathname.includes('reviews.html')) {
		fetch('/api/reviews')
			.then(response => response.json())
			.then(data => {
				const tbody = $('.main__table tbody');
				tbody.empty();
				data.forEach(review => {
					const row = `
						<tr>
							<td><div class="main__table-text">${review.id}</div></td>
							<td><div class="main__table-text"><a href="#">${review.author}</a></div></td>
							<td><div class="main__table-text">${review.title}</div></td>
							<td><div class="main__table-text main__table-text--rate"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22,9.67A1,1,0,0,0,21.14,9l-5.69-.83L12.9,3a1,1,0,0,0-1.8,0L8.55,8.16,2.86,9a1,1,0,0,0-.81.68,1,1,0,0,0,.25,1l4.13,4-1,5.68A1,1,0,0,0,6.9,21.44L12,18.77l5.1,2.67a.93.93,0,0,0,.46.12,1,1,0,0,0,.59-.19,1,1,0,0,0,.4-1l-1-5.68,4.13-4A1,1,0,0,0,22,9.67Zm-6.15,4a1,1,0,0,0-.29.88l.72,4.2-3.76-2a1.06,1.06,0,0,0-.94,0l-3.76,2,.72-4.2a1,1,0,0,0-.29-.88l-3-3,4.21-.61a1,1,0,0,0,.76-.55L12,5.7l1.88,3.82a1,1,0,0,0,.76.55l4.21.61Z"/></svg> ${review.rating}</div></td>
							<td><div class="main__table-text">${review.date}</div></td>
							<td><div class="main__table-text main__table-text--${review.status.toLowerCase()}">${review.status}</div></td>
							<td>
								<div class="main__table-btns">
									<a href="#modal-status" class="main__table-btn main__table-btn--banned open-modal">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12,13a1.49,1.49,0,0,0-1,2.61V17a1,1,0,0,0,2,0V15.61A1.49,1.49,0,0,0,12,13Zm5-4V7A5,5,0,0,0,7,7V9a3,3,0,0,0-3,3v7a3,3,0,0,0,3,3H17a3,3,0,0,0,3-3V12A3,3,0,0,0,17,9ZM9,7a3,3,0,0,1,6,0V9H9Zm9,12a1,1,0,0,1-1,1H7a1,1,0,0,1-1-1V12a1,1,0,0,1,1-1H17a1,1,0,0,1,1,1Z"/></svg>
									</a>
									<a href="#modal-delete" class="main__table-btn main__table-btn--delete open-modal">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M10,18a1,1,0,0,0,1-1V11a1,1,0,0,0-2,0v6A1,1,0,0,0,10,18ZM20,6H16V5a3,3,0,0,0-3-3H11A3,3,0,0,0,8,5V6H4A1,1,0,0,0,4,8H5V19a3,3,0,0,0,3,3h8a3,3,0,0,0,3-3V8h1a1,1,0,0,0,0-2ZM10,5a1,1,0,0,1,1-1h2a1,1,0,0,1,1,1V6H10Zm7,14a1,1,0,0,1-1,1H8a1,1,0,0,1-1-1V8H17Zm-3-1a1,1,0,0,0,1-1V11a1,1,0,0,0-2,0v6A1,1,0,0,0,14,18Z"/></svg>
									</a>
								</div>
							</td>
						</tr>
					`;
					tbody.append(row);
				});
			})
			.catch(error => console.error('Error loading reviews:', error));
	}

	/*==============================
	Load Catalog Items
	==============================*/
	function loadCatalogItems() {
		var catalogItems = JSON.parse(localStorage.getItem('catalogItems') || '[]');
		var tbody = $('#catalog-items');
		var totalSpan = $('#catalog-total');

		tbody.empty();
		totalSpan.text(catalogItems.length + ' total');

		if (catalogItems.length === 0) {
			return;
		}

		catalogItems.forEach(function(item, index) {
			var statusClass = item.status === 'Visible' ? 'main__table-text--green' : 'main__table-text--red';
			var statusText = item.status || 'Visible';
			var rating = item.rating || '0.0';
			var category = item.category || 'Manga';
			var views = item.views || '0';
			var createdDate = item.createdDate || new Date().toLocaleDateString('en-GB');
			var title = item.title || 'Untitled';
			var itemId = item.id || (index + 1);

			var row = `
				<tr>
					<td>
						<div class="main__table-text">${itemId}</div>
					</td>
					<td>
						<div class="main__table-text"><a href="#">${title}</a></div>
					</td>
					<td>
						<div class="main__table-text main__table-text--rate"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22,9.67A1,1,0,0,0,21.14,9l-5.69-.83L12.9,3a1,1,0,0,0-1.8,0L8.55,8.16,2.86,9a1,1,0,0,0-.81.68,1,1,0,0,0,.25,1l4.13,4-1,5.68A1,1,0,0,0,6.9,21.44L12,18.77l5.1,2.67a.93.93,0,0,0,.46.12,1,1,0,0,0,.59-.19,1,1,0,0,0,.4-1l-1-5.68,4.13-4A1,1,0,0,0,22,9.67Zm-6.15,4a1,1,0,0,0-.29.88l.72,4.2-3.76-2a1.06,1.06,0,0,0-.94,0l-3.76,2,.72-4.2a1,1,0,0,0-.29-.88l-3-3,4.21-.61a1,1,0,0,0,.76-.55L12,5.7l1.88,3.82a1,1,0,0,0,.76.55l4.21.61Z"/></svg> ${rating}</div>
					</td>
					<td>
						<div class="main__table-text">${category}</div>
					</td>
					<td>
						<div class="main__table-text">${views}</div>
					</td>
					<td>
						<div class="main__table-text ${statusClass}">${statusText}</div>
					</td>
					<td>
						<div class="main__table-text">${createdDate}</div>
					</td>
					<td>
						<div class="main__table-btns">
							<a href="#modal-status" class="main__table-btn main__table-btn--banned open-modal">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12,13a1.49,1.49,0,0,0-1,2.61V17a1,1,0,0,0,2,0V15.61A1.49,1.49,0,0,0,12,13Zm5-4V7A5,5,0,0,0,7,7V9a3,3,0,0,0-3,3v7a3,3,0,0,0,3,3H17a3,3,0,0,0,3-3V12A3,3,0,0,0,17,9ZM9,7a3,3,0,0,1,6,0V9H9Zm9,12a1,1,0,0,1-1,1H7a1,1,0,0,1-1-1V12a1,1,0,0,1,1-1H17a1,1,0,0,1,1,1Z"/></svg>
							</a>
							<a href="#" class="main__table-btn main__table-btn--view">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.92,11.6C19.9,6.91,16.1,4,12,4S4.1,6.91,2.08,11.6a1,1,0,0,0,0,.8C4.1,17.09,7.9,20,12,20s7.9-2.91,9.92-7.6A1,1,0,0,0,21.92,11.6ZM12,18c-3.17,0-6.17-2.29-7.9-6C5.83,8.29,8.83,6,12,6s6.17,2.29,7.9,6C18.17,15.71,15.17,18,12,18ZM12,8a4,4,0,1,0,4,4A4,4,0,0,0,12,8Zm0,6a2,2,0,1,1,2-2A2,2,0,0,1,12,14Z"/></svg>
							</a>
							<a href="#" class="main__table-btn main__table-btn--edit">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22,7.24a1,1,0,0,0-.29-.71L17.47,2.29A1,1,0,0,0,16.76,2a1,1,0,0,0-.71.29L13.22,5.12h0L2.29,16.05a1,1,0,0,0-.29.71V21a1,1,0,0,0,1,1H7.24A1,1,0,0,0,8,21.71L18.87,10.78h0L21.71,8a1.19,1.19,0,0,0,.22-.33,1,1,0,0,0,0-.24.7.7,0,0,0,0-.14ZM6.83,20H4V17.17l9.93-9.93,2.83,2.83ZM18.17,8.66,15.34,5.83l1.42-1.41,2.82,2.82Z"/></svg>
							</a>
							<a href="#modal-delete" class="main__table-btn main__table-btn--delete open-modal" data-item-id="${itemId}">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M10,18a1,1,0,0,0,1-1V11a1,1,0,0,0-2,0v6A1,1,0,0,0,10,18ZM20,6H16V5a3,3,0,0,0-3-3H11A3,3,0,0,0,8,5V6H4A1,1,0,0,0,4,8H5V19a3,3,0,0,0,3,3h8a3,3,0,0,0,3-3V8h1a1,1,0,0,0,0-2ZM10,5a1,1,0,0,1,1-1h2a1,1,0,0,1,1,1V6H10Zm7,14a1,1,0,0,1-1,1H8a1,1,0,0,1-1-1V8H17Zm-3-1a1,1,0,0,0,1-1V11a1,1,0,0,0-2,0v6A1,1,0,0,0,14,18Z"/></svg>
							</a>
						</div>
					</td>
				</tr>
			`;
			tbody.append(row);
		});
	}

	if (window.location.pathname.includes('catalog.html')) {
		loadCatalogItems();

		// Handle delete button click
		$(document).on('click', '.main__table-btn--delete', function(e) {
			e.preventDefault();
			var itemId = parseInt($(this).attr('data-item-id'));
			if (itemId && confirm('Are you sure you want to delete this item?')) {
				var catalogItems = JSON.parse(localStorage.getItem('catalogItems') || '[]');
				catalogItems = catalogItems.filter(item => (item.id || 0) !== itemId);
				localStorage.setItem('catalogItems', JSON.stringify(catalogItems));
				loadCatalogItems();
			}
		});
	}

	/*==============================
	Add Item Form Submit
	==============================*/
	if (window.location.pathname.includes('add-item.html')) {
		$('.form__btn').on('click', function(e) {
			e.preventDefault();

			var title = $('.form__content input[placeholder="Title"]').val();
			var description = $('.form__content textarea').val() || '';
			var releaseYear = $('.form__content input[placeholder="Release year"]').val() || '';
			var runningTime = $('.form__content input[placeholder="Running timed in minutes"]').val() || '';
			var quality = $('#quality').val() || '';
			var age = $('.form__content input[placeholder="Age"]').val() || '';
			var country = $('#country').val() || [];
			var genre = $('#genre').val() || [];
			var itemType = $('input[name="type"]:checked').val() || 'Movie';
			var videoLink = $('.form__group--link input').val() || '';
			var coverImage = $('#form__img').attr('src');
			var thumbnailImage = $('#form__thumbnail').attr('src');

			if (!title) {
				alert('Please enter a title');
				return;
			}

			var newItem = {
				title: title,
				description: description,
				releaseYear: releaseYear,
				runningTime: runningTime,
				quality: quality,
				age: age,
				country: country,
				genre: genre,
				itemType: itemType,
				videoLink: videoLink,
				coverImage: coverImage,
				thumbnailImage: thumbnailImage,
				category: Array.isArray(genre) && genre.length > 0 ? genre[0] : 'Other'
			};

			// Send POST request to backend
			fetch('/api/catalog/items', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(newItem)
			})
			.then(response => response.json())
			.then(data => {
				alert('Item added successfully!');
				// Clear form
				$('.form__content input[placeholder="Title"]').val('');
				$('.form__content textarea').val('');
				$('.form__content input[placeholder="Release year"]').val('');
				$('.form__content input[placeholder="Running timed in minutes"]').val('');
				$('.form__content input[placeholder="Age"]').val('');
				$('.form__group--link input').val('');
				$('#form__img').attr('src', '#');
				$('#form__thumbnail').attr('src', '#');
				$('#form__img-upload').val('');
				$('#form__thumbnail-upload').val('');
				$('#quality').val(null).trigger('change');
				$('#country').val(null).trigger('change');
				$('#genre').val(null).trigger('change');
				$('input[name="type"][value="Movie"]').prop('checked', true);
			})
			.catch(error => {
				console.error('Error adding item:', error);
				alert('Error adding item. Please try again.');
			});
		});
	}

});
