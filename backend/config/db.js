const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '..', 'data', 'temples.db.json');

// In-memory data store with file persistence
let db = {
  deities: [],
  circuits: [],
  temples: []
};

// Initialize DB purely from temples.db.json (Zero seed file dependency)
function initDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      db = JSON.parse(raw);
      console.log(`[Database] Loaded persistent database with ${db.temples.length} temples, ${db.circuits.length} circuits, and ${db.deities.length} deities.`);
    } else {
      console.warn('[Database] DB_FILE not found at:', DB_FILE);
    }
  } catch (err) {
    console.error('[Database] Initialization error:', err);
  }
}

function saveDB() {
  try {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const jsonStr = JSON.stringify(db, null, 2);
    fs.writeFileSync(DB_FILE, jsonStr, 'utf8');
    console.log(`[Database] Successfully saved changes to ${DB_FILE}`);
  } catch (err) {
    console.error('[Database] Error saving DB file:', err);
  }
}

// Data access helpers
const dbStore = {
  initDB,
  saveDB,
  
  // Temples
  getTemples: (filters = {}) => {
    let result = [...db.temples];

    if (filters.status) {
      if (filters.status !== 'ALL') {
        result = result.filter(t => t.status === filters.status);
      }
    } else {
      // By default return PUBLISHED temples for public requests
      if (!filters.includeAll) {
        result = result.filter(t => t.status === 'PUBLISHED');
      }
    }

    if (filters.state) {
      const stateLower = filters.state.toLowerCase();
      result = result.filter(t => t.state.toLowerCase().includes(stateLower));
    }

    if (filters.city) {
      const cityLower = filters.city.toLowerCase();
      result = result.filter(t => t.city.toLowerCase().includes(cityLower));
    }

    if (filters.deity) {
      const deityLower = filters.deity.toLowerCase();
      result = result.filter(t => 
        t.deity_id.toLowerCase() === deityLower || 
        t.deity_name.toLowerCase().includes(deityLower)
      );
    }

    if (filters.circuit) {
      const circuitLower = filters.circuit.toLowerCase();
      result = result.filter(t => 
        t.circuit_tags && t.circuit_tags.some(tag => tag.toLowerCase().includes(circuitLower))
      );
    }

    if (filters.q) {
      const query = filters.q.toLowerCase();
      result = result.filter(t => 
        t.name.toLowerCase().includes(query) ||
        t.state.toLowerCase().includes(query) ||
        t.city.toLowerCase().includes(query) ||
        t.deity_name.toLowerCase().includes(query) ||
        t.history_background.toLowerCase().includes(query) ||
        (t.circuit_tags && t.circuit_tags.some(tag => tag.toLowerCase().includes(query)))
      );
    }

    return result;
  },

  getTempleBySlug: (slug) => {
    return db.temples.find(t => t.slug === slug || t.id === slug);
  },

  createTemple: (templeData) => {
    const newTemple = {
      id: templeData.slug || `temple-${Date.now()}`,
      slug: templeData.slug || templeData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      status: templeData.status || 'PENDING_APPROVAL',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      gallery_images: templeData.gallery_images || [templeData.cover_image],
      ...templeData
    };
    db.temples.unshift(newTemple);
    saveDB();
    return newTemple;
  },

  updateTemple: (id, updates) => {
    const idx = db.temples.findIndex(t => t.id === id || t.slug === id);
    if (idx === -1) {
      console.warn(`[Database] updateTemple: Temple with ID ${id} not found.`);
      return null;
    }
    
    const existing = db.temples[idx];
    const updatedRecord = {
      ...existing,
      ...updates,
      darshan_info: updates.darshan_info ? { ...existing.darshan_info, ...updates.darshan_info } : existing.darshan_info,
      facilities: updates.facilities ? { ...existing.facilities, ...updates.facilities } : existing.facilities,
      updated_at: new Date().toISOString()
    };

    if (updates.cover_image) {
      updatedRecord.cover_image = updates.cover_image;
      updatedRecord.gallery_images = [updates.cover_image];
    }

    db.temples[idx] = updatedRecord;
    saveDB();
    console.log(`[Database] Temple '${updatedRecord.name}' (ID: ${id}) updated. Cover Image: ${updatedRecord.cover_image}`);
    return db.temples[idx];
  },

  deleteTemple: (id) => {
    const idx = db.temples.findIndex(t => t.id === id || t.slug === id);
    if (idx === -1) return false;
    db.temples.splice(idx, 1);
    saveDB();
    return true;
  },

  // Deities
  getDeities: () => db.deities,

  // Circuits
  getCircuits: () => db.circuits,
  
  getCircuitBySlug: (slug) => {
    const circuit = db.circuits.find(c => c.slug === slug || c.id === slug);
    if (!circuit) return null;
    
    // Attach full temple objects to circuit
    const circuitTemples = db.temples.filter(t => 
      circuit.temple_ids.includes(t.id) || 
      (t.circuit_tags && t.circuit_tags.includes(circuit.name))
    );
    
    return {
      ...circuit,
      temples: circuitTemples
    };
  },

  // Stats
  getStats: () => {
    const statesSet = new Set(db.temples.map(t => t.state));
    const citiesSet = new Set(db.temples.map(t => t.city));
    return {
      total_temples: db.temples.length,
      published_temples: db.temples.filter(t => t.status === 'PUBLISHED').length,
      pending_approvals: db.temples.filter(t => t.status === 'PENDING_APPROVAL').length,
      total_states: statesSet.size,
      total_cities: citiesSet.size,
      total_circuits: db.circuits.length
    };
  }
};

// Auto-run initialization on require
initDB();

module.exports = dbStore;
