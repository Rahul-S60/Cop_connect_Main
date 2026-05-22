
/**
 * Mock user database with hashed passwords
 * Use hashPassword from authApi for new users (run once at startup)
 */

// These hashes are SHA-256 hashes (in hex) of password123 and master_override
// Use window.crypto.subtle to calculate these in dev mode
export const USERS_DB = [
  { 
    username: 'Rahul.S', 
    passwordHash: 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', // hash of "password123"
    role: 'admin',
    name: 'Rahul S',
    station: 'Central Police Station',
    contact: '+91 9988776655',
  },
  { 
    username: 'Pujari Jayasai', 
    passwordHash: 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', 
    role: 'admin',
    name: 'Pujari Jayasai',
    station: 'Central Police Station',
    contact: '+91 9988776644',
  },
  { 
    username: 'Pavan Kumar S H', 
    passwordHash: 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', 
    role: 'admin',
    name: 'Pavan Kumar S H',
    station: 'Central Police Station',
    contact: '+91 9988776633',
  },
  { 
    username: 'officer1', 
    passwordHash: 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f', 
    role: 'officer',
    name: 'Raj Kumar',
    badgeId: 'BD1001',
    rank: 'Police Constable',
    station: 'Central Police Station',
    contact: '+91 9988776622',
  }
];

// The passwordHash for "master_override" is: 'a157f2f3a1bc97fdad76b0082b1f94af6ef03d4f9eec77fcfd97b32c180a9e2c'
export const MASTER_OVERRIDE_PASSWORD_HASH = 'a157f2f3a1bc97fdad76b0082b1f94af6ef03d4f9eec77fcfd97b32c180a9e2c'; 
