let selectedArtworkID = null;
let selectedArtworkTitle = null;
let selectedArtworkImage = null;
let selectedArtworkArtist = null;


async function searchArtworks(){
  const searchTerm = document.getElementById('search-input').value.trim();
  const resultContainer = document.getElementById('art-results'); /// clear
  resultContainer.innerHTML =' ';

  if (!searchTerm) {
    alert('Please enter a Search Term.');
    return;
  }

  
  await fetch (`/api/artworks?q=${encodeURIComponent(searchTerm)}`)
  .then((result) => result.json())
  .then((resultJson) => {
      console.log(`Result from MET`, resultJson);

      if (resultJson.error === 'No artworks found for the given search term') {
    alert('No artworks found. Please try another search term.');
    return; }

      if (resultJson.error) {
          console.log('MET API Error:', resultJson.error);
          return; }

        if (resultJson.length === 0) {
            resultContainer.textContent = 'No artworks with available images were found.';
            return; }

      resultJson.forEach((artwork) => {
    addArtWorkCard(
      artwork.primaryImageSmall,
      artwork.title,
      artwork.artistDisplayName,
      'The MET',
      artwork.objectID
    );
                                    });  
    
    Explorelightbox.reload();                          
       });
  }

  function addArtWorkCard(imageURL, title, artist, museum, Id){
    const resultContainer = document.getElementById('art-results');

    const artworkCard = document.createElement('div');
      artworkCard.className = 'artwork-card';

    const artworkImg = document.createElement('img');
      artworkImg.src = imageURL;

    const glightboxGall = document.createElement('a') 
     glightboxGall.href = imageURL;
     glightboxGall.setAttribute('data-description', artist);
     glightboxGall.className = 'glightbox';

    const artworkTitle = document.createElement('h3');
      artworkTitle.textContent = title;

    const artworkArtist = document.createElement('p');
      artworkArtist.textContent = artist;

    const artworkMuseum = document.createElement('p');
      artworkMuseum.textContent = museum;

    const addGallerybutton = document.createElement('button');
      addGallerybutton.className = 'add-gallery-button';
      addGallerybutton.textContent = 'Add to gallery';

      addGallerybutton.onclick = function() {
        selectedArtworkID = Id;
        selectedArtworkTitle = title;
        selectedArtworkImage = imageURL;
        selectedArtworkArtist = artist;

        document.getElementById('add-to-gallery-popup').style.display = 'flex';
        loadGalleriesOptions();
      };

    artworkCard.appendChild(glightboxGall);  
    glightboxGall.appendChild(artworkImg);
    artworkCard.appendChild(artworkTitle);
    artworkCard.appendChild(artworkArtist);
    artworkCard.appendChild(artworkMuseum);
    artworkCard.appendChild(addGallerybutton);

    resultContainer.appendChild(artworkCard);
  }
  const Explorelightbox = GLightbox();


async function loadGalleriesOptions() {
  await fetch ('api/galleries')
    .then((result) => result.json())
    .then((resultJson) => {
      const gallerySelect = document.getElementById('select-gallery');
      gallerySelect.innerHTML = '<option value=""> Select a Gallery</option>';

      resultJson.forEach((gallery) => {
        const option = document.createElement('option');
        option.value = gallery.id;
        option.textContent = gallery.name;

        gallerySelect.appendChild(option)
    });
});
}


async function addToGallery(){ 
  const selectedGalleryId = document.getElementById(`select-gallery`).value;

  if (selectedGalleryId === ''){
    alert('Please select a gallery!');
    return;
  }

  console.log('Artist being saved:', selectedArtworkArtist);
  await fetch(`api/saved-artworks`, {
    method: 'POST',
    body: JSON.stringify({
      gallery_id: selectedGalleryId,
      artwork_id: selectedArtworkID,
      museum: 'The MET',
      title: selectedArtworkTitle, 
      artist: selectedArtworkArtist,
      image_url: selectedArtworkImage, 
    }),

    headers: {
      'content-type': 'application/json',
    },
  }).then((result) => result.json());

  closeAddSellection()
}


function closeAddSellection() {
        document.getElementById('add-to-gallery-popup').style.display = 'none';
      }














