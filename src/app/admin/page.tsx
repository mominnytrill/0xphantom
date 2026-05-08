"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  publicId: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"messages" | "gallery">("messages");
  const [messages, setMessages] = useState<Message[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === "messages") {
        const response = await fetch("/api/contact");
        if (response.ok) {
          const data = await response.json();
          setMessages(data);
        }
      } else {
        const response = await fetch("/api/gallery");
        if (response.ok) {
          const data = await response.json();
          setGalleryItems(data);
        }
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED]">
      {/* Header */}
      <header className="bg-[#2C2C2C] text-white p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">The Oasis Admin</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-[#D4A373] hover:bg-[#B8935F] transition-colors rounded-lg"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-[#D4A373]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab("messages")}
              className={`py-4 px-2 border-b-2 transition-colors ${
                activeTab === "messages"
                  ? "border-[#D4A373] text-[#D4A373]"
                  : "border-transparent text-[#9A9A9A] hover:text-[#2C2C2C]"
              }`}
            >
              Messages ({messages.length})
            </button>
            <button
              onClick={() => setActiveTab("gallery")}
              className={`py-4 px-2 border-b-2 transition-colors ${
                activeTab === "gallery"
                  ? "border-[#D4A373] text-[#D4A373]"
                  : "border-transparent text-[#9A9A9A] hover:text-[#2C2C2C]"
              }`}
            >
              Gallery ({galleryItems.length})
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#D4A373]"></div>
          </div>
        ) : (
          <>
            {activeTab === "messages" ? (
              <MessagesTab messages={messages} />
            ) : (
              <GalleryTab 
                galleryItems={galleryItems} 
                onUpdate={fetchData}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

function MessagesTab({ messages }: { messages: Message[] }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#2C2C2C] mb-6">Contact Messages</h2>
      {messages.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center text-[#9A9A9A]">
          No messages yet
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className="bg-white rounded-lg p-6 border border-[#D4A373]/20"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-[#2C2C2C]">{message.name}</h3>
                  <p className="text-sm text-[#9A9A9A]">{message.email}</p>
                </div>
                <p className="text-xs text-[#9A9A9A]">
                  {new Date(message.createdAt).toLocaleDateString()}
                </p>
              </div>
              <p className="text-[#2C2C2C] leading-relaxed">{message.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function GalleryTab({ galleryItems, onUpdate }: { 
  galleryItems: GalleryItem[];
  onUpdate: () => void;
}) {
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-[#2C2C2C]">Gallery Management</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-[#D4A373] text-white rounded-lg hover:bg-[#B8935F] transition-colors"
        >
          Add New Artwork
        </button>
      </div>

      {showAddForm && (
        <AddArtworkForm onClose={() => setShowAddForm(false)} onSuccess={onUpdate} />
      )}

      {galleryItems.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center text-[#9A9A9A]">
          No gallery items yet
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <GalleryItemCard 
              key={item.id} 
              item={item} 
              onUpdate={onUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function GalleryItemCard({ item, onUpdate }: { 
  item: GalleryItem;
  onUpdate: () => void;
}) {
  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this artwork?")) return;

    try {
      const response = await fetch("/api/gallery", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id }),
      });

      if (response.ok) {
        onUpdate();
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden border border-[#D4A373]/20">
      <div className="aspect-square bg-gray-100">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[#2C2C2C] mb-2">{item.title}</h3>
        <div className="flex justify-between items-center">
          <p className="text-xs text-[#9A9A9A]">
            Added {new Date(item.createdAt).toLocaleDateString()}
          </p>
          <button
            onClick={handleDelete}
            className="text-red-600 hover:text-red-700 text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function AddArtworkForm({ onClose, onSuccess }: { 
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [formData, setFormData] = useState({ title: "" });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !formData.title) {
      console.log("Missing file or title");
      return;
    }

    setIsUploading(true);
    console.log("Starting upload process...");

    try {
      // Upload image to Cloudinary
      const uploadFormData = new FormData();
      uploadFormData.append("file", selectedFile);
      console.log("Uploading file:", selectedFile.name);

      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: uploadFormData,
      });

      console.log("Upload response status:", uploadResponse.status);
      
      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.text();
        console.error("Upload failed:", errorData);
        throw new Error("Upload failed");
      }

      const uploadData = await uploadResponse.json();
      console.log("Upload successful:", uploadData);

      // Save to database
      const response = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          imageUrl: uploadData.secure_url,
          publicId: uploadData.public_id,
        }),
      });

      console.log("Database response status:", response.status);
      
      if (response.ok) {
        console.log("Artwork saved successfully");
        onSuccess();
        onClose();
        setFormData({ title: "" });
        setSelectedFile(null);
      } else {
        const errorData = await response.text();
        console.error("Database save failed:", errorData);
      }
    } catch (error) {
      console.error("Error adding artwork:", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg p-6 mb-6 border border-[#D4A373]/20">
      <h3 className="text-lg font-semibold text-[#2C2C2C] mb-4">Add New Artwork</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
            Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border border-[#D4A373]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2C2C2C] mb-2">
            Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
            className="w-full px-4 py-2 border border-[#D4A373]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
            required
          />
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={isUploading}
            className="px-4 py-2 bg-[#D4A373] text-white rounded-lg hover:bg-[#B8935F] transition-colors disabled:opacity-50"
          >
            {isUploading ? "Uploading..." : "Add Artwork"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-[#D4A373]/30 rounded-lg hover:bg-[#F5F2ED] transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
