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
  
  // Theme State (Default is Dark)
  const [isDark, setIsDark] = useState(true);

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
        toast.success("Student details updated! ✅");
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, course, email, phone }),
        });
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
        toast.success("Student successfully deleted! 🗑️");
        fetchStudents();
      }
    } catch (error) {
      console.error("Error deleting student:", error);
      toast.error("Failed to delete student!");
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 relative overflow-hidden font-sans ${isDark ? 'bg-[#0f111a] text-gray-200 selection:bg-purple-500/30' : 'bg-gray-50 text-gray-800 selection:bg-pink-500/30'} p-6 md:p-12`}>
      
      {/* Dynamic Toaster for Dark/Light Mode */}
      <Toaster 
        position="top-right" 
        toastOptions={{ 
          duration: 3000, 
          style: { 
            background: isDark ? '#333' : '#fff', 
            color: isDark ? '#fff' : '#333',
            border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)'
          } 
        }} 
      />

      {/* Subtle Ambient Backgrounds */}
      <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-pink-600/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto space-y-8">
        
        {/* Header Section with Theme Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div className="text-left">
            <h1 className={`text-3xl md:text-4xl font-bold tracking-tight mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Student <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Management</span>
            </h1>
            <p className={isDark ? "text-gray-400 text-sm md:text-base" : "text-gray-500 text-sm md:text-base"}>
              Manage student registrations, courses, and contact details efficiently.
            </p>
          </div>
          
          {/* Dark/Light Mode Button */}
          <button 
            onClick={() => setIsDark(!isDark)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 shadow-lg border ${
              isDark 
                ? 'bg-white/10 text-yellow-300 border-white/10 hover:bg-white/20' 
                : 'bg-white text-indigo-600 border-gray-200 hover:bg-gray-100 shadow-sm'
            }`}
          >
            {isDark ? (
              <><span>☀️</span> Light Mode</>
            ) : (
              <><span>🌙</span> Dark Mode</>
            )}
          </button>
        </div>
        
        {/* Registration Form Card */}
        <div className={`backdrop-blur-xl border p-6 md:p-8 rounded-2xl transition-colors duration-500 ${
          isDark ? 'bg-white/[0.03] border-white/[0.08] shadow-2xl' : 'bg-white/70 border-gray-200 shadow-xl'
        }`}>
          <h2 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            <span className="w-1.5 h-5 bg-purple-500 rounded-full"></span>
            {editingId ? "Edit Student Details" : "New Student Registration"}
          </h2>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label className={`text-xs font-medium uppercase tracking-wider ml-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                className={`w-full p-3 rounded-xl focus:outline-none focus:ring-1 transition-all text-sm ${
                  isDark 
                    ? 'bg-black/30 border border-white/[0.05] focus:border-purple-500/50 focus:ring-purple-500/50 text-white placeholder-gray-600' 
                    : 'bg-white border border-gray-300 focus:border-purple-400 focus:ring-purple-400 text-gray-900 placeholder-gray-400 shadow-sm'
                }`}
                placeholder="e.g. John Doe"
                required 
              />
            </div>
            {/* Course Enrolled */}
            <div className="space-y-2">
              <label className={`text-xs font-medium uppercase tracking-wider ml-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Course Enrolled</label>
              <input 
                type="text" 
                value={course} 
                onChange={(e) => setCourse(e.target.value)} 
                className={`w-full p-3 rounded-xl focus:outline-none focus:ring-1 transition-all text-sm ${
                  isDark 
                    ? 'bg-black/30 border border-white/[0.05] focus:border-purple-500/50 focus:ring-purple-500/50 text-white placeholder-gray-600' 
                    : 'bg-white border border-gray-300 focus:border-purple-400 focus:ring-purple-400 text-gray-900 placeholder-gray-400 shadow-sm'
                }`}
                placeholder="e.g. B.Tech Software Technology"
                required 
              />
            </div>
            {/* Email Address */}
            <div className="space-y-2">
              <label className={`text-xs font-medium uppercase tracking-wider ml-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className={`w-full p-3 rounded-xl focus:outline-none focus:ring-1 transition-all text-sm ${
                  isDark 
                    ? 'bg-black/30 border border-white/[0.05] focus:border-purple-500/50 focus:ring-purple-500/50 text-white placeholder-gray-600' 
                    : 'bg-white border border-gray-300 focus:border-purple-400 focus:ring-purple-400 text-gray-900 placeholder-gray-400 shadow-sm'
                }`}
                placeholder="john@example.com"
                required 
              />
            </div>
            {/* Phone Number */}
            <div className="space-y-2">
              <label className={`text-xs font-medium uppercase tracking-wider ml-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Phone Number</label>
              <input 
                type="tel" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                className={`w-full p-3 rounded-xl focus:outline-none focus:ring-1 transition-all text-sm ${
                  isDark 
                    ? 'bg-black/30 border border-white/[0.05] focus:border-purple-500/50 focus:ring-purple-500/50 text-white placeholder-gray-600' 
                    : 'bg-white border border-gray-300 focus:border-purple-400 focus:ring-purple-400 text-gray-900 placeholder-gray-400 shadow-sm'
                }`}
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
        <div className={`backdrop-blur-xl border rounded-2xl overflow-hidden flex flex-col transition-colors duration-500 ${
          isDark ? 'bg-white/[0.03] border-white/[0.08] shadow-2xl' : 'bg-white/70 border-gray-200 shadow-xl'
        }`}>
          <div className={`p-6 border-b flex justify-between items-center ${isDark ? 'border-white/[0.08]' : 'border-gray-200'}`}>
            <h2 className={`text-lg font-semibold flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              <span className="w-1.5 h-5 bg-pink-500 rounded-full"></span>
              Enrolled Students Directory
            </h2>
            <span className={`text-xs px-3 py-1 rounded-full border ${
              isDark ? 'bg-white/5 text-gray-300 border-white/10' : 'bg-gray-100 text-gray-600 border-gray-300'
            }`}>
              Total: {students.length}
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className={`text-xs uppercase tracking-widest ${isDark ? 'bg-white/[0.02] text-gray-400' : 'bg-gray-50 text-gray-500'}`}>
                  <th className={`p-5 font-medium border-b ${isDark ? 'border-white/[0.05]' : 'border-gray-200'}`}>Name</th>
                  <th className={`p-5 font-medium border-b ${isDark ? 'border-white/[0.05]' : 'border-gray-200'}`}>Course</th>
                  <th className={`p-5 font-medium border-b ${isDark ? 'border-white/[0.05]' : 'border-gray-200'}`}>Contact</th>
                  <th className={`p-5 font-medium border-b text-right ${isDark ? 'border-white/[0.05]' : 'border-gray-200'}`}>Actions</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isDark ? 'divide-white/[0.05]' : 'divide-gray-100'}`}>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-10 text-center text-gray-500 text-sm">
                      No students found in the database.
                    </td>
                  </tr>
                ) : (
                  students.map((student: any) => (
                    <tr key={student.id} className={`transition-colors duration-200 group ${isDark ? 'hover:bg-white/[0.02]' : 'hover:bg-gray-50'}`}>
                      <td className="p-5">
                        <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>{student.name}</p>
                        <p className="text-xs text-gray-500 mt-1">ID: #{student.id}</p>
                      </td>
                      <td className={`p-5 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{student.course}</td>
                      <td className="p-5">
                        <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{student.email}</p>
                        <p className="text-xs text-gray-500 mt-1">{student.phone}</p>
                      </td>
                      <td className="p-5 text-right space-x-3">
                        <button 
                          onClick={() => handleEdit(student)} 
                          className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors border ${
                            isDark 
                              ? 'text-blue-400 hover:text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/20' 
                              : 'text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 border-blue-200'
                          }`}
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => deleteStudent(student.id)} 
                          className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors border ${
                            isDark 
                              ? 'text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border-red-500/20' 
                              : 'text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 border-red-200'
                          }`}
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