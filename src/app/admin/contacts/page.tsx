"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  service?: string;
  createdAt: string;
}

export default function AdminContactsPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/check");
      const data = await res.json();
      
      if (data.authenticated) {
        setIsAuthenticated(true);
        fetchContacts();
      } else {
        router.push("/login");
      }
    } catch (error) {
      console.error("Error checking auth:", error);
      router.push("/login");
    }
  };

  useEffect(() => {
    checkAuth();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await fetch("/api/contacts");
      if (res.ok) {
        const data = await res.json();
        setContacts(data.contacts || []);
      } else if (res.status === 401) {
        router.push("/login");
      }
    } catch (error) {
      console.error("Error fetching contacts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(t("Admin.confirmDelete"))) {
      return;
    }

    try {
      const res = await fetch(`/api/contacts/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setContacts(contacts.filter((contact) => contact.id !== id));
        if (selectedContact?.id === id) {
          setSelectedContact(null);
        }
      } else {
        alert(t("Admin.deleteError"));
      }
    } catch (error) {
      console.error("Error deleting contact:", error);
      alert(t("Admin.deleteError"));
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t("Admin.loading")}</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {t("Admin.title")}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                {t("Admin.subtitle")} ({contacts.length})
              </p>
            </div>
            <div className="flex space-x-4">
              <Link
                href="/"
                className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                {t("Admin.backToHome")}
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                {t("Admin.logout")}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {contacts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600 text-lg">{t("Admin.noContacts")}</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact List */}
            <div className="space-y-4">
              {contacts.map((contact, index) => (
                <motion.div
                  key={contact.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white rounded-lg shadow p-6 cursor-pointer transition-all ${
                    selectedContact?.id === contact.id
                      ? "ring-2 ring-blue-500"
                      : "hover:shadow-lg"
                  }`}
                  onClick={() => setSelectedContact(contact)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {contact.name}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {contact.email}
                      </p>
                      {contact.phone && (
                        <p className="text-sm text-gray-500 mt-1">
                          📞 {contact.phone}
                        </p>
                      )}
                      <p className="text-xs text-gray-400 mt-2">
                        {formatDate(contact.createdAt)}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(contact.id);
                      }}
                      className="ml-4 text-red-600 hover:text-red-700 transition-colors"
                      title={t("Admin.delete")}
                    >
                      🗑️
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Detail */}
            <div className="lg:sticky lg:top-8 lg:h-fit">
              <AnimatePresence mode="wait">
                {selectedContact ? (
                  <motion.div
                    key={selectedContact.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-white rounded-lg shadow-lg p-8"
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      {t("Admin.contactDetails")}
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          {t("Admin.name")}
                        </label>
                        <p className="text-lg text-gray-900 mt-1">
                          {selectedContact.name}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          {t("Admin.email")}
                        </label>
                        <p className="text-lg text-gray-900 mt-1">
                          <a
                            href={`mailto:${selectedContact.email}`}
                            className="text-blue-600 hover:underline"
                          >
                            {selectedContact.email}
                          </a>
                        </p>
                      </div>
                      {selectedContact.phone && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            {t("Admin.phone")}
                          </label>
                          <p className="text-lg text-gray-900 mt-1">
                            <a
                              href={`tel:${selectedContact.phone}`}
                              className="text-blue-600 hover:underline"
                            >
                              {selectedContact.phone}
                            </a>
                          </p>
                        </div>
                      )}
                      {selectedContact.company && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            {t("Admin.company")}
                          </label>
                          <p className="text-lg text-gray-900 mt-1">
                            {selectedContact.company}
                          </p>
                        </div>
                      )}
                      {selectedContact.service && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            {t("Admin.service")}
                          </label>
                          <p className="text-lg text-gray-900 mt-1">
                            {selectedContact.service}
                          </p>
                        </div>
                      )}
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          {t("Admin.message")}
                        </label>
                        <p className="text-gray-900 mt-1 whitespace-pre-wrap">
                          {selectedContact.message}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          {t("Admin.createdAt")}
                        </label>
                        <p className="text-gray-900 mt-1">
                          {formatDate(selectedContact.createdAt)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-white rounded-lg shadow-lg p-12 text-center"
                  >
                    <p className="text-gray-500">{t("Admin.selectContact")}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
