function openCreateGalleryPopup(){
    document.getElementById('create-gallery-popup').style.display = 'flex';
}

function closeCreateGalleryPopup(){
    document.getElementById('create-gallery-popup').style.display = 'none';
}


async function saveGallery() {
  const galleryName = document.getElementById('gallery-name-input').value.trim();

    /// alert!!!!!! different then restraction 
    if (galleryName === '') {  
        alert('Please enter a gallery name.');
        return;
    }

    console.log(`Attempting to save Gallery: ${galleryName}`);

    const response = await fetch('/api/galleries', {
      method: 'POST',
      body: JSON.stringify({
        name: galleryName,
      }),

        headers: {
          'content-type': 'application/json',
    }, 
  }).then((result) => result.json());

    closeCreateGalleryPopup();
    document.getElementById('gallery-name-input').value = '';

    await loadGalleries();
  }


const gallerySwiper = new Swiper('.swiper', {
  // Optional parameters
  slidesPerView: "2",
  direction: 'horizontal',
  spaceBetween: 3,
  

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});


async function viewGallery(galleryId, galleryName){
      console.log('selected gallery:', galleryId);

      document.getElementById('view-gallery-title').textContent = galleryName
      document.getElementById('view-gallery-popup').style.display = 'flex';

      const galleryUI = document.getElementById('what-gallery-have');
      galleryUI.innerHTML = ' ';

    await fetch(`/api/saved-artworks?gallery_id=${galleryId}`)
    .then((result) => result.json())
    .then((resultJson) => {
      console.log(`Saved Artwork`, resultJson);
     
      resultJson.forEach((artwork) => {
          const artworkCard = document.createElement('div');
            artworkCard.className = 'saved-artworks-card';

          const savedArtworkImg = document.createElement('img');
            savedArtworkImg.src = artwork.image_url;

          const glightboxGall = document.createElement('a') 
          glightboxGall.href = artwork.image_url;
          glightboxGall.setAttribute('data-description', artwork.artist);
          glightboxGall.className = 'glightbox';


          const artworkTitle = document.createElement('h3');
          artworkTitle.textContent = artwork.title;

          galleryUI.appendChild(artworkCard);
          artworkCard.appendChild(glightboxGall);
          glightboxGall.appendChild(savedArtworkImg);
          artworkCard.appendChild(artworkTitle);

          lightbox.reload()
        });
      });
}
  const lightbox = GLightbox();

function closeViewGallery() {
      document.getElementById('view-gallery-popup').style.display = 'none';
}


async function loadGalleries(){
  await fetch ('/api/galleries')
 .then((result) => result.json())
    .then((resultJson) => {
      console.log('Community Galleries:', resultJson);

      const galleryList = document.getElementById('gallery-list')
      galleryList.innerHTML = '';

      resultJson.forEach((gallery) => {
        const gallerySlide = document.createElement('div')
        gallerySlide.className = 'swiper-slide';

        const galleryCard = document.createElement('div')
        galleryCard.className = 'gallery-card';
       
        //// show first img as cover
        const galleryCover = document.createElement('img')
        galleryCover.style.display = 'none';
        galleryCover.alt = gallery.name;
  
        const galleryName = document.createElement('h3')
         galleryName.textContent = gallery.name;

         const viewButton = document.createElement('button');
          viewButton.className = 'view-gallery-button'
          viewButton.innerHTML = '<i class="fa fa-eye" aria-hidden="true"></i> View Gallery ';

        viewButton.onclick = function() {
          viewGallery(gallery.id, gallery.name);
        };

        galleryList.appendChild(gallerySlide);
        gallerySlide.appendChild(galleryCard);
        galleryCard.appendChild(galleryCover);
        galleryCard.appendChild(galleryName);
        galleryCard.appendChild(viewButton);

      fetch(`/api/saved-artworks?gallery_id=${gallery.id}`)
        .then((result) => result.json())
        .then((artworks) => {
          if (artworks.length > 0) {
            galleryCover.src = artworks[0].image_url;
            galleryCover.style.display = 'block';
          }
        });

      gallerySwiper.update();
    });
  });
}

window.onload = loadGalleries;