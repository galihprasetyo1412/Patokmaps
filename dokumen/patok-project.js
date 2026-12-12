/* Patok Maps: pembaca dan penulis berkas proyek (.patok) versi 1.0.0.
   Bergantung pada inti Patok Maps (core.js): geoToGeoJSON, parseGeoJSON, analyzeLayer, geoCrs, listZip, crc32.
   Kontainer .patok adalah berkas ZIP: project.json, layers/*.geojson, tables/*.csv (opsional), media/* (opsional). */
const PATOK_SCHEMA_VERSION = '1.0.0';
const PATOK_SCHEMA = {"$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://patokmaps.web.id/schema/patok-project-1.0.0.json", "title": "Patok Maps: manifes proyek (project.json)", "description": "Manifes berkas proyek .patok versi 1.0.0. Pembaca harus memaafkan properti yang tidak dikenal; penulis harus mengikuti skema ini.", "type": "object", "required": ["format", "schemaVersion", "id", "name", "createdAt", "updatedAt", "layers"], "properties": {"format": {"const": "patok-project"}, "schemaVersion": {"type": "string", "pattern": "^\\d+\\.\\d+\\.\\d+$"}, "id": {"$ref": "#/$defs/id"}, "name": {"type": "string", "minLength": 1, "maxLength": 120}, "description": {"type": "string", "maxLength": 2000}, "createdAt": {"$ref": "#/$defs/timestamp"}, "updatedAt": {"$ref": "#/$defs/timestamp"}, "rev": {"type": "integer", "minimum": 1, "description": "Naik satu setiap penyimpanan. Dipakai untuk mendeteksi versi terbaru saat pertukaran."}, "app": {"type": "object", "properties": {"name": {"type": "string"}, "version": {"type": "string"}, "platform": {"enum": ["web", "android", "desktop", "lainnya"]}, "deviceId": {"type": "string", "pattern": "^[A-Za-z0-9_-]{6,64}$", "description": "Pengenal acak perangkat, bukan data pribadi."}}, "additionalProperties": false}, "settings": {"$ref": "#/$defs/settings"}, "mapView": {"$ref": "#/$defs/mapView"}, "layers": {"type": "array", "items": {"$ref": "#/$defs/layer"}, "maxItems": 500}, "customServices": {"type": "array", "items": {"$ref": "#/$defs/customService"}, "maxItems": 100}, "measurements": {"type": "array", "items": {"$ref": "#/$defs/measurement"}}, "notes": {"type": "array", "items": {"$ref": "#/$defs/note"}}, "media": {"type": "array", "items": {"$ref": "#/$defs/media"}}, "history": {"type": "array", "items": {"$ref": "#/$defs/historyEntry"}, "maxItems": 500}, "files": {"type": "object", "additionalProperties": {"type": "object", "required": ["size", "sha256"], "properties": {"size": {"type": "integer", "minimum": 0}, "sha256": {"type": "string", "pattern": "^[0-9a-f]{64}$"}}, "additionalProperties": false}, "description": "Daftar isi berkas di dalam kontainer beserta sidik SHA-256, untuk memeriksa keutuhan."}}, "patternProperties": {"^x-": {"description": "Ekstensi pihak ketiga. Harus dipertahankan oleh pembaca saat menyimpan ulang."}}, "additionalProperties": false, "$defs": {"id": {"type": "string", "pattern": "^[A-Za-z0-9_-]{6,64}$", "description": "Pengenal stabil. UUID v4 dianjurkan."}, "timestamp": {"type": "string", "pattern": "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$", "description": "Waktu ISO 8601 dalam UTC."}, "lonlat": {"type": "array", "items": {"type": "number"}, "minItems": 2, "maxItems": 3, "description": "[bujur, lintang] atau [bujur, lintang, tinggi], WGS 84, derajat desimal."}, "color": {"type": "string", "pattern": "^#[0-9A-Fa-f]{6}$"}, "settings": {"type": "object", "properties": {"areaUnit": {"enum": ["m2", "ha", "km2"]}, "distanceUnit": {"enum": ["m", "km"]}, "coordinateFormat": {"enum": ["decimal", "dms", "utm"]}, "defaultUtmZone": {"type": ["integer", "null"], "minimum": 1, "maximum": 60}, "id74Method": {"enum": ["7p", "3p"]}}, "additionalProperties": false}, "mapView": {"type": "object", "required": ["center", "zoom"], "properties": {"center": {"$ref": "#/$defs/lonlat"}, "zoom": {"type": "number", "minimum": 0, "maximum": 24}, "bearing": {"type": "number", "minimum": 0, "maximum": 360}, "basemap": {"type": "string", "maxLength": 64}, "overlays": {"type": "array", "items": {"type": "object", "required": ["id"], "properties": {"id": {"type": "string"}, "opacity": {"type": "number", "minimum": 0, "maximum": 1}}, "additionalProperties": false}}}, "additionalProperties": false}, "style": {"type": "object", "properties": {"color": {"$ref": "#/$defs/color"}, "weight": {"type": "number", "minimum": 0, "maximum": 20}, "opacity": {"type": "number", "minimum": 0, "maximum": 1}, "fillOpacity": {"type": "number", "minimum": 0, "maximum": 1}, "pointRadius": {"type": "number", "minimum": 1, "maximum": 50}, "labelField": {"type": "string"}}, "additionalProperties": false}, "crsRef": {"type": "object", "required": ["datum"], "properties": {"epsg": {"type": "integer", "minimum": 1}, "name": {"type": "string"}, "datum": {"enum": ["wgs84", "id74", "lainnya"]}, "wkt": {"type": "string", "maxLength": 8000}}, "additionalProperties": false}, "source": {"type": "object", "properties": {"fileName": {"type": "string"}, "format": {"enum": ["shp", "kml", "kmz", "geojson", "gpx", "csv", "xlsx", "gpkg", "manual", "drawn", "gps", "lainnya"]}, "importedAt": {"$ref": "#/$defs/timestamp"}, "crs": {"$ref": "#/$defs/crsRef"}, "datumTransform": {"type": "object", "required": ["method"], "properties": {"method": {"enum": ["id74-wgs84-7p", "id74-wgs84-3p"]}, "epsg": {"type": "integer"}, "accuracyM": {"type": "number", "minimum": 0}}, "additionalProperties": false}}, "additionalProperties": false}, "field": {"type": "object", "required": ["name", "type"], "properties": {"name": {"type": "string", "minLength": 1}, "type": {"enum": ["string", "integer", "number", "boolean", "date"]}, "label": {"type": "string"}}, "additionalProperties": false}, "layer": {"type": "object", "required": ["id", "name", "kind", "path", "geometryTypes", "featureCount"], "properties": {"id": {"$ref": "#/$defs/id"}, "name": {"type": "string", "minLength": 1, "maxLength": 120}, "kind": {"enum": ["vector", "track"]}, "path": {"type": "string", "pattern": "^layers/[A-Za-z0-9_.-]+\\.geojson$"}, "geometryTypes": {"type": "array", "items": {"enum": ["Point", "LineString", "Polygon"]}, "minItems": 1, "description": "Jenis dasar. MultiX dihitung sebagai jenis dasarnya."}, "featureCount": {"type": "integer", "minimum": 0}, "visible": {"type": "boolean"}, "order": {"type": "integer", "minimum": 0}, "style": {"$ref": "#/$defs/style"}, "source": {"$ref": "#/$defs/source"}, "fields": {"type": "array", "items": {"$ref": "#/$defs/field"}}, "stats": {"type": "object", "properties": {"areaM2": {"type": "number", "minimum": 0}, "lengthM": {"type": "number", "minimum": 0}, "areaBasis": {"enum": ["ellipsoid-wgs84"]}}, "additionalProperties": false}, "rev": {"type": "integer", "minimum": 1}, "updatedAt": {"$ref": "#/$defs/timestamp"}}, "additionalProperties": false}, "customService": {"type": "object", "required": ["id", "name", "type", "url"], "properties": {"id": {"$ref": "#/$defs/id"}, "name": {"type": "string"}, "type": {"enum": ["xyz", "wms"]}, "url": {"type": "string", "pattern": "^https://"}, "layers": {"type": "string"}, "attribution": {"type": "string"}, "opacity": {"type": "number", "minimum": 0, "maximum": 1}}, "additionalProperties": false}, "measurement": {"type": "object", "required": ["id", "type", "coordinates", "result", "createdAt"], "properties": {"id": {"$ref": "#/$defs/id"}, "type": {"enum": ["distance", "area", "azimuth"]}, "name": {"type": "string"}, "coordinates": {"type": "array", "items": {"$ref": "#/$defs/lonlat"}, "minItems": 2}, "result": {"type": "object", "properties": {"distanceM": {"type": "number"}, "areaM2": {"type": "number"}, "perimeterM": {"type": "number"}, "azimuthDeg": {"type": "number", "minimum": 0, "maximum": 360}, "backAzimuthDeg": {"type": "number", "minimum": 0, "maximum": 360}}, "additionalProperties": false}, "method": {"enum": ["geodesic-wgs84"]}, "createdAt": {"$ref": "#/$defs/timestamp"}}, "additionalProperties": false}, "note": {"type": "object", "required": ["id", "location", "createdAt"], "properties": {"id": {"$ref": "#/$defs/id"}, "title": {"type": "string", "maxLength": 200}, "text": {"type": "string", "maxLength": 20000}, "category": {"type": "string", "maxLength": 80}, "location": {"type": "object", "required": ["lon", "lat"], "properties": {"lon": {"type": "number", "minimum": -180, "maximum": 180}, "lat": {"type": "number", "minimum": -90, "maximum": 90}, "altitudeM": {"type": "number"}, "accuracyM": {"type": "number", "minimum": 0}}, "additionalProperties": false}, "createdAt": {"$ref": "#/$defs/timestamp"}, "mediaIds": {"type": "array", "items": {"$ref": "#/$defs/id"}}, "attributes": {"type": "object", "additionalProperties": {"type": ["string", "number", "boolean", "null"]}}}, "additionalProperties": false}, "media": {"type": "object", "required": ["id", "path", "mime"], "properties": {"id": {"$ref": "#/$defs/id"}, "path": {"type": "string", "pattern": "^media/[A-Za-z0-9_.-]+$"}, "mime": {"type": "string", "pattern": "^(image|video|audio)/[a-z0-9.+-]+$"}, "takenAt": {"$ref": "#/$defs/timestamp"}, "caption": {"type": "string", "maxLength": 500}, "location": {"type": "object", "required": ["lon", "lat"], "properties": {"lon": {"type": "number", "minimum": -180, "maximum": 180}, "lat": {"type": "number", "minimum": -90, "maximum": 90}, "altitudeM": {"type": "number"}, "accuracyM": {"type": "number", "minimum": 0}}, "additionalProperties": false}, "headingDeg": {"type": "number", "minimum": 0, "maximum": 360}}, "additionalProperties": false}, "historyEntry": {"type": "object", "required": ["at", "op"], "properties": {"at": {"$ref": "#/$defs/timestamp"}, "op": {"type": "string", "maxLength": 64}, "layerId": {"$ref": "#/$defs/id"}, "detail": {"type": "string", "maxLength": 500}}, "additionalProperties": false}}};

