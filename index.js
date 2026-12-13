const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/explore.html', { root: __dirname });
});

// API endpoint to fetch artworks from the MET API based on a search term//
app.get('/api/artworks', async (req, res) => {
  const searchTerm = req.query.q;
  
  if (!searchTerm) {
    return res.status(400).json({ error: 'Search term is required' });
  }
  console.log(`Searching for artworks with term from MET: ${searchTerm}`);

 const apiUrl = `https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&medium=Paintings&q=${encodeURIComponent(searchTerm)}`;

 try {
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      res.status(502).json({ error: 'Failed to fetch artworks from MET API' });
      return;
    }

    const data = await response.json();
    
    if (!data.objectIDs || data.objectIDs.length === 0) {
      res.status(404).json({ error: 'No artworks found for the given search term' });
      return;
    }
    
    const objectIDs = data.objectIDs.slice(0, 40);
    const artworks = [];

    for (const objectID of objectIDs) {
    const artworksResponse = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`);

    if (!artworksResponse.ok) {
      continue; // Skip this objectID if the fetch fails
    }

    const artworkData = await artworksResponse.json();

    if (artworkData.primaryImageSmall) {
        artworks.push(artworkData);
  }
    }
    res.json(artworks);
  }
    catch (error) {
      console.error('Error fetching artworks:', error);
      res.status(500).json({ error: 'error' });
  }
} );

app.get('/api/galleries', async (req, res) => {
  console.log('Attempting to get all Galleries');

  const { data, error } = await supabase.from('galleries').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve galleries',
    });
  } else {
    console.log(`Recieved Galleries: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

////
app.post('/api/galleries', async (req, res) => {
  console.log('Attempting to creat gallery');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const galleryName = req.body.name;
 

  if (!galleryName || !galleryName.trim()) {
    console.log(`Gallery Name: ${galleryName} is Invalid`);
    res.statusCode = 400;
    res.json({
      message: `${galleryName} is not a valid, enter name`,
    });
    return;
  }

  const { data, error } = await supabase
    .from('galleries')
    .insert([
      {
        name: galleryName.trim() },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'Could not create gallery' });
  } else {
    console.log(`Created Gallery: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

////

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});


