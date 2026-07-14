import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/client';
import ImageUpload from '../components/common/ImageUpload';
import { useAuth } from '../context/AuthContext';
export default function ProfilePage() {
  const { user, setUser } = useAuth(); const [form, setForm] = useState({ name: user.name, phone: user.phone || '', bio: user.bio || '', address: user.address || '', profilePhoto: user.profilePhoto || '' });
  const submit = async (e) => { e.preventDefault(); try { const { data } = await api.put('/users/profile', form); setUser(data.user); toast.success('Profile updated'); } catch (error) { toast.error(error.message); } };
  return <section className="section page-top"><div className="container profile-grid"><aside className="profile-card">{form.profilePhoto ? <img className="avatar-image large" src={form.profilePhoto} alt={user.name}/> : <div className="avatar large">{user.name[0]}</div>}<h2>{user.name}</h2><p>{user.email}</p><span className="status published">{user.role}</span></aside><form className="event-form profile-form" onSubmit={submit}><div className="page-title left"><h1>Edit profile</h1><p>Keep your community identity up to date.</p></div><ImageUpload value={form.profilePhoto} onChange={(profilePhoto) => setForm({ ...form, profilePhoto })} type="profile-photo" label="Choose profile photo"/><div className="form-row"><label>Full name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}/></label><label>Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}/></label></div><label>Bio<textarea rows="4" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })}/></label><label>Address<input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}/></label><button className="button">Save profile</button></form></div></section>;
}
