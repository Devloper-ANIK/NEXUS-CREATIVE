// Replace this adapter to use a future REST API without changing components.
export async function loadContent(path) {
  const response = await fetch(`/assets/data/${path}`, {credentials: 'same-origin'});
  if (!response.ok) throw new Error('Content is temporarily unavailable. Please try again.');
  return response.json();
}
export const getServices = () => loadContent('services.json');
export const getProjects = async (service) => {
  if (!/^[a-z0-9-]+$/.test(service)) return [];
  return loadContent(`portfolio/${service}.json`);
};
