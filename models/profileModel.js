const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'data', 'profiles.json');

function readProfiles() {
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
}

function saveProfiles(profiles) {
  fs.writeFileSync(filePath, JSON.stringify(profiles, null, 2));
}

function getAll() {
  return readProfiles();
}

function getById(id) {
  const profiles = readProfiles();
  return profiles.find((profile) => profile.id === Number(id));
}

function create(profile) {
  const profiles = readProfiles();
  const nextId = profiles.length > 0 ? profiles[profiles.length - 1].id + 1 : 1;
  const newProfile = {
    id: nextId,
    name: profile.name,
    email: profile.email,
    title: profile.title,
    bio: profile.bio
  };
  profiles.push(newProfile);
  saveProfiles(profiles);
  return newProfile;
}

function update(id, profile) {
  const profiles = readProfiles();
  const index = profiles.findIndex((p) => p.id === Number(id));
  if (index === -1) {
    return null;
  }
  const updated = {
    id: Number(id),
    name: profile.name,
    email: profile.email,
    title: profile.title,
    bio: profile.bio
  };
  profiles[index] = updated;
  saveProfiles(profiles);
  return updated;
}

function remove(id) {
  const profiles = readProfiles();
  const index = profiles.findIndex((p) => p.id === Number(id));
  if (index === -1) {
    return null;
  }
  const deleted = profiles.splice(index, 1)[0];
  saveProfiles(profiles);
  return deleted;
}

module.exports = { getAll, getById, create, update, remove };
