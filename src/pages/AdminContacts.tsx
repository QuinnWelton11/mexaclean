import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  service_area: string;
  message: string;
  services: string;
  status: string;
  admin_notes: string | null;
  created_at: string;
}

const AdminContacts: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingNotes, setEditingNotes] = useState("");
  const [editingStatus, setEditingStatus] = useState("");

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const { data, error } = await supabase
        .from("contacts")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setContacts(data || []);
    } catch (error) {
      console.error("Failed to fetch contacts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (contact: Contact) => {
    setEditingId(contact.id);
    setEditingNotes(contact.admin_notes || "");
    setEditingStatus(contact.status);
  };

  const handleSave = async (id: string) => {
    try {
      const { error } = await supabase
        .from("contacts")
        .update({
          status: editingStatus,
          admin_notes: editingNotes,
        })
        .eq("id", id);

      if (error) throw error;

      setContacts(
        contacts.map((c) =>
          c.id === id
            ? { ...c, status: editingStatus, admin_notes: editingNotes }
            : c
        )
      );
      setEditingId(null);
    } catch (error) {
      console.error("Failed to update contact:", error);
    }
  };

  const filteredContacts =
    filter === "all" ? contacts : contacts.filter((c) => c.status === filter);

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Contact Submissions
        </h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === "all"
                ? "bg-rose-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            All ({contacts.length})
          </button>
          <button
            onClick={() => setFilter("new")}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === "new"
                ? "bg-rose-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            New ({contacts.filter((c) => c.status === "new").length})
          </button>
          <button
            onClick={() => setFilter("contacted")}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === "contacted"
                ? "bg-rose-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            Contacted ({contacts.filter((c) => c.status === "contacted").length}
            )
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredContacts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center text-gray-500">
            No contacts found
          </div>
        ) : (
          filteredContacts.map((contact) => (
            <div key={contact.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {contact.name}
                    </h3>
                    {editingId === contact.id ? (
                      <select
                        value={editingStatus}
                        onChange={(e) => setEditingStatus(e.target.value)}
                        className="px-2 py-1 text-xs border border-gray-300 rounded"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="completed">Completed</option>
                      </select>
                    ) : (
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          contact.status === "new"
                            ? "bg-green-100 text-green-800"
                            : contact.status === "contacted"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {contact.status}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <p>
                        <strong>Email:</strong> {contact.email}
                      </p>
                      <p>
                        <strong>Phone:</strong> {contact.phone}
                      </p>
                      <p>
                        <strong>Area:</strong> {contact.service_area}
                      </p>
                    </div>
                    <div>
                      <p>
                        <strong>Services:</strong> {contact.services}
                      </p>
                      <p className="text-gray-500">
                        {new Date(contact.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  {contact.message && (
                    <div className="mt-3 p-3 bg-gray-50 rounded">
                      <p className="text-sm text-gray-700">
                        <strong>Message:</strong> {contact.message}
                      </p>
                    </div>
                  )}
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Admin Notes
                    </label>
                    {editingId === contact.id ? (
                      <textarea
                        value={editingNotes}
                        onChange={(e) => setEditingNotes(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                        rows={3}
                        placeholder="Add notes about this contact..."
                      />
                    ) : (
                      <p className="text-sm text-gray-600 italic">
                        {contact.admin_notes || "No notes yet"}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row justify-end gap-2">
                {editingId === contact.id ? (
                  <>
                    <Button
                      onClick={() => setEditingId(null)}
                      variant="outline"
                      size="sm"
                      className="w-full sm:w-auto"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => handleSave(contact.id)}
                      size="sm"
                      className="bg-rose-600 hover:bg-rose-700 w-full sm:w-auto"
                    >
                      Save Changes
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={() => handleEdit(contact)}
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto"
                  >
                    Edit
                  </Button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminContacts;
