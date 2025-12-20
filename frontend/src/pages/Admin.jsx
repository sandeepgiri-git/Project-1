import { useEffect, useState } from "react";
import {
  FolderKanban,
  Users,
  MessageSquare,
  Mail,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import axios from "axios";
import { backendURL } from "../main";

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  if (!showAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <button
          onClick={() => setShowAdmin(true)}
          className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition transform hover:scale-105"
        >
          Open Admin Panel
        </button>
      </div>
    );
  }

  return <AdminPanel />;
}

function AdminPanel() {
  const [tab, setTab] = useState("projects");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
        <span className="text-sm font-medium text-gray-600">Real Trust</span>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 text-white min-h-[calc(100vh-73px)] p-6 space-y-2">
          <NavButton
            icon={<FolderKanban className="w-5 h-5" />}
            label="Add Projects"
            active={tab === "projects"}
            onClick={() => setTab("projects")}
          />
          <NavButton
            icon={<Users className="w-5 h-5" />}
            label="Add Clients"
            active={tab === "clients"}
            onClick={() => setTab("clients")}
          />
          <NavButton
            icon={<MessageSquare className="w-5 h-5" />}
            label="Contact Forms"
            active={tab === "contacts"}
            onClick={() => setTab("contacts")}
          />
          <NavButton
            icon={<Mail className="w-5 h-5" />}
            label="Subscribers"
            active={tab === "subscribers"}
            onClick={() => setTab("subscribers")}
          />
        </aside>

        {/* Content */}
        <main className="flex-1 p-8">
          {tab === "projects" && <Projects />}
          {tab === "clients" && <Clients />}
          {tab === "contacts" && <Contacts />}
          {tab === "subscribers" && <Subscribers />}
        </main>
      </div>
    </div>
  );
}

function NavButton({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
        active
          ? "bg-orange-500 text-white shadow-lg"
          : "text-gray-300 hover:bg-slate-800"
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

/* ---------------- PROJECTS ---------------- */
function Projects() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: null,
  });

  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (!formData.name || !formData.description || !formData.image) {
      alert("Fill all fields");
      return;
    }

    try {
      setLoading(true)
      const data = new FormData();
      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("image", formData.image);

      const res = await axios.post(`${backendURL}/addproject`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data.success) {
        alert("Project added successfully");
        setFormData({ name: "", description: "", image: null });
      }
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }finally{
      setLoading(false)
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Project Management
      </h2>

      {/* Add Project Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <h3 className="font-semibold text-lg mb-4 text-gray-900">
          Add Project
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project's Name
            </label>
            <input
              value={formData.name}
              name="name"
              onChange={(e) => handleChange(e)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              placeholder="Enter project name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project's Description
            </label>
            <textarea
              value={formData.description}
              name="description"
              onChange={(e) => handleChange(e)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none resize-none"
              placeholder="Enter project description"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project&apos;s Image
            </label>

            <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-500 transition cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              {formData.image ? (
                <p className="text-xs text-gray-500 mt-2">
                  Selected: {formData.image.name}
                </p>
              ) : (
                <p className="text-sm text-gray-600">Upload project image</p>
              )}

              {/* Full clickable input */}
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>

          <button
            onClick={handleAdd}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition shadow-sm hover:shadow-md flex items-center gap-2"
          >
            {loading ? <div className="flex flex-row gap-2 items-center justify-center">Loading...</div> : <div className="flex flex-row gap-2 items-center justify-center">
              <Plus className="w-5 h-5" />
              Add Projects
            </div>}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CLIENTS ---------------- */
function Clients() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    description: "",
    image: "",
  });

  const handleAdd = async () => {
    if (!formData.name || !formData.description || !formData.image || !formData.designation) {
      alert("Fill all fields");
      return;
    }

    try {
      setLoading(true);
      const data = new FormData();
      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("designation", formData.designation);
      data.append("image", formData.image);

      const res = await axios.post(`${backendURL}/addclient`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data.success) {
        alert("Client added successfully");
        setFormData({ name: "", description: "", image: null, designation: "" });
      }
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }finally{
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };


  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Client Management
      </h2>

      {/* Add Client Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <h3 className="font-semibold text-lg mb-4 text-gray-900">Add Client</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client's Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={(e) => handleChange(e)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              placeholder="Enter client name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client's Designation
            </label>
            <input
              name="designation"
              onChange={(e) => handleChange(e)}
              value={formData.designation}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              placeholder="Ex- CEO, Web Developer, Designer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client's Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={(e) => handleChange(e)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none resize-none"
              placeholder="Enter client description"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client&apos;s Image
            </label>

            <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-500 transition cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              {formData.image ? (
                <p className="text-xs text-gray-500 mt-2">
                  Selected: {formData.image.name}
                </p>
              ) : (
                <p className="text-sm text-gray-600">Upload client image</p>
              )}

              {/* Full clickable input */}
              <input
                type="file"
                name="image"
                onChange={(e) => handleChange(e)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept="image/*"
              />
            </div>
          </div>

          <button
            onClick={handleAdd}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition shadow-sm hover:shadow-md flex items-center gap-2"
          >
            {loading ? <div className="flex flex-row gap-2 items-center justify-center">Loading...</div> : <div className="flex flex-row gap-2 items-center justify-center">
              <Plus className="w-5 h-5" />
              Add Client
            </div>}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACTS ---------------- */
function Contacts() {
  const [contacts, setContacts] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDelete = (id) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const res = await axios.get(`${backendURL}/getcontactforms`);
      if (res.data.success) {
        setContacts(res.data.data);
      }
      setLoading(false);
    };
    getData();
  }, []);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Contact Form Responses
      </h2>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  Full Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  Email Address
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  Mobile Number
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  City
                </th>
                {/* <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  Actions
                </th> */}
              </tr>
            </thead>
            {!loading && (
              <tbody className="divide-y divide-gray-200">
                {contacts &&
                  contacts.map((contact) => (
                    <tr
                      key={contact._id}
                      className="hover:bg-gray-50 transition"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {contact.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {contact.email}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {contact.mobileNumber}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {contact.city}
                      </td>
                      {/* <td className="px-6 py-4">
                        <button
                          onClick={() => handleDelete(contact._id)}
                          className="p-2 hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </td> */}
                    </tr>
                  ))}
              </tbody>
            )}
          </table>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SUBSCRIBERS ---------------- */
function Subscribers() {
  const [subscribers, setSubscribers] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const res = await axios.get(`${backendURL}/getsubscribers`);
      if (res.data.success) {
        setSubscribers(res.data.data);
      }
      setLoading(false);
    };
    getData();
  }, []);

  const handleDelete = (id) => {
    setSubscribers(subscribers.filter((s) => s.id !== id));
  };

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Subscribed Email Addresses
      </h2>
      {!loading && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-200">
          {subscribers &&
            subscribers.map((subscriber) => (
              <div
                key={subscriber._id}
                className="flex justify-between items-center p-5 hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-orange-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-900">
                    {subscriber.email}
                  </p>
                </div>
                {/* <button
                  onClick={() => handleDelete(subscriber._id)}
                  className="p-2 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button> */}
              </div>
            ))}
        </div>
      )}
    </section>
  );
}
