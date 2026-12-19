const FOLDER_ID = '';

function doGet() {
  let result;
  try {
    const files = DriveApp.getFolderById(FOLDER_ID).getFilesByType(MimeType.JPEG);
    const photos = [];
    while (files.hasNext()) {
      const file = files.next();
      if (file.isTrashed()) continue;
      photos.push({ id: file.getId(), name: file.getName() });
    }
    result = { photos: photos };
  } catch (err) {
    result = { error: String(err.message || err) };
  }
  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}
