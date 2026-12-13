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
  slidesPerView: "auto",
  direction: 'horizontal',
  spaceBetween: 5,
  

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


function viewGallery(galleryId, galleryName){
      console.log('selected gallery:', galleryId);

      document.getElementById('view-gallery-title').textContent = galleryName
      document.getElementById('view-gallery-popup').style.display = 'flex';
}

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

  
        const galleryName = document.createElement('h3')
         galleryName.textContent = gallery.name;

         const viewButton = document.createElement('button');
          viewButton.className = 'view-gallery-button'
          viewButton.innerHTML = '<i class="fa fa-eye" aria-hidden="true"></i> View Gallery ';

        viewButton.onclick = function() {
          viewGallery(gallery.id, gallery.name);
        };

        galleryList.appendChild(gallerySlide)
        gallerySlide.appendChild(galleryCard)
        galleryCard.appendChild(galleryName);
        galleryCard.appendChild(viewButton);
      });

      gallerySwiper.update();
    });
}

window.onload = loadGalleries;