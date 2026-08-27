"use client";
import { useState, useEffect } from "react";
import toast, { Toaster } from 'react-hot-toast';

const API_URL = "https://student-backend-dqmq.onrender.com/api/students";

export default function Home() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await fetch(`${API_URL}/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, course, email, phone }),
        });
        setEditingId(null);
        // Update Message
        toast.success("Student details updated! ✅");
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, course, email, phone }),
        });
        // Add Message
        toast.success("Student successfully added! 🎉");
      }
      setName("");
      setCourse("");
      setEmail("");
      setPhone("");
      fetchStudents();
    } catch (error) {
      console.error("Error saving student:", error);
      toast.error("Something went wrong!");
    }
  };

  const handleEdit = (student: any) => {
    setEditingId(student.id);
    setName(student.name);
    setCourse(student.course);
    setEmail(student.email || "");
    setPhone(student.phone || "");
  };

  const deleteStudent = async (id: number) => {
    try {
      if(window.confirm("Are you sure you want to delete this student?")) {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        // Delete Message
        toast.success("Student successfully deleted! 🗑️");
        fetchStudents();
      }
    } catch (error) {
      console.error("Error deleting student:", error);
      toast.error("Failed to delete student!");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f111a] text-gray-200 p-6 md:p-12 relative overflow-hidden font-sans selection:bg-purple-500/30">
      <Toaster position="top-right" toastOptions={{ duration: 3000, style: { background: '#333', color: '#fff' } }} />
      {/* Subtle Ambient Background */}
      <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-pink-600/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="text-left mb-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
            Student <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Management</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base">Manage student registrations, courses, and contact details efficiently.</p>
        </div>
        
        {/* Registration Form Card */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-6 md:p-8 rounded-2xl shadow-2xl">
          <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-purple-500 rounded-full"></span>
            {editingId ? "Edit Student Details" : "New Student Registration"}
          </h2>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                className="w-full p-3 rounded-xl bg-black/30 border border-white/[0.05] focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 text-white placeholder-gray-600 transition-all text-sm"
                placeholder="e.g. John Doe"
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Course Enrolled</label>
              <input 
                type="text" 
                value={course} 
                onChange={(e) => setCourse(e.target.value)} 
                className="w-full p-3 rounded-xl bg-black/30 border border-white/[0.05] focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 text-white placeholder-gray-600 transition-all text-sm"
                placeholder="e.g. B.Tech Software Technology"
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full p-3 rounded-xl bg-black/30 border border-white/[0.05] focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 text-white placeholder-gray-600 transition-all text-sm"
                placeholder="john@example.com"
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Phone Number</label>
              <input 
                type="tel" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                className="w-full p-3 rounded-xl bg-black/30 border border-white/[0.05] focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 text-white placeholder-gray-600 transition-all text-sm"
                placeholder="+94 7X XXX XXXX"
                required 
              />
            </div>
            
            <div className="md:col-span-2 flex justify-end mt-2">
              <button 
                type="submit" 
                className={`px-8 py-3 rounded-xl font-medium text-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${
                  editingId 
                    ? "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/20" 
                    : "bg-purple-600 hover:bg-purple-500 text-white shadow-purple-900/20"
                }`}
              >
                {editingId ? "Save Changes" : "Register Student"}
              </button>
            </div>
          </form>
        </div>

        {/* Data Table Card */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-white/[0.08] flex justify-between items-center">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <span className="w-1.5 h-5 bg-pink-500 rounded-full"></span>
              Enrolled Students Directory
            </h2>
            <span className="bg-white/5 text-gray-300 text-xs px-3 py-1 rounded-full border border-white/10">
              Total: {students.length}
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.02] text-gray-400 text-xs uppercase tracking-widest">
                  <th className="p-5 font-medium border-b border-white/[0.05]">Name</th>
                  <th className="p-5 font-medium border-b border-white/[0.05]">Course</th>
                  <th className="p-5 font-medium border-b border-white/[0.05]">Contact</th>
                  <th className="p-5 font-medium border-b border-white/[0.05] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {students.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-10 text-center text-gray-500 text-sm">
                      No students found in the database.
                    </td>
                  </tr>
                ) : (
                  students.map((student: any) => (
                    <tr key={student.id} className="hover:bg-white/[0.02] transition-colors duration-200 group">
                      <td className="p-5">
                        <p className="font-semibold text-white text-sm">{student.name}</p>
                        <p className="text-xs text-gray-500 mt-1">ID: #{student.id}</p>
                      </td>
                      <td className="p-5 text-sm text-gray-300">{student.course}</td>
                      <td className="p-5">
                        <p className="text-sm text-gray-300">{student.email}</p>
                        <p className="text-xs text-gray-500 mt-1">{student.phone}</p>
                      </td>
                      <td className="p-5 text-right space-x-3">
                        <button 
                          onClick={() => handleEdit(student)} 
                          className="text-xs font-medium text-blue-400 hover:text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1.5 rounded-lg transition-colors border border-blue-500/20"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => deleteStudent(student.id)} 
                          className="text-xs font-medium text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 rounded-lg transition-colors border border-red-500/20"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}