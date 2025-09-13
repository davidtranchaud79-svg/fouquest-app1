export const CONFIG = {
  BASE_URL: 'https://script.google.com/macros/s/AKfycbw4f8k9eWG2g4PBdPipwwhypajRwPijfjnc69Y0gNitC1C1Odztk9pxAp7Q4VXFI7_dFQ/exec',
  API_KEY: ''
};

export async function request(path, opts={}) {
  const url = CONFIG.BASE_URL + path;
  const headers = { 'Content-Type': 'application/json' };
  if (CONFIG.API_KEY) headers['X-API-Key'] = CONFIG.API_KEY;
  const res = await fetch(url, { ...opts, headers });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function config() { 
  return request('/config'); 
}
