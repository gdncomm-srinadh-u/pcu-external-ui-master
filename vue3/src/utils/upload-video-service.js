const getFileFromObjectURL = async function (objectURL) {
  try {
    // Fetch the data from the object URL
    const response = await fetch(objectURL);
    // Convert the response to a blob
    const blob = await response.blob();

    // Optionally create a File from the blob if you need a File object
    // const file = new File([blob], 'filename.mp4', { type: blob.type });

    return blob; // or return file if you created a File object
  } catch (error) {
    /* istanbul ignore next */
    console.error('Error retrieving file from object URL:', error);
    /* istanbul ignore next */
    return null;
  }
}

const getFileDataFromObjectURL = async function (objectURL) {
  const fileBlob = await getFileFromObjectURL(objectURL)
  try {
    const fileData = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
      reader.readAsArrayBuffer(fileBlob)
    })
    return fileData
  } catch (error) {
    console.error('Error retrieving file data from object URL:', error);
    /* istanbul ignore next */
    return null;
  }
}
const sanitizeVideoName = filename => {
  if (!filename) {
    return ''
  } 
  return filename.replace(/[^a-zA-Z0-9-.]/g, '_')  
}

const uploadVideoService = {
  getFileDataFromObjectURL,
  sanitizeVideoName
}

export default uploadVideoService