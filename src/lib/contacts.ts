import fs from 'fs';
import path from 'path';

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  service?: string;
  createdAt: string;
}

const contactsFilePath = path.join(process.cwd(), 'data', 'contacts.json');

// Đảm bảo thư mục data tồn tại
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Đọc contacts từ file
export function getContacts(): Contact[] {
  ensureDataDirectory();
  
  if (!fs.existsSync(contactsFilePath)) {
    return [];
  }

  try {
    const fileContent = fs.readFileSync(contactsFilePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading contacts:', error);
    return [];
  }
}

// Lưu contact mới
export function saveContact(contact: Omit<Contact, 'id' | 'createdAt'>): Contact {
  ensureDataDirectory();
  
  const contacts = getContacts();
  const newContact: Contact = {
    ...contact,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
  };

  contacts.push(newContact);
  
  fs.writeFileSync(contactsFilePath, JSON.stringify(contacts, null, 2));
  
  return newContact;
}

// Xóa contact
export function deleteContact(id: string): boolean {
  ensureDataDirectory();
  
  const contacts = getContacts();
  const filteredContacts = contacts.filter(contact => contact.id !== id);
  
  if (filteredContacts.length === contacts.length) {
    return false; // Contact không tồn tại
  }
  
  fs.writeFileSync(contactsFilePath, JSON.stringify(filteredContacts, null, 2));
  return true;
}
