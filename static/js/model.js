// Menjalankan Python (Pyodide) di browser agar pra-pemrosesan sama dengan notebook.
let modelReady;

async function loadModel() {
  const get = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Gagal memuat ${url}`);
    return response;
  };
  if (typeof loadPyodide !== 'function') throw new Error('Gagal memuat Pyodide. Periksa koneksi internet.');
  const pyodide = await loadPyodide();
  pyodide.unpackArchive(await (await get('py/lib.zip')).arrayBuffer(), 'zip', { extractDir: '/app' });
  pyodide.FS.writeFile('/app/inference.py', await (await get('py/inference.py')).text());
  pyodide.runPython("import sys; sys.path.insert(0, '/app')");
  const inference = pyodide.pyimport('inference');
  inference.load(await (await get('model/myorbit.json')).text());
  return inference;
}

async function predictMyOrbit(text) {
  if (!modelReady) modelReady = loadModel().catch((error) => { modelReady = null; throw error; });
  return JSON.parse((await modelReady).predict(text));
}
