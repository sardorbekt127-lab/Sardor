// This service handles file uploads.
// In a real production app, you would request a "Presigned URL" from your backend
// and then upload the file directly to AWS S3, Google Cloud Storage, or Cloudflare R2.

export interface UploadResult {
  url: string;
  size: string;
  filename: string;
}

/**
 * Formats bytes into human readable string (KB, MB, GB)
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Uploads a file to the configured cloud storage.
 */
export const uploadFileToCloud = async (file: File, onProgress: (progress: number) => void): Promise<UploadResult> => {
  console.log(`Starting upload for: ${file.name}`);

  // --- REAL WORLD IMPLEMENTATION (AWS S3 / R2) EXAMPLE ---
  /*
  // 1. Get Presigned URL from your Backend API
  const { uploadUrl, publicUrl } = await fetch('/api/get-upload-url', {
     method: 'POST',
     body: JSON.stringify({ filename: file.name, type: file.type })
  }).then(res => res.json());

  // 2. Upload directly to Cloud (S3)
  await new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', uploadUrl);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        const percentComplete = (e.loaded / e.total) * 100;
        onProgress(percentComplete);
      }
    };
    xhr.onload = () => {
      if (xhr.status === 200) resolve(true);
      else reject(new Error('Upload failed'));
    };
    xhr.send(file);
  });
  
  return {
     url: publicUrl,
     size: formatFileSize(file.size),
     filename: file.name
  };
  */

  // --- SIMULATION (For this Demo) ---
  // Simulates a network upload with progress
  return new Promise((resolve) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress > 100) progress = 100;
      
      onProgress(progress);

      if (progress === 100) {
        clearInterval(interval);
        // Return a mock "Cloud" URL. 
        // In a real app, this is the https://your-bucket.s3.amazonaws.com/file.apk
        resolve({
          url: `https://cdn.example.cloud/downloads/${file.name.replace(/\s+/g, '-').toLowerCase()}`,
          size: formatFileSize(file.size),
          filename: file.name
        });
      }
    }, 200); // Speed of simulation
  });
};