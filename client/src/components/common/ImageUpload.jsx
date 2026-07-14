import { useState } from 'react';
import { ImagePlus, LoaderCircle, UploadCloud } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../api/client';

export default function ImageUpload({ value, onChange, type = 'event-banner', label = 'Upload image' }) {
  const [uploading, setUploading] = useState(false);
  const upload = async (file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return toast.error('Image must be smaller than 5MB');
    const body = new FormData(); body.append('image', file); setUploading(true);
    try { const { data } = await api.post(`/uploads/${type}`, body); onChange(data.url); toast.success('Image uploaded'); }
    catch (error) { toast.error(error.message); }
    finally { setUploading(false); }
  };
  return <div className="image-upload"><div className="image-preview">{value ? <img src={value} alt="Upload preview"/> : <ImagePlus/>}</div><label className="upload-button">{uploading ? <LoaderCircle className="spin"/> : <UploadCloud/>}<span>{uploading ? 'Uploading...' : label}</span><input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => upload(event.target.files[0])} disabled={uploading}/></label><small>JPG, PNG or WebP · maximum 5MB</small></div>;
}
