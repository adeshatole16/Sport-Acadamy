// small helper utilities for future API calls. currently mock only.
export async function fakeFetch(result, delay = 500) {
  return new Promise(res => setTimeout(()=>res(result), delay));
}
