/**
 * Connects your Google Drive folders to your portfolio website.
 *
 * 1. Run "setup" once. It makes the folders in your Drive.
 * 2. Deploy > New deployment > Web app
 *    Execute as: Me      Who has access: Anyone
 * 3. Copy the address that ends in /exec
 *
 * The website can only see names and IDs of pictures and videos inside
 * the "Portfolio website" folder. It cannot change or delete anything.
 */
const MAIN = 'Portfolio website';
const FOLDERS = ['Social posts', 'YouTube thumbnails', 'Book covers', 'Standees',
  'Photo manipulation', 'Vector art', 'Videos 16x9', 'Videos 9x16'];
const PICTURES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

function setup() {
  const store = PropertiesService.getScriptProperties();
  let main = null;
  const id = store.getProperty('MAIN_ID');
  if (id) {
    try { main = DriveApp.getFolderById(id); if (main.isTrashed()) main = null; } catch (e) { main = null; }
  }
  if (!main) {
    main = DriveApp.createFolder(MAIN);
    store.setProperty('MAIN_ID', main.getId());
  }
  // Anyone with the link can view, so clients can see the pictures on your site.
  main.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  FOLDERS.forEach(function (name) {
    if (!main.getFoldersByName(name).hasNext()) main.createFolder(name);
  });
  CacheService.getScriptCache().remove('list');
  console.log('Done. Your folder: ' + main.getUrl());
}

function doGet() {
  const cache = CacheService.getScriptCache();
  let text = cache.get('list');
  if (!text) {
    try {
      text = JSON.stringify({ folders: readFolders() });
      // Remembered for one minute, so many visitors don't slow it down.
      try { cache.put('list', text, 60); } catch (e) { /* list too long to remember */ }
    } catch (e) {
      text = JSON.stringify({ error: 'Run setup first, then try again.' });
    }
  }
  return ContentService.createTextOutput(text).setMimeType(ContentService.MimeType.JSON);
}

function readFolders() {
  const main = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty('MAIN_ID'));
  const out = [];
  const folders = main.getFolders();
  while (folders.hasNext()) {
    const folder = folders.next();
    const list = [];
    const files = folder.getFiles();
    while (files.hasNext()) {
      const f = files.next();
      const type = f.getMimeType();
      const video = type.indexOf('video/') === 0;
      if (video || PICTURES.indexOf(type) >= 0) {
        list.push({ id: f.getId(), name: f.getName(), video: video, at: f.getDateCreated().getTime() });
      }
    }
    list.sort(function (a, b) { return b.at - a.at; });
    out.push({ name: folder.getName(), files: list.map(function (x) { return { id: x.id, name: x.name, video: x.video }; }) });
  }
  out.sort(function (a, b) { return a.name.localeCompare(b.name); });
  return out;
}