const PatokProject = (function () {
  const PALETTE = ['#E4572E', '#2E86AB', '#F5B700', '#6A4C93', '#1B998B', '#C73E1D', '#3C6E71', '#9A5B2E'];
  const nowIso = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const uid = () => {
    if (globalThis.crypto && crypto.randomUUID) return crypto.randomUUID();
    const h = n => Array.from({ length: n }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    return h(8) + '-' + h(4) + '-4' + h(3) + '-a' + h(3) + '-' + h(12);
  };
  async function sha256(u8) {
    const d = await crypto.subtle.digest('SHA-256', u8);
    return Array.from(new Uint8Array(d), b => b.toString(16).padStart(2, '0')).join('');
  }

  /* ---------- validator JSON Schema (subset yang dipakai skema ini) ---------- */
  const typeOk = (v, t) => t === 'string' ? typeof v === 'string' : t === 'number' ? typeof v === 'number' && Number.isFinite(v) :
    t === 'integer' ? Number.isInteger(v) : t === 'boolean' ? typeof v === 'boolean' : t === 'null' ? v === null :
    t === 'array' ? Array.isArray(v) : t === 'object' ? v !== null && typeof v === 'object' && !Array.isArray(v) : true;
  function check(v, sc, path, out) {
    if (sc.$ref) sc = sc.$ref.split('/').slice(1).reduce((o, k) => o[k], PATOK_SCHEMA);
    if ('const' in sc && v !== sc.const) { out.push({ level: 'error', path, msg: 'nilai harus ' + JSON.stringify(sc.const) }); return; }
    if (sc.enum && !sc.enum.includes(v)) { out.push({ level: 'error', path, msg: 'nilai harus salah satu dari ' + sc.enum.join(', ') }); return; }
    if (sc.type) {
      const ts = [].concat(sc.type);
      if (!ts.some(t => typeOk(v, t))) { out.push({ level: 'error', path, msg: 'tipe harus ' + ts.join(' atau ') }); return; }
    }
    if (typeof v === 'string') {
      if (sc.minLength !== undefined && v.length < sc.minLength) out.push({ level: 'error', path, msg: 'terlalu pendek' });
      if (sc.maxLength !== undefined && v.length > sc.maxLength) out.push({ level: 'error', path, msg: 'terlalu panjang' });
      if (sc.pattern && !new RegExp(sc.pattern).test(v)) out.push({ level: 'error', path, msg: 'format tidak sesuai' });
    } else if (typeof v === 'number') {
      if (sc.minimum !== undefined && v < sc.minimum) out.push({ level: 'error', path, msg: 'kurang dari ' + sc.minimum });
      if (sc.maximum !== undefined && v > sc.maximum) out.push({ level: 'error', path, msg: 'lebih dari ' + sc.maximum });
    } else if (Array.isArray(v)) {
      if (sc.minItems !== undefined && v.length < sc.minItems) out.push({ level: 'error', path, msg: 'minimal ' + sc.minItems + ' item' });
      if (sc.maxItems !== undefined && v.length > sc.maxItems) out.push({ level: 'error', path, msg: 'maksimal ' + sc.maxItems + ' item' });
      if (sc.items) v.forEach((x, i) => check(x, sc.items, path + '[' + i + ']', out));
    } else if (v && typeof v === 'object') {
      (sc.required || []).forEach(k => { if (!(k in v)) out.push({ level: 'error', path: path + '.' + k, msg: 'wajib ada' }); });
      Object.keys(v).forEach(k => {
        if (sc.properties && sc.properties[k]) { check(v[k], sc.properties[k], path + '.' + k, out); return; }
        const pp = sc.patternProperties && Object.keys(sc.patternProperties).find(p => new RegExp(p).test(k));
        if (pp) return;
        if (sc.additionalProperties === false) out.push({ level: 'warn', path: path + '.' + k, msg: 'properti tidak dikenal (diabaikan)' });
        else if (sc.additionalProperties && typeof sc.additionalProperties === 'object') check(v[k], sc.additionalProperties, path + '.' + k, out);
      });
    }
  }
  function validateManifest(m) { const out = []; check(m, PATOK_SCHEMA, '$', out); return out; }

  /* ---------- pemeriksaan silang ---------- */
  function crossCheck(m, data) {
    const out = [], seen = new Map();
    const reg = (id, where) => { if (seen.has(id)) out.push({ level: 'error', path: where, msg: 'id ganda dengan ' + seen.get(id) }); else seen.set(id, where); };
    ['layers', 'notes', 'media', 'measurements', 'customServices'].forEach(k => (m[k] || []).forEach((x, i) => x && x.id && reg(x.id, '$.' + k + '[' + i + ']')));
    const mediaIds = new Set((m.media || []).map(x => x.id));
    (m.notes || []).forEach((n, i) => (n.mediaIds || []).forEach(id => { if (!mediaIds.has(id)) out.push({ level: 'error', path: '$.notes[' + i + '].mediaIds', msg: 'media ' + id + ' tidak ada' }); }));
    if (data) {
      (m.layers || []).forEach((l, i) => {
        const t = data.layers && data.layers[l.id];
        if (t === undefined) { out.push({ level: 'error', path: '$.layers[' + i + '].path', msg: 'berkas ' + l.path + ' tidak ada di kontainer' }); return; }
        try {
          const g = JSON.parse(t);
          if (g.type !== 'FeatureCollection') out.push({ level: 'error', path: l.path, msg: 'harus FeatureCollection' });
          else if (g.features.length !== l.featureCount) out.push({ level: 'warn', path: '$.layers[' + i + '].featureCount', msg: 'tercatat ' + l.featureCount + ' tetapi berkas berisi ' + g.features.length });
        } catch (e) { out.push({ level: 'error', path: l.path, msg: 'bukan JSON yang valid' }); }
      });
      (m.media || []).forEach((x, i) => { if (!data.media || data.media[x.path] === undefined) out.push({ level: 'error', path: '$.media[' + i + '].path', msg: 'berkas ' + x.path + ' tidak ada di kontainer' }); });
    }
    return out;
  }
  function validate(project) { return validateManifest(project.manifest).concat(crossCheck(project.manifest, project.data)); }

  function migrate(m) {
    const maj = parseInt(String(m.schemaVersion || '0').split('.')[0], 10);
    if (maj > 1) throw new Error('Berkas ini dibuat dengan format proyek versi ' + m.schemaVersion + ', lebih baru daripada yang dipahami aplikasi ini (1.x). Perbarui Patok Maps.');
    return m;   // belum ada migrasi: 1.0.0 adalah versi pertama
  }

  /* ---------- membuat dan mengubah proyek ---------- */
  function create(o) {
    o = o || {}; const t = nowIso();
    return {
      manifest: {
        format: 'patok-project', schemaVersion: PATOK_SCHEMA_VERSION, id: uid(), name: o.name || 'Proyek baru', description: o.description || '',
        createdAt: t, updatedAt: t, rev: 1, app: Object.assign({ name: 'Patok Maps', platform: 'web' }, o.app || {}),
        settings: Object.assign({ areaUnit: 'ha', distanceUnit: 'm', coordinateFormat: 'decimal', defaultUtmZone: null, id74Method: '7p' }, o.settings || {}),
        layers: [], measurements: [], notes: [], media: [], history: []
      },
      data: { layers: {}, media: {} }
    };
  }
  function touch(p, op, detail, layerId) {
    p.manifest.updatedAt = nowIso(); p.manifest.rev = (p.manifest.rev || 0) + 1;
    if (op) { const h = { at: p.manifest.updatedAt, op }; if (detail) h.detail = detail; if (layerId) h.layerId = layerId; p.manifest.history.push(h); if (p.manifest.history.length > 500) p.manifest.history.shift(); }
  }
  const BASE = { polygon: 'Polygon', line: 'LineString', point: 'Point' };
  function inferFields(feats) {
    const keys = []; feats.forEach(f => Object.keys(f.attrs || {}).forEach(k => { if (!keys.includes(k)) keys.push(k); }));
    return keys.slice(0, 60).map(k => {
      const vals = feats.map(f => (f.attrs || {})[k]).filter(v => v !== undefined && v !== '');
      const all = re => vals.length > 0 && vals.every(v => re.test(String(v)));
      const type = all(/^-?\d+$/) ? 'integer' : all(/^-?\d+([.,]\d+)?$/) ? 'number' : all(/^(true|false)$/i) ? 'boolean' : all(/^\d{4}-\d{2}-\d{2}/) ? 'date' : 'string';
      return { name: k, type };
    });
  }
  /* geoFeatures: fitur WGS 84 model Patok Maps ({name, kind, attrs, parts:[{role, pts:[[bujur, lintang]]}]}) */
  function addLayer(p, def, geoFeatures) {
    const id = uid(), idx = p.manifest.layers.length;
    const gj = JSON.parse(geoToGeoJSON(geoFeatures));
    gj.features.forEach((f, i) => { f.id = i + 1; });
    const types = [...new Set(geoFeatures.map(f => BASE[f.kind === 'track' ? 'line' : f.kind]).filter(Boolean))];
    let stats;
    try { const an = analyzeLayer({ crs: geoCrs(), feats: geoFeatures }); stats = {}; if (an.totalEll > 0) { stats.areaM2 = Number(an.totalEll.toFixed(2)); stats.areaBasis = 'ellipsoid-wgs84'; } if (an.totalLen > 0) stats.lengthM = Number(an.totalLen.toFixed(2)); if (!Object.keys(stats).length) stats = undefined; } catch (e) { stats = undefined; }
    const layer = {
      id, name: def.name || 'Layer ' + (idx + 1), kind: def.kind || 'vector', path: 'layers/' + id + '.geojson', geometryTypes: types.length ? types : ['Point'],
      featureCount: geoFeatures.length, visible: def.visible !== false, order: idx, style: Object.assign({ color: PALETTE[idx % PALETTE.length], weight: 2, opacity: 1, fillOpacity: 0.3 }, def.style || {}),
      fields: inferFields(geoFeatures), rev: 1, updatedAt: nowIso()
    };
    if (def.source) layer.source = def.source;
    if (stats) layer.stats = stats;
    p.manifest.layers.push(layer); p.data.layers[id] = JSON.stringify(gj);
    touch(p, 'layer.add', layer.name, id);
    return layer;
  }
  function addMeasurement(p, type, lonlats, result, name) {
    const m = { id: uid(), type, coordinates: lonlats, result, method: 'geodesic-wgs84', createdAt: nowIso() }; if (name) m.name = name;
    p.manifest.measurements.push(m); touch(p, 'measure.add', type); return m;
  }
  function addMedia(p, bytes, mime, ext, meta) {
    const id = uid(), path = 'media/' + id + '.' + ext, m = Object.assign({ id, path, mime }, meta || {});
    p.manifest.media.push(m); p.data.media[path] = bytes; touch(p, 'media.add', mime); return m;
  }
  function addNote(p, n) {
    const note = Object.assign({ id: uid(), createdAt: nowIso(), mediaIds: [] }, n);
    p.manifest.notes.push(note); touch(p, 'note.add', note.title || ''); return note;
  }
  function geoFeaturesOf(p, layerId) { return parseGeoJSON(p.data.layers[layerId]); }

  /* ---------- zip dengan kompresi deflate ---------- */
  async function deflateRaw(u8) {
    const cs = new CompressionStream('deflate-raw'), w = cs.writable.getWriter(); w.write(u8); w.close();
    return new Uint8Array(await new Response(cs.readable).arrayBuffer());
  }
  async function zipBuild(files) {
    const enc = new TextEncoder(), chunks = [], cds = []; let off = 0;
    for (const f of files) {
      const name = enc.encode(f.name), raw = f.data, crc = crc32(raw);
      let body = raw, method = 0;
      if (f.compress && typeof CompressionStream !== 'undefined' && raw.length > 64) { const d = await deflateRaw(raw); if (d.length < raw.length) { body = d; method = 8; } }
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, method, true); lh.setUint16(12, 0x21, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, body.length, true); lh.setUint32(22, raw.length, true); lh.setUint16(26, name.length, true);
      chunks.push(new Uint8Array(lh.buffer), name, body);
      const cd = new DataView(new ArrayBuffer(46));
      cd.setUint32(0, 0x02014b50, true); cd.setUint16(4, 20, true); cd.setUint16(6, 20, true); cd.setUint16(8, 0x0800, true); cd.setUint16(10, method, true); cd.setUint16(14, 0x21, true);
      cd.setUint32(16, crc, true); cd.setUint32(20, body.length, true); cd.setUint32(24, raw.length, true); cd.setUint16(28, name.length, true); cd.setUint32(42, off, true);
      cds.push(new Uint8Array(cd.buffer), name);
      off += 30 + name.length + body.length;
    }
    const cdSize = cds.reduce((s, x) => s + x.length, 0), end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cdSize, true); end.setUint32(16, off, true);
    const all = chunks.concat(cds, [new Uint8Array(end.buffer)]), out = new Uint8Array(all.reduce((s, x) => s + x.length, 0)); let q = 0;
    for (const c of all) { out.set(c, q); q += c.length; }
    return out;
  }

  /* ---------- simpan dan buka ---------- */
  async function pack(p) {
    const enc = new TextEncoder(), m = JSON.parse(JSON.stringify(p.manifest)), files = [], fmap = {};
    for (const l of m.layers) {
      const b = enc.encode(p.data.layers[l.id] === undefined ? '{"type":"FeatureCollection","features":[]}' : p.data.layers[l.id]);
      files.push({ name: l.path, data: b, compress: true }); fmap[l.path] = { size: b.length, sha256: await sha256(b) };
    }
    for (const x of m.media) {
      const b = p.data.media[x.path]; if (!b) continue;
      files.push({ name: x.path, data: b, compress: false }); fmap[x.path] = { size: b.length, sha256: await sha256(b) };
    }
    m.files = fmap;
    files.unshift({ name: 'project.json', data: enc.encode(JSON.stringify(m, null, 2)), compress: true });
    return zipBuild(files);
  }
  async function unpack(bytes) {
    const buf = bytes instanceof ArrayBuffer ? bytes : bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    const entries = listZip(buf), dec = new TextDecoder(), issues = [];
    const pj = entries.find(e => e.name === 'project.json');
    if (!pj) throw new Error('Bukan berkas proyek Patok Maps: project.json tidak ditemukan.');
    let m; try { m = JSON.parse(dec.decode(await pj.get())); } catch (e) { throw new Error('project.json rusak dan tidak bisa dibaca.'); }
    if (m.format !== 'patok-project') throw new Error('Bukan berkas proyek Patok Maps.');
    m = migrate(m);
    const data = { layers: {}, media: {} };
    for (const l of (m.layers || [])) {
      const e = entries.find(x => x.name === l.path);
      if (e) data.layers[l.id] = dec.decode(await e.get());
    }
    for (const x of (m.media || [])) { const e = entries.find(y => y.name === x.path); if (e) data.media[x.path] = new Uint8Array(await e.get()); }
    const p = { manifest: m, data };
    issues.push(...validate(p));
    if (m.files) {
      for (const k of Object.keys(m.files)) {
        const e = entries.find(x => x.name === k);
        if (!e) { issues.push({ level: 'error', path: k, msg: 'tercantum di daftar berkas tetapi tidak ada' }); continue; }
        const h = await sha256(new Uint8Array(await e.get()));
        if (h !== m.files[k].sha256) issues.push({ level: 'error', path: k, msg: 'sidik SHA-256 tidak cocok: berkas berubah atau rusak' });
      }
    }
    return { project: p, issues };
  }

  return { zipBuild, create, touch, addLayer, addMeasurement, addMedia, addNote, geoFeaturesOf, pack, unpack, validate, validateManifest, migrate, uid, nowIso, sha256 };
})();
