# Art Explorer - Developer Manual
This manual provides technical information for future developers who want to install, maintain, or improve Art Explorer.

Art Explorer was developed using the INST377 Week 13 Sample Application as a starting template.

## Instalation & Dependencies
Application built with HTML, CSS, JavaScript, Node.js, Express, and Supabase. It retrieves artwork information from The Metropolitan Museum of Art Collection API.

### Instalation
1. Install [Node.js](https://nodejs.org/en/download)
2. Clone repository.
3. Open the project folder in VS Code or another code editor.
4. Run ```npm install``` in the terminal to install the required packages.

### Dependencies & Libraries 

- **Express.js:** Handles backend API endpoints and serves the application.
- **Supabase JavaScript Client:** Connects the application to the Supabase database. *Its in index.js; better not touch that*
- **dotenv:** Loads environment variables.
- **body-parser:** Processes JSON request bodies.
- **nodemon:** Restarts the local server during development.
- **Swiper.js:** Displays community galleries in a carousel.
- **GLightbox:** Displays enlarged artwork images.

Swiper.js and GLightbox are included in the frontend through CDN links.

**!!!** The required dependencies are already listed in the package.json file, which was originally provided as part of the INST377 Week 13 Sample Application. Future developers can continue using this file after updating the project information, such as the name, description, and repository details. *Running npm install will install the necessary dependencies*

### Environment Variables 
Create a .env file in the main project directory and add:

**SUPABASE_URL** — URL of the Supabase project.

**SUPABASE_KEY** — API key used by the backend to access Supabase.


### Database Structure
Art Explorer uses 2 Supabase table

**Table 1** galleries

Stores information about galleries

Columns:

- **id** - Unique gallery ID
- **name** - Gallery name
- **created_at** - Date and time the gallery was created

**Table 2** saved_artworks

Stores artworks added to community

Columns:
- **id** - Unique saved record ID
- **gallery_id** - ID of the gallery containing the saved artwork
- **artwork_id** - Artwork ID from the museum API
- **museum** - Name of the museuum
- **title** - Artwork title
- **artists** - Artwork Artist's name
- **image_url** - Artwork image URL
- **created_at** - Date and time the artwork was saved

## Running the Application
After installing the dependencies and configuring the .env file, run the following command in the terminal:

```npm run start```

The application starts a local Node.js server using nodemon.

Open the following address in a web browser:

[http://localhost:3000](http://localhost:3000)

**!!!** The backend is defined in index.js, which handles API requests, the Supabase connection, and serving the frontend files.

### Project Structure
| File  | Purpose |
| ------------- | ------------- |
| public/about.html  | About Page, information about the application  |
| public/explore.html  | Explore Page   |
| public/explore.js  | Artwork search and saving functionality  |
| public/galleries.html  | Community Galleries page  |
| public/galleries.js | Gallery creation and artwork display functionality  |
| public/style.css  | Application overall styling |
| README.md  | General Project documentation |
| index.js  | Express server, API endpoints and Supabase connection  |
| package.json  | Project information and dependencies |
| vercel.json  | Vercel deployment information / configuration |

### Deployment
Deployed using Vercel.
Vercel project must also have the required Supabase environment variables configured.

[ArtExplorer](https://art-explorer-weld.vercel.app/)

## Testing

App tested manually during development and after deployment.

### Manuel Testing

- **Artwork Search** - Different keywords are entered on the explore page, and it is checked whether artwork results are displayed.
- **Glightbox** - The artwork images were clicked to confirm that enlarged images could be viewed.
- **Gallery Retrieval** - The galleries page was opened and checked to see if any of the available galleries from Supabase had loaded.
- **Gallery Creation** - A new gallery was created and checked to see if it appeared in both lists (Supabase and UI).
- **Saving Artworks** - An artwork was added to the gallery and checked to see if it was visible when viewing the gallery.
- **Page Navigation** - Navigating between the Explore, Galleries, and About pages was seamless.

### Browser Testing
The application was primarily developed and tested using Google Chrome on a desktop computer. It was also tested on Safari on an iOS device. The main functions worked, although some layout elements were not perfectly aligned on the mobile screen.

## API Endpoint

### GET /api/artworks

``` javascript
app.get('/api/artworks') 
```
**What is doing:** Search for artworks using MET API.
**Parameter:** q

Example request:

``` 
GET /api/artworks?q=women
```
The backend sends a search request to The MET API and retrieves artwork details for up to 200 matching artwork IDs.

Only artworks with an available primaryImageSmall URL are included in the response.

The endpoint returns a JSON array containing artwork information.

If no matching artworks are found, it returns a 404 response. A missing search term returns a 400 response.


### GET /api/galleries
``` javascript
app.get('/api/galleries')
```
**What is doing:** Retrieve all galleries from Supabase.

Example request:
```
GET /api/galleries
```
The endpoint reads data from the *galleries *table and returns the gallery records as JSON.

This endpoint is used to display available galleries and populate the gallery selection menu.


### POST /api/galleries

``` javascript
app.post('/api/galleries')
```
**What is doing:** Creates new gallery.

Example request: 
```
POST /api/galleries
```

**But** JSON field name is required 

The backend checks that a valid gallery name was provided, removes unnecessary spaces, and inserts the new gallery into the galleries table.

The created gallery information is returned as JSON.


### Get /api/saved-artworks

``` javascript
app.get('/api/saved-artworks')
```
**What is doing:** Retrieve artworks saved in a selected gallery.

**Parameter:**  gallery_id

Example request:
```
GET /api/saved-artworks?gallery_id=1
```

The backend uses the provided gallery ID to retrieve matching records from the saved_artworks table.

Results are ordered by their record IDs in ascending order.

This endpoint is used to display saved artworks and retrieve images for gallery covers.


### POST /api/saved-artworks

``` javascript
app.post('/api/saved-artworks')
```
**What is doing:** Sves a selected artwork to an existing gallery.

Example request:
```
POST /api/saved-artworks
```
The backend checks that the gallery ID, artwork ID, and image URL are provided.

It then inserts the artwork information into the saved_artworks table and returns the saved record as JSON.

## Development Decisions and Changes
### Museum API Selection & Struggle
The original project plan included two museum APIs: The Metropolitan Museum of Art and the Art Institute of Chicago.

Both APIs were implemented during development. Although the Art Institute of Chicago API could return artwork metadata, image requests returned 403 Forbidden errors when we tried to display artwork images in the local application.

Because displaying artwork images is an important part of Art Explorer, the project was simplified to use only The MET Collection API.

### Authentication and Gallery Owenership 
The original plan also included user registration, login, and private galleries.

Supabase Authentication was implemented and tested during development. However, the application was redesigned as a public community gallery platform.

Visitors can now create galleries and save artworks without registering or logging in.

This change simplified the application and allowed development to focus on artwork discovery and community collections.

The application currently does not support private galleries or individual gallery ownership.

## Known Issues and Limitations

- **Search Performance** - Artwork searches can take time since the application retrieves individual artwork information for up to 200 matching IDs.
- **External Dependency** - Search function depends on the MET Collection API. Temporary API errors, unavailable artwork information, or missing images can affect search results.
- **Error Handling** - Some API errors may require users to refresh the page and try again.
- **Responsive Design** - The main features work on iOS Safari, but the layout is primarily designed for desktop browsers.
- **Owenership / Managment** - The current version does not include authentication or gallery ownership. Visitors can create and contribute to shared galleries, but cannot manage private collections. Only the Platform Admin is able to delete any records and galleries


## Future Development

- **Search Performance** - Reduce loading times and improve the handling of external API requests. Multiple "Result Pages" would be better.
- **Responsive Design** - Optimize artwork cards, galleries, and navigation for smaller screens.
- **Authentication** - Allow users to create accounts and log in.
- **Owenership** - Allow users editing, renaming, or deleting galleries and saved artworks.
- **Additional Museum APIs** - Investigate the image-access issues encountered with the Art Institute of Chicago API or explore other museum collections.
- **Improve Error Handiling** - Display clearer messages and provide better recovery options when API requests fail.

## Development Resources and Referances

### Aplication & Database
- [The Metropolitan Museum of Art Collection](https://metmuseum.github.io/)
- [Week 13 Sample Application](https://github.com/anmoldash98/inst377-week13-sampleapp-fa26/blob/main/public/Customers.js)
- [GeeksforGeeks](https://www.geeksforgeeks.org/web-tech/express-js-req-query-property/)
- [Supabase]()
- [Supabase](https://supabase.com/docs/reference/javascript/using-filters-rangelte)

### FrontEnd Libraries
- [Swiper.js](https://swiperjs.com/get-started#use-swiper-from-cdn)
- [GLightbox](https://github.com/biati-digital/glightbox)
- [Font Awesome](https://fontawesome.com/v4/get-started/)

### Styling, Design, Inspration
- [W3Schools](https://www.w3schools.com/css/css_grid_container.asp)
- [W3Schools](https://www.w3schools.com/css/default.asp)
- [Color Hunt](https://colorhunt.co/palettes/vintage)
- [Uiverse](https://uiverse.io/)
- [StackOverFlow](https://stackoverflow.com/questions/76861729/how-can-i-create-a-search-bar-that-will-search-my-website-pages)
- [Font Awesome](https://fontawesome.com/icons/classic/solid/magnifying-glass?cv=auto&pc=hsla%28103%2C%2013%25%2C%2055%25%2C%201.00%29&sc=hsla%28103%2C%2013%25%2C%2055%25%2C%200.4%29)
- [CSS Buttons](https://www.css-buttons.com/buttons/175/hover-animated-background-button-with-icon)
- [SheCodes](https://www.shecodes.io/athena/4642-how-to-style-buttons-and-a-search-bar-with-css)
- [CSS Scan](https://getcssscan.com/css-buttons-examples)
- [Youtube](https://www.youtube.com/watch?v=AF6vGYIyV8M)
- [Icon](https://mdbootstrap.com/docs/vue/content-styles/icons/)



