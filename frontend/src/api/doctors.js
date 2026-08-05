
import { API_BASE_URL } from './config';

export async function getDoctors() {
  const res = await fetch(`${API_BASE_URL}/doctors`);
  if (!res.ok) throw new Error('Failed to fetch doctors');
  return res.json();
}

export async function createDoctor(data) {
  const res = await fetch(`${API_BASE_URL}/doctors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create doctor');
  return res.json();
}

export async function updateDoctor(id, data) {
  const res = await fetch(`${API_BASE_URL}/doctors/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update doctor');
  return res.json();
}

export async function deleteDoctor(id) {
  const res = await fetch(`${API_BASE_URL}/doctors/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete doctor');
  return res.json();
}