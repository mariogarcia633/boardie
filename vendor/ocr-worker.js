// Envoltorio del worker de Tesseract: sirve el idioma desde un archivo propio de Boardie
const _fetch = self.fetch.bind(self);
self.fetch = (u, o) => _fetch(String(u).replace(/spa\.traineddata\.gz$/, 'spa-lang.wasm'), o);
importScripts('worker.min.js');
