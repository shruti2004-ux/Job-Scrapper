'use client'

import { useState, useEffect, useRef } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import api from '@/lib/api'
import toast from 'react-hot-toast'
import { User, Upload, Trash2, FileText, Sparkles, CheckCircle, XCircle, BookOpen, Target, TrendingUp } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface Resume {
  id: number
  fileName: string
  fileSize: number
  uploadedAt: string
}

interface AnalysisResult {
  resumeId: number
  score: number
  strengths: string[]
  improvements: string[]
  courses: string[]
}

export default function ProfilePage() {
  const { user } = useAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [resumes, setResumes] = useState<Resume[]>([])
  const [uploading, setUploading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  
  // Refs for file inputs
  const imageInputRef = useRef<HTMLInputElement>(null)
  const resumeInputRef = useRef<HTMLInputElement>(null)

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
      // Reset input
      if (imageInputRef.current) {
        imageInputRef.current.value = ''
      }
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
      await api.post('/api/profile/resume', formData);
      toast.success('Resume uploaded!');
      fetchResumes();
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to upload resume');
    } finally {
      setUploading(false);
      // Reset input
      if (resumeInputRef.current) {
        resumeInputRef.current.value = ''
      }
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

  // Analyze resume without job description (self-analysis)
  const handleSelfAnalysis = async (resumeId: number) => {
    const defaultJobDesc = "General professional resume analysis focusing on skills, experience, and qualifications"
    
    setAnalyzing(true)
    try {
      const response = await api.post('/api/ai/resume-match/stored', {
        resumeId,
        jobDescription: defaultJobDesc,
      })
      const data = response.data
      setAnalysis({
        resumeId,
        score: data.match_score ?? data.matchScore ?? 0,
        strengths: data.strengths || [],
        improvements: data.improvements || [],
        courses: data.courses || [],
      })
      toast.success('AI self-analysis completed!')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to analyze resume')
    } finally {
      setAnalyzing(false)
    }
  }

  // Get score color based on percentage
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  // Get score label
  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    if (score >= 40) return 'Needs Work'
    return 'Needs Improvement'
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
              
              {/* Fixed Image Upload Button - Now clickable directly */}
              <div className="mt-4 flex gap-2 flex-wrap justify-center">
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={uploading}
                  id="image-upload"
                />
                <Button 
                  variant="outline" 
                  disabled={uploading}
                  onClick={() => document.getElementById('image-upload')?.click()}
                  className="w-full sm:w-auto min-w-[140px]"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {uploading ? 'Uploading...' : 'Upload Image'}
                </Button>
              </div>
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
            
            {/* Fixed Resume Upload Button - Now clickable directly */}
            <div className="flex gap-2 flex-wrap">
              <input
                ref={resumeInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                className="hidden"
                disabled={uploading}
                id="resume-upload"
              />
              <Button 
                variant="outline" 
                disabled={uploading}
                onClick={() => document.getElementById('resume-upload')?.click()}
                className="w-full sm:w-auto min-w-[140px]"
              >
                <Upload className="h-4 w-4 mr-2" />
                {uploading ? 'Uploading...' : 'Upload Resume'}
              </Button>
            </div>
            
            <div className="space-y-2">
              {resumes.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">No resumes uploaded</p>
              ) : (
                resumes.map((resume) => (
                  <div key={resume.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded gap-2">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 flex-shrink-0" />
                      <div>
                        <p className="font-medium">{resume.fileName}</p>
                        <p className="text-sm text-muted-foreground">
                          {(resume.fileSize / 1024).toFixed(2)} KB • {formatDate(resume.uploadedAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={analyzing}
                        onClick={() => handleSelfAnalysis(resume.id)}
                        title="Self-analyze your resume"
                      >
                        <Sparkles className="h-4 w-4 mr-1" />
                        {analyzing && analysis?.resumeId === resume.id ? 'Analyzing...' : 'AI Analyze'}
                      </Button>
                      <Button
                        variant="default"
                        size="sm"
                        disabled={analyzing}
                        onClick={() => handleAnalyzeResume(resume.id)}
                        title="Match against job description"
                      >
                        <Target className="h-4 w-4 mr-1" />
                        Match Job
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

{/* Enhanced AI Analysis Display */}
            {analysis && (
              <div className="mt-4 border rounded-lg p-4 bg-muted/40 space-y-4">
                {/* Score Section */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold">AI Analysis Result</h3>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-bold ${getScoreColor(analysis.score)}`}>
                    {Math.round(analysis.score)}% - {getScoreLabel(analysis.score)}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Match Score</span>
                    <span>{Math.round(analysis.score)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${analysis.score >= 80 ? 'bg-green-500' : analysis.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${analysis.score}%` }}
                    ></div>
                  </div>
                </div>

                {/* Strengths */}
                {analysis.strengths.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <p className="text-sm font-medium">Your Strengths</p>
                    </div>
                    <ul className="space-y-1 ml-6">
                      {analysis.strengths.map((s, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <TrendingUp className="h-3 w-3 mt-1 text-green-500 flex-shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Areas to Improve */}
                {analysis.improvements.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-orange-600" />
                      <p className="text-sm font-medium">Areas to Work On</p>
                    </div>
                    <ul className="space-y-1 ml-6">
                      {analysis.improvements.map((s, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <Target className="h-3 w-3 mt-1 text-orange-500 flex-shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Suggested Skills / Courses */}
                {analysis.courses.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-blue-600" />
                      <p className="text-sm font-medium">Suggested Skills & Courses</p>
                    </div>
                    <div className="flex flex-wrap gap-2 ml-6">
                      {analysis.courses.map((s, i) => (
                        <span 
                          key={i} 
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full flex items-center gap-1"
                        >
                          <BookOpen className="h-3 w-3" />
                          {s}
                        </span>
                      ))}
                    </div>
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
