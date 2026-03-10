'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import api from '@/lib/api'
import toast from 'react-hot-toast'
import { User, Upload, Trash2, FileText, Sparkles } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface Resume {
  id: number
  fileName: string
  fileSize: number
  uploadedAt: string
}

export default function ProfilePage() {
  const { user } = useAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [resumes, setResumes] = useState<Resume[]>([])
  const [uploading, setUploading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<{
    resumeId: number
    score: number
    strengths: string[]
    improvements: string[]
    courses: string[]
  } | null>(null)

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '')
      setEmail(user.email)
      fetchResumes()
    }
  }, [user])

  const fetchResumes = async () => {
    try {
      const response = await api.get('/api/profile/resumes')
      setResumes(response.data)
    } catch (error) {
      // Silent fail
    }
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.patch('/api/profile', {
        fullName: fullName,
        email: email
      })
      toast.success('Profile updated successfully!')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)

    setUploading(true)
    try {
      await api.post('/api/profile/upload-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      toast.success('Profile image uploaded!')
      window.location.reload()
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to upload image')
    } finally {
      setUploading(false)
    }
  }

  const handleDeleteImage = async () => {
    try {
      await api.delete('/api/profile/image')
      toast.success('Profile image deleted')
      window.location.reload()
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to delete image')
    }
  }

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
  
    const formData = new FormData();
    formData.append('file', file);
  
    setUploading(true);
    try {
      // Because of the interceptor, the token is added automatically!
      await api.post('/api/profile/resume', formData);
      toast.success('Resume uploaded!');
      fetchResumes();
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to upload resume');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteResume = async (id: number) => {
    if (!confirm('Are you sure you want to delete this resume?')) return
    
    try {
      await api.delete(`/api/profile/resume/${id}`)
      toast.success('Resume deleted')
      fetchResumes()
    } catch (error) {
      toast.error('Failed to delete resume')
    }
  }

  const handleAnalyzeResume = async (resumeId: number) => {
    const jobDescription = window.prompt('Paste the job description you want to analyze this resume against:')
    if (!jobDescription || !jobDescription.trim()) return

    setAnalyzing(true)
    try {
      const response = await api.post('/api/ai/resume-match/stored', {
        resumeId,
        jobDescription,
      })
      const data = response.data
      setAnalysis({
        resumeId,
        score: data.match_score ?? data.matchScore ?? 0,
        strengths: data.strengths || [],
        improvements: data.improvements || [],
        courses: data.courses || [],
      })
      toast.success('AI analysis completed!')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to analyze resume')
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Profile</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile Info */}
          <div className="bg-card p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
            
            <div className="mb-6 flex flex-col items-center">
              {user?.profileImage ? (
                <div className="relative">
                  <img
                    src={user.profileImage}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute -top-2 -right-2"
                    onClick={handleDeleteImage}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center">
                  <User className="h-16 w-16 text-muted-foreground" />
                </div>
              )}
              <label className="mt-4 cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={uploading}
                />
                <Button variant="outline" as="span" disabled={uploading}>
                  <Upload className="h-4 w-4 mr-2" />
                  {uploading ? 'Uploading...' : 'Upload Image'}
                </Button>
              </label>
            </div>
            
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Username</label>
                <Input value={user?.username || ''} disabled />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <Input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Updating...' : 'Update Profile'}
              </Button>
            </form>
          </div>

          {/* Resumes */}
          <div className="bg-card p-6 rounded-lg shadow space-y-4">
            <h2 className="text-xl font-semibold mb-4">Resumes</h2>
            
            <label className="mb-4 cursor-pointer block">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                className="hidden"
                disabled={uploading}
              />
              <Button variant="outline" as="span" className="w-full" disabled={uploading}>
                <Upload className="h-4 w-4 mr-2" />
                {uploading ? 'Uploading...' : 'Upload Resume'}
              </Button>
            </label>
            
            <div className="space-y-2">
              {resumes.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">No resumes uploaded</p>
              ) : (
                resumes.map((resume) => (
                  <div key={resume.id} className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      <div>
                        <p className="font-medium">{resume.fileName}</p>
                        <p className="text-sm text-muted-foreground">
                          {(resume.fileSize / 1024).toFixed(2)} KB • {formatDate(resume.uploadedAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={analyzing}
                        onClick={() => handleAnalyzeResume(resume.id)}
                      >
                        <Sparkles className="h-4 w-4 mr-1" />
                        {analyzing && analysis?.resumeId === resume.id ? 'Analyzing...' : 'AI Match'}
                      </Button>
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => handleDeleteResume(resume.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {analysis && (
              <div className="mt-4 border rounded-lg p-4 bg-muted/40 space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <h3 className="font-semibold text-sm">AI Resume Match Score</h3>
                  <span className="ml-auto text-sm font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {Math.round(analysis.score)}%
                  </span>
                </div>
                {analysis.strengths.length > 0 && (
                  <div>
                    <p className="text-xs font-medium mb-1">Strengths</p>
                    <ul className="list-disc list-inside text-xs text-muted-foreground space-y-0.5">
                      {analysis.strengths.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {analysis.improvements.length > 0 && (
                  <div>
                    <p className="text-xs font-medium mb-1">Areas to Improve</p>
                    <ul className="list-disc list-inside text-xs text-muted-foreground space-y-0.5">
                      {analysis.improvements.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {analysis.courses.length > 0 && (
                  <div>
                    <p className="text-xs font-medium mb-1">Suggested Skills / Courses</p>
                    <ul className="list-disc list-inside text-xs text-muted-foreground space-y-0.5">
                      {analysis.courses.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
